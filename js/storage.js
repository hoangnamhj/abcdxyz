import { DEFAULT_PROFILE } from "./config.js";

const STORAGE_KEY = "biolinks_studio_profiles_v2";
const ACTIVE_KEY = "biolinks_studio_active_v2";

function createCleanProfile(id = "default") {
  const clean = structuredClone(DEFAULT_PROFILE);
  clean.id = id;
  return clean;
}

export function loadProfiles() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = [createCleanProfile("default")];
      saveProfiles(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [createCleanProfile("default")];
  } catch {
    return [createCleanProfile("default")];
  }
}

export function saveProfiles(profiles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

export function resetAllProfiles() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(ACTIVE_KEY);
  const fresh = [createCleanProfile("default")];
  saveProfiles(fresh);
  localStorage.setItem(ACTIVE_KEY, "default");
  return fresh;
}
