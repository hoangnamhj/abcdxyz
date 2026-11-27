(function () {
  const { SOCIAL_PLATFORMS, BADGE_CATALOG } = window.BioStudio.Config;
  const { BADGE_SVGS } = window.BioStudio.Icons;
  const {
    loadProfiles,
    saveProfiles,
    getActiveId,
    setActiveId,
    createCleanProfile,
    deepClone,
    mergeDefaults,
    resetAll
  } = window.BioStudio.Storage;
  const { renderProfile } = window.BioStudio.Renderer;
  const { initPlayer, tryAutoPlay } = window.BioStudio.Player;
  const { initInteractiveEffects } = window.BioStudio.Effects;
  const { exportJson, exportStandaloneHtml } = window.BioStudio.Exporter;

  let profiles = loadProfiles();
  let activeId = getActiveId(profiles);
  let publicView = false;

  function getCurrent() {
    return profiles.find((p) => p.id === activeId) || profiles[0];
  }

  function commit() {
    saveProfiles(profiles);
    renderProfile(getCurrent());
    refreshProfileSelect();
  }

  function refreshProfileSelect() {
    const sel = document.getElementById("profile-select");
    sel.innerHTML = "";
    profiles.forEach((p, idx) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      const label = (p.displayName || "").trim() || (p.slug || "").trim() || `Profile #${idx + 1} (Trống)`;
      opt.textContent = label;
      if (p.id === activeId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function populatePlatformSelect() {
    const sel = document.getElementById("sel-social-platform");
    sel.innerHTML = "";
    Object.entries(SOCIAL_PLATFORMS).forEach(([key, meta]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = meta.label;
      sel.appendChild(opt);
    });
  }

  function renderBadgePicker() {
    const p = getCurrent();
    const wrap = document.getElementById("badge-picker");
    wrap.innerHTML = "";
    BADGE_CATALOG.forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const active = p.badges.includes(b.id);
      btn.className = "badge-toggle" + (active ? " active" : "");
      btn.innerHTML = `${BADGE_SVGS[b.id] || ""}<span>${b.label}</span>`;
      btn.addEventListener("click", () => {
        if (p.badges.includes(b.id)) {
          p.badges = p.badges.filter((x) => x !== b.id);
        } else {
          p.badges.push(b.id);
        }
        renderBadgePicker();
        commit();
      });
      wrap.appendChild(btn);
    });
  }

  function renderSocialsEditor() {
    const p = getCurrent();
    const list = document.getElementById("editor-socials-list");
    list.innerHTML = "";
    p.socials.forEach((item, index) => {
      const meta = SOCIAL_PLATFORMS[item.platform] || SOCIAL_PLATFORMS.custom;
      const row = document.createElement("div");
      row.className = "repeater-item";
      row.innerHTML = `
        <div class="repeater-item-info">
          <div class="repeater-item-title">${meta.label}</div>
          <div class="repeater-item-sub">${item.value}</div>
        </div>
        <button type="button" class="mini-btn danger">Xóa</button>
      `;
      row.querySelector("button").addEventListener("click", () => {
        p.socials.splice(index, 1);
        renderSocialsEditor();
        commit();
      });
      list.appendChild(row);
    });
  }

  function renderLinksEditor() {
    const p = getCurrent();
    const list = document.getElementById("editor-links-list");
    list.innerHTML = "";
    p.links.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "repeater-item";
      row.innerHTML = `
        <div class="repeater-item-info">
          <div class="repeater-item-title">${item.title}</div>
          <div class="repeater-item-sub">${item.url}</div>
        </div>
        <button type="button" class="mini-btn danger">Xóa</button>
      `;
      row.querySelector("button").addEventListener("click", () => {
        p.links.splice(index, 1);
        renderLinksEditor();
        commit();
      });
      list.appendChild(row);
    });
  }

  function syncFormFromProfile() {
    const p = getCurrent();
    document.getElementById("inp-slug").value = p.slug || "";
    document.getElementById("inp-name").value = p.displayName || "";
    document.getElementById("inp-bio").value = p.bio || "";
    document.getElementById("inp-location").value = p.location || "";
    document.getElementById("inp-views").value = p.views || 0;
    document.getElementById("inp-show-views").checked = !!p.showViews;
    document.getElementById("inp-avatar").value = p.avatar || "";

    document.getElementById("inp-discord-enabled").checked = !!p.discord.enabled;
    document.getElementById("inp-discord-id").value = p.discord.userId || "";
    document.getElementById("inp-discord-name").value = p.discord.username || "";
    document.getElementById("inp-discord-status").value = p.discord.customStatus || "";

    document.getElementById("inp-bg-type").value = p.media.bgType || "none";
    document.getElementById("inp-bg-url").value = p.media.bgUrl || "";
    document.getElementById("inp-bg-dim").value = p.media.bgDim ?? 55;
    document.getElementById("val-bg-dim").textContent = (p.media.bgDim ?? 55) + "%";
    document.getElementById("inp-bg-blur").value = p.media.bgBlur ?? 0;
    document.getElementById("val-bg-blur").textContent = (p.media.bgBlur ?? 0) + "px";

    document.getElementById("inp-audio-url").value = p.media.audioUrl || "";
    document.getElementById("inp-audio-title").value = p.media.audioTitle || "";
    document.getElementById("inp-enter-enabled").checked = !!p.media.enterEnabled;
    document.getElementById("inp-enter-text").value = p.media.enterText || "click to enter...";

    document.getElementById("inp-accent").value = p.theme.accentColor || "#ffffff";
    document.getElementById("inp-card-bg").value = p.theme.cardBg || "#0d0f14";
    document.getElementById("inp-card-opacity").value = p.theme.cardOpacity ?? 62;
    document.getElementById("val-card-opacity").textContent = (p.theme.cardOpacity ?? 62) + "%";
    document.getElementById("inp-card-blur").value = p.theme.cardBlur ?? 16;
    document.getElementById("val-card-blur").textContent = (p.theme.cardBlur ?? 16) + "px";
    document.getElementById("inp-card-radius").value = p.theme.cardRadius ?? 20;
    document.getElementById("val-card-radius").textContent = (p.theme.cardRadius ?? 20) + "px";
    document.getElementById("inp-font").value = p.theme.font || "pixel";
    document.getElementById("inp-name-fx").value = p.theme.nameFx || "none";
    document.getElementById("inp-particle-fx").value = p.theme.particleFx || "none";
    document.getElementById("inp-cursor-fx").value = p.theme.cursorFx || "none";
    document.getElementById("inp-card-tilt").checked = p.theme.cardTilt !== false;

    renderBadgePicker();
    renderSocialsEditor();
    renderLinksEditor();
    refreshProfileSelect();
  }

  function bindFileReader(inputId, onDataUrl) {
    document.getElementById(inputId).addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        onDataUrl(reader.result, file.name);
      };
      reader.readAsDataURL(file);
    });
  }

  function bindEditorEvents() {
    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
      });
    });

    // Drawer toggle
    const drawer = document.getElementById("editor-drawer");
    function setEditorOpen(open) {
      if (open) {
        drawer.classList.remove("hidden");
        document.body.classList.add("editor-open");
      } else {
        drawer.classList.add("hidden");
        document.body.classList.remove("editor-open");
      }
    }

    document.getElementById("btn-toggle-editor").addEventListener("click", () => {
      setEditorOpen(drawer.classList.contains("hidden"));
    });
    document.getElementById("btn-close-editor").addEventListener("click", () => setEditorOpen(false));

    // Public view toggle
    const topbar = document.getElementById("studio-topbar");
    const exitPublicBtn = document.getElementById("btn-exit-public");
    document.getElementById("btn-toggle-view").addEventListener("click", () => {
      publicView = true;
      setEditorOpen(false);
      topbar.classList.add("hidden");
      exitPublicBtn.classList.remove("hidden");
      if (getCurrent().media.enterEnabled) {
        const overlay = document.getElementById("enter-overlay");
        overlay.classList.remove("hidden", "fade-out");
      }
    });

    exitPublicBtn.addEventListener("click", () => {
      publicView = false;
      topbar.classList.remove("hidden");
      exitPublicBtn.classList.add("hidden");
    });

    // Enter overlay click
    document.getElementById("enter-overlay").addEventListener("click", () => {
      const overlay = document.getElementById("enter-overlay");
      overlay.classList.add("fade-out");
      tryAutoPlay();
    });

    // Keyboard shortcut E
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (e.key.toLowerCase() === "e" && !publicView) {
        setEditorOpen(drawer.classList.contains("hidden"));
      }
    });

    // Profile Switcher
    document.getElementById("profile-select").addEventListener("change", (e) => {
      activeId = e.target.value;
      setActiveId(activeId);
      syncFormFromProfile();
      renderProfile(getCurrent());
    });

    document.getElementById("btn-new-profile").addEventListener("click", () => {
      const fresh = createCleanProfile();
      profiles.push(fresh);
      activeId = fresh.id;
      setActiveId(activeId);
      syncFormFromProfile();
      commit();
    });

    document.getElementById("btn-dup-profile").addEventListener("click", () => {
      const copy = deepClone(getCurrent());
      copy.id = "profile_" + Date.now();
      copy.slug = copy.slug ? copy.slug + "-copy" : "";
      profiles.push(copy);
      activeId = copy.id;
      setActiveId(activeId);
      syncFormFromProfile();
      commit();
    });

    document.getElementById("btn-del-profile").addEventListener("click", () => {
      if (profiles.length <= 1) {
        profiles = resetAll();
        activeId = profiles[0].id;
      } else {
        profiles = profiles.filter((p) => p.id !== activeId);
        activeId = profiles[0].id;
        setActiveId(activeId);
      }
      syncFormFromProfile();
      commit();
    });

    // Identity inputs
    const bindInput = (id, handler, evt = "input") => {
      document.getElementById(id).addEventListener(evt, (e) => {
        handler(getCurrent(), e.target);
        commit();
      });
    };

    bindInput("inp-slug", (p, el) => { p.slug = el.value.replace(/[^a-zA-Z0-9._-]/g, ""); });
    bindInput("inp-name", (p, el) => { p.displayName = el.value; });
    bindInput("inp-bio", (p, el) => { p.bio = el.value; });
    bindInput("inp-location", (p, el) => { p.location = el.value; });
    bindInput("inp-views", (p, el) => { p.views = Math.max(0, parseInt(el.value || "0", 10)); });
    bindInput("inp-show-views", (p, el) => { p.showViews = el.checked; }, "change");
    bindInput("inp-avatar", (p, el) => { p.avatar = el.value; });

    bindFileReader("file-avatar", (dataUrl) => {
      getCurrent().avatar = dataUrl;
      document.getElementById("inp-avatar").value = dataUrl;
      commit();
    });

    // Discord inputs
    bindInput("inp-discord-enabled", (p, el) => { p.discord.enabled = el.checked; }, "change");
    bindInput("inp-discord-id", (p, el) => { p.discord.userId = el.value; });
    bindInput("inp-discord-name", (p, el) => { p.discord.username = el.value; });
    bindInput("inp-discord-status", (p, el) => { p.discord.customStatus = el.value; });

    // Socials & Links
    document.getElementById("btn-add-social").addEventListener("click", () => {
      const platform = document.getElementById("sel-social-platform").value;
      const valInput = document.getElementById("inp-social-value");
      const value = valInput.value.trim();
      if (!value) return;
      getCurrent().socials.push({ platform, value });
      valInput.value = "";
      renderSocialsEditor();
      commit();
    });

    document.getElementById("btn-add-link").addEventListener("click", () => {
      const titleEl = document.getElementById("inp-link-title");
      const subEl = document.getElementById("inp-link-subtitle");
      const urlEl = document.getElementById("inp-link-url");
      const title = titleEl.value.trim();
      const url = urlEl.value.trim();
      if (!title || !url) return;
      getCurrent().links.push({ title, subtitle: subEl.value.trim(), url });
      titleEl.value = "";
      subEl.value = "";
      urlEl.value = "";
      renderLinksEditor();
      commit();
    });

    // Media inputs
    bindInput("inp-bg-type", (p, el) => { p.media.bgType = el.value; }, "change");
    bindInput("inp-bg-url", (p, el) => { p.media.bgUrl = el.value; });
    bindInput("inp-bg-dim", (p, el) => {
      p.media.bgDim = parseInt(el.value, 10);
      document.getElementById("val-bg-dim").textContent = p.media.bgDim + "%";
    });
    bindInput("inp-bg-blur", (p, el) => {
      p.media.bgBlur = parseInt(el.value, 10);
      document.getElementById("val-bg-blur").textContent = p.media.bgBlur + "px";
    });

    bindFileReader("file-bg", (dataUrl) => {
      const p = getCurrent();
      p.media.bgType = "image";
      p.media.bgUrl = dataUrl;
      document.getElementById("inp-bg-type").value = "image";
      document.getElementById("inp-bg-url").value = dataUrl;
      commit();
    });

    bindInput("inp-audio-url", (p, el) => { p.media.audioUrl = el.value; });
    bindInput("inp-audio-title", (p, el) => { p.media.audioTitle = el.value; });
    bindInput("inp-enter-enabled", (p, el) => { p.media.enterEnabled = el.checked; }, "change");
    bindInput("inp-enter-text", (p, el) => { p.media.enterText = el.value; });

    bindFileReader("file-audio", (dataUrl, fileName) => {
      const p = getCurrent();
      p.media.audioUrl = dataUrl;
      if (!p.media.audioTitle) {
        p.media.audioTitle = fileName.replace(/\.[^.]+$/, "");
        document.getElementById("inp-audio-title").value = p.media.audioTitle;
      }
      document.getElementById("inp-audio-url").value = dataUrl;
      commit();
    });

    // Style inputs
    bindInput("inp-accent", (p, el) => { p.theme.accentColor = el.value; });
    bindInput("inp-card-bg", (p, el) => { p.theme.cardBg = el.value; });
    bindInput("inp-card-opacity", (p, el) => {
      p.theme.cardOpacity = parseInt(el.value, 10);
      document.getElementById("val-card-opacity").textContent = p.theme.cardOpacity + "%";
    });
    bindInput("inp-card-blur", (p, el) => {
      p.theme.cardBlur = parseInt(el.value, 10);
      document.getElementById("val-card-blur").textContent = p.theme.cardBlur + "px";
    });
    bindInput("inp-card-radius", (p, el) => {
      p.theme.cardRadius = parseInt(el.value, 10);
      document.getElementById("val-card-radius").textContent = p.theme.cardRadius + "px";
    });
    bindInput("inp-font", (p, el) => { p.theme.font = el.value; }, "change");
    bindInput("inp-name-fx", (p, el) => { p.theme.nameFx = el.value; }, "change");
    bindInput("inp-particle-fx", (p, el) => { p.theme.particleFx = el.value; }, "change");
    bindInput("inp-cursor-fx", (p, el) => { p.theme.cursorFx = el.value; }, "change");
    bindInput("inp-card-tilt", (p, el) => { p.theme.cardTilt = el.checked; }, "change");

    // Export / Import / Reset
    document.getElementById("btn-export-html").addEventListener("click", () => {
      exportStandaloneHtml(getCurrent());
    });

    document.getElementById("btn-export-json").addEventListener("click", () => {
      exportJson(getCurrent());
    });

    document.getElementById("file-import-json").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = mergeDefaults(JSON.parse(reader.result));
          imported.id = "profile_" + Date.now();
          profiles.push(imported);
          activeId = imported.id;
          setActiveId(activeId);
          syncFormFromProfile();
          commit();
        } catch {
          alert("File JSON không hợp lệ.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("btn-reset-all").addEventListener("click", () => {
      profiles = resetAll();
      activeId = profiles[0].id;
      syncFormFromProfile();
      commit();
    });
  }

  // Boot
  populatePlatformSelect();
  initPlayer();
  initInteractiveEffects(getCurrent);
  bindEditorEvents();
  syncFormFromProfile();
  renderProfile(getCurrent());

  // Show enter overlay on initial load only if enabled
  if (getCurrent().media.enterEnabled) {
    document.getElementById("enter-overlay").classList.remove("hidden");
  }
})();
