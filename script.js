/* ==========================================================================
   VELVET CHERRY RED & SOFT LAVENDER — 3D INTERACTIVE SCRIPTS
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. SOFT LAVENDER & CHERRY-PETAL GLOWING BOKEH CANVAS
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('bokeh-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let bokehParticles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initBokeh();
  }

  function initBokeh() {
    if (!canvas) return;
    const count = Math.min(58, Math.max(24, Math.floor((canvas.width * canvas.height) / 24000)));
    const palette = [
      [200, 162, 200], // Soft Lavender
      [157, 124, 216], // Glowing Lavender
      [230, 230, 250], // Pale Lavender
      [210, 4, 45],    // Cherry Red
      [235, 130, 160], // Cherry Petal
    ];

    bokehParticles = Array.from({ length: count }, () => {
      const rgb = palette[Math.floor(Math.random() * palette.length)];
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 14 + 4,
        baseAlpha: Math.random() * 0.24 + 0.06,
        pulseSpeed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        driftY: -(Math.random() * 0.26 + 0.08),
        driftX: (Math.random() - 0.5) * 0.16,
        rgb,
      };
    });
  }

  function renderBokeh() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < bokehParticles.length; i += 1) {
      const p = bokehParticles[i];
      p.phase += p.pulseSpeed;
      p.y += p.driftY;
      p.x += p.driftX + Math.sin(p.phase * 0.5) * 0.12;

      if (p.y < -p.radius * 2) p.y = canvas.height + p.radius * 2;
      if (p.x < -p.radius * 2) p.x = canvas.width + p.radius * 2;
      if (p.x > canvas.width + p.radius * 2) p.x = -p.radius * 2;

      const alpha = p.baseAlpha * (0.55 + 0.45 * Math.sin(p.phase));
      const [r, g, b] = p.rgb;

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 1.15).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    window.requestAnimationFrame(renderBokeh);
  }

  if (canvas && ctx) {
    resizeCanvas();
    renderBokeh();
    window.addEventListener('resize', resizeCanvas, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. WARM SOLO ROMANTIC VIOLIN SYNTHESIZER (WEB AUDIO API)
     ------------------------------------------------------------------------ */
  class RomanticViolinPlayer {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.bodyFilter = null;
      this.warmLowPass = null;
      this.isPlaying = false;
      this.isMuted = false;
      this.stepIndex = 0;
      this.timeoutId = null;
      this.targetVolume = 0.28;

      // Expressive lyrical solo violin melody (note frequency in Hz, duration in ms)
      this.melody = [
        // Phrase 1 (tender ascending sigh)
        { freq: 440.0, dur: 1100 },  // A4
        { freq: 523.25, dur: 850 },  // C5
        { freq: 659.25, dur: 1500 }, // E5
        { freq: 587.33, dur: 800 },  // D5
        { freq: 523.25, dur: 1350 }, // C5
        // Phrase 2 (warm romantic answer)
        { freq: 493.88, dur: 900 },  // B4
        { freq: 523.25, dur: 850 },  // C5
        { freq: 587.33, dur: 1450 }, // D5
        { freq: 440.0, dur: 1250 },  // A4
        // Phrase 3 (soaring emotion)
        { freq: 523.25, dur: 900 },  // C5
        { freq: 659.25, dur: 950 },  // E5
        { freq: 783.99, dur: 1550 }, // G5
        { freq: 698.46, dur: 900 },  // F5
        { freq: 659.25, dur: 1400 }, // E5
        // Phrase 4 (gentle resolution)
        { freq: 587.33, dur: 950 },  // D5
        { freq: 523.25, dur: 900 },  // C5
        { freq: 493.88, dur: 1100 }, // B4
        { freq: 440.0, dur: 1850 },  // A4
      ];
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Violin wooden body resonance (peaking filter around 440Hz)
      this.bodyFilter = this.ctx.createBiquadFilter();
      this.bodyFilter.type = 'peaking';
      this.bodyFilter.frequency.setValueAtTime(440, this.ctx.currentTime);
      this.bodyFilter.Q.setValueAtTime(1.4, this.ctx.currentTime);
      this.bodyFilter.gain.setValueAtTime(4.5, this.ctx.currentTime);

      // Warm mellow low-pass to remove harsh high harmonics
      this.warmLowPass = this.ctx.createBiquadFilter();
      this.warmLowPass.type = 'lowpass';
      this.warmLowPass.frequency.setValueAtTime(1750, this.ctx.currentTime);
      this.warmLowPass.Q.setValueAtTime(0.85, this.ctx.currentTime);

      // Soft concert-hall reverb delay
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.setValueAtTime(0.32, this.ctx.currentTime);
      const feedback = this.ctx.createGain();
      feedback.gain.setValueAtTime(0.32, this.ctx.currentTime);
      const wetGain = this.ctx.createGain();
      wetGain.gain.setValueAtTime(0.28, this.ctx.currentTime);

      this.bodyFilter.connect(this.warmLowPass);
      this.warmLowPass.connect(this.masterGain);

      this.warmLowPass.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wetGain);
      wetGain.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    playViolinNote(freq, durationMs) {
      if (!this.ctx || !this.bodyFilter) return;
      const now = this.ctx.currentTime;
      const durSec = durationMs / 1000;

      // Bowed string blend: sawtooth + warm triangle
      const oscSaw = this.ctx.createOscillator();
      const oscTri = this.ctx.createOscillator();
      oscSaw.type = 'sawtooth';
      oscTri.type = 'triangle';
      oscSaw.frequency.setValueAtTime(freq, now);
      oscTri.frequency.setValueAtTime(freq, now);

      // Gentle expressive vibrato LFO (~5.3 Hz)
      const vibratoOsc = this.ctx.createOscillator();
      const vibratoDepth = this.ctx.createGain();
      vibratoOsc.type = 'sine';
      vibratoOsc.frequency.setValueAtTime(5.3, now);

      // Swell vibrato in gently after the bow attack
      const vibratoCents = freq * 0.0075;
      vibratoDepth.gain.setValueAtTime(0, now);
      vibratoDepth.gain.linearRampToValueAtTime(vibratoCents, now + 0.35);

      vibratoOsc.connect(vibratoDepth);
      vibratoDepth.connect(oscSaw.frequency);
      vibratoDepth.connect(oscTri.frequency);

      // Mix oscillators
      const sawGain = this.ctx.createGain();
      const triGain = this.ctx.createGain();
      sawGain.gain.setValueAtTime(0.45, now);
      triGain.gain.setValueAtTime(0.55, now);

      // Expressive bow envelope (slow attack, sustained swell, smooth release)
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.22, now + 0.24);
      env.gain.linearRampToValueAtTime(0.18, now + Math.max(0.3, durSec - 0.28));
      env.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.18);

      oscSaw.connect(sawGain);
      oscTri.connect(triGain);
      sawGain.connect(env);
      triGain.connect(env);
      env.connect(this.bodyFilter);

      oscSaw.start(now);
      oscTri.start(now);
      vibratoOsc.start(now);

      const stopTime = now + durSec + 0.22;
      oscSaw.stop(stopTime);
      oscTri.stop(stopTime);
      vibratoOsc.stop(stopTime);
    }

    scheduleNext() {
      if (!this.isPlaying) return;
      const note = this.melody[this.stepIndex % this.melody.length];
      this.playViolinNote(note.freq, note.dur);
      this.stepIndex += 1;

      // Slight legato overlap (92% of note duration)
      this.timeoutId = window.setTimeout(() => this.scheduleNext(), note.dur * 0.92);
    }

    start() {
      this.init();
      if (!this.ctx) return;

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this.isPlaying) return;
      this.isPlaying = true;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.0001, now);
      this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0.0001 : this.targetVolume, now + 1.2);

      this.scheduleNext();
    }

    toggleMute() {
      if (!this.ctx || !this.masterGain) return this.isMuted;
      this.isMuted = !this.isMuted;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0.0001 : this.targetVolume, now + 0.35);
      return this.isMuted;
    }
  }

  const violinPlayer = new RomanticViolinPlayer();

  /* ------------------------------------------------------------------------
     3. ENTRY SCREEN & MUSIC TOGGLE
     ------------------------------------------------------------------------ */
  const entryScreen = document.getElementById('entry-screen');
  const openBtn = document.getElementById('open-surprise-btn');
  const mainContent = document.getElementById('main-content');
  const musicToggle = document.getElementById('music-toggle');
  const iconUnmuted = musicToggle ? musicToggle.querySelector('.music-icon-unmuted') : null;
  const iconMuted = musicToggle ? musicToggle.querySelector('.music-icon-muted') : null;
  const musicLabel = musicToggle ? musicToggle.querySelector('.music-label') : null;

  document.body.classList.add('locked');
  document.body.classList.add('awaiting-wish');

  if (openBtn && entryScreen && mainContent) {
    openBtn.addEventListener('click', () => {
      violinPlayer.start();

      entryScreen.classList.add('is-opening');
      document.body.classList.remove('locked');
      mainContent.classList.add('is-visible');
      mainContent.setAttribute('aria-hidden', 'false');

      if (musicToggle) {
        musicToggle.classList.remove('hidden');
      }

      window.setTimeout(() => {
        document.querySelectorAll('#hero .reveal-on-scroll').forEach((el) => {
          el.classList.add('is-revealed');
        });
      }, 250);
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      const muted = violinPlayer.toggleMute();
      if (iconUnmuted) iconUnmuted.style.display = muted ? 'none' : 'inline-flex';
      if (iconMuted) iconMuted.style.display = muted ? 'inline-flex' : 'none';
      if (musicLabel) musicLabel.textContent = muted ? 'Muted' : 'Violin On';
      musicToggle.setAttribute('aria-label', muted ? 'Unmute background music' : 'Mute background music');
    });
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE 3D CAKE CANDLE, 3D BALLOONS & LAVENDER SPARKLES
     ------------------------------------------------------------------------ */
  const candleTrigger = document.getElementById('candle-trigger');
  const cakeStage = document.querySelector('.cake-stage');
  const candleFlame = document.getElementById('candle-flame');
  const flameReflection = document.getElementById('flame-reflection');
  const candleSmoke = document.getElementById('candle-smoke');
  const cakeInstruction = document.getElementById('cake-instruction');
  const wishMessage = document.getElementById('wish-message');
  const scrollCue = document.getElementById('scroll-cue');
  const celebrationLayer = document.getElementById('celebration-layer');
  let candleBlown = false;

  function playBalloonPopSound() {
    if (violinPlayer.isMuted) return;
    const audioCtx = violinPlayer.ctx || (() => {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      return AudioCtx ? new AudioCtx() : null;
    })();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.085);

    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  function spawnWrapperBurst(centerX, centerY) {
    if (!celebrationLayer) return;

    // Expanding pop shockwave ring
    const ring = document.createElement('span');
    ring.className = 'balloon-pop-ring';
    ring.style.left = `${centerX}px`;
    ring.style.top = `${centerY}px`;
    celebrationLayer.appendChild(ring);
    window.setTimeout(() => ring.remove(), 450);

    // Colorful little wrappers/confetti bursting out
    const wrapperColors = [
      '#D2042D', // Cherry Red
      '#C8A2C8', // Soft Lavender
      '#F3E5AB', // Champagne Gold
      '#FF6B8B', // Rose Pink
      '#A7C7E7', // Pastel Sky
      '#A8E6CF', // Mint Pearl
      '#FFB347', // Warm Peach Gold
      '#E6E6FA', // Pale Lavender
    ];

    const totalWrappers = 28;
    for (let k = 0; k < totalWrappers; k += 1) {
      const wrapper = document.createElement('span');
      const angle = (Math.PI * 2 * k) / totalWrappers + (Math.random() - 0.5) * 0.45;
      const speed = 55 + Math.random() * 115;
      const txMid = Math.cos(angle) * speed;
      const tyMid = Math.sin(angle) * speed - 24;
      const txEnd = txMid * 1.45 + (Math.random() - 0.5) * 35;
      const tyEnd = tyMid + 110 + Math.random() * 95; // gravity drop
      const dur = 1.05 + Math.random() * 0.6;
      const color = wrapperColors[Math.floor(Math.random() * wrapperColors.length)];

      wrapper.className = 'confetti-wrapper';
      wrapper.style.left = `${centerX}px`;
      wrapper.style.top = `${centerY}px`;
      wrapper.style.background = `linear-gradient(135deg, ${color}, #FFFFFF55)`;
      wrapper.style.setProperty('--w', `${7 + Math.random() * 7}px`);
      wrapper.style.setProperty('--h', `${4 + Math.random() * 5}px`);
      wrapper.style.setProperty('--tx-mid', `${txMid.toFixed(1)}px`);
      wrapper.style.setProperty('--ty-mid', `${tyMid.toFixed(1)}px`);
      wrapper.style.setProperty('--tx-end', `${txEnd.toFixed(1)}px`);
      wrapper.style.setProperty('--ty-end', `${tyEnd.toFixed(1)}px`);
      wrapper.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 320)}deg`);
      wrapper.style.setProperty('--rot-end', `${Math.round((Math.random() - 0.5) * 720)}deg`);
      wrapper.style.setProperty('--burst-dur', `${dur.toFixed(2)}s`);

      celebrationLayer.appendChild(wrapper);
      window.setTimeout(() => wrapper.remove(), dur * 1000 + 80);
    }
  }

  function popBalloon(balloon) {
    if (balloon.dataset.popped === 'true') return;
    balloon.dataset.popped = 'true';

    const rect = balloon.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Freeze at current position so the pop happens right where tapped
    balloon.style.left = `${rect.left}px`;
    balloon.style.top = `${rect.top}px`;
    balloon.style.bottom = 'auto';
    balloon.classList.add('is-popping');

    playBalloonPopSound();
    spawnWrapperBurst(centerX, centerY);

    window.setTimeout(() => {
      balloon.remove();
    }, 180);
  }

  function launch3DBalloonsAndSparkles() {
    if (!celebrationLayer) return;

    const palette = ['balloon-cherry', 'balloon-burgundy', 'balloon-lavender'];
    const totalBalloons = 22;

    for (let i = 0; i < totalBalloons; i += 1) {
      const balloon = document.createElement('div');
      const colorClass = palette[i % palette.length];
      const width = 56 + Math.random() * 28;
      const height = width * 1.24;
      const leftPercent = 4 + Math.random() * 90;
      const duration = 9.5 + Math.random() * 5.5;
      const delay = Math.random() * 2.4;

      balloon.className = `luxury-balloon ${colorClass}`;
      balloon.setAttribute('role', 'button');
      balloon.setAttribute('aria-label', 'Pop balloon');
      balloon.style.width = `${width}px`;
      balloon.style.height = `${height}px`;
      balloon.style.left = `${leftPercent}%`;
      balloon.style.animationDelay = `${delay}s`;
      balloon.style.setProperty('--float-duration', `${duration}s`);
      balloon.style.setProperty('--sway-mid', `${(Math.random() - 0.5) * 75}px`);
      balloon.style.setProperty('--sway-end', `${(Math.random() - 0.5) * 95}px`);
      balloon.style.setProperty('--tilt-mid', `${(Math.random() - 0.5) * 12}deg`);
      balloon.style.setProperty('--tilt-end', `${(Math.random() - 0.5) * 12}deg`);

      // Curved SVG balloon string
      const stringSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      stringSvg.setAttribute('class', 'balloon-string-svg');
      stringSvg.setAttribute('viewBox', '0 0 18 82');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M9 0 Q14 24 8 46 T10 82');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'rgba(230, 230, 250, 0.58)');
      path.setAttribute('stroke-width', '1.2');
      stringSvg.appendChild(path);
      balloon.appendChild(stringSvg);

      // Tap / Click to blast the balloon!
      balloon.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        popBalloon(balloon);
      });

      celebrationLayer.appendChild(balloon);

      window.setTimeout(() => {
        if (balloon.isConnected) balloon.remove();
      }, (duration + delay + 0.5) * 1000);
    }

    const totalSparkles = 30;
    for (let j = 0; j < totalSparkles; j += 1) {
      const sparkle = document.createElement('span');
      const duration = 3.5 + Math.random() * 3.0;
      const delay = Math.random() * 1.8;

      sparkle.className = 'petal-sparkle';
      sparkle.style.left = `${5 + Math.random() * 90}%`;
      sparkle.style.bottom = `${Math.random() * 25}%`;
      sparkle.style.animationDelay = `${delay}s`;
      sparkle.style.setProperty('--sparkle-duration', `${duration}s`);

      celebrationLayer.appendChild(sparkle);

      window.setTimeout(() => {
        sparkle.remove();
      }, (duration + delay + 0.5) * 1000);
    }
  }

  if (candleTrigger) {
    candleTrigger.addEventListener('click', () => {
      if (candleBlown) return;
      candleBlown = true;

      if (candleFlame) candleFlame.classList.add('extinguished');
      if (flameReflection) flameReflection.classList.add('extinguished');
      if (candleSmoke) candleSmoke.classList.add('rising');
      if (cakeStage) cakeStage.classList.add('is-blown');

      candleTrigger.classList.add('is-extinguished');
      candleTrigger.setAttribute('aria-label', 'Candle blown out');

      if (cakeInstruction) cakeInstruction.classList.add('is-hidden');
      if (wishMessage) wishMessage.classList.add('is-visible');

      launch3DBalloonsAndSparkles();

      window.setTimeout(() => {
        document.body.classList.remove('awaiting-wish');
        if (scrollCue) {
          scrollCue.classList.add('is-visible');
          scrollCue.setAttribute('aria-hidden', 'false');
        }
      }, 1100);
    });
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE 3D TILT EFFECT ON GALLERY & LETTER CARDS
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tiltElements = document.querySelectorAll('.tilt-3d');

  if (!prefersReducedMotion) {
    tiltElements.forEach((el) => {
      const maxTilt = el.classList.contains('letter-card') ? 3.5 : 8;

      const applyTilt = (clientX, clientY) => {
        const rect = el.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width;
        const y = (clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * (maxTilt * 2);
        const rotateX = (0.5 - y) * (maxTilt * 2);
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      };

      const resetTilt = () => {
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      };

      el.addEventListener('mousemove', (e) => applyTilt(e.clientX, e.clientY));
      el.addEventListener('mouseleave', resetTilt);
      el.addEventListener(
        'touchmove',
        (e) => {
          if (e.touches.length > 0) {
            applyTilt(e.touches[0].clientX, e.touches[0].clientY);
          }
        },
        { passive: true }
      );
      el.addEventListener('touchend', resetTilt, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     6. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  }

  /* ------------------------------------------------------------------------
     7. FULL-SCREEN VELVET LIGHTBOX FOR MEMORY GALLERY
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const memoryCards = Array.from(document.querySelectorAll('.memory-card'));
  let currentIndex = 0;

  function showLightboxImage(index) {
    if (!memoryCards.length || !lightboxImg || !lightboxCaption) return;
    currentIndex = (index + memoryCards.length) % memoryCards.length;
    const card = memoryCards[currentIndex];
    const img = card.querySelector('img');
    const caption = card.querySelector('.memory-caption');

    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || 'Full view memory';
    }
    lightboxCaption.textContent = caption ? caption.textContent : '';
  }

  function openLightbox(index) {
    if (!lightbox) return;
    showLightboxImage(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
  document.body.classList.add('awaiting-wish');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
  }

  memoryCards.forEach((card, index) => {
    card.addEventListener('click', () => openLightbox(index));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxImage(currentIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxImage(currentIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showLightboxImage(currentIndex + 1);
  });
})();
