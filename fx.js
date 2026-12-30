/* ==========================================================================
   CHRONO — Generative 60fps Celestial Sky, Aurora, Lantern & Fireworks Engine
   ========================================================================== */

(function () {
  const THEMES = {
    celestial: {
      isLight: false,
      bgTop: '#05070e',
      bgBottom: '#0d1428',
      aurora: ['rgba(244, 204, 126, 0.08)', 'rgba(227, 157, 82, 0.06)', 'rgba(92, 122, 224, 0.06)'],
      starColor: '255, 246, 224',
      fireworkColors: ['#f8dca0', '#ffbe6b', '#fff5de', '#ffd166', '#9ec5ff', '#f79d65'],
      lanternCore: '#ffd98a',
      lanternGlow: 'rgba(244, 204, 126, 0.35)',
    },
    aurora: {
      isLight: false,
      bgTop: '#030912',
      bgBottom: '#082034',
      aurora: ['rgba(56, 249, 183, 0.11)', 'rgba(82, 200, 255, 0.09)', 'rgba(130, 92, 255, 0.07)'],
      starColor: '220, 250, 255',
      fireworkColors: ['#38f9b7', '#52c8ff', '#a5ffd6', '#8d7bff', '#ffffff', '#2de2e6'],
      lanternCore: '#7efcd1',
      lanternGlow: 'rgba(56, 249, 183, 0.35)',
    },
    solar: {
      isLight: false,
      bgTop: '#0c0407',
      bgBottom: '#240b14',
      aurora: ['rgba(255, 142, 66, 0.11)', 'rgba(255, 59, 107, 0.09)', 'rgba(255, 205, 112, 0.06)'],
      starColor: '255, 232, 218',
      fireworkColors: ['#ff8e42', '#ff3b6b', '#ffd166', '#ff6f59', '#fff0e6', '#ff9f1c'],
      lanternCore: '#ffb067',
      lanternGlow: 'rgba(255, 142, 66, 0.38)',
    },
    frost: {
      isLight: true,
      bgTop: '#eef2f9',
      bgBottom: '#dce6f7',
      aurora: ['rgba(37, 99, 235, 0.08)', 'rgba(14, 165, 233, 0.07)', 'rgba(99, 102, 241, 0.06)'],
      starColor: '37, 99, 235',
      fireworkColors: ['#2563eb', '#0ea5e9', '#7c3aed', '#f59e0b', '#ec4899', '#10b981'],
      lanternCore: '#2563eb',
      lanternGlow: 'rgba(37, 99, 235, 0.25)',
    },
  };

  class ChronoFX {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.width = 0;
      this.height = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.themeKey = 'celestial';
      this.palette = THEMES.celestial;

      this.mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      this.time = 0;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.stars = [];
      this.meteors = [];
      this.rockets = [];
      this.sparks = [];
      this.shockwaves = [];
      this.lanterns = [];
      this.confetti = [];

      this.resize();
      this.seedStars();
      this.bindEvents();
      this.lastFrame = performance.now();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    setTheme(key) {
      if (THEMES[key]) {
        this.themeKey = key;
        this.palette = THEMES[key];
      }
    }

    resize() {
      const vv = window.visualViewport;
      this.width = Math.round(vv ? vv.width : window.innerWidth);
      this.height = Math.round(vv ? vv.height : window.innerHeight);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    seedStars() {
      this.stars = [];
      const isCompact = this.width < 640;
      const minStars = isCompact ? 48 : 75;
      const maxStars = isCompact ? 85 : 160;
      const count = Math.min(maxStars, Math.max(minStars, Math.floor((this.width * this.height) / 11000)));
      for (let i = 0; i < count; i++) {
        this.stars.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 0.6 + Math.random() * 1.8,
          depth: 0.2 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.8,
        });
      }
    }

    bindEvents() {
      let resizeRaf = 0;
      const scheduleResize = () => {
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = 0;
          this.resize();
          this.seedStars();
        });
      };

      window.addEventListener('resize', scheduleResize);
      window.addEventListener('orientationchange', () => setTimeout(scheduleResize, 120));
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', scheduleResize);
      }

      window.addEventListener('pointermove', (e) => {
        this.mouse.tx = e.clientX / Math.max(1, this.width);
        this.mouse.ty = e.clientY / Math.max(1, this.height);
      }, { passive: true });
    }

    /* ---------- Public FX Triggers ---------- */

    launchAt(targetX, targetY) {
      const startX = targetX + (Math.random() - 0.5) * 140;
      const startY = this.height + 16;
      const colors = this.palette.fireworkColors;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const color2 = colors[Math.floor(Math.random() * colors.length)];

      const dx = targetX - startX;
      const dy = targetY - startY;
      const dist = Math.hypot(dx, dy);
      const speed = Math.max(12, Math.min(20, dist / 28));

      this.rockets.push({
        x: startX,
        y: startY,
        vx: (dx / dist) * speed,
        vy: (dy / dist) * speed,
        targetY,
        color,
        color2,
        trail: [],
      });
    }

    launchRandom() {
      const x = this.width * (0.14 + Math.random() * 0.72);
      const y = this.height * (0.12 + Math.random() * 0.36);
      this.launchAt(x, y);
    }

    launchSalvo(count = 7) {
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          this.launchRandom();
        }, i * 210 + Math.random() * 120);
      }
      this.spawnConfetti(75);
    }

    pulseShockwave(x = this.width * 0.5, y = this.height * 0.42, maxRadius = Math.min(this.width, this.height) * 0.52) {
      const color = this.palette.fireworkColors[0];
      this.shockwaves.push({
        x,
        y,
        r: 18,
        maxR: maxRadius,
        alpha: 0.55,
        color,
      });
    }

    releaseLantern(label = '') {
      this.lanterns.push({
        x: this.width * (0.18 + Math.random() * 0.64),
        y: this.height + 24,
        vy: -(0.45 + Math.random() * 0.45),
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.012,
        size: 11 + Math.random() * 5,
        alpha: 0.95,
        label: label.slice(0, 26),
      });
    }

    spawnConfetti(amount = 60) {
      const colors = this.palette.fireworkColors;
      for (let i = 0; i < amount; i++) {
        this.confetti.push({
          x: Math.random() * this.width,
          y: -15 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 1.5 + Math.random() * 2.6,
          w: 5 + Math.random() * 5,
          h: 9 + Math.random() * 7,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.16,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
        });
      }
    }

    detonate(x, y, color, color2) {
      if (window.ChronoAudio) {
        window.ChronoAudio.playFireworkBurst();
      }

      const patterns = ['chrysanthemum', 'ring', 'double'];
      const style = patterns[Math.floor(Math.random() * patterns.length)];
      const compactScale = this.width < 640 ? 0.72 : 1;
      const count = Math.round((style === 'double' ? 76 : 62) * compactScale);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        let speed;
        if (style === 'ring') {
          speed = 4.4 + (Math.random() - 0.5) * 0.7;
        } else if (style === 'double') {
          speed = i % 2 === 0 ? 5.6 + Math.random() * 1.4 : 2.8 + Math.random() * 0.9;
        } else {
          speed = 1.6 + Math.random() * 5.2;
        }

        this.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 3 === 0 ? color2 : color,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          size: 1.6 + Math.random() * 2.1,
          twinkle: Math.random() > 0.45,
          trail: [],
        });
      }

      this.shockwaves.push({
        x,
        y,
        r: 6,
        maxR: 92 + Math.random() * 50,
        alpha: 0.42,
        color,
      });
    }

    /* ---------- Main Animation Loop ---------- */

    loop(now) {
      const dt = Math.min(32, now - this.lastFrame) / 16.666;
      this.lastFrame = now;
      this.time += 0.012 * dt;

      // Smooth pointer parallax
      this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.05;
      this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.05;

      this.drawBackground();
      if (!this.reducedMotion) {
        this.drawAurora();
      }
      this.drawStars();
      this.updateAndDrawMeteors(dt);
      this.updateAndDrawLanterns(dt);
      this.updateAndDrawShockwaves(dt);
      this.updateAndDrawRockets(dt);
      this.updateAndDrawSparks(dt);
      this.updateAndDrawConfetti(dt);

      // Occasional serene shooting star
      if (!this.reducedMotion && Math.random() < 0.004 * dt && this.meteors.length < 2) {
        this.meteors.push({
          x: this.width * (0.2 + Math.random() * 0.75),
          y: this.height * (0.04 + Math.random() * 0.22),
          vx: -(6 + Math.random() * 5),
          vy: 2.2 + Math.random() * 2.5,
          life: 1,
          len: 80 + Math.random() * 70,
        });
      }

      requestAnimationFrame(this.loop);
    }

    drawBackground() {
      const ctx = this.ctx;
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, this.palette.bgTop);
      grad.addColorStop(1, this.palette.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    drawAurora() {
      const ctx = this.ctx;
      const ribbons = this.palette.aurora;
      ctx.save();
      for (let r = 0; r < ribbons.length; r++) {
        ctx.beginPath();
        const baseY = this.height * (0.18 + r * 0.14);
        const amp = 46 + r * 22;
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= this.width + 60; x += 60) {
          const wave =
            Math.sin(x * 0.0022 + this.time * (0.65 + r * 0.2) + r * 2.1) * amp +
            Math.cos(x * 0.0045 - this.time * 0.4) * (amp * 0.45);
          ctx.lineTo(x, baseY + wave);
        }
        ctx.lineTo(this.width, 0);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fillStyle = ribbons[r];
        ctx.fill();
      }
      ctx.restore();
    }

    drawStars() {
      const ctx = this.ctx;
      const px = (this.mouse.x - 0.5) * 26;
      const py = (this.mouse.y - 0.5) * 18;
      const rgb = this.palette.starColor;
      const maxAlpha = this.palette.isLight ? 0.34 : 0.85;

      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        const sx = (s.x - px * s.depth + this.width) % this.width;
        const sy = (s.y - py * s.depth + this.height) % this.height;
        const twinkle = 0.45 + 0.55 * Math.sin(this.time * s.speed + s.phase);
        const alpha = twinkle * maxAlpha * (0.45 + s.depth * 0.55);

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    updateAndDrawMeteors(dt) {
      const ctx = this.ctx;
      const rgb = this.palette.starColor;
      for (let i = this.meteors.length - 1; i >= 0; i--) {
        const m = this.meteors[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life -= 0.018 * dt;

        if (m.life <= 0) {
          this.meteors.splice(i, 1);
          continue;
        }

        const norm = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / norm) * m.len;
        const ty = m.y - (m.vy / norm) * m.len;

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(${rgb}, ${(m.life * 0.9).toFixed(2)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }
    }

    updateAndDrawLanterns(dt) {
      const ctx = this.ctx;
      for (let i = this.lanterns.length - 1; i >= 0; i--) {
        const l = this.lanterns[i];
        l.swayPhase += l.swaySpeed * dt;
        l.x += Math.sin(l.swayPhase) * 0.45 * dt;
        l.y += l.vy * dt;

        if (l.y < -60) {
          this.lanterns.splice(i, 1);
          continue;
        }

        const fade = l.y < 140 ? Math.max(0, l.y / 140) : 1;
        ctx.save();
        ctx.globalAlpha = l.alpha * fade;

        // Soft outer lantern glow
        const glow = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, l.size * 3.2);
        glow.addColorStop(0, this.palette.lanternGlow);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(l.x, l.y, l.size * 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Lantern paper silhouette
        ctx.fillStyle = this.palette.lanternCore;
        ctx.beginPath();
        ctx.ellipse(l.x, l.y, l.size * 0.55, l.size * 0.78, 0, 0, Math.PI * 2);
        ctx.fill();

        if (l.label) {
          ctx.font = '500 12px "Noto Sans Lao", "Outfit", sans-serif';
          ctx.fillStyle = this.palette.isLight ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 250, 238, 0.82)';
          ctx.textAlign = 'center';
          ctx.fillText(l.label, l.x, l.y + l.size + 16);
        }

        ctx.restore();
      }
    }

    updateAndDrawShockwaves(dt) {
      const ctx = this.ctx;
      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const sw = this.shockwaves[i];
        sw.r += (sw.maxR - sw.r) * 0.08 * dt + 1.8 * dt;
        sw.alpha -= 0.015 * dt;

        if (sw.alpha <= 0 || sw.r >= sw.maxR) {
          this.shockwaves.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, sw.alpha);
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    updateAndDrawRockets(dt) {
      const ctx = this.ctx;
      for (let i = this.rockets.length - 1; i >= 0; i--) {
        const r = this.rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 0.12 * dt;

        // Draw rocket trail
        ctx.save();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let t = 0; t < r.trail.length; t++) {
          const p = r.trail[t];
          if (t === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          this.detonate(r.x, r.y, r.color, r.color2);
          this.rockets.splice(i, 1);
        }
      }
    }

    updateAndDrawSparks(dt) {
      const ctx = this.ctx;
      ctx.save();
      if (!this.palette.isLight) {
        ctx.globalCompositeOperation = 'lighter';
      }

      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 6) s.trail.shift();

        s.vx *= Math.pow(0.968, dt);
        s.vy *= Math.pow(0.968, dt);
        s.vy += 0.068 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.alpha -= s.decay * dt;

        if (s.alpha <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle && Math.random() > 0.72 ? 0.35 : 1;
        ctx.globalAlpha = Math.max(0, s.alpha * flicker);

        if (s.trail.length > 1) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.72;
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let t = 1; t < s.trail.length; t++) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y);
          }
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }

        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    updateAndDrawConfetti(dt) {
      const ctx = this.ctx;
      for (let i = this.confetti.length - 1; i >= 0; i--) {
        const c = this.confetti[i];
        c.x += (c.vx + Math.sin(this.time * 2 + c.rot) * 0.6) * dt;
        c.y += c.vy * dt;
        c.rot += c.vrot * dt;

        if (c.y > this.height + 30) {
          this.confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = 0.88;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.rot)));
        ctx.restore();
      }
    }
  }

  const canvas = document.getElementById('fx-canvas');
  if (canvas) {
    window.ChronoFX = new ChronoFX(canvas);
  }
})();
