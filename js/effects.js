(function () {
  window.BioStudio = window.BioStudio || {};

  let rafId = null;
  let activeMode = "none";
  let particles = [];
  let typewriterTimer = null;

  function setupParticles(mode) {
    const canvas = document.getElementById("fx-canvas");
    const ctx = canvas.getContext("2d");

    if (activeMode === mode && rafId) return;
    activeMode = mode;

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.removeEventListener("resize", resize);
    window.addEventListener("resize", resize);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!mode || mode === "none") return;

    const count = mode === "rain" ? 110 : 65;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: mode === "rain" ? 1.2 : Math.random() * 2.4 + 0.8,
      vx: mode === "snow" ? (Math.random() - 0.5) * 0.7 : mode === "embers" ? (Math.random() - 0.5) * 0.9 : 0,
      vy:
        mode === "rain"
          ? Math.random() * 7 + 8
          : mode === "embers"
          ? -(Math.random() * 1.3 + 0.5)
          : mode === "sparkles"
          ? (Math.random() - 0.5) * 0.35
          : Math.random() * 1.4 + 0.5,
      alpha: Math.random() * 0.7 + 0.25,
      phase: Math.random() * Math.PI * 2
    }));

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#ffffff";

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.04;

        if (p.y > canvas.height + 12) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
        if (p.y < -12) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 12) p.x = -10;
        if (p.x < -12) p.x = canvas.width + 10;

        ctx.save();
        if (mode === "rain") {
          ctx.strokeStyle = "rgba(190, 215, 255, 0.35)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 1.5, p.y + 13);
          ctx.stroke();
        } else if (mode === "sparkles") {
          const twinkle = 0.25 + 0.75 * Math.abs(Math.sin(p.phase));
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === "embers") {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#ff8c42";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  function initInteractiveEffects(getState) {
    const card = document.getElementById("profile-card");
    const orb = document.getElementById("cursor-orb");

    document.addEventListener("mousemove", (e) => {
      const profile = getState();
      if (!profile) return;

      if (profile.theme.cursorFx === "orb") {
        orb.classList.remove("hidden");
        orb.style.left = e.clientX + "px";
        orb.style.top = e.clientY + "px";
      } else {
        orb.classList.add("hidden");
      }

      if (profile.theme.cardTilt) {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const clampedX = Math.max(-1, Math.min(1, dx));
        const clampedY = Math.max(-1, Math.min(1, dy));
        card.style.transform = `perspective(900px) rotateX(${(-clampedY * 4.5).toFixed(2)}deg) rotateY(${(clampedX * 4.5).toFixed(2)}deg)`;
      } else {
        card.style.transform = "none";
      }
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "none";
    });
  }

  function applyNameEffect(el, text, mode, isPlaceholder) {
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }

    el.classList.remove("fx-glow", "fx-glitch", "fx-typewriter");

    if (isPlaceholder) {
      el.textContent = text;
      return;
    }

    if (mode === "glow") el.classList.add("fx-glow");
    if (mode === "glitch") el.classList.add("fx-glitch");

    if (mode === "typewriter" && text.length > 0) {
      el.classList.add("fx-typewriter");
      let idx = 0;
      let forward = true;
      el.textContent = "";
      typewriterTimer = setInterval(() => {
        if (forward) {
          idx++;
          el.textContent = text.slice(0, idx);
          if (idx >= text.length) {
            forward = false;
          }
        } else {
          idx--;
          el.textContent = text.slice(0, Math.max(1, idx));
          if (idx <= 1) {
            forward = true;
          }
        }
      }, 170);
    } else {
      el.textContent = text;
    }
  }

  window.BioStudio.Effects = {
    setupParticles,
    initInteractiveEffects,
    applyNameEffect
  };
})();
