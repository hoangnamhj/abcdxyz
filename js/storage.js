(function () {
  window.BioStudio = window.BioStudio || {};
  const { DEFAULT_PROFILE } = window.BioStudio.Config;

  const STORAGE_KEY = "biolinks_studio_profiles_v2";
  const ACTIVE_KEY = "biolinks_studio_active_v2";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeDefaults(profile) {
    const base = deepClone(DEFAULT_PROFILE);
    return {
      ...base,
      ...profile,
      badges: Array.isArray(profile.badges) ? profile.badges : [],
      socials: Array.isArray(profile.socials) ? profile.socials : [],
      links: Array.isArray(profile.links) ? profile.links : [],
      discord: { ...base.discord, ...(profile.discord || {}) },
      media: { ...base.media, ...(profile.media || {}) },
      theme: { ...base.theme, ...(profile.theme || {}) }
    };
  }

  function createCleanProfile(id) {
    const clean = deepClone(DEFAULT_PROFILE);
    clean.id = id || "profile_" + Date.now();
    return clean;
  }

  function loadProfiles() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const initial = [createCleanProfile("default")];
        saveProfiles(initial);
        return initial;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const initial = [createCleanProfile("default")];
        saveProfiles(initial);
        return initial;
      }
      return parsed.map(mergeDefaults);
    } catch (e) {
      return [createCleanProfile("default")];
    }
  }

  function saveProfiles(profiles) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    } catch (e) {
      console.warn("Storage quota exceeded when saving profile.", e);
    }
  }

  function getActiveId(profiles) {
    const saved = localStorage.getItem(ACTIVE_KEY);
    if (saved && profiles.some((p) => p.id === saved)) {
      return saved;
    }
    return profiles[0].id;
  }

  function setActiveId(id) {
    localStorage.setItem(ACTIVE_KEY, id);
  }

  function resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ACTIVE_KEY);
    const fresh = [createCleanProfile("default")];
    saveProfiles(fresh);
    setActiveId("default");
    return fresh;
  }

  window.BioStudio.Storage = {
    deepClone,
    mergeDefaults,
    createCleanProfile,
    loadProfiles,
    saveProfiles,
    getActiveId,
    setActiveId,
    resetAll
  };
})();
