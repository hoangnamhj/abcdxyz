/* =========================================================
   RENDERER.JS — Đồng bộ State Profile lên giao diện Preview & Editor
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.Renderer = {
    renderAll(profile) {
      this.renderPreview(profile);
      this.renderEditorInputs(profile);
      ns.Storage.syncLocationHash(profile.username);
    },

    renderPreview(p) {
      const root = document.documentElement;
      root.style.setProperty("--font-display", p.nameFont);
      root.style.setProperty("--font-body", p.bodyFont);
      root.style.setProperty("--name-size", p.nameSize + "px");
      root.style.setProperty("--accent-color", p.accentColor);
      root.style.setProperty("--card-blur", p.cardBlur + "px");
      root.style.setProperty("--bg-dim", (p.bgDim / 100).toFixed(2));

      // Background Image or Video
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

      // Canvas Background Effect
      ns.EffectsEngine.setMode(p.bgEffect);

      // Avatar & Badge & Frame Effect
      document.getElementById("preview-avatar").src = p.avatarUrl;
      document.getElementById("preview-badge").textContent = p.badge || "";

      const avatarWrap = document.getElementById("avatar-wrapper");
      avatarWrap.className = "avatar-wrapper effect-" + (p.avatarEffect || "none");

      // Name, Bio & Name Text Effect
      const nameEl = document.getElementById("preview-name");
      nameEl.textContent = p.name || p.username;
      nameEl.className = "profile-name effect-" + (p.nameEffect || "none");
      document.getElementById("preview-bio").textContent = p.bio || "";

      // Card Surface Effect
      const mainCard = document.getElementById("main-card");
      mainCard.classList.remove("card-glass-shimmer", "card-pulse-border");
      if (p.cardEffect === "glass-shimmer") mainCard.classList.add("card-glass-shimmer");
      if (p.cardEffect === "pulse-border") mainCard.classList.add("card-pulse-border");

      // Social Icons Row
      const socialRow = document.getElementById("preview-socials");
      socialRow.innerHTML = "";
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

      // Discord Status Sub-card
      const discordBox = document.getElementById("discord-box");
      if (p.discord.mode === "hidden") {
        discordBox.classList.add("hidden");
      } else {
        discordBox.classList.remove("hidden");
        document.getElementById("discord-avatar").src = p.discord.avatarUrl;
        document.getElementById("discord-username").textContent = p.discord.username || "Discord";
        document.getElementById("discord-activity").textContent = p.discord.activity || "";

        const dot = document.getElementById("discord-status-dot");
        dot.className = "discord-status-dot status-" + (p.discord.status || "offline");

        const livePill = document.getElementById("discord-live-pill");
        if (p.discord.mode === "lanyard") {
          livePill.classList.remove("hidden");
        } else {
          livePill.classList.add("hidden");
        }

        const btn = document.getElementById("discord-btn");
        btn.textContent = p.discord.btnText || "View Profile";
        btn.href = p.discord.btnUrl || "#";
      }

      // Stats Bar
      document.getElementById("preview-likes").textContent = p.likes ?? 0;
      document.getElementById("preview-views").textContent = p.views ?? 0;
      document.getElementById("preview-location").textContent = p.location || "HCM";

      // Music Card
      const musicCard = document.getElementById("music-card");
      if (p.music.visible === false) {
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

      // Page Title
      document.title = `abc.xyz/${p.username} — ${p.name}`;
    },

    renderEditorInputs(p) {
      // Profile Selector Dropdown
      const sel = document.getElementById("profile-select");
      sel.innerHTML = "";
      ns.Storage.profiles.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = `abc.xyz/${item.username}`;
        if (item.id === p.id) opt.selected = true;
        sel.appendChild(opt);
      });

      document.getElementById("topbar-username").value = p.username;
      document.getElementById("inp-username").value = p.username;
      document.getElementById("inp-name").value = p.name;
      document.getElementById("inp-badge").value = p.badge;
      document.getElementById("inp-bio").value = p.bio;
      document.getElementById("inp-location").value = p.location;
      document.getElementById("inp-likes").value = p.likes;
      document.getElementById("inp-views").value = p.views;

      document.getElementById("inp-avatar-url").value = p.avatarUrl.startsWith("data:image/svg") ? "" : p.avatarUrl;
      document.getElementById("inp-bg-url").value = p.bgUrl.startsWith("data:image/svg") ? "" : p.bgUrl;
      document.getElementById("inp-blur").value = p.cardBlur;
      document.getElementById("val-blur").textContent = p.cardBlur;
      document.getElementById("inp-dim").value = p.bgDim;
      document.getElementById("val-dim").textContent = p.bgDim;

      // Fonts & Effects
      document.getElementById("sel-name-font").value = p.nameFont;
      document.getElementById("sel-body-font").value = p.bodyFont;
      document.getElementById("inp-name-size").value = p.nameSize;
      document.getElementById("val-name-size").textContent = p.nameSize;
      document.getElementById("inp-accent-color").value = p.accentColor;

      document.getElementById("sel-bg-effect").value = p.bgEffect;
      document.getElementById("sel-avatar-effect").value = p.avatarEffect;
      document.getElementById("sel-name-effect").value = p.nameEffect;
      document.getElementById("sel-card-effect").value = p.cardEffect;

      // Discord Tab
      document.getElementById("sel-discord-mode").value = p.discord.mode;
      const lanyardBox = document.getElementById("discord-lanyard-fields");
      const manualBox = document.getElementById("discord-manual-fields");
      if (p.discord.mode === "lanyard") {
        lanyardBox.classList.remove("hidden");
        manualBox.classList.add("hidden");
      } else {
        lanyardBox.classList.add("hidden");
        manualBox.classList.remove("hidden");
      }

      document.getElementById("inp-discord-id").value = p.discord.userId || "";
      document.getElementById("inp-discord-name").value = p.discord.username || "";
      document.getElementById("sel-discord-status").value = p.discord.status || "idle";
      document.getElementById("inp-discord-activity").value = p.discord.activity || "";
      document.getElementById("inp-discord-avatar").value = p.discord.avatarUrl.startsWith("data:image/svg") ? "" : p.discord.avatarUrl;
      document.getElementById("inp-discord-btn-text").value = p.discord.btnText || "View Profile";
      document.getElementById("inp-discord-btn-url").value = p.discord.btnUrl || "";

      // Socials List inside Editor
      this.renderSocialEditorList(p);

      // Music Tab
      document.getElementById("sel-music-visible").value = String(p.music.visible !== false);
      document.getElementById("inp-music-title").value = p.music.title || "";
      document.getElementById("inp-music-cover").value = p.music.coverUrl || "";
      document.getElementById("inp-volume").value = p.music.volume ?? 75;
      document.getElementById("val-volume").textContent = p.music.volume ?? 75;
      document.getElementById("uploaded-audio-name").textContent = p.music.audioFileName
        ? `File: ${p.music.audioFileName}`
        : "Đang dùng âm thanh mẫu mặc định";
    },

    renderSocialEditorList(p) {
      const container = document.getElementById("social-list-editor");
      container.innerHTML = "";
      (p.socials || []).forEach((s, idx) => {
        const meta = ns.SOCIAL_PLATFORMS[s.platform] || ns.SOCIAL_PLATFORMS.website;
        const row = document.createElement("div");
        row.className = "social-editor-item";
        row.innerHTML = `
          <div class="social-editor-meta">
            ${meta.svg}
            <div>
              <div style="font-weight:600;color:#fff;">${meta.name}</div>
              <div class="social-editor-url">${s.url}</div>
            </div>
          </div>
          <button class="remove-social-btn" data-idx="${idx}" type="button">Xóa</button>
        `;
        row.querySelector(".remove-social-btn").addEventListener("click", () => {
          p.socials.splice(idx, 1);
          ns.Storage.save();
          this.renderAll(p);
        });
        container.appendChild(row);
      });
    }
  };
})(window.BioStudio);
