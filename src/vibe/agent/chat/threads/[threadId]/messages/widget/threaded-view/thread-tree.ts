/**
 * Thread tree for the threaded (Reddit style) view.
 *
 * Messages form a tree through parentId, but one AI turn is a chain of
 * messages sharing a sequenceId (assistant -> tool -> assistant -> ...). The
 * next user message hangs off the LAST message of that chain, so the tree has
 * to be built over sequence groups, not over primary messages: otherwise a
 * turn with a tool call cuts the conversation off after the first answer.
 *
 * A linear run of groups (each with exactly one child) is one segment and
 * renders at the same depth. Only a real branch point (two or more child
 * groups) nests its children as forks.
 */

import type { ChatMessage } from "../../../../../db";
import type { MessageGroup } from "../message-grouping";
import { groupMessagesBySequence } from "../message-grouping";

export interface ThreadSegment {
  /** Linear run of groups, rendered one after another at the same depth */
  groups: MessageGroup[];
  /** Child segments of the last group (empty or two or more) */
  forks: ThreadSegment[];
}

function byCreatedAt(a: MessageGroup, b: MessageGroup): number {
  return a.primary.createdAt.getTime() - b.primary.createdAt.getTime();
}

/**
 * Optimistic placeholders briefly coexist with the real message that replaces
 * them. They must not show up as a fork next to it.
 */
function withoutOptimisticDuplicates(children: MessageGroup[]): MessageGroup[] {
  if (children.length <= 1) {
    return children;
  }
  const real = children.filter((g) => !g.primary.metadata?.isOptimistic);
  return real.length > 0 ? real : children;
}

export function buildThreadSegments(messages: ChatMessage[]): ThreadSegment[] {
  const groups = groupMessagesBySequence(messages);

  const groupOfMessage = new Map<string, MessageGroup>();
  for (const group of groups) {
    groupOfMessage.set(group.primary.id, group);
    for (const continuation of group.continuations) {
      groupOfMessage.set(continuation.id, group);
    }
  }

  // A group's parent is the group owning the parent of any of its messages
  // that points outside the group (normally the primary).
  const childrenOf = new Map<MessageGroup, MessageGroup[]>();
  const roots: MessageGroup[] = [];
  for (const group of groups) {
    let parent: MessageGroup | undefined;
    for (const member of [group.primary, ...group.continuations]) {
      const candidate = member.parentId
        ? groupOfMessage.get(member.parentId)
        : undefined;
      if (candidate && candidate !== group) {
        parent = candidate;
        break;
      }
    }
    if (parent) {
      const siblings = childrenOf.get(parent) ?? [];
      siblings.push(group);
      childrenOf.set(parent, siblings);
    } else {
      // No parent, or the parent is outside the loaded window (paging, compaction)
      roots.push(group);
    }
  }

  const visited = new Set<MessageGroup>();

  function childGroups(group: MessageGroup): MessageGroup[] {
    const all = (childrenOf.get(group) ?? [])
      .filter((child) => !visited.has(child))
      .toSorted(byCreatedAt);
    const kept = withoutOptimisticDuplicates(all);
    for (const child of all) {
      if (!kept.includes(child)) {
        // Dropped placeholders must not resurface as stray roots below
        visited.add(child);
      }
    }
    return kept;
  }

  // Iterative walk: long linear chats must not grow the call stack per turn,
  // and a corrupt parentId cycle must end the walk.
  function buildSegment(start: MessageGroup): ThreadSegment {
    const segment: ThreadSegment = { groups: [], forks: [] };
    let current: MessageGroup | undefined = start;
    while (current && !visited.has(current)) {
      visited.add(current);
      segment.groups.push(current);
      const children = childGroups(current);
      if (children.length === 1) {
        current = children[0];
        continue;
      }
      segment.forks = children.map(buildSegment);
      break;
    }
    return segment;
  }

  const segments = roots.toSorted(byCreatedAt).map(buildSegment);
  // Groups only reachable through a corrupt parentId cycle still render.
  for (const group of groups) {
    if (!visited.has(group)) {
      segments.push(buildSegment(group));
    }
  }
  return segments;
}
