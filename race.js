/* ==========================================================
   נהנים בזמן (Nehenim BaZman) - Race Worlds, Colorful Characters & Engine
   ========================================================== */

(function () {
  const RACE_WORLDS = [
    {
      id: 'meadow',
      name: 'שדה ירוק ופרחים',
      emoji: '🌸',
      deco: ['☁️', '☀️', '🦋', '☁️', '🌤️'],
      scenery: ['🌳', '🌸', '🌼', '🌿', '🌷', '🌳', '🌻', '🍄'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #7dd3fc 0%, #bae6fd 45%, #86efac 46%, #22c55e 100%)',
    },
    {
      id: 'ice',
      name: 'ארץ הקרח והשלג',
      emoji: '❄️',
      deco: ['❄️', '🌨️', '☁️', '❄️', '✨'],
      scenery: ['⛄', '🏔️', '🧊', '🌲', '❄️', '🐧', '🏔️', '⛄'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #0ea5e9 0%, #bae6fd 45%, #e0f2fe 46%, #7dd3fc 100%)',
    },
    {
      id: 'lava',
      name: 'הר הגעש והלבה',
      emoji: '🌋',
      deco: ['☄️', '✨', '☁️', '🔥', '☄️'],
      scenery: ['🌋', '🔥', '🪨', '🔥', '🌋', '⚡', '🪨', '🔥'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #3b0764 0%, #9a3412 48%, #f97316 55%, #ef4444 100%)',
    },
    {
      id: 'space',
      name: 'החלל והכוכבים',
      emoji: '🌌',
      deco: ['⭐', '✨', '🌙', '⭐', '✨'],
      scenery: ['🪐', '☄️', '🌟', '🛸', '🪐', '✨', '🛰️', '🌟'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #0f172a 0%, #312e81 55%, #4c1d95 100%)',
    },
    {
      id: 'ocean',
      name: 'מתחת למים',
      emoji: '🐠',
      deco: ['🫧', '🫧', '🐟', '🫧', '✨'],
      scenery: ['🪸', '🐠', '🌿', '🐙', '🐚', '🐡', '🪸', '🦀'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #06b6d4 0%, #0284c7 65%, #fde68a 95%)',
    },
    {
      id: 'candy',
      name: 'ארץ הממתקים',
      emoji: '🍭',
      deco: ['🌈', '☁️', '✨', '☁️', '⭐'],
      scenery: ['🍭', '🧁', '🍬', '🍩', '🍦', '🍭', '🍪', '🧁'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #fbcfe8 0%, #f9a8d4 45%, #fde68a 46%, #c4b5fd 100%)',
    },
    {
      id: 'desert',
      name: 'המדבר והפירמידות',
      emoji: '🏜️',
      deco: ['☀️', '✨', '☁️', '🌤️', '✨'],
      scenery: ['🌵', '🏜️', '🐪', '🌴', '🌵', '🪨', '🏜️', '🌵'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #fb923c 0%, #fdba74 45%, #fde047 46%, #f59e0b 100%)',
    },
    {
      id: 'jungle',
      name: 'הג׳ונגל הירוק',
      emoji: '🌴',
      deco: ['☀️', '🦜', '🍃', '☁️', '🦋'],
      scenery: ['🌴', '🌺', '🌿', '🐒', '🌴', '🦜', '🌿', '🌺'],
      prizeEmoji: '🏆',
      previewGrad: 'linear-gradient(180deg, #34d399 0%, #10b981 45%, #15803d 46%, #14532d 100%)',
    },
  ];

  const RACER_PALETTES = [
    {
      id: 'pink',
      colorName: 'ורוד',
      femName: 'ורודה',
      main: '#ff7eb6',
      light: '#ffe4f0',
      stroke: '#db2777',
      accent: '#f43f5e',
      badge: '#ec4899',
    },
    {
      id: 'blue',
      colorName: 'כחול',
      femName: 'כחולה',
      main: '#38bdf8',
      light: '#e0f2fe',
      stroke: '#0284c7',
      accent: '#2563eb',
      badge: '#0ea5e9',
    },
    {
      id: 'yellow',
      colorName: 'צהוב',
      femName: 'צהובה',
      main: '#facc15',
      light: '#fef9c3',
      stroke: '#ca8a04',
      accent: '#f97316',
      badge: '#eab308',
    },
    {
      id: 'purple',
      colorName: 'סגול',
      femName: 'סגולה',
      main: '#a855f7',
      light: '#f3e8ff',
      stroke: '#7e22ce',
      accent: '#6366f1',
      badge: '#9333ea',
    },
  ];

  const RACE_CHARACTERS = [
    { id: 'sheep', name: 'כבשים', singular: 'כבשה', feminine: true },
    { id: 'bunny', name: 'ארנבונים', singular: 'ארנבון', feminine: false },
    { id: 'cat', name: 'חתלתולים', singular: 'חתלתול', feminine: false },
    { id: 'puppy', name: 'גורי כלבים', singular: 'גור כלבים', feminine: false },
    { id: 'dino', name: 'דינוזאורים', singular: 'דינוזאור', feminine: false },
    { id: 'unicorn', name: 'חדי קרן', singular: 'חד קרן', feminine: false },
    { id: 'car', name: 'מכוניות מרוץ', singular: 'מכונית', feminine: true },
    { id: 'rocket', name: 'חלליות', singular: 'חללית', feminine: true },
  ];

  const svgCache = new Map();

  function makeSvgUrl(inner) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${inner}</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function makeRacerSvgDataUrl(charId, paletteIdx) {
    const key = `${charId}_${paletteIdx}`;
    if (svgCache.has(key)) return svgCache.get(key);

    const p = RACER_PALETTES[paletteIdx % RACER_PALETTES.length];
    let inner = '';

    switch (charId) {
      case 'sheep':
        inner = `
          <g transform="rotate(-22 22 62)">
            <ellipse cx="22" cy="62" rx="16" ry="9" fill="#f5dbc4" stroke="${p.stroke}" stroke-width="2.4"/>
            <ellipse cx="23" cy="63" rx="10" ry="4.5" fill="${p.main}"/>
          </g>
          <g transform="rotate(22 98 62)">
            <ellipse cx="98" cy="62" rx="16" ry="9" fill="#f5dbc4" stroke="${p.stroke}" stroke-width="2.4"/>
            <ellipse cx="97" cy="63" rx="10" ry="4.5" fill="${p.main}"/>
          </g>
          <g fill="${p.stroke}">
            <circle cx="60" cy="34" r="21.5"/><circle cx="38" cy="42" r="18"/><circle cx="82" cy="42" r="18"/>
            <circle cx="29" cy="63" r="15.5"/><circle cx="91" cy="63" r="15.5"/>
            <circle cx="38" cy="83" r="15.5"/><circle cx="82" cy="83" r="15.5"/><circle cx="60" cy="90" r="16.5"/>
          </g>
          <g fill="${p.main}">
            <circle cx="60" cy="34" r="19"/><circle cx="38" cy="42" r="15.5"/><circle cx="82" cy="42" r="15.5"/>
            <circle cx="29" cy="63" r="13"/><circle cx="91" cy="63" r="13"/>
            <circle cx="38" cy="83" r="13"/><circle cx="82" cy="83" r="13"/><circle cx="60" cy="90" r="14"/>
            <circle cx="60" cy="62" r="32"/>
          </g>
          <ellipse cx="60" cy="69" rx="27" ry="24" fill="#fff2e6" stroke="${p.stroke}" stroke-width="2.2"/>
          <g fill="${p.light}">
            <circle cx="46" cy="44" r="10.5"/><circle cx="74" cy="44" r="10.5"/><circle cx="60" cy="41" r="12.5"/>
          </g>
          <circle cx="48" cy="67" r="5" fill="#2d264b"/><circle cx="46.4" cy="65.2" r="1.9" fill="#fff"/>
          <circle cx="72" cy="67" r="5" fill="#2d264b"/><circle cx="70.4" cy="65.2" r="1.9" fill="#fff"/>
          <ellipse cx="39.5" cy="75.5" rx="5.5" ry="3.4" fill="#ff9eb5" opacity="0.65"/>
          <ellipse cx="80.5" cy="75.5" rx="5.5" ry="3.4" fill="#ff9eb5" opacity="0.65"/>
          <path d="M55.5 73.5 Q60 71 64.5 73.5 Q60 78.5 55.5 73.5 Z" fill="#e58c97"/>
          <path d="M60 77.5 L60 81.5 M53.5 80.5 Q56.8 85 60 81.5 Q63.2 85 66.5 80.5" fill="none" stroke="#7d5357" stroke-width="2.3" stroke-linecap="round"/>
        `;
        break;

      case 'bunny':
        inner = `
          <g transform="rotate(-12 42 30)">
            <ellipse cx="42" cy="30" rx="11" ry="26" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.6"/>
            <ellipse cx="42" cy="32" rx="5.5" ry="17" fill="${p.light}"/>
          </g>
          <g transform="rotate(12 78 30)">
            <ellipse cx="78" cy="30" rx="11" ry="26" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.6"/>
            <ellipse cx="78" cy="32" rx="5.5" ry="17" fill="${p.light}"/>
          </g>
          <ellipse cx="60" cy="73" rx="34" ry="30" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.8"/>
          <ellipse cx="60" cy="80" rx="22" ry="17" fill="${p.light}"/>
          <circle cx="46" cy="68" r="5.2" fill="#2d264b"/><circle cx="44.5" cy="66.2" r="2" fill="#fff"/>
          <circle cx="74" cy="68" r="5.2" fill="#2d264b"/><circle cx="72.5" cy="66.2" r="2" fill="#fff"/>
          <ellipse cx="36" cy="77" rx="5.5" ry="3.5" fill="#ff8fab" opacity="0.6"/>
          <ellipse cx="84" cy="77" rx="5.5" ry="3.5" fill="#ff8fab" opacity="0.6"/>
          <ellipse cx="60" cy="76" rx="5" ry="3.6" fill="#ff6b8b"/>
          <path d="M53 83 Q60 89 67 83" fill="none" stroke="#4a2c40" stroke-width="2.6" stroke-linecap="round"/>
        `;
        break;

      case 'cat':
        inner = `
          <polygon points="26,56 32,20 56,42" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.8" stroke-linejoin="round"/>
          <polygon points="33,49 36,29 50,43" fill="${p.light}"/>
          <polygon points="94,56 88,20 64,42" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.8" stroke-linejoin="round"/>
          <polygon points="87,49 84,29 70,43" fill="${p.light}"/>
          <ellipse cx="60" cy="68" rx="36" ry="31" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.8"/>
          <ellipse cx="60" cy="76" rx="21" ry="15" fill="${p.light}"/>
          <circle cx="46" cy="64" r="5.2" fill="#2d264b"/><circle cx="44.5" cy="62.2" r="2" fill="#fff"/>
          <circle cx="74" cy="64" r="5.2" fill="#2d264b"/><circle cx="72.5" cy="62.2" r="2" fill="#fff"/>
          <polygon points="55,72 65,72 60,77" fill="#ff6b8b"/>
          <path d="M60 77 L60 80 M53 81 Q56.5 85 60 80 Q63.5 85 67 81" fill="none" stroke="#4a2c40" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M22 69 L37 71 M21 77 L37 76 M98 69 L83 71 M99 77 L83 76" stroke="${p.stroke}" stroke-width="2.2" stroke-linecap="round"/>
        `;
        break;

      case 'puppy':
        inner = `
          <ellipse cx="25" cy="66" rx="14" ry="24" transform="rotate(14 25 66)" fill="${p.stroke}"/>
          <ellipse cx="95" cy="66" rx="14" ry="24" transform="rotate(-14 95 66)" fill="${p.stroke}"/>
          <ellipse cx="60" cy="64" rx="34" ry="31" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.8"/>
          <ellipse cx="45" cy="58" rx="13" ry="12" fill="${p.light}" opacity="0.85"/>
          <ellipse cx="60" cy="77" rx="19" ry="14" fill="${p.light}"/>
          <circle cx="46" cy="61" r="5.2" fill="#2d264b"/><circle cx="44.5" cy="59.2" r="2" fill="#fff"/>
          <circle cx="74" cy="61" r="5.2" fill="#2d264b"/><circle cx="72.5" cy="59.2" r="2" fill="#fff"/>
          <ellipse cx="60" cy="71" rx="7" ry="5" fill="#2d264b"/>
          <path d="M55 83 Q60 91 65 83 Z" fill="#ff6b8b"/>
          <path d="M51 79 Q60 86 69 79" fill="none" stroke="#2d264b" stroke-width="2.4" stroke-linecap="round"/>
        `;
        break;

      case 'dino':
        inner = `
          <polygon points="34,30 44,18 50,34" fill="${p.accent}" stroke="${p.stroke}" stroke-width="2"/>
          <polygon points="52,24 62,12 70,26" fill="${p.accent}" stroke="${p.stroke}" stroke-width="2"/>
          <polygon points="72,28 84,18 86,36" fill="${p.accent}" stroke="${p.stroke}" stroke-width="2"/>
          <rect x="24" y="30" width="72" height="64" rx="30" fill="${p.main}" stroke="${p.stroke}" stroke-width="2.8"/>
          <ellipse cx="60" cy="78" rx="26" ry="14" fill="${p.light}"/>
          <circle cx="46" cy="56" r="5.6" fill="#2d264b"/><circle cx="44.2" cy="54" r="2.1" fill="#fff"/>
          <circle cx="74" cy="56" r="5.6" fill="#2d264b"/><circle cx="72.2" cy="54" r="2.1" fill="#fff"/>
          <circle cx="54" cy="69" r="2.3" fill="${p.stroke}"/>
          <circle cx="66" cy="69" r="2.3" fill="${p.stroke}"/>
          <path d="M44 77 Q60 88 76 77" fill="none" stroke="#2d264b" stroke-width="2.8" stroke-linecap="round"/>
        `;
        break;

      case 'unicorn':
        inner = `
          <polygon points="60,8 51,40 69,40" fill="#fde047" stroke="#ca8a04" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="30,44 26,22 46,36" fill="#ffffff" stroke="${p.stroke}" stroke-width="2.4"/>
          <polygon points="90,44 94,22 74,36" fill="#ffffff" stroke="${p.stroke}" stroke-width="2.4"/>
          <circle cx="45" cy="39" r="11" fill="${p.main}"/>
          <circle cx="75" cy="39" r="11" fill="${p.accent}"/>
          <circle cx="60" cy="37" r="11" fill="${p.main}"/>
          <ellipse cx="60" cy="69" rx="33" ry="30" fill="#ffffff" stroke="${p.stroke}" stroke-width="2.8"/>
          <ellipse cx="60" cy="80" rx="23" ry="15" fill="${p.light}"/>
          <circle cx="46" cy="62" r="5" fill="#2d264b"/><circle cx="44.5" cy="60.2" r="1.9" fill="#fff"/>
          <circle cx="74" cy="62" r="5" fill="#2d264b"/><circle cx="72.5" cy="60.2" r="1.9" fill="#fff"/>
          <ellipse cx="38" cy="72" rx="5" ry="3" fill="${p.main}" opacity="0.6"/>
          <ellipse cx="82" cy="72" rx="5" ry="3" fill="${p.main}" opacity="0.6"/>
          <path d="M51 82 Q60 89 69 82" fill="none" stroke="${p.stroke}" stroke-width="2.5" stroke-linecap="round"/>
        `;
        break;

      case 'car':
        inner = `
          <path d="M18 76 L24 54 Q30 38 52 38 L74 38 Q90 38 98 54 L106 60 Q110 64 108 76 Z" fill="${p.main}" stroke="${p.stroke}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M36 55 L42 44 L76 44 L86 55 Z" fill="#e0f2fe" stroke="${p.stroke}" stroke-width="2.2"/>
          <rect x="20" y="64" width="82" height="7" rx="3" fill="${p.light}"/>
          <circle cx="38" cy="80" r="13" fill="#2d264b" stroke="#fff" stroke-width="2.5"/>
          <circle cx="38" cy="80" r="5.5" fill="#fde047"/>
          <circle cx="84" cy="80" r="13" fill="#2d264b" stroke="#fff" stroke-width="2.5"/>
          <circle cx="84" cy="80" r="5.5" fill="#fde047"/>
          <circle cx="98" cy="64" r="4" fill="#fef08a"/>
        `;
        break;

      case 'rocket':
      default:
        inner = `
          <path d="M12 60 Q22 50 32 56 L32 64 Q22 70 12 60 Z" fill="#f97316"/>
          <path d="M18 60 Q24 55 30 58 L30 62 Q24 65 18 60 Z" fill="#fde047"/>
          <polygon points="34,42 22,28 50,42" fill="${p.accent}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="34,78 22,92 50,78" fill="${p.accent}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M30 44 L74 44 Q98 44 108 60 Q98 76 74 76 L30 76 Z" fill="${p.main}" stroke="${p.stroke}" stroke-width="3"/>
          <path d="M84 46 Q100 50 108 60 Q100 70 84 74 Z" fill="${p.accent}"/>
          <circle cx="62" cy="60" r="12" fill="#e0f2fe" stroke="${p.stroke}" stroke-width="3"/>
          <circle cx="59" cy="57" r="3.5" fill="#ffffff" opacity="0.9"/>
        `;
        break;
    }

    const url = makeSvgUrl(inner);
    svgCache.set(key, url);
    return url;
  }

  function getRacerLabel(charId, paletteIdx) {
    const ch = RACE_CHARACTERS.find((c) => c.id === charId) || RACE_CHARACTERS[0];
    const p = RACER_PALETTES[paletteIdx % RACER_PALETTES.length];
    if (charId === 'custom_photo') {
      return `שחקן ${paletteIdx + 1} (${p.colorName})`;
    }
    const colorWord = ch.feminine ? p.femName : p.colorName;
    return `${ch.singular} ${colorWord}`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Generates a suspenseful close-up 4-racer plan with slow, dramatic lead changes.
   * Each sheep gets turns pulling ahead smoothly, and the winner surges to cross
   * the finish line right at progress = 1.
   */
  function createRacePlan(totalSeconds = 120) {
    const safeSec = Math.max(5, Number(totalSeconds) || 120);
    const targetLegSec = safeSec >= 300 ? 22 : 16;
    const numLegs = Math.max(4, Math.min(26, Math.round(safeSec / targetLegSec)));
    const winnerIdx = Math.floor(Math.random() * 4);

    // Build a balanced leader sequence so every color gets turns leading
    // and consecutive legs always swap to a different leader
    const leaders = [];
    let bag = shuffleArray([0, 1, 2, 3]);
    for (let k = 0; k < numLegs - 1; k++) {
      if (bag.length === 0) bag = shuffleArray([0, 1, 2, 3]);
      const prev = k > 0 ? leaders[k - 1] : -1;
      let pickIdx = bag.findIndex((id) => id !== prev);
      if (pickIdx === -1) pickIdx = 0;
      leaders.push(bag.splice(pickIdx, 1)[0]);
    }
    // Ensure the penultimate leader is different from the final winner for a thrilling finish overtake
    if (leaders.length > 0 && leaders[leaders.length - 1] === winnerIdx) {
      const others = [0, 1, 2, 3].filter((id) => id !== winnerIdx && id !== leaders[leaders.length - 2]);
      leaders[leaders.length - 1] = others[Math.floor(Math.random() * others.length)];
    }
    leaders.push(winnerIdx);

    // Build waypoints: offsets in viewport-% relative to the moving camera pack center
    // Waypoint 0 is start [0, 0, 0, 0]; Waypoint numLegs is exact finish line
    const waypoints = [[0, 0, 0, 0]];
    for (let k = 1; k < numLegs; k++) {
      const lead = leaders[k - 1];
      const nextLead = leaders[k];
      const rest = shuffleArray([0, 1, 2, 3].filter((id) => id !== lead && id !== nextLead));
      const row = [0, 0, 0, 0];
      row[lead] = 17.5 + Math.random() * 3.5; // Clear leader (+17.5 to +21)
      row[nextLead] = 5.5 + Math.random() * 5.0; // Stalking in 2nd (+5.5 to +10.5)
      row[rest[0]] = -5.5 + Math.random() * 6.5; // 3rd (-5.5 to +1)
      row[rest[1]] = -17.5 + Math.random() * 6.0; // 4th (-17.5 to -11.5)
      waypoints.push(row);
    }

    // Final finish waypoint: winner hits +22 (exact finish line), others follow closely
    const finalRest = shuffleArray([0, 1, 2, 3].filter((id) => id !== winnerIdx));
    const prevLead = leaders.length >= 2 ? leaders[leaders.length - 2] : finalRest[0];
    const othersFinal = [prevLead, ...finalRest.filter((id) => id !== prevLead)];
    const finalRow = [0, 0, 0, 0];
    finalRow[winnerIdx] = 22;
    finalRow[othersFinal[0]] = 11.5 + Math.random() * 3.5;
    finalRow[othersFinal[1]] = 2.0 + Math.random() * 5.0;
    finalRow[othersFinal[2]] = -8.5 + Math.random() * 5.5;
    waypoints.push(finalRow);

    const runners = Array.from({ length: 4 }, (_, i) => ({
      isWinner: i === winnerIdx,
      driftFreq: 1.3 + Math.random() * 1.4,
      driftPhase: Math.random() * Math.PI * 2,
    }));

    return {
      winnerIdx,
      numLegs,
      leaders,
      waypoints,
      runners,
    };
  }

  function getHorizonStart(totalSeconds = 120) {
    const safeSec = Math.max(5, Number(totalSeconds) || 120);
    // Finish line stays completely off-screen for most of the race,
    // appearing on the horizon in the last ~1 minute (or last 8%-22% of duration)
    const revealFraction = Math.max(0.08, Math.min(0.22, 60 / safeSec));
    return 1 - revealFraction;
  }

  /**
   * Computes close-up tracking camera coordinates for the 4 racers, start line,
   * and horizon finish line at normalized timer progress p in [0, 1].
   */
  function getCameraStateAtProgress(plan, progress, totalSeconds = 120) {
    const p = Math.max(0, Math.min(1, progress));
    const horizonStart = getHorizonStart(totalSeconds);

    if (p <= 0) {
      return {
        racerScreenX: [18, 18, 18, 18],
        leaderIdx: -1,
        finishVisible: false,
        finishLineX: 118,
        finishHorizonT: 0,
        horizonStart,
      };
    }

    // Smooth cosine-interpolated relative offsets between choreographed waypoints
    const t = p * plan.numLegs;
    const segIdx = Math.min(plan.numLegs - 1, Math.floor(t));
    const localT = t - segIdx;
    const ease = 0.5 - 0.5 * Math.cos(localT * Math.PI);
    const wA = plan.waypoints[segIdx];
    const wB = plan.waypoints[segIdx + 1];

    // Subtle organic breathing drift (fades to 0 at start and finish)
    const driftEnv = Math.sin(p * Math.PI) * (p > 0.94 ? (1 - p) / 0.06 : 1);

    const offsets = plan.runners.map((r, i) => {
      if (p >= 1) return wB[i];
      const base = wA[i] + (wB[i] - wA[i]) * ease;
      const drift = Math.sin(p * Math.PI * 2 * r.driftFreq * 2 + r.driftPhase) * 1.4 * driftEnv;
      return Math.max(-21, Math.min(22, base + drift));
    });

    // Pack center starts at 18% (start gate), eases quickly to 48% (close-up center),
    // and advances from 48% -> 62% during the final horizon stretch so winner hits 84%
    let packCenterX;
    let finishVisible = false;
    let finishHorizonT = 0;
    let finishLineX = 118;

    const launchT = Math.min(1, p / 0.06);
    const launchEase = 1 - Math.pow(1 - launchT, 3);
    packCenterX = 18 + 30 * launchEase; // 18 -> 48

    if (p >= horizonStart) {
      finishVisible = true;
      finishHorizonT = Math.max(0, Math.min(1, (p - horizonStart) / Math.max(0.001, 1 - horizonStart)));
      packCenterX = 48 + 14 * finishHorizonT; // 48 -> 62
      finishLineX = 104 - 20 * finishHorizonT; // 104 (horizon right edge) -> 84 (finish line)
    }

    const racerScreenX = offsets.map((off, i) => {
      let x = packCenterX + off;
      if (p < 1 && finishVisible) {
        // Never allow any racer to prematurely cross finishLineX before p === 1
        x = Math.min(x, finishLineX - 1.5);
      } else if (p >= 1 && i === plan.winnerIdx) {
        x = 84;
      }
      return Number(Math.max(8, Math.min(92, x)).toFixed(2));
    });

    let leaderIdx = 0;
    let bestX = -Infinity;
    racerScreenX.forEach((x, i) => {
      if (x > bestX) {
        bestX = x;
        leaderIdx = i;
      }
    });
    if (p >= 1) leaderIdx = plan.winnerIdx;

    return {
      racerScreenX,
      leaderIdx,
      finishVisible,
      finishLineX: Number(finishLineX.toFixed(2)),
      finishHorizonT: Number(finishHorizonT.toFixed(4)),
      horizonStart,
    };
  }

  function getPositionsAtProgress(plan, progress, totalSeconds = 120) {
    return getCameraStateAtProgress(plan, progress, totalSeconds).racerScreenX;
  }

  const GOLDEN_TROPHY_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="goldCup" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fff3a1"/>
          <stop offset="35%" stop-color="#ffd43b"/>
          <stop offset="72%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="goldBase" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>
      </defs>
      <!-- Handles -->
      <path d="M32 30 C12 30 12 58 32 60" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
      <path d="M32 30 C16 30 16 56 32 58" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M88 30 C108 30 108 58 88 60" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
      <path d="M88 30 C104 30 104 56 88 58" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Cup Body -->
      <path d="M30 20 L90 20 L86 52 C84 72 72 80 60 80 C48 80 36 72 34 52 Z" fill="url(#goldCup)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
      <!-- Rim -->
      <rect x="26" y="15" width="68" height="9" rx="4.5" fill="#fde047" stroke="#b45309" stroke-width="2.5"/>
      <!-- Shine Highlight -->
      <path d="M39 28 L42 54 C43 63 47 69 52 72" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.65"/>
      <!-- Star Emblem -->
      <polygon points="60,34 64,43 74,44 66.5,50.5 68.5,60 60,55 51.5,60 53.5,50.5 46,44 56,43" fill="#fffbeb" stroke="#d97706" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Stem -->
      <rect x="53" y="78" width="14" height="16" fill="url(#goldCup)" stroke="#b45309" stroke-width="2.4"/>
      <ellipse cx="60" cy="94" rx="18" ry="6" fill="#facc15" stroke="#b45309" stroke-width="2.4"/>
      <!-- Pedestal Base -->
      <rect x="34" y="96" width="52" height="13" rx="4" fill="url(#goldBase)" stroke="#f59e0b" stroke-width="2.2"/>
      <rect x="46" y="100" width="28" height="5" rx="2" fill="#fde047"/>
      <!-- Sparkles -->
      <path d="M20 18 L22 12 L24 18 L30 20 L24 22 L22 28 L20 22 L14 20 Z" fill="#fef08a"/>
      <path d="M98 14 L99.5 10 L101 14 L105 15.5 L101 17 L99.5 21 L98 17 L94 15.5 Z" fill="#fef08a"/>
    </svg>
  `.trim();
  const GOLDEN_TROPHY_DATA_URL = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(GOLDEN_TROPHY_SVG);

  window.KidsTimerRace = {
    RACE_WORLDS,
    RACE_CHARACTERS,
    RACER_PALETTES,
    GOLDEN_TROPHY_DATA_URL,
    makeRacerSvgDataUrl,
    getRacerLabel,
    createRacePlan,
    getHorizonStart,
    getCameraStateAtProgress,
    getPositionsAtProgress,
  };
})();
