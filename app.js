/* ============================================================================
   JESICCA · 31 DECEMBER — Handcrafted with love by TJ
   High-DPI ("8K"-crisp) Canvas FX, Crystal Music Box, Gift Box Unboxing,
   Interactive Wish Candles & Lantern, 13-Photo Memories Gallery & Keepsake Card
   ============================================================================ */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA — ALL 13 MEMORIES (Grounded directly in the attached photos)
     ------------------------------------------------------------------------ */
  const MEMORIES = [
    {
      id: 1,
      src: 'assets/photos/memory-01.jpg',
      title: 'Close to You',
      category: 'us',
      label: 'Us Together',
      caption: 'The quiet closeness that feels exactly like home.',
      note: 'No lights, no filters — just us, right where I always want to be.'
    },
    {
      id: 2,
      src: 'assets/photos/memory-08.jpg',
      title: 'Miles & Moments',
      category: 'us',
      label: 'Us Together',
      caption: 'Every ordinary ride turns into my favorite memory beside you.',
      note: 'Two hearts, one road, and a million laughs ahead of us. — TJ'
    },
    {
      id: 3,
      src: 'assets/photos/memory-11.jpg',
      title: 'Rooftop & Ribbons',
      category: 'her',
      label: 'Her Glow',
      caption: 'Elegance at the table, poised like a magazine cover.',
      note: 'Even the white ribbon gift bag couldn’t compete with your presence.'
    },
    {
      id: 4,
      src: 'assets/photos/memory-10.jpg',
      title: 'Out on the Water',
      category: 'us',
      label: 'Us Together',
      caption: 'March 29, 2026 · Adventures feel brighter right beside you.',
      note: 'Life jackets on, wind in our hair, and zero doubt I was smiling.'
    },
    {
      id: 5,
      src: 'assets/photos/memory-13.jpg',
      title: 'Eyes to the Sky',
      category: 'moments',
      label: 'Candid Moments',
      caption: 'Dream big, birthday girl — the whole universe is listening.',
      note: 'My favorite kind of magic is watching you simply look up and hope.'
    },
    {
      id: 6,
      src: 'assets/photos/memory-02.jpg',
      title: 'Playfully Shy',
      category: 'her',
      label: 'Her Glow',
      caption: 'Trying to hide behind your jacket, yet your eyes still steal the room.',
      note: 'That playful spark of yours gets me every single time.'
    },
    {
      id: 7,
      src: 'assets/photos/memory-07.jpg',
      title: 'Timeless Monochrome',
      category: 'us',
      label: 'Us Together',
      caption: 'Some moments feel like a scene from an old favorite film.',
      note: 'Black and white, yet everything feels vivid whenever you’re near.'
    },
    {
      id: 8,
      src: 'assets/photos/memory-03.jpg',
      title: 'Soft Grace',
      category: 'her',
      label: 'Her Glow',
      caption: 'Gentle, unhurried, and effortlessly radiant.',
      note: 'Your quiet peace is one of the rarest things I have ever known.'
    },
    {
      id: 9,
      src: 'assets/photos/memory-06.jpg',
      title: 'Blue Hour Energy',
      category: 'us',
      label: 'Us Together',
      caption: 'Dusk skies, playful flexing, and our unbothered kind of evening.',
      note: 'Half serious, half goofy — honestly the best summary of us.'
    },
    {
      id: 10,
      src: 'assets/photos/memory-05.jpg',
      title: 'All Eyes on You',
      category: 'her',
      label: 'Her Glow',
      caption: 'Unapologetically magnetic in every single frame.',
      note: 'Confidence looks so natural on you, Jesicca.'
    },
    {
      id: 11,
      src: 'assets/photos/memory-12.jpg',
      title: 'Caught Mid-Laugh',
      category: 'her',
      label: 'Her Glow',
      caption: 'The shy laugh I would fall in love with a thousand times over.',
      note: 'Still trying to figure out how someone hides a smile and still shines.'
    },
    {
      id: 12,
      src: 'assets/photos/memory-04.jpg',
      title: 'Midnight Silhouette',
      category: 'moments',
      label: 'Candid Moments',
      caption: 'Even in low light, you carry a glow that needs no spotlight.',
      note: 'A quiet frame worth keeping forever.'
    },
    {
      id: 13,
      src: 'assets/photos/memory-09.jpg',
      title: 'Wrapped in Purple Light',
      category: 'us',
      label: 'Us Together',
      caption: 'Arms wrapped tight, warm, safe, and completely in the moment.',
      note: 'If I could pause one feeling for eternity, it’s holding you close.'
    }
  ];

  const REASONS = [
    {
      num: '01',
      title: 'Your Playful Side',
      text: 'The way you peek over your jacket or hide your laugh behind your hand turns any second into a core memory.'
    },
    {
      num: '02',
      title: 'Effortless Grace',
      text: 'You never have to try hard to stand out — your calm warmth and natural beauty walk into a room before you do.'
    },
    {
      num: '03',
      title: 'December 31 Magic',
      text: 'Only someone truly special could share a birthday with the night the whole world lights up the sky.'
    },
    {
      num: '04',
      title: 'Our Quiet Comfort',
      text: 'From car rides to silent purple-lit evenings, simply sitting near you feels like the safest peace on earth.'
    },
    {
      num: '05',
      title: 'Your Fearless Spark',
      text: 'You carry softness and strength at the exact same time — and I am endlessly proud to call you mine.'
    },
    {
      num: '06',
      title: 'How You Make Me Feel',
      text: 'Around you I smile easier, dream bigger, and thank God a little louder. Happy Birthday, my love. — TJ'
    }
  ];

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const gate = document.getElementById('gate');
  const gateCard = document.getElementById('gateCard');
  const giftStage = document.getElementById('giftStage');
  const loginForm = document.getElementById('loginForm');
  const guestInput = document.getElementById('guestInput');
  const loginHint = document.getElementById('loginHint');
  const tapPromptText = document.getElementById('tapPromptText');
  const unlockBtnText = document.getElementById('unlockBtnText');
  const countdownBar = document.getElementById('countdownBar');

  const celebration = document.getElementById('celebration');
  const goToWishBtn = document.getElementById('goToWishBtn');
  const replayBurstBtn = document.getElementById('replayBurstBtn');

  const glassNav = document.getElementById('glassNav');
  const mainExperience = document.getElementById('mainExperience');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const navBurstBtn = document.getElementById('navBurstBtn');

  const cakeStage = document.getElementById('cakeStage');
  const wishStatus = document.getElementById('wishStatus');
  const blowCandlesBtn = document.getElementById('blowCandlesBtn');
  const micBlowBtn = document.getElementById('micBlowBtn');
  const micBlowLabel = document.getElementById('micBlowLabel');
  const wishInput = document.getElementById('wishInput');
  const releaseWishBtn = document.getElementById('releaseWishBtn');
  const wishSealedNote = document.getElementById('wishSealedNote');

  const memoriesGrid = document.getElementById('memoriesGrid');
  const reasonsGrid = document.getElementById('reasonsGrid');
  const startSlideshowBtn = document.getElementById('startSlideshowBtn');

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCounter = document.getElementById('lbCounter');
  const lbCategory = document.getElementById('lbCategory');
  const lbTitle = document.getElementById('lbTitle');
  const lbCaption = document.getElementById('lbCaption');
  const lbNote = document.getElementById('lbNote');
  const lbFavBtn = document.getElementById('lbFavBtn');
  const lbFavIcon = document.getElementById('lbFavIcon');
  const lbFavText = document.getElementById('lbFavText');
  const lbSlideshowBtn = document.getElementById('lbSlideshowBtn');
  const lbSlideLabel = document.getElementById('lbSlideLabel');
  const lbProgress = document.getElementById('lbProgress');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  const fireworksBtn = document.getElementById('fireworksBtn');
  const downloadCardBtn = document.getElementById('downloadCardBtn');
  const reopenGiftBtn = document.getElementById('reopenGiftBtn');
  const toastEl = document.getElementById('toast');

  /* ------------------------------------------------------------------------
     3. HELPERS & PERSISTED STATE
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg, duration = 2900) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
  }

  function loadLovedSet() {
    try {
      const raw = JSON.parse(localStorage.getItem('jesicca_loved_photos') || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch {
      return new Set();
    }
  }
  const lovedPhotos = loadLovedSet();
  function saveLovedSet() {
    try {
      localStorage.setItem('jesicca_loved_photos', JSON.stringify([...lovedPhotos]));
    } catch { /* ignore storage errors */ }
  }

  // Interactive glass spotlight tracking
  document.addEventListener('pointermove', (e) => {
    const cards = document.querySelectorAll('.glass-sheen');
    cards.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  }, { passive: true });

  /* ------------------------------------------------------------------------
     4. LIVE DECEMBER 31 COUNTDOWN / BIRTHDAY DAY DETECTOR
     ------------------------------------------------------------------------ */
  function updateCountdown() {
    const now = new Date();
    const isBirthday = now.getMonth() === 11 && now.getDate() === 31;
    if (isBirthday) {
      countdownBar.innerHTML = '<span>✦ It’s December 31 — <strong>Happy Birthday, Jesicca!</strong> ✦</span>';
      return;
    }
    let targetYear = now.getFullYear();
    const target = new Date(targetYear, 11, 31, 0, 0, 0);
    if (now > target) {
      target.setFullYear(targetYear + 1);
    }
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    countdownBar.innerHTML = `
      <span style="opacity:.78;">Until Dec 31</span>
      <span class="countdown-unit"><strong>${String(days).padStart(2, '0')}</strong><span>d</span></span>
      <span class="countdown-unit"><strong>${String(hrs).padStart(2, '0')}</strong><span>h</span></span>
      <span class="countdown-unit"><strong>${String(mins).padStart(2, '0')}</strong><span>m</span></span>
      <span class="countdown-unit"><strong>${String(secs).padStart(2, '0')}</strong><span>s</span></span>
    `;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     5. HIGH-DPI AMBIENT CANVAS (Stardust, Bokeh & Drifting Rose Petals)
     ------------------------------------------------------------------------ */
  const ambCanvas = document.getElementById('ambient-canvas');
  const ambCtx = ambCanvas.getContext('2d');
  let aw = 0, ah = 0, adpr = 1;
  const stars = [];
  const bokeh = [];
  const petals = [];

  function resizeAmbient() {
    adpr = Math.min(window.devicePixelRatio || 1, 3);
    aw = window.innerWidth;
    ah = window.innerHeight;
    ambCanvas.width = Math.round(aw * adpr);
    ambCanvas.height = Math.round(ah * adpr);
    ambCtx.setTransform(adpr, 0, 0, adpr, 0, 0);
  }
  resizeAmbient();

  const starCount = Math.min(130, Math.round((window.innerWidth * window.innerHeight) / 9500));
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.45 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
      driftY: Math.random() * 0.14 + 0.03,
      hue: Math.random() < 0.55 ? '255, 232, 198' : '255, 198, 218'
    });
  }

  for (let i = 0; i < 14; i++) {
    bokeh.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 58 + 26,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.16,
      alpha: Math.random() * 0.055 + 0.02,
      color: i % 3 === 0 ? '245, 208, 148' : i % 3 === 1 ? '234, 134, 168' : '255, 235, 230'
    });
  }

  for (let i = 0; i < 16; i++) {
    petals.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 8 + 6,
      vy: Math.random() * 0.42 + 0.22,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: Math.random() * 0.65 + 0.25,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      alpha: Math.random() * 0.32 + 0.12,
      tint: i % 2 === 0 ? '#e88ea8' : '#f4cad2'
    });
  }

  function drawPetalShape(ctx, size, fill, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.9);
    ctx.bezierCurveTo(size * 0.85, -size * 0.55, size * 0.95, size * 0.6, 0, size * 0.95);
    ctx.bezierCurveTo(-size * 0.95, size * 0.6, -size * 0.85, -size * 0.55, 0, -size * 0.9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tickAmbient() {
    ambCtx.clearRect(0, 0, aw, ah);

    // Soft floating bokeh circles
    for (const b of bokeh) {
      b.x += b.vx;
      b.y += b.vy;
      if (b.x < -b.r) b.x = aw + b.r;
      if (b.x > aw + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = ah + b.r;
      if (b.y > ah + b.r) b.y = -b.r;
      const g = ambCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, `rgba(${b.color}, ${b.alpha})`);
      g.addColorStop(1, `rgba(${b.color}, 0)`);
      ambCtx.fillStyle = g;
      ambCtx.beginPath();
      ambCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ambCtx.fill();
    }

    // Twinkling champagne stardust
    for (const s of stars) {
      s.phase += s.speed;
      s.y -= s.driftY;
      if (s.y < -4) {
        s.y = ah + 4;
        s.x = Math.random() * aw;
      }
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
      ambCtx.fillStyle = `rgba(${s.hue}, ${tw * 0.78})`;
      ambCtx.beginPath();
      ambCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ambCtx.fill();
    }

    // Gentle drifting ambient rose petals
    for (const p of petals) {
      p.y += p.vy;
      p.swayPhase += 0.016;
      p.x += Math.sin(p.swayPhase) * p.swayAmp;
      p.rot += p.rotSpeed;
      if (p.y > ah + 20) {
        p.y = -20;
        p.x = Math.random() * aw;
      }
      ambCtx.save();
      ambCtx.translate(p.x, p.y);
      ambCtx.rotate(p.rot);
      drawPetalShape(ambCtx, p.size, p.tint, p.alpha);
      ambCtx.restore();
    }

    requestAnimationFrame(tickAmbient);
  }
  tickAmbient();

  /* ------------------------------------------------------------------------
     6. HIGH-DPI CELEBRATION FX CANVAS
        (Multi-layered Vector Flowers, Sculpted Glowing Hearts, Silk Confetti,
         Champagne Sparks & New Year's Eve Fireworks!)
     ------------------------------------------------------------------------ */
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let fw = 0, fh = 0, fdpr = 1;
  const fxParticles = [];

  function resizeFx() {
    fdpr = Math.min(window.devicePixelRatio || 1, 3);
    fw = window.innerWidth;
    fh = window.innerHeight;
    fxCanvas.width = Math.round(fw * fdpr);
    fxCanvas.height = Math.round(fh * fdpr);
    fxCtx.setTransform(fdpr, 0, 0, fdpr, 0, 0);
  }
  resizeFx();

  window.addEventListener('resize', () => {
    resizeAmbient();
    resizeFx();
  }, { passive: true });

  const HEART_COLORS = ['#ff6b98', '#f0a6be', '#e23d6f', '#ffd2df', '#f5c799'];
  const FLOWER_PALETTES = [
    { outer: '#ff8fb1', inner: '#ffdce8', center: '#ffe29a' },
    { outer: '#e0537d', inner: '#ffb4cb', center: '#fff0c4' },
    { outer: '#f7d5b0', inner: '#fff3e2', center: '#e09a54' },
    { outer: '#d67fa6', inner: '#f8d2e2', center: '#ffd98e' }
  ];
  const CONFETTI_COLORS = ['#fbe8ca', '#f0b8c5', '#e6b475', '#ff7ea5', '#ffffff', '#c74c74'];

  function drawGlossyHeart(ctx, size, color) {
    ctx.beginPath();
    const s = size;
    ctx.moveTo(0, s * 0.42);
    ctx.bezierCurveTo(s * 0.9, -s * 0.2, s * 1.15, -s * 0.95, 0, -s * 0.42);
    ctx.bezierCurveTo(-s * 1.15, -s * 0.95, -s * 0.9, -s * 0.2, 0, s * 0.42);
    ctx.closePath();

    const grad = ctx.createRadialGradient(-s * 0.22, -s * 0.36, s * 0.08, 0, -s * 0.1, s * 1.15);
    grad.addColorStop(0, '#fff4f7');
    grad.addColorStop(0.28, color);
    grad.addColorStop(1, '#7a193c');
    ctx.fillStyle = grad;
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Specular pearl highlight
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.32, -s * 0.42, s * 0.16, s * 0.09, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawLayeredFlower(ctx, size, pal, petalCount) {
    // Outer ring of petals
    for (let i = 0; i < petalCount; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petalCount);
      const pg = ctx.createRadialGradient(0, -size * 0.45, size * 0.05, 0, -size * 0.42, size * 0.65);
      pg.addColorStop(0, pal.inner);
      pg.addColorStop(1, pal.outer);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.44, size * 0.3, size * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Offset inner petals
    for (let i = 0; i < petalCount; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petalCount + Math.PI / petalCount);
      ctx.fillStyle = pal.inner;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.28, size * 0.18, size * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Golden stamen core
    ctx.globalAlpha = 1;
    const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.24);
    cg.addColorStop(0, '#fffdf0');
    cg.addColorStop(1, pal.center);
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }

  function spawnCelebrationBurst(originX = fw / 2, originY = fh * 0.54, intensity = 1) {
    const heartCount = Math.round(34 * intensity);
    const flowerCount = Math.round(28 * intensity);
    const confettiCount = Math.round(70 * intensity);
    const sparkCount = Math.round(55 * intensity);

    for (let i = 0; i < heartCount; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.95;
      const spd = (Math.random() * 11 + 4.5) * (0.85 + 0.3 * intensity);
      fxParticles.push({
        type: 'heart',
        x: originX + (Math.random() - 0.5) * 40,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.2,
        gravity: 0.14,
        drag: 0.985,
        size: Math.random() * 16 + 11,
        rot: (Math.random() - 0.5) * 0.5,
        vrot: (Math.random() - 0.5) * 0.04,
        sway: Math.random() * Math.PI * 2,
        color: HEART_COLORS[i % HEART_COLORS.length],
        life: 0,
        maxLife: 165 + Math.random() * 90
      });
    }

    for (let i = 0; i < flowerCount; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.15;
      const spd = (Math.random() * 10 + 4) * (0.85 + 0.25 * intensity);
      fxParticles.push({
        type: 'flower',
        x: originX + (Math.random() - 0.5) * 56,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        gravity: 0.11,
        drag: 0.986,
        size: Math.random() * 18 + 13,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.055,
        petalCount: Math.random() < 0.5 ? 5 : 6,
        pal: FLOWER_PALETTES[i % FLOWER_PALETTES.length],
        life: 0,
        maxLife: 190 + Math.random() * 100
      });
    }

    for (let i = 0; i < confettiCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = Math.random() * 13 + 3.5;
      fxParticles.push({
        type: 'confetti',
        x: originX,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 4,
        gravity: 0.22,
        drag: 0.975,
        w: Math.random() * 10 + 5,
        h: Math.random() * 5 + 3,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        tilt: Math.random() * Math.PI * 2,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        life: 0,
        maxLife: 140 + Math.random() * 75
      });
    }

    for (let i = 0; i < sparkCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = Math.random() * 11 + 2;
      fxParticles.push({
        type: 'spark',
        x: originX,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1,
        gravity: 0.06,
        drag: 0.96,
        size: Math.random() * 2.8 + 1.2,
        color: i % 2 === 0 ? '#fff2cf' : '#ffc0d4',
        life: 0,
        maxLife: 65 + Math.random() * 45
      });
    }
  }

  function spawnHeartStream(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
      fxParticles.push({
        type: i % 3 === 0 ? 'flower' : 'heart',
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 3.8,
        vy: -(Math.random() * 4.5 + 2.4),
        gravity: 0.05,
        drag: 0.985,
        size: Math.random() * 10 + 8,
        rot: (Math.random() - 0.5) * 0.5,
        vrot: (Math.random() - 0.5) * 0.05,
        sway: Math.random() * Math.PI * 2,
        petalCount: 5,
        pal: FLOWER_PALETTES[i % FLOWER_PALETTES.length],
        color: HEART_COLORS[i % HEART_COLORS.length],
        life: 0,
        maxLife: 95 + Math.random() * 50
      });
    }
  }

  function launchFirework(x, y) {
    const color = CONFETTI_COLORS[Math.floor(Math.random() * 4)];
    const count = 64;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const spd = Math.random() * 6.8 + 2.2;
      fxParticles.push({
        type: 'spark',
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 0.075,
        drag: 0.968,
        size: Math.random() * 2.8 + 1.4,
        color: i % 5 === 0 ? '#fff5df' : color,
        life: 0,
        maxLife: 78 + Math.random() * 42
      });
    }
    // Add floating hearts inside the firework bloom
    for (let j = 0; j < 7; j++) {
      const ang = (Math.PI * 2 * j) / 7;
      fxParticles.push({
        type: 'heart',
        x,
        y,
        vx: Math.cos(ang) * 2.8,
        vy: Math.sin(ang) * 2.4 - 0.8,
        gravity: 0.05,
        drag: 0.982,
        size: 10 + Math.random() * 6,
        rot: 0,
        vrot: (Math.random() - 0.5) * 0.03,
        sway: Math.random() * 6,
        color: HEART_COLORS[j % HEART_COLORS.length],
        life: 0,
        maxLife: 115 + Math.random() * 40
      });
    }
  }

  function launchFireworksShow(bursts = 7) {
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const rx = fw * (0.18 + Math.random() * 0.64);
        const ry = fh * (0.16 + Math.random() * 0.36);
        launchFirework(rx, ry);
        playSoftChime(523 + Math.random() * 340, 0.03);
      }, i * 380);
    }
  }

  function tickFx() {
    fxCtx.clearRect(0, 0, fw, fh);
    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const p = fxParticles[i];
      p.life++;
      if (p.life >= p.maxLife) {
        fxParticles.splice(i, 1);
        continue;
      }
      const t = p.life / p.maxLife;
      const alpha = t < 0.72 ? 1 : Math.max(0, (1 - t) / 0.28);

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      if (p.type === 'heart') {
        p.sway += 0.06;
        p.x += p.vx + Math.sin(p.sway) * 0.45;
      } else {
        p.x += p.vx;
      }
      p.y += p.vy;
      if (p.rot !== undefined) p.rot += p.vrot || 0;

      fxCtx.save();
      fxCtx.globalAlpha = alpha;
      fxCtx.translate(p.x, p.y);

      if (p.type === 'heart') {
        fxCtx.rotate(p.rot);
        drawGlossyHeart(fxCtx, p.size, p.color);
      } else if (p.type === 'flower') {
        fxCtx.rotate(p.rot);
        drawLayeredFlower(fxCtx, p.size, p.pal, p.petalCount);
      } else if (p.type === 'confetti') {
        p.tilt += 0.14;
        fxCtx.rotate(p.rot);
        fxCtx.scale(Math.cos(p.tilt), 1);
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.type === 'spark') {
        fxCtx.fillStyle = p.color;
        fxCtx.shadowColor = p.color;
        fxCtx.shadowBlur = 12;
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        fxCtx.fill();
        fxCtx.shadowBlur = 0;
      }

      fxCtx.restore();
    }
    requestAnimationFrame(tickFx);
  }
  tickFx();

  /* ------------------------------------------------------------------------
     7. WEB AUDIO CRYSTAL MUSIC BOX ("Happy Birthday" Dreamy Waltz)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let musicPlaying = false;
  let melodyTimer = null;
  let melodyStep = 0;

  // Gentle romantic key of F Major
  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0,
    Bb4: 466.16, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
    C3: 130.81, F3: 174.61, G3: 196.0, Bb3: 233.08
  };

  // [note, durationSec, bassNote]
  const MELODY = [
    ['C4', 0.42, 'F3'], ['C4', 0.22, null], ['D4', 0.62, null], ['C4', 0.62, 'F3'], ['F4', 0.62, null], ['E4', 1.12, 'C3'],
    ['C4', 0.42, 'C3'], ['C4', 0.22, null], ['D4', 0.62, null], ['C4', 0.62, 'C3'], ['G4', 0.62, null], ['F4', 1.12, 'F3'],
    ['C4', 0.42, 'F3'], ['C4', 0.22, null], ['C5', 0.62, null], ['A4', 0.62, 'F3'], ['F4', 0.62, null], ['E4', 0.62, 'Bb3'], ['D4', 0.95, 'Bb3'],
    ['Bb4', 0.42, 'Bb3'], ['Bb4', 0.22, null], ['A4', 0.62, 'F3'], ['F4', 0.62, null], ['G4', 0.62, 'C3'], ['F4', 1.65, 'F3']
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playMusicBoxNote(freq, duration, gainPeak = 0.06) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now); // delicate bell harmonic

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, now);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 1.9, 0.9));

    osc1.connect(filter);
    osc2.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration * 2.1 + 0.2);
    osc2.stop(now + duration * 2.1 + 0.2);
  }

  function playSoftChime(freq, gain = 0.045) {
    if (!audioCtx || audioCtx.state !== 'running') return;
    playMusicBoxNote(freq, 0.65, gain);
  }

  function scheduleMelodyStep() {
    if (!musicPlaying) return;
    const [n, dur, bass] = MELODY[melodyStep];
    if (NOTES[n]) playMusicBoxNote(NOTES[n], dur, 0.055);
    if (bass && NOTES[bass]) playMusicBoxNote(NOTES[bass], dur * 2.4, 0.03);
    melodyStep = (melodyStep + 1) % MELODY.length;
    melodyTimer = setTimeout(scheduleMelodyStep, dur * 1000);
  }

  function startMusic() {
    ensureAudio();
    if (musicPlaying) return;
    musicPlaying = true;
    audioToggleBtn.classList.add('playing');
    scheduleMelodyStep();
  }

  function stopMusic() {
    musicPlaying = false;
    clearTimeout(melodyTimer);
    audioToggleBtn.classList.remove('playing');
  }

  audioToggleBtn.addEventListener('click', () => {
    if (musicPlaying) {
      stopMusic();
      showToast('Music box paused');
    } else {
      startMusic();
      showToast('Playing birthday music box ♪');
    }
  });

  navBurstBtn.addEventListener('click', () => {
    spawnCelebrationBurst(fw / 2, fh * 0.45, 0.8);
    showToast('Sending love hearts & flowers to you, Jesicca 💗');
  });

  /* ------------------------------------------------------------------------
     8. CLASSY LOGIN GATE & 3D GIFT BOX UNBOXING
     ------------------------------------------------------------------------ */
  let unlocked = false;
  let giftOpened = false;

  const ACCEPTED_KEYS = new Set([
    'jesicca', 'jessica', 'jess', 'tj', '31', '3112', 'dec31', 'december31',
    'love', 'babe', 'baby', 'birthday', 'my love', 'mylove'
  ]);

  function normalize(s) {
    return (s || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function validateLoginInput(allowEmpty = false) {
    const val = normalize(guestInput.value);
    if (!val && allowEmpty) return true;
    if (!val) {
      loginHint.textContent = 'Whisper "Jesicca" or "TJ" — or simply tap the gift box ✨';
      loginHint.classList.add('error');
      guestInput.classList.remove('shake');
      void guestInput.offsetWidth;
      guestInput.classList.add('shake');
      return false;
    }
    if (ACCEPTED_KEYS.has(val) || val.startsWith('jes') || val === 'tj') {
      return true;
    }
    loginHint.textContent = 'Almost! Hint: the birthday girl’s name or her boyfriend’s initials (TJ)';
    loginHint.classList.add('error');
    guestInput.classList.remove('shake');
    void guestInput.offsetWidth;
    guestInput.classList.add('shake');
    return false;
  }

  function markUnlocked() {
    unlocked = true;
    loginHint.textContent = 'Welcome, birthday girl ✨ Tap your gift box to open it!';
    loginHint.classList.remove('error');
    loginHint.classList.add('unlocked');
    giftStage.classList.add('ready');
    tapPromptText.textContent = 'Tap the gift box to unwrap your surprise';
    unlockBtnText.textContent = 'Open My Gift Box';
  }

  function triggerGiftOpen() {
    if (giftOpened) return;
    giftOpened = true;
    unlocked = true;
    giftStage.classList.remove('ready');
    giftStage.classList.add('opening');

    // Start dreamy music box on user gesture!
    startMusic();

    const r = giftStage.getBoundingClientRect();
    const ox = r.left + r.width / 2;
    const oy = r.top + r.height * 0.42;

    // Staggered dramatic burst of hearts, flowers, gold confetti & sparks
    setTimeout(() => {
      spawnCelebrationBurst(ox, oy, 1.35);
      launchFirework(fw * 0.25, fh * 0.24);
      launchFirework(fw * 0.75, fh * 0.24);
    }, 280);

    setTimeout(() => {
      spawnCelebrationBurst(fw * 0.3, fh * 0.55, 0.7);
      spawnCelebrationBurst(fw * 0.7, fh * 0.55, 0.7);
    }, 780);

    // Reveal Happy Birthday pop-up & hide login card smoothly
    setTimeout(() => {
      gate.classList.add('hidden');
      celebration.classList.add('active');
    }, 1150);
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!unlocked) {
      if (validateLoginInput(true)) {
        markUnlocked();
        // Smoothly open straight away when she clicks "Unlock & Open My Gift"
        triggerGiftOpen();
      }
    } else {
      triggerGiftOpen();
    }
  });

  giftStage.addEventListener('click', () => {
    // Tapping the gift box always opens gracefully so she's never stuck
    triggerGiftOpen();
  });

  giftStage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerGiftOpen();
    }
  });

  guestInput.addEventListener('input', () => {
    loginHint.classList.remove('error');
    const val = normalize(guestInput.value);
    if (ACCEPTED_KEYS.has(val) || val.startsWith('jes')) {
      markUnlocked();
    }
  });

  replayBurstBtn.addEventListener('click', () => {
    spawnCelebrationBurst(fw / 2, fh * 0.48, 1.15);
    launchFirework(fw * 0.22, fh * 0.26);
    launchFirework(fw * 0.78, fh * 0.26);
  });

  goToWishBtn.addEventListener('click', () => {
    celebration.classList.remove('active');
    document.body.classList.remove('locked');
    mainExperience.classList.add('revealed');
    glassNav.classList.add('visible');
    spawnHeartStream(fw / 2, fh * 0.6, 16);
    setTimeout(() => {
      document.getElementById('wish').scrollIntoView({ behavior: 'smooth' });
    }, 280);
  });

  reopenGiftBtn.addEventListener('click', () => {
    giftOpened = false;
    unlocked = false;
    giftStage.classList.remove('opening', 'ready');
    document.body.classList.add('locked');
    gate.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
    loginHint.textContent = 'Ready to unwrap it again, Jesicca? ✨';
    loginHint.classList.remove('error', 'unlocked');
    tapPromptText.textContent = 'Tap the gift box to unwrap your surprise';
  });

  /* ------------------------------------------------------------------------
     9. INTERACTIVE MAKE A WISH (Candles, Mic Blow, Paper Wish Lantern)
     ------------------------------------------------------------------------ */
  const candleEls = [...document.querySelectorAll('.candle-hit')];
  const litState = candleEls.map(() => true);
  let wishCelebrated = false;

  function checkAllOut() {
    if (litState.every((v) => !v) && !wishCelebrated) {
      wishCelebrated = true;
      cakeStage.classList.add('extinguished');
      wishStatus.textContent = 'Your wish is on its way to the stars, Jesicca ✨';
      spawnCelebrationBurst(fw / 2, fh * 0.45, 0.95);
      launchFireworksShow(3);
      showToast('Wish made! Happy Birthday, Jesicca ✨');
    } else if (litState.some(Boolean)) {
      const left = litState.filter(Boolean).length;
      wishStatus.textContent = `${left} glowing ${left === 1 ? 'flame' : 'flames'} left — keep wishing…`;
    }
  }

  function extinguishCandle(idx) {
    if (!litState[idx]) return;
    litState[idx] = false;
    candleEls[idx].classList.add('out');
    playSoftChime(660 + idx * 120, 0.04);
    checkAllOut();
  }

  function blowAllCandles() {
    if (litState.every((v) => !v)) {
      // Relight if already out so she can wish again!
      litState.fill(true);
      wishCelebrated = false;
      cakeStage.classList.remove('extinguished');
      candleEls.forEach((c) => c.classList.remove('out'));
      wishStatus.textContent = 'Relit for another wish! Tap each flame or blow again…';
      blowCandlesBtn.querySelector('span').textContent = 'Blow Out the Candles';
      return;
    }
    candleEls.forEach((_, idx) => {
      setTimeout(() => extinguishCandle(idx), idx * 190);
    });
    setTimeout(() => {
      blowCandlesBtn.querySelector('span').textContent = 'Relight Candles';
    }, 600);
  }

  candleEls.forEach((el, idx) => {
    el.addEventListener('click', () => extinguishCandle(idx));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        extinguishCandle(idx);
      }
    });
  });

  blowCandlesBtn.addEventListener('click', blowAllCandles);

  // Optional Microphone Blow Detection
  let micStream = null;
  let micActive = false;

  micBlowBtn.addEventListener('click', async () => {
    if (micActive) {
      stopMic();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Mic not supported here — tap "Blow Out the Candles" instead ✨');
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = ensureAudio();
      const source = ctx.createMediaStreamSource(micStream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      micActive = true;
      micBlowLabel.textContent = 'Listening… blow gently!';
      wishStatus.textContent = 'Take a deep breath and blow softly into your mic…';

      let loudFrames = 0;
      function listen() {
        if (!micActive) return;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);
        if (rms > 0.14) {
          loudFrames++;
          if (loudFrames >= 5) {
            blowAllCandles();
            stopMic();
            return;
          }
        } else {
          loudFrames = Math.max(0, loudFrames - 1);
        }
        requestAnimationFrame(listen);
      }
      listen();
    } catch {
      showToast('Mic access declined — just tap the candles to blow them out ✨');
    }
  });

  function stopMic() {
    micActive = false;
    micBlowLabel.textContent = 'Blow with Mic';
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
  }

  // Restore saved wish indicator if she wrote one earlier
  try {
    const saved = localStorage.getItem('jesicca_birthday_wish');
    if (saved) {
      wishSealedNote.classList.add('visible');
    }
  } catch { /* ignore */ }

  releaseWishBtn.addEventListener('click', () => {
    const text = (wishInput.value || '').trim();
    const lanternText = text || 'A luminous new year filled with peace & love ✨';
    try {
      if (text) localStorage.setItem('jesicca_birthday_wish', text);
    } catch { /* ignore */ }

    const r = releaseWishBtn.getBoundingClientRect();
    const lantern = document.createElement('div');
    lantern.className = 'floating-lantern';
    lantern.textContent = `“${lanternText.slice(0, 72)}${lanternText.length > 72 ? '…' : ''}”`;
    lantern.style.left = `${Math.min(Math.max(r.left + r.width / 2, 130), window.innerWidth - 130)}px`;
    lantern.style.top = `${r.top}px`;
    document.body.appendChild(lantern);
    setTimeout(() => lantern.remove(), 5700);

    playSoftChime(587.33, 0.06);
    setTimeout(() => playSoftChime(880, 0.04), 180);
    spawnHeartStream(r.left + r.width / 2, r.top, 10);
    wishInput.value = '';
    wishSealedNote.classList.add('visible');
    showToast('Your wish lantern is rising into the stars ✨');
  });

  /* ------------------------------------------------------------------------
     10. MEMORIES GALLERY (All 13 Photos + Filter + 3D Tilt + Favorites)
     ------------------------------------------------------------------------ */
  let activeFilter = 'all';

  function renderMemories() {
    memoriesGrid.innerHTML = '';
    MEMORIES.forEach((m, idx) => {
      const card = document.createElement('article');
      card.className = 'memory-card';
      card.dataset.category = m.category;
      card.dataset.index = idx;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open memory: ${m.title}`);

      const isLoved = lovedPhotos.has(m.id);
      card.innerHTML = `
        <div class="memory-media">
          <span class="memory-tag-pill">${m.label}</span>
          <button type="button" class="card-fav-btn ${isLoved ? 'loved' : ''}" data-fav-id="${m.id}" aria-label="Love this photo">
            ${isLoved ? '♥' : '♡'}
          </button>
          <img src="${m.src}" alt="${m.title} — ${m.caption}" loading="lazy" decoding="async" />
          <div class="memory-scrim"></div>
          <div class="memory-overlay">
            <span class="memory-index">${String(idx + 1).padStart(2, '0')} / ${MEMORIES.length}</span>
            <h3 class="memory-title">${m.title}</h3>
            <p class="memory-caption">${m.caption}</p>
          </div>
        </div>
      `;

      // Subtle 3D tilt on desktop hover
      card.addEventListener('pointermove', (e) => {
        if (window.innerWidth < 768) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px) scale(1.015)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });

      card.addEventListener('click', (e) => {
        const favBtn = e.target.closest('.card-fav-btn');
        if (favBtn) {
          e.stopPropagation();
          toggleFavorite(m.id, favBtn);
          return;
        }
        openLightbox(idx);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      memoriesGrid.appendChild(card);
    });
    observeMemoryCards();
  }

  function toggleFavorite(id, btnEl) {
    if (lovedPhotos.has(id)) {
      lovedPhotos.delete(id);
    } else {
      lovedPhotos.add(id);
      if (btnEl) {
        const r = btnEl.getBoundingClientRect();
        spawnHeartStream(r.left + r.width / 2, r.top + r.height / 2, 8);
      }
      playSoftChime(784, 0.03);
    }
    saveLovedSet();

    // Sync grid button & lightbox button
    const cardBtn = memoriesGrid.querySelector(`[data-fav-id="${id}"]`);
    if (cardBtn) {
      const loved = lovedPhotos.has(id);
      cardBtn.classList.toggle('loved', loved);
      cardBtn.textContent = loved ? '♥' : '♡';
    }
    if (MEMORIES[lbIndex] && MEMORIES[lbIndex].id === id) {
      syncLightboxFav();
    }
  }

  // Filter buttons
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      activeFilter = pill.dataset.filter;

      const cards = [...memoriesGrid.querySelectorAll('.memory-card')];
      let visibleCount = 0;
      cards.forEach((card) => {
        const match = activeFilter === 'all' || card.dataset.category === activeFilter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.remove('pop-in');
          const delay = Math.min(visibleCount * 35, 320);
          requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('pop-in'), delay);
          });
          visibleCount++;
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     11. LIGHTBOX POP-UP & AUTO-PLAY SLIDESHOW
     ------------------------------------------------------------------------ */
  let lbIndex = 0;
  let slideTimer = null;
  let slideActive = false;
  const SLIDE_MS = 4500;

  function getVisibleIndices() {
    if (activeFilter === 'all') return MEMORIES.map((_, i) => i);
    return MEMORIES.map((m, i) => (m.category === activeFilter ? i : -1)).filter((i) => i >= 0);
  }

  function syncLightboxFav() {
    const m = MEMORIES[lbIndex];
    const loved = lovedPhotos.has(m.id);
    lbFavIcon.textContent = loved ? '♥' : '♡';
    lbFavIcon.style.color = loved ? '#ff6e96' : '';
    lbFavText.textContent = loved ? 'Loved' : 'Love This';
  }

  function showLightboxItem(idx) {
    lbIndex = (idx + MEMORIES.length) % MEMORIES.length;
    const m = MEMORIES[lbIndex];
    lbImg.style.opacity = '0';
    lbImg.style.transform = 'scale(0.96)';
    setTimeout(() => {
      lbImg.src = m.src;
      lbImg.alt = `${m.title} — ${m.caption}`;
      lbCounter.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${MEMORIES.length}`;
      lbCategory.textContent = m.label;
      lbTitle.textContent = m.title;
      lbCaption.textContent = m.caption;
      lbNote.textContent = `“${m.note}”`;
      syncLightboxFav();
      lbImg.style.opacity = '1';
      lbImg.style.transform = 'scale(1)';
    }, 150);

    if (slideActive) restartProgressBar();
  }

  function openLightbox(idx, startAuto = false) {
    showLightboxItem(idx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (startAuto) startSlideshow();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    stopSlideshow();
  }

  function stepLightbox(dir) {
    const list = getVisibleIndices();
    const pos = list.indexOf(lbIndex);
    const nextPos = pos === -1 ? 0 : (pos + dir + list.length) % list.length;
    showLightboxItem(list[nextPos]);
  }

  function restartProgressBar() {
    lbProgress.style.transition = 'none';
    lbProgress.style.width = '0%';
    void lbProgress.offsetWidth;
    lbProgress.style.transition = `width ${SLIDE_MS}ms linear`;
    lbProgress.style.width = '100%';
  }

  function startSlideshow() {
    slideActive = true;
    lbSlideLabel.textContent = '⏸ Pause';
    restartProgressBar();
    clearInterval(slideTimer);
    slideTimer = setInterval(() => stepLightbox(1), SLIDE_MS);
  }

  function stopSlideshow() {
    slideActive = false;
    lbSlideLabel.textContent = '▶ Auto-Play';
    clearInterval(slideTimer);
    lbProgress.style.transition = 'none';
    lbProgress.style.width = '0%';
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));
  lbFavBtn.addEventListener('click', () => toggleFavorite(MEMORIES[lbIndex].id, lbFavBtn));
  lbSlideshowBtn.addEventListener('click', () => (slideActive ? stopSlideshow() : startSlideshow()));
  startSlideshowBtn.addEventListener('click', () => {
    const list = getVisibleIndices();
    openLightbox(list[0] || 0, true);
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') stepLightbox(1);
    if (e.key === 'ArrowLeft') stepLightbox(-1);
  });

  // Swipe support for mobile lightbox
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ------------------------------------------------------------------------
     12. BONUS 3D FLIP CARDS — LITTLE THINGS TJ ADORES
     ------------------------------------------------------------------------ */
  function renderReasons() {
    reasonsGrid.innerHTML = REASONS.map((r) => `
      <div class="reason-card" role="button" tabindex="0" aria-label="Reveal card ${r.num}: ${r.title}">
        <div class="reason-inner">
          <div class="reason-face reason-front">
            <span class="reason-num">${r.num} / 06</span>
            <h3 class="reason-title">${r.title}</h3>
            <span class="reason-tap">Tap to flip ✦</span>
          </div>
          <div class="reason-face reason-back">
            <p>“${r.text}”</p>
          </div>
        </div>
      </div>
    `).join('');

    reasonsGrid.querySelectorAll('.reason-card').forEach((card) => {
      const flip = () => {
        card.classList.toggle('flipped');
        if (card.classList.contains('flipped')) {
          const r = card.getBoundingClientRect();
          spawnHeartStream(r.left + r.width / 2, r.top + r.height / 2, 6);
          playSoftChime(659.25, 0.03);
        }
      };
      card.addEventListener('click', flip);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flip();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     13. FINALE: MIDNIGHT FIREWORKS & DOWNLOADABLE PNG KEEPSAKE CARD
     ------------------------------------------------------------------------ */
  fireworksBtn.addEventListener('click', () => {
    launchFireworksShow(9);
    spawnCelebrationBurst(fw / 2, fh * 0.52, 1.0);
    showToast('Happy Birthday & Happy New Year’s Eve, Jesicca! ✨');
  });

  downloadCardBtn.addEventListener('click', async () => {
    try {
      showToast('Crafting your keepsake card…');
      const c = document.createElement('canvas');
      c.width = 1080;
      c.height = 1350;
      const ctx = c.getContext('2d');

      // Deep midnight-rose backdrop
      const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
      bg.addColorStop(0, '#0d0411');
      bg.addColorStop(0.5, '#1b091b');
      bg.addColorStop(1, '#09030c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1350);

      // Soft ambient glows
      const g1 = ctx.createRadialGradient(260, 260, 10, 260, 260, 480);
      g1.addColorStop(0, 'rgba(224,84,126,0.34)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, 1080, 1350);

      const g2 = ctx.createRadialGradient(840, 1080, 10, 840, 1080, 500);
      g2.addColorStop(0, 'rgba(245,208,148,0.22)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, 1080, 1350);

      // Double gold-foil hairline frame
      ctx.strokeStyle = 'rgba(245, 216, 170, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(42, 42, 996, 1266);
      ctx.strokeStyle = 'rgba(240, 184, 197, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(56, 56, 968, 1238);

      // Top monogram
      ctx.fillStyle = '#f5d8aa';
      ctx.font = '600 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('T  ♥  J   ·   31 DECEMBER', 540, 128);

      // Load featured couple portrait (memory-08.jpg)
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = 'assets/photos/memory-08.jpg';
      });

      // Draw circular/arched photo frame
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(240, 178, 600, 620, [300, 300, 28, 28]);
      ctx.clip();
      const scale = Math.max(600 / img.width, 620 / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, 540 - dw / 2, 178 + (620 - dh) * 0.25, dw, dh);
      ctx.restore();

      ctx.strokeStyle = '#f5d8aa';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(240, 178, 600, 620, [300, 300, 28, 28]);
      ctx.stroke();

      // Typography
      ctx.fillStyle = '#f0b8c5';
      ctx.font = 'italic 68px Georgia, serif';
      ctx.fillText('Happy Birthday,', 540, 905);

      ctx.fillStyle = '#fff1d6';
      ctx.font = '500 84px Georgia, serif';
      ctx.fillText('Jesicca', 540, 995);

      ctx.fillStyle = 'rgba(253, 246, 239, 0.85)';
      ctx.font = 'italic 30px Georgia, serif';
      ctx.fillText('“My favorite miracle of December 31st —', 540, 1085);
      ctx.fillText('every tomorrow is brighter right beside you.”', 540, 1130);

      ctx.fillStyle = '#f5d8aa';
      ctx.font = '600 26px Georgia, serif';
      ctx.fillText('With all my love, your boyfriend — TJ ♥', 540, 1218);

      const url = c.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Happy-Birthday-Jesicca-From-TJ.png';
      a.click();
      showToast('Keepsake card saved! 💗');
    } catch {
      showToast('Open via a live link to export your keepsake PNG ✨');
    }
  });

  /* ------------------------------------------------------------------------
     14. SCROLL REVEAL & STAGGERED GALLERY POP-UP OBSERVERS
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  let cardObserver = null;
  function observeMemoryCards() {
    if (cardObserver) cardObserver.disconnect();
    cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.index || 0);
          setTimeout(() => entry.target.classList.add('pop-in'), (idx % 3) * 95);
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '40px 0px' });

    memoriesGrid.querySelectorAll('.memory-card').forEach((c) => cardObserver.observe(c));
  }

  // Active nav highlight while scrolling
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sectionIds = ['wish', 'letter', 'memories', 'adore'];
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.35 });

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) navObserver.observe(el);
  });

  // Boot gallery & flip cards immediately
  renderMemories();
  renderReasons();
})();
