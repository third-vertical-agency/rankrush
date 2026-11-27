import { useSyncExternalStore } from "react";

import { getHistory, subscribeHistory } from "@/lib/history";

const EMPTY = [];
const getServerSnapshot = () => EMPTY;

/**
 * Every recorded round, newest first. Re-renders when a round is recorded or
 * history is cleared (in this tab or another). The array reference is stable
 * between changes, so it is safe to use as a memo dependency.
 */
export default function useHistory() {
  return useSyncExternalStore(subscribeHistory, getHistory, getServerSnapshot);
}
