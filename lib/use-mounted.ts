"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe "are we on the client?" flag: `false` while rendering on the
 * server and during hydration, `true` right after. Prefer deriving values from
 * this over a `setMounted(true)` effect — the latter is flagged by the
 * react-hooks `set-state-in-effect` rule and triggers an extra render pass.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}
