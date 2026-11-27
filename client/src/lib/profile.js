// Player profile store: { name, avatar, createdAt, dailyGoal }.

import { emit, readJSON, readRaw, subscribeKey, writeJSON } from "@/lib/storage";

export const PROFILE_KEY = "rankrush:profile:v1";
export const PROFILE_EVENT = "rankrush:profile-change";

export const NAME_MAX_LENGTH = 24;
export const DAILY_GOAL_MIN = 1;
export const DAILY_GOAL_MAX = 20;

export const DEFAULT_PROFILE = Object.freeze({
  name: "Player",
  avatar: "🧠",
  createdAt: null, // filled in (and saved) the first time the profile is read
  dailyGoal: 3,
});

/** Suggested avatars for a picker. Any emoji string is accepted. */
export const AVATAR_CHOICES = Object.freeze([
  "🧠", "🚀", "🦊", "🐼", "🦉", "🐯", "🐙", "🦄",
  "🌍", "⚡", "🔥", "🎯", "🏆", "📚", "🧭", "🎲",
]);

function normalizeProfile(raw) {
  const src = raw && typeof raw === "object" ? raw : {};

  const name =
    typeof src.name === "string" && src.name.trim()
      ? src.name.trim().slice(0, NAME_MAX_LENGTH)
      : DEFAULT_PROFILE.name;

  const avatar =
    typeof src.avatar === "string" && src.avatar.trim()
      ? src.avatar.trim()
      : DEFAULT_PROFILE.avatar;

  const goal = Math.round(Number(src.dailyGoal));
  const dailyGoal = Number.isFinite(goal)
    ? Math.min(DAILY_GOAL_MAX, Math.max(DAILY_GOAL_MIN, goal))
    : DEFAULT_PROFILE.dailyGoal;

  const createdAt =
    typeof src.createdAt === "string" && !Number.isNaN(Date.parse(src.createdAt))
      ? src.createdAt
      : new Date().toISOString();

  return { name, avatar, createdAt, dailyGoal };
}

let cachedRaw;
let cachedProfile = null;

/** The current profile (defaults filled in). Same object reference until it changes. */
export function getProfile() {
  const raw = readRaw(PROFILE_KEY);
  if (cachedProfile && raw === cachedRaw) return cachedProfile;

  const stored = readJSON(PROFILE_KEY, null);
  const profile = normalizeProfile(stored);

  // First read (or a damaged record): save it so createdAt stays fixed.
  if (!stored || stored.createdAt !== profile.createdAt) {
    writeJSON(PROFILE_KEY, profile);
  }

  cachedRaw = readRaw(PROFILE_KEY);
  cachedProfile = Object.freeze(profile);
  return cachedProfile;
}

/**
 * Merges `patch` (any of name, avatar, dailyGoal) into the profile, validates it
 * (name trimmed to 24 chars, empty -> "Player"; dailyGoal clamped to 1-20),
 * saves and notifies subscribers. Returns the saved profile.
 */
export function updateProfile(patch) {
  const current = getProfile();
  const next = normalizeProfile({
    ...current,
    ...patch,
    createdAt: current.createdAt, // never changed by an update
  });
  if (!writeJSON(PROFILE_KEY, next)) {
    // Storage unavailable: keep the change in memory for this session.
    cachedRaw = readRaw(PROFILE_KEY);
    cachedProfile = Object.freeze(next);
  }
  emit(PROFILE_EVENT);
  return getProfile();
}

/** Restores the default name, avatar and daily goal (createdAt is kept). */
export function resetProfile() {
  return updateProfile({
    name: DEFAULT_PROFILE.name,
    avatar: DEFAULT_PROFILE.avatar,
    dailyGoal: DEFAULT_PROFILE.dailyGoal,
  });
}

/** Subscribes to profile changes (this tab and other tabs). Returns an unsubscribe function. */
export function subscribeProfile(callback) {
  return subscribeKey(PROFILE_KEY, PROFILE_EVENT, callback);
}
