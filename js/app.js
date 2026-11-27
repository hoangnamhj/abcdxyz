/* =========================================================
   APP.JS — Khởi tạo Studio, Gắn sự kiện tương tác & Chế độ Toàn màn hình
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function populateSelects() {
    const fill = (id, list) => {
      const el = document.getElementById(id);
      el.innerHTML = "";
      list.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.label;
        el.appendChild(opt);
      });
    };

    fill("sel-name-font", ns.FONTS);
    fill("sel-body-font", ns.FONTS);
    fill("sel-bg-effect", ns.BG_EFFECTS);
    fill("sel-avatar-effect", ns.AVATAR_EFFECTS);
    fill("sel-name-effect", ns.NAME_EFFECTS);
    fill("sel-card-effect", ns.CARD_EFFECTS);

    const socialSel = document.getElementById("sel-social-platform");
    Object.entries(ns.SOCIAL_PLATFORMS).forEach(([key, val]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = val.name;
      socialSel.appendChild(opt);
    });
  }

  function sanitizeSlug(raw) {
    return (raw || "")
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, "")
      .slice(0, 28) || "user";
  }

  function readFileAsDataURL(file, callback) {
    const reader = new FileReader();
    reader.onload = () => callback(reader.result);
    reader.readAsDataURL(file);
  }

  function commit(mutator) {
    const p = ns.Storage.getCurrent();
    mutator(p);
    ns.Storage.save();
    ns.Renderer.renderPreview(p);
  }

  function bindTabs() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-pane").forEach((pane) => pane.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
      });
    });
  }

  function bind3DTilt() {
    const stack = document.getElementById("profile-stack");
    const mainCard = document.getElementById("main-card");
    const musicCard = document.getElementById("music-card");

    stack.addEventListener("mousemove", (e) => {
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
      musicCard.style.transform = `rotateX(${rotX * 0.7}deg) rotateY(${rotY * 0.7}deg)`;
    });

    stack.addEventListener("mouseleave", () => {
      mainCard.style.transform = "";
      musicCard.style.transform = "";
    });
  }

  function bindEvents() {
    // Topbar Profile Switcher & URL
    document.getElementById("profile-select").addEventListener("change", (e) => {
      ns.Storage.setActive(e.target.value);
      ns.Renderer.renderAll(ns.Storage.getCurrent());
    });

    document.getElementById("btn-new-profile").addEventListener("click", () => {
      const created = ns.Storage.createNew();
      ns.Renderer.renderAll(created);
      showToast(`Đã tạo hồ sơ abc.xyz/${created.username}`);
    });

    document.getElementById("btn-delete-profile").addEventListener("click", () => {
      if (!ns.Storage.deleteCurrent()) {
        showToast("Cần giữ lại ít nhất 1 hồ sơ!");
        return;
      }
      ns.Renderer.renderAll(ns.Storage.getCurrent());
      showToast("Đã xóa hồ sơ");
    });

    const syncUsername = (val) => {
      const slug = sanitizeSlug(val);
      document.getElementById("topbar-username").value = slug;
      document.getElementById("inp-username").value = slug;
      commit((p) => { p.username = slug; });
      ns.Renderer.renderEditorInputs(ns.Storage.getCurrent());
    };

    document.getElementById("topbar-username").addEventListener("change", (e) => syncUsername(e.target.value));
    document.getElementById("inp-username").addEventListener("change", (e) => syncUsername(e.target.value));

    document.getElementById("btn-copy-url").addEventListener("click", () => {
      const p = ns.Storage.getCurrent();
      const fullLink = ns.Storage.getPublicUrl(p.username);
      navigator.clipboard?.writeText(fullLink).catch(() => {});
      showToast(`Đã sao chép: ${fullLink}`);
    });

    // Export / Import JSON
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const p = ns.Storage.getCurrent();
      const blob = new Blob([JSON.stringify(p, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${p.username}-profile.json`;
      a.click();
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          const imported = ns.Storage.importProfile(data);
          if (imported) {
            ns.Renderer.renderAll(imported);
            showToast(`Đã nhập hồ sơ abc.xyz/${imported.username}`);
          }
        } catch (_) {
          showToast("File JSON không hợp lệ!");
        }
      };
      reader.readAsText(file);
    });

    // Fullscreen Toggle
    document.getElementById("btn-fullscreen").addEventListener("click", () => {
      document.body.classList.add("fullscreen-mode");
      document.getElementById("btn-exit-fullscreen").classList.remove("hidden");
      showToast("Đang xem giao diện công khai (nhấn góc phải để sửa)");
    });

    document.getElementById("btn-exit-fullscreen").addEventListener("click", () => {
      document.body.classList.remove("fullscreen-mode");
      document.getElementById("btn-exit-fullscreen").classList.add("hidden");
    });

    // Like Button on Preview Card
    document.getElementById("btn-like").addEventListener("click", () => {
      const btn = document.getElementById("btn-like");
      const liked = btn.classList.toggle("liked");
      commit((p) => {
        p.likes = Math.max(0, (p.likes || 0) + (liked ? 1 : -1));
      });
      document.getElementById("inp-likes").value = ns.Storage.getCurrent().likes;
    });

    // Tab 1: Profile & Media
    document.getElementById("inp-name").addEventListener("input", (e) => commit((p) => { p.name = e.target.value; }));
    document.getElementById("inp-badge").addEventListener("input", (e) => commit((p) => { p.badge = e.target.value; }));
    document.getElementById("inp-bio").addEventListener("input", (e) => commit((p) => { p.bio = e.target.value; }));
    document.getElementById("inp-location").addEventListener("input", (e) => commit((p) => { p.location = e.target.value; }));
    document.getElementById("inp-likes").addEventListener("input", (e) => commit((p) => { p.likes = Number(e.target.value) || 0; }));
    document.getElementById("inp-views").addEventListener("input", (e) => commit((p) => { p.views = Number(e.target.value) || 0; }));

    document.getElementById("inp-avatar-url").addEventListener("change", (e) => {
      if (e.target.value.trim()) commit((p) => { p.avatarUrl = e.target.value.trim(); });
    });

    document.getElementById("file-avatar").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      readFileAsDataURL(file, (url) => {
        commit((p) => { p.avatarUrl = url; });
        showToast("Đã cập nhật Avatar");
      });
    });

    document.getElementById("inp-bg-url").addEventListener("change", (e) => {
      const val = e.target.value.trim();
      if (!val) return;
      const isVid = /\.(mp4|webm|ogg)(\?.*)?$/i.test(val);
      commit((p) => {
        p.bgUrl = val;
        p.bgType = isVid ? "video" : "image";
      });
    });

    document.getElementById("file-bg").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.type.startsWith("video/")) {
        const objUrl = URL.createObjectURL(file);
        commit((p) => { p.bgUrl = objUrl; p.bgType = "video"; });
      } else {
        readFileAsDataURL(file, (url) => {
          commit((p) => { p.bgUrl = url; p.bgType = "image"; });
        });
      }
      showToast("Đã cập nhật ảnh/video nền");
    });

    document.getElementById("inp-blur").addEventListener("input", (e) => {
      document.getElementById("val-blur").textContent = e.target.value;
      commit((p) => { p.cardBlur = Number(e.target.value); });
    });

    document.getElementById("inp-dim").addEventListener("input", (e) => {
      document.getElementById("val-dim").textContent = e.target.value;
      commit((p) => { p.bgDim = Number(e.target.value); });
    });

    // Tab 2: Fonts & Effects
    document.getElementById("sel-name-font").addEventListener("change", (e) => commit((p) => { p.nameFont = e.target.value; }));
    document.getElementById("sel-body-font").addEventListener("change", (e) => commit((p) => { p.bodyFont = e.target.value; }));
    document.getElementById("inp-name-size").addEventListener("input", (e) => {
      document.getElementById("val-name-size").textContent = e.target.value;
      commit((p) => { p.nameSize = Number(e.target.value); });
    });
    document.getElementById("inp-accent-color").addEventListener("input", (e) => commit((p) => { p.accentColor = e.target.value; }));
    document.getElementById("sel-bg-effect").addEventListener("change", (e) => commit((p) => { p.bgEffect = e.target.value; }));
    document.getElementById("sel-avatar-effect").addEventListener("change", (e) => commit((p) => { p.avatarEffect = e.target.value; }));
    document.getElementById("sel-name-effect").addEventListener("change", (e) => commit((p) => { p.nameEffect = e.target.value; }));
    document.getElementById("sel-card-effect").addEventListener("change", (e) => commit((p) => { p.cardEffect = e.target.value; }));

    // Tab 3: Discord Integration
    document.getElementById("sel-discord-mode").addEventListener("change", (e) => {
      commit((p) => { p.discord.mode = e.target.value; });
      ns.Renderer.renderEditorInputs(ns.Storage.getCurrent());
    });

    document.getElementById("btn-sync-discord").addEventListener("click", async () => {
      const id = document.getElementById("inp-discord-id").value.trim();
      const statusEl = document.getElementById("discord-sync-status");
      statusEl.textContent = "Đang kết nối Lanyard API...";
      const res = await ns.DiscordSync.fetchLanyard(id);
      if (!res.ok) {
        statusEl.textContent = res.message;
        showToast("Không đồng bộ được Discord ID");
        return;
      }
      commit((p) => {
        p.discord.mode = "lanyard";
        p.discord.userId = id;
        Object.assign(p.discord, res.data);
      });
      ns.Renderer.renderEditorInputs(ns.Storage.getCurrent());
      statusEl.textContent = `Đã đồng bộ thành công: ${res.data.username} (${res.data.status})`;
      showToast("Đã cập nhật trạng thái Discord!");
    });

    document.getElementById("inp-discord-name").addEventListener("input", (e) => commit((p) => { p.discord.username = e.target.value; }));
    document.getElementById("sel-discord-status").addEventListener("change", (e) => commit((p) => { p.discord.status = e.target.value; }));
    document.getElementById("inp-discord-activity").addEventListener("input", (e) => commit((p) => { p.discord.activity = e.target.value; }));
    document.getElementById("inp-discord-btn-text").addEventListener("input", (e) => commit((p) => { p.discord.btnText = e.target.value; }));
    document.getElementById("inp-discord-btn-url").addEventListener("input", (e) => commit((p) => { p.discord.btnUrl = e.target.value; }));

    document.getElementById("inp-discord-avatar").addEventListener("change", (e) => {
      if (e.target.value.trim()) commit((p) => { p.discord.avatarUrl = e.target.value.trim(); });
    });

    document.getElementById("file-discord-avatar").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      readFileAsDataURL(file, (url) => {
        commit((p) => { p.discord.avatarUrl = url; });
        showToast("Đã cập nhật Avatar Discord");
      });
    });

    // Tab 4: Social Platforms
    document.getElementById("btn-add-social").addEventListener("click", () => {
      const platform = document.getElementById("sel-social-platform").value;
      const rawUrl = document.getElementById("inp-social-url").value.trim();
      if (!rawUrl) {
        showToast("Vui lòng nhập đường dẫn mạng xã hội!");
        return;
      }
      const url = /^https?:\/\//i.test(rawUrl) ? rawUrl : "https://" + rawUrl;
      const p = ns.Storage.getCurrent();
      p.socials.push({ platform, url });
      ns.Storage.save();
      document.getElementById("inp-social-url").value = "";
      ns.Renderer.renderAll(p);
      showToast("Đã thêm liên kết!");
    });

    // Tab 5: Background Music
    document.getElementById("sel-music-visible").addEventListener("change", (e) => {
      commit((p) => { p.music.visible = e.target.value === "true"; });
    });

    document.getElementById("inp-music-title").addEventListener("input", (e) => {
      commit((p) => { p.music.title = e.target.value; });
    });

    document.getElementById("file-audio").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const objUrl = URL.createObjectURL(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      commit((p) => {
        p.music.audioUrl = objUrl;
        p.music.audioFileName = file.name;
        p.music.title = cleanName;
      });
      ns.Renderer.renderEditorInputs(ns.Storage.getCurrent());
      ns.MusicPlayer.play();
      showToast(`Đang phát: ${file.name}`);
    });

    document.getElementById("inp-music-cover").addEventListener("change", (e) => {
      commit((p) => { p.music.coverUrl = e.target.value.trim(); });
    });

    document.getElementById("file-music-cover").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      readFileAsDataURL(file, (url) => {
        commit((p) => { p.music.coverUrl = url; });
        showToast("Đã cập nhật ảnh bìa nhạc");
      });
    });

    document.getElementById("inp-volume").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      document.getElementById("val-volume").textContent = val;
      ns.MusicPlayer.setVolume(val);
      commit((p) => { p.music.volume = val; });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    populateSelects();
    ns.Storage.init();

    if (ns.Storage.isHttpHost() && window.location.host) {
      const prefixText = window.location.host + "/";
      document.querySelectorAll(".url-prefix, .input-with-prefix span").forEach((el) => {
        el.textContent = prefixText;
      });
    }
    ns.EffectsEngine.init(document.getElementById("bg-canvas"));
    ns.MusicPlayer.init();
    bindTabs();
    bind3DTilt();
    bindEvents();

    const current = ns.Storage.getCurrent();
    current.views = (current.views || 0) + 1;
    ns.Storage.save();
    ns.Renderer.renderAll(current);

    ns.DiscordSync.startAutoPoll(
      () => ns.Storage.getCurrent(),
      (updated) => ns.Renderer.renderPreview(updated)
    );
  });
})(window.BioStudio);
