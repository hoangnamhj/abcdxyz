/* =========================================================
   STORAGE.JS — Account State, Multi-Profile Aliases & Vercel URL Routing
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  const STATE_KEY = "biostudio_guns_v2";

  const DASHBOARD_ROUTES = new Set([
    "",
    "account",
    "overview",
    "analytics",
    "badges",
    "settings",
    "customize",
    "links",
    "premium",
    "imagehost",
    "templates"
  ]);

  ns.Storage = {
    state: null,

    isHttpHost() {
      return window.location.protocol === "http:" || window.location.protocol === "https:";
    },

    init() {
      try {
        const raw = localStorage.getItem(STATE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
            this.state = parsed;
          }
        }
      } catch (e) {
        console.warn("Could not read localStorage:", e);
      }

      if (!this.state) {
        // Default account matching screenshots (namprohaha, UID 2,574,454) + ready-made /tien profile!
        const pMain = ns.createDefaultProfile("namprohaha", {
          name: "namprohaha",
          bio: "",
          badge: ""
        });
        const pTien = ns.createDefaultProfile("tien", {
          name: "tien!",
          bio: "nice.",
          badge: "?"
        });

        this.state = {
          brandName: "abc.xyz",
          uid: "2,574,454",
          email: "namprohaha@abc.xyz",
          language: "en",
          activeProfileId: pTien.id,
          customBadges: [],
          dailyViews: [0, 0, 1, 0, 1, 0, 2],
          devices: { desktop: 78, mobile: 22 },
          profiles: [pTien, pMain]
        };
        this.save();
      }
    },

    parseRoute() {
      // Returns { mode: 'dashboard' | 'profile', view: string, slug: string }
      let path = "";
      if (window.location.hash && window.location.hash.startsWith("#/")) {
        path = window.location.hash.slice(2).split("?")[0];
      } else if (this.isHttpHost()) {
        path = window.location.pathname;
      }

      const clean = decodeURIComponent(path || "")
        .replace(/^\/+|\/+$/g, "")
        .toLowerCase();

      if (!clean || clean === "index.html" || DASHBOARD_ROUTES.has(clean)) {
        const viewMap = {
          "": "overview",
          "account": "overview",
          "overview": "overview",
          "analytics": "analytics",
          "badges": "badges",
          "settings": "settings",
          "customize": "customize",
          "links": "links",
          "premium": "premium",
          "imagehost": "imagehost",
          "templates": "templates"
        };
        return { mode: "dashboard", view: viewMap[clean] || "overview", slug: "" };
      }

      // Otherwise treat /<slug> as a Public Profile Page (e.g., /tien or /namprohaha)
      return { mode: "profile", view: "", slug: clean };
    },

    navigateDashboard(view = "overview") {
      const routePath = view === "overview" ? "/account" : "/" + view;
      try {
        if (this.isHttpHost()) {
          history.pushState(null, "", routePath);
        } else {
          history.pushState(null, "", "#" + routePath);
        }
      } catch (_) {}
    },

    navigateProfile(username) {
      const slug = encodeURIComponent((username || "tien").toLowerCase());
      try {
        if (this.isHttpHost()) {
          history.pushState(null, "", "/" + slug);
        } else {
          history.pushState(null, "", "#/" + slug);
        }
      } catch (_) {}
    },

    getPublicUrl(username) {
      const slug = encodeURIComponent(username || this.getCurrent().username);
      if (this.isHttpHost()) {
        return `${window.location.origin}/${slug}`;
      }
      return `https://${this.state.brandName || "abc.xyz"}/${slug}`;
    },

    getCurrent() {
      const list = this.state.profiles;
      return list.find((p) => p.id === this.state.activeProfileId) || list[0];
    },

    getBySlug(slug) {
      if (!slug) return this.getCurrent();
      const lower = slug.toLowerCase();
      let found = this.state.profiles.find((p) => p.username.toLowerCase() === lower);
      if (!found) {
        // Auto-provision a clean profile if user visits a brand new /<slug> directly on Vercel
        found = ns.createDefaultProfile(lower);
        this.state.profiles.push(found);
        this.state.activeProfileId = found.id;
        this.save();
      } else {
        this.state.activeProfileId = found.id;
        this.save();
      }
      return found;
    },

    setActive(id) {
      if (this.state.profiles.some((p) => p.id === id)) {
        this.state.activeProfileId = id;
        this.save();
      }
    },

    createAliasProfile(desiredSlug) {
      const cleanSlug = (desiredSlug || "")
        .toLowerCase()
        .replace(/[^a-z0-9._-]/g, "")
        .slice(0, 28) || ("page" + (this.state.profiles.length + 1));

      const exists = this.state.profiles.find((p) => p.username.toLowerCase() === cleanSlug);
      if (exists) {
        this.state.activeProfileId = exists.id;
        this.save();
        return { ok: false, profile: exists, message: `/${cleanSlug} already exists — switched to it!` };
      }

      const created = ns.createDefaultProfile(cleanSlug);
      this.state.profiles.push(created);
      this.state.activeProfileId = created.id;
      this.save();
      return { ok: true, profile: created, message: `Created profile page /${cleanSlug}!` };
    },

    deleteProfile(id) {
      if (this.state.profiles.length <= 1) return false;
      this.state.profiles = this.state.profiles.filter((p) => p.id !== id);
      if (this.state.activeProfileId === id) {
        this.state.activeProfileId = this.state.profiles[0].id;
      }
      this.save();
      return true;
    },

    exportJSON() {
      return JSON.stringify(this.state, null, 2);
    },

    importJSON(rawObj) {
      if (!rawObj || typeof rawObj !== "object") return false;
      if (Array.isArray(rawObj.profiles) && rawObj.profiles.length > 0) {
        this.state = { ...this.state, ...rawObj };
        this.save();
        return true;
      }
      if (rawObj.username) {
        const merged = ns.createDefaultProfile(rawObj.username, rawObj);
        this.state.profiles.push(merged);
        this.state.activeProfileId = merged.id;
        this.save();
        return true;
      }
      return false;
    },

    save() {
      try {
        const copy = JSON.parse(JSON.stringify(this.state));
        copy.profiles = copy.profiles.map((p) => {
          if (p.music && p.music.audioUrl && p.music.audioUrl.startsWith("blob:")) {
            p.music.audioUrl = "";
          }
          if (p.bgUrl && p.bgUrl.startsWith("blob:")) {
            p.bgUrl = ns.DEFAULT_BG_SVG;
            p.bgType = "image";
          }
          return p;
        });
        localStorage.setItem(STATE_KEY, JSON.stringify(copy));
      } catch (e) {
        console.warn("Storage quota warning:", e);
      }
    }
  };
})(window.BioStudio);
