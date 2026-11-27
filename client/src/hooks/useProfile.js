import { useSyncExternalStore } from "react";

import { getProfile, subscribeProfile } from "@/lib/profile";

/**
 * The player profile { name, avatar, createdAt, dailyGoal }. Re-renders when it
 * changes (in this tab or another). Update it with `updateProfile` from
 * "@/lib/profile".
 */
export default function useProfile() {
  return useSyncExternalStore(subscribeProfile, getProfile, getProfile);
}
