/**
 * Render-loop monitor (prod React #185 "Maximum update depth exceeded").
 *
 * React reports #185 without a component stack, from whatever update happens
 * to cross its nested-update limit (often a TanStack Query notification), so
 * the error alone never names the component that loops. This monitor rides
 * React's DevTools hook (`__REACT_DEVTOOLS_GLOBAL_HOOK__`, which React DOM
 * calls on every commit, also in production builds):
 *
 * - Idle cost: one timestamp per commit into a 64-entry ring. Nothing else.
 * - While commits spike (>= 20 within one second) it walks the committed tree
 *   (bounded) and counts which components re-rendered and which re-rendered
 *   from their own state/store (state changed, props did not: the loop
 *   drivers). It keeps the last 12 sampled commits.
 * - On #185 the global error listeners attach `readRenderLoopDiagnostics()`
 *   to the error metadata.
 *
 * It must be installed before React DOM loads, so it ships as an inline head
 * script (a plain JS string, never a serialized function: bundler helpers such
 * as esbuild's `__name` would leak into the inline code). An installed React
 * DevTools extension hook is wrapped, never replaced.
 */

/** Commits within one second that count as a spike worth sampling. */
export const RENDER_LOOP_SPIKE_COMMITS = 20;

export const RENDER_LOOP_MONITOR_SCRIPT = `(function(w){try{
if(w.__vibeRenderLoop)return;
var RING=64,SPIKE=${RENDER_LOOP_SPIKE_COMMITS},MAX_SAMPLES=12,MAX_NODES=20000,TOP=12;
var times=[],samples=[],peak=0,lastSpikeAt=0,mode="own";
function nameOf(t,d){if(!t||typeof t!=="object"&&typeof t!=="function")return null;var n=t.displayName||t.name;if(n)return String(n);if(d>2)return null;return nameOf(t.render,d+1)||nameOf(t.type,d+1);}
function isComp(tag){return tag===0||tag===1||tag===11||tag===14||tag===15;}
function sample(root){var upd={},ren={},n=0,stack=[root.current];
while(stack.length&&n<MAX_NODES){var f=stack.pop();n++;if(!f)continue;var a=f.alternate;
if(f.sibling)stack.push(f.sibling);
if(a&&isComp(f.tag)){var p=f.memoizedProps!==a.memoizedProps,s=f.memoizedState!==a.memoizedState;
if(p||s){var nm=nameOf(f.type,0);if(nm){ren[nm]=(ren[nm]||0)+1;if(s&&!p)upd[nm]=(upd[nm]||0)+1;}}}
if(f.child&&(!a||f.child!==a.child))stack.push(f.child);}
samples.push({u:upd,r:ren,n:n});if(samples.length>MAX_SAMPLES)samples.shift();}
function onCommit(root){var now=Date.now();times.push(now);if(times.length>RING)times.shift();
var c=0;for(var i=times.length-1;i>=0&&now-times[i]<=1000;i--)c++;if(c>peak)peak=c;
if(c>=SPIKE&&root&&root.current){lastSpikeAt=now;sample(root);}}
function top(key){var sum={};for(var i=0;i<samples.length;i++){var m=samples[i][key];for(var k in m){if(Object.prototype.hasOwnProperty.call(m,k))sum[k]=(sum[k]||0)+m[k];}}
return Object.keys(sum).sort(function(x,y){return sum[y]-sum[x];}).slice(0,TOP).map(function(k){return k+" x"+sum[k];}).join(", ");}
w.__vibeRenderLoop={read:function(){var now=Date.now(),c=0;for(var i=times.length-1;i>=0&&now-times[i]<=1000;i--)c++;
return{commitsLastSecond:c,peakCommitsPerSecond:peak,sampledCommits:samples.length,msSinceSpike:lastSpikeAt?now-lastSpikeAt:-1,updaters:top("u"),rendered:top("r"),hook:mode};}};
var hook=w.__REACT_DEVTOOLS_GLOBAL_HOOK__;
if(hook&&typeof hook.onCommitFiberRoot==="function"){var prev=hook.onCommitFiberRoot;mode="wrapped";
hook.onCommitFiberRoot=function(id,root){try{onCommit(root);}catch(e){}return prev.apply(this,arguments);};}
else if(!hook){var renderers=new Map(),nextId=0;
w.__REACT_DEVTOOLS_GLOBAL_HOOK__={renderers:renderers,supportsFiber:true,isDisabled:false,
inject:function(r){nextId++;renderers.set(nextId,r);return nextId;},
onCommitFiberRoot:function(id,root){try{onCommit(root);}catch(e){}},
onCommitFiberUnmount:function(){},onPostCommitFiberRoot:function(){},checkDCE:function(){}};}
else{mode="none";}
}catch(e){}})(window);`;

