/**
 * ═══════════════════════════════════════════════════════════════
 *  SAMEEKSHYA · 23 — 3D Cinematic Motion Engine
 * ═══════════════════════════════════════════════════════════════
 */

(() => {
  const cfg = BIRTHDAY_CONFIG;
  const STORAGE_KEYS = {
    openedNotes: "sameekshya23_opened_notes",
    wish: "sameekshya23_wish",
    ticketRedeemed: "sameekshya23_ticket_redeemed",
    customPhotos: "sameekshya23_custom_photos",
    cartoonFriends: "sameekshya23_cartoon_friends",
    cartoonStar: "sameekshya23_cartoon_star",
  };

  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch {}
    },
  };

  const haptic = (ms = 14) => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(ms);
    }
  };

  const showToast = (msg) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  /* ────────────────────────────────────────────────────────────
     A. HYDRATE CONFIG
     ──────────────────────────────────────────────────────────── */
  const hydrateConfig = () => {
    document.getElementById("gate-issue-label").textContent = cfg.issueLabel;
    document.getElementById("gate-name").textContent = cfg.recipientName;
    document.getElementById("hero-issue-label").textContent = cfg.issueLabel;
    document.getElementById("hero-edition-label").textContent = cfg.locationStamp;
    document.getElementById("hero-name").textContent = cfg.recipientName;
    document.getElementById("banner-name").textContent = cfg.recipientName;

    if (cfg.heroPhoto) {
      const mainImg = document.getElementById("hero-main-img");
      const bgImg = document.getElementById("hero-bg-img");
      mainImg.src = cfg.heroPhoto;
      bgImg.src = cfg.heroPhoto;
      if (cfg.heroPhotoFocus) mainImg.style.objectPosition = cfg.heroPhotoFocus;
      if (cfg.heroPhotoAlt) mainImg.alt = cfg.heroPhotoAlt;
    }

    // Main Letter
    document.getElementById("letter-date-line").textContent = cfg.mainLetter.dateLine;
    document.getElementById("letter-salutation").textContent = cfg.mainLetter.salutation;
    document.getElementById("letter-body").innerHTML = cfg.mainLetter.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
    document.getElementById("letter-signoff").textContent = `${cfg.senderSignOff}${cfg.senderName ? "," : ""}`;
    const senderEl = document.getElementById("letter-sender");
    if (cfg.senderName) {
      senderEl.textContent = cfg.senderName;
      senderEl.classList.remove("hidden");
    } else {
      senderEl.classList.add("hidden");
    }

    // Ticket
    document.getElementById("ticket-number").textContent = cfg.dateTicket.number;
    document.getElementById("ticket-headline").textContent = cfg.dateTicket.headline;
    document.getElementById("ticket-details").textContent = cfg.dateTicket.details;
    document.getElementById("ticket-validity").textContent = cfg.dateTicket.validity;
    document.getElementById("redeem-ticket-btn").textContent = cfg.dateTicket.redeemText;
    document.getElementById("redeemed-stamp").textContent = cfg.dateTicket.redeemedStamp;
  };

  /* ────────────────────────────────────────────────────────────
     B. AMBIENT 3D BOKEH / GOLDEN DUST MOTES CANVAS
     ──────────────────────────────────────────────────────────── */
  const bokehCanvas = document.getElementById("bokeh-canvas");
  const bCtx = bokehCanvas.getContext("2d");
  let motes = [];

  const resizeBokeh = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bokehCanvas.width = window.innerWidth * dpr;
    bokehCanvas.height = window.innerHeight * dpr;
    bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeBokeh();
  window.addEventListener("resize", resizeBokeh);

  const initMotes = () => {
    const colors = [
      "rgba(217, 181, 125,",
      "rgba(232, 146, 178,",
      "rgba(196, 120, 198,",
      "rgba(255, 232, 210,",
    ];
    motes = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.5 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.35,
      alpha: 0.14 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
    }));
  };
  initMotes();

  const animateBokeh = () => {
    bCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const m of motes) {
      m.x += m.vx;
      m.y += m.vy;
      m.phase += 0.015;
      if (m.y < -16) {
        m.y = window.innerHeight + 16;
        m.x = Math.random() * window.innerWidth;
      }
      if (m.x < -16) m.x = window.innerWidth + 16;
      if (m.x > window.innerWidth + 16) m.x = -16;

      const a = m.alpha * (0.65 + 0.35 * Math.sin(m.phase));
      const g = bCtx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.6);
      g.addColorStop(0, `${m.color}${a})`);
      g.addColorStop(1, `${m.color}0)`);
      bCtx.fillStyle = g;
      bCtx.beginPath();
      bCtx.arc(m.x, m.y, m.r * 2.6, 0, Math.PI * 2);
      bCtx.fill();
    }
    requestAnimationFrame(animateBokeh);
  };
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animateBokeh();
  }

  /* ────────────────────────────────────────────────────────────
     C. CINEMA SCROLL PROGRESS BAR + PARALLAX
     ──────────────────────────────────────────────────────────── */
  const progressBar = document.getElementById("cinema-progress-bar");
  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    // Subtle 3D scroll drift on hero card
    const heroCard = document.getElementById("hero-3d-card");
    if (heroCard && scrollTop < window.innerHeight * 1.1 && !heroCard.dataset.tilting) {
      const y = scrollTop * 0.08;
      const rotX = Math.min(10, scrollTop * 0.014);
      heroCard.style.transform = `translate3d(0, ${y}px, 0) rotateX(${rotX}deg)`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ────────────────────────────────────────────────────────────
     D. INTERACTIVE 3D TILT + LIGHT GLARE (Mouse, Touch & Gyro)
     ──────────────────────────────────────────────────────────── */
  const bind3DTilt = (el, glareEl = null, maxDeg = 12) => {
    if (!el) return;

    const applyTilt = (rx, ry, gx = 50, gy = 30) => {
      el.dataset.tilting = "1";
      el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(10px)`;
      if (glareEl) {
        glareEl.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 246, 228, 0.32), transparent 58%)`;
      }
    };

    const resetTilt = () => {
      delete el.dataset.tilting;
      el.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
      if (glareEl) {
        glareEl.style.background = "radial-gradient(circle at 50% 25%, rgba(255, 244, 224, 0.2), transparent 56%)";
      }
    };

    const handleMove = (clientX, clientY) => {
      const rect = el.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const ry = (px - 0.5) * maxDeg * 2;
      const rx = (0.5 - py) * maxDeg * 1.6;
      applyTilt(rx, ry, px * 100, py * 100);
    };

    el.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse" || e.buttons > 0) {
        handleMove(e.clientX, e.clientY);
      }
    });
    el.addEventListener("pointerleave", resetTilt);
    el.addEventListener("pointerup", resetTilt);
    el.addEventListener("pointercancel", resetTilt);
  };

  bind3DTilt(document.getElementById("envelope-card"), null, 11);
  bind3DTilt(document.getElementById("hero-3d-card"), document.getElementById("hero-glare"), 12);
  bind3DTilt(document.getElementById("vinyl-tilt-card"), null, 6);

  // Subtle mobile gyroscope tilt when supported
  window.addEventListener(
    "deviceorientation",
    (e) => {
      if (e.beta == null || e.gamma == null) return;
      const heroCard = document.getElementById("hero-3d-card");
      const heroGlare = document.getElementById("hero-glare");
      if (!heroCard || document.body.classList.contains("locked")) return;
      const ry = Math.max(-10, Math.min(10, e.gamma * 0.45));
      const rx = Math.max(-8, Math.min(8, (e.beta - 45) * 0.25));
      heroCard.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      if (heroGlare) {
        heroGlare.style.background = `radial-gradient(circle at ${50 + ry * 3}% ${35 + rx * 3}%, rgba(255, 246, 228, 0.28), transparent 58%)`;
      }
    },
    { passive: true }
  );

  /* ────────────────────────────────────────────────────────────
     E. CONFETTI / PETAL BURST CANVAS
     ──────────────────────────────────────────────────────────── */
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let confettiRaf = null;

  const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const launchConfetti = (count = 55, originY = 0.25) => {
    const palette = ["#e27aa3", "#d9b57d", "#f5dec0", "#b84a56", "#a4569e", "#fff4ea"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth * (0.18 + Math.random() * 0.64),
        y: window.innerHeight * originY - Math.random() * 30,
        vx: (Math.random() - 0.5) * 5.6,
        vy: -2.4 - Math.random() * 4.8,
        size: 5 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        color: palette[i % palette.length],
        life: 1,
        decay: 0.0045 + Math.random() * 0.004,
      });
    }
    if (!confettiRaf) animateConfetti();
  };

  const animateConfetti = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.life > 0 && p.y < window.innerHeight + 30);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.11;
      p.vx *= 0.992;
      p.rotation += p.vRot;
      p.life -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.65, p.size * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    confettiRaf = particles.length > 0 ? requestAnimationFrame(animateConfetti) : null;
  };

  /* ────────────────────────────────────────────────────────────
     F. WEB AUDIO MUSIC BOX ENGINE
     ──────────────────────────────────────────────────────────── */
  const musicEngine = (() => {
    let audioCtx = null;
    let isPlaying = false;
    let currentTrack = 0;
    let stepIdx = 0;
    let timer = null;

    const N = {
      _: 0,
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
    };

    const tracks = [
      {
        notes: [
          [N.C4, 0.75], [N.C4, 0.25], [N.D4, 1], [N.C4, 1], [N.F4, 1], [N.E4, 2],
          [N.C4, 0.75], [N.C4, 0.25], [N.D4, 1], [N.C4, 1], [N.G4, 1], [N.F4, 2],
          [N.C4, 0.75], [N.C4, 0.25], [N.C5, 1], [N.A4, 1], [N.F4, 1], [N.E4, 1], [N.D4, 1.8],
          [N.Bb4, 0.75], [N.Bb4, 0.25], [N.A4, 1], [N.F4, 1], [N.G4, 1], [N.F4, 2.5], [N._, 1],
        ],
        wave: "sine",
        harmony: true,
      },
    ];

    const ensureCtx = () => {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    };

    const playTone = (freq, durationSec, wave = "sine", vol = 0.085) => {
      const ac = ensureCtx();
      if (!ac || !freq) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durationSec * 1.45, 0.4));
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + Math.max(durationSec * 1.55, 0.45));
    };

    const chimeWishChord = () => {
      ensureCtx();
      [N.C5, N.E5, N.G5, N.C5 * 1.5].forEach((f, idx) => {
        setTimeout(() => playTone(f, 1.1, "sine", 0.065), idx * 90);
      });
    };

    const tick = () => {
      if (!isPlaying) return;
      const trackCfg = cfg.playlist[currentTrack];
      const seq = tracks[currentTrack];
      const [freq, beats] = seq.notes[stepIdx];
      const beatMs = 60000 / trackCfg.bpm;
      const durSec = (beats * beatMs) / 1000;
      if (freq > 0) {
        playTone(freq, durSec, seq.wave, 0.08);
        if (seq.harmony && stepIdx % 2 === 0) playTone(freq * 0.5, durSec * 1.5, "sine", 0.032);
      }
      stepIdx = (stepIdx + 1) % seq.notes.length;
      timer = setTimeout(tick, beats * beatMs);
    };

    const syncUI = () => {
      const floatingBtn = document.getElementById("audio-toggle-btn");
      const audioLabel = document.getElementById("audio-label");
      const disc = document.getElementById("vinyl-disc");
      const arm = document.getElementById("tonearm");
      const playIcon = document.getElementById("play-icon");
      const pauseIcon = document.getElementById("pause-icon");
      const status = document.getElementById("now-playing-status");
      const t = cfg.playlist[currentTrack];

      document.getElementById("track-title").textContent = t.title;
      document.getElementById("track-note").textContent = t.notes;
      floatingBtn.classList.toggle("is-playing", isPlaying);
      floatingBtn.setAttribute("aria-pressed", String(isPlaying));
      audioLabel.textContent = isPlaying ? "Sound" : "Play";
      disc.classList.toggle("is-spinning", isPlaying);
      arm.classList.toggle("is-active", isPlaying);
      playIcon.classList.toggle("hidden", isPlaying);
      pauseIcon.classList.toggle("hidden", !isPlaying);
      status.textContent = isPlaying ? "NOW PLAYING" : "READY TO PLAY";
      document.querySelectorAll(".track-item").forEach((el, i) => {
        el.classList.toggle("active", i === currentTrack);
      });
    };

    const start = () => {
      if (isPlaying) return;
      ensureCtx();
      isPlaying = true;
      stepIdx = 0;
      syncUI();
      tick();
    };
    const pause = () => {
      isPlaying = false;
      clearTimeout(timer);
      syncUI();
    };
    const toggle = () => (isPlaying ? pause() : start());
    const select = (idx) => {
      currentTrack = (idx + cfg.playlist.length) % cfg.playlist.length;
      stepIdx = 0;
      clearTimeout(timer);
      if (isPlaying) tick();
      syncUI();
    };

    return { start, pause, toggle, select, syncUI, chimeWishChord, getTrack: () => currentTrack };
  })();

  /* ────────────────────────────────────────────────────────────
     G. 3D ENVELOPE OPENING GATE
     ──────────────────────────────────────────────────────────── */
  const envelopeGate = document.getElementById("envelope-gate");
  const envelopeCard = document.getElementById("envelope-card");
  const openSealBtn = document.getElementById("open-seal-btn");
  const startMusicCheck = document.getElementById("start-with-music");

  const openEnvelope = () => {
    if (envelopeCard.classList.contains("is-opening")) return;
    haptic(25);
    envelopeCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    envelopeCard.classList.add("is-opening");

    if (startMusicCheck?.checked) musicEngine.start();

    setTimeout(() => {
      launchConfetti(58, 0.36);
      envelopeGate.classList.add("opened");
      document.body.classList.remove("locked");
      revealObserverCheck();
    }, 760);
  };

  openSealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelope();
  });
  envelopeCard.addEventListener("click", openEnvelope);
  envelopeCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  document.getElementById("replay-envelope-btn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    envelopeCard.classList.remove("is-opening");
    envelopeGate.classList.remove("opened");
    document.body.classList.add("locked");
  });

  /* ────────────────────────────────────────────────────────────
     H. COUNTDOWN & BIRTHDAY DAY MODE
     ──────────────────────────────────────────────────────────── */
  let previewBirthday = false;
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const cdGrid = document.getElementById("countdown-grid");
  const cdStatus = document.getElementById("countdown-status-label");
  const liveBanner = document.getElementById("birthday-live-banner");
  const previewBtn = document.getElementById("preview-birthday-btn");

  const updateCountdown = () => {
    const now = new Date();
    const { year, month, day } = cfg.birthdayDate;
    const target = new Date(year, month, day, 0, 0, 0);
    const isBirthdayDay =
      previewBirthday ||
      (now.getFullYear() === year && now.getMonth() === month && now.getDate() === day);

    if (isBirthdayDay) {
      cdGrid.classList.add("hidden");
      liveBanner.classList.remove("hidden");
      cdStatus.textContent = previewBirthday ? "BIRTHDAY PREVIEW MODE" : "27 DECEMBER 2026";
      previewBtn.textContent = previewBirthday ? "Back to Countdown" : "Live Now";
      document.getElementById("hero-kicker").textContent = "Happy twenty-third birthday,";
      return;
    }

    const diff = target - now;
    if (diff <= 0) {
      cdGrid.classList.add("hidden");
      liveBanner.classList.remove("hidden");
      cdStatus.textContent = "KEEPSAKE FILM · 27 DEC 2026";
      previewBtn.classList.add("hidden");
      return;
    }

    cdGrid.classList.remove("hidden");
    liveBanner.classList.add("hidden");
    cdStatus.textContent = "COUNTING DOWN TO DEC 27";
    previewBtn.textContent = "Preview Birthday Day";
    document.getElementById("hero-kicker").textContent = "Celebrating the twenty-third chapter of";

    cdDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    cdHours.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    cdMins.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    cdSecs.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  };

  previewBtn.addEventListener("click", () => {
    previewBirthday = !previewBirthday;
    haptic(18);
    updateCountdown();
    if (previewBirthday) launchConfetti(65, 0.28);
  });

  document.getElementById("shower-petals-btn").addEventListener("click", () => {
    haptic(16);
    launchConfetti(70, 0.22);
  });

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ────────────────────────────────────────────────────────────
     I. 3D COVERFLOW CINEMA REEL + AUTO-PLAY SLIDESHOW
     ──────────────────────────────────────────────────────────── */
  const stackEl = document.getElementById("polaroid-stack");
  const counterEl = document.getElementById("polaroid-counter");
  const resetPhotoBtn = document.getElementById("reset-photo-btn");
  const sceneDateEl = document.getElementById("reel-scene-date");
  const sceneCaptionEl = document.getElementById("reel-scene-caption");
  const sceneNoteEl = document.getElementById("reel-scene-note");
  const autoplayBtn = document.getElementById("reel-autoplay-btn");
  const reelPlaySvg = document.getElementById("reel-play-svg");
  const reelPauseSvg = document.getElementById("reel-pause-svg");
  const reelPlayLabel = document.getElementById("reel-play-label");

  const customPhotos = storage.get(STORAGE_KEYS.customPhotos, {});
  let activeReel = 0;
  let reelTimer = null;

  const getReelImg = (item) => customPhotos[item.id] || item.image;

  const renderCoverflow = () => {
    stackEl.innerHTML = "";
    const total = cfg.polaroids.length;

    cfg.polaroids.forEach((item, idx) => {
      let rel = idx - activeReel;
      if (rel > total / 2) rel -= total;
      if (rel < -total / 2) rel += total;

      const card = document.createElement("article");
      card.className = `cf-card${rel === 0 ? " is-active" : ""}`;
      card.setAttribute("aria-label", `${item.date}: ${item.caption}`);

      // Compute 3D coverflow transform
      if (rel === 0) {
        card.style.transform = "translate3d(0, 0, 80px) rotateY(0deg) scale(1)";
        card.style.opacity = "1";
        card.style.filter = "brightness(1)";
        card.style.zIndex = "10";
      } else if (Math.abs(rel) === 1) {
        const dir = rel > 0 ? 1 : -1;
        card.style.transform = `translate3d(${dir * 52}%, 14px, -70px) rotateY(${-dir * 32}deg) scale(0.84)`;
        card.style.opacity = "0.78";
        card.style.filter = "brightness(0.68)";
        card.style.zIndex = "6";
      } else {
        const dir = rel > 0 ? 1 : -1;
        card.style.transform = `translate3d(${dir * 86}%, 26px, -160px) rotateY(${-dir * 42}deg) scale(0.68)`;
        card.style.opacity = "0";
        card.style.filter = "brightness(0.5)";
        card.style.zIndex = "1";
      }

      card.innerHTML = `
        <img src="${getReelImg(item)}" alt="${item.caption}" style="object-position: ${item.focus || "50% 25%"};" />
        <span class="cf-card-badge">${String(idx + 1).padStart(2, "0")}</span>
      `;

      if (rel !== 0) {
        card.addEventListener("click", () => {
          haptic(10);
          activeReel = idx;
          renderCoverflow();
        });
      } else {
        // Swipe + subtle drag tilt on active card
        let startX = 0;
        let dx = 0;
        let dragging = false;

        card.addEventListener("pointerdown", (e) => {
          dragging = true;
          startX = e.clientX;
          dx = 0;
          card.classList.add("is-dragging");
          card.setPointerCapture(e.pointerId);
        });
        card.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          dx = e.clientX - startX;
          card.style.transform = `translate3d(${dx}px, 0, 80px) rotateY(${dx * 0.08}deg)`;
        });
        const end = () => {
          if (!dragging) return;
          dragging = false;
          card.classList.remove("is-dragging");
          if (Math.abs(dx) > 58) {
            haptic(12);
            activeReel = dx < 0 ? (activeReel + 1) % total : (activeReel - 1 + total) % total;
          }
          renderCoverflow();
        };
        card.addEventListener("pointerup", end);
        card.addEventListener("pointercancel", end);
      }

      stackEl.appendChild(card);
    });

    const cur = cfg.polaroids[activeReel];
    sceneDateEl.textContent = cur.date;
    sceneCaptionEl.textContent = cur.caption;
    sceneNoteEl.textContent = cur.note || "";
    counterEl.textContent = `${String(activeReel + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    resetPhotoBtn.classList.toggle("hidden", !customPhotos[cur.id]);
  };

  const stopAutoplay = () => {
    clearInterval(reelTimer);
    reelTimer = null;
    autoplayBtn.setAttribute("aria-pressed", "false");
    reelPlaySvg.classList.remove("hidden");
    reelPauseSvg.classList.add("hidden");
    reelPlayLabel.textContent = "Play Reel";
  };

  autoplayBtn.addEventListener("click", () => {
    haptic(14);
    if (reelTimer) {
      stopAutoplay();
    } else {
      autoplayBtn.setAttribute("aria-pressed", "true");
      reelPlaySvg.classList.add("hidden");
      reelPauseSvg.classList.remove("hidden");
      reelPlayLabel.textContent = "Pause Reel";
      reelTimer = setInterval(() => {
        activeReel = (activeReel + 1) % cfg.polaroids.length;
        renderCoverflow();
      }, 2800);
    }
  });

  document.getElementById("prev-polaroid-btn").addEventListener("click", () => {
    stopAutoplay();
    haptic(10);
    activeReel = (activeReel - 1 + cfg.polaroids.length) % cfg.polaroids.length;
    renderCoverflow();
  });

  document.getElementById("next-polaroid-btn").addEventListener("click", () => {
    stopAutoplay();
    haptic(10);
    activeReel = (activeReel + 1) % cfg.polaroids.length;
    renderCoverflow();
  });

  document.getElementById("photo-upload-input").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const curId = cfg.polaroids[activeReel].id;
      customPhotos[curId] = reader.result;
      storage.set(STORAGE_KEYS.customPhotos, customPhotos);
      renderCoverflow();
      showToast("Photo added to this 3D frame ♥");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  resetPhotoBtn.addEventListener("click", () => {
    const curId = cfg.polaroids[activeReel].id;
    delete customPhotos[curId];
    storage.set(STORAGE_KEYS.customPhotos, customPhotos);
    renderCoverflow();
    showToast("Original photo restored");
  });

  renderCoverflow();

  /* ────────────────────────────────────────────────────────────
     J. 23 3D FLIP CARDS
     ──────────────────────────────────────────────────────────── */
  const notesGrid = document.getElementById("notes-grid");
  const progressCount = document.getElementById("notes-progress-count");
  const progressFill = document.getElementById("notes-progress-fill");
  const openedSet = new Set(storage.get(STORAGE_KEYS.openedNotes, []));
  let activeFilter = "all";

  const catLabels = { heart: "Your Heart", habits: "Little Habits", dreams: "For 23" };

  const updateNotesProgress = () => {
    const n = openedSet.size;
    progressCount.textContent = `${n} / ${cfg.twentyThreeNotes.length}`;
    progressFill.style.width = `${(n / cfg.twentyThreeNotes.length) * 100}%`;
  };

  const renderNotes = () => {
    notesGrid.innerHTML = "";
    const filtered = activeFilter === "all"
      ? cfg.twentyThreeNotes
      : cfg.twentyThreeNotes.filter((n) => n.category === activeFilter);

    filtered.forEach((note) => {
      const isOpen = openedSet.has(note.num);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `note-card${isOpen ? " is-open" : ""}`;
      btn.setAttribute("aria-pressed", String(isOpen));
      btn.setAttribute("aria-label", `Note ${note.num}: ${isOpen ? note.title : "tap to flip"}`);
      btn.innerHTML = `
        <div class="note-inner">
          <div class="note-face note-front">
            <span class="note-front-cat">${catLabels[note.category] || note.category}</span>
            <span class="note-front-num">${note.num}</span>
            <span class="note-front-tap">Tap to flip &rarr;</span>
          </div>
          <div class="note-face note-back">
            <div class="note-back-head">
              <h3 class="note-back-title">${note.title}</h3>
              <span class="note-back-num">${note.num}</span>
            </div>
            <p class="note-back-body">${note.body}</p>
          </div>
        </div>
      `;
      btn.addEventListener("click", () => {
        haptic(12);
        const willOpen = !btn.classList.contains("is-open");
        btn.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-pressed", String(willOpen));
        if (willOpen) {
          openedSet.add(note.num);
          storage.set(STORAGE_KEYS.openedNotes, [...openedSet]);
          updateNotesProgress();
          if (openedSet.size === cfg.twentyThreeNotes.length) {
            launchConfetti(60, 0.35);
            showToast("All 23 notes unwrapped — Happy Birthday ♥");
          }
        }
      });
      notesGrid.appendChild(btn);
    });
    updateNotesProgress();
  };

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeFilter = pill.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        const active = p === pill;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      renderNotes();
    });
  });

  document.getElementById("reveal-all-notes-btn").addEventListener("click", () => {
    haptic(16);
    cfg.twentyThreeNotes.forEach((n) => openedSet.add(n.num));
    storage.set(STORAGE_KEYS.openedNotes, [...openedSet]);
    renderNotes();
    launchConfetti(42, 0.4);
  });

  renderNotes();

  /* ────────────────────────────────────────────────────────────
     K0. ANIMATED CARTOON BIRTHDAY VIDEO PLAYER
     ──────────────────────────────────────────────────────────── */
  const ctScreen = document.getElementById("cartoon-screen");
  const ctBigPlay = document.getElementById("ct-big-play");
  const ctPlayBtn = document.getElementById("ct-play-btn");
  const ctPlayIcon = document.getElementById("ct-play-icon");
  const ctPauseIcon = document.getElementById("ct-pause-icon");
  const ctReplayBtn = document.getElementById("ct-replay-btn");
  const ctScrubber = document.getElementById("ct-scrubber");
  const ctTimeEl = document.getElementById("ct-time");
  const ctSubtitle = document.getElementById("ct-subtitle");
  const ctConfettiLayer = document.getElementById("ct-confetti-layer");
  const ctStarFace = document.getElementById("ct-star-face");

  let ctTick = 0; // 0..120 (0.1s per tick => 12.0s cartoon)
  let ctPlaying = false;
  let ctTimer = null;
  let ctLastScene = "intro";

  const spawnCartoonConfetti = () => {
    ctConfettiLayer.innerHTML = "";
    const palette = ["#e27aa3", "#f3d398", "#a4569e", "#639891", "#ff8fa3", "#fff5e8"];
    for (let i = 0; i < 36; i++) {
      const d = document.createElement("span");
      d.className = "ct-confetti-dot";
      d.style.left = `${Math.random() * 98}%`;
      d.style.background = palette[i % palette.length];
      d.style.setProperty("--fall-dur", `${1.7 + Math.random() * 1.4}s`);
      d.style.animationDelay = `${Math.random() * 0.6}s`;
      ctConfettiLayer.appendChild(d);
    }
  };

  const applyCartoonFrame = (tick) => {
    const sec = tick / 10;
    ctScrubber.value = String(tick);
    ctTimeEl.textContent = `0:${String(Math.floor(sec)).padStart(2, "0")}`;

    let scene = "intro";
    let sub = "All your favorite people gathered for your 23rd!";
    if (sec >= 4 && sec < 7) {
      scene = "breath";
      sub = "Close your eyes and make the biggest wish, Sameekshya…";
    } else if (sec >= 7 && sec < 9) {
      scene = "blow";
      sub = "WHOOOOSH! All candles blown out!";
    } else if (sec >= 9) {
      scene = "cheer";
      sub = "Happy 23rd Birthday, Sameekshya! Cheers!";
    }

    ctScreen.dataset.scene = scene;
    ctSubtitle.textContent = sub;

    if (scene !== ctLastScene) {
      if (scene === "blow") {
        musicEngine.chimeWishChord();
        haptic(20);
      } else if (scene === "cheer") {
        spawnCartoonConfetti();
        haptic(18);
      }
      ctLastScene = scene;
    }
  };

  const syncCartoonButtons = () => {
    ctScreen.classList.toggle("is-playing", ctPlaying);
    if (ctPlaying || ctTick > 0) ctScreen.classList.add("has-started");
    ctPlayIcon.classList.toggle("hidden", ctPlaying);
    ctPauseIcon.classList.toggle("hidden", !ctPlaying);
  };

  const pauseCartoon = () => {
    ctPlaying = false;
    clearInterval(ctTimer);
    ctTimer = null;
    syncCartoonButtons();
  };

  const playCartoon = () => {
    if (ctTick >= 120) {
      ctTick = 0;
      ctLastScene = "none";
      ctConfettiLayer.innerHTML = "";
    }
    ctPlaying = true;
    musicEngine.start();
    syncCartoonButtons();
    applyCartoonFrame(ctTick);
    ctTimer = setInterval(() => {
      ctTick += 1;
      applyCartoonFrame(ctTick);
      if (ctTick >= 120) {
        pauseCartoon();
      }
    }, 100);
  };

  const toggleCartoon = () => (ctPlaying ? pauseCartoon() : playCartoon());

  ctBigPlay.addEventListener("click", toggleCartoon);
  ctPlayBtn.addEventListener("click", toggleCartoon);
  ctReplayBtn.addEventListener("click", () => {
    pauseCartoon();
    ctTick = 0;
    ctLastScene = "none";
    ctConfettiLayer.innerHTML = "";
    playCartoon();
  });
  ctScrubber.addEventListener("input", () => {
    ctTick = Number(ctScrubber.value);
    ctScreen.classList.toggle("has-started", ctTick > 0);
    applyCartoonFrame(ctTick);
  });

  // Restore saved cartoon faces (Sameekshya + up to 4 friends!)
  const friendImgs = [...document.querySelectorAll(".ct-friend")];
  const savedStar = storage.get(STORAGE_KEYS.cartoonStar, "");
  if (savedStar) ctStarFace.src = savedStar;

  let savedFriends = storage.get(STORAGE_KEYS.cartoonFriends, []);
  const applyFriendFaces = () => {
    friendImgs.forEach((charEl, idx) => {
      const img = charEl.querySelector(".ct-friend-photo");
      const faceSvg = charEl.querySelector(".ct-face-svg");
      if (savedFriends[idx]) {
        img.src = savedFriends[idx];
        img.classList.remove("hidden");
        faceSvg.classList.add("hidden");
      } else {
        img.classList.add("hidden");
        faceSvg.classList.remove("hidden");
      }
    });
  };
  applyFriendFaces();

  let friendUploadIdx = savedFriends.length % 4;
  document.getElementById("ct-friend-upload").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const slot = friendUploadIdx;
      savedFriends[slot] = reader.result;
      friendUploadIdx = (friendUploadIdx + 1) % 4;
      storage.set(STORAGE_KEYS.cartoonFriends, savedFriends);
      applyFriendFaces();
      showToast(`Friend ${slot + 1} face added to the cartoon! ♥`);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  document.getElementById("ct-star-upload").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      ctStarFace.src = reader.result;
      storage.set(STORAGE_KEYS.cartoonStar, reader.result);
      showToast("Cartoon star face updated! ♥");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  /* ────────────────────────────────────────────────────────────
     K. MIDNIGHT CAKE, MIC BLOW & WISH VAULT
     ──────────────────────────────────────────────────────────── */
  const starWrap = document.getElementById("midnight-stars");
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("span");
    s.className = "star-dot";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.setProperty("--dur", `${2.5 + Math.random() * 4}s`);
    s.style.animationDelay = `${Math.random() * 3}s`;
    starWrap.appendChild(s);
  }

  const candles = [...document.querySelectorAll("#candles-row .candle")];
  const candlesStatus = document.getElementById("candles-status");
  const halo = document.getElementById("candlelight-halo");
  const breathFill = document.getElementById("breath-meter-fill");
  const micBtn = document.getElementById("mic-blow-btn");
  const tapBlowBtn = document.getElementById("tap-blow-btn");
  const relightBtn = document.getElementById("relight-btn");
  const wishVault = document.getElementById("wish-vault");
  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const savedWishCard = document.getElementById("saved-wish-card");
  const savedWishText = document.getElementById("saved-wish-text");

  let micStream = null;
  let micRaf = null;

  const stopMic = () => {
    cancelAnimationFrame(micRaf);
    micRaf = null;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    micBtn.classList.remove("listening");
    breathFill.style.width = "0%";
  };

  const updateCandlesUI = () => {
    const lit = candles.filter((c) => !c.classList.contains("out")).length;
    halo.style.opacity = String(lit / candles.length);

    if (lit === 0) {
      candlesStatus.textContent = "MAKE A WISH, SAMEEKSHYA";
      relightBtn.classList.remove("hidden");
      stopMic();
      musicEngine.chimeWishChord();
      launchConfetti(85, 0.35);
      wishVault.classList.remove("hidden");
      setTimeout(() => wishVault.scrollIntoView({ behavior: "smooth", block: "nearest" }), 350);
    } else {
      candlesStatus.textContent = `${lit} / ${candles.length} CANDLES LIT`;
      relightBtn.classList.add("hidden");
    }
  };

  const extinguishNext = () => {
    const lit = candles.filter((c) => !c.classList.contains("out"));
    if (!lit.length) return;
    const pick = lit.length > 1 && lit[0].dataset.index !== "2" ? lit[0] : lit[lit.length - 1];
    pick.classList.add("out");
    haptic(18);
    updateCandlesUI();
  };

  tapBlowBtn.addEventListener("click", extinguishNext);
  relightBtn.addEventListener("click", () => {
    haptic(12);
    candles.forEach((c) => c.classList.remove("out"));
    updateCandlesUI();
  });

  micBtn.addEventListener("click", async () => {
    if (micStream) return stopMic();
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Microphone unavailable here — use Tap to Blow!");
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const src = ac.createMediaStreamSource(micStream);
      const analyser = ac.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      micBtn.classList.add("listening");
      showToast("Blow gently toward your phone mic");

      let lastBlow = 0;
      const listen = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
        breathFill.style.width = `${Math.min(100, Math.round((avg / 65) * 100))}%`;
        const now = performance.now();
        if (avg > 34 && now - lastBlow > 360) {
          lastBlow = now;
          extinguishNext();
        }
        if (candles.some((c) => !c.classList.contains("out"))) {
          micRaf = requestAnimationFrame(listen);
        } else {
          ac.close();
          stopMic();
        }
      };
      listen();
    } catch {
      showToast("Mic blocked — use Tap to Blow instead ♥");
    }
  });

  const renderSavedWish = () => {
    const saved = storage.get(STORAGE_KEYS.wish, "");
    if (saved) {
      wishForm.classList.add("hidden");
      savedWishCard.classList.remove("hidden");
      savedWishText.textContent = `“${saved}”`;
    } else {
      wishForm.classList.remove("hidden");
      savedWishCard.classList.add("hidden");
    }
  };
  renderSavedWish();

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = wishInput.value.trim();
    if (!val) return showToast("Write your secret wish first");
    storage.set(STORAGE_KEYS.wish, val);
    haptic(20);
    renderSavedWish();
    launchConfetti(45, 0.5);
    showToast("Your wish is safely sealed for 23 ♥");
  });

  document.getElementById("edit-wish-btn").addEventListener("click", () => {
    wishInput.value = storage.get(STORAGE_KEYS.wish, "");
    wishForm.classList.remove("hidden");
    savedWishCard.classList.add("hidden");
    wishInput.focus();
  });

  /* ────────────────────────────────────────────────────────────
     L. VINYL TRACKLIST & CONTROLS
     ──────────────────────────────────────────────────────────── */
  const tracklistEl = document.getElementById("tracklist");
  cfg.playlist.forEach((t, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "track-item";
    btn.innerHTML = `
      <div>
        <span class="track-item-title">${t.title}</span>
        <span class="track-item-artist">${t.artist}</span>
      </div>
      <span class="mono-tag">${t.duration}</span>
    `;
    btn.addEventListener("click", () => {
      haptic(10);
      if (musicEngine.getTrack() === i) {
        musicEngine.toggle();
      } else {
        musicEngine.select(i);
        musicEngine.start();
      }
    });
    li.appendChild(btn);
    tracklistEl.appendChild(li);
  });

  document.getElementById("audio-toggle-btn").addEventListener("click", () => {
    haptic(10);
    musicEngine.toggle();
  });
  document.getElementById("vinyl-play-btn").addEventListener("click", () => {
    haptic(12);
    musicEngine.toggle();
  });
  musicEngine.syncUI();

  /* ────────────────────────────────────────────────────────────
     M. "OPEN WHEN" SEALED ENVELOPES & MODAL
     ──────────────────────────────────────────────────────────── */
  const miniGrid = document.getElementById("mini-envelopes-grid");
  const modal = document.getElementById("letter-modal");

  const openLetterModal = (letter) => {
    haptic(14);
    document.getElementById("modal-letter-tag").textContent = letter.tag;
    document.getElementById("modal-letter-title").textContent = letter.title;
    document.getElementById("modal-greeting").textContent = letter.greeting;
    document.getElementById("modal-paragraphs").innerHTML = letter.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
    document.getElementById("modal-closing").textContent = letter.closing;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLetterModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  cfg.openWhenLetters.forEach((letter) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-envelope";
    btn.innerHTML = `
      <div class="mini-env-top">
        <span class="mono-tag">${letter.tag}</span>
        <span class="mini-wax" aria-hidden="true">♥</span>
      </div>
      <div>
        <h3 class="mini-env-title">${letter.title}</h3>
        <p class="mini-env-sub">${letter.subtitle}</p>
      </div>
    `;
    btn.addEventListener("click", () => openLetterModal(letter));
    miniGrid.appendChild(btn);
  });

  document.getElementById("modal-backdrop").addEventListener("click", closeLetterModal);
  document.getElementById("modal-close-btn").addEventListener("click", closeLetterModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeLetterModal();
  });

  /* ────────────────────────────────────────────────────────────
     N. REDEEMABLE DATE TICKET (Synced AFTER hydrateConfig!)
     ──────────────────────────────────────────────────────────── */
  const ticketEl = document.getElementById("date-ticket");
  const redeemBtn = document.getElementById("redeem-ticket-btn");

  const syncTicketState = () => {
    const isClaimed = storage.get(STORAGE_KEYS.ticketRedeemed, false);
    ticketEl.classList.toggle("is-redeemed", isClaimed);
    redeemBtn.disabled = isClaimed;
    redeemBtn.textContent = isClaimed ? "Claimed ♥" : cfg.dateTicket.redeemText;
  };

  redeemBtn.addEventListener("click", () => {
    haptic(25);
    storage.set(STORAGE_KEYS.ticketRedeemed, true);
    syncTicketState();
    launchConfetti(60, 0.55);
    showToast("Date pass claimed — screenshot this and send it to me ♥");
  });

  /* ────────────────────────────────────────────────────────────
     O. 3D SCROLL REVEAL OBSERVER
     ──────────────────────────────────────────────────────────── */
  const revealObserverCheck = () => {
    const items = document.querySelectorAll(".reveal-3d");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
  };

  hydrateConfig();
  syncTicketState();
  revealObserverCheck();
})();
