/* =========================================================
   STORAGE.JS — Quản lý nhiều Profile (localStorage), Clean URL (/username) & JSON
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  const STORAGE_KEY = "biostudio_profiles_v1";
  const ACTIVE_KEY = "biostudio_active_id_v1";

  ns.Storage = {
    profiles: [],
    activeId: null,

    isHttpHost() {
      return window.location.protocol === "http:" || window.location.protocol === "https:";
    },

    init() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            this.profiles = parsed;
          }
        }
      } catch (e) {
        console.warn("Không đọc được localStorage:", e);
      }

      if (this.profiles.length === 0) {
        const defaultProf = ns.createDefaultProfile("tien");
        this.profiles = [defaultProf];
      }

      // Check URL path (/username on Vercel), ?u=username, or #/username
      const slugFromUrl = this.readUsernameFromLocation();
      if (slugFromUrl) {
        const matched = this.profiles.find(
          (p) => p.username.toLowerCase() === slugFromUrl.toLowerCase()
        );
        if (matched) {
          this.activeId = matched.id;
          this.save();
          return;
        }
      }

      const savedActive = localStorage.getItem(ACTIVE_KEY);
      const exists = this.profiles.some((p) => p.id === savedActive);
      this.activeId = exists ? savedActive : this.profiles[0].id;
      this.save();
    },

    readUsernameFromLocation() {
      const params = new URLSearchParams(window.location.search);
      if (params.get("u")) return params.get("u").trim();

      if (window.location.hash && window.location.hash.startsWith("#/")) {
        return window.location.hash.slice(2).trim();
      }

      if (this.isHttpHost()) {
        const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, "");
        if (cleanPath && cleanPath !== "index.html" && !cleanPath.includes("/")) {
          return decodeURIComponent(cleanPath);
        }
      }
      return "";
    },

    syncLocationHash(username) {
      if (!username) return;
      try {
        const encoded = encodeURIComponent(username);
        const search = window.location.search || "";
        if (this.isHttpHost()) {
          history.replaceState(null, "", "/" + encoded + search);
        } else {
          history.replaceState(null, "", "#/" + encoded);
        }
      } catch (_) {}
    },

    getPublicUrl(username) {
      const slug = encodeURIComponent(username || "tien");
      if (this.isHttpHost()) {
        return `${window.location.origin}/${slug}`;
      }
      return `https://abc.xyz/${slug}`;
    },

    getCurrent() {
      return (
        this.profiles.find((p) => p.id === this.activeId) || this.profiles[0]
      );
    },

    setActive(id) {
      if (this.profiles.some((p) => p.id === id)) {
        this.activeId = id;
        this.save();
      }
    },

    createNew() {
      const idx = this.profiles.length + 1;
      const newProf = ns.createDefaultProfile("user" + idx);
      this.profiles.push(newProf);
      this.activeId = newProf.id;
      this.save();
      return newProf;
    },

    deleteCurrent() {
      if (this.profiles.length <= 1) {
        return false;
      }
      this.profiles = this.profiles.filter((p) => p.id !== this.activeId);
      this.activeId = this.profiles[0].id;
      this.save();
      return true;
    },

    importProfile(data) {
      if (!data || typeof data !== "object") return null;
      const base = ns.createDefaultProfile(data.username || "imported");
      const merged = {
        ...base,
        ...data,
        id: "prof_" + Date.now(),
        discord: { ...base.discord, ...(data.discord || {}) },
        music: { ...base.music, ...(data.music || {}) }
      };
      this.profiles.push(merged);
      this.activeId = merged.id;
      this.save();
      return merged;
    },

    save() {
      try {
        const fallbackBg = ns.createDefaultProfile("tmp").bgUrl;
        const serializable = this.profiles.map((p) => {
          const copy = JSON.parse(JSON.stringify(p));
          if (copy.music && copy.music.audioUrl && copy.music.audioUrl.startsWith("blob:")) {
            copy.music.audioUrl = "";
          }
          if (copy.bgUrl && copy.bgUrl.startsWith("blob:")) {
            copy.bgUrl = fallbackBg;
            copy.bgType = "image";
          }
          return copy;
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
        localStorage.setItem(ACTIVE_KEY, this.activeId);
      } catch (e) {
        console.warn("Dung lượng lưu trữ trình duyệt đã đầy:", e);
      }
    }
  };
})(window.BioStudio);
