/* ===================================================
   Web Audio Synthesizer, Instrumental Background Music,
   Custom Audio & Voice Prompts
   =================================================== */

(function () {
  let audioCtx = null;
  let activeAudioEl = null;

  function ensureContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playNote(freq, startOffset, duration, type = 'sine', gainPeak = 0.2) {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  /* ===================================================
     Instrumental Background Music Engine (No Words!)
     7 Custom Melodies: general + 6 per-timer themes
     =================================================== */
  const NOTE_FREQ = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0, Bb5: 932.33, B5: 987.77,
    C6: 1046.5, D6: 1174.66, E6: 1318.51,
  };

  // Each track has 32 eighth-note steps: melody (m) and warm bass/pad (b)
  const BG_TRACKS = {
    // 🎶 Gentle happy music-box melody for general / idle
    general: {
      name: 'מנגינה כללית שמחה',
      bpm: 102,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.08,
      filterHz: 2200,
      m: [
        'C5', null, 'E5', null, 'G5', null, 'E5', 'D5',
        'C5', null, 'D5', null, 'E5', null, null, null,
        'F5', null, 'A5', null, 'G5', null, 'E5', null,
        'D5', null, 'E5', 'D5', 'C5', null, null, null,
      ],
      b: [
        'C3', null, null, null, 'G3', null, null, null,
        'A3', null, null, null, 'E3', null, null, null,
        'F3', null, null, null, 'C3', null, null, null,
        'G3', null, null, null, 'C3', null, null, null,
      ],
    },

    // 🌈 Magic Ring: Sparkling celesta fairytale melody (G major)
    ring: {
      name: 'תיבת נגינה קסומה',
      bpm: 112,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.15,
      bassGain: 0.075,
      filterHz: 2600,
      m: [
        'G5', null, 'B5', 'D6', 'B5', null, 'A5', null,
        'G5', 'A5', 'B5', null, 'D5', null, null, null,
        'E5', null, 'G5', 'B5', 'A5', null, 'Fs5', null,
        'G5', null, 'D5', 'B4', 'G4', null, null, null,
      ],
      b: [
        'G3', null, null, null, 'D3', null, null, null,
        'E3', null, null, null, 'B3', null, null, null,
        'C3', null, null, null, 'D3', null, null, null,
        'G3', null, null, null, 'G3', null, null, null,
      ],
    },

    // 🏁 Journey Race: Upbeat bouncy adventure race melody (C major)
    journey: {
      name: 'מנגינת מרוץ והרפתקה',
      bpm: 136,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.1,
      filterHz: 2400,
      m: [
        'C5', 'E5', 'G5', null, 'A5', 'G5', 'E5', null,
        'F5', 'G5', 'A5', null, 'G5', null, 'E5', null,
        'D5', 'F5', 'A5', null, 'G5', 'F5', 'E5', 'D5',
        'E5', 'G5', 'C6', null, 'G5', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'D3', null, 'A3', null, 'G3', null, 'D3', null,
        'C3', null, 'G3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // ✨ Surprise Reveal: Curious playful pizzicato & chimes (F major)
    reveal: {
      name: 'מנגינת הפתעה ומסתורין',
      bpm: 108,
      leadType: 'triangle',
      bassType: 'sine',
      leadGain: 0.15,
      bassGain: 0.08,
      filterHz: 2100,
      staccato: true,
      m: [
        'F5', null, 'A5', null, 'G5', null, 'C5', null,
        'D5', null, 'F5', null, 'E5', null, null, null,
        'F5', null, 'A5', 'Bb5', 'A5', null, 'G5', null,
        'E5', null, 'G5', null, 'F5', null, null, null,
      ],
      b: [
        'F3', null, null, 'C3', 'F3', null, null, null,
        'D3', null, null, 'A3', 'C3', null, null, null,
        'Bb4', null, null, null, 'F3', null, null, null,
        'C3', null, null, 'G3', 'F3', null, null, null,
      ],
    },

    // 🎈 Balloon Pop Party: Cheerful bouncy carnival marimba (F major)
    balloons: {
      name: 'מנגינת מסיבת בלונים',
      bpm: 126,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.095,
      filterHz: 2400,
      m: [
        'F5', 'G5', 'A5', null, 'C6', null, 'A5', null,
        'Bb5', 'A5', 'G5', null, 'A5', null, 'F5', null,
        'G5', 'A5', 'Bb5', null, 'A5', 'G5', 'F5', null,
        'G5', null, 'C5', null, 'F5', null, null, null,
      ],
      b: [
        'F3', null, 'C3', null, 'F3', null, 'C3', null,
        'G3', null, 'C3', null, 'F3', null, 'C3', null,
        'C3', null, 'G3', null, 'F3', null, 'D3', null,
        'C3', null, 'G3', null, 'F3', null, null, null,
      ],
    },

    // 🌻 Growing Flower: Calm sunny pentatonic garden melody (D major)
    garden: {
      name: 'מנגינת גינה רגועה ושמשית',
      bpm: 90,
      leadType: 'sine',
      bassType: 'sine',
      leadGain: 0.14,
      bassGain: 0.08,
      filterHz: 1850,
      m: [
        'D5', null, 'Fs5', null, 'A5', null, 'Fs5', null,
        'E5', null, 'D5', null, 'B4', null, null, null,
        'D5', null, 'E5', 'Fs5', 'A5', null, 'B5', null,
        'A5', null, 'Fs5', null, 'D5', null, null, null,
      ],
      b: [
        'D3', null, null, null, 'A3', null, null, null,
        'G3', null, null, null, 'D3', null, null, null,
        'B3', null, null, null, 'G3', null, null, null,
        'A3', null, null, null, 'D3', null, null, null,
      ],
    },

    // 🚀 Rocket Launch: Dreamy shimmering space synth arpeggio
    rocket: {
      name: 'מנגינת חלל וכוכבים',
      bpm: 114,
      leadType: 'triangle',
      bassType: 'sine',
      leadGain: 0.14,
      bassGain: 0.09,
      filterHz: 2500,
      m: [
        'A4', 'C5', 'E5', 'A5', 'G5', 'E5', 'C5', 'E5',
        'F4', 'A4', 'C5', 'F5', 'E5', 'C5', 'A4', 'C5',
        'G4', 'B4', 'D5', 'G5', 'A5', 'G5', 'D5', 'B4',
        'E5', 'G5', 'C6', 'G5', 'E5', null, null, null,
      ],
      b: [
        'A3', null, null, null, 'E3', null, null, null,
        'F3', null, null, null, 'C3', null, null, null,
        'G3', null, null, null, 'D3', null, null, null,
        'C3', null, null, null, 'G3', null, null, null,
      ],
    },

    // 🤸 Guy on the Roof: Fast playful cartoon hurry-up chase melody!
    roof: {
      name: 'מנגינת מרדף זריזה לגג',
      bpm: 146,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.1,
      filterHz: 2500,
      staccato: true,
      m: [
        'E5', 'G5', 'A5', 'G5', 'E5', 'D5', 'C5', 'D5',
        'E5', 'G5', 'C6', null, 'A5', 'G5', 'E5', null,
        'F5', 'A5', 'G5', 'F5', 'E5', 'G5', 'F5', 'E5',
        'D5', 'E5', 'F5', 'G5', 'C5', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'A3', null, 'E3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'G3', null, 'D3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🍦 Ice Cream Wobble: Silly cheerful ice-cream-truck rush melody!
    icecream: {
      name: 'מנגינת אוטו גלידה מצחיקה',
      bpm: 138,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.09,
      filterHz: 2600,
      staccato: true,
      m: [
        'G5', 'E5', 'C5', 'E5', 'G5', null, 'A5', 'G5',
        'F5', 'D5', 'B4', 'D5', 'F5', null, 'G5', 'F5',
        'E5', 'G5', 'C6', 'B5', 'A5', 'G5', 'F5', 'E5',
        'D5', 'F5', 'B5', 'G5', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'G3', null, 'D3', null, 'G3', null, 'D3', null,
        'C3', null, 'E3', null, 'F3', null, 'C3', null,
        'G3', null, 'D3', null, 'C3', null, 'G3', null,
      ],
    },

    // 🍪 Sneaky Monkey: Cheeky bouncy jungle tiptoe melody!
    monkey: {
      name: 'מנגינת קוף שובב בג׳ונגל',
      bpm: 142,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.1,
      filterHz: 2300,
      staccato: true,
      m: [
        'D5', null, 'F5', 'A5', 'G5', null, 'F5', 'E5',
        'D5', 'E5', 'F5', 'G5', 'A5', null, null, null,
        'Bb5', null, 'A5', 'G5', 'F5', null, 'E5', 'D5',
        'E5', 'G5', 'A5', 'E5', 'D5', null, null, null,
      ],
      b: [
        'D3', null, 'A3', null, 'D3', null, 'A3', null,
        'D3', null, 'F3', null, 'A3', null, 'D3', null,
        'G3', null, 'D3', null, 'F3', null, 'C3', null,
        'A3', null, 'E3', null, 'D3', 'A3', 'D3', null,
      ],
    },

    // 🫧 Giant Bubble: Bubbly, shimmering, exciting hurry-up pop melody!
    bubble: {
      name: 'מנגינת בועות קסומה וזריזה',
      bpm: 132,
      leadType: 'sine',
      bassType: 'sine',
      leadGain: 0.16,
      bassGain: 0.085,
      filterHz: 2800,
      m: [
        'C5', 'D5', 'E5', 'G5', 'C6', null, 'G5', null,
        'A5', 'G5', 'E5', 'D5', 'E5', null, 'C5', null,
        'F5', 'G5', 'A5', 'C6', 'D6', null, 'C6', 'A5',
        'G5', 'A5', 'B5', 'D6', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'E3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'F3', null, 'A3', null, 'G3', null, 'D3', null,
        'G3', null, 'B3', null, 'C3', null, null, null,
      ],
    },

    // 🎪 Tightrope Walker: Playful circus suspense & hurry-up march!
    tightrope: {
      name: 'מנגינת קרקס מותחת לחבל הדק',
      bpm: 142,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.1,
      filterHz: 2500,
      staccato: true,
      m: [
        'G5', 'Fs5', 'G5', 'E5', 'C5', 'E5', 'G5', null,
        'A5', 'G5', 'F5', 'D5', 'B4', 'D5', 'G5', null,
        'C6', 'B5', 'A5', 'G5', 'F5', 'E5', 'D5', 'E5',
        'F5', 'G5', 'A5', 'B5', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'G3', null, 'D3', null, 'G3', null, 'D3', null,
        'C3', null, 'F3', null, 'G3', null, 'C3', null,
        'F3', null, 'G3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🌋 Lava Bridge: Exciting cartoon adventure hurry-up beat!
    bridge: {
      name: 'מנגינת הרפתקה זריזה לגשר הלבה',
      bpm: 150,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.11,
      filterHz: 2400,
      staccato: true,
      m: [
        'A5', 'E5', 'A5', 'C6', 'B5', 'A5', 'G5', 'E5',
        'F5', 'A5', 'G5', 'F5', 'E5', null, 'E5', null,
        'D5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5',
        'E5', 'G5', 'B5', 'G5', 'A5', null, null, null,
      ],
      b: [
        'A3', null, 'E3', null, 'A3', null, 'E3', null,
        'F3', null, 'C3', null, 'E3', null, 'B3', null,
        'D3', null, 'A3', null, 'F3', null, 'C3', null,
        'E3', null, 'G3', null, 'A3', 'E3', 'A3', null,
      ],
    },

    // 🪨 Rolling Boulder: Fast funny sprint chase melody!
    boulder: {
      name: 'מנגינת ריצה מהירה מהסלע',
      bpm: 156,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.11,
      filterHz: 2550,
      staccato: true,
      m: [
        'G5', 'A5', 'G5', 'F5', 'E5', 'F5', 'G5', 'C6',
        'A5', 'G5', 'F5', 'E5', 'D5', null, 'G5', null,
        'E5', 'G5', 'A5', 'C6', 'B5', 'A5', 'G5', 'F5',
        'E5', 'D5', 'E5', 'G5', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'G3', null, 'D3', null,
        'C3', null, 'F3', null, 'G3', null, 'D3', null,
        'C3', null, 'G3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🦈 Shark Boat: Playful cheeky ocean jaws-meets-surf bounce!
    shark: {
      name: 'מנגינת כריש שובב בים',
      bpm: 138,
      leadType: 'triangle',
      bassType: 'sine',
      leadGain: 0.16,
      bassGain: 0.11,
      filterHz: 2200,
      staccato: true,
      m: [
        'E4', 'F4', null, null, 'E4', 'F4', null, null,
        'E5', 'G5', 'A5', 'G5', 'E5', null, 'C5', null,
        'E4', 'F4', 'E4', 'F4', 'G5', 'A5', 'C6', null,
        'B5', 'A5', 'G5', 'E5', 'C5', null, null, null,
      ],
      b: [
        'E3', 'F3', null, null, 'E3', 'F3', null, null,
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'E3', 'F3', 'E3', 'F3', 'C3', null, 'G3', null,
        'G3', null, 'D3', null, 'C3', null, null, null,
      ],
    },

    // 🎂 Wobbling Birthday Cake: Silly cartoon party-hurry waltz/march!
    cake: {
      name: 'מנגינת מסיבת עוגה קופצנית',
      bpm: 140,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.095,
      filterHz: 2600,
      staccato: true,
      m: [
        'C5', 'C5', 'D5', null, 'C5', null, 'F5', null,
        'E5', null, 'G5', 'A5', 'G5', null, 'E5', null,
        'C5', 'C5', 'D5', null, 'C5', null, 'G5', null,
        'F5', 'E5', 'D5', 'E5', 'C5', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'F3', null,
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'F3', null, 'G3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🐉 Sneezing Dragon: Medieval playful bouncy dragon quest!
    dragon: {
      name: 'מנגינת דרקון שובב באגדה',
      bpm: 136,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.1,
      filterHz: 2300,
      staccato: true,
      m: [
        'D5', 'F5', 'A5', null, 'G5', 'F5', 'E5', 'D5',
        'C5', 'E5', 'G5', null, 'F5', 'E5', 'D5', null,
        'A5', 'G5', 'F5', 'E5', 'D5', 'F5', 'A5', 'C6',
        'Bb5', 'A5', 'G5', 'E5', 'D5', null, null, null,
      ],
      b: [
        'D3', null, 'A3', null, 'D3', null, 'A3', null,
        'C3', null, 'G3', null, 'D3', null, 'A3', null,
        'F3', null, 'C3', null, 'D3', null, 'A3', null,
        'G3', null, 'A3', null, 'D3', null, null, null,
      ],
    },

    // ⛄ Melting Snowman: Sparkling winter jingle rush!
    snowman: {
      name: 'מנגינת שלג וחורף זריזה',
      bpm: 134,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.085,
      filterHz: 2800,
      m: [
        'E5', 'E5', 'E5', null, 'E5', 'E5', 'E5', null,
        'E5', 'G5', 'C5', 'D5', 'E5', null, null, null,
        'F5', 'F5', 'F5', 'F5', 'F5', 'E5', 'E5', 'E5',
        'E5', 'D5', 'D5', 'E5', 'D5', null, 'G5', null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'D3', null, 'G3', null, 'G3', null, 'G3', null,
      ],
    },

    // 🦖 Chasing T-Rex: Stompy hilarious dino sprint!
    trex: {
      name: 'מנגינת צעדי דינוזאור מצחיקה',
      bpm: 148,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.12,
      filterHz: 2200,
      staccato: true,
      m: [
        'G4', 'C5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5',
        'F4', 'A4', 'C5', 'F5', 'E5', 'D5', 'C5', null,
        'G4', 'B4', 'D5', 'G5', 'A5', 'G5', 'F5', 'D5',
        'E5', 'G5', 'C6', 'G5', 'C5', null, null, null,
      ],
      b: [
        'C3', null, 'C3', null, 'G3', null, 'C3', null,
        'F3', null, 'F3', null, 'C3', null, 'G3', null,
        'G3', null, 'G3', null, 'D3', null, 'G3', null,
        'C3', null, 'G3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🛸 UFO Sheep Disco: Quirky fun cosmic disco boogie!
    ufo: {
      name: 'מנגינת חללית ודיסקו כבשה',
      bpm: 128,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.1,
      filterHz: 2700,
      m: [
        'A5', 'G5', 'E5', 'C5', 'D5', 'E5', 'G5', null,
        'A5', 'C6', 'B5', 'A5', 'G5', null, 'E5', null,
        'F5', 'A5', 'G5', 'F5', 'E5', 'G5', 'F5', 'E5',
        'D5', 'E5', 'G5', 'B5', 'A5', null, null, null,
      ],
      b: [
        'A3', null, 'E3', null, 'A3', null, 'E3', null,
        'F3', null, 'C3', null, 'G3', null, 'D3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'E3', null, 'G3', null, 'A3', null, 'E3', null,
      ],
    },

    // 🚂 Speeding Train: Chugga-chugga bouncy rail adventure!
    train: {
      name: 'מנגינת רכבת דוהרת',
      bpm: 152,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.11,
      filterHz: 2400,
      staccato: true,
      m: [
        'C5', 'C5', 'E5', 'G5', 'C6', 'G5', 'E5', 'G5',
        'F5', 'F5', 'A5', 'G5', 'E5', 'D5', 'C5', null,
        'D5', 'D5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5',
        'E5', 'G5', 'C6', null, 'C6', null, null, null,
      ],
      b: [
        'C3', 'G3', 'C3', 'G3', 'C3', 'G3', 'C3', 'G3',
        'F3', 'C3', 'F3', 'C3', 'C3', 'G3', 'C3', null,
        'D3', 'A3', 'D3', 'A3', 'G3', 'D3', 'G3', 'D3',
        'C3', 'G3', 'C3', 'G3', 'C3', null, null, null,
      ],
    },

    // 🐝 Bear & Bees: Playful fast buzzing flight of the bumblebee-style bounce!
    bee: {
      name: 'מנגינת דבורים זמזמנית ומצחיקה',
      bpm: 150,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.095,
      filterHz: 2700,
      staccato: true,
      m: [
        'G5', 'Fs5', 'G5', 'A5', 'G5', 'Fs5', 'E5', 'D5',
        'E5', 'F5', 'G5', 'A5', 'G5', null, 'E5', null,
        'A5', 'G5', 'F5', 'E5', 'D5', 'E5', 'F5', 'G5',
        'E5', 'D5', 'C5', 'E5', 'G5', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'D3', null, 'A3', null, 'G3', null, 'D3', null,
        'C3', null, 'G3', null, 'C3', null, null, null,
      ],
    },

    // 🐙 Octopus & Diver: Bubbly underwater playful mystery!
    octopus: {
      name: 'מנגינת מעמקי הים והתמנון',
      bpm: 122,
      leadType: 'sine',
      bassType: 'sine',
      leadGain: 0.16,
      bassGain: 0.095,
      filterHz: 2100,
      m: [
        'E5', null, 'G5', 'A5', 'B5', null, 'G5', null,
        'A5', 'G5', 'E5', 'D5', 'E5', null, null, null,
        'C5', null, 'E5', 'G5', 'A5', null, 'G5', 'E5',
        'D5', null, 'F5', 'E5', 'C5', null, null, null,
      ],
      b: [
        'A3', null, 'E3', null, 'A3', null, 'E3', null,
        'F3', null, 'C3', null, 'E3', null, 'B3', null,
        'C3', null, 'G3', null, 'F3', null, 'C3', null,
        'G3', null, 'D3', null, 'C3', null, null, null,
      ],
    },

    // 🧙‍♂️ Bubbling Cauldron: Mischievous magic spell melody!
    potion: {
      name: 'מנגינת קסמים ושיקוי מבעבע',
      bpm: 134,
      leadType: 'triangle',
      bassType: 'sine',
      leadGain: 0.16,
      bassGain: 0.1,
      filterHz: 2500,
      staccato: true,
      m: [
        'A5', 'E5', 'C5', 'E5', 'A5', null, 'B5', 'C6',
        'B5', 'A5', 'G5', 'Fs5', 'G5', null, 'E5', null,
        'F5', 'A5', 'C6', 'A5', 'E5', 'G5', 'B5', 'G5',
        'A5', 'E5', 'C5', 'E5', 'A5', null, null, null,
      ],
      b: [
        'A3', null, 'E3', null, 'A3', null, 'E3', null,
        'G3', null, 'D3', null, 'E3', null, 'B3', null,
        'F3', null, 'C3', null, 'E3', null, 'B3', null,
        'A3', null, 'E3', null, 'A3', null, null, null,
      ],
    },

    // 🍕 Pizza Scooter: Speedy Italian tarantella-inspired fun rush!
    pizza: {
      name: 'מנגינת שליח פיצה זריז',
      bpm: 154,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.1,
      filterHz: 2600,
      staccato: true,
      m: [
        'E5', 'F5', 'G5', 'A5', 'G5', 'F5', 'E5', 'D5',
        'C5', 'E5', 'G5', 'C6', 'G5', null, 'E5', null,
        'F5', 'A5', 'G5', 'F5', 'E5', 'G5', 'F5', 'E5',
        'D5', 'F5', 'A5', 'G5', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'G3', null, 'D3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🏠 Flying Balloon House: Whimsical uplifting sky waltz!
    house: {
      name: 'מנגינת הבית המעופף בשמיים',
      bpm: 118,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.085,
      filterHz: 2500,
      m: [
        'C5', null, 'E5', 'G5', 'C6', null, 'B5', 'A5',
        'G5', null, 'E5', 'D5', 'E5', null, null, null,
        'F5', null, 'A5', 'C6', 'B5', null, 'A5', 'G5',
        'E5', null, 'G5', 'D5', 'C5', null, null, null,
      ],
      b: [
        'C3', null, null, 'G3', 'C3', null, null, 'G3',
        'A3', null, null, 'E3', 'C3', null, null, 'G3',
        'F3', null, null, 'C3', 'G3', null, null, 'D3',
        'C3', null, null, 'G3', 'C3', null, null, null,
      ],
    },

    // 🍿 Popcorn Machine: Bouncy staccato movie-theater pop melody!
    popcorn: {
      name: 'מנגינת מכונת הפופקורן הקופצנית',
      bpm: 146,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.095,
      filterHz: 2700,
      staccato: true,
      m: [
        'C5', 'E5', 'G5', 'C6', 'G5', 'E5', 'F5', 'A5',
        'G5', null, 'E5', 'D5', 'C5', null, 'G4', null,
        'D5', 'F5', 'A5', 'D6', 'C6', 'B5', 'A5', 'G5',
        'F5', 'E5', 'D5', 'G5', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'F3', null,
        'G3', null, 'D3', null, 'C3', null, 'G3', null,
        'D3', null, 'A3', null, 'G3', null, 'D3', null,
        'F3', null, 'G3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🛁 Bubble Bath: Bubbly cheerful splashing rubber-ducky groove!
    bath: {
      name: 'מנגינת אמבטיית הקצף השמחה',
      bpm: 132,
      leadType: 'sine',
      bassType: 'sine',
      leadGain: 0.16,
      bassGain: 0.09,
      filterHz: 2600,
      m: [
        'G5', 'E5', 'C5', 'D5', 'E5', 'G5', 'A5', null,
        'G5', 'F5', 'E5', 'D5', 'C5', null, null, null,
        'A5', 'G5', 'F5', 'E5', 'F5', 'A5', 'G5', null,
        'E5', 'F5', 'G5', 'B5', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'C3', null, 'F3', null,
        'G3', null, 'D3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'F3', null, 'G3', null,
        'C3', null, 'G3', null, 'C3', null, null, null,
      ],
    },

    // 🌋 Candy Volcano: Dramatic playful rumble turning sweet!
    volcano: {
      name: 'מנגינת הר הגעש המתוק',
      bpm: 148,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.11,
      filterHz: 2450,
      staccato: true,
      m: [
        'D5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5', null,
        'C5', 'E5', 'G5', 'C6', 'B5', 'A5', 'G5', null,
        'F5', 'A5', 'C6', 'B5', 'A5', 'G5', 'F5', 'E5',
        'D5', 'E5', 'F5', 'A5', 'D6', null, null, null,
      ],
      b: [
        'D3', null, 'A3', null, 'D3', null, 'A3', null,
        'C3', null, 'G3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'G3', null, 'D3', null,
        'A3', null, 'E3', null, 'D3', 'A3', 'D3', null,
      ],
    },

    // 🥚 Hatching Dino Egg: Gentle curious music-box wonder!
    egg: {
      name: 'מנגינת ביצת הדינוזאור הקסומה',
      bpm: 112,
      leadType: 'sine',
      bassType: 'sine',
      leadGain: 0.15,
      bassGain: 0.08,
      filterHz: 2400,
      m: [
        'E5', null, 'G5', null, 'A5', 'G5', 'E5', null,
        'D5', null, 'F5', null, 'G5', null, null, null,
        'C5', null, 'E5', 'G5', 'A5', null, 'C6', 'A5',
        'G5', null, 'E5', 'D5', 'C5', null, null, null,
      ],
      b: [
        'C3', null, null, 'G3', 'A3', null, null, 'E3',
        'D3', null, null, 'A3', 'G3', null, null, 'D3',
        'C3', null, null, 'G3', 'F3', null, null, 'C3',
        'G3', null, null, 'D3', 'C3', null, null, null,
      ],
    },

    // 🎨 Artist Cat Painter: Sunny Parisian-style cheerful waltz!
    painter: {
      name: 'מנגינת החתול הצייר העליזה',
      bpm: 118,
      leadType: 'triangle',
      bassType: 'sine',
      leadGain: 0.15,
      bassGain: 0.085,
      filterHz: 2300,
      m: [
        'G5', null, 'E5', 'C5', 'D5', null, 'E5', 'F5',
        'G5', null, 'A5', 'G5', 'E5', null, null, null,
        'A5', null, 'F5', 'D5', 'G5', null, 'E5', 'C5',
        'D5', null, 'F5', 'B4', 'C5', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'G3', null, 'D3', null,
        'C3', null, 'E3', null, 'C3', null, 'G3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'G3', null, 'D3', null, 'C3', null, null, null,
      ],
    },

    // 🏮 Magical Fireflies Jar: Serene starry lullaby-twinkle!
    fireflies: {
      name: 'מנגינת צנצנת הגחליליות הרגועה',
      bpm: 96,
      leadType: 'sine',
      bassType: 'sine',
      leadGain: 0.14,
      bassGain: 0.075,
      filterHz: 2000,
      m: [
        'C5', null, 'G5', null, 'E5', null, 'A5', null,
        'G5', null, 'E5', 'D5', 'C5', null, null, null,
        'F5', null, 'A5', null, 'G5', null, 'E5', null,
        'D5', null, 'G5', null, 'C6', null, null, null,
      ],
      b: [
        'C3', null, null, null, 'A3', null, null, null,
        'G3', null, null, null, 'C3', null, null, null,
        'F3', null, null, null, 'C3', null, null, null,
        'G3', null, null, null, 'C3', null, null, null,
      ],
    },

    // 🐧 Sliding Penguin: Bouncy cheerful arctic bell-rush melody!
    penguin: {
      name: 'מנגינת הפינגווין והקרחון הקופצנית',
      bpm: 142,
      leadType: 'sine',
      bassType: 'triangle',
      leadGain: 0.16,
      bassGain: 0.095,
      filterHz: 2800,
      staccato: true,
      m: [
        'C6', 'A5', 'G5', 'E5', 'F5', 'G5', 'A5', null,
        'G5', 'E5', 'D5', 'C5', 'D5', 'E5', 'G5', null,
        'A5', 'C6', 'D6', 'C6', 'A5', 'G5', 'E5', 'G5',
        'F5', 'E5', 'D5', 'G5', 'C6', null, null, null,
      ],
      b: [
        'C3', null, 'G3', null, 'F3', null, 'C3', null,
        'C3', null, 'G3', null, 'G3', null, 'D3', null,
        'F3', null, 'C3', null, 'C3', null, 'G3', null,
        'D3', null, 'G3', null, 'C3', 'G3', 'C3', null,
      ],
    },

    // 🏴‍☠️ Pirate Treasure: Playful upbeat sea-shanty adventure melody!
    pirate: {
      name: 'מנגינת הפיראטים ותיבת האוצר',
      bpm: 138,
      leadType: 'triangle',
      bassType: 'triangle',
      leadGain: 0.17,
      bassGain: 0.105,
      filterHz: 2450,
      staccato: true,
      m: [
        'D5', 'F5', 'A5', null, 'A5', 'G5', 'F5', 'E5',
        'D5', 'E5', 'F5', 'D5', 'C5', null, 'A4', null,
        'D5', 'F5', 'A5', 'C6', 'Bb5', 'A5', 'G5', 'F5',
        'E5', 'G5', 'A5', 'E5', 'D5', null, null, null,
      ],
      b: [
        'D3', null, 'A3', null, 'D3', null, 'A3', null,
        'D3', null, 'A3', null, 'C3', null, 'G3', null,
        'D3', null, 'F3', null, 'G3', null, 'D3', null,
        'A3', null, 'E3', null, 'D3', 'A3', 'D3', null,
      ],
    },
  };

  let musicMasterGain = null;
  let musicFilter = null;
  let bgIntervalId = null;
  let bgStepIndex = 0;
  let currentBgTrackId = null;
  let bgUserVolume = 0.45; // 0..1
  let bgDuckFactor = 1;
  let bgDuckTimer = null;

  function ensureMusicBus() {
    const ctx = ensureContext();
    if (!ctx) return null;
    if (!musicMasterGain) {
      musicFilter = ctx.createBiquadFilter();
      musicFilter.type = 'lowpass';
      musicFilter.frequency.value = 2200;
      musicFilter.Q.value = 0.7;

      musicMasterGain = ctx.createGain();
      musicMasterGain.gain.value = Math.max(0.0001, bgUserVolume * bgDuckFactor);

      musicFilter.connect(musicMasterGain);
      musicMasterGain.connect(ctx.destination);
    }
    return { ctx, filter: musicFilter, master: musicMasterGain };
  }

  function applyMusicGain(smoothSec = 0.18) {
    if (!audioCtx || !musicMasterGain) return;
    const target = Math.max(0.0001, bgUserVolume * bgDuckFactor);
    try {
      const now = audioCtx.currentTime;
      musicMasterGain.gain.cancelScheduledValues(now);
      musicMasterGain.gain.setTargetAtTime(target, now, smoothSec * 0.4);
    } catch (_) {
      musicMasterGain.gain.value = target;
    }
  }

  function playBgVoice(freq, duration, type, peakGain, staccato) {
    const bus = ensureMusicBus();
    if (!bus || !freq) return;
    const { ctx, filter } = bus;
    if (ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    const dur = staccato ? duration * 0.55 : duration * 0.92;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peakGain, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.06, dur));

    osc.connect(g);
    g.connect(filter);

    osc.start(now);
    osc.stop(now + Math.max(0.08, dur) + 0.04);
  }

  function stepBgMusic() {
    if (!currentBgTrackId) return;
    const track = BG_TRACKS[currentBgTrackId] || BG_TRACKS.general;
    if (!audioCtx || audioCtx.state !== 'running') return;

    const stepSec = 60 / track.bpm / 2; // eighth note
    const idx = bgStepIndex % track.m.length;
    const leadNote = track.m[idx];
    const bassNote = track.b[idx];

    if (leadNote && NOTE_FREQ[leadNote]) {
      playBgVoice(NOTE_FREQ[leadNote], stepSec * 1.45, track.leadType, track.leadGain, !!track.staccato);
    }
    if (bassNote && NOTE_FREQ[bassNote]) {
      playBgVoice(NOTE_FREQ[bassNote], stepSec * 2.2, track.bassType, track.bassGain, false);
    }
    bgStepIndex = (bgStepIndex + 1) % track.m.length;
  }

  function startBgMusic(trackId = 'general') {
    const resolvedId = BG_TRACKS[trackId] ? trackId : 'general';
    const bus = ensureMusicBus();
    if (!bus) return;

    const track = BG_TRACKS[resolvedId];
    if (bus.filter) {
      try {
        bus.filter.frequency.setTargetAtTime(track.filterHz || 2200, bus.ctx.currentTime, 0.15);
      } catch (_) {
        bus.filter.frequency.value = track.filterHz || 2200;
      }
    }

    if (currentBgTrackId === resolvedId && bgIntervalId) {
      applyMusicGain(0.15);
      return;
    }

    stopBgMusic();
    currentBgTrackId = resolvedId;
    bgStepIndex = 0;
    applyMusicGain(0.2);

    const stepMs = Math.round((60 / track.bpm / 2) * 1000);
    // Play first note softly on next tick if context is running
    stepBgMusic();
    bgIntervalId = setInterval(stepBgMusic, stepMs);
  }

  function stopBgMusic() {
    if (bgIntervalId) {
      clearInterval(bgIntervalId);
      bgIntervalId = null;
    }
    currentBgTrackId = null;
  }

  function setBgMusicVolume(vol0to100) {
    const clamped = Math.max(0, Math.min(100, Number(vol0to100) || 0));
    bgUserVolume = (clamped / 100) * 0.9;
    applyMusicGain(0.12);
  }

  function duckBgMusic(durationMs = 4500) {
    bgDuckFactor = 0.16;
    applyMusicGain(0.15);
    if (bgDuckTimer) clearTimeout(bgDuckTimer);
    bgDuckTimer = setTimeout(() => {
      bgDuckTimer = null;
      bgDuckFactor = 1;
      applyMusicGain(0.45);
    }, durationMs);
  }

  function getBgTrackInfo(trackId) {
    return BG_TRACKS[trackId] || BG_TRACKS.general;
  }

  /* ---------------- UI & Alarm Sounds ---------------- */
  function playClick(muted) {
    if (muted) return;
    playNote(580, 0, 0.07, 'triangle', 0.12);
    playNote(780, 0.03, 0.07, 'sine', 0.09);
  }

  function playPop(muted) {
    if (muted) return;
    playNote(460, 0, 0.08, 'sine', 0.14);
    playNote(740, 0.05, 0.1, 'triangle', 0.12);
  }

  function playTick(muted) {
    if (muted) return;
    playNote(880, 0, 0.06, 'sine', 0.1);
  }

  function playBoing(muted) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.30);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.44);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.55);
  }

  function playSparklePop(muted) {
    if (muted) return;
    playNote(320, 0, 0.08, 'sine', 0.22);
    playNote(680, 0.04, 0.1, 'triangle', 0.22);
    const chimes = [880, 1046.5, 1318.5, 1567.98, 2093];
    chimes.forEach((f, i) => playNote(f, 0.1 + i * 0.06, 0.28, 'sine', 0.14));
  }

  function playHalfway(muted) {
    if (muted) return;
    playNote(523.25, 0, 0.14, 'triangle', 0.15);
    playNote(659.25, 0.12, 0.16, 'triangle', 0.15);
    playNote(783.99, 0.24, 0.22, 'sine', 0.18);
  }

  function playBuiltinAlarm(kind, muted) {
    if (muted) return;
    stopCustomAudio();

    switch (kind) {
      case 'magic': {
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
        notes.forEach((f, i) => playNote(f, i * 0.11, 0.35, 'sine', 0.18));
        break;
      }
      case 'happy': {
        const seq = [
          [523.25, 0, 0.18],
          [587.33, 0.18, 0.18],
          [659.25, 0.36, 0.18],
          [783.99, 0.54, 0.25],
          [659.25, 0.82, 0.16],
          [1046.5, 1.0, 0.5],
        ];
        seq.forEach(([f, t, d]) => playNote(f, t, d, 'triangle', 0.22));
        break;
      }
      case 'space': {
        const seq = [
          [330, 0, 0.15],
          [440, 0.14, 0.15],
          [660, 0.28, 0.2],
          [880, 0.48, 0.25],
          [1320, 0.74, 0.45],
        ];
        seq.forEach(([f, t, d]) => playNote(f, t, d, 'sawtooth', 0.1));
        break;
      }
      case 'gentle': {
        const seq = [
          [523.25, 0, 0.5],
          [659.25, 0.28, 0.55],
          [783.99, 0.56, 0.7],
        ];
        seq.forEach(([f, t, d]) => playNote(f, t, d, 'sine', 0.18));
        break;
      }
      case 'fanfare':
      default: {
        const seq = [
          [523.25, 0, 0.16],
          [523.25, 0.18, 0.14],
          [523.25, 0.34, 0.14],
          [659.25, 0.5, 0.24],
          [783.99, 0.76, 0.22],
          [1046.5, 1.0, 0.65],
        ];
        seq.forEach(([f, t, d]) => playNote(f, t, d, 'triangle', 0.24));
        break;
      }
    }
  }

  function playShortCelebrationChime(muted) {
    if (muted) return;
    playNote(523.25, 0, 0.14, 'triangle', 0.2);
    playNote(659.25, 0.11, 0.14, 'triangle', 0.2);
    playNote(783.99, 0.22, 0.16, 'triangle', 0.22);
    playNote(1046.5, 0.34, 0.28, 'sine', 0.22);
  }

  let pendingVoiceTimer = null;

  function playAudioDataUrl(dataUrl, fallbackKind) {
    stopCustomAudio();
    activeAudioEl = new Audio(dataUrl);
    activeAudioEl.play().catch(() => {
      if (fallbackKind) playBuiltinAlarm(fallbackKind, false);
    });
  }

  function playAlarm(settings, muted) {
    if (muted) return;
    if (settings.customAudioDataUrl) {
      playAudioDataUrl(settings.customAudioDataUrl, settings.builtinSound || 'fanfare');
    } else {
      playBuiltinAlarm(settings.builtinSound || 'fanfare', false);
    }
  }

  function playFinishWithVoice(settings, muted) {
    if (muted || !settings.customVoiceDataUrl) return;
    stopCustomAudio();
    if (settings.chimeBeforeVoice !== false) {
      playShortCelebrationChime(false);
      pendingVoiceTimer = setTimeout(() => {
        pendingVoiceTimer = null;
        playAudioDataUrl(settings.customVoiceDataUrl, null);
      }, 520);
    } else {
      playAudioDataUrl(settings.customVoiceDataUrl, null);
    }
  }

  function playHalfwayWithVoice(settings, muted) {
    if (muted || !settings.customHalfwayVoiceDataUrl) return;
    stopCustomAudio();
    if (settings.chimeBeforeHalfway !== false) {
      playHalfway(false);
      pendingVoiceTimer = setTimeout(() => {
        pendingVoiceTimer = null;
        playAudioDataUrl(settings.customHalfwayVoiceDataUrl, null);
      }, 480);
    } else {
      playAudioDataUrl(settings.customHalfwayVoiceDataUrl, null);
    }
  }

  function stopCustomAudio() {
    if (pendingVoiceTimer) {
      clearTimeout(pendingVoiceTimer);
      pendingVoiceTimer = null;
    }
    if (activeAudioEl) {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
      activeAudioEl = null;
    }
  }

  // Preload browser speech voices so gentle female Hebrew voices (e.g. Hila / Carmit) are ready
  let cachedVoices = [];
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    try {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length) cachedVoices = list;
    } catch (_) {}
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    try {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    } catch (_) {}
  }

  function pickPreferredHebrewVoice() {
    refreshVoices();
    const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
    const heVoices = voices.filter(
      (v) => v.lang && (v.lang.toLowerCase().startsWith('he') || v.lang.toLowerCase().startsWith('iw'))
    );
    if (!heVoices.length) return { voice: null, isFemale: false };

    const maleRe = /\b(asaf|avri|male|man|boy)\b|אסף|אברי/i;
    const femaleRe = /\b(hila|carmit|shira|noa|tamar|yael|maya|female|woman|girl)\b|הילה|כרמית|שירה|נועה|תמר|יעל|מאיה/i;

    // 1. Prefer natural/online gentle female Hebrew voice (e.g. Microsoft Hila Online, Carmit)
    const naturalFemale = heVoices.find(
      (v) => femaleRe.test(v.name || '') && !maleRe.test(v.name || '') && /natural|online|google/i.test(v.name || '')
    );
    if (naturalFemale) return { voice: naturalFemale, isFemale: true };

    const explicitFemale = heVoices.find((v) => femaleRe.test(v.name || '') && !maleRe.test(v.name || ''));
    if (explicitFemale) return { voice: explicitFemale, isFemale: true };

    // 2. Any non-male Hebrew voice (e.g. Google Hebrew)
    const nonMale = heVoices.find((v) => !maleRe.test(v.name || ''));
    if (nonMale) return { voice: nonMale, isFemale: true };

    // 3. Otherwise fall back cleanly to the natural original male Hebrew voice (no blocking, no distortion)
    return { voice: heVoices[0], isFemale: false };
  }

  let speakSeq = 0;
  let speakDelayTimer = null;

  function sanitizeHebrewSpeechText(text) {
    return String(text || '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu, ' ')
      .replace(/[^\u0590-\u05FFa-zA-Z0-9\s.,?!'"״׳-]/g, ' ')
      .replace(/[!]+/g, ', ')
      .replace(/\s*,\s*,+/g, ', ')
      .replace(/\s+/g, ' ')
      .replace(/^[,\s.]+|[,\s]+$/g, '')
      .trim();
  }

  function speakHebrew(text, enabled, muted) {
    if (!enabled || muted || !('speechSynthesis' in window)) return;
    const cleanText = sanitizeHebrewSpeechText(text);
    if (!cleanText) return;
    try {
      const seq = ++speakSeq;
      if (speakDelayTimer) {
        clearTimeout(speakDelayTimer);
        speakDelayTimer = null;
      }
      window.speechSynthesis.cancel();
      // Small delay after cancel() prevents Windows/Chrome SAPI from prepending garbled syllables
      speakDelayTimer = setTimeout(() => {
        speakDelayTimer = null;
        if (seq !== speakSeq) return;
        try {
          const picked = pickPreferredHebrewVoice();
          const utter = new SpeechSynthesisUtterance(cleanText);
          utter.lang = 'he-IL';
          if (picked.voice) utter.voice = picked.voice;
          // Gentle soft tone for female voice; natural original tone when falling back to male
          utter.rate = picked.isFemale ? 0.96 : 1.0;
          utter.pitch = picked.isFemale ? 1.04 : 1.0;
          window.speechSynthesis.speak(utter);
        } catch (_) {}
      }, 60);
    } catch (_) {}
  }

  function getHebrewVoiceStatus() {
    const picked = pickPreferredHebrewVoice();
    return {
      hasFemaleVoice: picked.isFemale,
      voiceName: picked.voice ? picked.voice.name : '',
    };
  }

  window.KidsTimerAudio = {
    playClick,
    playPop,
    playTick,
    playBoing,
    playSparklePop,
    playHalfway,
    playBuiltinAlarm,
    playAlarm,
    playFinishWithVoice,
    playHalfwayWithVoice,
    stopCustomAudio,
    speakHebrew,
    getHebrewVoiceStatus,
    startBgMusic,
    stopBgMusic,
    setBgMusicVolume,
    duckBgMusic,
    getBgTrackInfo,
  };
})();
