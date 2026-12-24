/* ===================================================
   נהנים בזמן (Nehenim BaZman) - Main Application Logic
   =================================================== */

(function () {
  const DEFAULT_TASKS = [
    { id: 'brush', name: 'צחצוח שיניים', seconds: 120, emoji: '🪥', image: null, builtin: true },
    { id: 'tidy', name: 'סידור החדר', seconds: 300, emoji: '🧸', image: null, builtin: true },
    { id: 'read', name: 'זמן קריאה', seconds: 600, emoji: '📚', image: null, builtin: true },
    { id: 'play', name: 'משחק חופשי', seconds: 900, emoji: '🧩', image: null, builtin: true },
    { id: 'screen', name: 'זמן מסך', seconds: 1200, emoji: '📺', image: null, builtin: true },
    { id: 'calm', name: 'מנוחה ורגיעה', seconds: 180, emoji: '🌙', image: null, builtin: true },
  ];

  // Cute custom SVG: Sheep Head Only (ראש של כבשה בלבד)
  const SHEEP_HEAD_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <radialGradient id="faceGrad" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stop-color="#fff1e3"/>
          <stop offset="100%" stop-color="#f6d8be"/>
        </radialGradient>
      </defs>
      <!-- Ears -->
      <g transform="rotate(-22 22 62)">
        <ellipse cx="22" cy="62" rx="17" ry="9.5" fill="#f5dbc4" stroke="#cbb5a0" stroke-width="2.5"/>
        <ellipse cx="23" cy="63" rx="10.5" ry="5" fill="#ffb3c6"/>
      </g>
      <g transform="rotate(22 98 62)">
        <ellipse cx="98" cy="62" rx="17" ry="9.5" fill="#f5dbc4" stroke="#cbb5a0" stroke-width="2.5"/>
        <ellipse cx="97" cy="63" rx="10.5" ry="5" fill="#ffb3c6"/>
      </g>
      <!-- Outer Wool Outline -->
      <g fill="#d7cec4">
        <circle cx="60" cy="34" r="21.5"/>
        <circle cx="38" cy="42" r="18"/>
        <circle cx="82" cy="42" r="18"/>
        <circle cx="29" cy="63" r="15.5"/>
        <circle cx="91" cy="63" r="15.5"/>
        <circle cx="38" cy="83" r="15.5"/>
        <circle cx="82" cy="83" r="15.5"/>
        <circle cx="60" cy="90" r="16.5"/>
      </g>
      <!-- Fluffy White Wool -->
      <g fill="#ffffff">
        <circle cx="60" cy="34" r="19"/>
        <circle cx="38" cy="42" r="15.5"/>
        <circle cx="82" cy="42" r="15.5"/>
        <circle cx="29" cy="63" r="13"/>
        <circle cx="91" cy="63" r="13"/>
        <circle cx="38" cy="83" r="13"/>
        <circle cx="82" cy="83" r="13"/>
        <circle cx="60" cy="90" r="14"/>
        <circle cx="60" cy="62" r="32"/>
      </g>
      <!-- Face -->
      <ellipse cx="60" cy="69" rx="28" ry="25" fill="url(#faceGrad)" stroke="#d8c1ad" stroke-width="2.2"/>
      <!-- Forehead Fluffy Wool Bangs -->
      <g fill="#ffffff" stroke="#e5ddd4" stroke-width="1.6">
        <circle cx="46" cy="45" r="11.5"/>
        <circle cx="74" cy="45" r="11.5"/>
        <circle cx="60" cy="42" r="13.5"/>
      </g>
      <g fill="#ffffff">
        <circle cx="46" cy="44" r="10.5"/>
        <circle cx="74" cy="44" r="10.5"/>
        <circle cx="60" cy="41" r="12.5"/>
        <circle cx="53" cy="46" r="8.5"/>
        <circle cx="67" cy="46" r="8.5"/>
      </g>
      <!-- Eyes -->
      <circle cx="48" cy="67" r="5" fill="#2d264b"/>
      <circle cx="46.4" cy="65.2" r="1.9" fill="#ffffff"/>
      <circle cx="50" cy="68.8" r="0.9" fill="#ffffff"/>
      <circle cx="72" cy="67" r="5" fill="#2d264b"/>
      <circle cx="70.4" cy="65.2" r="1.9" fill="#ffffff"/>
      <circle cx="74" cy="68.8" r="0.9" fill="#ffffff"/>
      <!-- Rosy Cheeks -->
      <ellipse cx="39.5" cy="75.5" rx="5.8" ry="3.6" fill="#ff9eb5" opacity="0.65"/>
      <ellipse cx="80.5" cy="75.5" rx="5.8" ry="3.6" fill="#ff9eb5" opacity="0.65"/>
      <!-- Cute Nose & Smile -->
      <path d="M55.5 73.5 Q60 71 64.5 73.5 Q60 78.5 55.5 73.5 Z" fill="#e58c97"/>
      <path d="M60 77.5 L60 81.5 M53.5 80.5 Q56.8 85 60 81.5 Q63.2 85 66.5 80.5" fill="none" stroke="#7d5357" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `.trim();
  const SHEEP_HEAD_DATA_URL = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SHEEP_HEAD_SVG);

  const AVATAR_EMOJIS = ['sheep_head', '🐑', '🦄', '🚀', '🦖', '🐶', '🐱', '🦁', '🦋', '🤖', '🧚', '🐻', '🦊', '🌟'];
  const TASK_EMOJIS = ['🪥', '🧸', '📚', '🎨', '🎹', '⚽', '🍎', '🛁', '🧩', '📺', '🚴', '🌙'];

  function createDefaultState() {
    return {
      childName: '',
      hasSeenWelcomeNamePrompt: false,
      finishMessage: 'כל הכבוד! הזמן נגמר!',
      theme: 'rainbow',
      mode: 'ring', // 'ring' | 'journey' | 'reveal'
      stars: 0,
      muted: false,
      avatarEmoji: 'sheep_head',
      defaultAvatarMigratedToSheepHead: true,
      clearedRecordingsMigrationV1: true,
      avatarImage: null,
      surpriseImage: null,
      bgImage: null,
      bgDim: 45,
      builtinSound: 'fanfare',
      customAudioDataUrl: null,
      customAudioName: '',
      customVoiceDataUrl: null,
      customHalfwayVoiceDataUrl: null,
      voiceLocked: false,
      voiceLockPin: '',
      voiceHideUnlock: false,
      chimeBeforeVoice: true,
      chimeBeforeHalfway: true,
      uiSounds: true,
      countdownTicks: true,
      voicePrompts: true,
      bgMusicEnabled: true,
      bgMusicTrack: 'auto',
      bgMusicVolume: 45,
      parentLock: false,
      lockRaceCharsToSheep: false,
      ownerPassSalt: '',
      ownerPassHash: '',
      tasks: DEFAULT_TASKS.map((t) => ({ ...t })),
      activeTaskId: 'brush',
      totalSeconds: 120,
      journeyWorld: 'meadow',
      journeyChar: 'sheep',
      journeyCustomBg: null,
    };
  }

  let state = createDefaultState();

  // Runtime timer variables
  let remainingMs = state.totalSeconds * 1000;
  let isRunning = false;
  let endTimestamp = 0;
  let rafId = null;
  let halfwayTriggered = false;
  let oneMinTriggered = false;
  let lastTickSecond = -1;
  let lastTickTime = 0;
  let worldScrollPx = 0;
  let sceneryHalfWidth = 0;
  let isRaceFocusMode = false;
  let enteredNativeFullscreenForRace = false;
  let isTimerFocusMode = false;
  let enteredNativeFullscreenForTimer = false;
  let racePlan = window.KidsTimerRace.createRacePlan(state.totalSeconds);
  let raceLaneNodes = [];
  let builtRaceCharKey = '';
  let balloonOrder = [];
  let poppedBalloonsCount = 0;
  let audioUnlockedByUser = false;
  let isOnHome = true;
  let pendingCelebrationTimer = null;

  // Task modal temp variables
  let pendingTaskEmoji = '🎨';
  let pendingTaskImage = null;

  // Voice recorder variables
  let mediaRecorder = null;
  let recordChunks = [];
  let recordTimer = null;
  let recordInterval = null;
  let recordSecondsElapsed = 0;

  let halfwayRecorder = null;
  let halfwayRecordChunks = [];
  let halfwayRecordTimer = null;
  let halfwayRecordInterval = null;
  let halfwayRecordSecondsElapsed = 0;

  // Owner / Admin Lock Mode (ONLY unlocked with owner's secret password)
  let isOwnerMode = false;
  let activeOwnerAuthHash = '';

  // Pure-JS SHA-256 (works identically on https://, localhost, and file://)
  function sha256Hex(input) {
    const str = unescape(encodeURIComponent(String(input)));
    const bytes = [];
    for (let i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);

    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const rotr = (n, x) => (x >>> n) | (x << (32 - n));

    for (let offset = 0; offset < bytes.length; offset += 64) {
      const W = new Array(64);
      for (let i = 0; i < 16; i++) {
        W[i] =
          (bytes[offset + i * 4] << 24) |
          (bytes[offset + i * 4 + 1] << 16) |
          (bytes[offset + i * 4 + 2] << 8) |
          bytes[offset + i * 4 + 3];
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3);
        const s1 = rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H = [
        (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
        (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0,
      ];
    }
    return H.map((v) => v.toString(16).padStart(8, '0')).join('');
  }

  function makeRandomSalt() {
    const arr = new Uint8Array(12);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  function hashOwnerPassword(salt, password) {
    return sha256Hex(`${salt}:${password}`);
  }

  function buildOwnerSiteConfigObject() {
    return {
      ownerPassSalt: state.ownerPassSalt || '',
      ownerPassHash: state.ownerPassHash || '',
      avatarEmoji: state.avatarEmoji || 'sheep_head',
      avatarImage: state.avatarImage || null,
      lockRaceCharsToSheep: !!state.lockRaceCharsToSheep,
      customVoiceDataUrl: state.customVoiceDataUrl || null,
      customHalfwayVoiceDataUrl: state.customHalfwayVoiceDataUrl || null,
      chimeBeforeVoice: state.chimeBeforeVoice !== false,
      chimeBeforeHalfway: state.chimeBeforeHalfway !== false,
      builtinSound: state.builtinSound || 'fanfare',
      customAudioDataUrl: state.customAudioDataUrl || null,
      customAudioName: state.customAudioName || '',
      voicePrompts: state.voicePrompts !== false,
      updatedAt: new Date().toISOString(),
    };
  }

  function applyOwnerSiteConfigToState(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    const hasOwnerLock =
      !!cfg.ownerPassHash ||
      !!cfg.customVoiceDataUrl ||
      !!cfg.customHalfwayVoiceDataUrl ||
      !!cfg.avatarImage ||
      !!cfg.lockRaceCharsToSheep;
    if (!hasOwnerLock) return;

    if (cfg.ownerPassSalt) state.ownerPassSalt = cfg.ownerPassSalt;
    if (cfg.ownerPassHash) state.ownerPassHash = cfg.ownerPassHash;
    if (cfg.avatarEmoji) state.avatarEmoji = cfg.avatarEmoji;
    if (cfg.avatarImage !== undefined) state.avatarImage = cfg.avatarImage;
    if (typeof cfg.lockRaceCharsToSheep === 'boolean') state.lockRaceCharsToSheep = cfg.lockRaceCharsToSheep;
    if (cfg.customVoiceDataUrl !== undefined) state.customVoiceDataUrl = cfg.customVoiceDataUrl;
    if (cfg.customHalfwayVoiceDataUrl !== undefined) state.customHalfwayVoiceDataUrl = cfg.customHalfwayVoiceDataUrl;
    if (typeof cfg.chimeBeforeVoice === 'boolean') state.chimeBeforeVoice = cfg.chimeBeforeVoice;
    if (typeof cfg.chimeBeforeHalfway === 'boolean') state.chimeBeforeHalfway = cfg.chimeBeforeHalfway;
    if (cfg.builtinSound) state.builtinSound = cfg.builtinSound;
    if (cfg.customAudioDataUrl !== undefined) state.customAudioDataUrl = cfg.customAudioDataUrl;
    if (cfg.customAudioName !== undefined) state.customAudioName = cfg.customAudioName;
    if (typeof cfg.voicePrompts === 'boolean') state.voicePrompts = cfg.voicePrompts;
    if (state.lockRaceCharsToSheep && !isOwnerMode) {
      state.journeyChar = 'sheep';
    }
  }

  async function saveOwnerSiteConfigToServer(silent = true) {
    const cfg = buildOwnerSiteConfigObject();
    window.KIDS_TIMER_SITE_CONFIG = cfg;
    if (!location.protocol.startsWith('http')) return false;
    try {
      const res = await fetch('/api/site-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authPassHash: activeOwnerAuthHash || state.ownerPassHash,
          config: cfg,
        }),
      });
      if (res.ok) {
        activeOwnerAuthHash = cfg.ownerPassHash || activeOwnerAuthHash;
        if (!silent) showToast('💾 קובץ האתר (site-config.js) נשמר ישירות בתיקייה!');
        return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  }

  async function loadOwnerSiteConfigFromServer() {
    if (!location.protocol.startsWith('http')) return null;
    try {
      const res = await fetch('/api/site-config');
      if (!res.ok) return null;
      const data = await res.json();
      return data && data.exists && data.config ? data.config : null;
    } catch (_) {
      return null;
    }
  }

  function downloadSiteConfigFile() {
    const cfg = buildOwnerSiteConfigObject();
    const header =
      '/* ==========================================================\n' +
      '   נהנים בזמן - Owner Site Configuration (Read-Only Public)\n' +
      '   Upload this file together with the website files so visitors\n' +
      '   hear your recordings and see your locked sheep icon.\n' +
      '   ========================================================== */\n';
    const content = header + 'window.KIDS_TIMER_SITE_CONFIG = ' + JSON.stringify(cfg, null, 2) + ';\n';
    const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-config.js';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('⬇️ הקובץ site-config.js הורד — העלי אותו יחד עם קבצי האתר!');
  }

  function setOwnerMode(enabled) {
    isOwnerMode = !!enabled;
    document.body.classList.toggle('is-owner-mode', isOwnerMode);
    if (!isOwnerMode) {
      activeOwnerAuthHash = '';
      if (state.lockRaceCharsToSheep) {
        state.journeyChar = 'sheep';
      }
    }
    renderProfileAndTheme();
    populateCustomizeModal();
    populateOwnerPanel();
  }

  // DOM References
  const $ = (id) => document.getElementById(id);

  const els = {
    body: document.body,
    brandLogo: $('brandLogo'),
    customBgLayer: $('customBgLayer'),
    customBgImg: $('customBgImg'),
    customBgOverlay: $('customBgOverlay'),
    appTitle: $('appTitle'),
    childGreeting: $('childGreeting'),
    headerHomeBtn: $('headerHomeBtn'),
    homeScreen: $('homeScreen'),
    timerView: $('timerView'),
    homeMascotImg: $('homeMascotImg'),
    homeTitle: $('homeTitle'),
    homeSubtitle: $('homeSubtitle'),
    changeNameQuickBtn: $('changeNameQuickBtn'),
    welcomeNameModal: $('welcomeNameModal'),
    welcomeNameForm: $('welcomeNameForm'),
    welcomeNameInput: $('welcomeNameInput'),
    welcomeNameMascotImg: $('welcomeNameMascotImg'),
    welcomeNameSkipBtn: $('welcomeNameSkipBtn'),
    welcomeNameCloseBtn: $('welcomeNameCloseBtn'),
    backToHomeBtn: $('backToHomeBtn'),
    timerFocusBtn: $('timerFocusBtn'),
    timerFocusHud: $('timerFocusHud'),
    timerFocusTime: $('timerFocusTime'),
    timerFocusStatus: $('timerFocusStatus'),
    timerFocusPlayPauseBtn: $('timerFocusPlayPauseBtn'),
    timerFocusExitBtn: $('timerFocusExitBtn'),
    starBadgeBtn: $('starBadgeBtn'),
    starCount: $('starCount'),
    bgMusicBtn: $('bgMusicBtn'),
    bgMusicBtnText: $('bgMusicBtnText'),
    muteBtn: $('muteBtn'),
    fullscreenBtn: $('fullscreenBtn'),
    ownerModeBadge: $('ownerModeBadge'),
    quickRecordBtn: $('quickRecordBtn'),
    customizeBtn: $('customizeBtn'),
    lockIndicator: $('lockIndicator'),
    activeTaskVisual: $('activeTaskVisual'),
    activeTaskName: $('activeTaskName'),
    modeRing: $('modeRing'),
    modeJourney: $('modeJourney'),
    modeReveal: $('modeReveal'),
    modeBalloons: $('modeBalloons'),
    modeGarden: $('modeGarden'),
    modeRocket: $('modeRocket'),
    modeRoof: $('modeRoof'),
    modeIcecream: $('modeIcecream'),
    modeMonkey: $('modeMonkey'),
    modeBubble: $('modeBubble'),
    modeTightrope: $('modeTightrope'),
    modeBridge: $('modeBridge'),
    modeBoulder: $('modeBoulder'),
    ringWrapper: document.querySelector('.ring-wrapper'),
    ringProgress: $('ringProgress'),
    ringAvatarBox: $('ringAvatarBox'),
    ringAvatarImg: $('ringAvatarImg'),
    ringAvatarEmoji: $('ringAvatarEmoji'),
    timeDisplayRing: $('timeDisplayRing'),
    statusPhrase: $('statusPhrase'),
    timeDisplayJourney: $('timeDisplayJourney'),
    journeyPercent: $('journeyPercent'),
    raceFocusBtn: $('raceFocusBtn'),
    raceExpandQuickBtn: $('raceExpandQuickBtn'),
    raceFocusHud: $('raceFocusHud'),
    raceFocusTime: $('raceFocusTime'),
    raceFocusLeader: $('raceFocusLeader'),
    raceFocusLeaderDot: $('raceFocusLeaderDot'),
    raceFocusLeaderText: $('raceFocusLeaderText'),
    raceFocusPlayPauseBtn: $('raceFocusPlayPauseBtn'),
    raceFocusExitBtn: $('raceFocusExitBtn'),
    openJourneyWorldBtn: $('openJourneyWorldBtn'),
    openJourneyCharsBtn: $('openJourneyCharsBtn'),
    journeyScene: $('journeyScene'),
    journeyCustomBgImg: $('journeyCustomBgImg'),
    journeyWorldTag: $('journeyWorldTag'),
    journeySkyDeco: $('journeySkyDeco'),
    raceSceneryTrack: $('raceSceneryTrack'),
    raceHorizonAlert: $('raceHorizonAlert'),
    raceHorizonMist: $('raceHorizonMist'),
    raceStartGate: $('raceStartGate'),
    raceFinishGate: $('raceFinishGate'),
    raceLanes: $('raceLanes'),
    journeyGoalImg: $('journeyGoalImg'),
    journeyGoalEmoji: $('journeyGoalEmoji'),
    journeyPhrase: $('journeyPhrase'),
    journeyWorldModal: $('journeyWorldModal'),
    journeyWorldsGrid: $('journeyWorldsGrid'),
    journeyBgDropzone: $('journeyBgDropzone'),
    journeyBgInput: $('journeyBgInput'),
    journeyBgPreview: $('journeyBgPreview'),
    journeyBgHint: $('journeyBgHint'),
    clearJourneyBgBtn: $('clearJourneyBgBtn'),
    journeyCharsModal: $('journeyCharsModal'),
    journeyCharsGrid: $('journeyCharsGrid'),
    timeDisplayReveal: $('timeDisplayReveal'),
    revealProgressText: $('revealProgressText'),
    quickUploadSurpriseBtn: $('quickUploadSurpriseBtn'),
    quickSurpriseInput: $('quickSurpriseInput'),
    revealFrame: document.querySelector('.reveal-frame'),
    revealMedia: $('revealMedia'),
    revealImage: $('revealImage'),
    revealDefaultArt: $('revealDefaultArt'),
    revealMist: $('revealMist'),
    // Mode 4: Balloons
    timeDisplayBalloons: $('timeDisplayBalloons'),
    balloonsLeftBadge: $('balloonsLeftBadge'),
    balloonsField: $('balloonsField'),
    balloonsPhrase: $('balloonsPhrase'),
    // Mode 5: Garden
    timeDisplayGarden: $('timeDisplayGarden'),
    gardenStageBadge: $('gardenStageBadge'),
    gardenButterflies: $('gardenButterflies'),
    gardenSeed: $('gardenSeed'),
    gardenDrops: $('gardenDrops'),
    gardenStem: $('gardenStem'),
    gardenLeafLeft: $('gardenLeafLeft'),
    gardenLeafRight: $('gardenLeafRight'),
    gardenFlowerHead: $('gardenFlowerHead'),
    gardenPhrase: $('gardenPhrase'),
    // Mode 6: Rocket
    timeDisplayRocket: $('timeDisplayRocket'),
    rocketAltitudeBadge: $('rocketAltitudeBadge'),
    rocketGoalPlanet: $('rocketGoalPlanet'),
    rocketTrailFill: $('rocketTrailFill'),
    rocketShip: $('rocketShip'),
    rocketPilotImg: $('rocketPilotImg'),
    rocketPhrase: $('rocketPhrase'),
    // Mode 7: Roof & Trampoline
    timeDisplayRoof: $('timeDisplayRoof'),
    roofStatusBadge: $('roofStatusBadge'),
    roofSpeechBubble: $('roofSpeechBubble'),
    roofRescueGroup: $('roofRescueGroup'),
    roofTrampolineMat: $('roofTrampolineMat'),
    roofWindLines: $('roofWindLines'),
    roofBoingGroup: $('roofBoingGroup'),
    roofGuyPos: $('roofGuyPos'),
    roofGuyAnim: $('roofGuyAnim'),
    roofFaceWorried: $('roofFaceWorried'),
    roofFaceHappy: $('roofFaceHappy'),
    roofPhrase: $('roofPhrase'),
    // Mode 8: Ice Cream Tower
    timeDisplayIcecream: $('timeDisplayIcecream'),
    icecreamStatusBadge: $('icecreamStatusBadge'),
    icecreamSpeechBubble: $('icecreamSpeechBubble'),
    icecreamStack: $('icecreamStack'),
    icecreamStackAnim: $('icecreamStackAnim'),
    icecreamBowlBack: $('icecreamBowlBack'),
    icecreamRescueGroup: $('icecreamRescueGroup'),
    icecreamPartyGroup: $('icecreamPartyGroup'),
    iceKidWorried: $('iceKidWorried'),
    iceKidHappy: $('iceKidHappy'),
    icecreamPhrase: $('icecreamPhrase'),
    // Mode 9: Cheeky Monkey
    timeDisplayMonkey: $('timeDisplayMonkey'),
    monkeyStatusBadge: $('monkeyStatusBadge'),
    monkeySpeechBubble: $('monkeySpeechBubble'),
    monkeySurpriseGroup: $('monkeySurpriseGroup'),
    monkeyPos: $('monkeyPos'),
    monkeyAnim: $('monkeyAnim'),
    monkeyPartyGroup: $('monkeyPartyGroup'),
    monkeyPhrase: $('monkeyPhrase'),
    // Mode 10: Giant Bubble
    timeDisplayBubble: $('timeDisplayBubble'),
    bubbleStatusBadge: $('bubbleStatusBadge'),
    bubbleSpeechBubble: $('bubbleSpeechBubble'),
    bubbleKidAnim: $('bubbleKidAnim'),
    giantBubbleWrap: $('giantBubbleWrap'),
    giantBubbleAnim: $('giantBubbleAnim'),
    bubbleShowerGroup: $('bubbleShowerGroup'),
    bubblePhrase: $('bubblePhrase'),
    // Mode 11: Tightrope Walker
    timeDisplayTightrope: $('timeDisplayTightrope'),
    tightropeStatusBadge: $('tightropeStatusBadge'),
    tightropeSpeechBubble: $('tightropeSpeechBubble'),
    tightropeRescueGroup: $('tightropeRescueGroup'),
    tightropeNetMat: $('tightropeNetMat'),
    tightropeBoingGroup: $('tightropeBoingGroup'),
    tightropeGuyPos: $('tightropeGuyPos'),
    tightropeGuyAnim: $('tightropeGuyAnim'),
    tightropePole: $('tightropePole'),
    tightropeFaceWorried: $('tightropeFaceWorried'),
    tightropeFaceHappy: $('tightropeFaceHappy'),
    tightropePhrase: $('tightropePhrase'),
    // Mode 12: Lava Bridge
    timeDisplayBridge: $('timeDisplayBridge'),
    bridgeStatusBadge: $('bridgeStatusBadge'),
    bridgeSpeechBubble: $('bridgeSpeechBubble'),
    bPlank0: $('bPlank0'),
    bPlank1: $('bPlank1'),
    bPlank2: $('bPlank2'),
    bPlank3: $('bPlank3'),
    bPlank4: $('bPlank4'),
    bPlank5: $('bPlank5'),
    bPlank6: $('bPlank6'),
    bridgeHeliGroup: $('bridgeHeliGroup'),
    bridgeGuyPos: $('bridgeGuyPos'),
    bridgeGuyAnim: $('bridgeGuyAnim'),
    bridgeFaceWorried: $('bridgeFaceWorried'),
    bridgeFaceHappy: $('bridgeFaceHappy'),
    bridgeRescueBurst: $('bridgeRescueBurst'),
    bridgePhrase: $('bridgePhrase'),
    // Mode 13: Rolling Boulder
    timeDisplayBoulder: $('timeDisplayBoulder'),
    boulderStatusBadge: $('boulderStatusBadge'),
    boulderSpeechBubble: $('boulderSpeechBubble'),
    boulderSpring: $('boulderSpring'),
    boulderRockPos: $('boulderRockPos'),
    boulderRockSpin: $('boulderRockSpin'),
    boulderStoneArt: $('boulderStoneArt'),
    boulderBeachBall: $('boulderBeachBall'),
    boulderRunnerPos: $('boulderRunnerPos'),
    boulderRunnerAnim: $('boulderRunnerAnim'),
    boulderFaceWorried: $('boulderFaceWorried'),
    boulderFaceHappy: $('boulderFaceHappy'),
    boulderPartyGroup: $('boulderPartyGroup'),
    boulderPhrase: $('boulderPhrase'),
    startPauseBtn: $('startPauseBtn'),
    startPauseIcon: $('startPauseIcon'),
    startPauseText: $('startPauseText'),
    resetBtn: $('resetBtn'),
    addMinBtn: $('addMinBtn'),
    customMinutes: $('customMinutes'),
    customSeconds: $('customSeconds'),
    minutesUpBtn: $('minutesUpBtn'),
    minutesDownBtn: $('minutesDownBtn'),
    secondsUpBtn: $('secondsUpBtn'),
    secondsDownBtn: $('secondsDownBtn'),
    applyCustomTimeBtn: $('applyCustomTimeBtn'),
    tasksGrid: $('tasksGrid'),
    addTaskBtn: $('addTaskBtn'),
    customizeModal: $('customizeModal'),
    taskModal: $('taskModal'),
    moreTimersBtn: $('moreTimersBtn'),
    allTimersModal: $('allTimersModal'),
    allTimersTitle: $('allTimersTitle'),
    allTimersGrid: $('allTimersGrid'),
    scrollHelperRail: $('scrollHelperRail'),
    scrollUpBtn: $('scrollUpBtn'),
    scrollDownBtn: $('scrollDownBtn'),
    scrollTrack: $('scrollTrack'),
    scrollThumb: $('scrollThumb'),
    // Customize Media
    avatarDropzone: $('avatarDropzone'),
    avatarFileInput: $('avatarFileInput'),
    avatarPreview: $('avatarPreview'),
    avatarDropHint: $('avatarDropHint'),
    clearAvatarBtn: $('clearAvatarBtn'),
    avatarEmojiPicker: $('avatarEmojiPicker'),
    surpriseDropzone: $('surpriseDropzone'),
    surpriseFileInput: $('surpriseFileInput'),
    surprisePreview: $('surprisePreview'),
    surpriseDropHint: $('surpriseDropHint'),
    clearSurpriseBtn: $('clearSurpriseBtn'),
    bgDropzone: $('bgDropzone'),
    bgFileInput: $('bgFileInput'),
    bgPreview: $('bgPreview'),
    bgDropHint: $('bgDropHint'),
    clearBgBtn: $('clearBgBtn'),
    bgDimSlider: $('bgDimSlider'),
    bgDimValue: $('bgDimValue'),
    // Customize Audio
    recordHalfwayVoiceBtn: $('recordHalfwayVoiceBtn'),
    uploadHalfwayVoiceBtn: $('uploadHalfwayVoiceBtn'),
    halfwayVoiceFileInput: $('halfwayVoiceFileInput'),
    recordHalfwayStatus: $('recordHalfwayStatus'),
    halfwayVoiceBox: $('halfwayVoiceBox'),
    halfwayVoicePreview: $('halfwayVoicePreview'),
    clearHalfwayVoiceBtn: $('clearHalfwayVoiceBtn'),
    testHalfwayVoiceBtn: $('testHalfwayVoiceBtn'),
    toggleChimeBeforeHalfway: $('toggleChimeBeforeHalfway'),
    uploadFinishVoiceBtn: $('uploadFinishVoiceBtn'),
    finishVoiceFileInput: $('finishVoiceFileInput'),
    builtinSoundSelect: $('builtinSoundSelect'),
    testSoundBtn: $('testSoundBtn'),
    audioDropzone: $('audioDropzone'),
    audioFileInput: $('audioFileInput'),
    audioDropHint: $('audioDropHint'),
    clearAudioBtn: $('clearAudioBtn'),
    customAudioPlayerBox: $('customAudioPlayerBox'),
    customAudioName: $('customAudioName'),
    customAudioPreview: $('customAudioPreview'),
    recorderControlsRow: $('recorderControlsRow'),
    voiceLockedBanner: $('voiceLockedBanner'),
    recordVoiceBtn: $('recordVoiceBtn'),
    recordStatus: $('recordStatus'),
    voiceRecordingBox: $('voiceRecordingBox'),
    voiceRecordingLabel: $('voiceRecordingLabel'),
    voiceRecordingPreview: $('voiceRecordingPreview'),
    clearVoiceBtn: $('clearVoiceBtn'),
    testVoiceFinishBtn: $('testVoiceFinishBtn'),
    lockVoiceBtn: $('lockVoiceBtn'),
    unlockVoiceBtn: $('unlockVoiceBtn'),
    toggleChimeBeforeVoice: $('toggleChimeBeforeVoice'),
    voiceLockModal: $('voiceLockModal'),
    voiceLockForm: $('voiceLockForm'),
    voicePinInput: $('voicePinInput'),
    voiceHideUnlockCheckbox: $('voiceHideUnlockCheckbox'),
    voiceUnlockModal: $('voiceUnlockModal'),
    voiceUnlockForm: $('voiceUnlockForm'),
    voiceUnlockPinInput: $('voiceUnlockPinInput'),
    toggleBgMusic: $('toggleBgMusic'),
    bgMusicTrackSelect: $('bgMusicTrackSelect'),
    bgMusicVolumeSlider: $('bgMusicVolumeSlider'),
    bgMusicVolumeValue: $('bgMusicVolumeValue'),
    toggleUiSounds: $('toggleUiSounds'),
    toggleCountdownTicks: $('toggleCountdownTicks'),
    toggleVoicePrompts: $('toggleVoicePrompts'),
    // Customize Profile
    childNameInput: $('childNameInput'),
    finishMessageInput: $('finishMessageInput'),
    toggleParentLock: $('toggleParentLock'),
    exportProfileBtn: $('exportProfileBtn'),
    importProfileBtn: $('importProfileBtn'),
    importProfileInput: $('importProfileInput'),
    resetStarsBtn: $('resetStarsBtn'),
    resetAllBtn: $('resetAllBtn'),
    // Task Modal
    newTaskForm: $('newTaskForm'),
    taskNameInput: $('taskNameInput'),
    taskMinutesInput: $('taskMinutesInput'),
    taskSecondsInput: $('taskSecondsInput'),
    taskEmojiPicker: $('taskEmojiPicker'),
    taskImgDropzone: $('taskImgDropzone'),
    taskImgInput: $('taskImgInput'),
    taskImgPreview: $('taskImgPreview'),
    taskImgHint: $('taskImgHint'),
    // Owner Auth & Dashboard
    ownerAuthModal: $('ownerAuthModal'),
    ownerAuthTitle: $('ownerAuthTitle'),
    ownerAuthDesc: $('ownerAuthDesc'),
    ownerAuthForm: $('ownerAuthForm'),
    ownerPassLabel: $('ownerPassLabel'),
    ownerPassInput: $('ownerPassInput'),
    ownerPassConfirmGroup: $('ownerPassConfirmGroup'),
    ownerPassConfirmInput: $('ownerPassConfirmInput'),
    ownerAuthSubmitBtn: $('ownerAuthSubmitBtn'),
    ownerPanelModal: $('ownerPanelModal'),
    ownerHalfwayStatusPill: $('ownerHalfwayStatusPill'),
    ownerFinishStatusPill: $('ownerFinishStatusPill'),
    ownerOpenAudioBtn: $('ownerOpenAudioBtn'),
    ownerOpenAvatarBtn: $('ownerOpenAvatarBtn'),
    toggleLockRaceChars: $('toggleLockRaceChars'),
    ownerSaveServerBtn: $('ownerSaveServerBtn'),
    ownerDownloadConfigBtn: $('ownerDownloadConfigBtn'),
    ownerChangePassForm: $('ownerChangePassForm'),
    ownerNewPassInput: $('ownerNewPassInput'),
    ownerLogoutBtn: $('ownerLogoutBtn'),
    // Celebration
    celebrationOverlay: $('celebrationOverlay'),
    celebrationWinnerBanner: $('celebrationWinnerBanner'),
    celebrationWinnerImg: $('celebrationWinnerImg'),
    celebrationWinnerText: $('celebrationWinnerText'),
    celebrationImg: $('celebrationImg'),
    celebrationEmoji: $('celebrationEmoji'),
    celebrationTitle: $('celebrationTitle'),
    celebrationSubtitle: $('celebrationSubtitle'),
    celebrationReplayBtn: $('celebrationReplayBtn'),
    celebrationCloseBtn: $('celebrationCloseBtn'),
    confettiCanvas: $('confettiCanvas'),
    toastContainer: $('toastContainer'),
  };

  // Ring geometry
  const RING_RADIUS = 134;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  els.ringProgress.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
  els.ringProgress.style.strokeDashoffset = '0';

  /* ---------------- Helpers ---------------- */
  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    els.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  function formatTime(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function formatShortDuration(seconds) {
    if (seconds < 60) return `${seconds} שנ'`;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return s === 0 ? `${m} דק'` : `${m}:${String(s).padStart(2, '0')} דק'`;
  }

  function persist() {
    window.KidsTimerStorage.saveState(state);
  }

  function syncBgMusic() {
    const AudioEngine = window.KidsTimerAudio;
    if (!AudioEngine || typeof AudioEngine.startBgMusic !== 'function') return;

    const musicOn = state.bgMusicEnabled !== false && !state.muted;
    if (els.bgMusicBtn) {
      els.bgMusicBtn.classList.toggle('active', musicOn);
      if (els.bgMusicBtnText) {
        els.bgMusicBtnText.textContent = musicOn ? 'מנגינה' : 'ללא מנגינה';
      }
    }

    AudioEngine.setBgMusicVolume(state.bgMusicVolume ?? 45);

    const isRecordingNow =
      (mediaRecorder && mediaRecorder.state === 'recording') ||
      (halfwayRecorder && halfwayRecorder.state === 'recording');

    if (!audioUnlockedByUser || !musicOn || isRecordingNow || !els.celebrationOverlay.hidden) {
      AudioEngine.stopBgMusic();
      return;
    }

    const trackChoice = state.bgMusicTrack || 'auto';
    const targetTrack =
      trackChoice !== 'auto'
        ? trackChoice
        : !isOnHome && isRunning
          ? state.mode || 'ring'
          : 'general';

    AudioEngine.startBgMusic(targetTrack);
  }

  function showHomeScreen() {
    if (isRaceFocusMode) exitRaceFocusMode(true);
    if (isTimerFocusMode) exitTimerFocusMode(true);
    if (isRunning) pauseTimer();
    isOnHome = true;
    els.homeScreen.hidden = false;
    els.timerView.hidden = true;
    els.headerHomeBtn.hidden = true;
    syncBgMusic();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function enterTimerMode(mode) {
    state.mode = mode || state.mode || 'ring';
    isOnHome = false;
    els.homeScreen.hidden = true;
    els.timerView.hidden = false;
    els.headerHomeBtn.hidden = false;
    renderMode();
    renderTimerDisplay();
    syncBgMusic();
    persist();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function savePermanentVoiceToServer() {
    if (!location.protocol.startsWith('http')) return false;
    try {
      const res = await fetch('/api/permanent-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customVoiceDataUrl: state.customVoiceDataUrl,
          voiceLocked: state.voiceLocked,
          voiceLockPin: state.voiceLockPin,
          voiceHideUnlock: state.voiceHideUnlock,
          chimeBeforeVoice: state.chimeBeforeVoice,
        }),
      });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  async function deletePermanentVoiceFromServer(pin) {
    if (!location.protocol.startsWith('http')) return;
    try {
      await fetch('/api/permanent-voice', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
    } catch (_) {}
  }

  async function loadPermanentVoiceFromServer() {
    if (!location.protocol.startsWith('http')) return null;
    try {
      const res = await fetch('/api/permanent-voice');
      if (!res.ok) return null;
      const data = await res.json();
      return data && data.exists && data.customVoiceDataUrl ? data : null;
    } catch (_) {
      return null;
    }
  }

  /* ---------------- Multi-Racer Journey ---------------- */
  function getRacerImageSrc(charId, idx) {
    if (charId === 'custom_photo' && state.avatarImage) {
      return state.avatarImage;
    }
    return window.KidsTimerRace.makeRacerSvgDataUrl(charId || 'sheep', idx);
  }

  function buildRaceLanes(force = false) {
    const Race = window.KidsTimerRace;
    const charId = state.journeyChar === 'custom_photo' && !state.avatarImage ? 'sheep' : (state.journeyChar || 'sheep');
    const charKey = charId + '|' + (charId === 'custom_photo' ? (state.avatarImage || '').slice(0, 60) : '');
    if (!force && raceLaneNodes.length === 4 && builtRaceCharKey === charKey) {
      return;
    }
    builtRaceCharKey = charKey;
    els.raceLanes.innerHTML = '';
    raceLaneNodes = [];

    for (let i = 0; i < 4; i++) {
      const pal = Race.RACER_PALETTES[i];
      const lane = document.createElement('div');
      lane.className = 'race-lane';

      const rail = document.createElement('div');
      rail.className = 'lane-rail';

      const trackInner = document.createElement('div');
      trackInner.className = 'lane-track-inner';

      const wake = document.createElement('div');
      wake.className = 'lane-wake';
      wake.style.background = `linear-gradient(90deg, transparent 0%, ${pal.light} 42%, ${pal.main} 100%)`;

      const token = document.createElement('div');
      token.className = 'racer-token';
      token.style.borderColor = pal.badge;
      token.title = Race.getRacerLabel(charId, i);

      const shadow = document.createElement('span');
      shadow.className = 'racer-shadow';
      shadow.setAttribute('aria-hidden', 'true');

      const dust = document.createElement('span');
      dust.className = 'racer-dust';
      dust.textContent = '💨';
      dust.setAttribute('aria-hidden', 'true');

      const crown = document.createElement('span');
      crown.className = 'racer-crown';
      crown.textContent = '👑';
      crown.hidden = true;

      const img = document.createElement('img');
      img.src = getRacerImageSrc(charId, i);
      img.alt = Race.getRacerLabel(charId, i);

      token.appendChild(shadow);
      token.appendChild(dust);
      token.appendChild(crown);
      token.appendChild(img);
      trackInner.appendChild(wake);
      trackInner.appendChild(token);
      rail.appendChild(trackInner);
      lane.appendChild(rail);
      els.raceLanes.appendChild(lane);

      raceLaneNodes.push({ wake, token, crown, img });
    }
  }

  function measureSceneryWidth() {
    const firstHalf = els.raceSceneryTrack && els.raceSceneryTrack.firstElementChild;
    sceneryHalfWidth = firstHalf ? firstHalf.getBoundingClientRect().width : 0;
  }

  function applyRaceScrollTransforms(progress) {
    els.journeyScene.style.setProperty('--scroll-x', `${worldScrollPx.toFixed(1)}px`);

    if (!sceneryHalfWidth) measureSceneryWidth();
    if (sceneryHalfWidth > 0 && els.raceSceneryTrack) {
      const sceneryOffset = (worldScrollPx * 0.42) % sceneryHalfWidth;
      els.raceSceneryTrack.style.transform = `translate3d(${-sceneryOffset.toFixed(1)}px, 0, 0)`;
    }

    if (els.raceStartGate) {
      if (progress <= 0) {
        els.raceStartGate.style.transform = 'translate3d(0, 0, 0)';
        els.raceStartGate.style.opacity = '1';
      } else {
        const shiftPx = worldScrollPx * 1.15;
        const opacity = Math.max(0, 1 - shiftPx / 320);
        els.raceStartGate.style.transform = `translate3d(${-shiftPx.toFixed(1)}px, 0, 0)`;
        els.raceStartGate.style.opacity = opacity.toFixed(3);
      }
    }
  }

  function renderJourneyWorld() {
    const Race = window.KidsTimerRace;
    const world = Race.RACE_WORLDS.find((w) => w.id === state.journeyWorld) || Race.RACE_WORLDS[0];
    els.journeyScene.dataset.world = world.id;

    if (state.journeyCustomBg) {
      els.journeyCustomBgImg.src = state.journeyCustomBg;
      els.journeyCustomBgImg.hidden = false;
      els.journeyScene.classList.add('has-custom-bg');
      els.journeyWorldTag.textContent = '🖼️ רקע אישי למסע';
    } else {
      els.journeyCustomBgImg.hidden = true;
      els.journeyCustomBgImg.removeAttribute('src');
      els.journeyScene.classList.remove('has-custom-bg');
      els.journeyWorldTag.textContent = `${world.emoji} ${world.name}`;
    }

    els.journeySkyDeco.innerHTML = '';
    world.deco.forEach((em) => {
      const s = document.createElement('span');
      s.textContent = em;
      els.journeySkyDeco.appendChild(s);
    });

    // Populate seamless repeating parallax scenery strip (2 identical halves)
    if (els.raceSceneryTrack) {
      els.raceSceneryTrack.innerHTML = '';
      const items = (world.scenery && world.scenery.length ? world.scenery : world.deco);
      const repeated = items.concat(items); // Plenty wide even for fullscreen monitors
      for (let h = 0; h < 2; h++) {
        const half = document.createElement('div');
        half.className = 'scenery-half';
        repeated.forEach((em) => {
          const span = document.createElement('span');
          span.className = 'scenery-item';
          span.textContent = em;
          half.appendChild(span);
        });
        els.raceSceneryTrack.appendChild(half);
      }
      sceneryHalfWidth = 0;
      requestAnimationFrame(measureSceneryWidth);
    }

    // Always keep the golden trophy as the Journey finish prize
    els.journeyGoalImg.src = Race.GOLDEN_TROPHY_DATA_URL;
    els.journeyGoalImg.hidden = false;
    els.journeyGoalEmoji.hidden = true;
  }

  function updateRacePositions(progress, finished) {
    if (raceLaneNodes.length !== 4) buildRaceLanes();
    const Race = window.KidsTimerRace;
    const cam = Race.getCameraStateAtProgress(racePlan, finished ? 1 : progress, state.totalSeconds);

    cam.racerScreenX.forEach((x, i) => {
      const node = raceLaneNodes[i];
      if (!node) return;
      node.token.style.left = `${x}%`;
      node.wake.style.left = `${x}%`;
      const isWinnerNow = finished && i === racePlan.winnerIdx;
      const isLiveLeader = !finished && progress > 0.01 && i === cam.leaderIdx;
      node.crown.hidden = !(isLiveLeader || isWinnerNow);
      node.token.classList.toggle('is-leader', isLiveLeader);
      node.token.classList.toggle('is-winner', isWinnerNow);
    });

    // Horizon finish gate (completely off-screen until the final stretch!)
    if (els.raceFinishGate) {
      if (!cam.finishVisible) {
        els.raceFinishGate.style.left = '118%';
        els.raceFinishGate.style.opacity = '0';
        els.raceFinishGate.style.transform = 'scale(0.84)';
        if (els.raceHorizonAlert) els.raceHorizonAlert.hidden = true;
        if (els.raceHorizonMist) els.raceHorizonMist.style.opacity = '1';
      } else {
        const hT = cam.finishHorizonT;
        const fadeIn = Math.min(1, hT / 0.16);
        const scale = 0.84 + 0.16 * Math.min(1, hT / 0.65);
        els.raceFinishGate.style.left = `${cam.finishLineX}%`;
        els.raceFinishGate.style.opacity = fadeIn.toFixed(3);
        els.raceFinishGate.style.transform = `scale(${scale.toFixed(3)})`;
        if (els.raceHorizonAlert) {
          els.raceHorizonAlert.hidden = finished || hT < 0.02;
          els.raceHorizonAlert.textContent =
            hT > 0.72 ? '🔥 ספרינט אחרון לקו הסיום!' : '🏁 רואים את קו הסיום באופק!';
        }
        if (els.raceHorizonMist) {
          els.raceHorizonMist.style.opacity = String(Math.max(0, 1 - hT * 2).toFixed(2));
        }
      }
    }

    applyRaceScrollTransforms(finished ? 1 : progress);

    const charId = state.journeyChar === 'custom_photo' && !state.avatarImage ? 'sheep' : (state.journeyChar || 'sheep');
    const ch = Race.RACE_CHARACTERS.find((c) => c.id === charId);
    const leadVerb = ch && ch.feminine ? 'מובילה' : 'מוביל';
    const winVerb = ch && ch.feminine ? 'המנצחת' : 'המנצח';

    let badgeText = '🏁 מוכנים לזינוק!';
    let leaderColor = null;

    if (finished) {
      const winLabel = Race.getRacerLabel(charId, racePlan.winnerIdx);
      badgeText = `👑 ${winVerb}: ${winLabel}!`;
      leaderColor = Race.RACER_PALETTES[racePlan.winnerIdx].badge;
    } else if (progress > 0 && cam.leaderIdx >= 0) {
      const leadLabel = Race.getRacerLabel(charId, cam.leaderIdx);
      badgeText = `👑 עכשיו ${leadVerb}: ${leadLabel}`;
      leaderColor = Race.RACER_PALETTES[cam.leaderIdx].badge;
    }

    els.journeyPercent.textContent = badgeText;
    if (els.raceFocusLeaderText) {
      els.raceFocusLeaderText.textContent = badgeText;
    }
    if (els.raceFocusLeaderDot) {
      if (leaderColor) {
        els.raceFocusLeaderDot.style.background = leaderColor;
        els.raceFocusLeaderDot.classList.add('visible');
      } else {
        els.raceFocusLeaderDot.classList.remove('visible');
      }
    }

    return cam;
  }

  function enterRaceFocusMode() {
    if (state.mode !== 'journey') {
      state.mode = 'journey';
      renderMode();
    }
    isRaceFocusMode = true;
    document.body.classList.add('race-focus-mode');
    if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
    sceneryHalfWidth = 0;
    requestAnimationFrame(() => {
      measureSceneryWidth();
      renderTimerDisplay();
    });
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          enteredNativeFullscreenForRace = true;
        })
        .catch(() => {
          enteredNativeFullscreenForRace = false;
        });
    }
  }

  function exitRaceFocusMode(alsoExitNative = true) {
    if (!isRaceFocusMode) return;
    isRaceFocusMode = false;
    document.body.classList.remove('race-focus-mode');
    const shouldExitFs = alsoExitNative && enteredNativeFullscreenForRace && document.fullscreenElement;
    enteredNativeFullscreenForRace = false;
    if (shouldExitFs) {
      document.exitFullscreen?.().catch(() => {});
    }
    sceneryHalfWidth = 0;
    requestAnimationFrame(() => {
      measureSceneryWidth();
      renderTimerDisplay();
    });
  }

  function enterTimerFocusMode() {
    if (state.mode === 'journey') {
      enterRaceFocusMode();
      return;
    }
    if (isRaceFocusMode) exitRaceFocusMode(false);
    isTimerFocusMode = true;
    document.body.classList.add('timer-focus-mode');
    if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
    renderTimerDisplay();
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          enteredNativeFullscreenForTimer = true;
        })
        .catch(() => {
          enteredNativeFullscreenForTimer = false;
        });
    }
  }

  function exitTimerFocusMode(alsoExitNative = true) {
    if (!isTimerFocusMode) return;
    isTimerFocusMode = false;
    document.body.classList.remove('timer-focus-mode');
    const shouldExitFs = alsoExitNative && enteredNativeFullscreenForTimer && document.fullscreenElement;
    enteredNativeFullscreenForTimer = false;
    if (shouldExitFs) {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function renderWorldPickerModal() {
    const Race = window.KidsTimerRace;
    els.journeyWorldsGrid.innerHTML = '';
    Race.RACE_WORLDS.forEach((w) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'world-card' + (!state.journeyCustomBg && state.journeyWorld === w.id ? ' active' : '');

      const preview = document.createElement('div');
      preview.className = 'world-preview-box';
      preview.style.background = w.previewGrad;
      preview.textContent = `${w.deco[0]} ${w.emoji} ${w.prizeEmoji}`;

      const title = document.createElement('div');
      title.className = 'world-card-title';
      title.textContent = w.name;

      card.appendChild(preview);
      card.appendChild(title);
      card.addEventListener('click', () => {
        state.journeyWorld = w.id;
        state.journeyCustomBg = null;
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        persist();
        renderJourneyWorld();
        renderWorldPickerModal();
        showToast(`מקום המסע: ${w.name} ${w.emoji}`);
      });
      els.journeyWorldsGrid.appendChild(card);
    });

    if (state.journeyCustomBg) {
      els.journeyBgPreview.src = state.journeyCustomBg;
      els.journeyBgPreview.hidden = false;
      els.journeyBgHint.hidden = true;
      els.clearJourneyBgBtn.hidden = false;
    } else {
      els.journeyBgPreview.hidden = true;
      els.journeyBgHint.hidden = false;
      els.clearJourneyBgBtn.hidden = true;
    }
  }

  function renderCharsPickerModal() {
    const Race = window.KidsTimerRace;
    els.journeyCharsGrid.innerHTML = '';
    const options = Race.RACE_CHARACTERS.slice();
    if (state.avatarImage) {
      options.unshift({ id: 'custom_photo', name: 'התמונה שלי (4 צבעים)', singular: 'שחקן', feminine: false });
    }

    options.forEach((ch) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'char-card' + (state.journeyChar === ch.id ? ' active' : '');

      const squad = document.createElement('div');
      squad.className = 'char-squad-preview';
      for (let i = 0; i < 4; i++) {
        const img = document.createElement('img');
        img.src = getRacerImageSrc(ch.id, i);
        img.alt = ch.name;
        img.style.borderColor = Race.RACER_PALETTES[i].badge;
        squad.appendChild(img);
      }

      const title = document.createElement('div');
      title.className = 'char-card-title';
      title.textContent = ch.name;

      card.appendChild(squad);
      card.appendChild(title);
      card.addEventListener('click', () => {
        state.journeyChar = ch.id;
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        persist();
        buildRaceLanes();
        renderTimerDisplay();
        renderCharsPickerModal();
        showToast(`דמויות המרוץ: ${ch.name}! 🏁`);
      });
      els.journeyCharsGrid.appendChild(card);
    });
  }

  /* ---------------- Mode 4: Balloon Pop Party ---------------- */
  const BALLOON_SPECS = [
    { bg: 'radial-gradient(circle at 30% 30%, #ff9eb5, #ff477e)', knot: '#e11d48', icon: '⭐' },
    { bg: 'radial-gradient(circle at 30% 30%, #fde68a, #f59e0b)', knot: '#d97706', icon: '🌈' },
    { bg: 'radial-gradient(circle at 30% 30%, #7dd3fc, #0284c7)', knot: '#0369a1', icon: '🦋' },
    { bg: 'radial-gradient(circle at 30% 30%, #86efac, #16a34a)', knot: '#15803d', icon: '🍭' },
    { bg: 'radial-gradient(circle at 30% 30%, #d8b4fe, #9333ea)', knot: '#7e22ce', icon: '🎵' },
    { bg: 'radial-gradient(circle at 30% 30%, #fdba74, #ea580c)', knot: '#c2410c', icon: '🌸' },
    { bg: 'radial-gradient(circle at 30% 30%, #f9a8d4, #db2777)', knot: '#be185d', icon: '💎' },
    { bg: 'radial-gradient(circle at 30% 30%, #67e8f9, #0891b2)', knot: '#0e7490', icon: '🧸' },
    { bg: 'radial-gradient(circle at 30% 30%, #bef264, #65a30d)', knot: '#4d7c0f', icon: '☀️' },
    { bg: 'radial-gradient(circle at 30% 30%, #a5b4fc, #4f46e5)', knot: '#4338ca', icon: '🎨' },
    { bg: 'radial-gradient(circle at 30% 30%, #fda4af, #e11d48)', knot: '#be123c', icon: '🦄' },
    { bg: 'radial-gradient(circle at 30% 30%, #fef08a, #eab308)', knot: '#ca8a04', icon: '👑' },
  ];

  function buildBalloons() {
    els.balloonsField.innerHTML = '';
    const indices = Array.from({ length: BALLOON_SPECS.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    balloonOrder = indices;
    poppedBalloonsCount = 0;

    BALLOON_SPECS.forEach((spec) => {
      const item = document.createElement('div');
      item.className = 'balloon-item';

      const body = document.createElement('div');
      body.className = 'balloon-body';
      body.style.background = spec.bg;
      body.textContent = spec.icon;

      const knot = document.createElement('div');
      knot.className = 'balloon-knot';
      knot.style.background = spec.knot;

      const str = document.createElement('div');
      str.className = 'balloon-string';

      const burst = document.createElement('div');
      burst.className = 'balloon-burst';
      burst.textContent = '💥';

      item.appendChild(body);
      item.appendChild(knot);
      item.appendChild(str);
      item.appendChild(burst);
      els.balloonsField.appendChild(item);
    });
  }

  function updateBalloons(progress, finished) {
    const total = BALLOON_SPECS.length;
    if (els.balloonsField.children.length !== total) buildBalloons();
    const targetPopped = finished ? total : Math.min(total - 1, Math.floor(progress * total));

    if (progress <= 0 && poppedBalloonsCount > 0) {
      Array.from(els.balloonsField.children).forEach((el) => el.classList.remove('popped'));
      poppedBalloonsCount = 0;
    } else if (targetPopped > poppedBalloonsCount) {
      for (let i = poppedBalloonsCount; i < targetPopped; i++) {
        const idx = balloonOrder[i];
        const node = els.balloonsField.children[idx];
        if (node) node.classList.add('popped');
      }
      if (isRunning && state.mode === 'balloons' && state.uiSounds) {
        window.KidsTimerAudio.playPop(state.muted);
      }
      poppedBalloonsCount = targetPopped;
    }

    const left = Math.max(0, total - poppedBalloonsCount);
    els.balloonsLeftBadge.textContent =
      left === 0 ? 'כל הבלונים התפוצצו! 🎉' : left === 1 ? 'נשאר בלון אחרון! 🎈' : `נותרו ${left} בלונים 🎈`;
  }

  /* ---------------- Mode 5: Growing Magic Flower ---------------- */
  let cachedStemLength = 132;
  try {
    if (els.gardenStem && typeof els.gardenStem.getTotalLength === 'function') {
      cachedStemLength = els.gardenStem.getTotalLength() || 132;
    }
  } catch (_) {}
  if (els.gardenStem) {
    els.gardenStem.style.strokeDasharray = String(cachedStemLength);
    els.gardenStem.style.strokeDashoffset = String(cachedStemLength);
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function updateGarden(progress, finished) {
    const p = finished ? 1 : clamp01(progress);

    // Stem grows from p=0.05 to p=0.58
    const stemT = clamp01((p - 0.05) / 0.53);
    els.gardenStem.style.strokeDashoffset = (cachedStemLength * (1 - stemT)).toFixed(2);

    // Water droplets appear while sprouting
    const dropsOpacity = isRunning && p > 0.01 && p < 0.45 ? 0.9 : 0;
    els.gardenDrops.setAttribute('opacity', String(dropsOpacity));

    // Seed gently softens as stem sprouts
    els.gardenSeed.setAttribute('opacity', String((1 - stemT * 0.45).toFixed(2)));

    // Left leaf unfurls p=0.28..0.58, Right leaf p=0.38..0.68
    const leftLeafT = clamp01((p - 0.28) / 0.30);
    const rightLeafT = clamp01((p - 0.38) / 0.30);
    els.gardenLeafLeft.setAttribute('transform', `translate(178, 178) scale(${leftLeafT.toFixed(3)})`);
    els.gardenLeafRight.setAttribute('transform', `translate(182, 152) scale(${rightLeafT.toFixed(3)})`);

    // Rainbow flower blooms p=0.50..1.0
    const bloomT = clamp01((p - 0.50) / 0.50);
    const bloomScale = bloomT > 0 ? bloomT * 1.06 : 0;
    const bloomRot = (1 - bloomT) * -45;
    els.gardenFlowerHead.setAttribute(
      'transform',
      `translate(180, 96) rotate(${bloomRot.toFixed(1)}) scale(${bloomScale.toFixed(3)})`
    );

    // Butterflies appear near full bloom
    els.gardenButterflies.classList.toggle('visible', p >= 0.8);

    if (p >= 1) {
      els.gardenStageBadge.textContent = '🌻 הפרח פרח במלוא הדרו! ✨';
    } else if (p >= 0.78) {
      els.gardenStageBadge.textContent = '🌸 עלי הכותרת נפתחים!';
    } else if (p >= 0.5) {
      els.gardenStageBadge.textContent = '🌷 ניצן צבעוני צומח!';
    } else if (p >= 0.2) {
      els.gardenStageBadge.textContent = '🌿 הגבעול והעלים גדלים!';
    } else if (p > 0) {
      els.gardenStageBadge.textContent = '💧 משקים את הזרע הקטן...';
    } else {
      els.gardenStageBadge.textContent = '🌱 זרע קטן מוכן לצמוח';
    }
  }

  /* ---------------- Mode 6: Space Rocket Launch ---------------- */
  function updateRocket(progress, finished) {
    const p = finished ? 1 : clamp01(progress);
    const pct = Math.round(p * 100);
    els.rocketShip.style.bottom = `${(p * 100).toFixed(2)}%`;
    els.rocketTrailFill.style.height = `${(p * 100).toFixed(2)}%`;
    els.rocketGoalPlanet.classList.toggle('arrived', p >= 1);

    if (p >= 1) {
      els.rocketAltitudeBadge.textContent = '🌙 נחתנו על הירח! 🎉';
    } else if (p >= 0.82) {
      els.rocketAltitudeBadge.textContent = `✨ מתקרבים לירח! (${pct}%)`;
    } else if (p >= 0.45) {
      els.rocketAltitudeBadge.textContent = `⭐ טסים בין הכוכבים (${pct}%)`;
    } else if (p > 0) {
      els.rocketAltitudeBadge.textContent = `🔥 המראה לחלל! (${pct}%)`;
    } else {
      els.rocketAltitudeBadge.textContent = '🌍 על כן השיגור (0%)';
    }
  }

  /* ---------------- Mode 7: Guy on the Roof + Trampoline Rescue ---------------- */
  function updateRoof(progress, finished) {
    const p = finished ? 1 : clamp01(progress);

    // 1. Guy position along roof -> edge -> comical slow fall -> trampoline bounce!
    let x = 128;
    let y = 88;
    let animClass = '';

    if (p <= 0) {
      x = 128;
      y = 88;
      animClass = '';
    } else if (p <= 0.2) {
      const t = p / 0.2;
      x = 128 + t * 80;
      y = 88;
      animClass = isRunning ? 'wobbling' : '';
    } else if (p <= 0.3) {
      const t = (p - 0.2) / 0.1;
      x = 208 + t * 77;
      y = 88 + t * t * 34;
      animClass = isRunning ? 'falling' : '';
    } else if (p < 1) {
      const t = (p - 0.3) / 0.7;
      x = 285 + Math.sin(t * Math.PI * 6) * 5;
      y = 122 + t * 144;
      animClass = isRunning ? 'falling' : '';
    } else {
      x = 285;
      y = 268;
      animClass = 'dancing';
    }

    els.roofGuyPos.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
    els.roofGuyAnim.classList.toggle('wobbling', animClass === 'wobbling');
    els.roofGuyAnim.classList.toggle('falling', animClass === 'falling');
    els.roofGuyAnim.classList.toggle('dancing', animClass === 'dancing');

    // 2. Sudden rescuer + trampoline zooming in right before the ground (84% -> 96%)
    let rescueTx = 340;
    if (p >= 0.96) {
      rescueTx = 0;
    } else if (p >= 0.84) {
      const t = (p - 0.84) / 0.12;
      const easeOut = 1 - Math.pow(1 - t, 3);
      rescueTx = 340 * (1 - easeOut);
    }
    els.roofRescueGroup.setAttribute('transform', `translate(${rescueTx.toFixed(1)}, 0)`);

    // 3. Expressions, wind streaks, trampoline bounce & dance notes
    const isFalling = p > 0.22 && p < 1 && isRunning;
    const isDancing = p >= 1;
    els.roofWindLines.setAttribute('opacity', isFalling ? '0.75' : '0');
    els.roofFaceWorried.setAttribute('opacity', isDancing ? '0' : '1');
    els.roofFaceHappy.setAttribute('opacity', isDancing ? '1' : '0');
    els.roofBoingGroup.setAttribute('opacity', isDancing ? '1' : '0');
    els.roofTrampolineMat.classList.toggle('boinging', isDancing);

    // 4. Funny status badge & speech bubble
    if (isDancing) {
      els.roofStatusBadge.textContent = '🤸‍♂️ בוינג! קופץ ורוקד על הטרמפולינה! 🎉';
      els.roofSpeechBubble.textContent = 'יששש!! נחתתי על הטרמפולינה! בואו נרקוד! 🕺🎶';
    } else if (p >= 0.84) {
      els.roofStatusBadge.textContent = '🦸‍♂️ הפתעה! מישהו רץ עם טרמפולינה!';
      els.roofSpeechBubble.textContent = '🦸‍♂️ אל תדאג! הבאתי לך טרמפולינה!!';
    } else if (p >= 0.45) {
      els.roofStatusBadge.textContent = '🏃‍♂️💨 זריז! הוא כבר כמעט למטה!';
      els.roofSpeechBubble.textContent = 'אמאל׳ה! הריצפה מתקרבת! תזדרזו!! 😱';
    } else if (p > 0.2) {
      els.roofStatusBadge.textContent = '😱 הוא החליק מהגג! מהר!';
      els.roofSpeechBubble.textContent = 'הצילווו! אני נופל מהגג! מהר מהר! 🏃‍♂️💨';
    } else if (p > 0) {
      els.roofStatusBadge.textContent = '⚠️ מתקרב לקצה הגג — מהר!';
      els.roofSpeechBubble.textContent = 'אוי אוי! אני מתנדנד על הקצה! זריז! 😰';
    } else {
      els.roofStatusBadge.textContent = '🏠 עומד על הגג — תזדרזו!';
      els.roofSpeechBubble.textContent = 'מהר! תספיקו לפני שאפול מהגג! 😅';
    }
  }

  /* ---------------- Mode 8: Wobbling Giant Ice Cream Tower ---------------- */
  function updateIcecream(progress, finished) {
    const p = finished ? 1 : clamp01(progress);
    let sx = 226;
    let sy = 218;
    let rot = 0;
    let sc = 1;

    if (p <= 0) {
      sx = 226; sy = 218; rot = 0; sc = 1;
    } else if (p < 0.72) {
      // Tilts progressively further toward the right!
      const t = p / 0.72;
      rot = t * 44;
      sx = 226 + t * 14;
      sy = 218 + t * 4;
      sc = 1;
    } else if (p < 1) {
      // Arcs right DOWN INSIDE the golden bowl at x=345, y=276!
      const t = (p - 0.72) / 0.28;
      sx = 240 + t * 105;
      sy = 222 - Math.sin(t * Math.PI) * 32 + t * 54;
      rot = 44 * (1 - t);
      sc = 1 - t * 0.14;
    } else {
      sx = 345;
      sy = 276;
      rot = 0;
      sc = 0.86;
    }

    els.icecreamStack.setAttribute(
      'transform',
      `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(3)})`
    );
    els.icecreamStackAnim.classList.toggle('ice-wobble', isRunning && p > 0 && p < 0.75);

    // Surprise Puppy + Golden Bowl (both Back & Front layers!) rushes in from right (82% -> 96%)
    let rescueTx = 320;
    if (p >= 0.96) {
      rescueTx = 0;
    } else if (p >= 0.82) {
      const t = (p - 0.82) / 0.14;
      rescueTx = 320 * (1 - (1 - Math.pow(1 - t, 3)));
    }
    const rescueTransform = `translate(${rescueTx.toFixed(1)}, 0)`;
    if (els.icecreamBowlBack) els.icecreamBowlBack.setAttribute('transform', rescueTransform);
    els.icecreamRescueGroup.setAttribute('transform', rescueTransform);

    const isSaved = p >= 1;
    els.iceKidWorried.setAttribute('opacity', isSaved ? '0' : '1');
    els.iceKidHappy.setAttribute('opacity', isSaved ? '1' : '0');
    els.icecreamPartyGroup.setAttribute('opacity', isSaved ? '1' : '0');

    if (isSaved) {
      els.icecreamStatusBadge.textContent = '🍨 יש! הגלידה נחתה בול בקערה! 🎉';
      els.icecreamSpeechBubble.textContent = 'יששש!! הכלבלב תפס את הגלידה בקערה! יאמי! 🐶🍨';
    } else if (p >= 0.82) {
      els.icecreamStatusBadge.textContent = '🐶 הפתעה! כלבלב רץ עם קערת זהב!';
      els.icecreamSpeechBubble.textContent = '🐶 אל תדאג! אני תופס את הגלידה בקערה!!';
    } else if (p >= 0.5) {
      els.icecreamStatusBadge.textContent = '😱 המגדל כמעט נופל — זריזזז!';
      els.icecreamSpeechBubble.textContent = 'וואו! הגלידה עומדת ליפול!! מהררר!! 😱🍦';
    } else if (p > 0) {
      els.icecreamStatusBadge.textContent = '⚠️ הגלידה מתנדנדת — תזדרזו!';
      els.icecreamSpeechBubble.textContent = 'אוי אוי! המגדל שלי מתנדנד הצידה! מהר! 😰';
    } else {
      els.icecreamStatusBadge.textContent = '🍦 מחזיק גלידה ענקית — זריז!';
      els.icecreamSpeechBubble.textContent = 'אוי! הגלידה הענקית שלי מתנדנדת! תזדרזו! 🍦😅';
    }
  }

  /* ---------------- Mode 9: Cheeky Monkey & The Last Cookie ---------------- */
  function updateMonkey(progress, finished) {
    const p = finished ? 1 : clamp01(progress);
    const mx = 85 + p * 270; // 85 -> 355 right in front of cookie table
    els.monkeyPos.setAttribute('transform', `translate(${mx.toFixed(1)}, 294)`);

    const isParty = p >= 1;
    els.monkeyAnim.classList.toggle('wobbling', isRunning && p > 0 && !isParty);
    els.monkeyAnim.classList.toggle('dancing', isParty);

    // Surprise Chef Bird swoops down from sky with giant tray of cookies & bananas (82% -> 96%)
    let dropY = -240;
    if (p >= 0.96) {
      dropY = 0;
    } else if (p >= 0.82) {
      const t = (p - 0.82) / 0.14;
      dropY = -240 * (1 - (1 - Math.pow(1 - t, 3)));
    }
    els.monkeySurpriseGroup.setAttribute('transform', `translate(0, ${dropY.toFixed(1)})`);
    els.monkeyPartyGroup.setAttribute('opacity', isParty ? '1' : '0');

    if (isParty) {
      els.monkeyStatusBadge.textContent = '🍪🎉 מסיבת עוגיות ובננות לכולם! 🐵';
      els.monkeySpeechBubble.textContent = 'יששש!! הציפור הביאה עוגיות ובננות לכולם! בואו נרקוד! 🐵🍌';
    } else if (p >= 0.82) {
      els.monkeyStatusBadge.textContent = '🐦 הפתעה מהשמיים! מגש ענק לכולם!';
      els.monkeySpeechBubble.textContent = '🐦 עצור! הבאתי מגש של עוגיות ובננות לכולם!!';
    } else if (p >= 0.5) {
      els.monkeyStatusBadge.textContent = '🏃‍♂️💨 זריז! הקוף כבר קרוב לעוגייה!';
      els.monkeySpeechBubble.textContent = 'עוד כמה צעדים ואני מגיע לעוגייה! מהררר! 🙊🍪';
    } else if (p > 0) {
      els.monkeyStatusBadge.textContent = '🐵 הקוף מתגנב בשקט — מהר!';
      els.monkeySpeechBubble.textContent = 'ששש... אני מתקרב על קצות האצבעות! זריז! 🐵';
    } else {
      els.monkeyStatusBadge.textContent = '🐵 הקוף מתגנב לעוגייה — זריז!';
      els.monkeySpeechBubble.textContent = 'הי הי... אני מתגנב אל העוגייה! מהר לפני שאגיע! 🐵🍪';
    }
  }

  /* ---------------- Mode 10: Giant Growing Soap Bubble ---------------- */
  function updateBubble(progress, finished) {
    const p = finished ? 1 : clamp01(progress);
    const isBurst = p >= 1;

    if (isBurst) {
      els.giantBubbleWrap.setAttribute('opacity', '0');
      els.giantBubbleAnim.classList.remove('bubble-tremble');
    } else {
      els.giantBubbleWrap.setAttribute('opacity', '1');
      const scale = 0.16 + p * 1.02; // grows from tiny 0.16 -> huge 1.18
      const r = 106 * scale;
      // Keep the left edge glued directly to the bubble wand ring at (184, 224)!
      const bx = 184 + r - 3;
      const by = 224 - r * 0.34;
      els.giantBubbleWrap.setAttribute(
        'transform',
        `translate(${bx.toFixed(1)}, ${by.toFixed(1)}) scale(${scale.toFixed(3)})`
      );
      els.giantBubbleAnim.classList.toggle('bubble-tremble', isRunning && p >= 0.62);
    }

    els.bubbleShowerGroup.setAttribute('opacity', isBurst ? '1' : '0');
    els.bubbleKidAnim.classList.toggle('dancing', isBurst);

    if (isBurst) {
      els.bubbleStatusBadge.textContent = '🫧✨ בום קסום! גשם של בועות ופרפרים!';
      els.bubbleSpeechBubble.textContent = 'וואווו!! היא התפוצצה למסיבת בועות ופרפרים!! 🫧🦋🎉';
    } else if (p >= 0.78) {
      els.bubbleStatusBadge.textContent = '🫣 זהירות!! היא ענקית ורועדת!!';
      els.bubbleSpeechBubble.textContent = 'הבועה עומדת להתפוצץ כל שנייה!! מהררר!! 🫧😱';
    } else if (p >= 0.45) {
      els.bubbleStatusBadge.textContent = '🫧 הבועה כבר ממש גדולה — זריז!';
      els.bubbleSpeechBubble.textContent = 'איזו בועה ענקית! תספיקו לפני בום! 🏃‍♂️💨';
    } else if (p > 0) {
      els.bubbleStatusBadge.textContent = '🫧 הבועה גדלה וגדלה...';
      els.bubbleSpeechBubble.textContent = 'מנפחים ומנפחים... מהר לפני שתתפוצץ! 🫧';
    } else {
      els.bubbleStatusBadge.textContent = '🫧 מנפחים בועה ענקית — מהר!';
      els.bubbleSpeechBubble.textContent = 'וואו! הבועה גדלה וגדלה! מהר לפני שתתפוצץ! 🫧';
    }
  }

  /* ---------------- Mode 11: Circus Tightrope Walker ---------------- */
  function updateTightrope(progress, finished) {
    const p = finished ? 1 : clamp01(progress);
    let gx = 140;
    let gy = 112;
    let animClass = '';

    if (p <= 0) {
      gx = 140; gy = 112; animClass = '';
    } else if (p <= 0.28) {
      const t = p / 0.28;
      gx = 140 + t * 140; // walks to center of rope (x=280)
      gy = 112;
      animClass = isRunning ? 'wobbling' : '';
    } else if (p < 1) {
      const t = (p - 0.28) / 0.72;
      gx = 280 + Math.sin(t * Math.PI * 6) * 6;
      gy = 112 + t * 158; // falls down toward safety net at y=270!
      animClass = isRunning ? 'falling' : '';
    } else {
      gx = 280;
      gy = 270;
      animClass = 'dancing';
    }

    els.tightropeGuyPos.setAttribute('transform', `translate(${gx.toFixed(1)}, ${gy.toFixed(1)})`);
    els.tightropeGuyAnim.classList.toggle('wobbling', animClass === 'wobbling');
    els.tightropeGuyAnim.classList.toggle('falling', animClass === 'falling');
    els.tightropeGuyAnim.classList.toggle('dancing', animClass === 'dancing');
    els.tightropePole.setAttribute('opacity', '1');

    // Clown rushes in with giant bouncy safety net (83% -> 96%)
    let rescueTx = 360;
    if (p >= 0.96) {
      rescueTx = 0;
    } else if (p >= 0.83) {
      const t = (p - 0.83) / 0.13;
      rescueTx = 360 * (1 - (1 - Math.pow(1 - t, 3)));
    }
    els.tightropeRescueGroup.setAttribute('transform', `translate(${rescueTx.toFixed(1)}, 0)`);

    const isSaved = p >= 1;
    els.tightropeFaceWorried.setAttribute('opacity', isSaved ? '0' : '1');
    els.tightropeFaceHappy.setAttribute('opacity', isSaved ? '1' : '0');
    els.tightropeBoingGroup.setAttribute('opacity', isSaved ? '1' : '0');
    els.tightropeNetMat.classList.toggle('boinging', isSaved);

    if (isSaved) {
      els.tightropeStatusBadge.textContent = '🎪 בוינג! הליצן תפס אותו בכרית הקופצנית! 🎉';
      els.tightropeSpeechBubble.textContent = 'יששש!! נחתתי על הכרית הקופצנית! תודה ליצן! 🤡🤸‍♂️';
    } else if (p >= 0.83) {
      els.tightropeStatusBadge.textContent = '🤡 הפתעה! הליצן רץ עם כרית קרקס ענקית!';
      els.tightropeSpeechBubble.textContent = '🤡 אל תדאג! אני תופס אותך בכרית הקופצנית!!';
    } else if (p >= 0.48) {
      els.tightropeStatusBadge.textContent = '😱 הוא נופל מהחבל — תזדרזו!!';
      els.tightropeSpeechBubble.textContent = 'הצילווו!! אני מתקרב לריצפת הקרקס!! מהררר!! 😱';
    } else if (p > 0.28) {
      els.tightropeStatusBadge.textContent = '⚠️ הוא החליק מהחבל! מהר!';
      els.tightropeSpeechBubble.textContent = 'אוי לא!! איבדתי שיווי משקל ונפלתי מהחבל!! 😰';
    } else if (p > 0) {
      els.tightropeStatusBadge.textContent = '🎪 מתנדנד על החבל הדק — זריז!';
      els.tightropeSpeechBubble.textContent = 'אוי אוי! החבל ממש מתנדנד! תספיקו מהר! 😅';
    } else {
      els.tightropeStatusBadge.textContent = '🎪 הלוליין על החבל הגבוה — זריז!';
      els.tightropeSpeechBubble.textContent = 'וואו זה ממש גבוה! מהר לפני שאפול מהחבל!! 🎪😰';
    }
  }

  /* ---------------- Mode 12: Breaking Bridge over Lava ---------------- */
  function updateBridge(progress, finished) {
    const p = finished ? 1 : clamp01(progress);
    const dropOrder = [
      { el: els.bPlank0, start: 0.10 },
      { el: els.bPlank6, start: 0.22 },
      { el: els.bPlank1, start: 0.35 },
      { el: els.bPlank5, start: 0.48 },
      { el: els.bPlank2, start: 0.62 },
      { el: els.bPlank4, start: 0.74 },
      { el: els.bPlank3, start: 0.90 }, // center plank cracks right as heli lifts him!
    ];

    dropOrder.forEach(({ el, start }, i) => {
      if (!el) return;
      if (p < start) {
        el.setAttribute('transform', 'translate(0, 0) rotate(0)');
        el.setAttribute('opacity', '1');
      } else {
        const dt = clamp01((p - start) / 0.14);
        const dropY = dt * dt * 130;
        const rot = (i % 2 === 0 ? 1 : -1) * dt * 55;
        el.setAttribute('transform', `translate(0, ${dropY.toFixed(1)}) rotate(${rot.toFixed(1)} 280 200)`);
        el.setAttribute('opacity', String((1 - dt * 0.95).toFixed(2)));
      }
    });

    // Rescue Helicopter swoops in from top-right (78% -> 94%)
    let heliX = 320;
    let heliY = -180;
    if (p >= 0.94) {
      heliX = 0;
      heliY = p >= 1 ? -28 : 0; // rises slightly up when lifting him!
    } else if (p >= 0.78) {
      const t = (p - 0.78) / 0.16;
      const ease = 1 - Math.pow(1 - t, 3);
      heliX = 320 * (1 - ease);
      heliY = -180 * (1 - ease);
    }
    els.bridgeHeliGroup.setAttribute('transform', `translate(${heliX.toFixed(1)}, ${heliY.toFixed(1)})`);

    // Explorer position: stands shaking on center plank (y=199), then lifted up onto helicopter ladder!
    let guyY = 199;
    if (p >= 1) {
      guyY = 166;
    } else if (p >= 0.92) {
      const t = (p - 0.92) / 0.08;
      guyY = 199 - t * 33;
    }
    els.bridgeGuyPos.setAttribute('transform', `translate(280, ${guyY.toFixed(1)})`);

    const isRescued = p >= 1;
    els.bridgeGuyAnim.classList.toggle('wobbling', isRunning && p > 0 && p < 0.78);
    els.bridgeGuyAnim.classList.toggle('falling', isRunning && p >= 0.78 && !isRescued);
    els.bridgeGuyAnim.classList.toggle('dancing', isRescued);
    els.bridgeFaceWorried.setAttribute('opacity', isRescued ? '0' : '1');
    els.bridgeFaceHappy.setAttribute('opacity', isRescued ? '1' : '0');
    els.bridgeRescueBurst.setAttribute('opacity', isRescued ? '1' : '0');

    if (isRescued) {
      els.bridgeStatusBadge.textContent = '🚁 יש!! המסוק הרים אותו מעל הלבה! 🎉';
      els.bridgeSpeechBubble.textContent = 'יששש!! המסוק הציל אותי בזמן!! 🚁🎉';
    } else if (p >= 0.78) {
      els.bridgeStatusBadge.textContent = '🚁 הפתעה! מסוק הצלה מגיע מהשמיים!';
      els.bridgeSpeechBubble.textContent = '🚁 תחזיק חזק בסולם! אני מרים אותך למעלה!!';
    } else if (p >= 0.5) {
      els.bridgeStatusBadge.textContent = '🔥 נשאר כמעט רק קרש אחד — זריזזז!';
      els.bridgeSpeechBubble.textContent = 'הצילווו!! כמעט כל הגשר נפל ללבה!! מהר!! 🌋😱';
    } else if (p > 0) {
      els.bridgeStatusBadge.textContent = '⚠️ הקרשים מתחילים להישבר — מהר!';
      els.bridgeSpeechBubble.textContent = 'אוי לא! הקרשים של הגשר נופלים אחד-אחד! זריז! 😰';
    } else {
      els.bridgeStatusBadge.textContent = '🌋 הגשר מתחיל להישבר — זריז!';
      els.bridgeSpeechBubble.textContent = 'אמאל׳ה!! הקרשים של הגשר נופלים מעל הלבה!! מהר!! 🌋😱';
    }
  }

  /* ---------------- Mode 13: Giant Rolling Boulder Chase ---------------- */
  function updateBoulder(progress, finished) {
    const p = finished ? 1 : clamp01(progress);

    // Spring ramp pops up right before the runner (80% -> 88%)
    let springScale = 0;
    if (p >= 0.88) springScale = 1;
    else if (p >= 0.80) springScale = (p - 0.80) / 0.08;
    els.boulderSpring.setAttribute('transform', `translate(310, 286) scale(${springScale.toFixed(2)})`);

    // Boulder rolls from x=65 to x=310 (0% -> 86%), then BOINGS over runner's head into a Rainbow Beach Ball!
    let rx = 65;
    let ry = 224;
    let spinDeg = p * 900;

    if (p <= 0.86) {
      const t = p / 0.86;
      rx = 65 + t * 245;
      ry = 224;
    } else {
      const t = (p - 0.86) / 0.14;
      rx = 310 + t * 175; // arcs right over runner (x=410) to x=485!
      ry = 224 - Math.sin(t * Math.PI) * 145;
    }

    els.boulderRockPos.setAttribute('transform', `translate(${rx.toFixed(1)}, ${ry.toFixed(1)})`);
    els.boulderRockSpin.setAttribute('transform', `rotate(${spinDeg.toFixed(1)})`);

    const isBeachBall = p >= 0.90;
    const isParty = p >= 1;
    els.boulderStoneArt.setAttribute('opacity', isBeachBall ? '0' : '1');
    els.boulderBeachBall.setAttribute('opacity', isBeachBall ? '1' : '0');
    els.boulderPartyGroup.setAttribute('opacity', isParty ? '1' : '0');

    els.boulderRunnerAnim.classList.toggle('wobbling', isRunning && p > 0 && !isParty);
    els.boulderRunnerAnim.classList.toggle('dancing', isParty);
    els.boulderFaceWorried.setAttribute('opacity', isParty ? '0' : '1');
    els.boulderFaceHappy.setAttribute('opacity', isParty ? '1' : '0');

    if (isParty) {
      els.boulderStatusBadge.textContent = '🏖️ חחח! זה בכלל כדור חוף ענק! 🎉';
      els.boulderSpeechBubble.textContent = 'יששש!! הסלע קפץ מעליי והפך לכדור חוף ענק! 🏖️🎉';
    } else if (p >= 0.80) {
      els.boulderStatusBadge.textContent = '⚡ מקפצה קפצה מהאדמה — בוינג!!';
      els.boulderSpeechBubble.textContent = 'וואו!! הסלע קופץ מעל הראש שלי!! 😲⚡';
    } else if (p >= 0.5) {
      els.boulderStatusBadge.textContent = '🏃‍♂️💨 הסלע ממש מאחוריו — רוצו מהר!!';
      els.boulderSpeechBubble.textContent = 'הצילווו!! הסלע הענק כמעט משיג אותי!! זריזזז!! 🪨😱';
    } else if (p > 0) {
      els.boulderStatusBadge.textContent = '🪨 הסלע מתגלגל מהר — תזדרזו!';
      els.boulderSpeechBubble.textContent = 'רוצו מהר!! סלע ענק מתגלגל אחריי!! 🏃‍♂️💨';
    } else {
      els.boulderStatusBadge.textContent = '🪨 הסלע הענק מתגלגל — רוצו מהר!';
      els.boulderSpeechBubble.textContent = 'הצילווו!! סלע ענק מתגלגל אחריי!! תזדרזו!! 🪨🏃‍♂️💨';
    }
  }

  /* ---------------- Gradual Blur Reveal ---------------- */
  function updateRevealBlur(progressRatio) {
    const clamped = Math.max(0, Math.min(1, progressRatio));
    const MAX_BLUR = 38;
    const blurPx = clamped >= 1 ? 0 : Math.pow(1 - clamped, 1.45) * MAX_BLUR;
    const scale = 1 + (blurPx / MAX_BLUR) * 0.12;

    els.revealMedia.style.filter = blurPx <= 0.05 ? 'none' : `blur(${blurPx.toFixed(2)}px)`;
    els.revealMedia.style.transform = blurPx <= 0.05 ? 'scale(1)' : `scale(${scale.toFixed(4)})`;

    const mistOpacity = Math.max(0, 1 - clamped * 1.45);
    els.revealMist.style.opacity = mistOpacity.toFixed(3);
    els.revealFrame.classList.toggle('revealed', clamped >= 1);

    const pct = Math.round(clamped * 100);
    if (pct >= 100) {
      els.revealProgressText.textContent = 'ההפתעה נחשפה! 🎉';
    } else if (pct === 0) {
      els.revealProgressText.textContent = 'בהירות: 0% 🌫️';
    } else if (pct < 50) {
      els.revealProgressText.textContent = `בהירות: ${pct}% 👀`;
    } else {
      els.revealProgressText.textContent = `בהירות: ${pct}% ✨`;
    }
  }

  /* ---------------- Render UI ---------------- */
  function renderProfileAndTheme() {
    els.body.dataset.theme = state.theme || 'rainbow';
    els.starCount.textContent = String(state.stars || 0);
    els.muteBtn.textContent = state.muted ? '🔇' : '🔊';
    els.lockIndicator.hidden = !state.parentLock;

    if (state.childName && state.childName.trim()) {
      els.appTitle.textContent = `נהנים בזמן — של ${state.childName.trim()}`;
      els.childGreeting.textContent = `קדימה ${state.childName.trim()}, עומדים במשימה בכיף! 🌟`;
      els.homeTitle.textContent = `נהנים בזמן — של ${state.childName.trim()} 🌈`;
      els.homeSubtitle.textContent = `היי ${state.childName.trim()}! בחרו איזה טיימר כיפי תרצו לשחק עכשיו ✨`;
      if (els.changeNameQuickBtn) els.changeNameQuickBtn.textContent = '✏️ החלף שם';
    } else {
      els.appTitle.textContent = 'נהנים בזמן';
      els.childGreeting.textContent = 'מוכנים לשחק ולעמוד בזמן? 🌟';
      els.homeTitle.textContent = 'נהנים בזמן 🌈';
      els.homeSubtitle.textContent = 'בחרו איזה טיימר כיפי תרצו לשחק עכשיו! ✨';
      if (els.changeNameQuickBtn) els.changeNameQuickBtn.textContent = '✏️ הוסף את השם שלך';
    }

    // Background image
    if (state.bgImage) {
      els.customBgImg.src = state.bgImage;
      els.customBgLayer.classList.add('active');
      const alpha = (state.bgDim ?? 45) / 100;
      const isDark = state.theme === 'space';
      els.customBgOverlay.style.background = isDark
        ? `rgba(16, 14, 42, ${Math.min(0.85, alpha + 0.1)})`
        : `rgba(255, 255, 255, ${alpha})`;
    } else {
      els.customBgLayer.classList.remove('active');
      els.customBgImg.removeAttribute('src');
    }

    // Quick record button indicator (Owner-only; CSS hides completely for visitors)
    if (state.customVoiceDataUrl || state.customHalfwayVoiceDataUrl) {
      els.quickRecordBtn.classList.add('has-voice');
      els.quickRecordBtn.innerHTML = '<span>🎙️ ההקלטות שלי פעילות ✓</span>';
    } else {
      els.quickRecordBtn.classList.remove('has-voice');
      els.quickRecordBtn.innerHTML = '<span>🎙️ הקלטות קול</span>';
    }

    // Lock race character picker if owner locked race to sheep-only
    if (els.openJourneyCharsBtn) {
      els.openJourneyCharsBtn.hidden = !!state.lockRaceCharsToSheep && !isOwnerMode;
    }

    // Center Ring Avatar
    if (state.avatarImage) {
      els.ringAvatarImg.src = state.avatarImage;
      els.ringAvatarImg.hidden = false;
      els.ringAvatarEmoji.hidden = true;
    } else if (!state.avatarEmoji || state.avatarEmoji === 'sheep_head') {
      els.ringAvatarImg.src = SHEEP_HEAD_DATA_URL;
      els.ringAvatarImg.hidden = false;
      els.ringAvatarEmoji.hidden = true;
    } else {
      els.ringAvatarImg.hidden = true;
      els.ringAvatarEmoji.hidden = false;
      els.ringAvatarEmoji.textContent = state.avatarEmoji;
    }

    // Journey world & lanes
    if (state.lockRaceCharsToSheep && !isOwnerMode) {
      state.journeyChar = 'sheep';
    }
    renderJourneyWorld();
    buildRaceLanes();

    // Rocket pilot window & Home mascot (uploaded photo or cute sheep head)
    els.rocketPilotImg.src = state.avatarImage || SHEEP_HEAD_DATA_URL;
    els.homeMascotImg.src = state.avatarImage || SHEEP_HEAD_DATA_URL;
    if (els.welcomeNameMascotImg) {
      els.welcomeNameMascotImg.src = state.avatarImage || SHEEP_HEAD_DATA_URL;
    }

    // Surprise Image (Reveal mode) & Golden Trophy (always on Journey finish line!)
    if (state.surpriseImage) {
      els.revealImage.src = state.surpriseImage;
      els.revealImage.classList.add('has-img');
      els.revealDefaultArt.hidden = true;
    } else {
      els.revealImage.classList.remove('has-img');
      els.revealImage.removeAttribute('src');
      els.revealDefaultArt.hidden = false;
    }
    els.journeyGoalImg.src = window.KidsTimerRace.GOLDEN_TROPHY_DATA_URL;
    els.journeyGoalImg.hidden = false;
    els.journeyGoalEmoji.hidden = true;

    // Active Task Banner
    const activeTask = state.tasks.find((t) => t.id === state.activeTaskId);
    if (activeTask) {
      els.activeTaskName.textContent = activeTask.name;
      els.activeTaskVisual.innerHTML = '';
      if (activeTask.image) {
        const img = document.createElement('img');
        img.src = activeTask.image;
        img.alt = '';
        els.activeTaskVisual.appendChild(img);
      } else {
        els.activeTaskVisual.textContent = activeTask.emoji || '⏱️';
      }
    } else {
      els.activeTaskName.textContent = 'טיימר חופשי';
      els.activeTaskVisual.textContent = '⏱️';
    }
  }

  const QUICK_BAR_MODES = ['ring', 'journey', 'reveal', 'balloons'];
  const STATIC_TIMER_MODES = [
    { id: 'ring', icon: '🌈', label: 'גלגל קסם' },
    { id: 'journey', icon: '🏁', label: 'מסע למטרה' },
    { id: 'reveal', icon: '✨', label: 'חשיפת הפתעה' },
    { id: 'balloons', icon: '🎈', label: 'פיצוץ בלונים' },
    { id: 'garden', icon: '🌻', label: 'פרח שגדל' },
    { id: 'rocket', icon: '🚀', label: 'שיגור לחלל' },
    { id: 'roof', icon: '🤸', label: 'האיש על הגג' },
    { id: 'icecream', icon: '🍦', label: 'מגדל הגלידה' },
    { id: 'monkey', icon: '🐵', label: 'הקוף והעוגייה' },
    { id: 'bubble', icon: '🫧', label: 'הבועה הענקית' },
    { id: 'tightrope', icon: '🎪', label: 'ההולך על החבל' },
    { id: 'bridge', icon: '🌋', label: 'גשר הלבה' },
    { id: 'boulder', icon: '🪨', label: 'הסלע המתגלגל' },
  ];

  function getAllTimerModes() {
    const extra = (window.KidsTimerStories?.EXTRA_STORIES || []).map((s) => ({
      id: s.id,
      icon: s.icon,
      label: s.cardTitle.replace(/!+$/, ''),
    }));
    return STATIC_TIMER_MODES.concat(extra);
  }

  function renderAllTimersModal() {
    if (!els.allTimersGrid) return;
    const modes = getAllTimerModes();
    if (els.allTimersTitle) {
      els.allTimersTitle.textContent = `🎮 בחרו טיימר (${modes.length} משחקים!)`;
    }
    els.allTimersGrid.innerHTML = '';
    modes.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-timer-item' + (state.mode === m.id ? ' active' : '');
      btn.innerHTML = `
        <span class="quick-timer-icon">${m.icon}</span>
        <span class="quick-timer-label">${m.label}</span>
      `;
      btn.addEventListener('click', () => {
        state.mode = m.id;
        els.allTimersModal.hidden = true;
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        renderMode();
        renderTimerDisplay();
        syncBgMusic();
        persist();
      });
      els.allTimersGrid.appendChild(btn);
    });
  }

  function renderMode() {
    if (state.mode !== 'journey' && isRaceFocusMode) {
      exitRaceFocusMode();
    }
    document.querySelectorAll('.mode-btn[data-mode]').forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (els.moreTimersBtn) {
      const isQuickMode = QUICK_BAR_MODES.includes(state.mode);
      if (isQuickMode) {
        els.moreTimersBtn.classList.remove('active');
        els.moreTimersBtn.textContent = '✨ עוד... ▾';
      } else {
        const meta = getAllTimerModes().find((m) => m.id === state.mode);
        els.moreTimersBtn.classList.add('active');
        els.moreTimersBtn.textContent = meta ? `${meta.icon} ${meta.label} ▾` : '✨ עוד... ▾';
      }
    }
    els.modeRing.hidden = state.mode !== 'ring';
    els.modeJourney.hidden = state.mode !== 'journey';
    els.modeReveal.hidden = state.mode !== 'reveal';
    els.modeBalloons.hidden = state.mode !== 'balloons';
    els.modeGarden.hidden = state.mode !== 'garden';
    els.modeRocket.hidden = state.mode !== 'rocket';
    els.modeRoof.hidden = state.mode !== 'roof';
    els.modeIcecream.hidden = state.mode !== 'icecream';
    els.modeMonkey.hidden = state.mode !== 'monkey';
    els.modeBubble.hidden = state.mode !== 'bubble';
    els.modeTightrope.hidden = state.mode !== 'tightrope';
    els.modeBridge.hidden = state.mode !== 'bridge';
    els.modeBoulder.hidden = state.mode !== 'boulder';
    if (window.KidsTimerStories) {
      window.KidsTimerStories.setVisibleMode(state.mode);
    }
    if (state.mode === 'journey') {
      sceneryHalfWidth = 0;
      requestAnimationFrame(measureSceneryWidth);
    }
  }

  function renderTasks() {
    els.tasksGrid.innerHTML = '';
    state.tasks.forEach((task) => {
      const card = document.createElement('div');
      card.className = 'task-item' + (task.id === state.activeTaskId ? ' active' : '');
      card.setAttribute('role', 'button');
      card.tabIndex = 0;

      if (!task.builtin) {
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-task-btn';
        delBtn.type = 'button';
        delBtn.title = 'מחק משימה';
        delBtn.setAttribute('aria-label', 'מחק משימה');
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.tasks = state.tasks.filter((t) => t.id !== task.id);
          if (state.activeTaskId === task.id) state.activeTaskId = null;
          persist();
          renderTasks();
          renderProfileAndTheme();
          showToast('המשימה נמחקה');
        });
        card.appendChild(delBtn);
      }

      const thumb = document.createElement('div');
      thumb.className = 'task-thumb';
      if (task.image) {
        const img = document.createElement('img');
        img.src = task.image;
        img.alt = task.name;
        thumb.appendChild(img);
      } else {
        const span = document.createElement('span');
        span.textContent = task.emoji || '⭐';
        thumb.appendChild(span);
      }

      const nameEl = document.createElement('div');
      nameEl.className = 'task-name';
      nameEl.textContent = task.name;

      const durEl = document.createElement('div');
      durEl.className = 'task-dur';
      durEl.textContent = formatShortDuration(task.seconds);

      card.appendChild(thumb);
      card.appendChild(nameEl);
      card.appendChild(durEl);

      card.addEventListener('click', (e) => {
        if (e.target.closest('.delete-task-btn')) return;
        selectTask(task.id);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectTask(task.id);
        }
      });

      els.tasksGrid.appendChild(card);
    });
  }

  function renderTimerDisplay() {
    const totalMs = Math.max(1000, state.totalSeconds * 1000);
    const clampedRemaining = Math.max(0, Math.min(totalMs, remainingMs));
    const progress = 1 - clampedRemaining / totalMs;
    const text = formatTime(clampedRemaining);

    els.timeDisplayRing.textContent = text;
    els.timeDisplayJourney.textContent = text;
    if (els.raceFocusTime) els.raceFocusTime.textContent = text;
    els.timeDisplayReveal.textContent = text;
    els.timeDisplayBalloons.textContent = text;
    els.timeDisplayGarden.textContent = text;
    els.timeDisplayRocket.textContent = text;
    els.timeDisplayRoof.textContent = text;
    els.timeDisplayIcecream.textContent = text;
    els.timeDisplayMonkey.textContent = text;
    els.timeDisplayBubble.textContent = text;
    els.timeDisplayTightrope.textContent = text;
    els.timeDisplayBridge.textContent = text;
    els.timeDisplayBoulder.textContent = text;
    if (els.timerFocusTime) els.timerFocusTime.textContent = text;

    // Ring dashoffset
    const offset = RING_CIRCUMFERENCE * progress;
    els.ringProgress.style.strokeDashoffset = `${offset}`;
    const isUrgent = isRunning && clampedRemaining > 0 && clampedRemaining <= 10000;
    els.ringWrapper.classList.toggle('urgent', isUrgent);

    // Journey 4-racer progress (close-up tracking camera)
    const isFinished = clampedRemaining <= 0;
    const raceCam = updateRacePositions(progress, isFinished);

    // Gradual blur reveal
    updateRevealBlur(progress);

    // Extra visual modes
    updateBalloons(progress, isFinished);
    updateGarden(progress, isFinished);
    updateRocket(progress, isFinished);
    updateRoof(progress, isFinished);
    updateIcecream(progress, isFinished);
    updateMonkey(progress, isFinished);
    updateBubble(progress, isFinished);
    updateTightrope(progress, isFinished);
    updateBridge(progress, isFinished);
    updateBoulder(progress, isFinished);
    if (window.KidsTimerStories) {
      window.KidsTimerStories.updateAll(text, progress, isRunning, isFinished);
    }

    // Status phrases
    if (!isRunning && clampedRemaining === totalMs) {
      els.statusPhrase.textContent = 'לוחצים על התחל ויוצאים לדרך!';
      els.journeyPhrase.textContent = '4 דמויות צבעוניות מוכנות לצאת למרוץ אל הפרס! 🏁';
      els.balloonsPhrase.textContent = 'הבלונים מתפוצצים בכיף אחד אחרי השני עד לסיום! 🎈';
      els.gardenPhrase.textContent = 'ככל שהזמן עובר, הזרע שלנו יצמח לפרח קסום! 🌻';
      els.rocketPhrase.textContent = '3... 2... 1... ממריאים מכדור הארץ אל הירח! 🚀';
      els.roofPhrase.textContent = 'תזדרזו לפני שהאיש ייפול מהגג! 🏃‍♂️💨';
      els.icecreamPhrase.textContent = 'מהר! תספיקו לפני שמגדל הגלידה ייפול! 🍦🏃‍♂️';
      els.monkeyPhrase.textContent = 'מהר! הקוף השובב מתקרב אל העוגייה! 🐵🍪';
      els.bubblePhrase.textContent = 'זריז! הבועה נהיית ענקית ועוד רגע מתפוצצת! 🫧';
      els.tightropePhrase.textContent = 'מהר! תספיקו לפני שהלוליין ייפול מהחבל הגבוה! 🎪';
      els.bridgePhrase.textContent = 'מהר! הגשר מתפרק מעל הלבה — תזדרזו!! 🌋🏃‍♂️';
      els.boulderPhrase.textContent = 'רוצו מהר לפני שהסלע הענק ישיג אותו! 🪨🏃‍♂️💨';
    } else if (!isRunning && clampedRemaining > 0) {
      els.statusPhrase.textContent = 'הטיימר בהשהיה ⏸️';
      els.journeyPhrase.textContent = 'עצרנו להפסקה קצרה במרוץ!';
      els.balloonsPhrase.textContent = 'הבלונים ממתינים בשמיים ⏸️';
      els.gardenPhrase.textContent = 'הפרח נח לרגע בשמש ⏸️';
      els.rocketPhrase.textContent = 'החללית מרחפת בחלל ⏸️';
      els.roofPhrase.textContent = 'האיש קפא באוויר להפסקה קצרה ⏸️';
      els.icecreamPhrase.textContent = 'הגלידה עצרה להתאזן לרגע ⏸️';
      els.monkeyPhrase.textContent = 'הקוף קפא במקום! ⏸️';
      els.bubblePhrase.textContent = 'הבועה עוצרת לרגע באוויר ⏸️';
      els.tightropePhrase.textContent = 'הלוליין עוצר לשמור על שיווי משקל ⏸️';
      els.bridgePhrase.textContent = 'הגשר הפסיק לרעוד לרגע ⏸️';
      els.boulderPhrase.textContent = 'הסלע נעצר להפסקה קצרה ⏸️';
    } else if (clampedRemaining <= 10000 && clampedRemaining > 0) {
      els.statusPhrase.textContent = 'כמעט מסיימים! עוד רגע! 🎉';
      els.journeyPhrase.textContent = 'מי יחצה ראשון את קו הסיום?! 🏁🔥';
      els.balloonsPhrase.textContent = 'עוד רגע הבלון האחרון מתפוצץ! 💥🎉';
      els.gardenPhrase.textContent = 'הפרפרים כבר מגיעים — הפרח כמעט פורח! 🦋';
      els.rocketPhrase.textContent = 'מתכוננים לנחיתה על הירח! 🌙✨';
      els.roofPhrase.textContent = 'מהר! הנה באה ההפתעה למטה!! 🦸‍♂️✨';
      els.icecreamPhrase.textContent = 'מהר! הכלבלב רץ להציל את הגלידה!! 🐶✨';
      els.monkeyPhrase.textContent = 'רגע... מה זה מגיע מהשמיים?! 🐦✨';
      els.bubblePhrase.textContent = '3... 2... 1... הבועה זוהרת ועומדת להתפוצץ! ✨';
      els.tightropePhrase.textContent = 'מהר! הליצן רץ להציל אותו למטה!! 🤡✨';
      els.bridgePhrase.textContent = 'שומעים רעש מהשמיים?! מסוק הצלה מגיע!! 🚁✨';
      els.boulderPhrase.textContent = 'מהר!! הסלע מגיע למקפצה!! ⚡🏖️';
    } else if (raceCam && raceCam.finishVisible) {
      els.statusPhrase.textContent = 'עוד קצת ומגיעים לסוף! ⭐';
      els.journeyPhrase.textContent = '🏁 רואים את קו הסיום באופק! המרוץ מתחמם!';
      els.balloonsPhrase.textContent = 'חצי מהבלונים כבר התפוצצו! איזה כיף! 🎈';
      els.gardenPhrase.textContent = 'הפרח כבר צמח גבוה ומתחיל לפרוח! 🌷';
      els.rocketPhrase.textContent = 'עברנו את חצי הדרך לחלל! ⭐🚀';
      els.roofPhrase.textContent = 'זריזזז! האיש כבר כמעט למטה! 🏃‍♂️💨';
      els.icecreamPhrase.textContent = 'זריזזז! מגדל הגלידה מתנדנד חזק! 🍦';
      els.monkeyPhrase.textContent = 'זריזזז! הקוף כבר ממש קרוב לעוגייה! 🐵';
      els.bubblePhrase.textContent = 'זריזזז! הבועה נהיית ענקית ורועדת! 🫧';
      els.tightropePhrase.textContent = 'זריזזז! הלוליין מתקרב לריצפה! 🎪';
      els.bridgePhrase.textContent = 'זריזזז! כמעט לא נשארו קרשים בגשר! 🌋';
      els.boulderPhrase.textContent = 'זריזזז! הסלע הענק ממש צמוד אליו! 🪨';
    } else if (progress >= 0.5) {
      els.statusPhrase.textContent = 'איזה יופי! עברנו את החצי! ⭐';
      els.journeyPhrase.textContent = 'מרוץ צמוד מקרוב! הדמויות עוקפות אחת את השנייה!';
      els.balloonsPhrase.textContent = 'חצי מהבלונים כבר התפוצצו! איזה כיף! 🎈';
      els.gardenPhrase.textContent = 'הפרח כבר צמח גבוה ומתחיל לפרוח! 🌷';
      els.rocketPhrase.textContent = 'עברנו את חצי הדרך לחלל! ⭐🚀';
      els.roofPhrase.textContent = 'זריזזז! האיש כבר עבר חצי מהדרך למטה! 🏃‍♂️💨';
      els.icecreamPhrase.textContent = 'הגלידה נוטה הצידה — תזדרזו! 🍦💨';
      els.monkeyPhrase.textContent = 'הקוף כבר עבר חצי דרך לעוגייה! 🐵💨';
      els.bubblePhrase.textContent = 'הבועה כבר גדולה ממש — תזדרזו! 🫧💨';
      els.tightropePhrase.textContent = 'זריזזז! הלוליין נופל למטה! 🎪💨';
      els.bridgePhrase.textContent = 'חצי מהגשר כבר נפל ללבה — מהר!! 🌋💨';
      els.boulderPhrase.textContent = 'הסלע הענק מתקרב מהר — תזדרזו!! 🪨💨';
    } else {
      els.statusPhrase.textContent = 'אתם עושים עבודה נהדרת! 💪';
      els.journeyPhrase.textContent = 'צפו מקרוב — מי תוביל עכשיו במרוץ?! 🐾';
      els.balloonsPhrase.textContent = 'בום! פופ! הבלונים מתחילים להתפוצץ! 🎈';
      els.gardenPhrase.textContent = 'משקים את הזרע והוא מתחיל לנבוט! 🌱';
      els.rocketPhrase.textContent = 'שיגור מוצלח! הטיל מטפס אל הכוכבים! 🚀';
      els.roofPhrase.textContent = 'מהר מהר! האיש מתקרב לקצה הגג! 😅';
      els.icecreamPhrase.textContent = 'מהר מהר! מגדל הגלידה מתחיל להתנדנד! 🍦';
      els.monkeyPhrase.textContent = 'מהר מהר! הקוף מתחיל להתגנב! 🐵';
      els.bubblePhrase.textContent = 'מהר מהר! הבועה מתחילה לגדול! 🫧';
      els.tightropePhrase.textContent = 'מהר מהר! הלוליין מתנדנד על החבל! 🎪';
      els.bridgePhrase.textContent = 'מהר מהר! הקרשים מתחילים להישבר! 🌋';
      els.boulderPhrase.textContent = 'רוצו מהר! הסלע הענק מתחיל להתגלגל! 🪨';
    }

    // Sync universal enlarged focus HUD status badge
    if (els.timerFocusStatus) {
      if (state.mode === 'reveal') {
        els.timerFocusStatus.textContent = els.revealProgressText.textContent;
      } else if (state.mode === 'balloons') {
        els.timerFocusStatus.textContent = els.balloonsLeftBadge.textContent;
      } else if (state.mode === 'garden') {
        els.timerFocusStatus.textContent = els.gardenStageBadge.textContent;
      } else if (state.mode === 'rocket') {
        els.timerFocusStatus.textContent = els.rocketAltitudeBadge.textContent;
      } else if (state.mode === 'roof') {
        els.timerFocusStatus.textContent = els.roofStatusBadge.textContent;
      } else if (state.mode === 'icecream') {
        els.timerFocusStatus.textContent = els.icecreamStatusBadge.textContent;
      } else if (state.mode === 'monkey') {
        els.timerFocusStatus.textContent = els.monkeyStatusBadge.textContent;
      } else if (state.mode === 'bubble') {
        els.timerFocusStatus.textContent = els.bubbleStatusBadge.textContent;
      } else if (state.mode === 'tightrope') {
        els.timerFocusStatus.textContent = els.tightropeStatusBadge.textContent;
      } else if (state.mode === 'bridge') {
        els.timerFocusStatus.textContent = els.bridgeStatusBadge.textContent;
      } else if (state.mode === 'boulder') {
        els.timerFocusStatus.textContent = els.boulderStatusBadge.textContent;
      } else if (window.KidsTimerStories && window.KidsTimerStories.getStoryById(state.mode)) {
        els.timerFocusStatus.textContent = window.KidsTimerStories.getStatusText(state.mode);
      } else {
        els.timerFocusStatus.textContent = els.activeTaskName.textContent || '🌈 גלגל קסם';
      }
    }

    // Running state classes & button
    document.body.classList.toggle('is-running', isRunning);
    if (isRunning) {
      els.startPauseIcon.textContent = '⏸️';
      els.startPauseText.textContent = 'השהה';
      if (els.raceFocusPlayPauseBtn) els.raceFocusPlayPauseBtn.textContent = '⏸️ השהה';
      if (els.timerFocusPlayPauseBtn) els.timerFocusPlayPauseBtn.textContent = '⏸️ השהה';
    } else if (clampedRemaining < totalMs && clampedRemaining > 0) {
      els.startPauseIcon.textContent = '▶️';
      els.startPauseText.textContent = 'המשך!';
      if (els.raceFocusPlayPauseBtn) els.raceFocusPlayPauseBtn.textContent = '▶️ המשך';
      if (els.timerFocusPlayPauseBtn) els.timerFocusPlayPauseBtn.textContent = '▶️ המשך';
    } else {
      els.startPauseIcon.textContent = '▶️';
      els.startPauseText.textContent = 'התחל!';
      if (els.raceFocusPlayPauseBtn) els.raceFocusPlayPauseBtn.textContent = '▶️ התחל';
      if (els.timerFocusPlayPauseBtn) els.timerFocusPlayPauseBtn.textContent = '▶️ התחל';
    }

    // Update page title when running
    document.title = isRunning ? `⏱️ ${text} | נהנים בזמן` : 'נהנים בזמן 🌈';
  }

  function syncQuickChips() {
    document.querySelectorAll('.time-chip').forEach((chip) => {
      chip.classList.toggle('active', Number(chip.dataset.seconds) === state.totalSeconds);
    });
    els.customMinutes.value = String(Math.floor(state.totalSeconds / 60));
    els.customSeconds.value = String(state.totalSeconds % 60);
  }

  /* ---------------- Timer Engine ---------------- */
  function setDuration(seconds, keepActiveTask = false) {
    stopTimer();
    const safeSeconds = Math.max(5, Math.min(10800, Math.round(seconds)));
    state.totalSeconds = safeSeconds;
    if (!keepActiveTask) {
      state.activeTaskId = null;
    }
    remainingMs = safeSeconds * 1000;
    halfwayTriggered = false;
    oneMinTriggered = false;
    lastTickSecond = -1;
    worldScrollPx = 0;
    racePlan = window.KidsTimerRace.createRacePlan(state.totalSeconds);
    buildBalloons();
    updateRevealBlur(0);
    syncQuickChips();
    renderTasks();
    renderProfileAndTheme();
    renderTimerDisplay();
    persist();
  }

  function selectTask(taskId) {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) return;
    if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
    state.activeTaskId = task.id;
    setDuration(task.seconds, true);
    showToast(`נבחרה משימה: ${task.name}`);
  }

  function startTimer() {
    if (isRunning) return;
    if (remainingMs <= 0) {
      remainingMs = state.totalSeconds * 1000;
      worldScrollPx = 0;
      racePlan = window.KidsTimerRace.createRacePlan(state.totalSeconds);
      buildBalloons();
      updateRevealBlur(0);
      halfwayTriggered = false;
      oneMinTriggered = false;
    }
    isRunning = true;
    lastTickTime = performance.now();
    endTimestamp = lastTickTime + remainingMs;
    if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
    renderTimerDisplay();
    syncBgMusic();
    rafId = requestAnimationFrame(tickLoop);
  }

  function pauseTimer() {
    if (!isRunning) return;
    isRunning = false;
    lastTickTime = 0;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    remainingMs = Math.max(0, endTimestamp - performance.now());
    if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
    renderTimerDisplay();
    syncBgMusic();
  }

  function stopTimer() {
    isRunning = false;
    lastTickTime = 0;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (pendingCelebrationTimer) {
      clearTimeout(pendingCelebrationTimer);
      pendingCelebrationTimer = null;
    }
    window.KidsTimerAudio.stopCustomAudio();
  }

  function resetTimer() {
    stopTimer();
    remainingMs = state.totalSeconds * 1000;
    halfwayTriggered = false;
    oneMinTriggered = false;
    lastTickSecond = -1;
    worldScrollPx = 0;
    racePlan = window.KidsTimerRace.createRacePlan(state.totalSeconds);
    buildBalloons();
    updateRevealBlur(0);
    if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
    renderTimerDisplay();
    syncBgMusic();
  }

  function addOneMinute() {
    const extra = 60 * 1000;
    state.totalSeconds += 60;
    remainingMs += extra;
    if (isRunning) {
      endTimestamp += extra;
    }
    syncQuickChips();
    if (state.uiSounds) window.KidsTimerAudio.playPop(state.muted);
    renderTimerDisplay();
    showToast('נוספה עוד דקה! ➕');
    persist();
  }

  function tickLoop(now) {
    if (!isRunning) return;
    const dt = lastTickTime ? Math.min(50, Math.max(0, now - lastTickTime)) : 16;
    lastTickTime = now;
    remainingMs = Math.max(0, endTimestamp - now);
    // Continuously scroll the close-up race track & scenery while running
    const scrollSpeed = isRaceFocusMode ? 0.19 : 0.145;
    worldScrollPx += dt * scrollSpeed;
    const totalMs = state.totalSeconds * 1000;
    const remSec = Math.ceil(remainingMs / 1000);

    // Halfway cheer (for timers >= 20s): uses owner's personal halfway recording if available!
    if (!halfwayTriggered && state.totalSeconds >= 20 && remainingMs <= totalMs / 2 && remainingMs > 0) {
      halfwayTriggered = true;
      window.KidsTimerAudio.duckBgMusic(4500);
      if (state.customHalfwayVoiceDataUrl) {
        window.KidsTimerAudio.playHalfwayWithVoice(state, state.muted);
      } else {
        window.KidsTimerAudio.playHalfway(state.muted);
        window.KidsTimerAudio.speakHebrew('איזה יופי, עברנו חצי דרך', state.voicePrompts, state.muted);
      }
      showToast('🌟 עברנו חצי מהזמן!');
    }

    // 1 minute left prompt (for timers >= 150s)
    if (!oneMinTriggered && state.totalSeconds >= 150 && remSec === 60) {
      oneMinTriggered = true;
      window.KidsTimerAudio.duckBgMusic(3000);
      window.KidsTimerAudio.speakHebrew('נשארה עוד דקה אחת!', state.voicePrompts, state.muted);
      showToast('⏰ נשארה עוד דקה אחת!');
    }

    // Final 5 seconds gentle tick
    if (state.countdownTicks && remSec <= 5 && remSec >= 1 && remSec !== lastTickSecond) {
      lastTickSecond = remSec;
      window.KidsTimerAudio.playTick(state.muted);
    }

    renderTimerDisplay();

    if (remainingMs <= 0) {
      completeTimer();
      return;
    }
    rafId = requestAnimationFrame(tickLoop);
  }

  function completeTimer() {
    stopTimer();
    window.KidsTimerAudio.stopBgMusic();
    remainingMs = 0;
    renderTimerDisplay();
    updateRevealBlur(1);

    // Award star
    state.stars = (state.stars || 0) + 1;
    persist();
    renderProfileAndTheme();

    // Sound & voice
    const finishMsg = state.finishMessage && state.finishMessage.trim()
      ? state.finishMessage.trim()
      : 'כל הכבוד! הזמן נגמר!';

    const extraStory = window.KidsTimerStories ? window.KidsTimerStories.getStoryById(state.mode) : null;
    const isStorySurpriseMode =
      ['roof', 'icecream', 'monkey', 'bubble', 'tightrope', 'bridge', 'boulder'].includes(state.mode) || !!extraStory;
    if (['roof', 'icecream', 'tightrope', 'boulder'].includes(state.mode) || (extraStory && extraStory.sfx === 'boing')) {
      window.KidsTimerAudio.playBoing(state.muted);
    } else if (['bubble', 'monkey', 'bridge'].includes(state.mode) || (extraStory && extraStory.sfx === 'sparkle')) {
      window.KidsTimerAudio.playSparklePop(state.muted);
    }

    if (state.customVoiceDataUrl) {
      // Play user's personal voice recording instead of robotic TTS
      if (isStorySurpriseMode) {
        setTimeout(() => window.KidsTimerAudio.playFinishWithVoice(state, state.muted), 420);
      } else {
        window.KidsTimerAudio.playFinishWithVoice(state, state.muted);
      }
    } else {
      window.KidsTimerAudio.playAlarm(state, state.muted);
      setTimeout(() => {
        window.KidsTimerAudio.speakHebrew(finishMsg, state.voicePrompts, state.muted);
      }, 900);
    }

    // Celebration overlay
    if (state.mode === 'journey') {
      const Race = window.KidsTimerRace;
      const charId = state.journeyChar === 'custom_photo' && !state.avatarImage ? 'sheep' : (state.journeyChar || 'sheep');
      const ch = Race.RACE_CHARACTERS.find((c) => c.id === charId);
      const winLabel = Race.getRacerLabel(charId, racePlan.winnerIdx);
      const winVerb = ch && ch.feminine ? 'המנצחת במרוץ' : 'המנצח במרוץ';
      els.celebrationWinnerImg.src = getRacerImageSrc(charId, racePlan.winnerIdx);
      els.celebrationWinnerText.textContent = `${winVerb}: ${winLabel}! 🏆`;
      els.celebrationWinnerBanner.hidden = false;
    } else {
      els.celebrationWinnerBanner.hidden = true;
      els.celebrationWinnerText.textContent = '';
      els.celebrationWinnerImg.removeAttribute('src');
    }

    if (state.mode === 'journey') {
      els.celebrationImg.src = window.KidsTimerRace.GOLDEN_TROPHY_DATA_URL;
      els.celebrationImg.style.objectFit = 'contain';
      els.celebrationImg.style.padding = '12px';
      els.celebrationImg.hidden = false;
      els.celebrationEmoji.hidden = true;
    } else if (state.surpriseImage) {
      els.celebrationImg.src = state.surpriseImage;
      els.celebrationImg.style.objectFit = 'contain';
      els.celebrationImg.style.padding = '4px';
      els.celebrationImg.hidden = false;
      els.celebrationEmoji.hidden = true;
    } else {
      els.celebrationImg.hidden = true;
      els.celebrationEmoji.hidden = false;
      if (extraStory) {
        els.celebrationEmoji.textContent = extraStory.celebrationEmoji || '🎉';
      } else if (state.mode === 'balloons') {
        els.celebrationEmoji.textContent = '🎈';
      } else if (state.mode === 'garden') {
        els.celebrationEmoji.textContent = '🌻';
      } else if (state.mode === 'rocket') {
        els.celebrationEmoji.textContent = '🌙';
      } else if (state.mode === 'roof') {
        els.celebrationEmoji.textContent = '🤸‍♂️';
      } else if (state.mode === 'icecream') {
        els.celebrationEmoji.textContent = '🍨';
      } else if (state.mode === 'monkey') {
        els.celebrationEmoji.textContent = '🍪';
      } else if (state.mode === 'bubble') {
        els.celebrationEmoji.textContent = '🫧';
      } else if (state.mode === 'tightrope') {
        els.celebrationEmoji.textContent = '🎪';
      } else if (state.mode === 'bridge') {
        els.celebrationEmoji.textContent = '🚁';
      } else if (state.mode === 'boulder') {
        els.celebrationEmoji.textContent = '🏖️';
      } else {
        els.celebrationEmoji.textContent = '🏆';
      }
    }
    els.celebrationTitle.textContent = state.childName ? `כל הכבוד ${state.childName}! 🎉` : 'כל הכבוד! 🎉';
    const storySummaryMap = {
      roof: 'בוינג! הוא נחת על הטרמפולינה ורוקד!',
      icecream: 'יאמי! הכלבלב תפס את הגלידה בקערה!',
      monkey: 'יש! הציפור הביאה עוגיות ובננות לכולם!',
      bubble: 'בום קסום! הבועה הפכה למסיבת בועות ופרפרים!',
      tightrope: 'בוינג! הליצן תפס את הלוליין בכרית הקרקס!',
      bridge: 'יש! המסוק הרים אותו בזמן מעל הלבה!',
      boulder: 'חחח! הסלע קפץ מעליו והפך לכדור חוף ענק!',
    };
    const storySummary = extraStory ? extraStory.celebrationSummary : storySummaryMap[state.mode];
    els.celebrationSubtitle.textContent = storySummary
      ? `${storySummary} ${finishMsg} (+1 ⭐ כוכב חדש!)`
      : `${finishMsg} (+1 ⭐ כוכב חדש!)`;

    launchConfetti();

    if (isStorySurpriseMode) {
      // Let kids enjoy watching the surprise rescue / party animation for 2.4s before showing the card!
      pendingCelebrationTimer = setTimeout(() => {
        pendingCelebrationTimer = null;
        if (!isOnHome && remainingMs <= 0) {
          els.celebrationOverlay.hidden = false;
        }
      }, 2400);
    } else {
      els.celebrationOverlay.hidden = false;
    }
  }

  /* ---------------- Confetti Engine ---------------- */
  let confettiPieces = [];
  let confettiRaf = null;

  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ff6b6b', '#ffd166', '#4ecdc4', '#a855f7', '#38bdf8', '#22c55e', '#f472b6'];
    confettiPieces = Array.from({ length: 130 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 240,
      w: 8 + Math.random() * 8,
      h: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
    }));

    if (confettiRaf) cancelAnimationFrame(confettiRaf);
    const startTime = performance.now();

    function draw(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiPieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (now - startTime < 4800) {
        confettiRaf = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    confettiRaf = requestAnimationFrame(draw);
  }

  /* ---------------- Customization Modal Sync ---------------- */
  function populateCustomizeModal() {
    // Avatar preview
    if (state.avatarImage) {
      els.avatarPreview.src = state.avatarImage;
      els.avatarPreview.hidden = false;
      els.avatarDropHint.hidden = true;
      els.clearAvatarBtn.hidden = false;
    } else {
      els.avatarPreview.hidden = true;
      els.avatarDropHint.hidden = false;
      els.clearAvatarBtn.hidden = true;
    }

    // Surprise preview
    if (state.surpriseImage) {
      els.surprisePreview.src = state.surpriseImage;
      els.surprisePreview.hidden = false;
      els.surpriseDropHint.hidden = true;
      els.clearSurpriseBtn.hidden = false;
    } else {
      els.surprisePreview.hidden = true;
      els.surpriseDropHint.hidden = false;
      els.clearSurpriseBtn.hidden = true;
    }

    // BG preview
    if (state.bgImage) {
      els.bgPreview.src = state.bgImage;
      els.bgPreview.hidden = false;
      els.bgDropHint.hidden = true;
      els.clearBgBtn.hidden = false;
    } else {
      els.bgPreview.hidden = true;
      els.bgDropHint.hidden = false;
      els.clearBgBtn.hidden = true;
    }
    els.bgDimSlider.value = String(state.bgDim ?? 45);
    els.bgDimValue.textContent = `${state.bgDim ?? 45}%`;

    // Emoji picker highlight
    els.avatarEmojiPicker.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.classList.toggle('selected', !state.avatarImage && btn.dataset.emoji === state.avatarEmoji);
    });

    // Halfway Voice Recording (Owner Only)
    if (state.customHalfwayVoiceDataUrl) {
      els.halfwayVoiceBox.hidden = false;
      els.clearHalfwayVoiceBtn.hidden = false;
      els.halfwayVoicePreview.src = state.customHalfwayVoiceDataUrl;
      if (!halfwayRecorder || halfwayRecorder.state !== 'recording') {
        els.recordHalfwayVoiceBtn.textContent = '🎙️ הקלט מחדש חצי דרך';
        els.recordHalfwayStatus.textContent = 'ההקלטה שלך לאמצע הדרך פעילה ותחליף את הדיבור האוטומטי! 🌟';
      }
    } else {
      els.halfwayVoiceBox.hidden = true;
      els.clearHalfwayVoiceBtn.hidden = true;
      els.halfwayVoicePreview.removeAttribute('src');
      if (!halfwayRecorder || halfwayRecorder.state !== 'recording') {
        els.recordHalfwayVoiceBtn.textContent = '🎙️ התחל הקלטת חצי דרך';
        els.recordHalfwayStatus.textContent = 'מוכן להקלטה (עד 30 שניות)';
      }
    }
    els.toggleChimeBeforeHalfway.checked = state.chimeBeforeHalfway !== false;

    // Audio & Voice Recording (Finish)
    els.builtinSoundSelect.value = state.builtinSound || 'fanfare';
    const isVoiceLocked = !!(state.voiceLocked && state.customVoiceDataUrl);
    els.voiceLockedBanner.hidden = !isVoiceLocked;
    els.recorderControlsRow.hidden = isVoiceLocked;

    if (state.customVoiceDataUrl) {
      els.voiceRecordingBox.hidden = false;
      els.clearVoiceBtn.hidden = isVoiceLocked;
      els.lockVoiceBtn.hidden = isVoiceLocked;
      els.unlockVoiceBtn.hidden = !isVoiceLocked || !!state.voiceHideUnlock;
      els.voiceRecordingLabel.textContent = isVoiceLocked
        ? '🔒 ההקלטה הקבועה שלכם לסיום הטיימר'
        : 'ההקלטה האישית שלכם לסיום הטיימר';
      els.voiceRecordingPreview.src = state.customVoiceDataUrl;
      if (!mediaRecorder || mediaRecorder.state !== 'recording') {
        els.recordVoiceBtn.textContent = '🎙️ הקלט מחדש';
        els.recordStatus.textContent = 'יש הקלטה אישית שמורה! לחצו "הפוך להקלטה קבועה" כדי לנעול אותה 🔒';
      }
    } else {
      els.voiceRecordingBox.hidden = true;
      els.clearVoiceBtn.hidden = true;
      els.lockVoiceBtn.hidden = true;
      els.unlockVoiceBtn.hidden = true;
      els.voiceRecordingPreview.removeAttribute('src');
      if (!mediaRecorder || mediaRecorder.state !== 'recording') {
        els.recordVoiceBtn.textContent = '🎙️ התחל הקלטה';
        els.recordStatus.textContent = 'מוכן להקלטה (עד 30 שניות)';
      }
    }
    els.toggleChimeBeforeVoice.checked = state.chimeBeforeVoice !== false;

    if (state.customAudioDataUrl) {
      els.customAudioPlayerBox.hidden = false;
      els.clearAudioBtn.hidden = false;
      els.customAudioName.textContent = state.customAudioName || 'קובץ שמע אישי';
      els.customAudioPreview.src = state.customAudioDataUrl;
    } else {
      els.customAudioPlayerBox.hidden = true;
      els.clearAudioBtn.hidden = true;
      els.customAudioPreview.removeAttribute('src');
    }

    els.toggleBgMusic.checked = state.bgMusicEnabled !== false;
    els.bgMusicTrackSelect.value = state.bgMusicTrack || 'auto';
    els.bgMusicVolumeSlider.value = String(state.bgMusicVolume ?? 45);
    els.bgMusicVolumeValue.textContent = `${state.bgMusicVolume ?? 45}%`;

    els.toggleUiSounds.checked = state.uiSounds !== false;
    els.toggleCountdownTicks.checked = state.countdownTicks !== false;
    els.toggleVoicePrompts.checked = state.voicePrompts !== false;

    // Profile
    els.childNameInput.value = state.childName || '';
    els.finishMessageInput.value = state.finishMessage || '';
    els.toggleParentLock.checked = !!state.parentLock;

    document.querySelectorAll('.theme-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.themePick === state.theme);
    });
  }

  function populateOwnerPanel() {
    if (!els.ownerPanelModal) return;
    const hasHalfway = !!state.customHalfwayVoiceDataUrl;
    const hasFinish = !!state.customVoiceDataUrl;

    els.ownerHalfwayStatusPill.textContent = hasHalfway
      ? '🎙️ הקלטת חצי דרך: פעילה ✓'
      : '🎙️ הקלטת חצי דרך: טרם הוקלטה';
    els.ownerHalfwayStatusPill.classList.toggle('ready', hasHalfway);

    els.ownerFinishStatusPill.textContent = hasFinish
      ? '🎙️ הקלטת סיום: פעילה ✓'
      : '🎙️ הקלטת סיום: טרם הוקלטה';
    els.ownerFinishStatusPill.classList.toggle('ready', hasFinish);

    els.toggleLockRaceChars.checked = !!state.lockRaceCharsToSheep;
  }

  function openOwnerGate() {
    if (isOwnerMode) {
      populateOwnerPanel();
      els.ownerPanelModal.hidden = false;
      return;
    }
    els.ownerPassInput.value = '';
    els.ownerPassConfirmInput.value = '';
    const isFirstSetup = !state.ownerPassHash;
    if (isFirstSetup) {
      els.ownerAuthTitle.textContent = '🔐 הגדרת סיסמת בעלת האתר';
      els.ownerAuthDesc.textContent =
        'בחרי סיסמה אישית סודית שרק את מכירה. רק עם הסיסמה הזו תוכלי לשנות את סמל הכבשה ואת ההקלטות.';
      els.ownerPassLabel.textContent = 'בחרי סיסמה סודית (לפחות 4 תווים):';
      els.ownerPassConfirmGroup.hidden = false;
      els.ownerPassConfirmInput.required = true;
      els.ownerAuthSubmitBtn.textContent = '🔐 שמור סיסמה והיכנס';
    } else {
      els.ownerAuthTitle.textContent = '🔐 כניסת בעלת האתר';
      els.ownerAuthDesc.textContent =
        'הזיני את הסיסמה הסודית שלך כדי לנהל את סמל הכבשה וההקלטות.';
      els.ownerPassLabel.textContent = 'סיסמה סודית:';
      els.ownerPassConfirmGroup.hidden = true;
      els.ownerPassConfirmInput.required = false;
      els.ownerAuthSubmitBtn.textContent = '🔓 כניסה';
    }
    els.ownerAuthModal.hidden = false;
    setTimeout(() => els.ownerPassInput.focus(), 60);
  }

  function setupDropzone(dropzoneEl, inputEl, onFile) {
    dropzoneEl.addEventListener('click', () => inputEl.click());
    dropzoneEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        inputEl.click();
      }
    });
    inputEl.addEventListener('change', () => {
      if (inputEl.files && inputEl.files[0]) {
        onFile(inputEl.files[0]);
        inputEl.value = '';
      }
    });
    dropzoneEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzoneEl.classList.add('drag-over');
    });
    dropzoneEl.addEventListener('dragleave', () => {
      dropzoneEl.classList.remove('drag-over');
    });
    dropzoneEl.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzoneEl.classList.remove('drag-over');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) onFile(file);
    });
  }

  /* ---------------- Voice Recorders (Owner Only) ---------------- */
  async function toggleHalfwayVoiceRecording() {
    if (!isOwnerMode) return;
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
    if (halfwayRecorder && halfwayRecorder.state === 'recording') {
      halfwayRecorder.stop();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      els.recordHalfwayStatus.textContent =
        'כדי להקליט מהמיקרופון, פתחו את הטיימר דרך start-timer.bat (או העלו קובץ שמע בכפתור ליד).';
      showToast('הדפדפן חוסם מיקרופון בקובץ מקומי — השתמשי ב-start-timer.bat או בהעלאת קובץ 🎙️');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      halfwayRecordChunks = [];
      halfwayRecordSecondsElapsed = 0;
      halfwayRecorder = new MediaRecorder(stream);

      halfwayRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) halfwayRecordChunks.push(e.data);
      };

      halfwayRecorder.onstop = () => {
        clearTimeout(halfwayRecordTimer);
        clearInterval(halfwayRecordInterval);
        stream.getTracks().forEach((t) => t.stop());
        els.recordHalfwayVoiceBtn.classList.remove('recording');
        els.recordHalfwayVoiceBtn.textContent = '🎙️ הקלט מחדש חצי דרך';
        els.recordHalfwayStatus.textContent = 'הקלטת חצי הדרך נשמרה! היא תושמע בחצי מהזמן 🌟';

        const blob = new Blob(halfwayRecordChunks, { type: halfwayRecorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          state.customHalfwayVoiceDataUrl = reader.result;
          persist();
          saveOwnerSiteConfigToServer(true);
          renderProfileAndTheme();
          populateCustomizeModal();
          populateOwnerPanel();
          syncBgMusic();
          showToast('הקלטת חצי הדרך נשמרה בהצלחה! 🎙️🌟');
        };
        reader.readAsDataURL(blob);
      };

      window.KidsTimerAudio.stopBgMusic();
      halfwayRecorder.start();
      els.recordHalfwayVoiceBtn.classList.add('recording');
      els.recordHalfwayVoiceBtn.textContent = '⏹️ עצור הקלטה';
      els.recordHalfwayStatus.textContent = 'מקליט חצי דרך... 00:00 / 00:30 🔴';

      halfwayRecordInterval = setInterval(() => {
        halfwayRecordSecondsElapsed += 1;
        const secStr = String(halfwayRecordSecondsElapsed).padStart(2, '0');
        els.recordHalfwayStatus.textContent = `מקליט חצי דרך... 00:${secStr} / 00:30 🔴`;
      }, 1000);

      halfwayRecordTimer = setTimeout(() => {
        if (halfwayRecorder && halfwayRecorder.state === 'recording') {
          halfwayRecorder.stop();
        }
      }, 30000);
    } catch (err) {
      els.recordHalfwayStatus.textContent =
        'לא התקבלה גישה למיקרופון. אשרו גישה בדפדפן או הפעילו דרך start-timer.bat.';
      showToast('לא ניתן היה לגשת למיקרופון');
    }
  }

  async function toggleVoiceRecording() {
    if (!isOwnerMode) return;
    if (halfwayRecorder && halfwayRecorder.state === 'recording') {
      halfwayRecorder.stop();
    }
    if (state.voiceLocked && state.customVoiceDataUrl) {
      showToast('🔒 ההקלטה נעולה וקבועה — לא ניתן לשנות אותה');
      return;
    }
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      els.recordStatus.textContent =
        'כדי להקליט ישירות מהמיקרופון, פתחו את הטיימר דרך הקובץ start-timer.bat בתיקייה (או העלו קובץ שמע בכפתור ליד).';
      showToast('הדפדפן חוסם מיקרופון בקובץ מקומי — השתמשו ב-start-timer.bat 🎙️');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordChunks = [];
      recordSecondsElapsed = 0;
      mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        clearTimeout(recordTimer);
        clearInterval(recordInterval);
        stream.getTracks().forEach((t) => t.stop());
        els.recordVoiceBtn.classList.remove('recording');
        els.recordVoiceBtn.textContent = '🎙️ הקלט מחדש';
        els.recordStatus.textContent = 'ההקלטה נשמרה! היא תושמע בסיום הטיימר 🎉';

        const blob = new Blob(recordChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          state.customVoiceDataUrl = reader.result;
          persist();
          saveOwnerSiteConfigToServer(true);
          renderProfileAndTheme();
          populateCustomizeModal();
          populateOwnerPanel();
          syncBgMusic();
          showToast('ההקלטה הקולית נשמרה בהצלחה! 🎙️');
        };
        reader.readAsDataURL(blob);
      };

      window.KidsTimerAudio.stopBgMusic();
      mediaRecorder.start();
      els.recordVoiceBtn.classList.add('recording');
      els.recordVoiceBtn.textContent = '⏹️ עצור הקלטה';
      els.recordStatus.textContent = 'מקליט עכשיו... 00:00 / 00:30 🔴';

      recordInterval = setInterval(() => {
        recordSecondsElapsed += 1;
        const secStr = String(recordSecondsElapsed).padStart(2, '0');
        els.recordStatus.textContent = `מקליט עכשיו... 00:${secStr} / 00:30 🔴`;
      }, 1000);

      recordTimer = setTimeout(() => {
        if (mediaRecorder && mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
        }
      }, 30000);
    } catch (err) {
      els.recordStatus.textContent =
        'לא התקבלה גישה למיקרופון. אשרו גישה בדפדפן או הפעילו דרך start-timer.bat.';
      showToast('לא ניתן היה לגשת למיקרופון');
    }
  }

  /* ---------------- Event Binding ---------------- */
  function initEmojiPickers() {
    els.avatarEmojiPicker.innerHTML = '';
    AVATAR_EMOJIS.forEach((em) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'emoji-choice';
      btn.dataset.emoji = em;
      if (em === 'sheep_head') {
        btn.title = 'ראש של כבשה';
        const img = document.createElement('img');
        img.src = SHEEP_HEAD_DATA_URL;
        img.alt = 'ראש של כבשה';
        btn.appendChild(img);
      } else {
        btn.textContent = em;
      }
      btn.addEventListener('click', () => {
        if (!isOwnerMode) return;
        state.avatarEmoji = em;
        state.avatarImage = null;
        persist();
        saveOwnerSiteConfigToServer(true);
        renderProfileAndTheme();
        populateCustomizeModal();
        showToast('הדמות עודכנה!');
      });
      els.avatarEmojiPicker.appendChild(btn);
    });

    els.taskEmojiPicker.innerHTML = '';
    TASK_EMOJIS.forEach((em) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'emoji-choice' + (em === pendingTaskEmoji ? ' selected' : '');
      btn.dataset.emoji = em;
      btn.textContent = em;
      btn.addEventListener('click', () => {
        pendingTaskEmoji = em;
        els.taskEmojiPicker.querySelectorAll('.emoji-choice').forEach((b) => {
          b.classList.toggle('selected', b.dataset.emoji === em);
        });
      });
      els.taskEmojiPicker.appendChild(btn);
    });
  }

  function openCustomizeModal(tabId = null) {
    populateCustomizeModal();
    if (tabId) {
      document.querySelectorAll('.modal-tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.tab === tabId);
      });
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.hidden = p.id !== tabId;
      });
    }
    els.customizeModal.hidden = false;
  }

  function bindEvents() {
    // Timer controls
    els.startPauseBtn.addEventListener('click', () => {
      if (isRunning) pauseTimer();
      else startTimer();
    });
    els.resetBtn.addEventListener('click', resetTimer);
    els.addMinBtn.addEventListener('click', addOneMinute);

    // Big Minutes & Seconds Spinner Arrows (click or hold!) + Direct Input
    function applySpinnerTime(playSound = true, showNotice = false) {
      const m = Math.max(0, Math.min(180, parseInt(els.customMinutes.value, 10) || 0));
      const s = Math.max(0, Math.min(59, parseInt(els.customSeconds.value, 10) || 0));
      els.customMinutes.value = String(m);
      els.customSeconds.value = String(s);
      const total = m * 60 + s;
      if (total < 5) {
        if (showNotice) showToast('אנא בחרו לפחות 5 שניות');
        return;
      }
      if (playSound && state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
      setDuration(total, false);
      if (showNotice) showToast(`נקבע טיימר ל-${formatShortDuration(total)}`);
    }

    function nudgeMinutes(delta) {
      const curM = Math.max(0, Math.min(180, parseInt(els.customMinutes.value, 10) || 0));
      const curS = Math.max(0, Math.min(59, parseInt(els.customSeconds.value, 10) || 0));
      let nextM = Math.max(0, Math.min(180, curM + delta));
      let nextS = curS;
      if (nextM === 0 && nextS < 5) nextS = 5;
      els.customMinutes.value = String(nextM);
      els.customSeconds.value = String(nextS);
      applySpinnerTime(true, false);
    }

    function nudgeSeconds(delta) {
      let curM = Math.max(0, Math.min(180, parseInt(els.customMinutes.value, 10) || 0));
      let curS = Math.max(0, Math.min(59, parseInt(els.customSeconds.value, 10) || 0));
      let total = curM * 60 + curS + delta;
      total = Math.max(5, Math.min(180 * 60, total));
      els.customMinutes.value = String(Math.floor(total / 60));
      els.customSeconds.value = String(total % 60);
      applySpinnerTime(true, false);
    }

    function bindHoldButton(btn, fn) {
      if (!btn) return;
      let holdTimeout = null;
      let holdInterval = null;
      const stopHold = () => {
        clearTimeout(holdTimeout);
        clearInterval(holdInterval);
        holdTimeout = null;
        holdInterval = null;
      };
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        fn();
        holdTimeout = setTimeout(() => {
          holdInterval = setInterval(fn, 110);
        }, 380);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, stopHold));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fn();
        }
      });
    }

    bindHoldButton(els.minutesUpBtn, () => nudgeMinutes(1));
    bindHoldButton(els.minutesDownBtn, () => nudgeMinutes(-1));
    bindHoldButton(els.secondsUpBtn, () => nudgeSeconds(1));
    bindHoldButton(els.secondsDownBtn, () => nudgeSeconds(-1));

    [els.customMinutes, els.customSeconds].forEach((inp) => {
      inp.addEventListener('change', () => applySpinnerTime(false, false));
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applySpinnerTime(true, true);
        }
      });
    });

    els.applyCustomTimeBtn.addEventListener('click', () => {
      applySpinnerTime(true, true);
    });

    // On-Screen Draggable Scroll Rail Widget (scrolls main page OR active open modal!)
    function initScrollHelperRail() {
      if (!els.scrollHelperRail || !els.scrollTrack || !els.scrollThumb) return;

      function getScrollTarget() {
        const openModals = Array.from(document.querySelectorAll('.modal-backdrop:not([hidden]) .modal-body'));
        for (let i = openModals.length - 1; i >= 0; i--) {
          const body = openModals[i];
          if (body.scrollHeight - body.clientHeight > 6) {
            return { el: body, isWin: false };
          }
        }
        return { el: document.documentElement, isWin: true };
      }

      function getMetrics(target) {
        if (target.isWin) {
          const scrollHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
          const clientHeight = window.innerHeight;
          const maxScroll = Math.max(0, scrollHeight - clientHeight);
          const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
          return { scrollHeight, clientHeight, maxScroll, scrollTop };
        }
        const scrollHeight = target.el.scrollHeight;
        const clientHeight = target.el.clientHeight;
        const maxScroll = Math.max(0, scrollHeight - clientHeight);
        const scrollTop = target.el.scrollTop;
        return { scrollHeight, clientHeight, maxScroll, scrollTop };
      }

      function setScrollPos(target, nextTop) {
        if (target.isWin) {
          window.scrollTo({ top: nextTop, behavior: 'auto' });
        } else {
          target.el.scrollTop = nextTop;
        }
      }

      function syncRail() {
        const target = getScrollTarget();
        const { scrollHeight, clientHeight, maxScroll, scrollTop } = getMetrics(target);
        if (maxScroll <= 8) {
          els.scrollHelperRail.hidden = true;
          return;
        }
        els.scrollHelperRail.hidden = false;
        const trackH = els.scrollTrack.clientHeight || 220;
        const thumbH = Math.max(40, Math.min(trackH - 12, Math.round((clientHeight / scrollHeight) * trackH)));
        const maxThumbY = Math.max(1, trackH - thumbH);
        const ratio = Math.max(0, Math.min(1, scrollTop / maxScroll));
        els.scrollThumb.style.height = `${thumbH}px`;
        els.scrollThumb.style.top = `${(ratio * maxThumbY).toFixed(1)}px`;
      }

      function scrollToClientY(clientY) {
        const target = getScrollTarget();
        const { maxScroll } = getMetrics(target);
        if (maxScroll <= 0) return;
        const rect = els.scrollTrack.getBoundingClientRect();
        const thumbH = els.scrollThumb.offsetHeight || 48;
        const usable = Math.max(1, rect.height - thumbH);
        const rel = Math.max(0, Math.min(1, (clientY - rect.top - thumbH / 2) / usable));
        setScrollPos(target, rel * maxScroll);
        syncRail();
      }

      let isDragging = false;
      els.scrollTrack.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        isDragging = true;
        els.scrollThumb.classList.add('dragging');
        els.scrollTrack.setPointerCapture?.(e.pointerId);
        scrollToClientY(e.clientY);
      });
      els.scrollTrack.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        scrollToClientY(e.clientY);
      });
      const endDrag = () => {
        isDragging = false;
        els.scrollThumb.classList.remove('dragging');
      };
      els.scrollTrack.addEventListener('pointerup', endDrag);
      els.scrollTrack.addEventListener('pointercancel', endDrag);

      function stepScroll(delta) {
        const target = getScrollTarget();
        const { maxScroll, scrollTop } = getMetrics(target);
        setScrollPos(target, Math.max(0, Math.min(maxScroll, scrollTop + delta)));
        syncRail();
      }

      bindHoldButton(els.scrollUpBtn, () => stepScroll(-120));
      bindHoldButton(els.scrollDownBtn, () => stepScroll(120));

      window.addEventListener('scroll', syncRail, { passive: true });
      window.addEventListener('resize', syncRail);
      document.querySelectorAll('.modal-body').forEach((mb) => {
        mb.addEventListener('scroll', syncRail, { passive: true });
      });
      // Re-sync whenever DOM/modals/views change
      setInterval(syncRail, 350);
      requestAnimationFrame(syncRail);
    }
    initScrollHelperRail();

    // Home Page game cards & Back to Home navigation
    document.querySelectorAll('.home-mode-card').forEach((card) => {
      card.addEventListener('click', () => {
        audioUnlockedByUser = true;
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        enterTimerMode(card.dataset.homeMode);
      });
    });

    els.headerHomeBtn.addEventListener('click', () => {
      if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
      showHomeScreen();
    });

    els.backToHomeBtn.addEventListener('click', () => {
      if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
      showHomeScreen();
    });

    // Mode switcher (4 quick pills + compact "More..." picker modal)
    document.querySelectorAll('.mode-btn[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        renderMode();
        renderTimerDisplay();
        syncBgMusic();
        persist();
      });
    });

    if (els.moreTimersBtn) {
      els.moreTimersBtn.addEventListener('click', () => {
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        renderAllTimersModal();
        els.allTimersModal.hidden = false;
      });
    }

    // Universal Enlarged Timer Focus Mode (works for ALL 7 timers!)
    els.timerFocusBtn.addEventListener('click', enterTimerFocusMode);
    els.timerFocusExitBtn.addEventListener('click', () => {
      if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
      exitTimerFocusMode(true);
    });
    els.timerFocusPlayPauseBtn.addEventListener('click', () => {
      if (isRunning) pauseTimer();
      else startTimer();
    });

    // Journey Enlarged Race-Only Focus Mode
    els.raceFocusBtn.addEventListener('click', enterRaceFocusMode);
    els.raceExpandQuickBtn.addEventListener('click', enterRaceFocusMode);
    els.raceFocusExitBtn.addEventListener('click', () => {
      if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
      exitRaceFocusMode(true);
    });
    els.raceFocusPlayPauseBtn.addEventListener('click', () => {
      if (isRunning) pauseTimer();
      else startTimer();
    });

    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && enteredNativeFullscreenForRace) {
        exitRaceFocusMode(false);
      }
      if (!document.fullscreenElement && enteredNativeFullscreenForTimer) {
        exitTimerFocusMode(false);
      }
    });

    window.addEventListener('resize', () => {
      if (state.mode === 'journey') {
        sceneryHalfWidth = 0;
        measureSceneryWidth();
      }
    });

    // Journey World & Character Pickers
    els.openJourneyWorldBtn.addEventListener('click', () => {
      if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
      renderWorldPickerModal();
      els.journeyWorldModal.hidden = false;
    });

    els.openJourneyCharsBtn.addEventListener('click', () => {
      if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
      renderCharsPickerModal();
      els.journeyCharsModal.hidden = false;
    });

    setupDropzone(els.journeyBgDropzone, els.journeyBgInput, async (file) => {
      try {
        state.journeyCustomBg = await window.KidsTimerStorage.processImageFile(file, 1400);
        persist();
        renderJourneyWorld();
        renderWorldPickerModal();
        showToast('תמונת רקע אישית נשמרה למסע! 🖼️');
      } catch (err) {
        showToast(err.message);
      }
    });

    els.clearJourneyBgBtn.addEventListener('click', () => {
      state.journeyCustomBg = null;
      persist();
      renderJourneyWorld();
      renderWorldPickerModal();
      showToast('הרקע האישי של המסע הוסר');
    });

    // Secret Owner Trigger: 5 quick clicks on the brand clock icon (⏱️)
    let brandClicks = 0;
    let brandClickReset = null;
    if (els.brandLogo) {
      els.brandLogo.addEventListener('click', () => {
        brandClicks += 1;
        clearTimeout(brandClickReset);
        brandClickReset = setTimeout(() => {
          brandClicks = 0;
        }, 2200);
        if (brandClicks >= 5) {
          brandClicks = 0;
          clearTimeout(brandClickReset);
          openOwnerGate();
        }
      });
    }

    els.ownerModeBadge.addEventListener('click', () => {
      if (!isOwnerMode) return;
      populateOwnerPanel();
      els.ownerPanelModal.hidden = false;
    });

    els.ownerAuthForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pass = els.ownerPassInput.value;
      if (!pass || pass.length < 4) {
        showToast('אנא הזיני סיסמה באורך 4 תווים לפחות');
        return;
      }
      if (!state.ownerPassHash) {
        const confirmPass = els.ownerPassConfirmInput.value;
        if (pass !== confirmPass) {
          showToast('❌ הסיסמאות אינן תואמות — נסי שוב');
          return;
        }
        const salt = makeRandomSalt();
        const hash = hashOwnerPassword(salt, pass);
        state.ownerPassSalt = salt;
        state.ownerPassHash = hash;
        activeOwnerAuthHash = hash;
        persist();
        els.ownerAuthModal.hidden = true;
        setOwnerMode(true);
        await saveOwnerSiteConfigToServer(true);
        populateOwnerPanel();
        els.ownerPanelModal.hidden = false;
        showToast('👑 סיסמת בעלת האתר נקבעה ונכנסת למצב ניהול!');
        return;
      }

      const enteredHash = hashOwnerPassword(state.ownerPassSalt, pass);
      if (enteredHash !== state.ownerPassHash) {
        showToast('❌ סיסמה שגויה');
        return;
      }
      activeOwnerAuthHash = enteredHash;
      els.ownerAuthModal.hidden = true;
      setOwnerMode(true);
      populateOwnerPanel();
      els.ownerPanelModal.hidden = false;
      showToast('👑 ברוכה הבאה למצב בעלת האתר!');
    });

    els.ownerOpenAudioBtn.addEventListener('click', () => {
      els.ownerPanelModal.hidden = true;
      openCustomizeModal('tabAudio');
    });

    els.ownerOpenAvatarBtn.addEventListener('click', () => {
      els.ownerPanelModal.hidden = true;
      openCustomizeModal('tabMedia');
    });

    els.toggleLockRaceChars.addEventListener('change', () => {
      if (!isOwnerMode) return;
      state.lockRaceCharsToSheep = els.toggleLockRaceChars.checked;
      if (state.lockRaceCharsToSheep) state.journeyChar = 'sheep';
      persist();
      saveOwnerSiteConfigToServer(true);
      renderProfileAndTheme();
      showToast(
        state.lockRaceCharsToSheep
          ? '🐑 המרוץ ננעל לכבשים בלבד עבור גולשים'
          : '🐾 גולשים יוכלו לבחור דמויות למרוץ'
      );
    });

    els.ownerSaveServerBtn.addEventListener('click', async () => {
      if (!isOwnerMode) return;
      const saved = await saveOwnerSiteConfigToServer(false);
      if (!saved) {
        downloadSiteConfigFile();
      }
    });

    els.ownerDownloadConfigBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      downloadSiteConfigFile();
    });

    els.ownerChangePassForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!isOwnerMode) return;
      const newPass = els.ownerNewPassInput.value;
      if (!newPass || newPass.length < 4) {
        showToast('אנא בחרי סיסמה בת 4 תווים לפחות');
        return;
      }
      const newSalt = makeRandomSalt();
      const newHash = hashOwnerPassword(newSalt, newPass);
      state.ownerPassSalt = newSalt;
      state.ownerPassHash = newHash;
      persist();
      const saved = await saveOwnerSiteConfigToServer(true);
      activeOwnerAuthHash = newHash;
      els.ownerNewPassInput.value = '';
      showToast(
        saved
          ? '🔑 הסיסמה הוחלפה ונשמרה ב-site-config.js!'
          : '🔑 הסיסמה הוחלפה! אל תשכחי להוריד את site-config.js המעודכן.'
      );
    });

    els.ownerLogoutBtn.addEventListener('click', () => {
      els.ownerPanelModal.hidden = true;
      setOwnerMode(false);
      showToast('🔒 חזרת לתצוגת גולשים — הכבשה וההקלטות נעולות');
    });

    // Ring avatar quick click -> ONLY active for site owner
    els.ringAvatarBox.addEventListener('click', () => {
      if (!isOwnerMode) return;
      openCustomizeModal('tabMedia');
    });

    // Quick surprise image upload from Reveal mode
    els.quickUploadSurpriseBtn.addEventListener('click', () => {
      if (state.parentLock) {
        showToast('🔒 נעילת הורים פעילה');
        return;
      }
      els.quickSurpriseInput.click();
    });
    els.quickSurpriseInput.addEventListener('change', async () => {
      const file = els.quickSurpriseInput.files && els.quickSurpriseInput.files[0];
      if (!file) return;
      try {
        state.surpriseImage = await window.KidsTimerStorage.processImageFile(file);
        persist();
        renderProfileAndTheme();
        showToast('תמונת ההפתעה עודכנה! 🎁');
      } catch (err) {
        showToast(err.message);
      }
      els.quickSurpriseInput.value = '';
    });

    // Unlock Web Audio & start gentle general background melody on first interaction
    const unlockAudioOnce = () => {
      if (audioUnlockedByUser) return;
      audioUnlockedByUser = true;
      syncBgMusic();
      document.removeEventListener('pointerdown', unlockAudioOnce);
      document.removeEventListener('keydown', unlockAudioOnce);
    };
    document.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
    document.addEventListener('keydown', unlockAudioOnce);

    // Header actions
    els.bgMusicBtn.addEventListener('click', () => {
      audioUnlockedByUser = true;
      state.bgMusicEnabled = state.bgMusicEnabled === false;
      if (state.bgMusicEnabled && state.muted) {
        state.muted = false;
      }
      persist();
      renderProfileAndTheme();
      populateCustomizeModal();
      syncBgMusic();
      showToast(state.bgMusicEnabled ? 'מנגינת הרקע הופעלה 🎵' : 'מנגינת הרקע כובתה 🔇');
    });

    els.muteBtn.addEventListener('click', () => {
      state.muted = !state.muted;
      if (state.muted) {
        window.KidsTimerAudio.stopCustomAudio();
        window.KidsTimerAudio.stopBgMusic();
      }
      persist();
      renderProfileAndTheme();
      syncBgMusic();
      showToast(state.muted ? 'הצלילים הושתקו 🔇' : 'הצלילים הופעלו 🔊');
    });

    els.fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    els.starBadgeBtn.addEventListener('click', () => {
      if (state.stars > 0) {
        launchConfetti();
        showToast(`יש לכם כבר ${state.stars} כוכבים! איזה אלופים! ⭐`);
      } else {
        showToast('סיימו טיימר כדי לזכות בכוכב הראשון שלכם! ⭐');
      }
    });

    // Customize button with optional Parent Lock (2-second hold)
    let holdTimer = null;
    let holdTriggered = false;

    const startHold = (e) => {
      if (!state.parentLock) return;
      holdTriggered = false;
      els.customizeBtn.classList.add('holding');
      showToast('🔒 המשיכו ללחוץ 2 שניות לפתיחה...');
      holdTimer = setTimeout(() => {
        holdTriggered = true;
        els.customizeBtn.classList.remove('holding');
        openCustomizeModal();
      }, 1800);
    };
    const cancelHold = () => {
      clearTimeout(holdTimer);
      els.customizeBtn.classList.remove('holding');
    };

    els.customizeBtn.addEventListener('mousedown', startHold);
    els.customizeBtn.addEventListener('touchstart', startHold, { passive: true });
    els.customizeBtn.addEventListener('mouseup', cancelHold);
    els.customizeBtn.addEventListener('mouseleave', cancelHold);
    els.customizeBtn.addEventListener('touchend', cancelHold);
    els.customizeBtn.addEventListener('click', () => {
      if (state.parentLock) {
        if (holdTriggered) holdTriggered = false;
        return;
      }
      openCustomizeModal();
    });

    // First-Visit Welcome Name Prompt & Quick Change Name
    function openWelcomeNameModal() {
      if (!els.welcomeNameModal) return;
      if (els.welcomeNameInput) {
        els.welcomeNameInput.value = state.childName || '';
      }
      if (els.welcomeNameMascotImg) {
        els.welcomeNameMascotImg.src = state.avatarImage || SHEEP_HEAD_DATA_URL;
      }
      els.welcomeNameModal.hidden = false;
      setTimeout(() => {
        if (els.welcomeNameInput) {
          els.welcomeNameInput.focus();
          els.welcomeNameInput.select();
        }
      }, 60);
    }

    function closeWelcomeNameModal(markSeen = true) {
      if (!els.welcomeNameModal) return;
      els.welcomeNameModal.hidden = true;
      if (markSeen && !state.hasSeenWelcomeNamePrompt) {
        state.hasSeenWelcomeNamePrompt = true;
        persist();
      }
    }

    if (els.changeNameQuickBtn) {
      els.changeNameQuickBtn.addEventListener('click', () => {
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        openWelcomeNameModal();
      });
    }

    if (els.welcomeNameForm) {
      els.welcomeNameForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const enteredName = (els.welcomeNameInput ? els.welcomeNameInput.value : '').trim();
        state.childName = enteredName;
        state.hasSeenWelcomeNamePrompt = true;
        if (els.childNameInput) els.childNameInput.value = enteredName;
        renderProfileAndTheme();
        persist();
        closeWelcomeNameModal(true);
        audioUnlockedByUser = true;
        syncBgMusic();
        if (state.uiSounds) window.KidsTimerAudio.playPop(state.muted);
        showToast(enteredName ? `היי ${enteredName}! איזה כיף שבאת! 🌟` : 'מוכנים לשחק! 🌟');
      });
    }

    if (els.welcomeNameSkipBtn) {
      els.welcomeNameSkipBtn.addEventListener('click', () => {
        if (state.uiSounds) window.KidsTimerAudio.playClick(state.muted);
        closeWelcomeNameModal(true);
      });
    }

    if (els.welcomeNameCloseBtn) {
      els.welcomeNameCloseBtn.addEventListener('click', () => {
        closeWelcomeNameModal(true);
      });
    }

    if (els.welcomeNameModal) {
      els.welcomeNameModal.addEventListener('click', (e) => {
        if (e.target === els.welcomeNameModal) closeWelcomeNameModal(true);
      });
    }

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $(btn.dataset.closeModal).hidden = true;
      });
    });
    [
      els.customizeModal,
      els.taskModal,
      els.allTimersModal,
      els.voiceLockModal,
      els.voiceUnlockModal,
      els.journeyWorldModal,
      els.journeyCharsModal,
      els.ownerAuthModal,
      els.ownerPanelModal,
    ].forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.hidden = true;
      });
    });

    // Modal tabs
    document.querySelectorAll('.modal-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.modal-tab').forEach((t) => t.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach((p) => (p.hidden = true));
        tab.classList.add('active');
        $(tab.dataset.tab).hidden = false;
      });
    });

    // Media Dropzones (Avatar is Owner Only!)
    setupDropzone(els.avatarDropzone, els.avatarFileInput, async (file) => {
      if (!isOwnerMode) return;
      try {
        state.avatarImage = await window.KidsTimerStorage.processImageFile(file, 600);
        persist();
        saveOwnerSiteConfigToServer(true);
        renderProfileAndTheme();
        populateCustomizeModal();
        showToast('תמונת הדמות נשמרה! 📸');
      } catch (err) {
        showToast(err.message);
      }
    });
    els.clearAvatarBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      state.avatarImage = null;
      persist();
      saveOwnerSiteConfigToServer(true);
      renderProfileAndTheme();
      populateCustomizeModal();
      showToast('תמונת הדמות הוסרה — הוחזר לסמל הכבשה 🐑');
    });

    setupDropzone(els.surpriseDropzone, els.surpriseFileInput, async (file) => {
      try {
        state.surpriseImage = await window.KidsTimerStorage.processImageFile(file, 1200);
        persist();
        renderProfileAndTheme();
        populateCustomizeModal();
        showToast('תמונת ההפתעה נשמרה! 🎁');
      } catch (err) {
        showToast(err.message);
      }
    });
    els.clearSurpriseBtn.addEventListener('click', () => {
      state.surpriseImage = null;
      persist();
      renderProfileAndTheme();
      populateCustomizeModal();
      showToast('תמונת ההפתעה הוסרה');
    });

    setupDropzone(els.bgDropzone, els.bgFileInput, async (file) => {
      try {
        state.bgImage = await window.KidsTimerStorage.processImageFile(file, 1600);
        persist();
        renderProfileAndTheme();
        populateCustomizeModal();
        showToast('תמונת הרקע נשמרה! 🌅');
      } catch (err) {
        showToast(err.message);
      }
    });
    els.clearBgBtn.addEventListener('click', () => {
      state.bgImage = null;
      persist();
      renderProfileAndTheme();
      populateCustomizeModal();
      showToast('תמונת הרקע הוסרה');
    });

    els.bgDimSlider.addEventListener('input', () => {
      state.bgDim = Number(els.bgDimSlider.value);
      els.bgDimValue.textContent = `${state.bgDim}%`;
      renderProfileAndTheme();
      persist();
    });

    // Audio controls (Owner Only)
    els.recordHalfwayVoiceBtn.addEventListener('click', toggleHalfwayVoiceRecording);
    els.uploadHalfwayVoiceBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      els.halfwayVoiceFileInput.click();
    });
    els.halfwayVoiceFileInput.addEventListener('change', async () => {
      if (!isOwnerMode) return;
      const file = els.halfwayVoiceFileInput.files && els.halfwayVoiceFileInput.files[0];
      if (!file) return;
      try {
        const res = await window.KidsTimerStorage.processAudioFile(file);
        state.customHalfwayVoiceDataUrl = res.dataUrl;
        persist();
        saveOwnerSiteConfigToServer(true);
        renderProfileAndTheme();
        populateCustomizeModal();
        populateOwnerPanel();
        showToast('קובץ הקלטת חצי הדרך נשמר בהצלחה! 🎙️🌟');
      } catch (err) {
        showToast(err.message);
      }
      els.halfwayVoiceFileInput.value = '';
    });
    els.clearHalfwayVoiceBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      state.customHalfwayVoiceDataUrl = null;
      window.KidsTimerAudio.stopCustomAudio();
      persist();
      saveOwnerSiteConfigToServer(true);
      renderProfileAndTheme();
      populateCustomizeModal();
      populateOwnerPanel();
      showToast('הקלטת חצי הדרך נמחקה');
    });
    els.testHalfwayVoiceBtn.addEventListener('click', () => {
      window.KidsTimerAudio.playHalfwayWithVoice(state, false);
    });
    els.toggleChimeBeforeHalfway.addEventListener('change', () => {
      if (!isOwnerMode) return;
      state.chimeBeforeHalfway = els.toggleChimeBeforeHalfway.checked;
      persist();
      saveOwnerSiteConfigToServer(true);
    });

    els.uploadFinishVoiceBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      els.finishVoiceFileInput.click();
    });
    els.finishVoiceFileInput.addEventListener('change', async () => {
      if (!isOwnerMode) return;
      const file = els.finishVoiceFileInput.files && els.finishVoiceFileInput.files[0];
      if (!file) return;
      try {
        const res = await window.KidsTimerStorage.processAudioFile(file);
        state.customVoiceDataUrl = res.dataUrl;
        persist();
        saveOwnerSiteConfigToServer(true);
        renderProfileAndTheme();
        populateCustomizeModal();
        populateOwnerPanel();
        showToast('קובץ הקלטת הסיום נשמר בהצלחה! 🎙️');
      } catch (err) {
        showToast(err.message);
      }
      els.finishVoiceFileInput.value = '';
    });

    els.builtinSoundSelect.addEventListener('change', () => {
      if (!isOwnerMode) return;
      state.builtinSound = els.builtinSoundSelect.value;
      persist();
      saveOwnerSiteConfigToServer(true);
    });
    els.testSoundBtn.addEventListener('click', () => {
      window.KidsTimerAudio.playBuiltinAlarm(state.builtinSound, false);
    });

    setupDropzone(els.audioDropzone, els.audioFileInput, async (file) => {
      if (!isOwnerMode) return;
      try {
        const res = await window.KidsTimerStorage.processAudioFile(file);
        state.customAudioDataUrl = res.dataUrl;
        state.customAudioName = res.name;
        persist();
        saveOwnerSiteConfigToServer(true);
        populateCustomizeModal();
        showToast('קובץ השמע נשמר בהצלחה! 🎵');
      } catch (err) {
        showToast(err.message);
      }
    });
    els.clearAudioBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      state.customAudioDataUrl = null;
      state.customAudioName = '';
      window.KidsTimerAudio.stopCustomAudio();
      persist();
      saveOwnerSiteConfigToServer(true);
      populateCustomizeModal();
      showToast('קובץ השמע הוסר');
    });

    els.quickRecordBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      openCustomizeModal('tabAudio');
    });

    els.recordVoiceBtn.addEventListener('click', toggleVoiceRecording);
    els.clearVoiceBtn.addEventListener('click', () => {
      if (!isOwnerMode) return;
      if (state.voiceLocked && state.customVoiceDataUrl) {
        showToast('🔒 ההקלטה נעולה וקבועה');
        return;
      }
      state.customVoiceDataUrl = null;
      window.KidsTimerAudio.stopCustomAudio();
      persist();
      saveOwnerSiteConfigToServer(true);
      renderProfileAndTheme();
      populateCustomizeModal();
      populateOwnerPanel();
      showToast('ההקלטה הקולית נמחקה');
    });
    els.testVoiceFinishBtn.addEventListener('click', () => {
      window.KidsTimerAudio.playFinishWithVoice(state, false);
    });
    els.toggleChimeBeforeVoice.addEventListener('change', () => {
      if (!isOwnerMode) return;
      state.chimeBeforeVoice = els.toggleChimeBeforeVoice.checked;
      persist();
      saveOwnerSiteConfigToServer(true);
      if (state.voiceLocked) savePermanentVoiceToServer();
    });

    // Lock / Unlock permanent voice recording
    els.lockVoiceBtn.addEventListener('click', () => {
      if (!state.customVoiceDataUrl) return;
      els.voicePinInput.value = '';
      els.voiceHideUnlockCheckbox.checked = false;
      els.voiceLockModal.hidden = false;
      setTimeout(() => els.voicePinInput.focus(), 50);
    });

    els.voiceLockForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = els.voicePinInput.value.trim();
      if (!pin) return;
      state.voiceLocked = true;
      state.voiceLockPin = pin;
      state.voiceHideUnlock = els.voiceHideUnlockCheckbox.checked;
      persist();
      const savedOnDisk = await savePermanentVoiceToServer();
      els.voiceLockModal.hidden = true;
      renderProfileAndTheme();
      populateCustomizeModal();
      showToast(
        savedOnDisk
          ? '🔒 ההקלטה ננעלה ונשמרה כקבועה גם בקובץ במחשב!'
          : '🔒 ההקלטה ננעלה כקבועה! אי אפשר לשנות אותה.'
      );
    });

    els.unlockVoiceBtn.addEventListener('click', () => {
      els.voiceUnlockPinInput.value = '';
      els.voiceUnlockModal.hidden = false;
      setTimeout(() => els.voiceUnlockPinInput.focus(), 50);
    });

    els.voiceUnlockForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = els.voiceUnlockPinInput.value.trim();
      if (entered !== state.voiceLockPin) {
        showToast('❌ קוד שגוי — ההקלטה נשארת נעולה');
        return;
      }
      const oldPin = state.voiceLockPin;
      state.voiceLocked = false;
      state.voiceLockPin = '';
      state.voiceHideUnlock = false;
      persist();
      await deletePermanentVoiceFromServer(oldPin);
      els.voiceUnlockModal.hidden = true;
      renderProfileAndTheme();
      populateCustomizeModal();
      showToast('🔓 הנעילה שוחררה — כעת ניתן לשנות את ההקלטה');
    });

    els.toggleBgMusic.addEventListener('change', () => {
      audioUnlockedByUser = true;
      state.bgMusicEnabled = els.toggleBgMusic.checked;
      persist();
      syncBgMusic();
    });
    els.bgMusicTrackSelect.addEventListener('change', () => {
      audioUnlockedByUser = true;
      state.bgMusicTrack = els.bgMusicTrackSelect.value;
      persist();
      syncBgMusic();
    });
    els.bgMusicVolumeSlider.addEventListener('input', () => {
      audioUnlockedByUser = true;
      state.bgMusicVolume = Number(els.bgMusicVolumeSlider.value);
      els.bgMusicVolumeValue.textContent = `${state.bgMusicVolume}%`;
      persist();
      syncBgMusic();
    });

    els.toggleUiSounds.addEventListener('change', () => {
      state.uiSounds = els.toggleUiSounds.checked;
      persist();
    });
    els.toggleCountdownTicks.addEventListener('change', () => {
      state.countdownTicks = els.toggleCountdownTicks.checked;
      persist();
    });
    els.toggleVoicePrompts.addEventListener('change', () => {
      if (!isOwnerMode) return;
      state.voicePrompts = els.toggleVoicePrompts.checked;
      persist();
      saveOwnerSiteConfigToServer(true);
    });

    // Profile & Theme
    els.childNameInput.addEventListener('input', () => {
      state.childName = els.childNameInput.value;
      renderProfileAndTheme();
      persist();
    });
    els.finishMessageInput.addEventListener('input', () => {
      state.finishMessage = els.finishMessageInput.value;
      persist();
    });
    els.toggleParentLock.addEventListener('change', () => {
      state.parentLock = els.toggleParentLock.checked;
      renderProfileAndTheme();
      persist();
    });

    document.querySelectorAll('.theme-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.theme = card.dataset.themePick;
        renderProfileAndTheme();
        populateCustomizeModal();
        persist();
      });
    });

    // Export / Import / Reset All
    els.exportProfileBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const safeName = (state.childName || 'nehenim-bazman').replace(/[^\w\u0590-\u05FF-]/g, '_');
      a.download = `nehenim-bazman-${safeName}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('קובץ ההתאמה הורד למחשב! 💾');
    });

    els.importProfileBtn.addEventListener('click', () => els.importProfileInput.click());
    els.importProfileInput.addEventListener('change', () => {
      const file = els.importProfileInput.files && els.importProfileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== 'object') throw new Error();
          const keptOwnerFields = isOwnerMode
            ? {}
            : {
                avatarEmoji: state.avatarEmoji,
                avatarImage: state.avatarImage,
                lockRaceCharsToSheep: state.lockRaceCharsToSheep,
                customVoiceDataUrl: state.customVoiceDataUrl,
                customHalfwayVoiceDataUrl: state.customHalfwayVoiceDataUrl,
                chimeBeforeVoice: state.chimeBeforeVoice,
                chimeBeforeHalfway: state.chimeBeforeHalfway,
                builtinSound: state.builtinSound,
                customAudioDataUrl: state.customAudioDataUrl,
                customAudioName: state.customAudioName,
                voicePrompts: state.voicePrompts,
                ownerPassSalt: state.ownerPassSalt,
                ownerPassHash: state.ownerPassHash,
              };
          state = { ...createDefaultState(), ...parsed, ...keptOwnerFields };
          if (!isOwnerMode && window.KIDS_TIMER_SITE_CONFIG) {
            applyOwnerSiteConfigToState(window.KIDS_TIMER_SITE_CONFIG);
          }
          if (!saved.clearedRecordingsMigrationV1) {
        state.customVoiceDataUrl = null;
        state.customHalfwayVoiceDataUrl = null;
        state.voiceLocked = false;
        state.voiceLockPin = '';
        state.voiceHideUnlock = false;
        state.voicePrompts = true;
        state.clearedRecordingsMigrationV1 = true;
        persist();
      }
      if (!Array.isArray(state.tasks) || state.tasks.length === 0) {
            state.tasks = DEFAULT_TASKS.map((t) => ({ ...t }));
          }
          persist();
          applyFullState();
          populateCustomizeModal();
          showToast('קובץ ההתאמה נטען בהצלחה! 📂');
        } catch (_) {
          showToast('הקובץ אינו תקין');
        }
      };
      reader.readAsText(file);
      els.importProfileInput.value = '';
    });

    els.resetStarsBtn.addEventListener('click', () => {
      state.stars = 0;
      persist();
      renderProfileAndTheme();
      showToast('ספירת הכוכבים אופסה ל-0 ⭐');
    });

    els.resetAllBtn.addEventListener('click', async () => {
      if (!confirm('האם לאפס את ההגדרות לברירת המחדל?')) return;
      const keptOwnerFields = {
        avatarEmoji: state.avatarEmoji,
        avatarImage: state.avatarImage,
        lockRaceCharsToSheep: state.lockRaceCharsToSheep,
        customVoiceDataUrl: state.customVoiceDataUrl,
        customHalfwayVoiceDataUrl: state.customHalfwayVoiceDataUrl,
        chimeBeforeVoice: state.chimeBeforeVoice,
        chimeBeforeHalfway: state.chimeBeforeHalfway,
        builtinSound: state.builtinSound,
        customAudioDataUrl: state.customAudioDataUrl,
        customAudioName: state.customAudioName,
        voicePrompts: state.voicePrompts,
        ownerPassSalt: state.ownerPassSalt,
        ownerPassHash: state.ownerPassHash,
      };
      await window.KidsTimerStorage.clearState();
      state = { ...createDefaultState(), ...keptOwnerFields };
      if (window.KIDS_TIMER_SITE_CONFIG) {
        applyOwnerSiteConfigToState(window.KIDS_TIMER_SITE_CONFIG);
      }
      persist();
      applyFullState();
      populateCustomizeModal();
      showToast('אופס לברירת המחדל (הכבשה וההקלטות הנעולות נשמרו 🔒)');
    });

    // Add Task Modal
    els.addTaskBtn.addEventListener('click', () => {
      pendingTaskEmoji = '🎨';
      pendingTaskImage = null;
      els.newTaskForm.reset();
      els.taskMinutesInput.value = '5';
      els.taskSecondsInput.value = '0';
      els.taskImgPreview.hidden = true;
      els.taskImgHint.hidden = false;
      els.taskEmojiPicker.querySelectorAll('.emoji-choice').forEach((b) => {
        b.classList.toggle('selected', b.dataset.emoji === pendingTaskEmoji);
      });
      els.taskModal.hidden = false;
    });

    setupDropzone(els.taskImgDropzone, els.taskImgInput, async (file) => {
      try {
        pendingTaskImage = await window.KidsTimerStorage.processImageFile(file, 400);
        els.taskImgPreview.src = pendingTaskImage;
        els.taskImgPreview.hidden = false;
        els.taskImgHint.hidden = true;
      } catch (err) {
        showToast(err.message);
      }
    });

    els.newTaskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.taskNameInput.value.trim();
      const m = Math.max(0, parseInt(els.taskMinutesInput.value, 10) || 0);
      const s = Math.max(0, Math.min(59, parseInt(els.taskSecondsInput.value, 10) || 0));
      const total = m * 60 + s;
      if (!name) return;
      if (total < 5) {
        showToast('אנא הגדירו לפחות 5 שניות למשימה');
        return;
      }
      const newTask = {
        id: 'task_' + Date.now(),
        name,
        seconds: total,
        emoji: pendingTaskEmoji,
        image: pendingTaskImage,
        builtin: false,
      };
      state.tasks.push(newTask);
      state.activeTaskId = newTask.id;
      els.taskModal.hidden = true;
      setDuration(total, true);
      showToast(`נוצרה משימה חדשה: ${name}! ✨`);
    });

    // Celebration buttons
    els.celebrationCloseBtn.addEventListener('click', () => {
      window.KidsTimerAudio.stopCustomAudio();
      els.celebrationOverlay.hidden = true;
      resetTimer();
    });

    els.celebrationReplayBtn.addEventListener('click', () => {
      window.KidsTimerAudio.stopCustomAudio();
      els.celebrationOverlay.hidden = true;
      remainingMs = state.totalSeconds * 1000;
      worldScrollPx = 0;
      racePlan = window.KidsTimerRace.createRacePlan(state.totalSeconds);
      buildBalloons();
      updateRevealBlur(0);
      halfwayTriggered = false;
      oneMinTriggered = false;
      startTimer();
    });

    // Keyboard shortcuts: Ctrl+Shift+M opens Owner Login; Escape exits enlarged race focus; Space toggles start/pause
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.code === 'KeyM' || e.key === 'M' || e.key === 'm')) {
        e.preventDefault();
        openOwnerGate();
        return;
      }
      if (e.key === 'Escape' && els.welcomeNameModal && !els.welcomeNameModal.hidden) {
        els.welcomeNameModal.hidden = true;
        if (!state.hasSeenWelcomeNamePrompt) {
          state.hasSeenWelcomeNamePrompt = true;
          persist();
        }
        return;
      }
      if (e.key === 'Escape' && isRaceFocusMode) {
        exitRaceFocusMode(true);
        return;
      }
      if (e.key === 'Escape' && isTimerFocusMode) {
        exitTimerFocusMode(true);
        return;
      }
      if (e.code === 'Space' && !e.target.matches('input, textarea, select, button')) {
        if (
          !isOnHome &&
          els.customizeModal.hidden &&
          els.taskModal.hidden &&
          els.allTimersModal.hidden &&
          els.celebrationOverlay.hidden &&
          els.journeyWorldModal.hidden &&
          els.journeyCharsModal.hidden &&
          els.voiceLockModal.hidden &&
          els.voiceUnlockModal.hidden &&
          els.ownerAuthModal.hidden &&
          els.ownerPanelModal.hidden &&
          (!els.welcomeNameModal || els.welcomeNameModal.hidden)
        ) {
          e.preventDefault();
          if (isRunning) pauseTimer();
          else startTimer();
        }
      }
    });
  }

  function applyFullState() {
    stopTimer();
    remainingMs = state.totalSeconds * 1000;
    halfwayTriggered = false;
    oneMinTriggered = false;
    lastTickSecond = -1;
    worldScrollPx = 0;
    racePlan = window.KidsTimerRace.createRacePlan(state.totalSeconds);
    buildBalloons();
    updateRevealBlur(0);
    syncQuickChips();
    renderProfileAndTheme();
    renderMode();
    renderTasks();
    renderTimerDisplay();
    syncBgMusic();
  }

  async function init() {
    if (window.KidsTimerStories) {
      window.KidsTimerStories.mountExtraStories();
    }
    initEmojiPickers();
    bindEvents();
    const saved = await window.KidsTimerStorage.loadState();
    if (saved && typeof saved === 'object') {
      state = { ...createDefaultState(), ...saved };
      if (!saved.defaultAvatarMigratedToSheepHead) {
        if (!state.avatarImage && (state.avatarEmoji === '🦄' || state.avatarEmoji === '🐑')) {
          state.avatarEmoji = 'sheep_head';
        }
        state.defaultAvatarMigratedToSheepHead = true;
        persist();
      }
      if (!saved.clearedRecordingsMigrationV1) {
        state.customVoiceDataUrl = null;
        state.customHalfwayVoiceDataUrl = null;
        state.voiceLocked = false;
        state.voiceLockPin = '';
        state.voiceHideUnlock = false;
        state.voicePrompts = true;
        state.clearedRecordingsMigrationV1 = true;
        persist();
      }
      if (!Array.isArray(state.tasks) || state.tasks.length === 0) {
        state.tasks = DEFAULT_TASKS.map((t) => ({ ...t }));
      }
    }
    // Always load & enforce static site-config.js (for published internet visitors!)
    if (window.KIDS_TIMER_SITE_CONFIG) {
      applyOwnerSiteConfigToState(window.KIDS_TIMER_SITE_CONFIG);
    }
    const serverSiteCfg = await loadOwnerSiteConfigFromServer();
    if (serverSiteCfg) {
      window.KIDS_TIMER_SITE_CONFIG = serverSiteCfg;
      applyOwnerSiteConfigToState(serverSiteCfg);
    }
    const serverVoice = await loadPermanentVoiceFromServer();
    if (serverVoice && serverVoice.customVoiceDataUrl && !state.customVoiceDataUrl) {
      state.customVoiceDataUrl = serverVoice.customVoiceDataUrl;
      state.voiceLocked = !!serverVoice.voiceLocked;
      state.voiceLockPin = serverVoice.voiceLockPin || '';
      state.voiceHideUnlock = !!serverVoice.voiceHideUnlock;
      if (typeof serverVoice.chimeBeforeVoice === 'boolean') {
        state.chimeBeforeVoice = serverVoice.chimeBeforeVoice;
      }
      persist();
    }
    applyFullState();

    // Secret URL trigger (#admin) opens owner gate and cleans the URL bar
    if (location.hash === '#admin') {
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch (_) {}
      setTimeout(openOwnerGate, 150);
    } else if (!state.hasSeenWelcomeNamePrompt && !(state.childName && state.childName.trim())) {
      // First visit: ask visitor for their name immediately so they can personalize right away!
      setTimeout(() => {
        if (els.welcomeNameModal && els.welcomeNameModal.hidden) {
          if (els.welcomeNameInput) els.welcomeNameInput.value = '';
          if (els.welcomeNameMascotImg) {
            els.welcomeNameMascotImg.src = state.avatarImage || SHEEP_HEAD_DATA_URL;
          }
          els.welcomeNameModal.hidden = false;
          setTimeout(() => {
            if (els.welcomeNameInput) els.welcomeNameInput.focus();
          }, 60);
        }
      }, 180);
    }
  }

  init();
})();
