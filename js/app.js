/* =========================================================
   APP.JS — Main Router (Dashboard Home vs /<username> Public Profile)
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.App = {
    toast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(el._timer);
      el._timer = setTimeout(() => el.classList.remove("show"), 2300);
    },

    init() {
      ns.Storage.init();
      ns.EffectsEngine.init(document.getElementById("bg-canvas"));
      ns.MusicPlayer.init();
      ns.Dashboard.init();

      this.bindPublicProfileControls();

      // Sync route on browser Back/Forward
      window.addEventListener("popstate", () => this.applyCurrentRoute(false));

      // Live Discord polling when on public profile
      ns.DiscordSync.startAutoPoll(
        () => ns.Storage.getCurrent(),
        (updated) => {
          if (!document.getElementById("public-profile-shell").classList.contains("hidden")) {
            ns.ProfileRenderer.render(updated, false);
          }
        }
      );

      this.applyCurrentRoute(true);
    },

    applyCurrentRoute(isInitialLoad = false) {
      const route = ns.Storage.parseRoute();
      if (route.mode === "profile") {
        const prof = ns.Storage.getBySlug(route.slug);
        this.showPublicShell(prof, isInitialLoad);
      } else {
        this.showDashboardShell(route.view);
      }
    },

    showDashboardShell(view = "overview") {
      ns.MusicPlayer.pause();
      document.getElementById("public-profile-shell").classList.add("hidden");
      document.getElementById("dashboard-shell").classList.remove("hidden");
      ns.Dashboard.switchView(view, false);
    },

    showPublicShell(profile, incrementView = true) {
      document.getElementById("dashboard-shell").classList.add("hidden");
      document.getElementById("public-profile-shell").classList.remove("hidden");
      ns.EffectsEngine.resize();
      ns.ProfileRenderer.render(profile, incrementView);
    },

    openPublicProfile(username) {
      const prof = ns.Storage.getBySlug(username);
      ns.Storage.navigateProfile(prof.username);
      this.showPublicShell(prof, true);
    },

    openDashboard(view = "overview") {
      ns.Storage.navigateDashboard(view);
      this.showDashboardShell(view);
    },

    bindPublicProfileControls() {
      document.getElementById("btn-back-dashboard")?.addEventListener("click", () => {
        this.openDashboard("overview");
      });

      document.getElementById("btn-public-customize")?.addEventListener("click", () => {
        this.openDashboard("customize");
      });

      // Heart Like Button on Public Card
      document.getElementById("btn-like")?.addEventListener("click", () => {
        const btn = document.getElementById("btn-like");
        const liked = btn.classList.toggle("liked");
        const p = ns.Storage.getCurrent();
        p.likes = Math.max(0, (p.likes || 0) + (liked ? 1 : -1));
        ns.Storage.save();
        document.getElementById("preview-likes").textContent = p.likes;
      });

      // 3D Tilt Effect on Public Card Stack
      const stack = document.getElementById("profile-stack");
      const mainCard = document.getElementById("main-card");
      const musicCard = document.getElementById("music-card");

      stack?.addEventListener("mousemove", (e) => {
        const p = ns.Storage.getCurrent();
        if (p.cardEffect !== "tilt-3d") {
          mainCard.style.transform = "";
          musicCard.style.transform = "";
          return;
        }
        const rect = stack.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotX = (-y * 12).toFixed(2);
        const rotY = (x * 12).toFixed(2);
        mainCard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        musicCard.style.transform = `rotateX(${(rotX * 0.7).toFixed(2)}deg) rotateY(${(rotY * 0.7).toFixed(2)}deg)`;
      });

      stack?.addEventListener("mouseleave", () => {
        mainCard.style.transform = "";
        musicCard.style.transform = "";
      });
    }
  };

  document.addEventListener("DOMContentLoaded", () => ns.App.init());
})(window.BioStudio);
