/* ==========================================================================
   CHRONO — Time Engine, Split-Flap Controller, World Wave, Capsule & i18n (Lao + EN)
   ========================================================================== */

(function () {
  const THEMES = ['celestial', 'aurora', 'solar', 'frost'];
  const THEME_META_COLORS = {
    celestial: '#05070e',
    aurora: '#030912',
    solar: '#0c0407',
    frost: '#eef2f9',
  };

  const WISH_STORAGE_KEY = 'chrono_year_wishes_v2';
  const THEME_STORAGE_KEY = 'chrono_year_theme_v1';
  const LANG_STORAGE_KEY = 'chrono_year_lang_v1';

  const WORLD_CITIES = [
    { id: 'Pacific/Auckland', name: { lo: 'ອັອກແລນ', en: 'Auckland' }, region: 'NZ' },
    { id: 'Australia/Sydney', name: { lo: 'ຊິດນີ', en: 'Sydney' }, region: 'AU' },
    { id: 'Asia/Tokyo', name: { lo: 'ໂຕກຽວ', en: 'Tokyo' }, region: 'JP' },
    { id: 'Asia/Vientiane', name: { lo: 'ວຽງຈັນ', en: 'Vientiane' }, region: 'LA' },
    { id: 'Asia/Bangkok', name: { lo: 'ບາງກອກ', en: 'Bangkok' }, region: 'TH' },
    { id: 'Europe/London', name: { lo: 'ລອນດອນ', en: 'London' }, region: 'UK' },
    { id: 'America/New_York', name: { lo: 'ນິວຢອກ', en: 'New York' }, region: 'US' },
    { id: 'America/Los_Angeles', name: { lo: 'ຊານຟຣານຊິສໂກ', en: 'San Francisco' }, region: 'US' },
  ];

  const I18N = {
    lo: {
      pageTitle: 'CHRONO — ນັບຖອຍຫຼັງສູ່ປີໃໝ່',
      langSwitchLabel: 'EN',
      langSwitchTitle: 'ປ່ຽນເປັນພາສາອັງກິດ (L)',
      localPrefix: 'ທ້ອງຖິ່ນ',
      localTime: 'ເວລາທ້ອງຖິ່ນ',
      previewStatus: 'ໂໝດທົດລອງ (10 ວິນາທີສຸດທ້າຍ)',
      simStart: 'ທົດລອງ 10ວິ',
      simExit: 'ອອກທົດລອງ',
      eyebrowPrefix: 'ນັບຖອຍຫຼັງສູ່ຊ່ວງສຸດທ້າຍຂອງປີ',
      heroPrefix: 'ສູ່ປີໃໝ່',
      celebrationBadge: 'ເຖິງທ່ຽງຄືນແລ້ວ ✦',
      celebrationGreet: 'ສະບາຍດີປີໃໝ່',
      celebrationSub: 'ການເດີນທາງຮອບໃໝ່ເລີ່ມຕົ້ນແລ້ວ. ກົດບ່ອນໃດກໍໄດ້ເທິງທ້ອງຟ້າເພື່ອຈູດບັ້ງໄຟດອກ.',
      salvoBtn: 'ຈູດບັ້ງໄຟດອກຊຸດໃຫຍ່',
      returnLiveBtn: 'ກັບຄືນສູ່ການນັບຖອຍຫຼັງ',
      units: { days: 'ມື້', hours: 'ຊົ່ວໂມງ', minutes: 'ນາທີ', seconds: 'ວິນາທີ' },
      metaDays: (n) => `ຈາກ ${n} ມື້`,
      metaHours: 'ຮອບ 24 ຊົ່ວໂມງ',
      metaMinutes: 'ຮອບ 60 ນາທີ',
      msUnit: ' ວິ',
      tkTarget: 'ເປົ້າໝາຍປີໃໝ່',
      tkComplete: 'ຜ່ານໄປແລ້ວ',
      tkSky: 'ທ້ອງຟ້າບັ້ງໄຟ',
      sparkBtn: 'ຈູດບັ້ງໄຟ',
      targetDateFmt: (year, offset) => `1 ມັງກອນ ${year} · 00:00:00 ${offset}`,
      kickerProgress: 'ສະຖິຕິປະຈຳປີ',
      titleProgressPrefix: 'ການເດີນທາງປີ ',
      titleProgressSuffix: '',
      dayOfYear: (d, total) => `ມື້ທີ ${d} / ${total}`,
      gaugeSub: 'ຜ່ານໄປແລ້ວ',
      remHours: 'ຊົ່ວໂມງທີ່ເຫຼືອ',
      remMins: 'ນາທີທີ່ເຫຼືອ',
      remSecs: 'ວິນາທີທີ່ເຫຼືອ',
      heartbeats: 'ຈັງຫວະຫົວໃຈ (~72/ນາທີ)',
      monthsArcLabel: 'ຄວາມຄືບໜ້າ 12 ເດືອນ',
      quarters: [
        'ໄຕມາດ 1 · ຈຸດເລີ່ມຕົ້ນໃໝ່',
        'ໄຕມາດ 2 · ສ້າງພະລັງ',
        'ໄຕມາດ 3 · ກ້າວໄປຂ້າງໜ້າ',
        'ໄຕມາດ 4 · ໂຄ້ງສຸດທ້າຍ',
      ],
      months: ['ມ.ກ.', 'ກ.ພ.', 'ມີ.ນ.', 'ມ.ສ.', 'ພ.ພ.', 'ມິ.ຖ.', 'ກ.ລ.', 'ສ.ຫ.', 'ກ.ຍ.', 'ຕ.ລ.', 'ພ.ຈ.', 'ທ.ວ.'],
      kickerWorld: 'ເຂດເວລາທົ່ວໂລກ',
      titleWorld: 'ຄື້ນທ່ຽງຄືນທົ່ວໂລກ',
      resetLocalBtn: 'ເວລາທ້ອງຖິ່ນ',
      descWorld: 'ເລືອກເມືອງໃດກໍໄດ້ເພື່ອປັບໂມງນັບຖອຍຫຼັງໃຫ້ກົງກັບທ່ຽງຄືນປີໃໝ່ຂອງເມືອງນັ້ນ.',
      cityLive: (y) => `ປີ ${y} ແລ້ວ ✦`,
      cityCountdown: (d, h, m) => (d > 0 ? `-${d}ມ ${h}ຊມ ${m}ນ` : `-${h}ຊມ ${m}ນ`),
      kickerCapsule: 'ແຄັບຊູນແຫ່ງການເວລາ',
      titleCapsulePrefix: 'ໂຄມໄຟຄຳອວຍພອນ ',
      wishCount: (n) => `${n} ດວງ`,
      descCapsule: 'ຂຽນຄຳອະທິຖານ ຫຼື ເປົ້າໝາຍສຳລັບປີໃໝ່ ແລ້ວປ່ອຍໂຄມໄຟລອຍຂຶ້ນສູ່ທ້ອງຟ້າ.',
      wishPlaceholder: 'ຂຽນຄຳອະທິຖານສຳລັບປີໃໝ່...',
      wishSubmit: 'ປ່ອຍໂຄມ',
      wishEmpty: (y) => `ຍັງບໍ່ມີໂຄມໄຟ. ຂຽນຄຳອະທິຖານທຳອິດຂອງທ່ານສຳລັບປີ ${y}.`,
      wishRemoveAria: 'ລຶບຄຳອະທິຖານ',
      seedWishes: [
        { id: 'seed-1', text: 'ສ້າງຜົນງານທີ່ຍິ່ງໃຫຍ່ ແລະ ແບ່ງປັນສິ່ງດີໆໃຫ້ໂລກ' },
        { id: 'seed-2', text: 'ມີສຸຂະພາບແຂງແຮງ, ມີຄວາມສຸກ ແລະ ກ້າວໜ້າໃນທຸກໆມື້' },
      ],
      shortcuts: {
        firework: 'ບັ້ງໄຟດອກ',
        preview: 'ທົດລອງ 10ວິ',
        theme: 'ປ່ຽນສີ',
        sound: 'ສຽງ',
        zen: 'ໂໝດສະຫງົບ',
        lang: 'ພາສາ',
      },
      footerCredit: 'ກົດບ່ອນໃດກໍໄດ້ເທິງທ້ອງຟ້າເພື່ອຈູດບັ້ງໄຟດອກ',
      zenExit: 'ອອກຈາກໂໝດສະຫງົບ',
      themeTitles: {
        celestial: 'ທອງດາລາສາດ (T)',
        aurora: 'ແສງເໜືອ (T)',
        solar: 'ແປວສຸລິຍະ (T)',
        frost: 'ນ້ຳກ້ອນສະຫວ່າງ (T)',
      },
      soundTitle: 'ເປີດ/ປິດສຽງ (M)',
      zenTitle: 'ໂໝດສະຫງົບ (Z)',
      simTitle: 'ທົດລອງນັບຖອຍຫຼັງ 10 ວິນາທີສຸດທ້າຍ (P)',
      cartoonJump: '🎬 ກາຕູນ 2026→2027',
      cartoonKicker: 'ກາຕູນອະນິເມຊັນສັ້ນ · 2026 → 2027',
      cartoonTitle: 'ລາກ່ອນເລກ 6... ຍິນດີຕ້ອນຮັບເລກ 7! 🎬',
      cartoonPlay: '▶ ຫຼິ້ນ',
      cartoonPause: '⏸ ຢຸດ',
      cartoonReplay: '↻ ເບິ່ງໃໝ່',
      cartoonLoop: '🔁 ວົນຊ້ຳ',
      cartoonSoundOn: '🔊 ສຽງກາຕູນ: ເປີດ',
      cartoonSoundOff: '🔇 ເປີດສຽງກາຕູນ',
      cartoonExpand: '⛶ ຂະຫຍາຍເຕັມຈໍ',
      cartoonShrink: '✕ ປິດເຕັມຈໍ',
    },
    en: {
      pageTitle: 'CHRONO — Year Countdown',
      langSwitchLabel: 'ລາວ',
      langSwitchTitle: 'Switch to Lao (L)',
      localPrefix: 'Local',
      localTime: 'Local Time',
      previewStatus: 'PREVIEW MODE (T-10s)',
      simStart: 'T-10s Preview',
      simExit: 'Exit Preview',
      eyebrowPrefix: 'COUNTING DOWN THE FINAL CHAPTER OF',
      heroPrefix: 'Until',
      celebrationBadge: 'MIDNIGHT REACHED ✦',
      celebrationGreet: 'Happy New Year',
      celebrationSub: 'A brand-new orbit begins. Click anywhere in the sky to launch fireworks.',
      salvoBtn: 'Launch Grand Salvo',
      returnLiveBtn: 'Return to Live Countdown',
      units: { days: 'DAYS', hours: 'HOURS', minutes: 'MINUTES', seconds: 'SECONDS' },
      metaDays: (n) => `of ${n} days`,
      metaHours: '24h cycle',
      metaMinutes: '60m cycle',
      msUnit: 's',
      tkTarget: 'TARGET EPOCH',
      tkComplete: 'YEAR COMPLETE',
      tkSky: 'INTERACTIVE SKY',
      sparkBtn: 'Fire Spark',
      targetDateFmt: (year, offset) => `Jan 1, ${year} · 00:00:00 ${offset}`,
      kickerProgress: 'ORBITAL TELEMETRY',
      titleProgressPrefix: '',
      titleProgressSuffix: ' Journey',
      dayOfYear: (d, total) => `Day ${d} / ${total}`,
      gaugeSub: 'ELAPSED',
      remHours: 'Remaining Hours',
      remMins: 'Remaining Minutes',
      remSecs: 'Remaining Seconds',
      heartbeats: 'Heartbeats Left (~72 bpm)',
      monthsArcLabel: '12-Month Solar Arc',
      quarters: [
        'Q1 · Fresh Horizon',
        'Q2 · Building Momentum',
        'Q3 · High Orbit',
        'Q4 · Final Stretch',
      ],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      kickerWorld: 'PLANETARY HORIZON',
      titleWorld: 'Global Midnight Wave',
      resetLocalBtn: 'Local TZ',
      descWorld: 'Select any city to synchronize the main chronometer to its New Year midnight.',
      cityLive: (y) => `${y} LIVE ✦`,
      cityCountdown: (d, h, m) => (d > 0 ? `-${d}d ${h}h ${m}m` : `-${h}h ${m}m`),
      kickerCapsule: 'TIME CAPSULE',
      titleCapsulePrefix: 'Lanterns for ',
      wishCount: (n) => `${n} Sealed`,
      descCapsule: 'Write an intention or milestone for the new year and release a glowing lantern into the sky.',
      wishPlaceholder: 'Release a wish for the new year...',
      wishSubmit: 'Release',
      wishEmpty: (y) => `No lanterns released yet. Seal your first intention for ${y}.`,
      wishRemoveAria: 'Remove wish',
      seedWishes: [
        { id: 'seed-1', text: 'Build something extraordinary and share it with the world' },
        { id: 'seed-2', text: 'Stay healthy, curious, and present in every moment' },
      ],
      shortcuts: {
        firework: 'Firework',
        preview: 'T-10s Preview',
        theme: 'Theme',
        sound: 'Sound',
        zen: 'Zen Mode',
        lang: 'Language',
      },
      footerCredit: 'Click anywhere on the sky to ignite fireworks',
      zenExit: 'Exit Zen Mode',
      themeTitles: {
        celestial: 'Celestial Gold (T)',
        aurora: 'Aurora Borealis (T)',
        solar: 'Solar Flare (T)',
        frost: 'Cyber Frost Light (T)',
      },
      soundTitle: 'Toggle soundscape (M)',
      zenTitle: 'Zen ambient mode (Z)',
      simTitle: 'Preview final 10 seconds & midnight finale (P)',
      cartoonJump: '🎬 Cartoon 2026→2027',
      cartoonKicker: 'ANIMATED SHORT · 2026 → 2027',
      cartoonTitle: 'Goodbye 6... Welcome 7! 🎬',
      cartoonPlay: '▶ Play',
      cartoonPause: '⏸ Pause',
      cartoonReplay: '↻ Replay',
      cartoonLoop: '🔁 Loop',
      cartoonSoundOn: '🔊 Cartoon Audio: On',
      cartoonSoundOff: '🔇 Enable Sound FX',
      cartoonExpand: '⛶ Theater Mode',
      cartoonShrink: '✕ Exit Theater',
    },
  };

  const LOCAL_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Vientiane';

  /* ---------- Exact IANA Timezone Math ---------- */

  function getZonedParts(date, timeZone) {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    });
    const parts = fmt.formatToParts(date);
    const map = {};
    for (const p of parts) {
      if (p.type !== 'literal') map[p.type] = Number(p.value);
    }
    return map;
  }

  function zonedWallTimeToUtcMs(timeZone, year, monthIndex, day, hour = 0, minute = 0, second = 0) {
    const desiredAsUtc = Date.UTC(year, monthIndex, day, hour, minute, second);
    let guess = desiredAsUtc;
    for (let i = 0; i < 3; i++) {
      const z = getZonedParts(new Date(guess), timeZone);
      const zonedAsUtc = Date.UTC(z.year, z.month - 1, z.day, z.hour, z.minute, z.second);
      const diff = desiredAsUtc - zonedAsUtc;
      guess += diff;
      if (diff === 0) break;
    }
    return guess;
  }

  function isLeapYear(y) {
    return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  }

  function getShortTzOffset(date, timeZone) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'shortOffset',
      }).formatToParts(date);
      const tzPart = parts.find((p) => p.type === 'timeZoneName');
      return tzPart ? tzPart.value : '';
    } catch {
      return '';
    }
  }

  function formatCityLabel(tz, lang) {
    const found = WORLD_CITIES.find((c) => c.id === tz);
    if (found) return found.name[lang] || found.name.en;
    const seg = tz.split('/').pop().replace(/_/g, ' ');
    return seg || I18N[lang].localTime;
  }

  /* ---------- 3D Split-Flap Digit Controller ---------- */

  class FlapUnit {
    constructor(containerEl, minDigits = 2) {
      this.container = containerEl;
      this.minDigits = minDigits;
      this.currentStr = '';
      this.slots = [];
    }

    buildSlots(count) {
      this.container.innerHTML = '';
      this.container.classList.toggle('has-3-digits', count >= 3);
      this.slots = [];
      for (let i = 0; i < count; i++) {
        const digit = document.createElement('div');
        digit.className = 'flap-digit';
        digit.innerHTML = `
          <div class="flap-half flap-top"><span>0</span></div>
          <div class="flap-half flap-bottom"><span>0</span></div>
        `;
        this.container.appendChild(digit);
        this.slots.push({
          el: digit,
          topSpan: digit.querySelector('.flap-top span'),
          bottomSpan: digit.querySelector('.flap-bottom span'),
          val: null,
        });
      }
    }

    setValue(num) {
      const raw = String(Math.max(0, Math.floor(num)));
      const str = raw.padStart(this.minDigits, '0');

      if (str.length !== this.slots.length) {
        this.buildSlots(str.length);
      }

      for (let i = 0; i < str.length; i++) {
        const nextChar = str[i];
        const slot = this.slots[i];

        if (slot.val === null) {
          slot.val = nextChar;
          slot.topSpan.textContent = nextChar;
          slot.bottomSpan.textContent = nextChar;
          continue;
        }

        if (slot.val !== nextChar) {
          this.animateFlip(slot, slot.val, nextChar);
          slot.val = nextChar;
        }
      }
      this.currentStr = str;
    }

    animateFlip(slot, prevChar, nextChar) {
      slot.el.querySelectorAll('.flap-flip-top, .flap-flip-bottom').forEach((n) => n.remove());

      slot.topSpan.textContent = nextChar;
      slot.bottomSpan.textContent = prevChar;

      const flipTop = document.createElement('div');
      flipTop.className = 'flap-half flap-top flap-flip-top';
      flipTop.innerHTML = `<span>${prevChar}</span>`;

      const flipBottom = document.createElement('div');
      flipBottom.className = 'flap-half flap-bottom flap-flip-bottom';
      flipBottom.innerHTML = `<span>${nextChar}</span>`;

      slot.el.appendChild(flipTop);
      slot.el.appendChild(flipBottom);

      setTimeout(() => {
        slot.bottomSpan.textContent = nextChar;
        flipTop.remove();
        flipBottom.remove();
      }, 540);
    }
  }

  /* ---------- App State & DOM References ---------- */

  const nowInit = new Date();
  const initialLocalYear = getZonedParts(nowInit, LOCAL_TZ).year;
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY);

  const state = {
    lang: savedLang === 'en' ? 'en' : 'lo', // Default to Lao!
    selectedTz: LOCAL_TZ,
    anchorYear: initialLocalYear,
    targetYear: initialLocalYear + 1,
    simulating: false,
    simEndMs: 0,
    celebrating: false,
    lastSecRendered: -1,
    lastWorldRenderMs: 0,
    theme: localStorage.getItem(THEME_STORAGE_KEY) || 'celestial',
    wishes: [],
  };

  function t() {
    return I18N[state.lang] || I18N.lo;
  }

  const els = {
    brandHorizon: document.getElementById('brand-horizon'),
    activeTzLabel: document.getElementById('active-tz-label'),
    liveClockReadout: document.getElementById('live-clock-readout'),
    btnLang: document.getElementById('btn-lang'),
    btnLangLabel: document.getElementById('btn-lang-label'),
    eyebrowPrefix: document.getElementById('eyebrow-prefix'),
    currentYearSpan: document.getElementById('current-year-span'),
    heroTitlePrefix: document.getElementById('hero-title-prefix'),
    targetYearDisplay: document.getElementById('target-year-display'),
    heroOrbitArc: document.getElementById('hero-orbit-arc'),
    celebrationBanner: document.getElementById('celebration-banner'),
    celebrationBadge: document.getElementById('celebration-badge'),
    celebrationGreet: document.getElementById('celebration-greet'),
    celebrationYear: document.getElementById('celebration-year'),
    celebrationSub: document.getElementById('celebration-sub'),
    btnSalvoLabel: document.getElementById('btn-salvo-label'),
    btnExitSimLabel: document.getElementById('btn-exit-sim-label'),
    labelDays: document.getElementById('label-days'),
    labelHours: document.getElementById('label-hours'),
    labelMinutes: document.getElementById('label-minutes'),
    labelSeconds: document.getElementById('label-seconds'),
    metaDays: document.getElementById('meta-days'),
    metaHours: document.getElementById('meta-hours'),
    metaMinutes: document.getElementById('meta-minutes'),
    msReadout: document.getElementById('ms-readout'),
    msUnit: document.getElementById('ms-unit'),
    secondsCard: document.querySelector('.unit-card.is-seconds'),
    meterDays: document.getElementById('meter-days'),
    meterHours: document.getElementById('meter-hours'),
    meterMinutes: document.getElementById('meter-minutes'),
    meterSeconds: document.getElementById('meter-seconds'),
    tkTarget: document.getElementById('tk-target'),
    tkComplete: document.getElementById('tk-complete'),
    tkSky: document.getElementById('tk-sky'),
    btnSparkLabel: document.getElementById('btn-spark-label'),
    targetDateReadout: document.getElementById('target-date-readout'),
    heroPctReadout: document.getElementById('hero-pct-readout'),
    kickerProgress: document.getElementById('kicker-progress'),
    titleProgressPrefix: document.getElementById('title-progress-prefix'),
    progressYearTitle: document.getElementById('progress-year-title'),
    titleProgressSuffix: document.getElementById('title-progress-suffix'),
    dayOfYearChip: document.getElementById('day-of-year-chip'),
    yearGaugeArc: document.getElementById('year-gauge-arc'),
    gaugePctMajor: document.getElementById('gauge-pct-major'),
    gaugePctMinor: document.getElementById('gauge-pct-minor'),
    lblRemHours: document.getElementById('lbl-rem-hours'),
    lblRemMins: document.getElementById('lbl-rem-mins'),
    lblRemSecs: document.getElementById('lbl-rem-secs'),
    lblHeartbeats: document.getElementById('lbl-heartbeats'),
    statRemHours: document.getElementById('stat-rem-hours'),
    statRemMins: document.getElementById('stat-rem-mins'),
    statRemSecs: document.getElementById('stat-rem-secs'),
    statHeartbeats: document.getElementById('stat-heartbeats'),
    monthsArcLabel: document.getElementById('months-arc-label'),
    quarterLabel: document.getElementById('quarter-label'),
    monthsMosaic: document.getElementById('months-mosaic'),
    kickerWorld: document.getElementById('kicker-world'),
    titleWorld: document.getElementById('title-world'),
    descWorld: document.getElementById('desc-world'),
    worldCityList: document.getElementById('world-city-list'),
    kickerCapsule: document.getElementById('kicker-capsule'),
    titleCapsulePrefix: document.getElementById('title-capsule-prefix'),
    capsuleYearTitle: document.getElementById('capsule-year-title'),
    descCapsule: document.getElementById('desc-capsule'),
    wishCountChip: document.getElementById('wish-count-chip'),
    wishForm: document.getElementById('wish-form'),
    wishInput: document.getElementById('wish-input'),
    btnWishSubmitLabel: document.getElementById('btn-wish-submit-label'),
    wishList: document.getElementById('wish-list'),
    scFirework: document.getElementById('sc-firework'),
    scPreview: document.getElementById('sc-preview'),
    scTheme: document.getElementById('sc-theme'),
    scSound: document.getElementById('sc-sound'),
    scZen: document.getElementById('sc-zen'),
    scLang: document.getElementById('sc-lang'),
    footerCredit: document.getElementById('footer-credit'),
    btnZenExitLabel: document.getElementById('btn-zen-exit-label'),
    btnSound: document.getElementById('btn-sound'),
    btnZen: document.getElementById('btn-zen'),
    btnZenExit: document.getElementById('btn-zen-exit'),
    btnSimulate: document.getElementById('btn-simulate'),
    btnSimulateLabel: document.getElementById('btn-simulate-label'),
    btnSparkNow: document.getElementById('btn-spark-now'),
    btnLaunchSalvo: document.getElementById('btn-launch-salvo'),
    btnExitSim: document.getElementById('btn-exit-sim'),
    btnResetLocal: document.getElementById('btn-reset-local'),
    btnJumpCartoon: document.getElementById('btn-jump-cartoon'),
    btnJumpCartoonLabel: document.getElementById('btn-jump-cartoon-label'),
    cartoonTheater: document.getElementById('cartoon-theater'),
    cartoonKicker: document.getElementById('cartoon-kicker'),
    cartoonTitle: document.getElementById('cartoon-title'),
    cartoonViewport: document.getElementById('cartoon-viewport'),
    cartoonCanvas: document.getElementById('cartoon-canvas'),
    cartoonSubtitle: document.getElementById('cartoon-subtitle'),
    cartoonScrubber: document.getElementById('cartoon-scrubber'),
    cartoonTime: document.getElementById('cartoon-time'),
    cartoonChapters: document.getElementById('cartoon-chapters'),
    btnCartoonPlay: document.getElementById('btn-cartoon-play'),
    btnCartoonPlayLabel: document.getElementById('btn-cartoon-play-label'),
    btnCartoonReplay: document.getElementById('btn-cartoon-replay'),
    btnCartoonReplayLabel: document.getElementById('btn-cartoon-replay-label'),
    btnCartoonLoop: document.getElementById('btn-cartoon-loop'),
    btnCartoonLoopLabel: document.getElementById('btn-cartoon-loop-label'),
    btnCartoonSound: document.getElementById('btn-cartoon-sound'),
    btnCartoonSoundLabel: document.getElementById('btn-cartoon-sound-label'),
    btnCartoonExpand: document.getElementById('btn-cartoon-expand'),
    btnCartoonExpandLabel: document.getElementById('btn-cartoon-expand-label'),
  };

  const flaps = {
    days: new FlapUnit(document.getElementById('digits-days'), 2),
    hours: new FlapUnit(document.getElementById('digits-hours'), 2),
    minutes: new FlapUnit(document.getElementById('digits-minutes'), 2),
    seconds: new FlapUnit(document.getElementById('digits-seconds'), 2),
  };

  const ORBIT_CIRC = 2 * Math.PI * 365;
  const GAUGE_CIRC = 2 * Math.PI * 56;
  els.heroOrbitArc.style.strokeDasharray = `${ORBIT_CIRC}`;
  els.yearGaugeArc.style.strokeDasharray = `${GAUGE_CIRC}`;

  /* ---------- Language / Localization Application ---------- */

  function applyLanguage(langKey) {
    state.lang = langKey === 'en' ? 'en' : 'lo';
    localStorage.setItem(LANG_STORAGE_KEY, state.lang);
    document.documentElement.setAttribute('lang', state.lang);

    const dict = t();
    document.title = dict.pageTitle;

    els.btnLangLabel.textContent = dict.langSwitchLabel;
    els.btnLang.title = dict.langSwitchTitle;
    els.btnLang.setAttribute('aria-label', dict.langSwitchTitle);
    els.btnSound.title = dict.soundTitle;
    els.btnSound.setAttribute('aria-label', dict.soundTitle);
    els.btnZen.title = dict.zenTitle;
    els.btnZen.setAttribute('aria-label', dict.zenTitle);
    els.btnZenExit.setAttribute('aria-label', dict.zenExit);
    els.btnResetLocal.title = dict.resetLocalBtn;
    els.btnSimulate.title = dict.simTitle;
    els.btnSimulateLabel.textContent = state.simulating ? dict.simExit : dict.simStart;
    const wishSubmitBtn = els.wishForm && els.wishForm.querySelector('.wish-submit');
    if (wishSubmitBtn) wishSubmitBtn.setAttribute('aria-label', dict.wishSubmit);

    document.querySelectorAll('.theme-dot').forEach((btn) => {
      const k = btn.dataset.themePick;
      if (dict.themeTitles[k]) {
        btn.title = dict.themeTitles[k];
        btn.setAttribute('aria-label', dict.themeTitles[k]);
      }
    });

    els.eyebrowPrefix.textContent = dict.eyebrowPrefix;
    els.heroTitlePrefix.textContent = dict.heroPrefix;
    els.celebrationBadge.textContent = dict.celebrationBadge;
    els.celebrationGreet.textContent = dict.celebrationGreet;
    els.celebrationSub.textContent = dict.celebrationSub;
    els.btnSalvoLabel.textContent = dict.salvoBtn;
    els.btnExitSimLabel.textContent = dict.returnLiveBtn;

    els.labelDays.textContent = dict.units.days;
    els.labelHours.textContent = dict.units.hours;
    els.labelMinutes.textContent = dict.units.minutes;
    els.labelSeconds.textContent = dict.units.seconds;
    els.metaHours.textContent = dict.metaHours;
    els.metaMinutes.textContent = dict.metaMinutes;
    els.msUnit.textContent = dict.msUnit;

    els.tkTarget.textContent = dict.tkTarget;
    els.tkComplete.textContent = dict.tkComplete;
    els.tkSky.textContent = dict.tkSky;
    els.btnSparkLabel.textContent = dict.sparkBtn;

    els.kickerProgress.textContent = dict.kickerProgress;
    els.titleProgressPrefix.textContent = dict.titleProgressPrefix;
    els.titleProgressSuffix.textContent = dict.titleProgressSuffix;
    els.gaugePctMinor.textContent = dict.gaugeSub;
    els.lblRemHours.textContent = dict.remHours;
    els.lblRemMins.textContent = dict.remMins;
    els.lblRemSecs.textContent = dict.remSecs;
    els.lblHeartbeats.textContent = dict.heartbeats;
    els.monthsArcLabel.textContent = dict.monthsArcLabel;

    els.kickerWorld.textContent = dict.kickerWorld;
    els.titleWorld.textContent = dict.titleWorld;
    els.btnResetLocal.textContent = dict.resetLocalBtn;
    els.descWorld.textContent = dict.descWorld;

    els.kickerCapsule.textContent = dict.kickerCapsule;
    els.titleCapsulePrefix.textContent = dict.titleCapsulePrefix;
    els.descCapsule.textContent = dict.descCapsule;
    els.wishInput.placeholder = dict.wishPlaceholder;
    els.wishInput.setAttribute('aria-label', dict.wishPlaceholder);
    els.btnWishSubmitLabel.textContent = dict.wishSubmit;

    els.scFirework.textContent = dict.shortcuts.firework;
    els.scPreview.textContent = dict.shortcuts.preview;
    els.scTheme.textContent = dict.shortcuts.theme;
    els.scSound.textContent = dict.shortcuts.sound;
    els.scZen.textContent = dict.shortcuts.zen;
    els.scLang.textContent = dict.shortcuts.lang;
    els.footerCredit.textContent = dict.footerCredit;
    els.btnZenExitLabel.textContent = dict.zenExit;

    if (els.btnJumpCartoonLabel) els.btnJumpCartoonLabel.textContent = dict.cartoonJump;
    if (els.cartoonKicker) els.cartoonKicker.textContent = dict.cartoonKicker;
    if (els.cartoonTitle) els.cartoonTitle.textContent = dict.cartoonTitle;
    if (els.btnCartoonReplayLabel) els.btnCartoonReplayLabel.textContent = dict.cartoonReplay;
    if (els.btnCartoonLoopLabel) els.btnCartoonLoopLabel.textContent = dict.cartoonLoop;
    syncSoundButtons();
    syncCartoonExpandButton();
    if (cartoonShow) {
      cartoonShow.setLang(state.lang);
      buildCartoonChapters();
    }

    // Refresh localized month labels, world city names, wishes & clock strings
    buildMonthsMosaic();
    updateWorldCityNames();
    updateWorldList(Date.now());
    renderWishes();
    state.lastSecRendered = -1;
  }

  /* ---------- Theme Management ---------- */

  function applyTheme(themeKey) {
    if (!THEMES.includes(themeKey)) themeKey = 'celestial';
    state.theme = themeKey;
    document.documentElement.setAttribute('data-theme', themeKey);
    localStorage.setItem(THEME_STORAGE_KEY, themeKey);

    const metaTheme = document.getElementById('theme-color-meta');
    if (metaTheme && THEME_META_COLORS[themeKey]) {
      metaTheme.setAttribute('content', THEME_META_COLORS[themeKey]);
    }

    document.querySelectorAll('.theme-dot').forEach((btn) => {
      const active = btn.dataset.themePick === themeKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (window.ChronoFX) {
      window.ChronoFX.setTheme(themeKey);
    }
  }

  /* ---------- 12-Month Mosaic ---------- */

  function buildMonthsMosaic() {
    const months = t().months;
    els.monthsMosaic.innerHTML = '';
    months.forEach((m, idx) => {
      const pill = document.createElement('div');
      pill.className = 'month-pill';
      pill.dataset.monthIndex = String(idx);
      pill.innerHTML = `<div class="month-fill"></div><span>${m}</span>`;
      els.monthsMosaic.appendChild(pill);
    });
  }

  function updateMonthsMosaic(year, monthIndex, dayOfMonth) {
    const pills = els.monthsMosaic.querySelectorAll('.month-pill');
    const daysInCurrentMonth = new Date(year, monthIndex + 1, 0).getDate();

    pills.forEach((pill, idx) => {
      const fill = pill.querySelector('.month-fill');
      pill.classList.remove('is-done', 'is-current');
      if (idx < monthIndex) {
        pill.classList.add('is-done');
        fill.style.width = '100%';
      } else if (idx === monthIndex) {
        pill.classList.add('is-current');
        const pct = Math.min(100, Math.round((dayOfMonth / daysInCurrentMonth) * 100));
        fill.style.width = `${pct}%`;
      } else {
        fill.style.width = '0%';
      }
    });

    const quarter = Math.floor(monthIndex / 3);
    const quarters = t().quarters;
    els.quarterLabel.textContent = quarters[quarter] || quarters[3];
  }

  /* ---------- Global Midnight Wave ---------- */

  const worldRowRefs = [];

  function initWorldList() {
    const hasLocal = WORLD_CITIES.some((c) => c.id === LOCAL_TZ);
    const list = hasLocal
      ? WORLD_CITIES
      : [{ id: LOCAL_TZ, name: { lo: formatCityLabel(LOCAL_TZ, 'lo'), en: formatCityLabel(LOCAL_TZ, 'en') }, region: 'LOCAL' }, ...WORLD_CITIES];

    const fragment = document.createDocumentFragment();
    worldRowRefs.length = 0;

    list.forEach((city) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'city-row';
      btn.setAttribute('role', 'option');
      btn.innerHTML = `
        <div class="city-main">
          <div class="city-name-row">
            <span class="city-name"></span>
            <span class="city-offset"></span>
          </div>
          <span class="city-local-time"></span>
        </div>
        <div class="city-status"></div>
      `;

      const nameEl = btn.querySelector('.city-name');
      const offsetEl = btn.querySelector('.city-offset');
      const timeEl = btn.querySelector('.city-local-time');
      const statusEl = btn.querySelector('.city-status');
      nameEl.textContent = city.name[state.lang] || city.name.en;

      btn.addEventListener('click', () => {
        if (state.simulating) stopSimulation();
        state.selectedTz = city.id;
        state.celebrating = false;
        els.celebrationBanner.hidden = true;
        state.lastSecRendered = -1;
        updateWorldList(Date.now());
      });

      worldRowRefs.push({ city, btn, nameEl, offsetEl, timeEl, statusEl });
      fragment.appendChild(btn);
    });

    els.worldCityList.innerHTML = '';
    els.worldCityList.appendChild(fragment);
  }

  function updateWorldCityNames() {
    for (const row of worldRowRefs) {
      row.nameEl.textContent = row.city.name[state.lang] || row.city.name.en;
    }
  }

  function updateWorldList(nowMs) {
    const nowDate = new Date(nowMs);
    const dict = t();
    for (const row of worldRowRefs) {
      const { city, btn, offsetEl, timeEl, statusEl } = row;
      const parts = getZonedParts(nowDate, city.id);
      const targetUtc = zonedWallTimeToUtcMs(city.id, state.targetYear, 0, 1, 0, 0, 0);
      const diffMs = targetUtc - nowMs;
      const offsetLabel = getShortTzOffset(nowDate, city.id);

      const timeStr = `${String(parts.hour).padStart(2, '0')}:${String(parts.minute).padStart(2, '0')}:${String(parts.second).padStart(2, '0')}`;
      const dateStr = state.lang === 'lo'
        ? `${parts.day} ${dict.months[parts.month - 1]}`
        : `${dict.months[parts.month - 1]} ${parts.day}`;

      let statusText = '';
      let isCelebrating = false;
      if (diffMs <= 0) {
        statusText = dict.cityLive(state.targetYear);
        isCelebrating = true;
      } else {
        const totalMins = Math.floor(diffMs / 60000);
        const d = Math.floor(totalMins / 1440);
        const h = Math.floor((totalMins % 1440) / 60);
        const m = totalMins % 60;
        statusText = dict.cityCountdown(d, h, m);
      }

      const selected = state.selectedTz === city.id;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-selected', String(selected));
      offsetEl.textContent = offsetLabel;
      timeEl.textContent = `${dateStr} · ${timeStr}`;
      statusEl.textContent = statusText;
      statusEl.classList.toggle('is-celebrating', isCelebrating);
    }
  }

  /* ---------- Time Capsule / Wish Lanterns ---------- */

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || 'null');
      if (Array.isArray(saved)) {
        state.wishes = saved;
        return;
      }
    } catch {
      // ignore storage errors
    }
    state.wishes = t().seedWishes.map((w) => ({ ...w }));
    saveWishes();
  }

  function saveWishes() {
    try {
      localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(state.wishes));
    } catch {
      // ignore storage errors
    }
  }

  function renderWishes() {
    const dict = t();
    els.wishCountChip.textContent = dict.wishCount(state.wishes.length);
    els.wishList.innerHTML = '';

    if (state.wishes.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'wish-empty';
      empty.textContent = dict.wishEmpty(state.targetYear);
      els.wishList.appendChild(empty);
      return;
    }

    state.wishes.forEach((wish) => {
      const li = document.createElement('li');
      li.className = 'wish-item';

      const dot = document.createElement('span');
      dot.className = 'wish-lantern-icon';
      dot.setAttribute('aria-hidden', 'true');

      const span = document.createElement('span');
      span.className = 'wish-text';
      const localizedSeed = dict.seedWishes.find((s) => s.id === wish.id);
      span.textContent = localizedSeed ? localizedSeed.text : wish.text;

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'wish-del';
      del.setAttribute('aria-label', dict.wishRemoveAria);
      del.innerHTML = '&times;';
      del.addEventListener('click', () => {
        state.wishes = state.wishes.filter((w) => w.id !== wish.id);
        saveWishes();
        renderWishes();
      });

      li.append(dot, span, del);
      els.wishList.appendChild(li);
    });
  }

  /* ---------- Simulation & Finale Mode ---------- */

  function startSimulation() {
    state.simulating = true;
    state.celebrating = false;
    state.simEndMs = Date.now() + 10400;
    els.celebrationBanner.hidden = true;
    els.btnSimulateLabel.textContent = t().simExit;
    state.lastSecRendered = -1;
    if (window.ChronoFX) {
      window.ChronoFX.pulseShockwave();
    }
  }

  function stopSimulation() {
    state.simulating = false;
    state.celebrating = false;
    document.body.classList.remove('is-final-ten');
    els.celebrationBanner.hidden = true;
    els.btnSimulateLabel.textContent = t().simStart;
    state.lastSecRendered = -1;
  }

  function triggerMidnightCelebration() {
    if (state.celebrating) return;
    state.celebrating = true;
    document.body.classList.remove('is-final-ten');

    els.celebrationYear.textContent = String(state.targetYear);
    els.celebrationBanner.hidden = false;
    els.btnExitSim.hidden = !state.simulating;

    if (window.ChronoAudio) {
      window.ChronoAudio.playMidnightFanfare();
    }
    if (window.ChronoFX) {
      window.ChronoFX.launchSalvo(10);
      state.wishes.slice(0, 6).forEach((w, idx) => {
        setTimeout(() => window.ChronoFX.releaseLantern(w.text), idx * 450);
      });
    }
  }

  /* ---------- Main Real-Time Tick Loop ---------- */

  function updateClock() {
    const realNowMs = Date.now();
    const tz = state.selectedTz;
    const dict = t();
    const realParts = getZonedParts(new Date(realNowMs), tz);

    const yearStartUtc = zonedWallTimeToUtcMs(tz, state.anchorYear, 0, 1, 0, 0, 0);
    const yearEndUtc = zonedWallTimeToUtcMs(tz, state.targetYear, 0, 1, 0, 0, 0);
    const totalYearMs = Math.max(1, yearEndUtc - yearStartUtc);

    let remMs;
    if (state.simulating) {
      remMs = Math.max(0, state.simEndMs - realNowMs);
    } else {
      remMs = Math.max(0, yearEndUtc - realNowMs);
    }

    const cityName = formatCityLabel(tz, state.lang);
    const tzName = tz === LOCAL_TZ ? `${dict.localPrefix} · ${cityName}` : cityName;
    els.activeTzLabel.textContent = state.simulating ? dict.previewStatus : tzName;
    els.liveClockReadout.textContent =
      `${String(realParts.hour).padStart(2, '0')}:${String(realParts.minute).padStart(2, '0')}:${String(realParts.second).padStart(2, '0')}`;

    els.brandHorizon.textContent = `${state.anchorYear} → ${state.targetYear}`;
    els.currentYearSpan.textContent = String(state.anchorYear);
    els.targetYearDisplay.textContent = String(state.targetYear);
    els.progressYearTitle.textContent = String(state.anchorYear);
    els.capsuleYearTitle.textContent = String(state.targetYear);
    els.targetDateReadout.textContent = dict.targetDateFmt(state.targetYear, getShortTzOffset(new Date(yearEndUtc), tz));

    const totalSec = Math.floor(remMs / 1000);
    const ms = Math.floor(remMs % 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    els.msReadout.textContent = `.${String(ms).padStart(3, '0')}`;

    const totalDaysInYear = isLeapYear(state.anchorYear) ? 366 : 365;
    els.metaDays.textContent = dict.metaDays(totalDaysInYear);

    const secFrac = (seconds + ms / 1000) / 60;
    const minFrac = (minutes + secFrac) / 60;
    const hourFrac = (hours + minFrac) / 24;
    const dayFrac = Math.min(1, (days + hourFrac) / totalDaysInYear);

    els.meterSeconds.style.width = `${(secFrac * 100).toFixed(2)}%`;
    els.meterMinutes.style.width = `${(minFrac * 100).toFixed(2)}%`;
    els.meterHours.style.width = `${(hourFrac * 100).toFixed(2)}%`;
    els.meterDays.style.width = `${(dayFrac * 100).toFixed(2)}%`;

    const effectiveNowMs = state.simulating ? yearEndUtc - remMs : realNowMs;
    const elapsedMs = Math.max(0, Math.min(totalYearMs, effectiveNowMs - yearStartUtc));
    const pct = (elapsedMs / totalYearMs) * 100;

    els.heroPctReadout.textContent = `${pct.toFixed(4)}%`;
    els.gaugePctMajor.textContent = `${pct.toFixed(1)}%`;
    els.heroOrbitArc.style.strokeDashoffset = String(ORBIT_CIRC * (1 - pct / 100));
    els.yearGaugeArc.style.strokeDashoffset = String(GAUGE_CIRC * (1 - pct / 100));

    if (totalSec !== state.lastSecRendered) {
      state.lastSecRendered = totalSec;

      flaps.days.setValue(days);
      flaps.hours.setValue(hours);
      flaps.minutes.setValue(minutes);
      flaps.seconds.setValue(seconds);

      const remHours = remMs / 3600000;
      const remMins = Math.floor(remMs / 60000);
      const heartbeats = remMs <= 0 ? 0 : Math.floor((remMs / 60000) * 72);

      els.statRemHours.textContent = remHours.toLocaleString(undefined, { maximumFractionDigits: 1 });
      els.statRemMins.textContent = remMins.toLocaleString();
      els.statRemSecs.textContent = totalSec.toLocaleString();
      els.statHeartbeats.textContent = heartbeats.toLocaleString();

      const dayOfYear = Math.min(totalDaysInYear, Math.max(1, Math.floor(elapsedMs / 86400000) + 1));
      els.dayOfYearChip.textContent = dict.dayOfYear(dayOfYear, totalDaysInYear);

      const effParts = getZonedParts(new Date(effectiveNowMs), tz);
      updateMonthsMosaic(effParts.year, effParts.month - 1, effParts.day);

      const isFinalTen = remMs > 0 && totalSec <= 10 && totalSec >= 1;
      document.body.classList.toggle('is-final-ten', isFinalTen);

      if (isFinalTen) {
        if (els.secondsCard) {
          els.secondsCard.classList.remove('beat-pulse');
          void els.secondsCard.offsetWidth;
          els.secondsCard.classList.add('beat-pulse');
        }
        if (window.ChronoFX) {
          window.ChronoFX.pulseShockwave();
          if (totalSec <= 3) window.ChronoFX.launchRandom();
        }
        if (window.ChronoAudio) {
          window.ChronoAudio.playTick(true, totalSec);
        }
      } else if (remMs > 0) {
        if (window.ChronoAudio) {
          window.ChronoAudio.playTick(false, totalSec);
        }
      }
    }

    // Trigger celebration on the exact millisecond remMs reaches 0 (outside per-second guard!)
    if (remMs <= 0) {
      els.statHeartbeats.textContent = '0';
      els.statRemHours.textContent = '0';
      els.statRemMins.textContent = '0';
      els.statRemSecs.textContent = '0';
      triggerMidnightCelebration();
    }

    if (state.celebrating && Math.random() < 0.025) {
      window.ChronoFX && window.ChronoFX.launchRandom();
    }

    if (realNowMs - state.lastWorldRenderMs >= 1000) {
      state.lastWorldRenderMs = realNowMs;
      updateWorldList(realNowMs);
    }

    requestAnimationFrame(updateClock);
  }

  /* ---------- Cartoon Theater Controller ---------- */

  let cartoonShow = null;
  let isScrubbingCartoon = false;
  let lastCartoonChapter = -1;

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function syncSoundButtons() {
    const enabled = Boolean(window.ChronoAudio && window.ChronoAudio.enabled);
    els.btnSound.setAttribute('aria-pressed', String(enabled));
    if (els.btnCartoonSound && els.btnCartoonSoundLabel) {
      els.btnCartoonSound.setAttribute('aria-pressed', String(enabled));
      els.btnCartoonSoundLabel.textContent = enabled ? t().cartoonSoundOn : t().cartoonSoundOff;
    }
  }

  function syncCartoonExpandButton() {
    const expanded = document.body.classList.contains('is-cartoon-theater');
    if (els.btnCartoonExpand && els.btnCartoonExpandLabel) {
      els.btnCartoonExpand.setAttribute('aria-pressed', String(expanded));
      els.btnCartoonExpandLabel.textContent = expanded ? t().cartoonShrink : t().cartoonExpand;
    }
  }

  function buildCartoonChapters() {
    if (!els.cartoonChapters || !window.ChronoCartoon) return;
    els.cartoonChapters.innerHTML = '';
    window.ChronoCartoon.CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-pill';
      btn.setAttribute('role', 'tab');
      btn.dataset.chapterIdx = String(idx);
      btn.textContent = ch[state.lang] || ch.lo;
      btn.addEventListener('click', () => {
        if (!cartoonShow) return;
        cartoonShow.seek(ch.start + 0.05);
        cartoonShow.playing = true;
      });
      els.cartoonChapters.appendChild(btn);
    });
    lastCartoonChapter = -1;
  }

  function initCartoonShow() {
    if (!els.cartoonCanvas || !window.ChronoCartoon) return;
    cartoonShow = window.ChronoCartoon.create(els.cartoonCanvas);
    cartoonShow.setLang(state.lang);
    buildCartoonChapters();

    cartoonShow.onStateChange = (info) => {
      const dict = t();
      if (els.btnCartoonPlayLabel) {
        els.btnCartoonPlayLabel.textContent = info.playing ? dict.cartoonPause : dict.cartoonPlay;
      }
      if (els.btnCartoonLoop) {
        els.btnCartoonLoop.classList.toggle('is-active', info.looping);
        els.btnCartoonLoop.setAttribute('aria-pressed', String(info.looping));
      }
      if (els.cartoonSubtitle && els.cartoonSubtitle.textContent !== info.subtitle) {
        els.cartoonSubtitle.textContent = info.subtitle;
      }
      if (els.cartoonScrubber && !isScrubbingCartoon) {
        els.cartoonScrubber.value = info.time.toFixed(2);
      }
      if (els.cartoonTime) {
        els.cartoonTime.textContent = `${formatMMSS(info.time)} / ${formatMMSS(info.duration)}`;
      }
      if (info.chapter !== lastCartoonChapter && els.cartoonChapters) {
        lastCartoonChapter = info.chapter;
        els.cartoonChapters.querySelectorAll('.chapter-pill').forEach((btn, i) => {
          const active = i === info.chapter;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
      }
    };

    els.cartoonViewport.addEventListener('click', () => cartoonShow.togglePlay());
    els.btnCartoonPlay.addEventListener('click', () => cartoonShow.togglePlay());
    els.btnCartoonReplay.addEventListener('click', () => cartoonShow.replay());
    els.btnCartoonLoop.addEventListener('click', () => cartoonShow.toggleLoop());

    els.btnCartoonSound.addEventListener('click', () => {
      window.ChronoAudio && window.ChronoAudio.toggle();
      syncSoundButtons();
    });

    els.btnCartoonExpand.addEventListener('click', () => {
      document.body.classList.toggle('is-cartoon-theater');
      syncCartoonExpandButton();
      setTimeout(() => cartoonShow && cartoonShow.resize(), 60);
    });

    els.btnJumpCartoon.addEventListener('click', () => {
      els.cartoonTheater.scrollIntoView({ behavior: 'smooth', block: 'center' });
      cartoonShow.replay();
    });

    els.cartoonScrubber.addEventListener('pointerdown', () => {
      isScrubbingCartoon = true;
    });
    els.cartoonScrubber.addEventListener('input', (e) => {
      cartoonShow.seek(parseFloat(e.target.value) || 0);
    });
    window.addEventListener('pointerup', () => {
      isScrubbingCartoon = false;
    });
  }

  /* ---------- Interactive Controls & Events ---------- */

  function toggleZen() {
    const active = document.body.classList.toggle('is-zen');
    els.btnZen.setAttribute('aria-pressed', String(active));
  }

  function toggleLanguage() {
    applyLanguage(state.lang === 'lo' ? 'en' : 'lo');
  }

  function bindUI() {
    els.btnLang.addEventListener('click', toggleLanguage);

    document.querySelectorAll('.theme-dot').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.themePick));
    });

    els.btnSound.addEventListener('click', () => {
      window.ChronoAudio && window.ChronoAudio.toggle();
      syncSoundButtons();
    });

    els.btnZen.addEventListener('click', toggleZen);
    els.btnZenExit.addEventListener('click', toggleZen);

    els.btnSimulate.addEventListener('click', () => {
      if (state.simulating) stopSimulation();
      else startSimulation();
    });

    els.btnExitSim.addEventListener('click', stopSimulation);

    els.btnLaunchSalvo.addEventListener('click', () => {
      window.ChronoFX && window.ChronoFX.launchSalvo(8);
    });

    els.btnSparkNow.addEventListener('click', () => {
      window.ChronoFX && window.ChronoFX.launchRandom();
    });

    els.btnResetLocal.addEventListener('click', () => {
      if (state.simulating) stopSimulation();
      state.selectedTz = LOCAL_TZ;
      state.lastSecRendered = -1;
      updateWorldList(Date.now());
    });

    els.wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = els.wishInput.value.trim();
      if (!text) return;

      state.wishes.unshift({ id: `w-${Date.now()}`, text });
      saveWishes();
      renderWishes();
      els.wishInput.value = '';

      if (window.ChronoFX) {
        window.ChronoFX.releaseLantern(text);
        window.ChronoFX.launchRandom();
      }
      if (window.ChronoAudio) {
        window.ChronoAudio.playLanternRelease();
      }
    });

    // Tap/click anywhere on open sky to launch a firework (scroll-safe on touchscreens!)
    let skyPointer = null;
    document.addEventListener('pointerdown', (e) => {
      const interactive = e.target.closest('button, input, a, .bento-card, .cartoon-card, .topbar, .celebration-banner');
      if (interactive) {
        skyPointer = null;
        return;
      }
      skyPointer = { x: e.clientX, y: e.clientY, t: performance.now() };
    }, { passive: true });

    document.addEventListener('pointerup', (e) => {
      if (!skyPointer) return;
      const dist = Math.hypot(e.clientX - skyPointer.x, e.clientY - skyPointer.y);
      const elapsed = performance.now() - skyPointer.t;
      skyPointer = null;
      if (dist < 14 && elapsed < 400 && window.ChronoFX) {
        window.ChronoFX.launchAt(e.clientX, Math.min(e.clientY, window.innerHeight * 0.65));
      }
    }, { passive: true });

    document.addEventListener('pointercancel', () => {
      skyPointer = null;
    }, { passive: true });

    document.querySelectorAll('.unit-card, .bento-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width) * 100;
        const my = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${mx.toFixed(1)}%`);
        card.style.setProperty('--my', `${my.toFixed(1)}%`);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        window.ChronoFX && window.ChronoFX.launchRandom();
      } else if (e.key === 'z' || e.key === 'Z' || e.key === 'f' || e.key === 'F') {
        toggleZen();
      } else if (e.key === 'm' || e.key === 'M') {
        window.ChronoAudio && window.ChronoAudio.toggle();
        syncSoundButtons();
      } else if (e.key === 't' || e.key === 'T') {
        const nextIdx = (THEMES.indexOf(state.theme) + 1) % THEMES.length;
        applyTheme(THEMES[nextIdx]);
      } else if (e.key === 'p' || e.key === 'P') {
        if (state.simulating) stopSimulation();
        else startSimulation();
      } else if (e.key === 'l' || e.key === 'L') {
        toggleLanguage();
      } else if (e.key === 'Escape') {
        if (document.body.classList.contains('is-cartoon-theater')) {
          document.body.classList.remove('is-cartoon-theater');
          syncCartoonExpandButton();
          setTimeout(() => cartoonShow && cartoonShow.resize(), 60);
        } else if (document.body.classList.contains('is-zen')) {
          toggleZen();
        }
      }
    });
  }

  /* ---------- Boot ---------- */

  applyTheme(state.theme);
  loadWishes();
  initWorldList();
  initCartoonShow();
  applyLanguage(state.lang);
  bindUI();
  requestAnimationFrame(updateClock);

  setTimeout(() => {
    if (window.ChronoFX) {
      window.ChronoFX.launchRandom();
    }
  }, 900);
})();
