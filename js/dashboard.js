/* =========================================================
   DASHBOARD.JS — Renders & Controls guns.lol-style Admin Dashboard
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.Dashboard = {
    currentView: "overview",

    init() {
      // Inject Brand Logo SVGs
      document.getElementById("sidebar-brand-logo").innerHTML = ns.BRAND_SVG;
      document.getElementById("mobile-brand-logo").innerHTML = ns.BRAND_SVG;

      // Populate Background Effects Dropdown
      const bgEffSel = document.getElementById("cust-bg-effect");
      bgEffSel.innerHTML = "";
      ns.BG_EFFECTS.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.label;
        bgEffSel.appendChild(opt);
      });

      this.bindNavigation();
      this.bindOverviewActions();
      this.bindBadgesView();
      this.bindSettingsView();
      this.bindCustomizeView();
      this.bindLinksView();
      this.bindImageHostAndTemplates();
      this.bindModalsAndShortcuts();
    },

    switchView(viewName, pushHistory = true) {
      this.currentView = viewName;
      document.querySelectorAll(".dash-view").forEach((v) => v.classList.remove("active"));
      const target = document.getElementById("view-" + viewName);
      if (target) target.classList.add("active");

      // Highlight Sidebar items
      document.querySelectorAll(".nav-item, .nav-subitem").forEach((el) => el.classList.remove("active"));
      const subBtn = document.querySelector(`.nav-subitem[data-view="${viewName}"]`);
      const topBtn = document.querySelector(`.nav-item[data-view="${viewName}"]`);
      if (subBtn) {
        subBtn.classList.add("active");
        document.querySelector('.nav-parent[data-nav-parent="account"]')?.classList.add("active");
        document.getElementById("nav-group-account")?.classList.add("open");
      } else if (topBtn) {
        topBtn.classList.add("active");
      }

      document.getElementById("dash-sidebar")?.classList.remove("mobile-open");
      if (pushHistory) ns.Storage.navigateDashboard(viewName);
      this.render();
    },

    render() {
      const st = ns.Storage.state;
      const p = ns.Storage.getCurrent();
      const brand = st.brandName || "abc.xyz";

      document.querySelectorAll("[data-brand-label]").forEach((el) => (el.textContent = brand));
      document.querySelectorAll("[data-cur-slug]").forEach((el) => (el.textContent = p.username));
      document.title = `${brand} | ${this.capitalize(this.currentView)}`;

      // Sidebar Footer
      document.getElementById("sidebar-user-avatar").src = p.avatarUrl || ns.DEFAULT_AVATAR_SVG;
      document.getElementById("sidebar-username").textContent = p.username;
      document.getElementById("sidebar-uid").textContent = `UID ${st.uid}`;

      // Active Profile Switcher Dropdown in Overview Header
      const switcher = document.getElementById("dash-profile-switcher");
      switcher.innerHTML = "";
      st.profiles.forEach((prof) => {
        const opt = document.createElement("option");
        opt.value = prof.id;
        opt.textContent = `/${prof.username} (${prof.name || prof.username})`;
        if (prof.id === p.id) opt.selected = true;
        switcher.appendChild(opt);
      });

      this.renderOverview(st, p);
      this.renderAnalytics(st, p);
      this.renderBadges(st, p);
      this.renderSettings(st, p);
      this.renderCustomize(p);
      this.renderLinks(p);
      this.renderTemplates();
    },

    renderOverview(st, p) {
      document.getElementById("kpi-username").textContent = p.username;
      const count = st.profiles.length;
      document.getElementById("kpi-alias-count").textContent = `${count} ${count === 1 ? "alias" : "aliases"} used`;
      document.getElementById("kpi-uid").textContent = st.uid;
      document.getElementById("kpi-views").textContent = p.views ?? 0;

      const last7 = (st.dailyViews || []).reduce((a, b) => a + b, 0);
      document.getElementById("kpi-views-sub").textContent = `+${last7} views since last 7 days`;

      // Dynamic Profile Completion %
      const checks = [
        { id: "chk-avatar", done: p.avatarUrl && !p.avatarUrl.startsWith("data:image/svg") },
        { id: "chk-bio", done: Boolean((p.bio || "").trim()) },
        { id: "chk-discord", done: p.discord && p.discord.mode !== "hidden" && Boolean(p.discord.username) },
        { id: "chk-socials", done: Array.isArray(p.socials) && p.socials.length > 0 },
        { id: "chk-views", done: (p.views || 0) >= 10 }
      ];

      let completedCount = 0;
      checks.forEach((c) => {
        const el = document.getElementById(c.id);
        if (el) el.classList.toggle("done", Boolean(c.done));
        if (c.done) completedCount++;
      });

      const pct = Math.round((completedCount / checks.length) * 100);
      document.getElementById("completion-pct-label").textContent = `${pct}% completed`;
      document.getElementById("completion-bar-fill").style.width = `${pct}%`;

      const alertBox = document.getElementById("completion-alert");
      if (pct === 100) {
        alertBox.classList.add("complete");
        alertBox.querySelector(".alert-icon").textContent = "✓";
        alertBox.querySelector(".alert-title").textContent = "Your profile is complete!";
        alertBox.querySelector(".alert-desc").textContent = "Your bio page is fully configured and ready to share.";
      } else {
        alertBox.classList.remove("complete");
        alertBox.querySelector(".alert-icon").textContent = "!";
        alertBox.querySelector(".alert-title").textContent = "Your profile isn't complete yet!";
        alertBox.querySelector(".alert-desc").textContent = "Complete your profile to make it more discoverable and appealing.";
      }

      // Render Mini Charts
      this.drawDevicesChart(document.getElementById("overview-devices-chart"), st.devices);
      this.drawViewsSparkline(document.getElementById("overview-views-chart"), st.dailyViews);
    },

    renderAnalytics(st, p) {
      document.getElementById("ana-total-views").textContent = p.views ?? 0;
      document.getElementById("ana-total-likes").textContent = p.likes ?? 0;
      document.getElementById("ana-total-links").textContent = (p.socials || []).length;
      document.getElementById("ana-total-badges").textContent = (p.equippedBadges || []).length;
      this.drawViewsSparkline(document.getElementById("full-views-chart"), st.dailyViews);
      this.drawDevicesChart(document.getElementById("full-devices-chart"), st.devices);
    },

    drawDevicesChart(container, devices) {
      if (!container) return;
      const d = devices || { desktop: 78, mobile: 22 };
      container.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:14px; padding-top:8px;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px;">
              <span>💻 Desktop</span><strong>${d.desktop}%</strong>
            </div>
            <div class="progress-track" style="margin:0;"><div class="progress-fill" style="width:${d.desktop}%;"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px;">
              <span>📱 Mobile</span><strong>${d.mobile}%</strong>
            </div>
            <div class="progress-track" style="margin:0;"><div class="progress-fill" style="width:${d.mobile}%; background:#38bdf8;"></div></div>
          </div>
        </div>
      `;
    },

    drawViewsSparkline(container, dailyViews) {
      if (!container) return;
      const arr = Array.isArray(dailyViews) && dailyViews.length ? dailyViews : [0, 0, 1, 0, 1, 0, 2];
      const maxVal = Math.max(4, ...arr);
      const labels = ["6d", "5d", "4d", "3d", "2d", "Yesterday", "Today"];
      const w = 420;
      const h = 120;
      const pts = arr.map((val, i) => {
        const x = 18 + (i * (w - 36)) / (arr.length - 1);
        const y = h - 22 - ((val / maxVal) * (h - 38));
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });

      container.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:135px; overflow:visible;">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#a855f7" stop-opacity="0.38" />
              <stop offset="100%" stop-color="#a855f7" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <polygon points="18,${h - 22} ${pts.join(" ")} ${w - 18},${h - 22}" fill="url(#areaGrad)" />
          <polyline fill="none" stroke="#c084fc" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(" ")}" />
          ${arr.map((val, i) => {
            const [cx, cy] = pts[i].split(",");
            return `
              <circle cx="${cx}" cy="${cy}" r="3.5" fill="#e9d5ff" />
              <text x="${cx}" y="${h - 4}" text-anchor="middle" fill="#8e8e9a" font-size="10">${labels[i] || ""}</text>
            `;
          }).join("")}
        </svg>
      `;
    },

    renderBadges(st, p) {
      const grid = document.getElementById("badges-grid");
      grid.innerHTML = "";
      const equipped = new Set(p.equippedBadges || []);

      ns.ALL_BADGES.forEach((b) => {
        const isEq = equipped.has(b.id);
        const card = document.createElement("div");
        card.className = "badge-card" + (isEq ? " equipped" : "");
        card.innerHTML = `
          <div class="badge-card-left">
            <div class="badge-emblem">${b.icon}</div>
            <div>
              <div class="badge-title">${b.name}</div>
              <div class="badge-desc">${b.desc}</div>
            </div>
          </div>
          <button class="badge-action-btn" type="button">${isEq ? "Equipped" : "Equip"}</button>
        `;
        card.querySelector("button").addEventListener("click", () => {
          p.equippedBadges = p.equippedBadges || [];
          if (equipped.has(b.id)) {
            p.equippedBadges = p.equippedBadges.filter((id) => id !== b.id);
            ns.App.toast(`Unequipped ${b.name}`);
          } else {
            p.equippedBadges.push(b.id);
            ns.App.toast(`Equipped ${b.name} on /${p.username}`);
          }
          ns.Storage.save();
          this.render();
        });
        grid.appendChild(card);
      });

      // Custom Badges list
      const cList = document.getElementById("custom-badges-list");
      cList.innerHTML = "";
      (st.customBadges || []).forEach((cb) => {
        const isEq = equipped.has(cb.id);
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "check-pill" + (isEq ? " done" : "");
        chip.textContent = `${cb.icon} ${cb.name} (${isEq ? "Equipped" : "Click to Equip"})`;
        chip.addEventListener("click", () => {
          p.equippedBadges = p.equippedBadges || [];
          if (isEq) {
            p.equippedBadges = p.equippedBadges.filter((id) => id !== cb.id);
          } else {
            p.equippedBadges.push(cb.id);
          }
          ns.Storage.save();
          this.render();
        });
        cList.appendChild(chip);
      });
    },

    renderSettings(st, p) {
      document.getElementById("set-username").value = p.username;
      document.getElementById("set-displayname").value = p.name || "";
      document.getElementById("set-email").value = st.email || "namprohaha@abc.xyz";
      document.getElementById("set-language").value = st.language || "en";
    },

    renderCustomize(p) {
      document.getElementById("inp-bg-url").value = (p.bgUrl || "").startsWith("data:image/svg") ? "" : (p.bgUrl || "");
      document.getElementById("inp-avatar-url").value = (p.avatarUrl || "").startsWith("data:image/svg") ? "" : (p.avatarUrl || "");
      document.getElementById("inp-music-title-quick").value = p.music?.title || "";
      document.getElementById("asset-audio-status").textContent = p.music?.audioFileName
        ? `Track: ${p.music.audioFileName}`
        : "Click to open audio manager";

      document.getElementById("cust-bio").value = p.bio || "";
      document.getElementById("cust-discord-label").textContent =
        p.discord?.mode === "hidden"
          ? "🎮 Discord Presence Disabled"
          : `🎮 Discord Presence (${p.discord?.username || "hw5u"})`;

      document.getElementById("cust-opacity").value = p.cardOpacity ?? 62;
      document.getElementById("val-opacity").textContent = p.cardOpacity ?? 62;
      document.getElementById("cust-blur").value = p.cardBlur ?? 18;
      document.getElementById("val-blur").textContent = p.cardBlur ?? 18;
      document.getElementById("cust-bg-effect").value = p.bgEffect || "rain";
      document.getElementById("cust-location").value = p.location || "HCM";

      document.getElementById("toggle-glow-username").classList.toggle("active", p.glowUsername !== false);
      document.getElementById("toggle-glow-socials").classList.toggle("active", p.glowSocials !== false);
      document.getElementById("toggle-glow-badges").classList.toggle("active", p.glowBadges !== false);

      document.getElementById("col-accent").value = p.accentColor || "#1b1b1b";
      document.getElementById("hex-accent").textContent = p.accentColor || "#1b1b1b";
      document.getElementById("col-text").value = p.textColor || "#ffffff";
      document.getElementById("hex-text").textContent = p.textColor || "#ffffff";
      document.getElementById("col-bg").value = p.bgColor || "#080808";
      document.getElementById("hex-bg").textContent = p.bgColor || "#080808";
      document.getElementById("col-icon").value = p.iconColor || "#ffffff";
      document.getElementById("hex-icon").textContent = p.iconColor || "#ffffff";

      const gradBtn = document.getElementById("btn-toggle-gradient");
      gradBtn.textContent = p.profileGradient ? "Disable Profile Gradient" : "Enable Profile Gradient";
    },

    renderLinks(p) {
      const picker = document.getElementById("social-picker-grid");
      picker.innerHTML = "";

      Object.entries(ns.SOCIAL_PLATFORMS).forEach(([key, meta]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "social-tile-btn";
        btn.title = meta.name;
        btn.style.color = meta.color;
        btn.innerHTML = meta.svg;
        btn.addEventListener("click", () => this.openAddLinkModal(key, meta));
        picker.appendChild(btn);
      });

      const list = document.getElementById("active-links-list");
      list.innerHTML = "";
      if (!p.socials || p.socials.length === 0) {
        list.innerHTML = '<div class="muted-text">No links added yet. Click any icon above to add one!</div>';
        return;
      }

      p.socials.forEach((item, idx) => {
        const meta = ns.SOCIAL_PLATFORMS[item.platform] || ns.SOCIAL_PLATFORMS.website;
        const row = document.createElement("div");
        row.className = "active-link-row";
        row.innerHTML = `
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            <span style="color:${meta.color}; width:20px; height:20px; display:inline-flex;">${meta.svg}</span>
            <div style="min-width:0;">
              <div style="font-size:13px; font-weight:700;">${meta.name}</div>
              <div class="muted-text" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.url}</div>
            </div>
          </div>
          <button class="purple-pill-sm" style="background:rgba(239,68,68,0.2); border-color:rgba(239,68,68,0.4); color:#fca5a5;" type="button">Remove</button>
        `;
        row.querySelector("button").addEventListener("click", () => {
          p.socials.splice(idx, 1);
          ns.Storage.save();
          this.render();
          ns.App.toast("Removed link");
        });
        list.appendChild(row);
      });
    },

    renderTemplates() {
      const grid = document.getElementById("templates-grid");
      grid.innerHTML = "";
      ns.TEMPLATES.forEach((tpl) => {
        const card = document.createElement("div");
        card.className = "template-card";
        card.innerHTML = `
          <div>
            <div class="dash-h3" style="margin-bottom:6px;">${tpl.title}</div>
            <p class="muted-text">${tpl.desc}</p>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="purple-solid-btn" style="flex:1;" type="button">Apply to Current Page</button>
          </div>
        `;
        card.querySelector("button").addEventListener("click", () => {
          const p = ns.Storage.getCurrent();
          Object.assign(p, tpl.patch);
          ns.Storage.save();
          this.render();
          ns.App.toast(`Applied "${tpl.title}" to /${p.username}!`);
        });
        grid.appendChild(card);
      });
    },

    bindNavigation() {
      document.querySelectorAll("[data-view]").forEach((btn) => {
        btn.addEventListener("click", () => this.switchView(btn.dataset.view));
      });

      document.querySelectorAll("[data-nav]").forEach((el) => {
        el.addEventListener("click", () => this.switchView(el.dataset.nav));
      });

      document.querySelector('.nav-parent[data-nav-parent="account"]')?.addEventListener("click", () => {
        document.getElementById("nav-group-account")?.classList.toggle("open");
      });

      document.getElementById("brand-home-btn")?.addEventListener("click", () => this.switchView("overview"));

      document.getElementById("btn-mobile-menu")?.addEventListener("click", () => {
        document.getElementById("dash-sidebar")?.classList.toggle("mobile-open");
      });

      const openPublic = () => ns.App.openPublicProfile(ns.Storage.getCurrent().username);
      document.getElementById("btn-my-page")?.addEventListener("click", openPublic);
      document.getElementById("btn-mobile-mypage")?.addEventListener("click", openPublic);

      document.getElementById("btn-share-profile")?.addEventListener("click", () => {
        const url = ns.Storage.getPublicUrl(ns.Storage.getCurrent().username);
        navigator.clipboard?.writeText(url).catch(() => {});
        ns.App.toast(`Copied profile link: ${url}`);
      });

      document.getElementById("btn-user-switcher")?.addEventListener("click", () => this.openAliasManagerModal());
    },

    bindOverviewActions() {
      document.getElementById("dash-profile-switcher")?.addEventListener("change", (e) => {
        ns.Storage.setActive(e.target.value);
        this.render();
      });

      document.getElementById("btn-quick-new-profile")?.addEventListener("click", () => this.openAliasManagerModal());

      document.querySelectorAll('[data-action="change-username"]').forEach((el) => {
        el.addEventListener("click", () => {
          this.switchView("settings");
          setTimeout(() => document.getElementById("set-username")?.focus(), 80);
        });
      });

      document.querySelectorAll('[data-action="change-displayname"]').forEach((el) => {
        el.addEventListener("click", () => {
          this.switchView("settings");
          setTimeout(() => document.getElementById("set-displayname")?.focus(), 80);
        });
      });

      document.querySelectorAll('[data-action="manage-aliases"]').forEach((el) => {
        el.addEventListener("click", () => this.openAliasManagerModal());
      });

      document.querySelector('[data-action="open-my-page"]')?.addEventListener("click", () => {
        ns.App.openPublicProfile(ns.Storage.getCurrent().username);
      });

      document.getElementById("btn-overview-connect-discord")?.addEventListener("click", () => {
        this.openDiscordModal();
      });

      document.getElementById("btn-simulate-visit")?.addEventListener("click", () => {
        const p = ns.Storage.getCurrent();
        p.views = (p.views || 0) + 1;
        const days = ns.Storage.state.dailyViews;
        days[days.length - 1] = (days[days.length - 1] || 0) + 1;
        ns.Storage.save();
        this.render();
        ns.App.toast(`+1 view recorded for /${p.username}`);
      });
    },

    bindBadgesView() {
      document.getElementById("btn-create-custom-badge")?.addEventListener("click", () => {
        const icon = document.getElementById("inp-custom-badge-icon").value.trim() || "⚡";
        const name = document.getElementById("inp-custom-badge-name").value.trim();
        if (!name) {
          ns.App.toast("Enter a badge name first!");
          return;
        }
        const id = "cb_" + Date.now();
        ns.Storage.state.customBadges.push({ id, icon, name, desc: "Custom badge" });
        const p = ns.Storage.getCurrent();
        p.equippedBadges = p.equippedBadges || [];
        p.equippedBadges.push(id);
        ns.Storage.save();
        document.getElementById("inp-custom-badge-name").value = "";
        this.render();
        ns.App.toast(`Created & equipped "${name}"!`);
      });
    },

    bindSettingsView() {
      document.getElementById("set-username")?.addEventListener("change", (e) => {
        const clean = e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 28);
        if (!clean) return;
        const p = ns.Storage.getCurrent();
        p.username = clean;
        ns.Storage.save();
        this.render();
        ns.App.toast(`Username updated to /${clean}`);
      });

      document.getElementById("set-displayname")?.addEventListener("input", (e) => {
        const p = ns.Storage.getCurrent();
        p.name = e.target.value;
        ns.Storage.save();
      });

      document.getElementById("btn-open-alias-manager")?.addEventListener("click", () => this.openAliasManagerModal());

      document.getElementById("btn-toggle-email")?.addEventListener("click", () => {
        const inp = document.getElementById("set-email");
        inp.type = inp.type === "password" ? "text" : "password";
      });

      document.getElementById("set-email")?.addEventListener("change", (e) => {
        ns.Storage.state.email = e.target.value;
        ns.Storage.save();
      });

      document.getElementById("btn-settings-discord")?.addEventListener("click", () => this.openDiscordModal());

      document.getElementById("btn-export-json")?.addEventListener("click", () => {
        const blob = new Blob([ns.Storage.exportJSON()], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "biostudio-backup.json";
        a.click();
      });

      document.getElementById("input-import-json")?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            if (ns.Storage.importJSON(JSON.parse(reader.result))) {
              this.render();
              ns.App.toast("Backup imported successfully!");
            }
          } catch (_) {
            ns.App.toast("Invalid JSON file");
          }
        };
        reader.readAsText(file);
      });
    },

    bindCustomizeView() {
      const readDataUrl = (file, cb) => {
        const r = new FileReader();
        r.onload = () => cb(r.result);
        r.readAsDataURL(file);
      };

      document.getElementById("file-bg")?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const p = ns.Storage.getCurrent();
        if (file.type.startsWith("video/")) {
          p.bgUrl = URL.createObjectURL(file);
          p.bgType = "video";
          ns.Storage.save();
          this.render();
          ns.App.toast("Video background loaded!");
        } else {
          readDataUrl(file, (url) => {
            p.bgUrl = url;
            p.bgType = "image";
            ns.Storage.save();
            this.render();
            ns.App.toast("Background image updated!");
          });
        }
      });

      document.getElementById("inp-bg-url")?.addEventListener("change", (e) => {
        const val = e.target.value.trim();
        if (!val) return;
        const p = ns.Storage.getCurrent();
        p.bgUrl = val;
        p.bgType = /\.(mp4|webm|ogg)(\?.*)?$/i.test(val) ? "video" : "image";
        ns.Storage.save();
        this.render();
      });

      document.getElementById("file-avatar")?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        readDataUrl(file, (url) => {
          const p = ns.Storage.getCurrent();
          p.avatarUrl = url;
          ns.Storage.save();
          this.render();
          ns.App.toast("Avatar updated!");
        });
      });

      document.getElementById("inp-avatar-url")?.addEventListener("change", (e) => {
        const val = e.target.value.trim();
        if (!val) return;
        const p = ns.Storage.getCurrent();
        p.avatarUrl = val;
        ns.Storage.save();
        this.render();
      });

      document.getElementById("file-cursor")?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        readDataUrl(file, (url) => {
          const p = ns.Storage.getCurrent();
          p.cursorUrl = url;
          ns.Storage.save();
          ns.App.toast("Custom cursor uploaded!");
        });
      });

      document.getElementById("btn-clear-cursor")?.addEventListener("click", () => {
        const p = ns.Storage.getCurrent();
        p.cursorUrl = "";
        ns.Storage.save();
        ns.App.toast("Reset to default cursor");
      });

      document.getElementById("btn-open-audio-modal")?.addEventListener("click", () => this.openAudioModal());
      document.getElementById("inp-music-title-quick")?.addEventListener("input", (e) => {
        const p = ns.Storage.getCurrent();
        p.music.title = e.target.value;
        ns.Storage.save();
      });

      document.getElementById("cust-bio")?.addEventListener("input", (e) => {
        const p = ns.Storage.getCurrent();
        p.bio = e.target.value;
        ns.Storage.save();
      });

      document.getElementById("btn-open-discord-modal")?.addEventListener("click", () => this.openDiscordModal());
      document.getElementById("btn-open-effects-modal")?.addEventListener("click", () => this.openEffectsModal());

      document.getElementById("cust-opacity")?.addEventListener("input", (e) => {
        document.getElementById("val-opacity").textContent = e.target.value;
        const p = ns.Storage.getCurrent();
        p.cardOpacity = Number(e.target.value);
        ns.Storage.save();
      });

      document.getElementById("cust-blur")?.addEventListener("input", (e) => {
        document.getElementById("val-blur").textContent = e.target.value;
        const p = ns.Storage.getCurrent();
        p.cardBlur = Number(e.target.value);
        ns.Storage.save();
      });

      document.getElementById("cust-bg-effect")?.addEventListener("change", (e) => {
        const p = ns.Storage.getCurrent();
        p.bgEffect = e.target.value;
        ns.Storage.save();
      });

      document.getElementById("cust-location")?.addEventListener("input", (e) => {
        const p = ns.Storage.getCurrent();
        p.location = e.target.value;
        ns.Storage.save();
      });

      ["username", "socials", "badges"].forEach((key) => {
        document.getElementById("toggle-glow-" + key)?.addEventListener("click", () => {
          const p = ns.Storage.getCurrent();
          const prop = "glow" + this.capitalize(key);
          p[prop] = p[prop] === false ? true : false;
          ns.Storage.save();
          this.render();
        });
      });

      const bindColor = (inpId, hexId, prop) => {
        document.getElementById(inpId)?.addEventListener("input", (e) => {
          document.getElementById(hexId).textContent = e.target.value;
          const p = ns.Storage.getCurrent();
          p[prop] = e.target.value;
          ns.Storage.save();
        });
      };
      bindColor("col-accent", "hex-accent", "accentColor");
      bindColor("col-text", "hex-text", "textColor");
      bindColor("col-bg", "hex-bg", "bgColor");
      bindColor("col-icon", "hex-icon", "iconColor");

      document.getElementById("btn-toggle-gradient")?.addEventListener("click", () => {
        const p = ns.Storage.getCurrent();
        p.profileGradient = !p.profileGradient;
        ns.Storage.save();
        this.render();
      });
    },

    bindLinksView() {},

    bindImageHostAndTemplates() {
      document.getElementById("file-image-host")?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = reader.result;
          document.getElementById("image-host-result").classList.remove("hidden");
          document.getElementById("image-host-preview").src = dataUrl;
          document.getElementById("image-host-url-out").value = dataUrl;
          ns.App.toast("Image uploaded & ready!");
        };
        reader.readAsDataURL(file);
      });

      document.getElementById("btn-copy-hosted-url")?.addEventListener("click", () => {
        const val = document.getElementById("image-host-url-out").value;
        navigator.clipboard?.writeText(val).catch(() => {});
        ns.App.toast("Copied image Data URL!");
      });

      document.getElementById("btn-use-hosted-avatar")?.addEventListener("click", () => {
        const val = document.getElementById("image-host-url-out").value;
        const p = ns.Storage.getCurrent();
        p.avatarUrl = val;
        ns.Storage.save();
        this.render();
        ns.App.toast("Applied as Avatar!");
      });

      document.getElementById("btn-use-hosted-bg")?.addEventListener("click", () => {
        const val = document.getElementById("image-host-url-out").value;
        const p = ns.Storage.getCurrent();
        p.bgUrl = val;
        p.bgType = "image";
        ns.Storage.save();
        this.render();
        ns.App.toast("Applied as Background!");
      });
    },

    bindModalsAndShortcuts() {
      const backdrop = document.getElementById("modal-backdrop");
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) this.closeModal();
      });

      document.getElementById("btn-open-search")?.addEventListener("click", () => this.openSearchModal());
      document.getElementById("btn-help-center")?.addEventListener("click", () => this.openHelpModal());

      document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          this.openSearchModal();
        } else if (e.key === "Escape") {
          this.closeModal();
        }
      });
    },

    showModal(title, bodyHtml, onReady) {
      const backdrop = document.getElementById("modal-backdrop");
      const box = document.getElementById("modal-content");
      box.innerHTML = `
        <div class="modal-header">
          <div class="modal-title">${title}</div>
          <button class="modal-close" id="modal-close-btn" type="button">✕</button>
        </div>
        <div>${bodyHtml}</div>
      `;
      backdrop.classList.remove("hidden");
      document.getElementById("modal-close-btn").addEventListener("click", () => this.closeModal());
      if (onReady) onReady(box);
    },

    closeModal() {
      document.getElementById("modal-backdrop").classList.add("hidden");
    },

    openAliasManagerModal() {
      const st = ns.Storage.state;
      const renderRows = () =>
        st.profiles
          .map(
            (prof) => `
          <div class="active-link-row" style="margin-bottom:8px;">
            <div>
              <div style="font-weight:700; font-size:13.5px;">/${prof.username} ${prof.id === st.activeProfileId ? '<span class="new-pill">Active</span>' : ""}</div>
              <div class="muted-text">Display: ${prof.name || prof.username} • ${prof.views || 0} views</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="purple-pill-sm" data-open-prof="${prof.username}" type="button">Open Page</button>
              <button class="purple-pill-sm" data-select-prof="${prof.id}" type="button">Edit</button>
              ${st.profiles.length > 1 ? `<button class="purple-pill-sm" style="background:rgba(239,68,68,0.2);border-color:rgba(239,68,68,0.4);color:#fca5a5;" data-del-prof="${prof.id}" type="button">✕</button>` : ""}
            </div>
          </div>`
          )
          .join("");

      this.showModal(
        "Alias & Profile Pages Manager",
        `
        <p class="muted-text" style="margin-bottom:12px;">Create separate profile pages (e.g. <b>/tien</b>, <b>/namprohaha</b>). Each alias has its own card design, music, links, and public URL.</p>
        <div style="display:flex; gap:8px; margin-bottom:16px;">
          <input id="modal-new-alias" class="asset-url-input" style="font-size:13px; padding:9px 12px;" type="text" placeholder="Enter new username (e.g. vip)" />
          <button id="modal-create-alias-btn" class="purple-solid-btn" type="button">Create Page</button>
        </div>
        <div id="modal-alias-list">${renderRows()}</div>
        `,
        (box) => {
          box.querySelector("#modal-create-alias-btn").addEventListener("click", () => {
            const slug = box.querySelector("#modal-new-alias").value.trim();
            if (!slug) return;
            const res = ns.Storage.createAliasProfile(slug);
            ns.App.toast(res.message);
            this.render();
            this.openAliasManagerModal();
          });

          box.querySelectorAll("[data-open-prof]").forEach((btn) => {
            btn.addEventListener("click", () => {
              this.closeModal();
              ns.App.openPublicProfile(btn.dataset.openProf);
            });
          });

          box.querySelectorAll("[data-select-prof]").forEach((btn) => {
            btn.addEventListener("click", () => {
              ns.Storage.setActive(btn.dataset.selectProf);
              this.render();
              this.closeModal();
              ns.App.toast(`Editing /${ns.Storage.getCurrent().username}`);
            });
          });

          box.querySelectorAll("[data-del-prof]").forEach((btn) => {
            btn.addEventListener("click", () => {
              ns.Storage.deleteProfile(btn.dataset.delProf);
              this.render();
              this.openAliasManagerModal();
            });
          });
        }
      );
    },

    openDiscordModal() {
      const p = ns.Storage.getCurrent();
      this.showModal(
        "Discord Presence Widget",
        `
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="form-group">
            <label>Widget Mode</label>
            <select id="m-disc-mode" class="dark-select">
              <option value="manual" ${p.discord.mode === "manual" ? "selected" : ""}>Custom Manual Card (like hw5u)</option>
              <option value="lanyard" ${p.discord.mode === "lanyard" ? "selected" : ""}>Live Sync via Discord User ID (Lanyard)</option>
              <option value="hidden" ${p.discord.mode === "hidden" ? "selected" : ""}>Hidden</option>
            </select>
          </div>
          <div class="form-group">
            <label>Discord User ID (for Live Lanyard Sync)</label>
            <div style="display:flex; gap:8px;">
              <input id="m-disc-id" class="asset-url-input" style="padding:9px;" type="text" value="${p.discord.userId || ""}" placeholder="17-20 digit Discord User ID" />
              <button id="m-disc-sync" class="purple-solid-btn" type="button">Sync</button>
            </div>
          </div>
          <div class="form-group">
            <label>Discord Username</label>
            <input id="m-disc-name" class="asset-url-input" style="padding:9px;" type="text" value="${p.discord.username || "hw5u"}" />
          </div>
          <div class="form-group">
            <label>Status Dot</label>
            <select id="m-disc-status" class="dark-select">
              <option value="online" ${p.discord.status === "online" ? "selected" : ""}>Online (Green)</option>
              <option value="idle" ${p.discord.status === "idle" ? "selected" : ""}>Idle (Yellow)</option>
              <option value="dnd" ${p.discord.status === "dnd" ? "selected" : ""}>Do Not Disturb (Red)</option>
              <option value="offline" ${p.discord.status === "offline" ? "selected" : ""}>Offline (Gray)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Activity / Last Seen Text</label>
            <input id="m-disc-act" class="asset-url-input" style="padding:9px;" type="text" value="${p.discord.activity || ""}" />
          </div>
          <div class="form-group">
            <label>Button URL</label>
            <input id="m-disc-url" class="asset-url-input" style="padding:9px;" type="text" value="${p.discord.btnUrl || "https://discord.com"}" />
          </div>
          <button id="m-disc-save" class="purple-solid-btn" type="button">Save Discord Settings</button>
        </div>
        `,
        (box) => {
          box.querySelector("#m-disc-sync").addEventListener("click", async () => {
            const id = box.querySelector("#m-disc-id").value.trim();
            const res = await ns.DiscordSync.fetchLanyard(id);
            if (!res.ok) {
              ns.App.toast(res.message);
              return;
            }
            Object.assign(p.discord, res.data, { mode: "lanyard", userId: id });
            ns.Storage.save();
            this.render();
            ns.App.toast(`Synced Discord: ${res.data.username}`);
            this.closeModal();
          });

          box.querySelector("#m-disc-save").addEventListener("click", () => {
            p.discord.mode = box.querySelector("#m-disc-mode").value;
            p.discord.userId = box.querySelector("#m-disc-id").value.trim();
            p.discord.username = box.querySelector("#m-disc-name").value.trim() || "hw5u";
            p.discord.status = box.querySelector("#m-disc-status").value;
            p.discord.activity = box.querySelector("#m-disc-act").value;
            p.discord.btnUrl = box.querySelector("#m-disc-url").value.trim() || "https://discord.com";
            ns.Storage.save();
            this.render();
            this.closeModal();
            ns.App.toast("Saved Discord presence!");
          });
        }
      );
    },

    openEffectsModal() {
      const p = ns.Storage.getCurrent();
      const opts = (arr, cur) =>
        arr.map((o) => `<option value="${o.id}" ${o.id === cur ? "selected" : ""}>${o.label}</option>`).join("");

      this.showModal(
        "Typography, Avatar Frame & Card Effects",
        `
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="form-group">
            <label>Display Name Font</label>
            <select id="m-eff-nfont" class="dark-select">${opts(ns.FONTS, p.nameFont)}</select>
          </div>
          <div class="form-group">
            <label>Avatar Speech Badge (e.g. ?)</label>
            <input id="m-eff-badge" class="asset-url-input" style="padding:9px;" maxlength="4" value="${p.badge || ""}" placeholder="?" />
          </div>
          <div class="form-group">
            <label>Avatar Frame Effect</label>
            <select id="m-eff-avatar" class="dark-select">${opts(ns.AVATAR_EFFECTS, p.avatarEffect)}</select>
          </div>
          <div class="form-group">
            <label>Username Text Effect</label>
            <select id="m-eff-name" class="dark-select">${opts(ns.NAME_EFFECTS, p.nameEffect)}</select>
          </div>
          <div class="form-group">
            <label>Profile Card Effect</label>
            <select id="m-eff-card" class="dark-select">${opts(ns.CARD_EFFECTS, p.cardEffect)}</select>
          </div>
          <button id="m-eff-save" class="purple-solid-btn" type="button">Apply Effects</button>
        </div>
        `,
        (box) => {
          box.querySelector("#m-eff-save").addEventListener("click", () => {
            p.nameFont = box.querySelector("#m-eff-nfont").value;
            p.badge = box.querySelector("#m-eff-badge").value;
            p.avatarEffect = box.querySelector("#m-eff-avatar").value;
            p.nameEffect = box.querySelector("#m-eff-name").value;
            p.cardEffect = box.querySelector("#m-eff-card").value;
            ns.Storage.save();
            this.render();
            this.closeModal();
            ns.App.toast("Updated effects!");
          });
        }
      );
    },

    openAudioModal() {
      const p = ns.Storage.getCurrent();
      this.showModal(
        "Audio & Music Player Manager",
        `
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="form-group">
            <label>Track Title</label>
            <input id="m-aud-title" class="asset-url-input" style="padding:9px;" value="${p.music.title || "4..."}" />
          </div>
          <div class="form-group">
            <label>Upload MP3 / WAV / OGG from Device</label>
            <label class="asset-dropzone" style="min-height:80px;">
              <span>🎵 Choose Audio File</span>
              <small id="m-aud-file-lbl">${p.music.audioFileName || "Default built-in ambient rain"}</small>
              <input id="m-aud-file" type="file" accept="audio/*" hidden />
            </label>
          </div>
          <div class="form-group">
            <label>Volume (${p.music.volume ?? 75}%)</label>
            <input id="m-aud-vol" class="purple-slider" type="range" min="0" max="100" value="${p.music.volume ?? 75}" />
          </div>
          <button id="m-aud-save" class="purple-solid-btn" type="button">Save Audio Settings</button>
        </div>
        `,
        (box) => {
          box.querySelector("#m-aud-file").addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (!file) return;
            p.music.audioUrl = URL.createObjectURL(file);
            p.music.audioFileName = file.name;
            p.music.title = file.name.replace(/\.[^/.]+$/, "");
            box.querySelector("#m-aud-title").value = p.music.title;
            box.querySelector("#m-aud-file-lbl").textContent = file.name;
          });

          box.querySelector("#m-aud-save").addEventListener("click", () => {
            p.music.title = box.querySelector("#m-aud-title").value || "4...";
            p.music.volume = Number(box.querySelector("#m-aud-vol").value);
            ns.Storage.save();
            this.render();
            this.closeModal();
            ns.App.toast("Audio settings saved!");
          });
        }
      );
    },

    openAddLinkModal(platformKey, meta) {
      this.showModal(
        `Add ${meta.name} Link`,
        `
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="form-group">
            <label>Profile URL</label>
            <input id="m-link-url" class="asset-url-input" style="padding:10px; font-size:13px;" type="text" placeholder="${meta.placeholder}" />
          </div>
          <button id="m-link-add" class="purple-solid-btn" type="button">Add to Profile</button>
        </div>
        `,
        (box) => {
          const inp = box.querySelector("#m-link-url");
          setTimeout(() => inp.focus(), 50);
          box.querySelector("#m-link-add").addEventListener("click", () => {
            const raw = inp.value.trim();
            if (!raw) return;
            const url = /^(https?:|mailto:|bitcoin:)/i.test(raw) ? raw : "https://" + raw;
            const p = ns.Storage.getCurrent();
            p.socials = p.socials || [];
            p.socials.push({ platform: platformKey, url });
            ns.Storage.save();
            this.render();
            this.closeModal();
            ns.App.toast(`Added ${meta.name}!`);
          });
        }
      );
    },

    openSearchModal() {
      const items = [
        { label: "Account Overview", action: () => this.switchView("overview") },
        { label: "Account Analytics", action: () => this.switchView("analytics") },
        { label: "Badges & Custom Badges", action: () => this.switchView("badges") },
        { label: "Account Settings & Username", action: () => this.switchView("settings") },
        { label: "Customize Appearance, Avatar & Effects", action: () => this.switchView("customize") },
        { label: "Social Media Links", action: () => this.switchView("links") },
        { label: "Profile Templates", action: () => this.switchView("templates") },
        { label: "Manage Aliases (Create New Profile Page)", action: () => this.openAliasManagerModal() },
        { label: "Open My Public Profile Page", action: () => ns.App.openPublicProfile(ns.Storage.getCurrent().username) }
      ];

      this.showModal(
        "Quick Feature Search",
        `
        <input id="m-search-inp" class="asset-url-input" style="padding:10px; font-size:13px; margin-bottom:12px;" type="text" placeholder="Type to search features..." />
        <div id="m-search-results" style="display:flex; flex-direction:column; gap:6px;"></div>
        `,
        (box) => {
          const inp = box.querySelector("#m-search-inp");
          const resBox = box.querySelector("#m-search-results");
          const renderList = (q = "") => {
            resBox.innerHTML = "";
            items
              .filter((it) => it.label.toLowerCase().includes(q.toLowerCase()))
              .forEach((it) => {
                const b = document.createElement("button");
                b.type = "button";
                b.className = "manage-row-btn";
                b.style.justifyContent = "flex-start";
                b.textContent = it.label;
                b.addEventListener("click", () => {
                  this.closeModal();
                  it.action();
                });
                resBox.appendChild(b);
              });
          };
          renderList();
          inp.addEventListener("input", () => renderList(inp.value));
          setTimeout(() => inp.focus(), 50);
        }
      );
    },

    openHelpModal() {
      this.showModal(
        "Quick Guide — Dashboard & Profile Pages",
        `
        <div style="display:flex; flex-direction:column; gap:10px; font-size:13px; color:#d4d4d8; line-height:1.5;">
          <p><strong>1. Home Dashboard (/account):</strong> Manage your account overview, badges, settings, links, and appearance.</p>
          <p><strong>2. Create Multiple Profile Pages:</strong> Click <b>+ New Page</b> or <b>Manage Aliases</b> to create pages like <code>/tien</code> or <code>/namprohaha</code>.</p>
          <p><strong>3. View Public Bio Card:</strong> Click <b>My Page</b> in the bottom-left sidebar or visit <code>/&lt;username&gt;</code> directly on your Vercel domain.</p>
        </div>
        `
      );
    },

    capitalize(str) {
      return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
    }
  };
})(window.BioStudio);
