(function () {
  window.BioStudio = window.BioStudio || {};

  let currentSrc = "";

  function initPlayer() {
    const audio = document.getElementById("bg-audio");
    const playBtn = document.getElementById("audio-play-btn");
    const iconPlay = document.getElementById("icon-play");
    const iconPause = document.getElementById("icon-pause");
    const muteBtn = document.getElementById("audio-mute-btn");
    const volSlider = document.getElementById("audio-volume");
    const progWrap = document.getElementById("audio-progress-wrap");
    const progBar = document.getElementById("audio-progress-bar");

    audio.volume = parseFloat(volSlider.value || "0.5");

    function updatePlayIcons() {
      if (audio.paused) {
        iconPlay.classList.remove("hidden");
        iconPause.classList.add("hidden");
      } else {
        iconPlay.classList.add("hidden");
        iconPause.classList.remove("hidden");
      }
    }

    playBtn.addEventListener("click", () => {
      if (!audio.src) return;
      if (audio.paused) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    });

    muteBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      muteBtn.style.opacity = audio.muted ? "0.45" : "1";
    });

    volSlider.addEventListener("input", (e) => {
      audio.volume = parseFloat(e.target.value);
      if (audio.volume > 0 && audio.muted) {
        audio.muted = false;
        muteBtn.style.opacity = "1";
      }
    });

    progWrap.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = progWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
    });

    audio.addEventListener("play", updatePlayIcons);
    audio.addEventListener("pause", updatePlayIcons);
    audio.addEventListener("timeupdate", () => {
      if (!audio.duration) return;
      progBar.style.width = ((audio.currentTime / audio.duration) * 100).toFixed(2) + "%";
    });
  }

  function syncAudio(media) {
    const widget = document.getElementById("audio-widget");
    const audio = document.getElementById("bg-audio");
    const titleEl = document.getElementById("audio-title");

    const url = (media.audioUrl || "").trim();
    if (!url) {
      audio.pause();
      audio.removeAttribute("src");
      currentSrc = "";
      widget.classList.add("hidden");
      return;
    }

    widget.classList.remove("hidden");
    titleEl.textContent = (media.audioTitle || "").trim() || "Background Audio";

    if (currentSrc !== url) {
      currentSrc = url;
      audio.src = url;
      audio.load();
    }
  }

  function tryAutoPlay() {
    const audio = document.getElementById("bg-audio");
    if (audio && audio.src) {
      audio.play().catch(() => {});
    }
  }

  window.BioStudio.Player = {
    initPlayer,
    syncAudio,
    tryAutoPlay
  };
})();
