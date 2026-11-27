/* =========================================================
   PROFILERENDERER.JS — Renders Public Profile View (/<username>)
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.ProfileRenderer = {
    render(p, incrementView = false) {
      if (!p) return;

      if (incrementView) {
        p.views = (p.views || 0) + 1;
        const days = ns.Storage.state.dailyViews;
        if (Array.isArray(days) && days.length > 0) {
          days[days.length - 1] = (days[days.length - 1] || 0) + 1;
        }
        ns.Storage.save();
      }

      const root = document.documentElement;
      root.style.setProperty("--font-display", p.nameFont || "'Silkscreen', monospace");
      root.style.setProperty("--font-body", p.bodyFont || "'Silkscreen', monospace");
      root.style.setProperty("--name-size", (p.nameSize || 36) + "px");
      root.style.setProperty("--accent-color", p.textColor || "#ffffff");
      root.style.setProperty("--icon-color", p.iconColor || "#ffffff");
      root.style.setProperty("--card-blur", (p.cardBlur ?? 18) + "px");
      root.style.setProperty("--bg-dim", ((p.bgDim ?? 42) / 100).toFixed(2));

      const opacity = ((p.cardOpacity ?? 62) / 100).toFixed(2);
      const baseHex = p.accentColor || "#101014";
      const rgb = this.hexToRgb(baseHex);
      if (p.profileGradient) {
        root.style.setProperty(
          "--card-bg",
          `linear-gradient(145deg, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity}), rgba(88, 28, 135, ${Math.min(0.85, Number(opacity) + 0.1)}))`
        );
      } else {
        root.style.setProperty("--card-bg", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`);
      }

      // Custom Cursor on Public Profile
      const shell = document.getElementById("public-profile-shell");
      shell.style.backgroundColor = p.bgColor || "#080808";
      if (p.cursorUrl) {
        shell.style.cursor = `url("${p.cursorUrl}") 8 8, auto`;
      } else {
        shell.style.cursor = "auto";
      }

      // Background Image / Video
      const bgImg = document.getElementById("bg-image");
      const bgVid = document.getElementById("bg-video");
      if (p.bgType === "video" && p.bgUrl) {
        bgImg.classList.add("hidden");
        bgVid.classList.remove("hidden");
        if (bgVid.src !== p.bgUrl) bgVid.src = p.bgUrl;
      } else {
        bgVid.classList.add("hidden");
        bgImg.classList.remove("hidden");
        if (bgImg.src !== p.bgUrl) bgImg.src = p.bgUrl;
      }

      // Weather Canvas Effect
      ns.EffectsEngine.setMode(p.bgEffect || "rain");

      // Avatar + Speech Badge + Frame Effect
      document.getElementById("preview-avatar").src = p.avatarUrl || ns.DEFAULT_AVATAR_SVG;
      document.getElementById("preview-badge").textContent = p.badge || "";
      document.getElementById("avatar-wrapper").className = "avatar-wrapper effect-" + (p.avatarEffect || "none");

      // Display Name + Effect + Glow toggle
      const nameEl = document.getElementById("preview-name");
      nameEl.textContent = p.name || p.username;
      const nameEff = p.glowUsername === false && p.nameEffect === "glow" ? "none" : (p.nameEffect || "glow");
      nameEl.className = "profile-name effect-" + nameEff;

      // Equipped Badges Pill
      const badgesWrap = document.getElementById("preview-equipped-badges");
      badgesWrap.innerHTML = "";
      badgesWrap.classList.toggle("glow-badges", p.glowBadges !== false);

      const allBadgePool = [
        ...ns.ALL_BADGES,
        ...(ns.Storage.state.customBadges || [])
      ];
      (p.equippedBadges || []).forEach((bId) => {
        const found = allBadgePool.find((b) => b.id === bId);
        if (found) {
          const span = document.createElement("span");
          span.textContent = found.icon;
          span.title = found.name;
          badgesWrap.appendChild(span);
        }
      });

      // Bio
      document.getElementById("preview-bio").textContent = p.bio || "";

      // Social Links
      const socialRow = document.getElementById("preview-socials");
      socialRow.innerHTML = "";
      socialRow.classList.toggle("glow-socials", p.glowSocials !== false);

      (p.socials || []).forEach((item) => {
        const meta = ns.SOCIAL_PLATFORMS[item.platform] || ns.SOCIAL_PLATFORMS.website;
        const a = document.createElement("a");
        a.className = "social-link";
        a.href = item.url || "#";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.title = meta.name;
        a.innerHTML = meta.svg;
        socialRow.appendChild(a);
      });

      // Card Surface Effect
      const mainCard = document.getElementById("main-card");
      mainCard.classList.remove("card-glass-shimmer", "card-pulse-border");
      if (p.cardEffect === "glass-shimmer") mainCard.classList.add("card-glass-shimmer");
      if (p.cardEffect === "pulse-border") mainCard.classList.add("card-pulse-border");

      // Discord Presence Box
      const discordBox = document.getElementById("discord-box");
      if (!p.discord || p.discord.mode === "hidden") {
        discordBox.classList.add("hidden");
      } else {
        discordBox.classList.remove("hidden");
        document.getElementById("discord-avatar").src = p.discord.avatarUrl || ns.DEFAULT_DISCORD_AVATAR_SVG;
        document.getElementById("discord-username").textContent = p.discord.username || "hw5u";
        document.getElementById("discord-activity").textContent = p.discord.activity || "";
        document.getElementById("discord-status-dot").className =
          "discord-status-dot status-" + (p.discord.status || "idle");

        const livePill = document.getElementById("discord-live-pill");
        livePill.classList.toggle("hidden", p.discord.mode !== "lanyard");

        const btn = document.getElementById("discord-btn");
        btn.textContent = p.discord.btnText || "View Profile";
        btn.href = p.discord.btnUrl || "#";
      }

      // Stats Footer
      document.getElementById("preview-likes").textContent = p.likes ?? 0;
      document.getElementById("preview-views").textContent = p.views ?? 0;
      document.getElementById("preview-location").textContent = p.location || "HCM";

      // Music Card
      const musicCard = document.getElementById("music-card");
      if (!p.music || p.music.visible === false) {
        musicCard.classList.add("hidden");
      } else {
        musicCard.classList.remove("hidden");
        document.getElementById("music-title").textContent = p.music.title || "4...";
        const coverImg = document.getElementById("music-cover-img");
        const noteIcon = document.getElementById("music-default-icon");
        if (p.music.coverUrl) {
          coverImg.src = p.music.coverUrl;
          coverImg.classList.remove("hidden");
          noteIcon.classList.add("hidden");
        } else {
          coverImg.classList.add("hidden");
          noteIcon.classList.remove("hidden");
        }
        ns.MusicPlayer.loadTrack(p.music);
      }

      const brand = ns.Storage.state.brandName || "abc.xyz";
      document.title = `${brand}/${p.username} — ${p.name || p.username}`;
    },

    hexToRgb(hex) {
      const clean = (hex || "#101014").replace("#", "");
      if (clean.length !== 6) return { r: 16, g: 16, b: 20 };
      return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16)
      };
    }
  };
})(window.BioStudio);
