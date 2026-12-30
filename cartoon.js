/* ==========================================================================
   CHRONO — 5-Act Interactive New Year Cartoon Short (2026 -> 2027)
   Expressive 2D vector-rigged cartoon characters: 2, 0, 2, 6 & 7
   Supports Lao (default) & English speech bubbles, subtitles & sound FX
   ========================================================================== */

(function () {
  const DURATION = 24.0; // Total 5-act short film duration in seconds
  const W = 1280;
  const H = 720;
  const GROUND_Y = 555;
  const GATE_X = 650;

  const CHAPTERS = [
    { start: 0.0,  end: 4.5,  lo: '1. 2026 ເດີນທາງນຳກັນ',     en: '1. 2026 Walk Together' },
    { start: 4.5,  end: 9.8,  lo: '2. ເລກ 6 ໄປນຳບໍ່ໄດ້!',    en: '2. Six Blocked!' },
    { start: 9.8,  end: 14.5, lo: '3. ເລກ 7 ຕ້ອນຮັບ!',        en: '3. Seven Welcomes!' },
    { start: 14.5, end: 19.5, lo: '4. ເລກ 6 ຮ້ອງໄຫ້ລາກ່ອນ',  en: '4. Six Cries Goodbye' },
    { start: 19.5, end: 24.0, lo: '5. ສະບາຍດີປີໃໝ່ 2027!',   en: '5. Happy 2027 Finale' },
  ];

  const DIALOGUE = {
    lo: {
      act1_group: 'ໄປນຳກັນເລີຍ! ທີມ 2026! ✨',
      act1_sub: '2, 0, 2 ແລະ 6 ເດີນທາງມາຮ່ວມກັນຕະຫຼອດທັງປີ 2026...',
      act2_boing: 'ປຶ້ງ!! 2027 ເທົ່ານັ້ນ!',
      act2_six: 'ອ້າວ?! ຂ້ອຍໄປນຳບໍ່ໄດ້ຫວາ...?! 😟',
      act2_two: 'ຂໍໂທດເດີ້ 6... ເຖິງເວລາປີ 2027 ແລ້ວ',
      act2_sub: '2, 0, 2 ຜ່ານປະຕູ 2027 ໄປໄດ້ — ແຕ່ເລກ 6 ໄປນຳບໍ່ໄດ້!',
      act3_seven: 'ຍິນດີຕ້ອນຮັບ 2 · 0 · 2! 🎉',
      act3_team: 'ເຢ້!! ສະບາຍດີ 7! 🥳',
      act3_sub: 'ເລກ 7 ໂດດອອກມາຕ້ອນຮັບ 2, 0, 2 ຢ່າງອົບອຸ່ນ!',
      act4_six: 'ຮືໆໆ... ລາກ່ອນເດີ້ທຸກຄົນ... Goodbye... 😭',
      act4_team: 'ຂອບໃຈສຳລັບປີ 2026 ທີ່ດີເດີ້! ♥',
      act4_sub: 'ເລກ 6 ຈັບກະເປົາ ຮ້ອງໄຫ້ນ້ຳຕາໄຫຼ ໂບກມືບອກ "Goodbye..."',
      act5_banner: '✨ ສະບາຍດີປີໃໝ່ 2027! ✨',
      act5_six: 'ໂຊກດີເດີ້... ຮືໆ 👋😭',
      act5_sub: 'ສະບາຍດີປີໃໝ່ 2027! ຂໍໃຫ້ເປັນປີທີ່ມີແຕ່ຄວາມສຸກ ແລະ ຄວາມສຳເລັດ!',
    },
    en: {
      act1_group: 'Let\'s go together! Team 2026! ✨',
      act1_sub: '2, 0, 2, and 6 march happily together to the end of 2026...',
      act2_boing: 'BOING!! 2027 ONLY!',
      act2_six: 'Wait?! I can\'t go with you...?! 😟',
      act2_two: 'Sorry 6... it\'s time for 2027!',
      act2_sub: '2, 0, and 2 walk right into 2027 — but poor 6 gets stopped at the gate!',
      act3_seven: 'Welcome 2 · 0 · 2! Let\'s rock 2027! 🎉',
      act3_team: 'Yay!! Hello 7! 🥳',
      act3_sub: 'Number 7 leaps in with open arms to welcome 2, 0, and 2!',
      act4_six: '*Sob*... Goodbye everyone... 😭',
      act4_team: 'Thank you for the memories, 2026! ♥',
      act4_sub: 'Number 6 grabs its little 2026 suitcase, cries waterfall tears, and waves Goodbye...',
      act5_banner: '✨ HAPPY NEW YEAR 2027! ✨',
      act5_six: 'Good luck... *sniff* 👋😭',
      act5_sub: 'Happy New Year 2027! A brand-new chapter begins!',
    },
  };

  /* ---------- Math & Easing Helpers ---------- */
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeInOutCubic = (t) => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const easeOutBack = (t) => {
    const x = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  class CartoonShow {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.lang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'lo';
      this.playing = true;
      this.looping = true;
      this.time = 0;
      this.lastFrame = performance.now();
      this.firedCues = new Set();

      // Dynamic particle pools
      this.tears = [];
      this.hearts = [];
      this.confetti = [];
      this.fireworks = [];
      this.sparkles = [];
      this.bgStars = this.makeBgStars();

      this.resize();
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 120));

      this.tick = this.tick.bind(this);
      requestAnimationFrame(this.tick);
    }

    makeBgStars() {
      const list = [];
      for (let i = 0; i < 65; i++) {
        list.push({
          x: Math.random() * W,
          y: 24 + Math.random() * 340,
          r: 1.2 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2,
          speed: 1.4 + Math.random() * 2.2,
        });
      }
      return list;
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(rect.width * dpr);
      this.canvas.height = Math.round(rect.height * dpr);
      this.scaleX = this.canvas.width / W;
      this.scaleY = this.canvas.height / H;
    }

    setLang(lang) {
      this.lang = lang === 'en' ? 'en' : 'lo';
      this.emitState();
    }

    togglePlay() {
      if (this.time >= DURATION - 0.05) {
        this.seek(0);
        this.playing = true;
      } else {
        this.playing = !this.playing;
      }
      this.emitState();
      return this.playing;
    }

    replay() {
      this.seek(0);
      this.playing = true;
      this.emitState();
    }

    seek(sec) {
      this.time = clamp(sec, 0, DURATION);
      this.firedCues.clear();
      this.tears = [];
      this.hearts = [];
      this.confetti = [];
      this.fireworks = [];
      this.sparkles = [];
      this.emitState();
    }

    toggleLoop() {
      this.looping = !this.looping;
      this.emitState();
      return this.looping;
    }

    getChapterIndex(t) {
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        if (t >= CHAPTERS[i].start) return i;
      }
      return 0;
    }

    getSubtitle(t) {
      const d = DIALOGUE[this.lang] || DIALOGUE.lo;
      if (t < 4.5) return d.act1_sub;
      if (t < 9.8) return d.act2_sub;
      if (t < 14.5) return d.act3_sub;
      if (t < 19.5) return d.act4_sub;
      return d.act5_sub;
    }

    emitState() {
      if (typeof this.onStateChange === 'function') {
        this.onStateChange({
          time: this.time,
          duration: DURATION,
          playing: this.playing,
          looping: this.looping,
          chapter: this.getChapterIndex(this.time),
          subtitle: this.getSubtitle(this.time),
        });
      }
    }

    fireCueOnce(id, fn) {
      if (!this.firedCues.has(id)) {
        this.firedCues.add(id);
        fn();
      }
    }

    /* ---------- Particle Spawners ---------- */

    spawnConfettiBurst(x, y, count = 42) {
      const colors = ['#ffd166', '#38f9b7', '#ff5d8f', '#5cd4ff', '#c77dff', '#fff3b0'];
      for (let i = 0; i < count; i++) {
        const ang = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
        const spd = 4 + Math.random() * 9;
        this.confetti.push({
          x,
          y,
          vx: Math.cos(ang) * spd + (Math.random() - 0.5) * 3,
          vy: Math.sin(ang) * spd - 2,
          w: 7 + Math.random() * 7,
          h: 11 + Math.random() * 8,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
        });
      }
    }

    spawnCartoonFirework(x, y) {
      const colors = ['#ffd166', '#38f9b7', '#ff6b9d', '#62d5ff', '#ffe699', '#ff9f43'];
      const c1 = colors[Math.floor(Math.random() * colors.length)];
      const c2 = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 34; i++) {
        const ang = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.14;
        const spd = 2.5 + Math.random() * 5.2;
        this.fireworks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: i % 2 === 0 ? c1 : c2,
          life: 1,
          r: 2.8 + Math.random() * 2.5,
        });
      }
    }

    spawnSparkleRing(x, y, color = '#ffe082', count = 16) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count;
        const spd = 2.2 + Math.random() * 3.8;
        this.sparkles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color,
          life: 1,
          size: 5 + Math.random() * 6,
        });
      }
    }

    /* ---------- Main Frame Loop ---------- */

    tick(now) {
      const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
      this.lastFrame = now;

      if (this.playing) {
        this.time += dt;
        if (this.time >= DURATION) {
          if (this.looping) {
            this.time = 0;
            this.firedCues.clear();
          } else {
            this.time = DURATION;
            this.playing = false;
          }
        }
      }

      this.updateParticles(dt);
      this.render(this.time);
      this.emitState();

      requestAnimationFrame(this.tick);
    }

    updateParticles(dt) {
      const step = dt * 60;
      for (let i = this.tears.length - 1; i >= 0; i--) {
        const p = this.tears[i];
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.vy += 0.32 * step;
        p.life -= 0.022 * step;
        if (p.y > GROUND_Y + 8 || p.life <= 0) this.tears.splice(i, 1);
      }

      for (let i = this.hearts.length - 1; i >= 0; i--) {
        const h = this.hearts[i];
        h.x += h.vx * step;
        h.y += h.vy * step;
        h.phase += 0.1 * step;
        h.life -= 0.01 * step;
        if (h.life <= 0) this.hearts.splice(i, 1);
      }

      for (let i = this.confetti.length - 1; i >= 0; i--) {
        const c = this.confetti[i];
        c.x += c.vx * step;
        c.y += c.vy * step;
        c.vx *= Math.pow(0.985, step);
        c.vy += 0.16 * step;
        c.rot += c.vrot * step;
        c.life -= 0.008 * step;
        if (c.y > H + 30 || c.life <= 0) this.confetti.splice(i, 1);
      }

      for (let i = this.fireworks.length - 1; i >= 0; i--) {
        const f = this.fireworks[i];
        f.x += f.vx * step;
        f.y += f.vy * step;
        f.vx *= Math.pow(0.96, step);
        f.vy = f.vy * Math.pow(0.96, step) + 0.07 * step;
        f.life -= 0.018 * step;
        if (f.life <= 0) this.fireworks.splice(i, 1);
      }

      for (let i = this.sparkles.length - 1; i >= 0; i--) {
        const s = this.sparkles[i];
        s.x += s.vx * step;
        s.y += s.vy * step;
        s.life -= 0.028 * step;
        if (s.life <= 0) this.sparkles.splice(i, 1);
      }
    }

    /* ---------- Master Scene Choreographer ---------- */

    render(t) {
      const ctx = this.ctx;
      if (!this.scaleX || !this.scaleY) this.resize();

      ctx.save();
      ctx.scale(this.scaleX, this.scaleY);

      const d = DIALOGUE[this.lang] || DIALOGUE.lo;

      // 1. Backdrop sky, moon, clouds, rolling hills, road
      this.drawScenery(t);

      // 2. Determine barrier state
      let barrierMode = 'idle'; // 'idle' | 'pass' | 'blocked'
      let boingFlash = 0;

      if (t >= 3.8 && t < 5.6) {
        barrierMode = 'pass';
      } else if (t >= 5.7 && t < 9.8) {
        barrierMode = 'blocked';
        if (t >= 5.85 && t < 6.55) boingFlash = 1 - (t - 5.85) / 0.7;
        if (t >= 7.55 && t < 8.15) boingFlash = 1 - (t - 7.55) / 0.6;
      }

      // Draw back half of the 2027 Archway Gate
      this.drawGateBack(t, barrierMode, boingFlash);

      // 3. Compute each character's choreographed pose
      const chars = this.computeChoreography(t);

      // Audio + particle triggers synchronized to story beats
      if (this.playing) {
        if (t >= 5.85 && t < 6.2) {
          this.fireCueOnce('boing-1', () => {
            window.ChronoAudio && window.ChronoAudio.playCartoonBoing();
            this.spawnSparkleRing(GATE_X - 18, GROUND_Y - 95, '#ff6b6b', 18);
          });
        }
        if (t >= 7.55 && t < 7.9) {
          this.fireCueOnce('boing-2', () => {
            window.ChronoAudio && window.ChronoAudio.playCartoonBoing();
            this.spawnSparkleRing(GATE_X - 18, GROUND_Y - 95, '#ff6b6b', 14);
          });
        }
        if (t >= 10.2 && t < 10.7) {
          this.fireCueOnce('seven-welcome', () => {
            window.ChronoAudio && window.ChronoAudio.playCartoonWelcome();
            this.spawnConfettiBurst(1035, GROUND_Y - 125, 50);
            this.spawnSparkleRing(1035, GROUND_Y - 110, '#38f9b7', 20);
          });
        }
        if (t >= 12.1 && t < 12.5) {
          this.fireCueOnce('team-cheer-pop', () => {
            window.ChronoAudio && window.ChronoAudio.playCartoonPop();
            this.spawnConfettiBurst(900, GROUND_Y - 160, 35);
          });
        }
        if (t >= 14.8 && t < 15.2) {
          this.fireCueOnce('six-cry', () => {
            window.ChronoAudio && window.ChronoAudio.playCartoonCry();
          });
        }
        if (t >= 19.6 && t < 20.0) {
          this.fireCueOnce('finale-fanfare', () => {
            window.ChronoAudio && window.ChronoAudio.playMidnightFanfare();
            this.spawnConfettiBurst(640, 180, 65);
            this.spawnCartoonFirework(340, 190);
            this.spawnCartoonFirework(940, 175);
          });
        }
        if (t >= 20.5 && t < 23.6 && Math.random() < 0.065) {
          this.spawnCartoonFirework(180 + Math.random() * 920, 95 + Math.random() * 195);
        }

        // Continuous crying tears for 6 in Act 4
        if (t >= 14.6 && t < 19.4 && Math.random() < 0.45) {
          const six = chars.six;
          for (const side of [-1, 1]) {
            this.tears.push({
              x: six.x + side * 22,
              y: six.y - 78,
              vx: side * (1.8 + Math.random() * 2.2),
              vy: -2.2 - Math.random() * 2.0,
              life: 1,
            });
          }
        }

        // Floating pink hearts from 2-0-2-7 to 6 in Act 4
        if (t >= 16.0 && t < 19.2 && Math.random() < 0.09) {
          this.hearts.push({
            x: 760 + Math.random() * 340,
            y: GROUND_Y - 150 - Math.random() * 30,
            vx: -0.6 - Math.random() * 0.7,
            vy: -1.1 - Math.random() * 0.8,
            size: 13 + Math.random() * 9,
            phase: Math.random() * Math.PI * 2,
            life: 1,
          });
        }
      }

      // 4. Draw fireworks behind characters in Act 5
      this.drawFireworks();

      // 5. Draw Characters
      // In Act 5, tiny 6 peeks behind a cute left cloud first!
      if (t >= 19.5) {
        this.drawDigitChar(chars.six, t);
        this.drawPeekCloud(178, GROUND_Y - 22);
      } else {
        this.drawDigitChar(chars.six, t);
      }

      this.drawDigitChar(chars.twoA, t);
      this.drawDigitChar(chars.zero, t);
      this.drawDigitChar(chars.twoB, t);

      if (chars.seven.visible) {
        this.drawDigitChar(chars.seven, t);
      }

      // 6. Draw Gate Front (force field beam + BOING badge)
      this.drawGateFront(t, barrierMode, boingFlash, d.act2_boing);

      // 7. Draw Particles (Tears, Hearts, Sparkles, Confetti)
      this.drawTears();
      this.drawHearts();
      this.drawSparkles();
      this.drawConfetti();

      // 8. Draw Comic Speech Bubbles & Finale Banner
      this.drawStoryBubbles(t, chars, d);

      // 9. Cute Episode Tag top-left
      this.drawCornerTag(t);

      ctx.restore();
    }

    /* ---------- Character Choreography Across 5 Acts ---------- */

    computeChoreography(t) {
      // Base character descriptors
      const twoA = {
        digit: '2',
        palette: ['#ffe27a', '#f7a531'],
        hat: 'party',
        x: 160, y: GROUND_Y, scale: 1, flipX: false,
        walkPhase: 0, jumpY: 0, squash: 1,
        eyes: 'happy', mouth: 'smile', armMode: 'walk',
      };
      const zero = {
        digit: '0',
        palette: ['#80f2ff', '#259ef4'],
        hat: 'none',
        x: 280, y: GROUND_Y, scale: 1, flipX: false,
        walkPhase: 0, jumpY: 0, squash: 1,
        eyes: 'happy', mouth: 'smile', armMode: 'walk',
      };
      const twoB = {
        digit: '2',
        palette: ['#ffb0c8', '#f2577a'],
        hat: 'bowtie',
        x: 400, y: GROUND_Y, scale: 1, flipX: false,
        walkPhase: 0, jumpY: 0, squash: 1,
        eyes: 'happy', mouth: 'smile', armMode: 'walk',
      };
      const six = {
        digit: '6',
        palette: ['#c7a6ff', '#7b5cf0'],
        hat: 'none',
        suitcase: false,
        handkerchief: false,
        waterfallTears: false,
        x: 520, y: GROUND_Y, scale: 1, flipX: false,
        walkPhase: 0, jumpY: 0, squash: 1,
        eyes: 'happy', mouth: 'smile', armMode: 'walk',
      };
      const seven = {
        digit: '7',
        palette: ['#6effc8', '#14b886'],
        hat: 'crown',
        popper: false,
        visible: false,
        x: 1380, y: GROUND_Y, scale: 1, flipX: true,
        walkPhase: 0, jumpY: 0, squash: 1,
        eyes: 'star', mouth: 'laugh', armMode: 'open_welcome',
      };

      // ---- ACT 1 (0.0 – 4.5s): 2, 0, 2, 6 march cheerfully toward the 2027 Gate ----
      if (t < 4.5) {
        const p = easeInOutCubic(t / 4.5);
        const startX = [-260, -140, -20, 100];
        const endX   = [720, 825, 930, 520]; // Wait: keep them marching in order 2-0-2-6!
        // Actually in 2-0-2-6 left-to-right: 2(first) leads on right? Or 2-0-2-6 walking right so 2 passes first!
        // Let's keep reading order "2 0 2 6" clear at start (x: 120, 240, 360, 480) -> then 2, 0, 2 hop ahead through gate while 6 stays!
        // Even clearer & funnier: they line up left-to-right as 2 - 0 - 2 - 6 on the left side (0..2.8s),
        // then 2, 0, 2 enthusiastically run right past the gate (2.8..5.5s), and 6 chases after them!
        const walkP = easeOutCubic(Math.min(1, t / 2.9));
        twoA.x = lerp(-240, 220, walkP);
        zero.x = lerp(-125, 330, walkP);
        twoB.x = lerp(-10,  440, walkP);
        six.x  = lerp(105,  550, walkP);

        const walking = t < 2.95;
        const wp = t * 9;
        [twoA, zero, twoB, six].forEach((c, idx) => {
          c.walkPhase = walking ? wp + idx * 0.7 : 0;
          c.jumpY = walking ? Math.abs(Math.sin(wp + idx * 0.7)) * 16 : Math.abs(Math.sin(t * 4 + idx)) * 6;
          c.armMode = walking ? 'walk' : 'wave';
          c.mouth = 'laugh';
        });

        // At 3.1s..4.5s, 2, 0, 2 dash excitedly through the golden gate!
        if (t >= 3.1) {
          const dashP = easeInOutCubic((t - 3.1) / 1.6);
          twoA.x = lerp(220, 745, dashP);
          zero.x = lerp(330, 855, dashP);
          twoB.x = lerp(440, 965, dashP);
          twoA.walkPhase = t * 13;
          zero.walkPhase = t * 13 + 0.8;
          twoB.walkPhase = t * 13 + 1.6;
          twoA.jumpY = Math.abs(Math.sin(t * 13)) * 22;
          zero.jumpY = Math.abs(Math.sin(t * 13 + 0.8)) * 22;
          twoB.jumpY = Math.abs(Math.sin(t * 13 + 1.6)) * 22;
          six.x = lerp(550, 500, easeOutCubic((t - 3.1) / 1.2));
          six.armMode = 'wave';
        }
        return { twoA, zero, twoB, six, seven };
      }

      // ---- ACT 2 (4.5 – 9.8s): 2, 0, 2 are safely inside 2027; 6 tries to pass & BOINGS back! ----
      if (t < 9.8) {
        twoA.x = 745;
        zero.x = 855;
        twoB.x = 965;

        // 2, 0, 2 turn back looking at 6
        twoA.flipX = true;
        zero.flipX = true;
        twoB.flipX = true;
        twoA.eyes = t > 6.2 ? 'sad' : 'normal';
        zero.eyes = t > 6.2 ? 'sad' : 'normal';
        twoB.eyes = t > 6.2 ? 'sad' : 'normal';
        twoA.mouth = t > 6.2 ? 'sad' : 'smile';
        zero.mouth = t > 6.2 ? 'sad' : 'smile';
        twoB.mouth = t > 6.2 ? 'sad' : 'smile';
        twoA.armMode = 'wave';
        zero.armMode = 'idle';
        twoB.armMode = 'idle';

        if (t < 5.85) {
          // 6 happily trots toward the gate
          const p = easeInOutCubic((t - 4.5) / 1.35);
          six.x = lerp(500, GATE_X - 42, p);
          six.walkPhase = t * 11;
          six.jumpY = Math.abs(Math.sin(t * 11)) * 18;
          six.eyes = 'happy';
          six.mouth = 'laugh';
        } else if (t < 6.6) {
          // BOING #1! Bounces back in shock
          const p = easeOutCubic((t - 5.85) / 0.75);
          six.x = lerp(GATE_X - 42, 470, p);
          six.jumpY = Math.sin(p * Math.PI) * 58;
          six.squash = 1 - Math.sin(p * Math.PI) * 0.16;
          six.eyes = 'shock';
          six.mouth = 'shock';
          six.armMode = 'shock';
        } else if (t < 7.55) {
          // 6 tries ONE MORE cute hopeful hop!
          const p = easeInOutCubic((t - 6.6) / 0.95);
          six.x = lerp(470, GATE_X - 44, p);
          six.walkPhase = t * 10;
          six.jumpY = Math.abs(Math.sin(t * 10)) * 14;
          six.eyes = 'sad';
          six.mouth = 'sad';
        } else if (t < 8.2) {
          // BOING #2! Bounces back defeated
          const p = easeOutCubic((t - 7.55) / 0.65);
          six.x = lerp(GATE_X - 44, 455, p);
          six.jumpY = Math.sin(p * Math.PI) * 42;
          six.eyes = 'shock';
          six.mouth = 'shock';
          six.armMode = 'shock';
        } else {
          // 6 stands sadly looking at 2-0-2
          six.x = 455;
          six.eyes = 'sad';
          six.mouth = 'sad';
          six.armMode = 'sad';
          six.jumpY = 0;
        }
        return { twoA, zero, twoB, six, seven };
      }

      // ---- ACT 3 (9.8 – 14.5s): 7 leaps in & warmly welcomes 2, 0, 2! ----
      if (t < 14.5) {
        six.x = 435;
        six.eyes = 'sad';
        six.mouth = 'sad';
        six.armMode = 'sad';

        // 7 makes a heroic sparkling leap from the right!
        seven.visible = true;
        const enterP = easeOutBack(clamp((t - 9.8) / 1.15, 0, 1));
        seven.x = lerp(1360, 1085, enterP);
        seven.jumpY = t < 11.0 ? Math.sin(clamp((t - 9.8) / 1.15, 0, 1) * Math.PI) * 95 : Math.abs(Math.sin((t - 11) * 7)) * 22;
        seven.flipX = true;
        seven.popper = t >= 10.2 && t < 13.6;
        seven.eyes = 'star';
        seven.mouth = 'laugh';
        seven.armMode = 'open_welcome';

        // 2, 0, 2 turn toward 7 and jump joyfully forming 2 - 0 - 2 - 7!
        const shiftP = easeInOutCubic(clamp((t - 10.8) / 1.2, 0, 1));
        twoA.x = lerp(745, 745, shiftP);
        zero.x = lerp(855, 858, shiftP);
        twoB.x = lerp(965, 972, shiftP);

        const joyful = t >= 10.6;
        [twoA, zero, twoB].forEach((c, idx) => {
          c.flipX = false;
          c.eyes = joyful ? 'happy' : 'normal';
          c.mouth = joyful ? 'laugh' : 'smile';
          c.armMode = joyful ? 'cheer' : 'wave';
          c.jumpY = joyful ? Math.abs(Math.sin((t - 10.6) * 8 + idx * 0.6)) * 28 : 0;
        });
        return { twoA, zero, twoB, six, seven };
      }

      // ---- ACT 4 (14.5 – 19.5s): 6 cries waterfall tears, carries suitcase & waves "Goodbye..." ----
      if (t < 19.5) {
        seven.visible = true;
        twoA.x = 748;
        zero.x = 860;
        twoB.x = 972;
        seven.x = 1086;

        // 2-0-2-7 turn left & wave warmly back with hearts!
        [twoA, zero, twoB, seven].forEach((c, idx) => {
          c.flipX = true;
          c.eyes = 'happy';
          c.mouth = 'smile';
          c.armMode = 'wave';
          c.jumpY = Math.abs(Math.sin(t * 3.5 + idx * 0.5)) * 7;
        });

        // 6 picks up suitcase, sobs dramatically with waterfall tears, waves handkerchief & walks slowly left!
        const leaveP = easeInOutCubic(clamp((t - 15.8) / 3.6, 0, 1));
        six.x = lerp(435, 190, leaveP);
        six.walkPhase = t > 15.8 ? (t - 15.8) * 5.5 : 0;
        six.jumpY = t > 15.8 ? Math.abs(Math.sin((t - 15.8) * 5.5)) * 8 : Math.sin(t * 16) * 2;
        six.suitcase = true;
        six.handkerchief = true;
        six.waterfallTears = true;
        six.eyes = 'cry';
        six.mouth = 'cry';
        six.armMode = 'suitcase_wave';
        return { twoA, zero, twoB, six, seven };
      }

      // ---- ACT 5 (19.5 – 24.0s): 2 0 2 7 center-stage dance & fireworks, tiny 6 peeks from cloud! ----
      seven.visible = true;
      const centerP = easeInOutCubic(clamp((t - 19.5) / 1.1, 0, 1));
      twoA.x  = lerp(748, 455, centerP);
      zero.x  = lerp(860, 580, centerP);
      twoB.x  = lerp(972, 705, centerP);
      seven.x = lerp(1086, 830, centerP);

      [twoA, zero, twoB, seven].forEach((c, idx) => {
        c.flipX = false;
        c.eyes = idx === 3 ? 'star' : 'happy';
        c.mouth = 'laugh';
        c.armMode = 'cheer';
        c.jumpY = Math.abs(Math.sin((t - 19.5) * 7.5 + idx * 0.65)) * 34;
        c.squash = 1 + Math.sin((t - 19.5) * 15 + idx) * 0.05;
      });

      // Tiny 6 peeking sweetly from behind the fluffy left cloud waving one last goodbye!
      six.x = 175;
      six.y = GROUND_Y - 32;
      six.scale = 0.66;
      six.eyes = 'cry';
      six.mouth = 'smile';
      six.handkerchief = true;
      six.waterfallTears = false;
      six.armMode = 'suitcase_wave';
      six.jumpY = Math.sin(t * 4) * 5;

      return { twoA, zero, twoB, six, seven };
    }

    /* ---------- Scenery Drawing ---------- */

    drawScenery(t) {
      const ctx = this.ctx;
      const isLight = document.documentElement.getAttribute('data-theme') === 'frost';

      // Rich twilight storybook sky
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      if (isLight) {
        sky.addColorStop(0, '#1e3a6e');
        sky.addColorStop(0.55, '#3b5ba5');
        sky.addColorStop(1, '#6b85c9');
      } else {
        sky.addColorStop(0, '#090e24');
        sky.addColorStop(0.55, '#171d42');
        sky.addColorStop(1, '#2a2452');
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Warm horizon glow behind the 2027 gate
      const glow = ctx.createRadialGradient(GATE_X, GROUND_Y - 120, 20, GATE_X, GROUND_Y - 120, 420);
      glow.addColorStop(0, 'rgba(255, 214, 122, 0.25)');
      glow.addColorStop(0.5, 'rgba(98, 213, 255, 0.08)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Twinkling cartoon stars
      for (const s of this.bgStars) {
        const a = 0.4 + 0.6 * Math.sin(t * s.speed + s.phase);
        ctx.fillStyle = `rgba(255, 248, 214, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cute glowing crescent moon on upper-left
      ctx.save();
      ctx.translate(150, 120);
      ctx.fillStyle = '#ffe89e';
      ctx.shadowColor = 'rgba(255, 232, 158, 0.5)';
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = isLight ? '#24417a' : '#0f1430';
      ctx.beginPath();
      ctx.arc(16, -8, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Soft drifting clouds
      this.drawCloud(280 + Math.sin(t * 0.25) * 28, 150, 0.9, 'rgba(255, 255, 255, 0.1)');
      this.drawCloud(970 + Math.cos(t * 0.22) * 32, 125, 1.05, 'rgba(255, 255, 255, 0.1)');
      this.drawCloud(560 + Math.sin(t * 0.18 + 1) * 24, 210, 0.72, 'rgba(255, 255, 255, 0.07)');

      // Distant rolling hills
      ctx.fillStyle = '#1b2048';
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.quadraticCurveTo(260, 430, 560, 495);
      ctx.quadraticCurveTo(920, 415, W, 485);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Foreground ground lawn
      const groundGrad = ctx.createLinearGradient(0, GROUND_Y - 25, 0, H);
      groundGrad.addColorStop(0, '#262f5c');
      groundGrad.addColorStop(1, '#141936');
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, GROUND_Y - 14, W, H - GROUND_Y + 20);

      // Glowing storybook path strip
      const pathGrad = ctx.createLinearGradient(0, GROUND_Y, W, GROUND_Y);
      pathGrad.addColorStop(0, 'rgba(167, 139, 250, 0.22)');
      pathGrad.addColorStop(0.5, 'rgba(255, 214, 122, 0.34)');
      pathGrad.addColorStop(1, 'rgba(56, 249, 183, 0.28)');
      ctx.fillStyle = pathGrad;
      ctx.beginPath();
      ctx.roundRect(40, GROUND_Y - 8, W - 80, 46, 24);
      ctx.fill();

      // Subtle side era markers on road
      ctx.font = '700 22px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(200, 175, 255, 0.45)';
      ctx.fillText('← 2026', 140, GROUND_Y + 22);
      ctx.fillStyle = 'rgba(110, 255, 200, 0.55)';
      ctx.fillText('2027 →', W - 140, GROUND_Y + 22);
    }

    drawCloud(x, y, s, color) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.arc(32, -10, 40, 0, Math.PI * 2);
      ctx.arc(70, 0, 32, 0, Math.PI * 2);
      ctx.arc(36, 12, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawPeekCloud(x, y) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#e7ecff';
      ctx.strokeStyle = '#1d2240';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-44, 12, 32, Math.PI * 0.7, Math.PI * 1.9);
      ctx.arc(-6, -6, 38, Math.PI * 1.0, Math.PI * 1.95);
      ctx.arc(38, 6, 32, Math.PI * 1.1, Math.PI * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    /* ---------- The Grand "2027" Golden Archway Gate ---------- */

    drawGateBack(t, mode, boingFlash) {
      if (t >= 19.5) {
        // Gate gently fades aside for Act 5 center-stage celebration
        const alpha = clamp(1 - (t - 19.5) / 0.9, 0, 1);
        if (alpha <= 0.01) return;
        this.ctx.save();
        this.ctx.globalAlpha = alpha;
        this._renderGateStructure(t, mode, boingFlash);
        this.ctx.restore();
        return;
      }
      this._renderGateStructure(t, mode, boingFlash);
    }

    _renderGateStructure(t, mode, boingFlash) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(GATE_X, GROUND_Y);

      // Ornate Arch Pillars
      const pillarGrad = ctx.createLinearGradient(0, -320, 0, 0);
      pillarGrad.addColorStop(0, '#ffe399');
      pillarGrad.addColorStop(0.5, '#f2b84b');
      pillarGrad.addColorStop(1, '#a86b1a');

      ctx.strokeStyle = '#1b1629';
      ctx.lineWidth = 6;
      ctx.fillStyle = pillarGrad;

      // Back pillar
      ctx.beginPath();
      ctx.roundRect(-22, -290, 44, 294, 14);
      ctx.fill();
      ctx.stroke();

      // Top Golden Arch Header Plaque ("✦ 2027 ✦")
      ctx.fillStyle = '#171c3a';
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-94, -346, 188, 66, 20);
      ctx.fill();
      ctx.stroke();

      // Glowing marquee text
      ctx.font = '800 34px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffe599';
      ctx.shadowColor = 'rgba(255, 209, 102, 0.7)';
      ctx.shadowBlur = 16;
      ctx.fillText('✦ 2027 ✦', 0, -312);
      ctx.shadowBlur = 0;

      // Status indicator orb atop gate
      const orbColor = mode === 'blocked' ? '#ff5c77' : mode === 'pass' ? '#38f9b7' : '#ffd166';
      ctx.fillStyle = orbColor;
      ctx.shadowColor = orbColor;
      ctx.shadowBlur = 18 + boingFlash * 16;
      ctx.beginPath();
      ctx.arc(0, -366, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();
    }

    drawGateFront(t, mode, boingFlash, boingText) {
      if (t >= 19.5) return;
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(GATE_X, GROUND_Y);

      if (mode === 'pass') {
        // Shimmering welcoming green sparkle curtain
        const grad = ctx.createLinearGradient(0, -270, 0, 0);
        grad.addColorStop(0, 'rgba(56, 249, 183, 0.05)');
        grad.addColorStop(0.5, 'rgba(56, 249, 183, 0.25)');
        grad.addColorStop(1, 'rgba(56, 249, 183, 0.05)');
        ctx.fillStyle = grad;
        ctx.fillRect(-16, -270, 32, 265);
      } else if (mode === 'blocked') {
        // Magical glowing coral-red force field barrier stopping #6!
        const pulse = 0.45 + 0.2 * Math.sin(t * 14) + boingFlash * 0.35;
        const grad = ctx.createLinearGradient(-22, 0, 22, 0);
        grad.addColorStop(0, 'rgba(255, 92, 119, 0)');
        grad.addColorStop(0.5, `rgba(255, 92, 119, ${clamp(pulse, 0, 0.95).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(255, 92, 119, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(-26, -276, 52, 272);

        // Diagonal laser stripes
        ctx.strokeStyle = `rgba(255, 225, 230, ${(0.55 + boingFlash * 0.4).toFixed(2)})`;
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.moveTo(0, -274);
        ctx.lineTo(0, -6);
        ctx.stroke();
        ctx.setLineDash([]);

        // Holographic Stop Sign Badge ("✕ 2026")
        const badgeScale = 1 + boingFlash * 0.28;
        ctx.save();
        ctx.translate(0, -155);
        ctx.scale(badgeScale, badgeScale);
        ctx.fillStyle = '#ff4769';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-11, -11);
        ctx.lineTo(11, 11);
        ctx.moveTo(11, -11);
        ctx.lineTo(-11, 11);
        ctx.stroke();
        ctx.restore();

        // Comic "BOING!" burst callout high above the gate (never overlaps speech bubbles)
        if (boingFlash > 0.05) {
          ctx.save();
          ctx.translate(0, -402 - (1 - boingFlash) * 20);
          ctx.globalAlpha = boingFlash;
          ctx.font = '800 26px "Noto Sans Lao", "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#1b1629';
          ctx.lineWidth = 7;
          ctx.strokeText(boingText, 0, 0);
          ctx.fillStyle = '#ffd166';
          ctx.fillText(boingText, 0, 0);
          ctx.restore();
        }
      }

      ctx.restore();
    }

    /* ---------- Expressive Cartoon Numeral Mascot Renderer ---------- */

    drawDigitChar(c, t) {
      const ctx = this.ctx;
      const sx = c.scale * (2 - c.squash);
      const sy = c.scale * c.squash;
      const baseY = c.y - c.jumpY;

      ctx.save();

      // 1. Ground contact shadow
      const shadowScale = clamp(1 - c.jumpY / 170, 0.35, 1) * c.scale;
      ctx.fillStyle = 'rgba(6, 9, 22, 0.42)';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y + 8, 42 * shadowScale, 11 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Transform to character anchor (feet center)
      ctx.translate(c.x, baseY);
      ctx.scale(sx, sy);

      // 2. Cute articulated cartoon legs & shoes
      const legSwing = Math.sin(c.walkPhase) * 18;
      const legLiftL = Math.max(0, Math.cos(c.walkPhase)) * 10;
      const legLiftR = Math.max(0, -Math.cos(c.walkPhase)) * 10;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Left leg
      ctx.strokeStyle = '#18182b';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(-18, -32);
      ctx.quadraticCurveTo(-22 + legSwing * 0.5, -14, -20 + legSwing, -4 - legLiftL);
      ctx.stroke();

      // Right leg
      ctx.beginPath();
      ctx.moveTo(18, -32);
      ctx.quadraticCurveTo(22 - legSwing * 0.5, -14, 20 - legSwing, -4 - legLiftR);
      ctx.stroke();

      // Cute glossy cartoon shoes
      const drawShoe = (x, y, dir) => {
        ctx.fillStyle = '#2b2d4a';
        ctx.strokeStyle = '#141526';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(x + dir * 5, y, 15, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.beginPath();
        ctx.ellipse(x + dir * 6, y - 3, 7, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      };
      const facing = c.flipX ? -1 : 1;
      drawShoe(-20 + legSwing, -2 - legLiftL, facing);
      drawShoe(20 - legSwing, -2 - legLiftR, facing);

      // 3. Cute articulated arms & props (behind/side of numeral body)
      this.drawArms(c, t, facing);

      // 4. Chunky glossy 3D cartoon numeral silhouette!
      ctx.save();
      ctx.translate(0, -96);
      ctx.font = '900 162px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Thick comic outer stroke
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#17172b';
      ctx.lineWidth = 22;
      ctx.strokeText(c.digit, 0, 4);

      // Vibrant vertical body gradient
      const bodyGrad = ctx.createLinearGradient(0, -76, 0, 74);
      bodyGrad.addColorStop(0, c.palette[0]);
      bodyGrad.addColorStop(1, c.palette[1]);
      ctx.fillStyle = bodyGrad;
      ctx.fillText(c.digit, 0, 4);

      // Inner soft glossy top rim highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.lineWidth = 3.5;
      ctx.strokeText(c.digit, 0, 1);

      // For '0', place a cute soft translucent face medallion in the center so eyes & mouth look adorable!
      if (c.digit === '0') {
        ctx.fillStyle = 'rgba(230, 250, 255, 0.92)';
        ctx.strokeStyle = '#17172b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, 2, 31, 37, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // 5. Accessories (Party Hat, Bowtie, Golden Crown)
      if (c.hat === 'party') {
        ctx.save();
        ctx.translate(8, -172);
        ctx.rotate(0.18);
        ctx.fillStyle = '#ff5d8f';
        ctx.strokeStyle = '#17172b';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(0, -44);
        ctx.lineTo(-22, 6);
        ctx.lineTo(22, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Gold stripe & pom-pom
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-11, -14);
        ctx.lineTo(13, -10);
        ctx.stroke();
        ctx.fillStyle = '#ffe599';
        ctx.beginPath();
        ctx.arc(0, -46, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (c.hat === 'crown') {
        ctx.save();
        ctx.translate(-2, -176);
        ctx.rotate(-0.08 + Math.sin(t * 5) * 0.05);
        ctx.fillStyle = '#ffd166';
        ctx.strokeStyle = '#17172b';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(-26, 8);
        ctx.lineTo(-30, -24);
        ctx.lineTo(-12, -8);
        ctx.lineTo(0, -30);
        ctx.lineTo(12, -8);
        ctx.lineTo(30, -24);
        ctx.lineTo(26, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Tiny gem
        ctx.fillStyle = '#ff4d7d';
        ctx.beginPath();
        ctx.arc(0, -6, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (c.hat === 'bowtie') {
        ctx.save();
        ctx.translate(0, -46);
        ctx.fillStyle = '#ffd166';
        ctx.strokeStyle = '#17172b';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-16, -9);
        ctx.lineTo(-16, 9);
        ctx.closePath();
        ctx.moveTo(0, 0);
        ctx.lineTo(16, -9);
        ctx.lineTo(16, 9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 6. Expressive Animated Face (positioned cleanly per digit!)
      const faceOffsets = {
        '2': { x: 2, y: -116 },
        '0': { x: 0, y: -96 },
        '6': { x: 0, y: -82 },
        '7': { x: 4, y: -124 },
      };
      const fo = faceOffsets[c.digit] || { x: 0, y: -102 };
      this.drawFace(c, fo.x + facing * 4, fo.y, t, facing);

      ctx.restore();
    }

    drawArms(c, t, facing) {
      const ctx = this.ctx;
      const waveAng = Math.sin(t * 11) * 0.45;

      const drawSingleArm = (sx, sy, cx, cy, ex, ey, prop = null) => {
        ctx.strokeStyle = '#18182b';
        ctx.lineWidth = 9.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(cx, cy, ex, ey);
        ctx.stroke();

        // Cute white cartoon glove hand
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#18182b';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(ex, ey, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (prop === 'handkerchief') {
          ctx.save();
          ctx.translate(ex, ey);
          ctx.rotate(waveAng * 0.9);
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#9aa8cc';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(18, -16, 30, -2);
          ctx.quadraticCurveTo(22, 18, 4, 24);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else if (prop === 'suitcase') {
          ctx.save();
          ctx.translate(ex, ey + 22);
          ctx.rotate(Math.sin(t * 5.5) * 0.08);
          // Handle
          ctx.strokeStyle = '#3b2416';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, -18, 9, Math.PI, 0);
          ctx.stroke();
          // Vintage brown suitcase body
          ctx.fillStyle = '#b86b35';
          ctx.strokeStyle = '#24150c';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.roundRect(-24, -14, 48, 34, 8);
          ctx.fill();
          ctx.stroke();
          // Straps
          ctx.fillStyle = '#ffd166';
          ctx.fillRect(-14, -13, 5, 32);
          ctx.fillRect(9, -13, 5, 32);
          // Mini "2026" sticker
          ctx.fillStyle = '#fff5e0';
          ctx.fillRect(-10, -4, 20, 12);
          ctx.fillStyle = '#24150c';
          ctx.font = '800 8px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('2026', 0, 2);
          ctx.restore();
        } else if (prop === 'popper') {
          ctx.save();
          ctx.translate(ex, ey);
          ctx.rotate(-0.65);
          ctx.fillStyle = '#ff5d8f';
          ctx.strokeStyle = '#18182b';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-14, -30);
          ctx.lineTo(14, -30);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      };

      if (c.armMode === 'walk') {
        const s = Math.sin(c.walkPhase) * 20;
        drawSingleArm(-38, -94, -56, -80 + s * 0.4, -54, -62 + s);
        drawSingleArm(38, -94, 56, -80 - s * 0.4, 54, -62 - s);
      } else if (c.armMode === 'wave') {
        drawSingleArm(-38, -96, -56, -78, -50, -58);
        drawSingleArm(36, -98, 60, -124, 56 + Math.sin(t * 10) * 14, -148);
      } else if (c.armMode === 'shock') {
        drawSingleArm(-38, -96, -68, -118, -58, -146);
        drawSingleArm(38, -96, 68, -118, 58, -146);
      } else if (c.armMode === 'sad') {
        drawSingleArm(-38, -90, -54, -68, -46, -46);
        drawSingleArm(38, -90, 54, -68, 46, -46);
      } else if (c.armMode === 'open_welcome') {
        const openLift = Math.sin(t * 8) * 10;
        drawSingleArm(-36, -100, -70, -124, -76, -144 + openLift, c.popper ? 'popper' : null);
        drawSingleArm(36, -100, 70, -124, 76, -144 - openLift);
      } else if (c.armMode === 'cheer') {
        const lift = Math.sin(t * 12) * 10;
        drawSingleArm(-36, -100, -64, -134, -54, -162 + lift);
        drawSingleArm(36, -100, 64, -134, 54, -162 - lift);
      } else if (c.armMode === 'suitcase_wave') {
        // Left hand carries cute 2026 suitcase (if active); right hand waves handkerchief!
        drawSingleArm(-36, -86, -56, -70, -54, -54, c.suitcase ? 'suitcase' : null);
        drawSingleArm(36, -96, 62, -124, 58 + Math.sin(t * 10) * 14, -148, c.handkerchief ? 'handkerchief' : null);
      } else {
        drawSingleArm(-38, -92, -54, -74, -48, -56);
        drawSingleArm(38, -92, 54, -74, 48, -56);
      }
    }

    drawFace(c, fx, fy, t, facing) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(fx, fy);

      // Cute rosy blush cheeks
      ctx.fillStyle = c.eyes === 'cry' ? 'rgba(255, 110, 145, 0.45)' : 'rgba(255, 122, 158, 0.36)';
      ctx.beginPath();
      ctx.ellipse(-21, 9, 8.5, 5.2, 0, 0, Math.PI * 2);
      ctx.ellipse(21, 9, 8.5, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Blink periodically
      const blink = Math.sin(t * 1.9 + c.x * 0.01) > 0.965;

      // Eyes
      if (c.eyes === 'happy' || (blink && c.eyes === 'normal')) {
        ctx.strokeStyle = '#18182b';
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-13, 0, 7.5, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(13, 0, 7.5, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      } else if (c.eyes === 'star') {
        const drawStar = (x, y, r) => {
          ctx.fillStyle = '#fff59d';
          ctx.strokeStyle = '#18182b';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r : r * 0.45;
            const a = (Math.PI * i) / 5 - Math.PI / 2;
            if (i === 0) ctx.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
            else ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        };
        drawStar(-13, -1, 10);
        drawStar(13, -1, 10);
      } else if (c.eyes === 'shock') {
        for (const ex of [-13, 13]) {
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#18182b';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.arc(ex, -2, 10.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#18182b';
          ctx.beginPath();
          ctx.arc(ex + facing * 1.5, -2, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (c.eyes === 'cry') {
        // Streaming cartoon waterfall tears!
        if (c.waterfallTears) {
          const tearGrad = ctx.createLinearGradient(0, 2, 0, 76);
          tearGrad.addColorStop(0, 'rgba(128, 226, 255, 0.92)');
          tearGrad.addColorStop(1, 'rgba(72, 185, 255, 0.15)');
          ctx.fillStyle = tearGrad;
          for (const side of [-1, 1]) {
            const wobble = Math.sin(t * 22 + side) * 3;
            ctx.beginPath();
            ctx.moveTo(side * 10, 4);
            ctx.quadraticCurveTo(side * 22 + wobble, 36, side * 26 - wobble, 76);
            ctx.lineTo(side * 12 - wobble, 76);
            ctx.quadraticCurveTo(side * 11 + wobble, 36, side * 6, 4);
            ctx.closePath();
            ctx.fill();
          }
        }
        // Squeezed sobbing anime eyes "> <" with glistening tear orbs
        ctx.strokeStyle = '#18182b';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-20, -6); ctx.lineTo(-9, -1); ctx.lineTo(-20, 4);
        ctx.moveTo(20, -6);  ctx.lineTo(9, -1);  ctx.lineTo(20, 4);
        ctx.stroke();

        ctx.fillStyle = '#9be7ff';
        ctx.beginPath();
        ctx.arc(-16, 6, 4.5, 0, Math.PI * 2);
        ctx.arc(16, 6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Normal or sad big puppy eyes
        for (const ex of [-13, 13]) {
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#18182b';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(ex, -2, 8.5, 9.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#18182b';
          ctx.beginPath();
          ctx.arc(ex + facing * 2, -1, 4.6, 0, Math.PI * 2);
          ctx.fill();

          // Glossy eye sparkle
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex + facing * 1 - 1.5, -4, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }

        if (c.eyes === 'sad') {
          // Tilted puppy eyebrows
          ctx.strokeStyle = '#18182b';
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-21, -12); ctx.lineTo(-7, -16);
          ctx.moveTo(21, -12);  ctx.lineTo(7, -16);
          ctx.stroke();
        }
      }

      // Mouths
      ctx.strokeStyle = '#18182b';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      if (c.mouth === 'laugh') {
        ctx.fillStyle = '#ff6b8b';
        ctx.beginPath();
        ctx.arc(0, 12, 11, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (c.mouth === 'smile') {
        ctx.beginPath();
        ctx.arc(0, 10, 9, Math.PI * 0.15, Math.PI * 0.85);
        ctx.stroke();
      } else if (c.mouth === 'shock') {
        ctx.fillStyle = '#2d1936';
        ctx.beginPath();
        ctx.ellipse(0, 16, 7, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (c.mouth === 'sad') {
        ctx.beginPath();
        ctx.arc(0, 22, 8.5, Math.PI * 1.18, Math.PI * 1.82);
        ctx.stroke();
      } else if (c.mouth === 'cry') {
        const tremble = Math.sin(t * 28) * 1.5;
        ctx.fillStyle = '#ff5c77';
        ctx.beginPath();
        ctx.ellipse(0, 17 + tremble, 10, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }

    /* ---------- Comic Speech Bubbles & Finale Banner ---------- */

    drawSpeechBubble(x, y, text, popProgress = 1, alignTail = 'center') {
      if (popProgress <= 0.02) return;
      const ctx = this.ctx;
      const s = easeOutBack(popProgress);

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);

      ctx.font = '700 22px "Noto Sans Lao", "Outfit", sans-serif';
      const padX = 22;
      const metrics = ctx.measureText(text);
      const bw = Math.max(150, Math.min(520, metrics.width + padX * 2));
      const bh = 56;

      // Clamp bubble inside stage frame so text NEVER clips off screen
      let offsetX = 0;
      if (x - bw / 2 < 24) offsetX = 24 - (x - bw / 2);
      if (x + bw / 2 > W - 24) offsetX = (W - 24) - (x + bw / 2);

      // Soft shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;

      // Speech bubble body
      ctx.fillStyle = '#fffdf7';
      ctx.strokeStyle = '#18182b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-bw / 2 + offsetX, -bh, bw, bh, 22);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.stroke();

      // Tail pointing to speaker
      const tailX = alignTail === 'left' ? -18 : alignTail === 'right' ? 18 : 0;
      ctx.fillStyle = '#fffdf7';
      ctx.beginPath();
      ctx.moveTo(tailX - 10, -3);
      ctx.lineTo(tailX, 15);
      ctx.lineTo(tailX + 12, -3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(tailX - 10, -1);
      ctx.lineTo(tailX, 15);
      ctx.lineTo(tailX + 12, -1);
      ctx.stroke();

      // Text
      ctx.fillStyle = '#16172b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, offsetX, -bh / 2 + 1);

      ctx.restore();
    }

    drawStoryBubbles(t, chars, d) {
      // Act 1 speech
      if (t >= 0.8 && t < 4.2) {
        const pop = clamp((t - 0.8) / 0.35, 0, 1);
        this.drawSpeechBubble((chars.zero.x + chars.twoB.x) / 2, GROUND_Y - 228, d.act1_group, pop);
      }

      // Act 2 speeches (6 confused/shocked on left, then 2 apologizes gently on right)
      if (t >= 6.4 && t < 9.6) {
        const pop = clamp((t - 6.4) / 0.3, 0, 1);
        this.drawSpeechBubble(chars.six.x - 110, GROUND_Y - 226, d.act2_six, pop, 'right');
      }
      if (t >= 8.0 && t < 9.75) {
        const pop = clamp((t - 8.0) / 0.3, 0, 1);
        this.drawSpeechBubble(chars.zero.x + 100, GROUND_Y - 242, d.act2_two, pop, 'left');
      }

      // Act 3 speeches (7 welcomes high right, 2-0-2 cheer cleanly separated lower left)
      if (t >= 10.3 && t < 14.3) {
        const pop = clamp((t - 10.3) / 0.3, 0, 1);
        this.drawSpeechBubble(chars.seven.x - 65, GROUND_Y - 318, d.act3_seven, pop, 'right');
      }
      if (t >= 11.7 && t < 14.3) {
        const pop = clamp((t - 11.7) / 0.3, 0, 1);
        this.drawSpeechBubble(chars.twoA.x + 12, GROUND_Y - 224, d.act3_team, pop, 'left');
      }

      // Act 4 speeches (6 cries & says Goodbye..., 2027 thanks 2026!)
      if (t >= 14.8 && t < 19.3) {
        const pop = clamp((t - 14.8) / 0.3, 0, 1);
        this.drawSpeechBubble(chars.six.x + 30, GROUND_Y - 226, d.act4_six, pop);
      }
      if (t >= 16.3 && t < 19.3) {
        const pop = clamp((t - 16.3) / 0.3, 0, 1);
        this.drawSpeechBubble((chars.zero.x + chars.twoB.x) / 2, GROUND_Y - 238, d.act4_team, pop);
      }

      // Act 5 Grand Finale Banner + cute tiny 6 cloud goodbye!
      if (t >= 19.7) {
        const pop = easeOutBack(clamp((t - 19.7) / 0.5, 0, 1));
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(W / 2, 138);
        ctx.scale(pop, pop);

        ctx.font = '800 48px "Noto Sans Lao", "Outfit", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#18182b';
        ctx.lineWidth = 11;
        ctx.lineJoin = 'round';
        ctx.strokeText(d.act5_banner, 0, 0);

        const grad = ctx.createLinearGradient(0, -28, 0, 28);
        grad.addColorStop(0, '#fff9db');
        grad.addColorStop(0.5, '#ffd166');
        grad.addColorStop(1, '#ff9f43');
        ctx.fillStyle = grad;
        ctx.fillText(d.act5_banner, 0, 0);
        ctx.restore();

        if (t >= 20.5) {
          const p6 = clamp((t - 20.5) / 0.35, 0, 1);
          this.drawSpeechBubble(205, GROUND_Y - 195, d.act5_six, p6, 'left');
        }
      }
    }

    drawCornerTag(t) {
      const ctx = this.ctx;
      const ch = CHAPTERS[this.getChapterIndex(t)];
      const label = ch[this.lang] || ch.lo;

      ctx.save();
      ctx.font = '700 18px "Noto Sans Lao", "Outfit", sans-serif';
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = 'rgba(10, 14, 30, 0.62)';
      ctx.strokeStyle = 'rgba(255, 224, 140, 0.38)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(24, 22, tw + 34, 40, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffe599';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(label, 41, 43);
      ctx.restore();
    }

    /* ---------- Particle Drawing ---------- */

    drawTears() {
      const ctx = this.ctx;
      for (const p of this.tears) {
        ctx.save();
        ctx.globalAlpha = clamp(p.life, 0, 1);
        ctx.fillStyle = '#8ee6ff';
        ctx.strokeStyle = '#2c82c9';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    drawHearts() {
      const ctx = this.ctx;
      for (const h of this.hearts) {
        ctx.save();
        ctx.globalAlpha = clamp(h.life, 0, 1);
        ctx.translate(h.x + Math.sin(h.phase) * 8, h.y);
        ctx.fillStyle = '#ff6b9d';
        ctx.font = `${Math.round(h.size * 1.6)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('♥', 0, 0);
        ctx.restore();
      }
    }

    drawSparkles() {
      const ctx = this.ctx;
      for (const s of this.sparkles) {
        ctx.save();
        ctx.globalAlpha = clamp(s.life, 0, 1);
        ctx.fillStyle = s.color;
        ctx.translate(s.x, s.y);
        ctx.beginPath();
        ctx.moveTo(0, -s.size);
        ctx.lineTo(s.size * 0.35, -s.size * 0.35);
        ctx.lineTo(s.size, 0);
        ctx.lineTo(s.size * 0.35, s.size * 0.35);
        ctx.lineTo(0, s.size);
        ctx.lineTo(-s.size * 0.35, s.size * 0.35);
        ctx.lineTo(-s.size, 0);
        ctx.lineTo(-s.size * 0.35, -s.size * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    drawConfetti() {
      const ctx = this.ctx;
      for (const c of this.confetti) {
        ctx.save();
        ctx.globalAlpha = clamp(c.life, 0, 1);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.rot)));
        ctx.restore();
      }
    }

    drawFireworks() {
      const ctx = this.ctx;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const f of this.fireworks) {
        ctx.globalAlpha = clamp(f.life, 0, 1);
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  window.ChronoCartoon = {
    CHAPTERS,
    DURATION,
    create(canvas) {
      return new CartoonShow(canvas);
    },
  };
})();
