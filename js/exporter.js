(function () {
  window.BioStudio = window.BioStudio || {};

  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportJson(profile) {
    const slug = (profile.slug || "profile").trim() || "profile";
    downloadBlob(slug + ".json", JSON.stringify(profile, null, 2), "application/json");
  }

  async function exportStandaloneHtml(profile) {
    const cssPaths = ["./css/base.css", "./css/card.css", "./css/effects.css"];
    const jsPaths = [
      "./js/config.js",
      "./js/icons.js",
      "./js/discord.js",
      "./js/player.js",
      "./js/effects.js",
      "./js/renderer.js"
    ];

    let combinedCss = "";
    let combinedJs = "";

    try {
      const cssTexts = await Promise.all(cssPaths.map((p) => fetch(p).then((r) => r.text())));
      combinedCss = cssTexts.join("\n");
      const jsTexts = await Promise.all(jsPaths.map((p) => fetch(p).then((r) => r.text())));
      combinedJs = jsTexts.join("\n");
    } catch (e) {
      alert("Để xuất HTML độc lập, hãy chạy trang qua HTTP server (ví dụ Live Server hoặc python -m http.server). Bạn vẫn có thể xuất JSON bình thường!");
      return;
    }

    const safeProfileJson = JSON.stringify(profile).replace(/<\/script>/gi, "<\\/script>");
    const title = (profile.displayName || "").trim() || "BioLinks Profile";

    const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Playfair+Display:wght@600;700&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet" />
  <style>${combinedCss}</style>
</head>
<body>
  <div id="bg-layer" class="bg-layer">
    <img id="bg-image" class="bg-media hidden" alt="" />
    <video id="bg-video" class="bg-media hidden" autoplay loop muted playsinline></video>
    <div id="bg-overlay" class="bg-overlay"></div>
  </div>
  <canvas id="fx-canvas" class="fx-canvas"></canvas>
  <div id="cursor-orb" class="cursor-orb hidden"></div>
  <div id="enter-overlay" class="enter-overlay hidden">
    <div class="enter-content">
      <span id="enter-text" class="enter-text">click to enter...</span>
    </div>
  </div>
  <div id="preview-url-pill" class="hidden"></div>
  <main id="stage" class="stage">
    <section id="profile-card" class="profile-card">
      <div id="card-meta-row" class="card-meta-row hidden">
        <div id="views-pill" class="views-pill hidden">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          <span id="views-count">0</span>
        </div>
        <div id="badges-list" class="badges-list"></div>
      </div>
      <div class="profile-header">
        <div id="avatar-wrapper" class="avatar-wrapper">
          <img id="profile-avatar" class="profile-avatar hidden" alt="Avatar" />
          <div id="avatar-placeholder" class="avatar-placeholder"></div>
          <span id="avatar-status-dot" class="avatar-status-dot hidden"></span>
        </div>
        <div class="profile-identity">
          <h1 id="profile-name" class="profile-name"></h1>
          <p id="profile-location" class="profile-location hidden"></p>
        </div>
      </div>
      <p id="profile-bio" class="profile-bio hidden"></p>
      <div id="discord-box" class="discord-box hidden">
        <div class="discord-avatar-wrap">
          <img id="discord-avatar" class="discord-avatar" alt="Discord" />
          <span id="discord-status-badge" class="discord-status-badge offline"></span>
        </div>
        <div class="discord-info">
          <div class="discord-top">
            <span id="discord-username" class="discord-username"></span>
            <span id="discord-tag" class="discord-tag">Lanyard</span>
          </div>
          <p id="discord-activity" class="discord-activity"></p>
        </div>
      </div>
      <div id="socials-row" class="socials-row hidden"></div>
      <div id="links-stack" class="links-stack hidden"></div>
      <div id="audio-widget" class="audio-widget hidden">
        <button id="audio-play-btn" class="audio-play-btn" aria-label="Play">
          <svg id="icon-play" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>
          <svg id="icon-pause" class="hidden" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
        </button>
        <div class="audio-meta">
          <span id="audio-title" class="audio-title"></span>
          <div class="audio-progress-wrap" id="audio-progress-wrap"><div id="audio-progress-bar" class="audio-progress-bar"></div></div>
        </div>
        <div class="audio-volume-wrap">
          <button id="audio-mute-btn" class="audio-mute-btn" aria-label="Mute">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
          </button>
          <input id="audio-volume" type="range" min="0" max="1" step="0.02" value="0.5" />
        </div>
        <audio id="bg-audio" loop preload="metadata"></audio>
      </div>
    </section>
  </main>
  <script>${combinedJs}</script>
  <script>
    const PROFILE = ${safeProfileJson};
    window.BioStudio.Player.initPlayer();
    window.BioStudio.Effects.initInteractiveEffects(() => PROFILE);
    window.BioStudio.Renderer.renderProfile(PROFILE);
    if (PROFILE.media && PROFILE.media.enterEnabled) {
      const overlay = document.getElementById("enter-overlay");
      overlay.classList.remove("hidden");
      overlay.addEventListener("click", () => {
        overlay.classList.add("fade-out");
        window.BioStudio.Player.tryAutoPlay();
      }, { once: true });
    }
  </script>
</body>
</html>`;

    const slug = (profile.slug || "index").trim() || "index";
    downloadBlob(slug === "index" ? "index.html" : `${slug}.html`, html, "text/html");
  }

  window.BioStudio.Exporter = {
    exportJson,
    exportStandaloneHtml
  };
})();
