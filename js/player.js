/* =========================================================
   PLAYER.JS — Trình phát nhạc nền (Upload file MP3/WAV/OGG + Ambient Synth)
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.MusicPlayer = {
    audio: null,
    isPlaying: false,
    demoTimer: null,
    demoCurrent: 3,
    demoDuration: 180,
    audioCtx: null,
    noiseNode: null,
    gainNode: null,

    init() {
      this.audio = document.getElementById("audio-element");
      const btnPlay = document.getElementById("btn-play-pause");
      const btnPrev = document.getElementById("btn-prev-track");
      const btnNext = document.getElementById("btn-next-track");
      const seek = document.getElementById("music-seek");

      btnPlay.addEventListener("click", () => this.toggle());
      btnPrev.addEventListener("click", () => this.restart());
      btnNext.addEventListener("click", () => this.restart());

      seek.addEventListener("input", () => {
        const val = Number(seek.value);
        if (this.hasUploadedFile()) {
          this.audio.currentTime = val;
        } else {
          this.demoCurrent = val;
          this.updateTimeLabels(this.demoCurrent, this.demoDuration);
        }
      });

      this.audio.addEventListener("timeupdate", () => {
        if (!this.hasUploadedFile()) return;
        const cur = Math.floor(this.audio.currentTime || 0);
        const dur = Math.floor(this.audio.duration || 0);
        seek.max = dur || 100;
        seek.value = cur;
        this.updateTimeLabels(cur, dur);
      });

      this.audio.addEventListener("ended", () => {
        this.audio.currentTime = 0;
        this.audio.play().catch(() => {});
      });
    },

    hasUploadedFile() {
      return Boolean(this.audio && this.audio.getAttribute("src"));
    },

    loadTrack(musicState) {
      if (!this.audio) return;
      this.audio.volume = (musicState.volume ?? 75) / 100;
      if (this.gainNode) {
        this.gainNode.gain.value = ((musicState.volume ?? 75) / 100) * 0.08;
      }

      if (musicState.audioUrl) {
        if (this.audio.getAttribute("src") !== musicState.audioUrl) {
          this.audio.setAttribute("src", musicState.audioUrl);
        }
        document.getElementById("music-badge").textContent = "AUDIO";
      } else {
        this.audio.removeAttribute("src");
        document.getElementById("music-badge").textContent = "RAIN";
        this.updateTimeLabels(this.demoCurrent, this.demoDuration);
      }
    },

    setVolume(volPercent) {
      if (this.audio) this.audio.volume = volPercent / 100;
      if (this.gainNode) this.gainNode.gain.value = (volPercent / 100) * 0.08;
    },

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
    },

    play() {
      this.isPlaying = true;
      this.syncPlayIcons();

      if (this.hasUploadedFile()) {
        this.stopAmbientSynth();
        this.audio.play().catch(() => {
          this.isPlaying = false;
          this.syncPlayIcons();
        });
      } else {
        this.startAmbientSynth();
        clearInterval(this.demoTimer);
        this.demoTimer = setInterval(() => {
          this.demoCurrent = (this.demoCurrent + 1) % this.demoDuration;
          const seek = document.getElementById("music-seek");
          seek.max = this.demoDuration;
          seek.value = this.demoCurrent;
          this.updateTimeLabels(this.demoCurrent, this.demoDuration);
        }, 1000);
      }
    },

    pause() {
      this.isPlaying = false;
      this.syncPlayIcons();
      if (this.audio) this.audio.pause();
      clearInterval(this.demoTimer);
      this.stopAmbientSynth();
    },

    restart() {
      if (this.hasUploadedFile()) {
        this.audio.currentTime = 0;
      } else {
        this.demoCurrent = 0;
        document.getElementById("music-seek").value = 0;
        this.updateTimeLabels(0, this.demoDuration);
      }
    },

    startAmbientSynth() {
      try {
        if (!this.audioCtx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          this.audioCtx = new AudioCtx();
        }
        if (this.audioCtx.state === "suspended") {
          this.audioCtx.resume();
        }
        if (this.noiseNode) return;

        const bufferSize = this.audioCtx.sampleRate * 2;
        const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 2.5;
        }

        const source = this.audioCtx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = this.audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 650;

        const gain = this.audioCtx.createGain();
        gain.gain.value = (this.audio ? this.audio.volume : 0.75) * 0.08;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.audioCtx.destination);
        source.start();

        this.noiseNode = source;
        this.gainNode = gain;
      } catch (_) {}
    },

    stopAmbientSynth() {
      if (this.noiseNode) {
        try { this.noiseNode.stop(); } catch (_) {}
        this.noiseNode = null;
      }
    },

    syncPlayIcons() {
      const iconPlay = document.getElementById("icon-play");
      const iconPause = document.getElementById("icon-pause");
      if (this.isPlaying) {
        iconPlay.classList.add("hidden");
        iconPause.classList.remove("hidden");
      } else {
        iconPlay.classList.remove("hidden");
        iconPause.classList.add("hidden");
      }
    },

    updateTimeLabels(curSec, durSec) {
      document.getElementById("music-current").textContent = this.formatTime(curSec);
      document.getElementById("music-duration").textContent = this.formatTime(durSec || 180);
    },

    formatTime(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${m}:${r < 10 ? "0" : ""}${r}`;
    }
  };
})(window.BioStudio);
