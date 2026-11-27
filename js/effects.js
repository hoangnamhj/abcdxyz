/* =========================================================
   EFFECTS.JS — Canvas Engine cho hiệu ứng nền (Mưa, Tuyết, Matrix, Sao...)
   ========================================================= */

window.BioStudio = window.BioStudio || {};

(function (ns) {
  ns.EffectsEngine = {
    canvas: null,
    ctx: null,
    mode: "rain",
    items: [],
    width: 0,
    height: 0,
    rafId: null,

    init(canvasEl) {
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext("2d");
      this.resize();
      window.addEventListener("resize", () => this.resize());
      this.loop();
    },

    resize() {
      if (!this.canvas) return;
      this.width = this.canvas.width = window.innerWidth;
      this.height = this.canvas.height = window.innerHeight;
      this.spawnItems();
    },

    setMode(newMode) {
      if (this.mode === newMode && this.items.length > 0) return;
      this.mode = newMode || "none";
      this.spawnItems();
    },

    spawnItems() {
      this.items = [];
      if (this.mode === "none") return;

      if (this.mode === "rain") {
        const count = Math.floor((this.width * this.height) / 14000);
        for (let i = 0; i < count; i++) {
          this.items.push({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            len: 16 + Math.random() * 26,
            speed: 11 + Math.random() * 10,
            alpha: 0.16 + Math.random() * 0.28
          });
        }
      } else if (this.mode === "snow") {
        const count = 95;
        for (let i = 0; i < count; i++) {
          this.items.push({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            r: 1.2 + Math.random() * 2.8,
            speedY: 0.8 + Math.random() * 1.8,
            drift: (Math.random() - 0.5) * 0.8,
            alpha: 0.35 + Math.random() * 0.55
          });
        }
      } else if (this.mode === "particles") {
        const count = 65;
        for (let i = 0; i < count; i++) {
          this.items.push({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            r: 1.5 + Math.random() * 3.5,
            vx: (Math.random() - 0.5) * 0.5,
            vy: -0.2 - Math.random() * 0.6,
            alpha: 0.2 + Math.random() * 0.5
          });
        }
      } else if (this.mode === "starfield") {
        const count = 130;
        for (let i = 0; i < count; i++) {
          this.items.push({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            r: 0.7 + Math.random() * 1.8,
            twinkle: Math.random() * Math.PI * 2,
            shooting: i < 3,
            vx: i < 3 ? -7 - Math.random() * 4 : 0,
            vy: i < 3 ? 4 + Math.random() * 3 : 0
          });
        }
      } else if (this.mode === "matrix") {
        const cols = Math.floor(this.width / 18);
        for (let i = 0; i < cols; i++) {
          this.items.push({
            x: i * 18,
            y: Math.random() * this.height,
            speed: 3 + Math.random() * 5
          });
        }
      } else if (this.mode === "sakura") {
        const count = 55;
        for (let i = 0; i < count; i++) {
          this.items.push({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            size: 4 + Math.random() * 5,
            speedY: 1 + Math.random() * 1.5,
            speedX: -0.6 - Math.random() * 0.9,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.04
          });
        }
      }
    },

    loop() {
      this.updateAndDraw();
      this.rafId = requestAnimationFrame(() => this.loop());
    },

    updateAndDraw() {
      const ctx = this.ctx;
      if (!ctx) return;
      ctx.clearRect(0, 0, this.width, this.height);

      if (this.mode === "rain") {
        ctx.lineWidth = 1.15;
        for (const d of this.items) {
          ctx.strokeStyle = `rgba(220, 230, 245, ${d.alpha})`;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x, d.y + d.len);
          ctx.stroke();

          d.y += d.speed;
          if (d.y > this.height) {
            d.y = -d.len;
            d.x = Math.random() * this.width;
          }
        }
      } else if (this.mode === "snow") {
        for (const s of this.items) {
          ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();

          s.y += s.speedY;
          s.x += s.drift;
          if (s.y > this.height) {
            s.y = -5;
            s.x = Math.random() * this.width;
          }
        }
      } else if (this.mode === "particles") {
        for (const p of this.items) {
          ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();

          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = this.height + 10;
            p.x = Math.random() * this.width;
          }
        }
      } else if (this.mode === "starfield") {
        for (const st of this.items) {
          if (st.shooting) {
            ctx.strokeStyle = "rgba(255,255,255,0.7)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(st.x, st.y);
            ctx.lineTo(st.x + 28, st.y - 16);
            ctx.stroke();
            st.x += st.vx;
            st.y += st.vy;
            if (st.x < -50 || st.y > this.height + 50) {
              st.x = Math.random() * this.width + 200;
              st.y = -20;
            }
          } else {
            st.twinkle += 0.04;
            const a = 0.25 + Math.abs(Math.sin(st.twinkle)) * 0.7;
            ctx.fillStyle = `rgba(255, 255, 255, ${a})`;
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (this.mode === "matrix") {
        ctx.font = "13px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(34, 197, 94, 0.42)";
        const chars = "01アイウエオカキクケコXYZ98";
        for (const col of this.items) {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillText(ch, col.x, col.y);
          col.y += col.speed;
          if (col.y > this.height && Math.random() > 0.96) {
            col.y = 0;
          }
        }
      } else if (this.mode === "sakura") {
        for (const pet of this.items) {
          ctx.save();
          ctx.translate(pet.x, pet.y);
          ctx.rotate(pet.angle);
          ctx.fillStyle = "rgba(251, 207, 232, 0.68)";
          ctx.beginPath();
          ctx.ellipse(0, 0, pet.size, pet.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          pet.x += pet.speedX;
          pet.y += pet.speedY;
          pet.angle += pet.spin;
          if (pet.y > this.height + 10 || pet.x < -10) {
            pet.y = -10;
            pet.x = Math.random() * this.width;
          }
        }
      }
    }
  };
})(window.BioStudio);
