/**
 * Widget Context Store
 * Zustand store for widget rendering context to avoid prop drilling and optimize re-renders
 */

import { create, type StoreApi, type UseBoundStore } from "zustand";

import type { CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import { recordRenderLoopWidgetContext } from "../../logger/render-loop-monitor";
import type { InkWidgetContext } from "./cli-types";
import type { ReactWidgetContext } from "./react-types";

const trackedContextKeys = [
  "response",
  "endpointMutations",
  "navigation",
  "form",
  "onSubmit",
  "user",
  "disabled",
  "isSubmitting",
] as const;

/**
 * Widget Context Store State
 * Can hold either React or Ink context
 * Context is guaranteed to be non-null - initialized synchronously in provider
 */
export interface WidgetContextStore<
  TEndpoint extends CreateApiEndpointAny,
  TContext extends ReactWidgetContext<TEndpoint> | InkWidgetContext<TEndpoint> =
    | ReactWidgetContext<TEndpoint>
    | InkWidgetContext<TEndpoint>,
> {
  context: TContext;
  setContext: (context: TContext) => void;
}

/**
 * Type for the widget context store (Zustand UseBoundStore)
 */
export type WidgetContextStoreType<
  TEndpoint extends CreateApiEndpointAny,
  TContext extends ReactWidgetContext<TEndpoint> | InkWidgetContext<TEndpoint> =
    | ReactWidgetContext<TEndpoint>
    | InkWidgetContext<TEndpoint>,
> = UseBoundStore<StoreApi<WidgetContextStore<TEndpoint, TContext>>>;

/**
 * Create a widget context store
 * Each endpoint renderer should create its own store instance
 */
export function createWidgetContextStore<
  TEndpoint extends CreateApiEndpointAny,
  TContext extends ReactWidgetContext<TEndpoint> | InkWidgetContext<TEndpoint>,
>(initialContext: TContext): WidgetContextStoreType<TEndpoint, TContext> {
  return create<WidgetContextStore<TEndpoint, TContext>>((set) => ({
    context: initialContext,
    setContext: (newContext): void =>
      set((state) => {
        if (state.context === newContext) {
          return state;
        }
        if (typeof document !== "undefined") {
          const { endpoint } = newContext;
          recordRenderLoopWidgetContext(
            `${endpoint.path.join("/")}/${endpoint.method}`,
            trackedContextKeys
              .filter((name) => state.context[name] !== newContext[name])
              .join(","),
          );
        }
        return { context: newContext };
      }),
  }));
}
