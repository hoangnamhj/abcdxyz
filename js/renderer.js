(function () {
  window.BioStudio = window.BioStudio || {};
  const { SOCIAL_PLATFORMS, BADGE_CATALOG, FONT_MAP } = window.BioStudio.Config;
  const { SOCIAL_SVGS, BADGE_SVGS } = window.BioStudio.Icons;
  const { syncDiscord } = window.BioStudio.Discord;
  const { syncAudio } = window.BioStudio.Player;
  const { setupParticles, applyNameEffect } = window.BioStudio.Effects;

  function hexToRgb(hex) {
    const clean = (hex || "#0d0f14").replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return "13, 15, 20";
    return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
  }

  function resolveSocialUrl(platformKey, rawValue) {
    const val = (rawValue || "").trim();
    if (!val) return "#";
    if (/^(https?:\/\/|mailto:)/i.test(val)) return val;
    const platform = SOCIAL_PLATFORMS[platformKey] || SOCIAL_PLATFORMS.custom;
    return platform.baseUrl + val.replace(/^@/, "");
  }

  function renderProfile(profile) {
    const root = document.documentElement;
    const t = profile.theme;
    const m = profile.media;

    // CSS Variables
    root.style.setProperty("--accent", t.accentColor || "#ffffff");
    root.style.setProperty("--card-bg-rgb", hexToRgb(t.cardBg));
    root.style.setProperty("--card-opacity", ((t.cardOpacity ?? 62) / 100).toFixed(2));
    root.style.setProperty("--card-blur", (t.cardBlur ?? 16) + "px");
    root.style.setProperty("--card-radius", (t.cardRadius ?? 20) + "px");
    root.style.setProperty("--font-main", FONT_MAP[t.font] || FONT_MAP.pixel);

    // Top URL pill & Page title
    const slug = (profile.slug || "").trim();
    const displayName = (profile.displayName || "").trim();
    document.getElementById("preview-url-pill").textContent = "abc.xyz/" + (slug || "username");
    document.title = displayName ? `${displayName} — BioLinks` : "BioLinks Profile Studio";

    // Background Media
    const bgImg = document.getElementById("bg-image");
    const bgVid = document.getElementById("bg-video");
    const bgOverlay = document.getElementById("bg-overlay");
    const bgUrl = (m.bgUrl || "").trim();

    bgOverlay.style.background = `rgba(5, 6, 9, ${((m.bgDim ?? 55) / 100).toFixed(2)})`;
    const blurFilter = (m.bgBlur || 0) > 0 ? `blur(${m.bgBlur}px)` : "none";

    if (m.bgType === "image" && bgUrl) {
      bgVid.pause();
      bgVid.classList.add("hidden");
      bgImg.src = bgUrl;
      bgImg.style.filter = blurFilter;
      bgImg.classList.remove("hidden");
    } else if (m.bgType === "video" && bgUrl) {
      bgImg.classList.add("hidden");
      if (bgVid.getAttribute("src") !== bgUrl) {
        bgVid.src = bgUrl;
      }
      bgVid.style.filter = blurFilter;
      bgVid.classList.remove("hidden");
      bgVid.play().catch(() => {});
    } else {
      bgImg.classList.add("hidden");
      bgVid.pause();
      bgVid.classList.add("hidden");
    }

    // Enter Overlay text
    document.getElementById("enter-text").textContent = (m.enterText || "").trim() || "click to enter...";

    // Views & Badges Row
    const metaRow = document.getElementById("card-meta-row");
    const viewsPill = document.getElementById("views-pill");
    const badgesList = document.getElementById("badges-list");

    if (profile.showViews) {
      viewsPill.classList.remove("hidden");
      document.getElementById("views-count").textContent = Number(profile.views || 0).toLocaleString();
    } else {
      viewsPill.classList.add("hidden");
    }

    badgesList.innerHTML = "";
    const activeBadges = Array.isArray(profile.badges) ? profile.badges : [];
    activeBadges.forEach((bId) => {
      const meta = BADGE_CATALOG.find((item) => item.id === bId);
      if (!meta) return;
      const span = document.createElement("span");
      span.className = "badge-chip";
      span.title = meta.label;
      span.innerHTML = BADGE_SVGS[bId] || "";
      badgesList.appendChild(span);
    });

    if (profile.showViews || activeBadges.length > 0) {
      metaRow.classList.remove("hidden");
    } else {
      metaRow.classList.add("hidden");
    }

    // Avatar
    const avatarImg = document.getElementById("profile-avatar");
    const avatarPh = document.getElementById("avatar-placeholder");
    const avatarUrl = (profile.avatar || "").trim();
    if (avatarUrl) {
      avatarImg.src = avatarUrl;
      avatarImg.classList.remove("hidden");
      avatarPh.classList.add("hidden");
    } else {
      avatarImg.classList.add("hidden");
      avatarPh.classList.remove("hidden");
    }

    // Name & Placeholder handling (no hardcoded 'tien!' fallback)
    const nameEl = document.getElementById("profile-name");
    if (displayName) {
      nameEl.classList.remove("is-placeholder");
      applyNameEffect(nameEl, displayName, t.nameFx, false);
    } else {
      nameEl.classList.add("is-placeholder");
      applyNameEffect(nameEl, "Your Name", "none", true);
    }

    // Location
    const locEl = document.getElementById("profile-location");
    const locText = (profile.location || "").trim();
    if (locText) {
      locEl.textContent = "⌖ " + locText;
      locEl.classList.remove("hidden");
    } else {
      locEl.classList.add("hidden");
    }

    // Bio
    const bioEl = document.getElementById("profile-bio");
    const bioText = (profile.bio || "").trim();
    if (bioText) {
      bioEl.textContent = bioText;
      bioEl.classList.remove("hidden");
    } else {
      bioEl.classList.add("hidden");
    }

    // Discord Presence
    syncDiscord(profile.discord);

    // Social Icons (Hidden when empty — no pre-populated platforms)
    const socialsRow = document.getElementById("socials-row");
    socialsRow.innerHTML = "";
    const socials = Array.isArray(profile.socials) ? profile.socials : [];
    if (socials.length > 0) {
      socialsRow.classList.remove("hidden");
      socials.forEach((item) => {
        const plat = SOCIAL_PLATFORMS[item.platform] || SOCIAL_PLATFORMS.custom;
        const a = document.createElement("a");
        a.className = "social-icon-btn";
        a.href = resolveSocialUrl(item.platform, item.value);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.title = plat.label;
        a.innerHTML = SOCIAL_SVGS[item.platform] || SOCIAL_SVGS.custom;
        socialsRow.appendChild(a);
      });
    } else {
      socialsRow.classList.add("hidden");
    }

    // Featured Links Stack
    const linksStack = document.getElementById("links-stack");
    linksStack.innerHTML = "";
    const links = Array.isArray(profile.links) ? profile.links : [];
    if (links.length > 0) {
      linksStack.classList.remove("hidden");
      links.forEach((lnk) => {
        const a = document.createElement("a");
        a.className = "link-banner-btn";
        a.href = resolveSocialUrl("custom", lnk.url);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `
          <div>
            <span class="link-banner-title">${escapeHtml(lnk.title || "Link")}</span>
            ${lnk.subtitle ? `<span class="link-banner-sub">${escapeHtml(lnk.subtitle)}</span>` : ""}
          </div>
          <span>↗</span>
        `;
        linksStack.appendChild(a);
      });
    } else {
      linksStack.classList.add("hidden");
    }

    // Audio & Ambient Particles
    syncAudio(m);
    setupParticles(t.particleFx);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.BioStudio.Renderer = {
    renderProfile,
    resolveSocialUrl
  };
})();