/** What the monitor reports, flattened into error-log metadata. */
export interface RenderLoopDiagnostics {
  renderLoopCommitsLastSecond: number;
  renderLoopPeakCommitsPerSecond: number;
  renderLoopSampledCommits: number;
  renderLoopMsSinceSpike: number;
  /** Components re-rendered from their own state/store ("Name xCount, ..."). */
  renderLoopUpdaters: string;
  /** All components re-rendered in the sampled commits. */
  renderLoopRendered: string;
  renderLoopHook: string;
}

interface WidgetContextUpdate {
  at: number;
  endpoint: string;
  changed: string;
}

const WIDGET_CONTEXT_WINDOW_MS = 1_000;
const WIDGET_CONTEXT_SAMPLE_LIMIT = 64;
const widgetContextUpdates: WidgetContextUpdate[] = [];

export function recordRenderLoopWidgetContext(
  endpoint: string,
  changed: string,
): void {
  widgetContextUpdates.push({ at: Date.now(), endpoint, changed });
  if (widgetContextUpdates.length > WIDGET_CONTEXT_SAMPLE_LIMIT) {
    widgetContextUpdates.shift();
  }
}

type WidgetContextBurst = Omit<WidgetContextUpdate, "at"> & {
  ageMs: number;
  repeated: number;
};

function readWidgetContextBurst(): WidgetContextBurst | undefined {
  const now = Date.now();
  const byEndpoint = new Map<
    string,
    { ageMs: number; repeated: number; changed: Set<string> }
  >();
  for (let i = widgetContextUpdates.length - 1; i >= 0; i--) {
    const update = widgetContextUpdates[i];
    if (!update) {
      continue;
    }
    const ageMs = now - update.at;
    if (ageMs > WIDGET_CONTEXT_WINDOW_MS || ageMs < 0) {
      continue;
    }
    const sample = byEndpoint.get(update.endpoint) ?? {
      ageMs,
      repeated: 0,
      changed: new Set<string>(),
    };
    sample.repeated++;
    for (const key of update.changed.split(",")) {
      if (key) {
        sample.changed.add(key);
      }
    }
    byEndpoint.set(update.endpoint, sample);
  }
  let busiest: WidgetContextBurst | undefined;
  for (const [endpoint, { repeated, ageMs, changed }] of byEndpoint) {
    if (repeated > (busiest?.repeated ?? 0)) {
      busiest = { endpoint, repeated, ageMs, changed: [...changed].join(",") };
    }
  }
  return busiest;
}

interface RenderLoopReading {
  commitsLastSecond: number;
  peakCommitsPerSecond: number;
  sampledCommits: number;
  msSinceSpike: number;
  updaters: string;
  rendered: string;
  hook: string;
}

interface RenderLoopMonitorApi {
  read: () => RenderLoopReading;
}

declare global {
  // oxlint-disable-next-line no-var -- global augmentation needs var
  var __vibeRenderLoop: RenderLoopMonitorApi | undefined;
}

/** React's "Maximum update depth exceeded" (minified in prod as #185). */
export function isUpdateDepthError(message: string): boolean {
  return /Minified React error #185\b|Maximum update depth exceeded/.test(
    message,
  );
}

/** Current monitor reading, or null when the inline monitor is not installed. */
export function readRenderLoopDiagnostics(): RenderLoopDiagnostics | null {
  const api = globalThis.__vibeRenderLoop;
  if (!api) {
    return null;
  }
  try {
    const reading = api.read();
    return {
      renderLoopCommitsLastSecond: reading.commitsLastSecond,
      renderLoopPeakCommitsPerSecond: reading.peakCommitsPerSecond,
      renderLoopSampledCommits: reading.sampledCommits,
      renderLoopMsSinceSpike: reading.msSinceSpike,
      renderLoopUpdaters: reading.updaters,
      renderLoopRendered: reading.rendered,
      renderLoopHook: reading.hook,
    };
  } catch {
    return null;
  }
}

/** Metadata to spread into an error report: only for update-depth errors. */
export function renderLoopMetadata(
  message: string,
): Partial<RenderLoopDiagnostics> & {
  renderLoopWidgetContext?: WidgetContextBurst;
} {
  if (!isUpdateDepthError(message)) {
    return {};
  }
  const widgetContext = readWidgetContextBurst();
  return {
    ...readRenderLoopDiagnostics(),
    ...(widgetContext ? { renderLoopWidgetContext: widgetContext } : {}),
  };
}
