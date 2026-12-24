/* ===============================================================
   נהנים בזמן (Nehenim BaZman) - 18 Extra Creative & Fun Timer Modes
   =============================================================== */

(function () {
  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  const EXTRA_STORIES = [
    /* 1. 🦈 Shark & Rowboat -> Cool Sunglasses Surf-Party Shark! */
    {
      id: 'shark',
      icon: '🦈',
      tabLabel: '🦈 הכריש והסירה',
      cardTitle: 'הכריש והסירה!',
      cardDesc: 'מהר!! סנפיר של כריש מתקרב לסירה הקטנה!',
      cardClass: 'card-shark',
      musicOption: '🦈 הכריש והסירה — מנגינת כריש שובב',
      celebrationEmoji: '🦈',
      celebrationSummary: 'חחח! הכריש עם משקפי השמש רק רצה לרקוד במסיבת ים!',
      sfx: 'sparkle',
      initialBadge: '🦈 סנפיר כריש בים — זריז!',
      initialSpeech: 'אמאל׳ה!! סנפיר של כריש מתקרב לסירה שלי!! מהר!! 🦈😱',
      initialPhrase: 'מהר! תספיקו לפני שהכריש יגיע לסירה! 🦈🚣‍♂️',
      svg: `
        <defs>
          <linearGradient id="sharkSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
          <linearGradient id="sharkSeaG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="236" fill="url(#sharkSkyG)"/>
        <circle cx="486" cy="52" r="28" fill="#fde047"/>
        <g fill="#fff" opacity="0.88"><ellipse cx="140" cy="54" rx="30" ry="14"/><ellipse cx="164" cy="48" rx="22" ry="14"/></g>
        <rect x="0" y="228" width="560" height="112" fill="url(#sharkSeaG)"/>
        <!-- Sailor in Little Rowboat (Right Side x=395) -->
        <g id="stSharkBoat" transform="translate(395, 232)">
          <g id="stSharkSailorAnim" class="roof-guy-anim">
            <rect x="-12" y="-44" width="24" height="26" rx="8" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.2"/>
            <line x1="-10" y1="-34" x2="10" y2="-34" stroke="#2563eb" stroke-width="4"/>
            <line x1="-12" y1="-36" x2="-26" y2="-48" stroke="#fde2c8" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="12" y1="-36" x2="26" y2="-48" stroke="#fde2c8" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="0" cy="-58" r="15" fill="#fde2c8" stroke="#b45309" stroke-width="2.2"/>
            <rect x="-14" y="-75" width="28" height="9" rx="4" fill="#ffffff" stroke="#1e3a8a" stroke-width="2"/>
            <circle cx="-5" cy="-59" r="2.5" fill="#1e1b4b"/><circle cx="5" cy="-59" r="2.5" fill="#1e1b4b"/>
            <ellipse id="stSharkMouthW" cx="0" cy="-51" rx="4" ry="4.5" fill="#7c2d12"/>
            <path id="stSharkMouthH" opacity="0" d="M-6,-52 Q0,-45 6,-52 Z" fill="#ef4444"/>
          </g>
          <!-- Wooden Boat -->
          <path d="M-54,-14 L54,-14 L38,16 L-38,16 Z" fill="#f97316" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>
          <line x1="-46" y1="-4" x2="46" y2="-4" stroke="#fde047" stroke-width="3.5"/>
        </g>
        <!-- Scary Shark Fin (moves from x=60 -> x=290) -->
        <g id="stSharkFin" transform="translate(65, 234)">
          <path d="M-24,4 Q-8,-46 18,-42 Q8,-14 22,4 Z" fill="#64748b" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <!-- Surprise Cool Party Shark with Sunglasses & Party Hat! (pops up at 86% -> 100%) -->
        <g id="stSharkParty" transform="translate(245, 340)">
          <g id="stSharkPartyAnim" class="roof-guy-anim">
            <ellipse cx="0" cy="-26" rx="44" ry="52" fill="#64748b" stroke="#334155" stroke-width="3"/>
            <ellipse cx="4" cy="-16" rx="28" ry="38" fill="#f1f5f9"/>
            <!-- Party Hat -->
            <polygon points="-18,-72 16,-72 0,-108" fill="#ec4899" stroke="#9d174d" stroke-width="2.4"/>
            <circle cx="0" cy="-110" r="6" fill="#fde047"/>
            <!-- Cool Sunglasses -->
            <rect x="-22" y="-56" width="20" height="13" rx="4" fill="#111827" stroke="#fde047" stroke-width="2"/>
            <rect x="4" y="-56" width="20" height="13" rx="4" fill="#111827" stroke="#fde047" stroke-width="2"/>
            <line x1="-2" y1="-50" x2="4" y2="-50" stroke="#fde047" stroke-width="2.5"/>
            <!-- Friendly Side Flippers -->
            <path d="M-38,-24 Q-64,-34 -56,-14 Q-48,-6 -36,-10 Z" fill="#64748b" stroke="#334155" stroke-width="2.5"/>
            <path d="M38,-24 Q64,-34 56,-14 Q48,-6 36,-10 Z" fill="#64748b" stroke="#334155" stroke-width="2.5"/>
            <!-- Friendly Giant Smile -->
            <path d="M-18,-32 Q2,-14 22,-32 Z" fill="#ef4444" stroke="#334155" stroke-width="2"/>
            <text x="-52" y="-26" text-anchor="middle" font-size="24">🦆</text>
          </g>
        </g>
        <!-- Front Ocean Waves -->
        <path d="M0,248 Q45,232 90,248 T180,248 T270,248 T360,248 T450,248 T560,248 L560,340 L0,340 Z" fill="#0284c7" opacity="0.72"/>
        <g id="stSharkBurst" opacity="0">
          <text x="280" y="96" text-anchor="middle" font-size="24" font-weight="900" fill="#fde047" stroke="#0c4a6e" stroke-width="4" paint-order="stroke">מסיבת כריש מגניב! 🦈🕶️</text>
          <text class="dance-note n1" x="150" y="138" font-size="24">🎵</text>
          <text class="dance-note n2" x="420" y="136" font-size="24">🎉</text>
        </g>
      `,
      update(p, running, finished) {
        const fin = document.getElementById('stSharkFin');
        const party = document.getElementById('stSharkParty');
        const partyAnim = document.getElementById('stSharkPartyAnim');
        const sailorAnim = document.getElementById('stSharkSailorAnim');
        const mw = document.getElementById('stSharkMouthW');
        const mh = document.getElementById('stSharkMouthH');
        const burst = document.getElementById('stSharkBurst');

        const isParty = finished || p >= 1;
        const finX = 65 + Math.min(1, p / 0.86) * 210;
        const finY = p >= 0.86 ? 234 + ((p - 0.86) / 0.14) * 55 : 234 + Math.sin(p * Math.PI * 10) * 4;
        fin.setAttribute('transform', `translate(${finX.toFixed(1)}, ${finY.toFixed(1)})`);
        fin.setAttribute('opacity', p >= 0.94 ? '0' : '1');

        let py = 350;
        if (p >= 0.96) py = 256;
        else if (p >= 0.84) {
          const t = (p - 0.84) / 0.12;
          py = 350 - (1 - Math.pow(1 - t, 3)) * 94;
        }
        party.setAttribute('transform', `translate(245, ${py.toFixed(1)})`);
        partyAnim.classList.toggle('dancing', isParty);
        sailorAnim.classList.toggle('wobbling', running && p > 0 && !isParty);
        sailorAnim.classList.toggle('dancing', isParty);
        mw.setAttribute('opacity', isParty ? '0' : '1');
        mh.setAttribute('opacity', isParty ? '1' : '0');
        burst.setAttribute('opacity', isParty ? '1' : '0');

        if (isParty) return { badge: '🦈🕶️ חחח! כריש מסיבה עם משקפי שמש!', speech: 'יששש!! הכריש החמוד רק רצה לרקוד במסיבה! 🦈🎉', phrase: 'מסיבת ריקודים עם הכריש המגניב! 🦈🎶' };
        if (p >= 0.84) return { badge: '🦈 רגע... הכריש עולה עם כובע מסיבה?!', speech: 'היי! אל תפחד! הבאתי ברווז גומי למסיבה!! 🦈🦆', phrase: 'רגע... מה יש לכריש על הראש?! 🦈✨' };
        if (p >= 0.5) return { badge: '😱 הסנפיר ממש קרוב לסירה — מהר!!', speech: 'הצילווו!! הכריש כבר כמעט הגיע לסירה!! זריז!! 🦈😱', phrase: 'זריזזז! הכריש מתקרב מהר לסירה! 🦈💨' };
        if (p > 0) return { badge: '⚠️ סנפיר כריש מתקרב — תזדרזו!', speech: 'אמאל׳ה!! סנפיר של כריש שוחה לעברי!! מהר!! 🦈😰', phrase: 'מהר מהר! הכריש שוחה אל הסירה! 🦈' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 2. 🎂 Giant Birthday Cake Slipping on Banana Peel -> Rocket Party Table Catch! */
    {
      id: 'cake',
      icon: '🎂',
      tabLabel: '🎂 עוגת המסיבה',
      cardTitle: 'עוגת יום ההולדת!',
      cardDesc: 'השף מחליק על בננה — מהר לפני שהעוגה תיפול!',
      cardClass: 'card-cake',
      musicOption: '🎂 עוגת המסיבה — מנגינת עוגה קופצנית',
      celebrationEmoji: '🎂',
      celebrationSummary: 'יש! שולחן המסיבה תפס את העוגה הענקית בול במקום!',
      sfx: 'boing',
      initialBadge: '🎂 השף מחליק עם העוגה — מהר!',
      initialSpeech: 'הצילווו!! דרכתי על קליפת בננה! העוגה עפה!! 🎂😱',
      initialPhrase: 'מהר! תספיקו לפני שעוגת יום ההולדת תיפול! 🎂🏃‍♂️',
      svg: `
        <rect x="0" y="0" width="560" height="292" fill="#fff1f2"/>
        <path d="M0,24 Q140,56 280,24 T560,24" fill="none" stroke="#a855f7" stroke-width="2.5"/>
        <circle cx="90" cy="38" r="9" fill="#ff5e7e"/><circle cx="190" cy="36" r="9" fill="#fde047"/>
        <circle cx="310" cy="34" r="9" fill="#38bdf8"/><circle cx="440" cy="40" r="9" fill="#4ade80"/>
        <rect x="0" y="286" width="560" height="54" fill="#fde68a"/>
        <rect x="0" y="286" width="560" height="8" fill="#f59e0b"/>
        <!-- Banana Peel on floor -->
        <text x="155" y="295" font-size="28">🍌</text>
        <!-- Slipping Cartoon Chef -->
        <g id="stCakeChef" transform="translate(150, 290)">
          <g id="stCakeChefAnim" class="roof-guy-anim">
            <line x1="-8" y1="-20" x2="-22" y2="-2" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
            <line x1="8" y1="-20" x2="22" y2="-8" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
            <rect x="-15" y="-54" width="30" height="36" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>
            <line class="guy-arm-l" x1="-13" y1="-44" x2="-36" y2="-56" stroke="#fde2c8" stroke-width="6.5" stroke-linecap="round"/>
            <line class="guy-arm-r" x1="12" y1="-44" x2="40" y2="-64" stroke="#fde2c8" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="0" cy="-72" r="17" fill="#fde2c8" stroke="#b45309" stroke-width="2.2"/>
            <!-- Tall Chef Hat -->
            <path d="M-16,-84 C-22,-104 -8,-112 0,-104 C8,-112 22,-104 16,-84 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>
            <circle cx="-5" cy="-73" r="2.6" fill="#1e1b4b"/><circle cx="6" cy="-73" r="2.6" fill="#1e1b4b"/>
            <ellipse id="stCakeMouthW" cx="0" cy="-64" rx="4.2" ry="5" fill="#7c2d12"/>
            <path id="stCakeMouthH" opacity="0" d="M-7,-65 Q0,-56 7,-65 Z" fill="#ef4444"/>
          </g>
        </g>
        <!-- Surprise Rocket Party Table zooming in from right (centered at x=365, top at y=236) -->
        <g id="stCakeTableGroup" transform="translate(320, 0)">
          <rect x="296" y="236" width="138" height="16" rx="7" fill="#ec4899" stroke="#9d174d" stroke-width="2.8"/>
          <path d="M298,252 L432,252 L432,268 Q410,278 398,268 Q376,278 365,268 Q344,278 332,268 Q310,278 298,268 Z" fill="#fde047"/>
          <rect x="312" y="266" width="10" height="28" fill="#9d174d"/>
          <rect x="408" y="266" width="10" height="28" fill="#9d174d"/>
          <circle cx="317" cy="296" r="6" fill="#1e293b"/><circle cx="413" cy="296" r="6" fill="#1e293b"/>
          <!-- Attached Mini Rocket Booster on Right Side of Table -->
          <rect x="418" y="266" width="18" height="12" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <polygon points="436,267 450,272 436,277" fill="#fde047" stroke="#f97316" stroke-width="1.5"/>
        </g>
        <!-- Flying 3-Tier Birthday Cake (arcs from x=195,y=215 -> high -> lands right on table x=365,y=236!) -->
        <g id="stCakeObj" transform="translate(195, 215) rotate(0)">
          <rect x="-46" y="-26" width="92" height="26" rx="8" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/>
          <rect x="-34" y="-50" width="68" height="24" rx="7" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
          <rect x="-22" y="-70" width="44" height="20" rx="6" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>
          <line x1="-10" y1="-70" x2="-10" y2="-86" stroke="#ef4444" stroke-width="4"/>
          <line x1="0" y1="-70" x2="0" y2="-90" stroke="#8b5cf6" stroke-width="4"/>
          <line x1="10" y1="-70" x2="10" y2="-86" stroke="#22c55e" stroke-width="4"/>
          <circle cx="-10" cy="-90" r="4.5" fill="#fde047"/><circle cx="0" cy="-94" r="5" fill="#fb923c"/><circle cx="10" cy="-90" r="4.5" fill="#fde047"/>
        </g>
        <g id="stCakeBurst" opacity="0">
          <text x="365" y="102" text-anchor="middle" font-size="24" font-weight="900" fill="#db2777" stroke="#ffffff" stroke-width="4" paint-order="stroke">בול על השולחן! 🎂🎆</text>
          <text class="dance-note n1" x="260" y="140" font-size="24">🎆</text>
          <text class="dance-note n2" x="462" y="138" font-size="24">🎉</text>
        </g>
      `,
      update(p, running, finished) {
        const cake = document.getElementById('stCakeObj');
        const tbl = document.getElementById('stCakeTableGroup');
        const chefAnim = document.getElementById('stCakeChefAnim');
        const mw = document.getElementById('stCakeMouthW');
        const mh = document.getElementById('stCakeMouthH');
        const burst = document.getElementById('stCakeBurst');

        const isSaved = finished || p >= 1;
        let cx = 195, cy = 215, rot = 0;
        if (p > 0 && !isSaved) {
          cx = 195 + p * 170;
          cy = 215 - Math.sin(p * Math.PI) * 112 + p * 21;
          rot = Math.sin(p * Math.PI * 3) * 28;
        } else if (isSaved) {
          cx = 365; cy = 236; rot = 0;
        }
        cake.setAttribute('transform', `translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})`);

        let tx = 320;
        if (p >= 0.96) tx = 0;
        else if (p >= 0.80) {
          const t = (p - 0.80) / 0.16;
          tx = 320 * (1 - (1 - Math.pow(1 - t, 3)));
        }
        tbl.setAttribute('transform', `translate(${tx.toFixed(1)}, 0)`);
        chefAnim.classList.toggle('wobbling', running && p > 0 && !isSaved);
        chefAnim.classList.toggle('dancing', isSaved);
        mw.setAttribute('opacity', isSaved ? '0' : '1');
        mh.setAttribute('opacity', isSaved ? '1' : '0');
        burst.setAttribute('opacity', isSaved ? '1' : '0');

        if (isSaved) return { badge: '🎂 יש!! העוגה נחתה בול על השולחן! 🎉', speech: 'יששש!! העוגה ניצלה ונחתה בול על השולחן! מזל טוב! 🎂🎆', phrase: 'מזל טוב! העוגה נחתה מושלם על השולחן! 🎂🎉' };
        if (p >= 0.80) return { badge: '🚀 הפתעה! שולחן מסיבה טס לתפוס אותה!', speech: 'וואו!! שולחן המסיבה רץ מתחת לעוגה!! 🚀🎂', phrase: 'הנה מגיע שולחן המסיבה לתפוס את העוגה! 🚀' };
        if (p >= 0.5) return { badge: '😱 העוגה עפה באוויר — תזדרזו!!', speech: 'הצילווו!! העוגה נוחתת אוטוטו!! מהררר!! 🎂😱', phrase: 'זריזזז! העוגה עומדת ליפול!! 🎂💨' };
        if (p > 0) return { badge: '⚠️ השף החליק על בננה — מהר!', speech: 'אוי לא!! דרכתי על בננה והעוגה עפה באוויר!! 🍌🎂', phrase: 'מהר מהר! העוגה עפה באוויר! 🎂' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 3. 🐉 Sneezing Baby Dragon -> Sneezes Rainbow Flowers & Cupcakes! */
    {
      id: 'dragon',
      icon: '🐉',
      tabLabel: '🐉 הדרקון המתעטש',
      cardTitle: 'הדרקון המתעטש!',
      cardDesc: 'א... א... אאפצ׳י! מהר לפני שהדרקון יתעטש!',
      cardClass: 'card-dragon',
      musicOption: '🐉 הדרקון המתעטש — מנגינת דרקון שובב',
      celebrationEmoji: '🐉',
      celebrationSummary: 'אפצ׳י קסום! יצאו לדרקון פרחים, כוכבים ומאפינס!',
      sfx: 'sparkle',
      initialBadge: '🐉 הדרקון מתנפח — מהר לפני אפצ׳י!',
      initialSpeech: 'א... א... הדרקון עומד להתעטש!! תזדרזו!! 🐉😱',
      initialPhrase: 'מהר! הדרקון מתנפח ועומד להתעטש! 🐉💨',
      svg: `
        <defs>
          <linearGradient id="dragSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#c4b5fd"/><stop offset="100%" stop-color="#fef3c7"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="292" fill="url(#dragSkyG)"/>
        <!-- Castle Silhouette -->
        <rect x="440" y="140" width="90" height="150" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
        <polygon points="435,140 485,96 535,140" fill="#6366f1"/>
        <rect x="0" y="286" width="560" height="54" fill="#4ade80"/>
        <!-- Chubby Cute Baby Dragon (puffs up bigger and bigger!) -->
        <g id="stDragonWrap" transform="translate(170, 286) scale(0.95)">
          <g id="stDragonAnim" class="roof-guy-anim">
            <!-- Wings -->
            <path d="M-24,-70 Q-76,-116 -64,-52 Q-46,-46 -22,-50 Z" fill="#a855f7" stroke="#6b21a8" stroke-width="2.5"/>
            <!-- Tail -->
            <path d="M-38,-22 Q-86,-10 -80,-42" fill="none" stroke="#16a34a" stroke-width="12" stroke-linecap="round"/>
            <!-- Cute Baby Dragon Legs & Feet -->
            <rect x="-24" y="-18" width="14" height="18" rx="6" fill="#15803d" stroke="#14532d" stroke-width="2"/>
            <rect x="8" y="-18" width="14" height="18" rx="6" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
            <ellipse cx="-16" cy="0" rx="10" ry="5" fill="#15803d"/>
            <ellipse cx="17" cy="0" rx="10" ry="5" fill="#16a34a"/>
            <!-- Round Puffing Body -->
            <ellipse cx="0" cy="-48" rx="46" ry="44" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
            <ellipse cx="14" cy="-42" rx="28" ry="30" fill="#fef08a"/>
            <!-- Head -->
            <circle cx="34" cy="-92" r="28" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
            <ellipse cx="56" cy="-86" rx="18" ry="13" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
            <circle cx="62" cy="-90" r="3" fill="#14532d"/>
            <!-- Glowing Puffed Cheeks -->
            <circle id="stDragonCheek" cx="44" cy="-82" r="9" fill="#fb923c" opacity="0.35"/>
            <circle cx="32" cy="-98" r="4.5" fill="#1e1b4b"/><circle cx="30.5" cy="-99.5" r="1.6" fill="#fff"/>
            <!-- Cute Horns -->
            <polygon points="18,-116 12,-132 28,-120" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
            <polygon points="34,-118 36,-134 46,-118" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
          </g>
        </g>
        <!-- Little Nervous Knight with Shield on Right -->
        <g id="stKnightPos" transform="translate(415, 290)">
          <g id="stKnightAnim" class="roof-guy-anim">
            <line x1="-6" y1="-18" x2="-10" y2="0" stroke="#475569" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="6" y1="-18" x2="10" y2="0" stroke="#475569" stroke-width="6.5" stroke-linecap="round"/>
            <rect x="-14" y="-46" width="28" height="30" rx="8" fill="#94a3b8" stroke="#475569" stroke-width="2.4"/>
            <line x1="-12" y1="-38" x2="-26" y2="-34" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
            <line class="guy-arm-r" x1="13" y1="-38" x2="28" y2="-48" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
            <circle cx="0" cy="-62" r="16" fill="#e2e8f0" stroke="#475569" stroke-width="2.4"/>
            <rect x="-10" y="-66" width="20" height="8" rx="3" fill="#1e293b"/>
            <path d="M-24,-52 L-40,-44 L-40,-20 Q-32,-12 -24,-20 Z" fill="#3b82f6" stroke="#fde047" stroke-width="2.5"/>
          </g>
        </g>
        <!-- Magical Flower & Cupcake Sneeze Rainbow Burst! -->
        <g id="stDragonBurst" opacity="0">
          <path d="M245,196 Q335,120 430,196" fill="none" stroke="#ff5e7e" stroke-width="14" opacity="0.7" stroke-linecap="round"/>
          <path d="M245,204 Q335,134 430,204" fill="none" stroke="#fde047" stroke-width="12" opacity="0.75" stroke-linecap="round"/>
          <path d="M245,212 Q335,148 430,212" fill="none" stroke="#38bdf8" stroke-width="12" opacity="0.7" stroke-linecap="round"/>
          <text x="320" y="96" text-anchor="middle" font-size="25" font-weight="900" fill="#ec4899" stroke="#ffffff" stroke-width="4" paint-order="stroke">אאאפצ׳י של פרחים! 🌸🧁</text>
          <text class="dance-note n1" x="265" y="168" font-size="26">🌸</text>
          <text class="dance-note n2" x="335" y="148" font-size="26">🧁</text>
          <text class="dance-note n3" x="390" y="176" font-size="26">⭐</text>
          <text class="dance-note n1" x="310" y="220" font-size="24">🌼</text>
        </g>
      `,
      update(p, running, finished) {
        const wrap = document.getElementById('stDragonWrap');
        const anim = document.getElementById('stDragonAnim');
        const cheek = document.getElementById('stDragonCheek');
        const knightAnim = document.getElementById('stKnightAnim');
        const burst = document.getElementById('stDragonBurst');

        const isSneezed = finished || p >= 1;
        const scale = isSneezed ? 0.96 : 0.90 + p * 0.42; // puffs huge up to 1.32!
        wrap.setAttribute('transform', `translate(170, 286) scale(${scale.toFixed(3)})`);
        cheek.setAttribute('opacity', isSneezed ? '0.6' : (0.25 + p * 0.75).toFixed(2));
        anim.classList.toggle('bubble-tremble', running && p >= 0.65 && !isSneezed);
        anim.classList.toggle('dancing', isSneezed);
        knightAnim.classList.toggle('wobbling', running && p > 0.3 && !isSneezed);
        knightAnim.classList.toggle('dancing', isSneezed);
        burst.setAttribute('opacity', isSneezed ? '1' : '0');

        if (isSneezed) return { badge: '🌸🧁 אאפצ׳י קסום של פרחים ומאפינס!', speech: 'חחח!! יצאו לו פרחים, כוכבים ומאפינס במקום אש!! 🐉🌸🧁', phrase: 'איזה דרקון חמוד! אפצ׳י של פרחים! 🐉🌈' };
        if (p >= 0.75) return { badge: '🫣 א... א... אאפצ׳י!! זה קורה עכשיו!!', speech: 'א... א... אאפצ׳י!! הוא ענק ורועד!! מהררר!! 🐉😱', phrase: 'זהירות!! הוא מתעטש כל שנייה!! 🐉💨' };
        if (p >= 0.4) return { badge: '🐉 הדרקון מתנפח יותר ויותר — זריז!', speech: 'הלחיים שלו אדומות והוא מתנפח!! מהר!! 🐉😰', phrase: 'זריזזז! הדרקון אוגר אוויר לאפצ׳י! 🐉' };
        if (p > 0) return { badge: '🐉 א... הדרקון מתחיל להתנפח!', speech: 'א... א... הדרקון עומד להתעטש!! תזדרזו!! 🐉😅', phrase: 'מהר מהר! הדרקון מתחיל להתנפח! 🐉' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 4. ⛄ Melting Snowman & Hot Sun -> Fluffy Snow Cloud Rescue! */
    {
      id: 'snowman',
      icon: '⛄',
      tabLabel: '⛄ איש השלג והשמש',
      cardTitle: 'איש השלג והשמש!',
      cardDesc: 'השמש מתחממת — מהר לפני שאיש השלג יימס!',
      cardClass: 'card-snowman',
      musicOption: '⛄ איש השלג — מנגינת שלג וחורף',
      celebrationEmoji: '⛄',
      celebrationSummary: 'יש! ענן השלג כיסה את השמש ואיש השלג רוקד בשלג!',
      sfx: 'sparkle',
      initialBadge: '⛄ השמש מתחממת — מהר לפני שיימס!',
      initialSpeech: 'חם לי!! השמש מתקרבת ואני מתחיל להימס!! מהר!! ⛄☀️',
      initialPhrase: 'מהר! תספיקו לפני שאיש השלג יימס בשמש! ⛄☀️',
      svg: `
        <rect x="0" y="0" width="560" height="292" fill="#bae6fd"/>
        <path d="M0,264 Q140,240 280,260 T560,255 L560,340 L0,340 Z" fill="#ffffff"/>
        <ellipse id="stSnowPuddle" cx="280" cy="296" rx="45" ry="10" fill="#38bdf8" opacity="0.25"/>
        <!-- Big Hot Sun moving closer & growing brighter -->
        <g id="stSnowSun" transform="translate(95, 76) scale(0.85)">
          <circle cx="0" cy="0" r="44" fill="#fde047" opacity="0.35"/>
          <circle cx="0" cy="0" r="32" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>
        </g>
        <!-- Cute Snowman shrinking as it gets warmer, then bouncing back tall with sunglasses! -->
        <g id="stSnowmanWrap" transform="translate(280, 294) scale(1, 1)">
          <g id="stSnowmanAnim" class="roof-guy-anim">
            <circle cx="0" cy="-28" r="32" fill="#ffffff" stroke="#93c5fd" stroke-width="2.6"/>
            <circle cx="0" cy="-76" r="24" fill="#ffffff" stroke="#93c5fd" stroke-width="2.6"/>
            <!-- Scarf -->
            <rect x="-20" y="-98" width="40" height="9" rx="4" fill="#ef4444"/>
            <rect x="8" y="-92" width="9" height="20" rx="4" fill="#ef4444"/>
            <!-- Stick Arms -->
            <line class="guy-arm-l" x1="-22" y1="-76" x2="-48" y2="-90" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
            <line class="guy-arm-r" x1="22" y1="-76" x2="48" y2="-90" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
            <!-- Head -->
            <circle cx="0" cy="-116" r="19" fill="#ffffff" stroke="#93c5fd" stroke-width="2.6"/>
            <!-- Top Hat -->
            <rect x="-22" y="-134" width="44" height="6" rx="3" fill="#1e293b"/>
            <rect x="-14" y="-156" width="28" height="22" rx="4" fill="#1e293b"/>
            <rect x="-14" y="-140" width="28" height="5" fill="#ef4444"/>
            <!-- Carrot Nose & Eyes -->
            <polygon points="0,-116 18,-112 0,-109" fill="#f97316"/>
            <circle cx="-6" cy="-120" r="2.6" fill="#1e1b4b"/><circle cx="6" cy="-120" r="2.6" fill="#1e1b4b"/>
            <!-- Cool Sunglasses when rescued! -->
            <g id="stSnowShades" opacity="0">
              <rect x="-14" y="-125" width="12" height="8" rx="3" fill="#111827"/>
              <rect x="2" y="-125" width="12" height="8" rx="3" fill="#111827"/>
              <line x1="-2" y1="-121" x2="2" y2="-121" stroke="#111827" stroke-width="2"/>
            </g>
          </g>
        </g>
        <!-- Rescue Fluffy Snow Cloud zooming over the sun! -->
        <g id="stSnowCloud" transform="translate(360, 0)">
          <g fill="#ffffff" stroke="#7dd3fc" stroke-width="2.5">
            <ellipse cx="265" cy="76" rx="46" ry="24"/>
            <ellipse cx="235" cy="82" rx="30" ry="18"/>
            <ellipse cx="298" cy="82" rx="30" ry="18"/>
          </g>
          <text x="265" y="128" text-anchor="middle" font-size="24">❄️ ❄️ ❄️</text>
        </g>
        <g id="stSnowBurst" opacity="0">
          <text x="280" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="#0284c7" stroke="#ffffff" stroke-width="4" paint-order="stroke">ענן השלג הציל אותו! ⛄❄️</text>
        </g>
      `,
      update(p, running, finished) {
        const sun = document.getElementById('stSnowSun');
        const wrap = document.getElementById('stSnowmanWrap');
        const anim = document.getElementById('stSnowmanAnim');
        const puddle = document.getElementById('stSnowPuddle');
        const cloud = document.getElementById('stSnowCloud');
        const shades = document.getElementById('stSnowShades');
        const burst = document.getElementById('stSnowBurst');

        const isSaved = finished || p >= 1;
        // Sun moves toward center-top & heats up
        const sunX = 95 + Math.min(1, p / 0.85) * 145;
        const sunScale = 0.85 + Math.min(1, p / 0.85) * 0.45;
        sun.setAttribute('transform', `translate(${sunX.toFixed(1)}, 76) scale(${sunScale.toFixed(2)})`);

        // Snowman melts shorter & wider until rescue cloud cools him back up!
        let sx = 1, sy = 1;
        if (isSaved) {
          sx = 1.04; sy = 1.04;
        } else if (p < 0.88) {
          const mt = p / 0.88;
          sy = 1 - mt * 0.56; // shrinks down to 0.44 height!
          sx = 1 + mt * 0.25;
        } else {
          const rt = (p - 0.88) / 0.12;
          sy = 0.44 + rt * 0.6;
          sx = 1.25 - rt * 0.21;
        }
        wrap.setAttribute('transform', `translate(280, 294) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`);
        puddle.setAttribute('rx', (45 + (isSaved ? 0 : p * 65)).toFixed(1));
        puddle.setAttribute('opacity', isSaved ? '0.1' : (0.2 + p * 0.65).toFixed(2));

        // Fluffy snow cloud zooms in over sun (82% -> 95%)
        let cx = 360;
        if (p >= 0.95) cx = 0;
        else if (p >= 0.82) {
          const t = (p - 0.82) / 0.13;
          cx = 360 * (1 - (1 - Math.pow(1 - t, 3)));
        }
        cloud.setAttribute('transform', `translate(${cx.toFixed(1)}, 0)`);
        anim.classList.toggle('wobbling', running && p > 0.3 && !isSaved);
        anim.classList.toggle('dancing', isSaved);
        shades.setAttribute('opacity', isSaved ? '1' : '0');
        burst.setAttribute('opacity', isSaved ? '1' : '0');

        if (isSaved) return { badge: '⛄❄️ יש! ענן השלג הציל את איש השלג!', speech: 'יששש!! יורד שלג קריר ואני שוב גבוה ורוקד! ⛄❄️🕶️', phrase: 'איזה כיף! איש השלג רוקד בשלג! ⛄✨' };
        if (p >= 0.82) return { badge: '☁️❄️ הפתעה! ענן שלג ענק מכסה את השמש!', speech: '☁️ אל תדאג איש שלג! הבאתי לך שלג קריר!! ❄️', phrase: 'הנה ענן השלג מגיע להציל אותו!! ☁️❄️' };
        if (p >= 0.5) return { badge: '💦 הוא כבר ממש קטן ונמס — מהר!!', speech: 'הצילווו!! השמש רותחת ואני כמעט שלולית!! זריז!! ⛄💦', phrase: 'זריזזז! איש השלג כמעט נמס!! ⛄☀️' };
        if (p > 0) return { badge: '☀️ השמש מתקרבת — תזדרזו!', speech: 'אוי חם לי!! אני מתחיל להימס!! מהר מהר!! ⛄☀️', phrase: 'מהר מהר! השמש מחממת את איש השלג! ☀️' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 5. 🦖 Chasing T-Rex -> Just Wanted to Give a Giant Birthday Present! */
    {
      id: 'trex',
      icon: '🦖',
      tabLabel: '🦖 הטי-רקס הרודף',
      cardTitle: 'הטי-רקס הרודף!',
      cardDesc: 'רוצו מהר לפני שהדינוזאור הענק יתפוס את האיש!',
      cardClass: 'card-trex',
      musicOption: '🦖 הטי-רקס — מנגינת דינוזאור מצחיקה',
      celebrationEmoji: '🦖',
      celebrationSummary: 'חחח! הטי-רקס רק רדף אחריו כדי להביא לו מתנה ענקית!',
      sfx: 'boing',
      initialBadge: '🦖 טי-רקס ענק מאחוריו — רוצו מהר!',
      initialSpeech: 'הצילווו!! טי-רקס ענק רץ אחריי!! מהר מהר!! 🦖🏃‍♂️💨',
      initialPhrase: 'רוצו מהר לפני שהטי-רקס הענק ישיג אותו! 🦖🏃‍♂️',
      svg: `
        <rect x="0" y="0" width="560" height="290" fill="#bae6fd"/>
        <polygon points="0,250 100,130 220,250" fill="#86efac"/>
        <polygon points="330,250 450,120 560,250" fill="#4ade80"/>
        <rect x="0" y="280" width="560" height="60" fill="#84cc16"/>
        <rect x="0" y="280" width="560" height="10" fill="#65a30d"/>
        <!-- Giant Goofy Green T-Rex (stomps from x=95 -> x=295!) -->
        <g id="stTrexPos" transform="translate(95, 286)">
          <g id="stTrexAnim" class="roof-guy-anim">
            <!-- Tail -->
            <path d="M-30,-42 Q-88,-32 -98,-64 Q-72,-54 -28,-62 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.6"/>
            <!-- Legs -->
            <rect x="-24" y="-34" width="18" height="34" rx="7" fill="#15803d" stroke="#14532d" stroke-width="2.4"/>
            <rect x="4" y="-34" width="18" height="34" rx="7" fill="#16a34a" stroke="#14532d" stroke-width="2.4"/>
            <!-- Body -->
            <ellipse cx="0" cy="-68" rx="42" ry="44" fill="#22c55e" stroke="#14532d" stroke-width="2.8"/>
            <ellipse cx="14" cy="-62" rx="22" ry="28" fill="#fef08a"/>
            <!-- Tiny Cute T-Rex Arms -->
            <path d="M28,-74 L48,-66 L44,-58" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
            <!-- Big Goofy Head -->
            <rect x="4" y="-142" width="66" height="46" rx="18" fill="#22c55e" stroke="#14532d" stroke-width="2.8"/>
            <circle cx="48" cy="-126" r="5" fill="#1e1b4b"/><circle cx="46.5" cy="-127.5" r="1.8" fill="#fff"/>
            <path d="M26,-106 Q48,-96 68,-108" fill="none" stroke="#14532d" stroke-width="3" stroke-linecap="round"/>
            <!-- Surprise Giant Gift Box pulled out at the end! -->
            <g id="stTrexGift" opacity="0" transform="translate(58, -76)">
              <rect x="-18" y="-18" width="36" height="34" rx="5" fill="#ec4899" stroke="#9d174d" stroke-width="2.4"/>
              <rect x="-4" y="-18" width="8" height="34" fill="#fde047"/>
              <rect x="-18" y="-5" width="36" height="8" fill="#fde047"/>
              <circle cx="-6" cy="-22" r="6" fill="#fde047"/><circle cx="6" cy="-22" r="6" fill="#fde047"/>
            </g>
          </g>
        </g>
        <!-- Running Kid at x=435 -->
        <g id="stTrexKidPos" transform="translate(435, 286)">
          <g id="stTrexKidAnim" class="roof-guy-anim">
            <line x1="-8" y1="-18" x2="-16" y2="0" stroke="#7c3aed" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="8" y1="-18" x2="16" y2="0" stroke="#7c3aed" stroke-width="6.5" stroke-linecap="round"/>
            <rect x="-13" y="-44" width="26" height="28" rx="9" fill="#facc15" stroke="#ca8a04" stroke-width="2.4"/>
            <line class="guy-arm-l" x1="-13" y1="-36" x2="-28" y2="-48" stroke="#fde2c8" stroke-width="6" stroke-linecap="round"/>
            <line class="guy-arm-r" x1="13" y1="-36" x2="28" y2="-48" stroke="#fde2c8" stroke-width="6" stroke-linecap="round"/>
            <circle cx="0" cy="-60" r="16" fill="#fde2c8" stroke="#b45309" stroke-width="2.2"/>
            <path d="M-16,-66 Q0,-84 16,-66 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
            <circle cx="-5" cy="-61" r="2.6" fill="#1e1b4b"/><circle cx="5" cy="-61" r="2.6" fill="#1e1b4b"/>
            <ellipse id="stTrexMouthW" cx="0" cy="-52" rx="3.8" ry="4.5" fill="#7c2d12"/>
            <path id="stTrexMouthH" opacity="0" d="M-6,-53 Q0,-45 6,-53 Z" fill="#ef4444"/>
          </g>
        </g>
        <g id="stTrexBurst" opacity="0">
          <text x="280" y="96" text-anchor="middle" font-size="24" font-weight="900" fill="#db2777" stroke="#ffffff" stroke-width="4" paint-order="stroke">הוא רק הביא מתנה! 🦖🎁</text>
          <text class="dance-note n1" x="170" y="138" font-size="24">🎁</text>
          <text class="dance-note n2" x="430" y="136" font-size="24">🎉</text>
        </g>
      `,
      update(p, running, finished) {
        const pos = document.getElementById('stTrexPos');
        const anim = document.getElementById('stTrexAnim');
        const gift = document.getElementById('stTrexGift');
        const kidAnim = document.getElementById('stTrexKidAnim');
        const mw = document.getElementById('stTrexMouthW');
        const mh = document.getElementById('stTrexMouthH');
        const burst = document.getElementById('stTrexBurst');

        const isGift = finished || p >= 1;
        const dx = 95 + Math.min(1, p / 0.90) * 205;
        pos.setAttribute('transform', `translate(${dx.toFixed(1)}, 286)`);
        anim.classList.toggle('wobbling', running && p > 0 && !isGift);
        anim.classList.toggle('dancing', isGift);
        kidAnim.classList.toggle('wobbling', running && p > 0 && !isGift);
        kidAnim.classList.toggle('dancing', isGift);
        if (mw) mw.setAttribute('opacity', isGift ? '0' : '1');
        if (mh) mh.setAttribute('opacity', isGift ? '1' : '0');
        gift.setAttribute('opacity', p >= 0.88 ? '1' : '0');
        burst.setAttribute('opacity', isGift ? '1' : '0');

        if (isGift) return { badge: '🦖🎁 חחח! הטי-רקס רק הביא לו מתנה!', speech: 'חחח!! הטי-רקס החמוד רק רצה לתת לי מתנה!! 🦖🎁🎉', phrase: 'איזו הפתעה! הטי-רקס הביא מתנה! 🦖🎁' };
        if (p >= 0.84) return { badge: '🎁 רגע... מה הטי-רקס מחזיק בידיים?!', speech: '🦖 חכה!! אל תברח!! יש לי מתנה בשבילך!! 🎁', phrase: 'רגע... הטי-רקס מוציא משהו ורוד! 🎁✨' };
        if (p >= 0.5) return { badge: '😱 הטי-רקס כמעט תופס אותו — מהר!!', speech: 'הצילווו!! הצעדים שלו מרעידים את האדמה!! מהררר!! 🦖😱', phrase: 'זריזזז! הטי-רקס כבר ממש מאחוריו! 🦖💨' };
        if (p > 0) return { badge: '🦖 הטי-רקס רודף אחריו — תזדרזו!', speech: 'בום! בום! הטי-רקס רץ אחריי!! מהר מהר!! 🦖🏃‍♂️', phrase: 'מהר מהר! הדינוזאור מתקרב! 🦖' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 6. 🛸 UFO Tractor Beam Lifting Our Cute Sheep -> Alien Disco Party! */
    {
      id: 'ufo',
      icon: '🛸',
      tabLabel: '🛸 החללית והכבשה',
      cardTitle: 'החללית והכבשה!',
      cardDesc: 'מהר!! צלחת מעופפת מרימה את הכבשה למעלה!',
      cardClass: 'card-ufo',
      musicOption: '🛸 החללית והכבשה — מנגינת דיסקו חלל',
      celebrationEmoji: '🛸',
      celebrationSummary: 'יש! החייזר רק רצה לעשות מסיבת דיסקו עם הכבשה!',
      sfx: 'sparkle',
      initialBadge: '🛸 צלחת מעופפת מעל הכבשה — מהר!',
      initialSpeech: 'מֶההה!! הצילו! החללית מרימה אותי למעלה!! מהר!! 🛸🐑😱',
      initialPhrase: 'מהר! תספיקו לפני שהחללית תרים את הכבשה! 🛸🐑',
      svg: `
        <rect x="0" y="0" width="560" height="292" fill="#1e1b4b"/>
        <text x="64" y="54" font-size="22">⭐</text><text x="480" y="64" font-size="22">✨</text><text x="420" y="130" font-size="18">⭐</text>
        <path d="M0,268 Q280,248 560,268 L560,340 L0,340 Z" fill="#16a34a"/>
        <!-- Glowing Tractor Beam -->
        <polygon id="stUfoBeam" points="236,104 324,104 378,286 182,286" fill="#38bdf8" opacity="0.28"/>
        <!-- Neon UFO Spaceship at Top -->
        <g id="stUfoShip" transform="translate(280, 86)">
          <path d="M-38,0 Q0,-46 38,0 Z" fill="#a5f3fc" stroke="#38bdf8" stroke-width="3"/>
          <!-- Cute Friendly Green Alien Inside Dome -->
          <circle cx="0" cy="-14" r="12" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
          <circle cx="-4" cy="-16" r="2.6" fill="#111827"/><circle cx="4" cy="-16" r="2.6" fill="#111827"/>
          <path d="M-4,-9 Q0,-5 4,-9" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="0" cy="4" rx="68" ry="18" fill="#94a3b8" stroke="#e2e8f0" stroke-width="3"/>
          <circle cx="-42" cy="4" r="5" fill="#fde047"/><circle cx="-14" cy="10" r="5" fill="#ec4899"/>
          <circle cx="14" cy="10" r="5" fill="#4ade80"/><circle cx="42" cy="4" r="5" fill="#fde047"/>
        </g>
        <!-- Surprise Disco Ball dropping down at the end! -->
        <g id="stUfoDisco" opacity="0" transform="translate(280, 126)">
          <line x1="0" y1="-22" x2="0" y2="0" stroke="#e2e8f0" stroke-width="2.5"/>
          <circle cx="0" cy="14" r="16" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="0" y="21" text-anchor="middle" font-size="22">🪩</text>
        </g>
        <!-- Our Cute Sheep floating up in the beam, then dancing disco on the grass! -->
        <g id="stUfoSheepPos" transform="translate(280, 274)">
          <g id="stUfoSheepAnim" class="roof-guy-anim">
            <!-- Sheep Legs -->
            <line x1="-10" y1="-10" x2="-12" y2="4" stroke="#475569" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="10" y1="-10" x2="12" y2="4" stroke="#475569" stroke-width="5.5" stroke-linecap="round"/>
            <g fill="#ffffff" stroke="#cbd5e1" stroke-width="2">
              <circle cx="0" cy="-34" r="22"/><circle cx="-18" cy="-28" r="14"/><circle cx="18" cy="-28" r="14"/>
              <circle cx="-12" cy="-14" r="13"/><circle cx="12" cy="-14" r="13"/>
            </g>
            <!-- Cute Ears -->
            <ellipse cx="-21" cy="-28" rx="8" ry="4.5" transform="rotate(-20 -21 -28)" fill="#f5dbc4" stroke="#d8c1ad" stroke-width="1.8"/>
            <ellipse cx="21" cy="-28" rx="8" ry="4.5" transform="rotate(20 21 -28)" fill="#f5dbc4" stroke="#d8c1ad" stroke-width="1.8"/>
            <ellipse cx="0" cy="-24" rx="18" ry="16" fill="#fff2e6" stroke="#d8c1ad" stroke-width="2"/>
            <circle cx="-6" cy="-26" r="3" fill="#2d264b"/><circle cx="6" cy="-26" r="3" fill="#2d264b"/>
            <path d="M-4,-17 Q0,-13 4,-17" fill="none" stroke="#7d5357" stroke-width="2.2" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Friendly Alien Dancing Next to Sheep at 100%! -->
        <g id="stUfoAlienDance" opacity="0" transform="translate(362, 276)">
          <g class="roof-guy-anim dancing">
            <!-- Alien Legs -->
            <line x1="-6" y1="-14" x2="-9" y2="2" stroke="#4ade80" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="6" y1="-14" x2="9" y2="2" stroke="#4ade80" stroke-width="5.5" stroke-linecap="round"/>
            <!-- Alien Arms -->
            <line class="guy-arm-l" x1="-11" y1="-30" x2="-24" y2="-42" stroke="#4ade80" stroke-width="5.5" stroke-linecap="round"/>
            <line class="guy-arm-r" x1="11" y1="-30" x2="24" y2="-42" stroke="#4ade80" stroke-width="5.5" stroke-linecap="round"/>
            <rect x="-11" y="-36" width="22" height="24" rx="8" fill="#a855f7" stroke="#e9d5ff" stroke-width="2"/>
            <!-- Cute Antennas -->
            <line x1="-6" y1="-62" x2="-11" y2="-73" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="-11" cy="-74" r="3.2" fill="#fde047"/>
            <line x1="6" y1="-62" x2="11" y2="-73" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="11" cy="-74" r="3.2" fill="#fde047"/>
            <circle cx="0" cy="-50" r="14" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
            <circle cx="-4" cy="-52" r="2.8" fill="#111827"/><circle cx="4" cy="-52" r="2.8" fill="#111827"/>
            <path d="M-5,-44 Q0,-39 5,-44" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>
        <g id="stUfoBurst" opacity="0">
          <text x="280" y="182" text-anchor="middle" font-size="24" font-weight="900" fill="#fde047" stroke="#312e81" stroke-width="4" paint-order="stroke">מסיבת דיסקו עם הכבשה! 🛸🪩</text>
          <text class="dance-note n1" x="175" y="216" font-size="24">🎵</text>
          <text class="dance-note n2" x="395" y="216" font-size="24">🎶</text>
        </g>
      `,
      update(p, running, finished) {
        const sheepPos = document.getElementById('stUfoSheepPos');
        const sheepAnim = document.getElementById('stUfoSheepAnim');
        const beam = document.getElementById('stUfoBeam');
        const disco = document.getElementById('stUfoDisco');
        const alien = document.getElementById('stUfoAlienDance');
        const burst = document.getElementById('stUfoBurst');

        const isDisco = finished || p >= 1;
        let sy = 274;
        if (isDisco) {
          sy = 274; // gently lowered back onto grass to dance!
        } else if (p < 0.88) {
          const t = p / 0.88;
          sy = 274 - t * 136; // floats way up toward UFO!
        } else {
          const t = (p - 0.88) / 0.12;
          sy = 138 + t * 136; // gently floats right back down for disco!
        }
        sheepPos.setAttribute('transform', `translate(280, ${sy.toFixed(1)})`);
        sheepAnim.classList.toggle('falling', running && p > 0 && p < 0.88);
        sheepAnim.classList.toggle('dancing', isDisco);
        beam.setAttribute('opacity', isDisco ? '0.45' : (p > 0 ? '0.34' : '0.16'));
        beam.setAttribute('fill', isDisco ? '#f472b6' : '#38bdf8');
        disco.setAttribute('opacity', p >= 0.86 ? '1' : '0');
        alien.setAttribute('opacity', isDisco ? '1' : '0');
        burst.setAttribute('opacity', isDisco ? '1' : '0');

        if (isDisco) return { badge: '🛸🪩 יש! מסיבת דיסקו עם החייזר והכבשה!', speech: 'מֶההה!! החייזר החמוד רק רצה לרקוד דיסקו איתי! 🛸🐑🪩', phrase: 'מסיבת דיסקו חללית עם הכבשה! 🛸🎶' };
        if (p >= 0.84) return { badge: '🪩 רגע... כדור דיסקו יורד מהחללית?!', speech: '👽 היי כבשה! אנחנו לא חוטפים — באנו לרקוד דיסקו!! 🪩', phrase: 'החללית מורידה כדור דיסקו!! 🛸🪩✨' };
        if (p >= 0.5) return { badge: '😱 הכבשה ממש גבוה באוויר — מהר!!', speech: 'מֶההה!! אני כבר כמעט בתוך החללית!! תזדרזו!! 🛸🐑😱', phrase: 'זריזזז! הכבשה עולה גבוה באלומת האור! 🛸' };
        if (p > 0) return { badge: '🛸 אלומת האור מרימה את הכבשה — מהר!', speech: 'מֶההה!! הרגליים שלי באוויר!! מהר מהר!! 🛸🐑😰', phrase: 'מהר מהר! החללית מרימה את הכבשה! 🛸' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 7. 🚂 Speeding Train & Open Drawbridge -> Rainbow Magic Bridge Snap! */
    {
      id: 'train',
      icon: '🚂',
      tabLabel: '🚂 הרכבת והגשר',
      cardTitle: 'הרכבת והגשר הפתוח!',
      cardDesc: 'טווו טווו!! הרכבת דוהרת אל הגשר הפתוח — מהר!',
      cardClass: 'card-train',
      musicOption: '🚂 הרכבת והגשר — מנגינת רכבת דוהרת',
      celebrationEmoji: '🚂',
      celebrationSummary: 'יש! גשר קשת קסום נפתח בול בזמן והרכבת עברה!',
      sfx: 'boing',
      initialBadge: '🚂 הרכבת דוהרת לגשר הפתוח — זריז!',
      initialSpeech: 'טווו טווו!! הגשר פתוח והרכבת דוהרת קדימה!! מהר!! 🚂😱',
      initialPhrase: 'מהר! תספיקו לפני שהרכבת תגיע לגשר הפתוח! 🚂💨',
      svg: `
        <rect x="0" y="0" width="560" height="292" fill="#bae6fd"/>
        <circle cx="80" cy="50" r="26" fill="#fde047"/>
        <rect x="0" y="274" width="560" height="66" fill="#0ea5e9"/>
        <!-- Left & Right Bridges -->
        <rect x="0" y="218" width="290" height="18" fill="#64748b" stroke="#334155" stroke-width="2.5"/>
        <rect x="415" y="218" width="145" height="18" fill="#64748b" stroke="#334155" stroke-width="2.5"/>
        <rect x="255" y="236" width="26" height="104" fill="#475569"/>
        <rect x="425" y="236" width="26" height="104" fill="#475569"/>
        <!-- Open Drawbridge Leaf (lowers closed as a Rainbow Bridge at 82%->96%!) -->
        <g id="stTrainBridge" transform="translate(290, 224) rotate(-66)">
          <rect x="0" y="-10" width="128" height="16" rx="5" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>
          <line x1="6" y1="-2" x2="122" y2="-2" stroke="#fde047" stroke-width="4" stroke-dasharray="10 6"/>
        </g>
        <!-- Speeding Cute Steam Train -->
        <g id="stTrainPos" transform="translate(46, 218)">
          <g id="stTrainAnim" class="roof-guy-anim">
            <!-- Smoke puffs -->
            <circle cx="52" cy="-78" r="10" fill="#ffffff" opacity="0.85"/>
            <circle cx="38" cy="-94" r="13" fill="#ffffff" opacity="0.7"/>
            <!-- Cabin & Boiler -->
            <rect x="-26" y="-58" width="38" height="44" rx="6" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
            <rect x="-20" y="-50" width="22" height="18" rx="4" fill="#e0f2fe"/>
            <rect x="12" y="-42" width="48" height="28" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>
            <rect x="44" y="-64" width="12" height="22" rx="3" fill="#1e293b"/>
            <polygon points="60,-14 74,-14 60,-30" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
            <circle cx="-12" cy="-10" r="10" fill="#1e293b" stroke="#fde047" stroke-width="2.5"/>
            <circle cx="20" cy="-10" r="10" fill="#1e293b" stroke="#fde047" stroke-width="2.5"/>
            <circle cx="48" cy="-10" r="10" fill="#1e293b" stroke="#fde047" stroke-width="2.5"/>
          </g>
        </g>
        <g id="stTrainBurst" opacity="0">
          <text x="280" y="96" text-anchor="middle" font-size="24" font-weight="900" fill="#0284c7" stroke="#ffffff" stroke-width="4" paint-order="stroke">הגשר נסגר בזמן! 🚂🌈</text>
          <text class="dance-note n1" x="180" y="138" font-size="24">⭐</text>
          <text class="dance-note n2" x="400" y="138" font-size="24">🎉</text>
        </g>
      `,
      update(p, running, finished) {
        const pos = document.getElementById('stTrainPos');
        const anim = document.getElementById('stTrainAnim');
        const br = document.getElementById('stTrainBridge');
        const burst = document.getElementById('stTrainBurst');
        const done = finished || p >= 1;

        const tx = done ? 465 : 46 + p * 395;
        pos.setAttribute('transform', `translate(${tx.toFixed(1)}, 218)`);
        anim.classList.toggle('wobbling', running && p > 0 && !done);
        anim.classList.toggle('dancing', done);

        let angle = -66;
        if (p >= 0.88) angle = 0;
        else if (p >= 0.72) {
          const t = (p - 0.72) / 0.16;
          angle = -66 * (1 - (1 - Math.pow(1 - t, 3)));
        }
        br.setAttribute('transform', `translate(290, 224) rotate(${angle.toFixed(1)})`);
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🚂🌈 יש! הגשר נסגר והרכבת עברה בשלום!', speech: 'טווו טווו!! הגשר נסגר בול בזמן! איזה כיף! 🚂🎉', phrase: 'הרכבת חצתה את הגשר בשלום! 🚂✨' };
        if (p >= 0.72) return { badge: '🌈 הפתעה! הגשר יורד ונסגר מהר!!', speech: 'היי! הגשר מתחיל להיסגר בול לפני הרכבת!! 🚂🌈', phrase: 'הגשר נסגר ברגע האחרון!! 🚂✨' };
        if (p >= 0.45) return { badge: '😱 הרכבת מתקרבת לתהום — מהררר!!', speech: 'טווו טווו!! הגשר עדיין פתוח!! תזדרזו!! 🚂😱', phrase: 'זריזזז! הרכבת דוהרת אל הגשר הפתוח! 🚂💨' };
        if (p > 0) return { badge: '🚂 הרכבת יצאה לדרך — תזדרזו!', speech: 'טווו טווו!! הרכבת מתקרבת לגשר הפתוח!! מהר!! 🚂', phrase: 'מהר מהר! הרכבת דוהרת קדימה! 🚂' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 8. 🐝 Bear & Buzzing Bees -> Giant Flower Bouquet Peace Party! */
    {
      id: 'bee',
      icon: '🐝',
      tabLabel: '🐝 הדוב והדבורים',
      cardTitle: 'הדוב והדבורים!',
      cardDesc: 'בזזז!! נחיל דבורים רודף אחרי הדוב עם הדבש — מהר!',
      cardClass: 'card-bee',
      musicOption: '🐝 הדוב והדבורים — מנגינת דבורים מצחיקה',
      celebrationEmoji: '🍯',
      celebrationSummary: 'איזה חמוד! הדוב הביא פרחים והדבורים רוקדות איתו!',
      sfx: 'sparkle',
      initialBadge: '🐝 הדבורים רודפות אחרי הדוב — מהר!',
      initialSpeech: 'הצילווו!! הדבורים רודפות אחריי בגלל הדבש!! מהר!! 🐻🐝',
      initialPhrase: 'רוצו מהר לפני שהדבורים יתפסו את הדוב! 🐻🐝💨',
      svg: `
        <rect x="0" y="0" width="560" height="292" fill="#fef9c3"/>
        <circle cx="490" cy="52" r="28" fill="#facc15"/>
        <rect x="0" y="284" width="560" height="56" fill="#4ade80"/>
        <!-- Buzzing Swarm of 3 Cute Bees (moves x=75 -> x=305) -->
        <g id="stBeeSwarm" transform="translate(75, 198)">
          <text x="-22" y="-26" font-size="30">🐝</text>
          <text x="12" y="4" font-size="32">🐝</text>
          <text x="-16" y="34" font-size="28">🐝</text>
        </g>
        <!-- Chubby Running Bear holding Honey Jar (x=415) -->
        <g id="stBeeBearPos" transform="translate(415, 290)">
          <g id="stBeeBearAnim" class="roof-guy-anim">
            <!-- Bear Legs -->
            <line x1="-11" y1="-12" x2="-15" y2="2" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
            <line x1="11" y1="-12" x2="15" y2="2" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
            <!-- Bear Arms -->
            <line class="guy-arm-l" x1="-18" y1="-42" x2="-34" y2="-32" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
            <line class="guy-arm-r" x1="18" y1="-42" x2="32" y2="-32" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
            <circle cx="-16" cy="-76" r="8" fill="#92400e"/><circle cx="16" cy="-76" r="8" fill="#92400e"/>
            <ellipse cx="0" cy="-34" rx="24" ry="28" fill="#b45309" stroke="#78350f" stroke-width="2.6"/>
            <ellipse cx="0" cy="-32" rx="14" ry="18" fill="#fde68a"/>
            <circle cx="0" cy="-64" r="20" fill="#b45309" stroke="#78350f" stroke-width="2.6"/>
            <ellipse cx="0" cy="-58" rx="10" ry="7" fill="#fde68a"/>
            <circle cx="-6" cy="-66" r="2.7" fill="#1e1b4b"/><circle cx="6" cy="-66" r="2.7" fill="#1e1b4b"/>
            <ellipse cx="0" cy="-60" rx="4" ry="2.8" fill="#1e1b4b"/>
            <path d="M-4,-54 Q0,-50 4,-54" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
            <text x="32" y="-22" text-anchor="middle" font-size="26">🍯</text>
            <!-- Surprise Giant Flower Bouquet pulled out at 84% -> 100%! -->
            <text id="stBeeBouquet" opacity="0" x="-36" y="-24" text-anchor="middle" font-size="36">💐</text>
          </g>
        </g>
        <g id="stBeeBurst" opacity="0">
          <text x="280" y="96" text-anchor="middle" font-size="24" font-weight="900" fill="#ca8a04" stroke="#ffffff" stroke-width="4" paint-order="stroke">חברים הכי טובים! 🐻🐝💐</text>
          <text class="dance-note n1" x="180" y="138" font-size="24">🌸</text>
          <text class="dance-note n2" x="400" y="138" font-size="24">💖</text>
        </g>
      `,
      update(p, running, finished) {
        const swarm = document.getElementById('stBeeSwarm');
        const bearAnim = document.getElementById('stBeeBearAnim');
        const bouquet = document.getElementById('stBeeBouquet');
        const burst = document.getElementById('stBeeBurst');
        const done = finished || p >= 1;

        const bx = 75 + Math.min(1, p / 0.90) * 235;
        const by = 198 + Math.sin(p * Math.PI * 10) * 14;
        swarm.setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`);
        bearAnim.classList.toggle('wobbling', running && p > 0 && !done);
        bearAnim.classList.toggle('dancing', done);
        bouquet.setAttribute('opacity', p >= 0.84 ? '1' : '0');
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🐻💐 הדבורים התאהבו בפרחים ורוקדות איתו!', speech: 'יששש!! הדבורים קיבלו פרחים ואנחנו חברים הכי טובים! 🐻🐝💐', phrase: 'מסיבת דבש ופרחים עם הדוב והדבורים! 🍯🌸' };
        if (p >= 0.84) return { badge: '💐 הפתעה! הדוב שולף זר פרחים ענק!', speech: '🐻 חכו דבורים! הבאתי לכן זר פרחים ענק!! 💐', phrase: 'הדוב שולף זר פרחים לדבורים!! 💐✨' };
        if (p >= 0.5) return { badge: '😱 בזזז! הדבורים ממש מאחורי הדוב!!', speech: 'הצילווו!! הן ממש צמודות אליי!! מהררר!! 🐻🐝💨', phrase: 'זריזזז! נחיל הדבורים כמעט משיג אותו! 🐝' };
        if (p > 0) return { badge: '🐝 הדבורים מזמזמות מהר — תזדרזו!', speech: 'בזזז!! הדבורים רודפות אחריי!! מהר מהר!! 🐻🐝', phrase: 'מהר מהר! הדבורים מתקרבות לדוב! 🐝' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 9. 🐙 Giant Octopus & Scuba Diver -> Sunken Treasure Juggling Party! */
    {
      id: 'octopus',
      icon: '🐙',
      tabLabel: '🐙 התמנון והצוללן',
      cardTitle: 'התמנון והצוללן!',
      cardDesc: 'מהר!! תמנון סגול ענק מתקרב לצוללן מתחת למים!',
      cardClass: 'card-octopus',
      musicOption: '🐙 התמנון והצוללן — מנגינת מעמקי הים',
      celebrationEmoji: '💎',
      celebrationSummary: 'איזו הפתעה! התמנון פתח תיבת אוצר נוצצת לצוללן!',
      sfx: 'sparkle',
      initialBadge: '🐙 תמנון ענק במעמקים — מהר!',
      initialSpeech: 'בלופ בלופ!! תמנון סגול ענק מתקרב אליי!! מהר!! 🐙🤿😱',
      initialPhrase: 'מהר! תספיקו לפני שהתמנון יגיע לצוללן! 🐙🤿',
      svg: `
        <defs>
          <linearGradient id="octoSeaG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4"/><stop offset="100%" stop-color="#1e3a8a"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="292" fill="url(#octoSeaG)"/>
        <rect x="0" y="284" width="560" height="56" fill="#fde68a"/>
        <text x="64" y="64" font-size="22">🫧</text><text x="480" y="84" font-size="22">🫧</text><text x="260" y="54" font-size="20">🐠</text>
        <!-- Giant Purple Octopus (swims from x=90 -> x=290) -->
        <g id="stOctoPos" transform="translate(95, 224)">
          <g id="stOctoAnim" class="roof-guy-anim">
            <path d="M-38,10 Q-58,42 -36,52 M-18,16 Q-28,50 -8,54 M10,16 Q22,50 4,54 M34,10 Q58,42 36,52" fill="none" stroke="#9333ea" stroke-width="11" stroke-linecap="round"/>
            <ellipse cx="0" cy="-14" rx="44" ry="38" fill="#a855f7" stroke="#6b21a8" stroke-width="3"/>
            <circle cx="-14" cy="-14" r="6" fill="#ffffff"/><circle cx="-13" cy="-14" r="3" fill="#111827"/>
            <circle cx="14" cy="-14" r="6" fill="#ffffff"/><circle cx="15" cy="-14" r="3" fill="#111827"/>
            <path d="M-10,2 Q0,12 10,2" fill="none" stroke="#581c87" stroke-width="3" stroke-linecap="round"/>
            <!-- Surprise Treasure Crown held neatly in tentacle at end! -->
            <text id="stOctoChest" opacity="0" x="46" y="34" text-anchor="middle" font-size="34">👑</text>
          </g>
        </g>
        <!-- Cute Scuba Diver on Right (x=420) with oxygen tank, arms, legs & flippers! -->
        <g id="stDiverPos" transform="translate(425, 224)">
          <g id="stDiverAnim" class="roof-guy-anim">
            <!-- Yellow Oxygen Tank on Back -->
            <rect x="8" y="-34" width="11" height="28" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
            <rect x="11" y="-39" width="5" height="6" rx="2" fill="#475569"/>
            <!-- Legs & Blue Scuba Flippers -->
            <line x1="-7" y1="-2" x2="-13" y2="20" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
            <line x1="7" y1="-2" x2="13" y2="20" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
            <path d="M-13,18 L-28,26 L-22,32 L-8,24 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/>
            <path d="M13,18 L28,26 L22,32 L8,24 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/>
            <!-- Waving Arms -->
            <line class="guy-arm-l" x1="-13" y1="-26" x2="-30" y2="-38" stroke="#facc15" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="-31" cy="-39" r="4" fill="#fde2c8" stroke="#b45309" stroke-width="1.5"/>
            <line class="guy-arm-r" x1="13" y1="-26" x2="30" y2="-38" stroke="#facc15" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="31" cy="-39" r="4" fill="#fde2c8" stroke="#b45309" stroke-width="1.5"/>
            <!-- Diving Suit Torso -->
            <rect x="-14" y="-34" width="28" height="34" rx="10" fill="#facc15" stroke="#ca8a04" stroke-width="2.4"/>
            <rect x="-14" y="-14" width="28" height="5" fill="#1e293b"/>
            <rect x="-4" y="-15" width="8" height="7" rx="2" fill="#fde047"/>
            <!-- Snorkel Tube -->
            <path d="M10,-46 L20,-46 L20,-74" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <!-- Head & Diving Mask -->
            <circle cx="0" cy="-54" r="18" fill="#fde2c8" stroke="#b45309" stroke-width="2.2"/>
            <rect x="-14" y="-62" width="28" height="14" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4"/>
            <circle cx="-6" cy="-55" r="2.5" fill="#1e1b4b"/><circle cx="6" cy="-55" r="2.5" fill="#1e1b4b"/>
            <path d="M-4,-44 Q0,-41 4,-44" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>
        <g id="stOctoBurst" opacity="0">
          <text x="280" y="96" text-anchor="middle" font-size="24" font-weight="900" fill="#fde047" stroke="#1e3a8a" stroke-width="4" paint-order="stroke">הוא מצא אוצר נוצץ! 🐙💎</text>
          <text class="dance-note n1" x="170" y="138" font-size="24">💎</text>
          <text class="dance-note n2" x="395" y="138" font-size="24">✨</text>
        </g>
      `,
      update(p, running, finished) {
        const pos = document.getElementById('stOctoPos');
        const anim = document.getElementById('stOctoAnim');
        const chest = document.getElementById('stOctoChest');
        const diverAnim = document.getElementById('stDiverAnim');
        const burst = document.getElementById('stOctoBurst');
        const done = finished || p >= 1;

        const ox = 95 + Math.min(1, p / 0.90) * 205;
        const oy = 224 + Math.sin(p * Math.PI * 8) * 14;
        pos.setAttribute('transform', `translate(${ox.toFixed(1)}, ${oy.toFixed(1)})`);
        anim.classList.toggle('wobbling', running && p > 0 && !done);
        anim.classList.toggle('dancing', done);
        diverAnim.classList.toggle('wobbling', running && p > 0 && !done);
        diverAnim.classList.toggle('dancing', done);
        chest.setAttribute('opacity', p >= 0.84 ? '1' : '0');
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🐙💎 יש! התמנון הביא אוצר נוצץ!', speech: 'וואווו!! התמנון החמוד הביא לי כתר ואוצר מהים!! 🐙👑💎', phrase: 'מסיבת אוצר במעמקי הים עם התמנון! 🐙💎' };
        if (p >= 0.84) return { badge: '👑 רגע... התמנון מושיט משהו נוצץ!!', speech: '🐙 היי צוללן! מצאתי בשבילך אוצר במעמקים!! 👑💎', phrase: 'מה התמנון מחזיק בזרועות שלו?! 👑✨' };
        if (p >= 0.5) return { badge: '😱 התמנון הענק ממש קרוב לצוללן!!', speech: 'הצילווו!! הזרועות של התמנון ממש קרובות!! מהר!! 🐙😱', phrase: 'זריזזז! התמנון הענק מתקרב מהר! 🐙' };
        if (p > 0) return { badge: '🐙 התמנון שוחה קדימה — תזדרזו!', speech: 'בלופ בלופ!! התמנון הענק שוחה לעברי!! מהר!! 🐙🤿', phrase: 'מהר מהר! התמנון מתקרב! 🐙' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 10. 🧙‍♂️ Bubbling Wizard Cauldron -> Liquid Strictly Inside Rim + Magical Fountain! */
    {
      id: 'potion',
      icon: '🧙‍♂️',
      tabLabel: '🧙‍♂️ קדרת הקסמים',
      cardTitle: 'קדרת הקסמים!',
      cardDesc: 'אוי!! השיקוי בקדרה עולה ורועד — מהר לפני שיתפוצץ!',
      cardClass: 'card-potion',
      musicOption: '🧙‍♂️ קדרת הקסמים — מנגינת קסמים מבעבעת',
      celebrationEmoji: '✨',
      celebrationSummary: 'פוף קסום! מהקדרה קפצו ברווזי גומי וכוכבים נוצצים!',
      sfx: 'sparkle',
      initialBadge: '🧪 השיקוי מבעבע ועולה — מהר!',
      initialSpeech: 'אוי אוי!! שמתי יותר מדי אבקת קסם! הקדרה עומדת לגלוש!! 🧙‍♂️😱',
      initialPhrase: 'מהר! תספיקו לפני שקדרת הקסמים תתפוצץ! 🧙‍♂️🧪',
      svg: `
        <defs>
          <!-- Clips liquid & bubbles so the bottom stays strictly INSIDE the cauldron mouth! -->
          <clipPath id="stPotInsideClip">
            <path d="M 268,0 L 372,0 L 372,226 A 52,11 0 0,1 268,226 Z"/>
          </clipPath>
        </defs>
        <rect x="0" y="0" width="560" height="292" fill="#2e1065"/>
        <text x="64" y="64" font-size="22">✨</text><text x="480" y="64" font-size="22">🌙</text>
        <rect x="0" y="284" width="560" height="56" fill="#4c1d95"/>
        <!-- Cute Wizard Standing Beside Cauldron (Left x=145) with BOTH arms, legs, boots, wand & full face! -->
        <g id="stWizPos" transform="translate(145, 290)">
          <g id="stWizAnim" class="roof-guy-anim">
            <!-- Legs & Wizard Boots -->
            <line x1="-8" y1="-18" x2="-9" y2="-2" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round"/>
            <line x1="8" y1="-18" x2="9" y2="-2" stroke="#1e1b4b" stroke-width="7" stroke-linecap="round"/>
            <ellipse cx="-11" cy="0" rx="8.5" ry="4.5" fill="#312e81" stroke="#fde047" stroke-width="1.6"/>
            <ellipse cx="11" cy="0" rx="8.5" ry="4.5" fill="#312e81" stroke="#fde047" stroke-width="1.6"/>
            <!-- Wizard Robe -->
            <polygon points="-21,-13 21,-13 14,-56 -14,-56" fill="#6366f1" stroke="#312e81" stroke-width="2.5"/>
            <text x="-7" y="-27" font-size="14">⭐</text>
            <!-- Left Arm Raised -->
            <line x1="-14" y1="-44" x2="-30" y2="-58" stroke="#fde2c8" stroke-width="6" stroke-linecap="round"/>
            <!-- Right Arm Holding Starry Wand -->
            <line x1="14" y1="-44" x2="34" y2="-56" stroke="#fde2c8" stroke-width="6" stroke-linecap="round"/>
            <line x1="34" y1="-56" x2="54" y2="-70" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
            <text x="50" y="-70" font-size="15">✨</text>
            <circle cx="0" cy="-70" r="16" fill="#fde2c8" stroke="#b45309" stroke-width="2.2"/>
            <!-- Pointy Wizard Hat -->
            <ellipse cx="0" cy="-82" rx="26" ry="6" fill="#4f46e5" stroke="#fde047" stroke-width="2"/>
            <polygon points="-16,-83 16,-83 0,-122" fill="#4f46e5" stroke="#fde047" stroke-width="2"/>
            <circle cx="-5" cy="-71" r="2.5" fill="#1e1b4b"/><circle cx="5" cy="-71" r="2.5" fill="#1e1b4b"/>
            <ellipse cx="-10" cy="-66" rx="2.8" ry="1.8" fill="#ff8fab" opacity="0.65"/>
            <ellipse cx="10" cy="-66" rx="2.8" ry="1.8" fill="#ff8fab" opacity="0.65"/>
            <circle id="stWizMouthWorried" cx="0" cy="-62" r="3.4" fill="#7c2d12"/>
            <path id="stWizMouthHappy" d="M-6,-64 Q0,-56 6,-64 Z" fill="#ef4444" opacity="0"/>
          </g>
        </g>
        <!-- Layer 1: Cauldron Back Interior Rim -->
        <ellipse cx="320" cy="224" rx="55" ry="12" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
        <!-- Layer 2: Potion Liquid & Rising Foam Strictly Clipped Inside Cauldron Width! -->
        <g clip-path="url(#stPotInsideClip)">
          <ellipse cx="320" cy="226" rx="50" ry="11" fill="#a855f7"/>
          <g id="stPotFoam" transform="translate(320, 228) scale(0.35)">
            <g id="stPotFoamAnim">
              <circle cx="0" cy="-18" r="32" fill="#a855f7"/>
              <circle cx="-26" cy="-12" r="22" fill="#ec4899"/>
              <circle cx="26" cy="-12" r="22" fill="#38bdf8"/>
              <circle cx="0" cy="-48" r="26" fill="#4ade80"/>
              <circle cx="-18" cy="-40" r="18" fill="#fde047"/>
              <circle cx="18" cy="-40" r="18" fill="#f472b6"/>
              <circle cx="0" cy="-72" r="16" fill="#c084fc"/>
            </g>
          </g>
        </g>
        <!-- Layer 3: Cauldron Front Belly & Front Curved Lip (Drawn IN FRONT of the potion!) -->
        <g transform="translate(320, 292)">
          <!-- Cauldron Feet -->
          <rect x="-40" y="-6" width="14" height="12" rx="4" fill="#0f172a"/>
          <rect x="26" y="-6" width="14" height="12" rx="4" fill="#0f172a"/>
          <!-- Front Bowl Body (starts cleanly below the mouth arc!) -->
          <path d="M-56,-68 A56,12 0 0,0 56,-68 C68,-44 64,-2 0,2 C-64,-2 -68,-44 -56,-68 Z" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
          <!-- Shiny Rim Highlight Arc -->
          <path d="M-56,-68 A56,12 0 0,0 56,-68" fill="none" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
          <!-- Cute Potion Glow Shine on Pot Belly -->
          <path d="M-36,-42 Q-26,-18 -8,-14" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        </g>
        <!-- Magical Fountain Burst of Duckies, Unicorns & Stars! -->
        <g id="stPotBurst" opacity="0">
          <text x="320" y="88" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047" stroke="#4c1d95" stroke-width="4" paint-order="stroke">פוף קסום!! 🦆🦄✨</text>
          <text class="dance-note n1" x="235" y="148" font-size="28">🦆</text>
          <text class="dance-note n2" x="315" y="132" font-size="28">🦄</text>
          <text class="dance-note n3" x="392" y="152" font-size="28">⭐</text>
        </g>
      `,
      update(p, running, finished) {
        const foam = document.getElementById('stPotFoam');
        const foamAnim = document.getElementById('stPotFoamAnim');
        const wizAnim = document.getElementById('stWizAnim');
        const mW = document.getElementById('stWizMouthWorried');
        const mH = document.getElementById('stWizMouthHappy');
        const burst = document.getElementById('stPotBurst');
        const done = finished || p >= 1;

        const sc = done ? 1.02 : 0.25 + p * 0.92;
        const fy = 230 - p * 18;
        foam.setAttribute('transform', `translate(320, ${fy.toFixed(1)}) scale(${sc.toFixed(3)})`);
        foamAnim.classList.toggle('bubble-tremble', running && p >= 0.55 && !done);
        wizAnim.classList.toggle('wobbling', running && p > 0 && !done);
        wizAnim.classList.toggle('dancing', done);
        mW.setAttribute('opacity', done ? '0' : '1');
        mH.setAttribute('opacity', done ? '1' : '0');
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🦆🦄 פוף קסום! מזרקה של ברווזים וכוכבים!', speech: 'חחח!! יצאו מהקדרה ברווזי גומי, חדי קרן וכוכבים!! 🧙‍♂️✨', phrase: 'איזה קסם מצחיק! מסיבת שיקוי צבעוני! 🧙‍♂️🌈' };
        if (p >= 0.72) return { badge: '🫣 הקצף ענק ורועד — עוד רגע פוף!!', speech: 'זהירות!! הקדרה רועדת וגולשת!! מהררר!! 🧙‍♂️🧪😱', phrase: 'זריזזז! הקדרה עומדת להתפוצץ כל שנייה!! 🧪' };
        if (p >= 0.35) return { badge: '🧪 הקצף עולה גבוה מהקדרה — זריז!', speech: 'וואו! הקצף הצבעוני עולה גבוה יותר!! מהר!! 🧙‍♂️😰', phrase: 'זריזזז! השיקוי גולש מהקדרה! 🧪💨' };
        if (p > 0) return { badge: '🧪 הקדרה מתחילה לבעבע — מהר!', speech: 'בלופ בלופ! השיקוי מתחיל לתסוס!! תזדרזו!! 🧙‍♂️', phrase: 'מהר מהר! השיקוי מבעבע! 🧪' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 11. 🍕 Speedy Pizza Delivery Dash -> Racing Across Italian Street to Picnic Party! */
    {
      id: 'pizza',
      icon: '🍕',
      tabLabel: '🍕 שליח הפיצה',
      cardTitle: 'שליח הפיצה הממהר!',
      cardDesc: 'השליח טס על הטוסטוס ברחוב לפני שהפיצה תתקרר!',
      cardClass: 'card-pizza',
      musicOption: '🍕 שליח הפיצה — מנגינת פיצה זריזה',
      celebrationEmoji: '🍕',
      celebrationSummary: 'דינג-דינג! הפיצה החמה הגיעה בול בזמן למסיבת הפיקניק!',
      sfx: 'boing',
      initialBadge: '🛵 השליח יוצא לדרך עם פיצה חמה!',
      initialSpeech: 'זריזזז!! אני טס על הטוסטוס להביא את הפיצה החמה בזמן!! 🍕🛵',
      initialPhrase: 'מהר! תספיקו לפני ששליח הפיצה יגיע למסיבה! 🍕🛵',
      svg: `
        <defs>
          <linearGradient id="itSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#fef3c7"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="276" fill="url(#itSkyG)"/>
        <circle cx="485" cy="52" r="28" fill="#fde047"/>
        <!-- Cute Pizzeria Shop on Left -->
        <rect x="14" y="152" width="106" height="124" rx="6" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>
        <path d="M8,162 L126,162 L120,186 L14,186 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
        <rect x="26" y="162" width="18" height="24" fill="#ffffff"/>
        <rect x="62" y="162" width="18" height="24" fill="#ffffff"/>
        <rect x="98" y="162" width="18" height="24" fill="#ffffff"/>
        <text x="67" y="218" text-anchor="middle" font-size="24">🍕</text>
        <rect x="48" y="232" width="38" height="44" rx="5" fill="#92400e"/>
        <!-- Park & Checkered Picnic Table on Right (Goal!) -->
        <rect x="372" y="246" width="188" height="32" rx="10" fill="#4ade80"/>
        <circle cx="520" cy="212" r="30" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
        <rect x="515" y="236" width="10" height="24" fill="#78350f"/>
        <!-- Hungry Waiting Friends & Picnic Table -->
        <g id="stPizzaTable" transform="translate(462, 266)">
          <rect x="-46" y="-12" width="92" height="14" rx="4" fill="#ef4444" stroke="#ffffff" stroke-width="2.5"/>
          <line x1="-26" y1="-10" x2="-26" y2="0" stroke="#ffffff" stroke-width="4"/>
          <line x1="0" y1="-10" x2="0" y2="0" stroke="#ffffff" stroke-width="4"/>
          <line x1="26" y1="-10" x2="26" y2="0" stroke="#ffffff" stroke-width="4"/>
          <rect x="-34" y="2" width="8" height="16" fill="#78350f"/>
          <rect x="26" y="2" width="8" height="16" fill="#78350f"/>
          <text id="stPizzaWaitEmoji" x="0" y="-20" text-anchor="middle" font-size="26">🐶</text>
        </g>
        <!-- Sunny Street Road -->
        <rect x="0" y="274" width="560" height="66" fill="#64748b"/>
        <line x1="0" y1="306" x2="560" y2="306" stroke="#fde047" stroke-width="5" stroke-dasharray="28 18"/>
        <!-- Zooming Pizza Scooter + Expressive Delivery Driver (drives left x=100 -> right x=362!) -->
        <g id="stPizzaScooterPos" transform="translate(100, 294)">
          <g id="stPizzaScooterAnim" class="roof-guy-anim">
            <!-- Speed Lines Behind Scooter -->
            <g id="stPizzaSpeed" opacity="0">
              <line x1="-64" y1="-34" x2="-98" y2="-34" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
              <line x1="-58" y1="-20" x2="-88" y2="-20" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
              <circle cx="-64" cy="-10" r="6" fill="#ffffff" opacity="0.75"/>
            </g>
            <!-- Hot Insulated Pizza Box on Back Rack -->
            <rect x="-56" y="-66" width="38" height="28" rx="5" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
            <text x="-37" y="-46" text-anchor="middle" font-size="16">🍕</text>
            <!-- Wheels with Spinning Spokes -->
            <g id="stPizzaWheelBack" transform="translate(-32, -14)">
              <circle cx="0" cy="0" r="14" fill="#1e293b" stroke="#e2e8f0" stroke-width="3"/>
              <line x1="-9" y1="0" x2="9" y2="0" stroke="#94a3b8" stroke-width="2.5"/>
              <line x1="0" y1="-9" x2="0" y2="9" stroke="#94a3b8" stroke-width="2.5"/>
            </g>
            <g id="stPizzaWheelFront" transform="translate(34, -14)">
              <circle cx="0" cy="0" r="14" fill="#1e293b" stroke="#e2e8f0" stroke-width="3"/>
              <line x1="-9" y1="0" x2="9" y2="0" stroke="#94a3b8" stroke-width="2.5"/>
              <line x1="0" y1="-9" x2="0" y2="9" stroke="#94a3b8" stroke-width="2.5"/>
            </g>
            <!-- Red Vespa Scooter Body + Headlight + Handlebars -->
            <path d="M-40,-20 L38,-20 L26,-56 L14,-56 L18,-36 L-28,-38 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>
            <circle cx="33" cy="-50" r="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
            <line x1="16" y1="-58" x2="28" y2="-62" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
            <!-- Delivery Driver Body + Fluttering Scarf + TWO Arms on Handlebars! -->
            <path d="M-12,-66 Q-32,-70 -44,-58" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
            <rect x="-14" y="-76" width="24" height="36" rx="9" fill="#22c55e" stroke="#15803d" stroke-width="2.2"/>
            <line x1="-4" y1="-64" x2="20" y2="-62" stroke="#fde2c8" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="6" y1="-64" x2="26" y2="-60" stroke="#fde2c8" stroke-width="5.5" stroke-linecap="round"/>
            <!-- Delivery Driver Head + Red Cap + FULL EXPRESSIVE FACE! -->
            <circle cx="2" cy="-93" r="16" fill="#fde2c8" stroke="#b45309" stroke-width="2.2"/>
            <!-- Delivery Cap with Brim Facing Right -->
            <path d="M-14,-98 Q2,-116 18,-98 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
            <line x1="10" y1="-98" x2="25" y2="-97" stroke="#991b1b" stroke-width="4" stroke-linecap="round"/>
            <!-- Eyes & Rosy Cheeks -->
            <circle cx="-2" cy="-93" r="2.6" fill="#1e1b4b"/>
            <circle cx="9" cy="-93" r="2.6" fill="#1e1b4b"/>
            <circle cx="-2.8" cy="-94" r="0.9" fill="#ffffff"/>
            <circle cx="8.2" cy="-94" r="0.9" fill="#ffffff"/>
            <ellipse cx="-6" cy="-87" rx="3" ry="1.8" fill="#ff8fab" opacity="0.65"/>
            <ellipse cx="12" cy="-87" rx="3" ry="1.8" fill="#ff8fab" opacity="0.65"/>
            <!-- Animated Mouth: Hurried "O" while zooming -> Big Happy Smile at Picnic! -->
            <circle id="stPizzaFaceRush" cx="4" cy="-84" r="3.4" fill="#7c2d12"/>
            <path id="stPizzaFaceHappy" d="M-3,-86 Q4,-78 11,-86 Z" fill="#ef4444" opacity="0"/>
          </g>
        </g>
        <!-- Pizza Party Celebration Burst -->
        <g id="stPizzaBurst" opacity="0">
          <text x="280" y="106" text-anchor="middle" font-size="25" font-weight="900" fill="#dc2626" stroke="#ffffff" stroke-width="4" paint-order="stroke">דינג-דינג! פיצה חמה!! 🍕🎉</text>
          <text class="dance-note n1" x="240" y="148" font-size="26">🍕</text>
          <text class="dance-note n2" x="380" y="146" font-size="26">🎉</text>
          <text class="dance-note n3" x="462" y="176" font-size="24">⭐</text>
        </g>
      `,
      update(p, running, finished) {
        const pos = document.getElementById('stPizzaScooterPos');
        const anim = document.getElementById('stPizzaScooterAnim');
        const spd = document.getElementById('stPizzaSpeed');
        const wBack = document.getElementById('stPizzaWheelBack');
        const wFront = document.getElementById('stPizzaWheelFront');
        const fR = document.getElementById('stPizzaFaceRush');
        const fH = document.getElementById('stPizzaFaceHappy');
        const waitE = document.getElementById('stPizzaWaitEmoji');
        const burst = document.getElementById('stPizzaBurst');
        const done = finished || p >= 1;

        const sx = 100 + p * 265;
        const bounceY = running && !done ? Math.sin(p * Math.PI * 22) * 3.5 : 0;
        pos.setAttribute('transform', `translate(${sx.toFixed(1)}, ${(294 + bounceY).toFixed(1)})`);
        const rotDeg = (p * 1440).toFixed(1);
        wBack.setAttribute('transform', `translate(-32, -14) rotate(${rotDeg})`);
        wFront.setAttribute('transform', `translate(34, -14) rotate(${rotDeg})`);
        spd.setAttribute('opacity', running && p > 0 && !done ? '0.9' : '0');
        anim.classList.toggle('dancing', done);
        fR.setAttribute('opacity', done ? '0' : '1');
        fH.setAttribute('opacity', done ? '1' : '0');
        waitE.textContent = done ? '🥳🍕' : p >= 0.78 ? '🤩' : '🐶';
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🍕🎉 דינג-דינג! הפיצה החמה הגיעה למסיבה!', speech: 'יששש!! הבאתי פיצה חמה בול בזמן! בתיאבון לכולם! 🍕🛵🎉', phrase: 'מסיבת פיצה טעימה בפארק! 🍕✨' };
        if (p >= 0.78) return { badge: '🛵 כמעט בפארק — הנה שולחן הפיקניק!!', speech: 'הנה הפארק!! עוד שנייה מגיע עם הפיצה החמה!! 🍕💨', phrase: 'החברים בפארק כבר מריחים את הפיצה! 🍕🤩' };
        if (p >= 0.42) return { badge: '💨 השליח טס באמצע הרחוב — זריז!', speech: 'זוזו מהדרך!! פיצה חמה בדרך לפיקניק!! 🛵🍕💨', phrase: 'זריזזז! השליח כבר עבר חצי רחוב! 🛵' };
        if (p > 0) return { badge: '🛵 השליח יצא מהפיצרייה — מהר!', speech: 'ורום ורום!! יוצא לדרך לפני שהפיצה תתקרר!! 🍕🛵', phrase: 'מהר מהר! הטוסטוס מאיץ ברחוב! 🍕' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 12. 🏠 Flying Balloon House -> Lands on a Magical Rainbow Cloud Island! */
    {
      id: 'house',
      icon: '🏠',
      tabLabel: '🏠 הבית המעופף',
      cardTitle: 'הבית המעופף!',
      cardDesc: 'מהר!! בלונים מרימים את הבית הקטן גבוה לשמיים!',
      cardClass: 'card-house',
      musicOption: '🏠 הבית המעופף — מנגינת שמיים קסומה',
      celebrationEmoji: '🌈',
      celebrationSummary: 'איזה קסם! הבית נחת על אי עננים וקשת בענן!',
      sfx: 'sparkle',
      initialBadge: '🎈 הבית מתרומם עם הבלונים — מהר!',
      initialSpeech: 'הצילווו!! הבלונים מרימים את הבית שלי לשמיים!! מהר!! 🏠🎈',
      initialPhrase: 'מהר! תספיקו לפני שהבית יעוף עד העננים! 🏠🎈',
      svg: `
        <defs>
          <linearGradient id="upSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#e0f2fe"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="292" fill="url(#upSkyG)"/>
        <rect x="0" y="286" width="560" height="54" fill="#4ade80"/>
        <!-- Surprise Magical Rainbow Cloud Island gliding in at top (80% -> 96%) -->
        <g id="stHouseIsland" transform="translate(-380, 0)">
          <path d="M180,174 A100,90 0 0,1 380,174" fill="none" stroke="#ff5e7e" stroke-width="10" opacity="0.75"/>
          <path d="M190,174 A90,80 0 0,1 370,174" fill="none" stroke="#fde047" stroke-width="10" opacity="0.8"/>
          <path d="M200,174 A80,70 0 0,1 360,174" fill="none" stroke="#4ade80" stroke-width="10" opacity="0.75"/>
          <g fill="#ffffff" stroke="#bae6fd" stroke-width="2.5">
            <ellipse cx="280" cy="186" rx="108" ry="26"/>
            <ellipse cx="215" cy="190" rx="52" ry="20"/>
            <ellipse cx="345" cy="190" rx="52" ry="20"/>
          </g>
        </g>
        <!-- Tiny Cute House Lifted by Rainbow Balloons (floats from y=290 -> y=176!) -->
        <g id="stHousePos" transform="translate(280, 290)">
          <g id="stHouseAnim" class="roof-guy-anim">
            <!-- Balloon Strings -->
            <line x1="0" y1="-72" x2="-24" y2="-112" stroke="#64748b" stroke-width="2"/>
            <line x1="0" y1="-72" x2="0" y2="-122" stroke="#64748b" stroke-width="2"/>
            <line x1="0" y1="-72" x2="24" y2="-112" stroke="#64748b" stroke-width="2"/>
            <!-- Bunch of Rainbow Balloons -->
            <circle cx="-26" cy="-120" r="17" fill="#ff5e7e" stroke="#fff" stroke-width="2"/>
            <circle cx="26" cy="-120" r="17" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
            <circle cx="0" cy="-130" r="19" fill="#fde047" stroke="#fff" stroke-width="2"/>
            <circle cx="-12" cy="-110" r="14" fill="#a855f7" stroke="#fff" stroke-width="2"/>
            <circle cx="14" cy="-110" r="14" fill="#4ade80" stroke="#fff" stroke-width="2"/>
            <!-- Cute House -->
            <rect x="-36" y="-52" width="72" height="52" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2.8"/>
            <polygon points="-44,-50 44,-50 0,-84" fill="#ef4444" stroke="#991b1b" stroke-width="2.8" stroke-linejoin="round"/>
            <rect x="-10" y="-28" width="20" height="28" rx="4" fill="#92400e"/>
            <circle cx="-22" cy="-34" r="9" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
            <text x="-22" y="-30" text-anchor="middle" font-size="12">🐶</text>
          </g>
        </g>
        <g id="stHouseBurst" opacity="0">
          <text x="280" y="256" text-anchor="middle" font-size="24" font-weight="900" fill="#7c3aed" stroke="#ffffff" stroke-width="4" paint-order="stroke">אי קסום בעננים!! 🏠🌈✨</text>
        </g>
      `,
      update(p, running, finished) {
        const pos = document.getElementById('stHousePos');
        const anim = document.getElementById('stHouseAnim');
        const isl = document.getElementById('stHouseIsland');
        const burst = document.getElementById('stHouseBurst');
        const done = finished || p >= 1;

        const hy = 290 - p * 114; // lifts smoothly from 290 up to 176 onto the cloud island!
        pos.setAttribute('transform', `translate(280, ${hy.toFixed(1)})`);
        anim.classList.toggle('wobbling', running && p > 0 && !done);
        anim.classList.toggle('dancing', done);

        let ix = -380;
        if (p >= 0.96) ix = 0;
        else if (p >= 0.80) {
          const t = (p - 0.80) / 0.16;
          ix = -380 * (1 - (1 - Math.pow(1 - t, 3)));
        }
        isl.setAttribute('transform', `translate(${ix.toFixed(1)}, 0)`);
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🏠🌈 יש! הבית נחת על אי עננים וקשת!', speech: 'וואווו!! נחתנו על אי עננים קסום עם קשת בענן!! 🏠🌈✨', phrase: 'איזה בית מעופף מדהים בעננים! 🏠☁️' };
        if (p >= 0.80) return { badge: '☁️🌈 הפתעה! אי עננים קסום מגיע!!', speech: 'וואו!! יש אי של עננים וקשת ממש כאן!! ☁️🌈', phrase: 'אי עננים קסום מתקרב אל הבית!! 🌈✨' };
        if (p >= 0.45) return { badge: '😱 הבית כבר ממש גבוה באוויר — מהר!!', speech: 'הצילווו!! הבית שלי עף ממש גבוה!! תזדרזו!! 🏠🎈😱', phrase: 'זריזזז! הבית מרחף גבוה בשמיים! 🏠🎈' };
        if (p > 0) return { badge: '🎈 הבלונים מרימים את הבית — תזדרזו!', speech: 'אוי לא!! הבית שלי מתנתק מהאדמה!! מהר!! 🏠🎈', phrase: 'מהר מהר! הבית מתרומם עם הבלונים! 🎈' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 13. 🍿 Retro Cinema Popcorn Machine -> Fills Up & Erupts into Movie Night Party! */
    {
      id: 'popcorn',
      icon: '🍿',
      tabLabel: '🍿 מכונת הפופקורן',
      cardTitle: 'מכונת הפופקורן!',
      cardDesc: 'הפופקורן קופץ וממלא את המכונה — מהר לפני שהמכסה יעוף!',
      cardClass: 'card-popcorn',
      musicOption: '🍿 מכונת הפופקורן — מנגינת קולנוע קופצנית',
      celebrationEmoji: '🍿',
      celebrationSummary: 'פופ-פופ-פופ!! המכונה מלאה בפופקורן חם למסיבת סרט!',
      sfx: 'boing',
      initialBadge: '🍿 גרעיני הפופקורן מתחממים — מהר!',
      initialSpeech: 'פופ! פופ! הפופקורן ממלא את כל המכונה — זריזזז!! 🍿🎬',
      initialPhrase: 'מהר! תספיקו לפני שהמכונה תתמלא עד הסוף! 🍿',
      svg: `
        <defs>
          <clipPath id="stPopGlassClip">
            <rect x="200" y="102" width="160" height="148" rx="8"/>
          </clipPath>
        </defs>
        <rect x="0" y="0" width="560" height="292" fill="#312e81"/>
        <circle cx="92" cy="70" r="4" fill="#fde047"/><circle cx="476" cy="84" r="4" fill="#fde047"/>
        <text x="58" y="250" font-size="38">🎬</text><text x="454" y="250" font-size="38">🎟️</text>
        <rect x="0" y="286" width="560" height="54" fill="#7c2d12"/>
        <!-- Popcorn Machine Base -->
        <rect x="192" y="250" width="176" height="44" rx="8" fill="#dc2626" stroke="#fde047" stroke-width="3"/>
        <rect x="218" y="250" width="24" height="44" fill="#ffffff" opacity="0.88"/>
        <rect x="268" y="250" width="24" height="44" fill="#ffffff" opacity="0.88"/>
        <rect x="318" y="250" width="24" height="44" fill="#ffffff" opacity="0.88"/>
        <!-- Glass Chamber Back -->
        <rect x="200" y="102" width="160" height="148" rx="8" fill="#e0f2fe" fill-opacity="0.28" stroke="#fde047" stroke-width="4"/>
        <!-- Rising Popcorn Pile STRICTLY Inside Glass Chamber -->
        <g clip-path="url(#stPopGlassClip)">
          <g id="stPopPile" transform="translate(0, 146)">
            <rect x="198" y="114" width="164" height="150" fill="#fef08a"/>
            <circle cx="216" cy="116" r="18" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
            <circle cx="246" cy="110" r="20" fill="#fef9c3" stroke="#f59e0b" stroke-width="2"/>
            <circle cx="280" cy="114" r="21" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
            <circle cx="314" cy="110" r="20" fill="#fef9c3" stroke="#f59e0b" stroke-width="2"/>
            <circle cx="344" cy="116" r="18" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
            <circle cx="232" cy="144" r="16" fill="#fef9c3" stroke="#f59e0b" stroke-width="1.8"/>
            <circle cx="268" cy="148" r="17" fill="#fde047" stroke="#f59e0b" stroke-width="1.8"/>
            <circle cx="308" cy="144" r="16" fill="#fef9c3" stroke="#f59e0b" stroke-width="1.8"/>
            <circle cx="250" cy="182" r="17" fill="#fde047" stroke="#f59e0b" stroke-width="1.8"/>
            <circle cx="298" cy="184" r="18" fill="#fef9c3" stroke="#f59e0b" stroke-width="1.8"/>
          </g>
          <!-- Flying Bouncing Kernels Inside Glass -->
          <g id="stPopKernels" opacity="0">
            <circle id="stPopK1" cx="242" cy="160" r="9" fill="#fef9c3" stroke="#f59e0b" stroke-width="2"/>
            <circle id="stPopK2" cx="282" cy="142" r="10" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
            <circle id="stPopK3" cx="322" cy="164" r="9" fill="#fef9c3" stroke="#f59e0b" stroke-width="2"/>
          </g>
        </g>
        <!-- Glass Shine + Cute Smiling Face on Machine -->
        <line x1="214" y1="114" x2="214" y2="236" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
        <!-- Machine Red Roof Lid (Rattles at 65%+, pops open at 100%!) -->
        <g id="stPopLid" transform="translate(280, 102)">
          <path d="M-92,0 L92,0 L76,-30 L-76,-30 Z" fill="#dc2626" stroke="#fde047" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="0" cy="-36" r="10" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <text x="0" y="-8" text-anchor="middle" font-size="15" font-weight="900" fill="#fef08a">POPCORN</text>
        </g>
        <!-- Movie Night Fountain Burst -->
        <g id="stPopBurst" opacity="0">
          <text x="280" y="64" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047" stroke="#991b1b" stroke-width="4" paint-order="stroke">פופ-פופ! מסיבת סרט!! 🍿🎉</text>
          <text class="dance-note n1" x="155" y="130" font-size="28">🍿</text>
          <text class="dance-note n2" x="405" y="128" font-size="28">🍿</text>
          <text class="dance-note n3" x="280" y="106" font-size="26">⭐</text>
        </g>
      `,
      update(p, running, finished) {
        const pile = document.getElementById('stPopPile');
        const kernels = document.getElementById('stPopKernels');
        const k1 = document.getElementById('stPopK1');
        const k2 = document.getElementById('stPopK2');
        const k3 = document.getElementById('stPopK3');
        const lid = document.getElementById('stPopLid');
        const burst = document.getElementById('stPopBurst');
        const done = finished || p >= 1;

        const pileY = 146 * (1 - p);
        pile.setAttribute('transform', `translate(0, ${pileY.toFixed(1)})`);
        kernels.setAttribute('opacity', running && p > 0 && !done ? '1' : '0');
        if (running && !done) {
          k1.setAttribute('cy', String((130 + Math.abs(Math.sin(p * 38)) * 50).toFixed(1)));
          k2.setAttribute('cy', String((118 + Math.abs(Math.cos(p * 44)) * 55).toFixed(1)));
          k3.setAttribute('cy', String((132 + Math.abs(Math.sin(p * 52 + 1)) * 48).toFixed(1)));
        }
        if (done) {
          lid.setAttribute('transform', 'translate(310, 74) rotate(24)');
        } else if (running && p >= 0.65) {
          const j = Math.sin(p * 95) * 6;
          lid.setAttribute('transform', `translate(280, ${(102 - Math.abs(j)).toFixed(1)}) rotate(${(j * 0.7).toFixed(1)})`);
        } else {
          lid.setAttribute('transform', 'translate(280, 102)');
        }
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🍿🎉 פופ!! הפופקורן מוכן למסיבת סרט!', speech: 'וואווו!! המכסה קפץ והפופקורן החם מוכן לכולם!! 🍿🎬🎉', phrase: 'מסיבת פופקורן וסרט! 🍿⭐' };
        if (p >= 0.72) return { badge: '🫣 המכסה רועד — עוד שנייה מתפרץ!!', speech: 'פופ פופ פופ!! המכסה קופץ!! מהררר!! 🍿😱', phrase: 'זריזזז! המכונה מלאה עד הגג! 🍿' };
        if (p >= 0.35) return { badge: '🍿 הפופקורן ממלא את הזכוכית — זריז!', speech: 'איזה קצב!! הפופקורן קופץ וממלא הכול! מהר!! 🍿💨', phrase: 'זריזזז! כבר חצי מכונה מלאה בפופקורן! 🍿' };
        if (p > 0) return { badge: '🍿 גרעינים מתחילים לקפוץ!', speech: 'פופ! פופ! הפופקורן מתחיל להתפוצץ! תזדרזו!! 🍿', phrase: 'מהר מהר! המכונה מתחממת! 🍿' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 14. 🛁 Overflowing Bubble Bath -> Cute Ducky Surfs Rainbow Bubble Cloud! */
    {
      id: 'bath',
      icon: '🛁',
      tabLabel: '🛁 אמבטיית הקצף',
      cardTitle: 'אמבטיית הקצף!',
      cardDesc: 'הקצף באמבטיה עולה ועולה עם הברווזון — זריז לפני שיגלוש!',
      cardClass: 'card-bath',
      musicOption: '🛁 אמבטיית הקצף — מנגינת קצף ושכשוך',
      celebrationEmoji: '🦆',
      celebrationSummary: 'איזה כיף! הברווזון קיבל כתר קצף וגולש על ענן בועות!',
      sfx: 'sparkle',
      initialBadge: '🛁 הברז פתוח והקצף עולה — זריז!',
      initialSpeech: 'קוואק קוואק!! הקצף ממלא את כל האמבטיה! זריזזז!! 🦆🫧',
      initialPhrase: 'מהר! תספיקו לפני שהקצף יגלוש מעל האמבטיה! 🛁🫧',
      svg: `
        <rect x="0" y="0" width="560" height="288" fill="#e0f2fe"/>
        <!-- Cute Bathroom Tiles Grid -->
        <line x1="0" y1="90" x2="560" y2="90" stroke="#bae6fd" stroke-width="2"/>
        <line x1="0" y1="180" x2="560" y2="180" stroke="#bae6fd" stroke-width="2"/>
        <rect x="0" y="284" width="560" height="56" fill="#93c5fd"/>
        <!-- Silver Faucet & Water Stream on Right -->
        <path d="M430,224 L430,176 Q430,154 404,154 L392,154" fill="none" stroke="#94a3b8" stroke-width="12" stroke-linecap="round"/>
        <path id="stBathWater" d="M392,160 L392,226" stroke="#38bdf8" stroke-width="8" stroke-dasharray="10 6" stroke-linecap="round" opacity="0.8"/>
        <!-- Rising Fluffy Foam Cloud (lifts smoothly from y=248 up to y=164!) -->
        <g id="stBathFoam" transform="translate(280, 248)">
          <circle cx="-102" cy="0" r="28" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
          <circle cx="-58" cy="-12" r="36" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
          <circle cx="0" cy="-16" r="42" fill="#ffffff" stroke="#fbcfe8" stroke-width="2"/>
          <circle cx="58" cy="-12" r="36" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
          <circle cx="102" cy="0" r="28" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
          <rect x="-126" y="0" width="252" height="60" fill="#ffffff"/>
        </g>
        <!-- Cute Yellow Rubber Ducky Riding On Top of the Foam! -->
        <g id="stBathDuck" transform="translate(280, 224)">
          <g id="stBathDuckAnim" class="roof-guy-anim">
            <ellipse cx="0" cy="-14" rx="28" ry="18" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
            <path d="M-24,-18 Q-36,-28 -28,-12 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
            <circle cx="14" cy="-34" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
            <!-- Orange Beak & Cute Face -->
            <ellipse cx="32" cy="-32" rx="9" ry="5" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
            <circle cx="19" cy="-37" r="3" fill="#1e1b4b"/>
            <circle cx="18" cy="-38" r="1" fill="#ffffff"/>
            <ellipse cx="14" cy="-30" rx="3.5" ry="2" fill="#ff8fab" opacity="0.7"/>
            <!-- Bubble Crown Revealed at Finish! -->
            <text id="stBathCrown" x="14" y="-52" text-anchor="middle" font-size="22" opacity="0">👑</text>
          </g>
        </g>
        <!-- Front Bathtub Body (Drawn IN FRONT of bottom foam!) -->
        <g transform="translate(280, 294)">
          <ellipse cx="-102" cy="-4" rx="14" ry="8" fill="#f59e0b"/>
          <ellipse cx="102" cy="-4" rx="14" ry="8" fill="#f59e0b"/>
          <path d="M-142,-78 L142,-78 L128,-16 Q124,-4 104,-4 L-104,-4 Q-124,-4 -128,-16 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="4"/>
          <rect x="-150" y="-86" width="300" height="14" rx="7" fill="#f8fafc" stroke="#38bdf8" stroke-width="3.5"/>
        </g>
        <g id="stBathBurst" opacity="0">
          <text x="280" y="76" text-anchor="middle" font-size="25" font-weight="900" fill="#0284c7" stroke="#ffffff" stroke-width="4" paint-order="stroke">מלך הקצף!! 🦆👑🫧</text>
          <text class="dance-note n1" x="140" y="132" font-size="26">🫧</text>
          <text class="dance-note n2" x="415" y="132" font-size="26">🫧</text>
          <text class="dance-note n3" x="280" y="108" font-size="24">🌈</text>
        </g>
      `,
      update(p, running, finished) {
        const foam = document.getElementById('stBathFoam');
        const duck = document.getElementById('stBathDuck');
        const duckAnim = document.getElementById('stBathDuckAnim');
        const crown = document.getElementById('stBathCrown');
        const water = document.getElementById('stBathWater');
        const burst = document.getElementById('stBathBurst');
        const done = finished || p >= 1;

        const fy = 248 - p * 82;
        const bob = running && !done ? Math.sin(p * Math.PI * 16) * 4 : 0;
        foam.setAttribute('transform', `translate(280, ${fy.toFixed(1)}) scale(${(1 + p * 0.14).toFixed(3)})`);
        duck.setAttribute('transform', `translate(${(280 + (running && !done ? Math.cos(p * 18) * 10 : 0)).toFixed(1)}, ${(fy - 22 + bob).toFixed(1)})`);
        duckAnim.classList.toggle('wobbling', running && p > 0 && !done);
        duckAnim.classList.toggle('dancing', done);
        water.setAttribute('opacity', running && !done ? '0.9' : '0.2');
        crown.setAttribute('opacity', done ? '1' : '0');
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🦆👑 יש! הברווזון הפך למלך ענן הקצף!', speech: 'קוואק!! קיבלתי כתר קצף ואני גולש על ענן בועות!! 🦆👑🫧', phrase: 'מסיבת בועות וקצף צבעוני! 🛁🌈' };
        if (p >= 0.72) return { badge: '🫧 הקצף כבר הר ענק — עוד שנייה גולש!!', speech: 'וואווו!! אני ממש גבוה על הר של קצף!! זריזזז!! 🦆🫧', phrase: 'זריזזז! הקצף עומד לגלוש מהאמבטיה! 🫧' };
        if (p >= 0.35) return { badge: '🛁 הקצף עולה ומרים את הברווזון!', speech: 'הי הי! הקצף מרים אותי גבוה יותר! מהר!! 🦆🫧', phrase: 'זריזזז! האמבטיה כבר מלאה בקצף! 🛁' };
        if (p > 0) return { badge: '💧 המים זורמים והקצף גדל!', speech: 'שכשוך! הקצף מתחיל לעלות באמבטיה! 🦆', phrase: 'מהר מהר! הקצף מתחיל למלא את האמבטיה! 🛁' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 15. 🌋 Candy Volcano -> Rumbling Cutaway Tube Erupts Lollipops & Donuts! */
    {
      id: 'volcano',
      icon: '🌋',
      tabLabel: '🌋 הר הגעש המתוק',
      cardTitle: 'הר הגעש של הסוכריות!',
      cardDesc: 'הר הגעש רועד ועומד להתפרץ — אבל איזו הפתעה מתוקה תצא ממנו?!',
      cardClass: 'card-volcano',
      musicOption: '🌋 הר הגעש המתוק — מנגינת הר געש מתוקה',
      celebrationEmoji: '🍭',
      celebrationSummary: 'בום מתוק!! במקום לבה יצאו סוכריות, דונאטס וכוכבי קשת!',
      sfx: 'sparkle',
      initialBadge: '🌋 הלחץ עולה בתוך הר הגעש — זריז!',
      initialSpeech: 'רררר... הר הגעש מתחיל לרעוד!! תזדרזו לפני שיתפרץ!! 🌋😱',
      initialPhrase: 'מהר! תספיקו לפני שהר הגעש יתפרץ! 🌋',
      svg: `
        <defs>
          <linearGradient id="cVolSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#f97316"/><stop offset="60%" stop-color="#fde68a"/><stop offset="100%" stop-color="#fed7aa"/>
          </linearGradient>
          <clipPath id="stVolTubeClip">
            <rect x="256" y="138" width="48" height="162" rx="18"/>
          </clipPath>
        </defs>
        <rect x="0" y="0" width="560" height="292" fill="url(#cVolSky)"/>
        <rect x="0" y="286" width="560" height="54" fill="#4ade80"/>
        <!-- Cartoon Rumbling Volcano with Cutaway Pressure Tube! -->
        <g id="stVolMountain" transform="translate(280, 294)">
          <g id="stVolAnim">
            <path d="M-158,0 L-44,-158 L44,-158 L158,0 Z" fill="#7c2d12" stroke="#431407" stroke-width="4" stroke-linejoin="round"/>
            <!-- Frosting Snow/Crater Rim -->
            <path d="M-48,-154 Q-26,-132 0,-152 Q26,-132 48,-154 L44,-158 L-44,-158 Z" fill="#fb923c"/>
            <ellipse cx="0" cy="-158" rx="44" ry="10" fill="#431407" stroke="#f97316" stroke-width="3"/>
            <!-- Cutaway Meter Window Showing Rising Rainbow Pressure! -->
            <rect x="-24" y="-154" width="48" height="148" rx="18" fill="#1e1b4b" stroke="#fde047" stroke-width="3.5"/>
          </g>
        </g>
        <!-- Rising Rainbow Candy-Magma Inside Tube -->
        <g clip-path="url(#stVolTubeClip)">
          <rect id="stVolFill" x="256" y="294" width="48" height="162" fill="#ec4899"/>
          <rect id="stVolFillGlow" x="266" y="294" width="12" height="162" fill="#fde047" opacity="0.65"/>
        </g>
        <!-- Sweet Candy Eruption Fountain at 100%! -->
        <g id="stVolBurst" opacity="0">
          <text x="280" y="64" text-anchor="middle" font-size="25" font-weight="900" fill="#db2777" stroke="#ffffff" stroke-width="4" paint-order="stroke">התפרצות סוכריות!! 🍭🍩🎉</text>
          <text class="dance-note n1" x="176" y="128" font-size="30">🍭</text>
          <text class="dance-note n2" x="268" y="106" font-size="30">🍩</text>
          <text class="dance-note n3" x="364" y="128" font-size="30">🍬</text>
          <text class="dance-note n1" x="220" y="168" font-size="26">⭐</text>
          <text class="dance-note n2" x="336" y="168" font-size="26">🧁</text>
        </g>
      `,
      update(p, running, finished) {
        const fill = document.getElementById('stVolFill');
        const glow = document.getElementById('stVolFillGlow');
        const anim = document.getElementById('stVolAnim');
        const burst = document.getElementById('stVolBurst');
        const done = finished || p >= 1;

        const fy = 294 - p * 156;
        fill.setAttribute('y', fy.toFixed(1));
        glow.setAttribute('y', fy.toFixed(1));
        const col = p > 0.7 ? '#f43f5e' : p > 0.35 ? '#ec4899' : '#a855f7';
        fill.setAttribute('fill', col);
        anim.classList.toggle('bubble-tremble', running && p >= 0.58 && !done);
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🍭🍩 הפתעה! הר הגעש התפרץ בסוכריות!!', speech: 'חחח!! זאת לא לבה — זאת מזרקת סוכריות ודונאטס!! 🍭🍩🎉', phrase: 'מסיבת ממתקים מהר הגעש המתוק! 🍭✨' };
        if (p >= 0.72) return { badge: '🫣 הר הגעש רועד חזק — עוד שנייה בום!!', speech: 'רררר!! המד כבר למעלה!! מהר לפני שיתפרץ!! 🌋😱', phrase: 'זריזזז! הר הגעש עומד להתפרץ!! 🌋' };
        if (p >= 0.35) return { badge: '🌋 הלחץ כבר עבר את החצי — מהר!', speech: 'בום-בום! משהו צבעוני עולה בתוך הר הגעש!! זריז! 🌋', phrase: 'זריזזז! הצבע עולה בתוך הר הגעש! 🌋' };
        if (p > 0) return { badge: '🌋 הר הגעש מתעורר...', speech: 'שומעים רעש מבפנים? הר הגעש מתחיל להתמלא! 🌋', phrase: 'מהר מהר! הר הגעש מתמלא! 🌋' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 16. 🥚 Hatching Dino Egg (Non-Rush: Pure Wonder & Curiosity!) */
    {
      id: 'egg',
      icon: '🥚',
      tabLabel: '🥚 ביצת הדינוזאור',
      cardTitle: 'ביצת הדינוזאור הבוקעת!',
      cardDesc: 'מי מסתתר בתוך הביצה? סדקים נפתחים לאט עד שדינוזאור תינוק בוקע!',
      cardClass: 'card-egg',
      musicOption: '🥚 ביצת הדינוזאור — מנגינת סקרנות קסומה',
      celebrationEmoji: '🦖',
      celebrationSummary: 'שלום עולם! דינוזאור תינוק חמוד בקע מהביצה!',
      sfx: 'sparkle',
      initialBadge: '🥚 ביצה מסתורית נחה בקן...',
      initialSpeech: 'ששש... מי ישן בתוך הביצה המנוקדת הזאת? ✨🥚',
      initialPhrase: 'חכו בסבלנות — בקרוב נגלה מי יבקע מהביצה! 🥚✨',
      svg: `
        <defs>
          <linearGradient id="eggSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#fef9c3"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="284" fill="url(#eggSkyG)"/>
        <circle cx="88" cy="60" r="28" fill="#fde047"/>
        <rect x="0" y="278" width="560" height="62" fill="#86efac"/>
        <!-- Cozy Nest Back -->
        <ellipse cx="280" cy="284" rx="112" ry="26" fill="#92400e" stroke="#78350f" stroke-width="3"/>
        <!-- Baby Green Dino (Hidden Inside Egg, Pops Out Smiling at 100%!) -->
        <g id="stEggDino" transform="translate(280, 270) scale(0.35)" opacity="0">
          <g id="stEggDinoAnim" class="roof-guy-anim">
            <!-- Cute Dino Spikes & Body -->
            <ellipse cx="0" cy="-36" rx="34" ry="38" fill="#4ade80" stroke="#15803d" stroke-width="3"/>
            <ellipse cx="0" cy="-26" rx="20" ry="24" fill="#bbf7d0"/>
            <!-- Two Waving Little Dino Arms -->
            <line x1="-30" y1="-44" x2="-48" y2="-62" stroke="#4ade80" stroke-width="9" stroke-linecap="round"/>
            <line x1="30" y1="-44" x2="48" y2="-62" stroke="#4ade80" stroke-width="9" stroke-linecap="round"/>
            <!-- Head & Big Happy Eyes -->
            <circle cx="0" cy="-84" r="30" fill="#4ade80" stroke="#15803d" stroke-width="3"/>
            <circle cx="-11" cy="-88" r="5" fill="#1e1b4b"/><circle cx="11" cy="-88" r="5" fill="#1e1b4b"/>
            <circle cx="-12.5" cy="-90" r="1.8" fill="#ffffff"/><circle cx="9.5" cy="-90" r="1.8" fill="#ffffff"/>
            <ellipse cx="-18" cy="-79" rx="5" ry="3" fill="#ff8fab" opacity="0.7"/>
            <ellipse cx="18" cy="-79" rx="5" ry="3" fill="#ff8fab" opacity="0.7"/>
            <path d="M-11,-74 Q0,-63 11,-74 Z" fill="#ef4444"/>
            <!-- Birthday Party Hat! -->
            <polygon points="-16,-110 16,-110 0,-142" fill="#ec4899" stroke="#9d174d" stroke-width="2.5"/>
            <circle cx="0" cy="-145" r="6" fill="#fde047"/>
          </g>
        </g>
        <!-- Whole Spotted Egg (Wobbles & Cracks Progressively!) -->
        <g id="stEggShell" transform="translate(280, 278)">
          <g id="stEggAnim" class="roof-guy-anim">
            <!-- Bottom Half Shell -->
            <path d="M-58,-68 C-62,-16 -38,6 0,6 C38,6 62,-16 58,-68 L36,-58 L14,-74 L-8,-56 L-34,-74 Z" fill="#fef3c7" stroke="#d97706" stroke-width="3.2" stroke-linejoin="round"/>
            <circle cx="-26" cy="-28" r="10" fill="#38bdf8" opacity="0.75"/>
            <circle cx="24" cy="-22" r="12" fill="#f472b6" opacity="0.7"/>
            <!-- Top Half Shell (Lifts Off When Hatched!) -->
            <g id="stEggTop">
              <path d="M-58,-68 C-54,-128 -26,-162 0,-162 C26,-162 54,-128 58,-68 L36,-58 L14,-74 L-8,-56 L-34,-74 Z" fill="#fef3c7" stroke="#d97706" stroke-width="3.2" stroke-linejoin="round"/>
              <circle cx="0" cy="-126" r="13" fill="#a855f7" opacity="0.65"/>
              <circle cx="-26" cy="-94" r="9" fill="#4ade80" opacity="0.75"/>
              <circle cx="28" cy="-98" r="10" fill="#fb923c" opacity="0.75"/>
            </g>
            <!-- Progressive Cracks & Glowing Peek-a-Boo! -->
            <path id="stEggCrack1" d="M-34,-74 L-8,-56 L14,-74" fill="none" stroke="#78350f" stroke-width="3.5" opacity="0"/>
            <path id="stEggCrack2" d="M-58,-68 L-34,-74 L-8,-56 L14,-74 L36,-58 L58,-68" fill="none" stroke="#f59e0b" stroke-width="5" opacity="0"/>
            <g id="stEggPeekEyes" opacity="0">
              <circle cx="-11" cy="-66" r="4.5" fill="#1e1b4b"/><circle cx="11" cy="-66" r="4.5" fill="#1e1b4b"/>
              <circle cx="-12" cy="-67.5" r="1.5" fill="#ffffff"/><circle cx="10" cy="-67.5" r="1.5" fill="#ffffff"/>
            </g>
          </g>
        </g>
        <!-- Cozy Nest Front Rim -->
        <path d="M168,284 Q280,318 392,284 Q280,298 168,284 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>
        <g id="stEggBurst" opacity="0">
          <text x="280" y="76" text-anchor="middle" font-size="25" font-weight="900" fill="#15803d" stroke="#ffffff" stroke-width="4" paint-order="stroke">שלום! נולד דינוזאור תינוק!! 🦖🎉</text>
          <text class="dance-note n1" x="148" y="136" font-size="26">✨</text>
          <text class="dance-note n2" x="412" y="136" font-size="26">🎉</text>
        </g>
      `,
      update(p, running, finished) {
        const anim = document.getElementById('stEggAnim');
        const top = document.getElementById('stEggTop');
        const c1 = document.getElementById('stEggCrack1');
        const c2 = document.getElementById('stEggCrack2');
        const peek = document.getElementById('stEggPeekEyes');
        const dino = document.getElementById('stEggDino');
        const dinoAnim = document.getElementById('stEggDinoAnim');
        const burst = document.getElementById('stEggBurst');
        const done = finished || p >= 1;

        anim.classList.toggle('wobbling', running && p >= 0.15 && !done);
        c1.setAttribute('opacity', p >= 0.3 && !done ? '1' : '0');
        c2.setAttribute('opacity', p >= 0.62 && !done ? '1' : '0');
        peek.setAttribute('opacity', p >= 0.78 && !done ? '1' : '0');

        if (done) {
          top.setAttribute('transform', 'translate(76, -54) rotate(36)');
          dino.setAttribute('transform', 'translate(280, 266) scale(1)');
          dino.setAttribute('opacity', '1');
        } else if (p >= 0.78) {
          const lift = (p - 0.78) / 0.22;
          top.setAttribute('transform', `translate(0, ${(-lift * 16).toFixed(1)}) rotate(${(lift * 8).toFixed(1)})`);
          dino.setAttribute('opacity', '0');
        } else {
          top.setAttribute('transform', 'translate(0, 0)');
          dino.setAttribute('opacity', '0');
        }
        dinoAnim.classList.toggle('dancing', done);
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🦖🎉 יש!! הדינוזאור התינוק בקע מהביצה!', speech: 'שלום חברים!! אני דינוזאור תינוק! בואו נשחק! 🦖🥳', phrase: 'איזו הפתעה מתוקה! הדינוזאור הקטן בקע! 🦖✨' };
        if (p >= 0.78) return { badge: '👀 וואו!! זוג עיניים מציץ מתוך הביצה!', speech: 'קוקו!! מישהו קטן מציץ מהסדק!! עוד רגע בוקע! 👀🥚', phrase: 'עוד רגע הביצה נפתחת לגמרי!! ✨' };
        if (p >= 0.55) return { badge: '✨ אור זהוב בוקע מהסדקים!', speech: 'קראק! קראק! הביצה זזה וזוהרת!! ✨🥚', phrase: 'הביצה מתנדנדת — מישהו רוצה לצאת! 🥚' };
        if (p >= 0.25) return { badge: '🥚 הופיע סדק ראשון בביצה!', speech: 'טוק טוק! מישהו דופק מתוך הביצה... 🥚✨', phrase: 'סדק ראשון הופיע! איזה מסקרן! 🥚' };
        if (p > 0) return { badge: '🥚 הביצה מתחילה להתנדנד בעדינות...', speech: 'אופס! הביצה זזה טיפה... מי בפנים? 🥚', phrase: 'הביצה מתחממת בקן הנעים... 🥚✨' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 17. 🎨 Artist Cat Painting a Magical Rainbow Picture (Non-Rush: Creative Art!) */
    {
      id: 'painter',
      icon: '🎨',
      tabLabel: '🎨 החתול הצייר',
      cardTitle: 'החתול הצייר!',
      cardDesc: 'חתול צייר מתוק מצייר ציור קסום צעד אחרי צעד עד שהתמונה מושלמת!',
      cardClass: 'card-painter',
      musicOption: '🎨 החתול הצייר — מנגינת ציור שמחה ועדינה',
      celebrationEmoji: '🎨',
      celebrationSummary: 'יצירת מופת! החתול הצייר סיים את ציור הקשת הקסום!',
      sfx: 'sparkle',
      initialBadge: '🎨 בד ציור לבן מוכן לציור!',
      initialSpeech: 'מיאו! בואו נצייר יחד ציור קסום עד שהזמן יסתיים! 🎨🐱',
      initialPhrase: 'צפו בחתול הצייר מצייר תמונה צבעונית צעד אחרי צעד! 🎨',
      svg: `
        <defs>
          <clipPath id="stPaintCanvasClip">
            <rect x="206" y="76" width="230" height="164" rx="6"/>
          </clipPath>
        </defs>
        <rect x="0" y="0" width="560" height="286" fill="#fef3c7"/>
        <rect x="0" y="280" width="560" height="60" fill="#fde68a"/>
        <!-- Wooden Artist Easel -->
        <line x1="255" y1="240" x2="225" y2="314" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
        <line x1="387" y1="240" x2="417" y2="314" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
        <line x1="321" y1="54" x2="321" y2="296" stroke="#b45309" stroke-width="9" stroke-linecap="round"/>
        <!-- Blank White Canvas Frame -->
        <rect x="198" y="68" width="246" height="180" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="6"/>
        <!-- Progressive Layers Painted Live Inside the Canvas! -->
        <g clip-path="url(#stPaintCanvasClip)">
          <rect id="stPaintSky" x="206" y="76" width="230" height="164" fill="#7dd3fc" opacity="0"/>
          <g id="stPaintClouds" opacity="0" fill="#ffffff">
            <ellipse cx="256" cy="112" rx="24" ry="12"/><ellipse cx="274" cy="108" rx="18" ry="11"/>
            <ellipse cx="382" cy="118" rx="22" ry="11"/>
          </g>
          <g id="stPaintHills" opacity="0">
            <path d="M206,240 Q275,176 346,240 Z" fill="#4ade80"/>
            <path d="M286,240 Q368,168 436,240 Z" fill="#22c55e"/>
          </g>
          <g id="stPaintSun" opacity="0">
            <circle cx="400" cy="108" r="20" fill="#fde047" stroke="#f59e0b" stroke-width="2.5"/>
          </g>
          <g id="stPaintRainbow" opacity="0" fill="none" stroke-width="9">
            <path d="M232,226 A92,86 0 0,1 410,226" stroke="#ff5e7e"/>
            <path d="M241,226 A83,77 0 0,1 401,226" stroke="#fde047"/>
            <path d="M250,226 A74,68 0 0,1 392,226" stroke="#4ade80"/>
            <path d="M259,226 A65,59 0 0,1 383,226" stroke="#38bdf8"/>
            <path d="M268,226 A56,50 0 0,1 374,226" stroke="#a855f7"/>
          </g>
          <g id="stPaintDetails" opacity="0">
            <text x="236" y="226" font-size="22">🌷</text>
            <text x="310" y="224" font-size="22">🏡</text>
            <text x="386" y="226" font-size="22">🌻</text>
            <text x="296" y="138" font-size="20">🦋</text>
          </g>
        </g>
        <!-- Cute Orange Tabby Artist Cat (Left x=122) with Beret, Palette & Moving Brush! -->
        <g id="stPaintCat" transform="translate(122, 294)">
          <g id="stPaintCatAnim" class="roof-guy-anim">
            <!-- Tail -->
            <path d="M-24,-18 Q-54,-30 -44,-54" fill="none" stroke="#fb923c" stroke-width="9" stroke-linecap="round"/>
            <!-- Cat Legs & Paws -->
            <line x1="-10" y1="-12" x2="-11" y2="2" stroke="#fb923c" stroke-width="8" stroke-linecap="round"/>
            <line x1="10" y1="-12" x2="11" y2="2" stroke="#fb923c" stroke-width="8" stroke-linecap="round"/>
            <ellipse cx="-12" cy="4" rx="7.5" ry="4" fill="#fed7aa" stroke="#c2410c" stroke-width="1.6"/>
            <ellipse cx="12" cy="4" rx="7.5" ry="4" fill="#fed7aa" stroke="#c2410c" stroke-width="1.6"/>
            <!-- Body & Artist Smock -->
            <ellipse cx="0" cy="-34" rx="24" ry="30" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
            <!-- Left Arm Holding Paint Palette -->
            <line x1="-18" y1="-44" x2="-38" y2="-32" stroke="#fb923c" stroke-width="7" stroke-linecap="round"/>
            <ellipse cx="-44" cy="-28" rx="16" ry="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
            <circle cx="-49" cy="-30" r="3" fill="#ef4444"/><circle cx="-42" cy="-25" r="3" fill="#38bdf8"/><circle cx="-36" cy="-30" r="3" fill="#4ade80"/>
            <!-- Right Arm Holding Paintbrush -->
            <g id="stPaintBrushArm">
              <line x1="18" y1="-44" x2="54" y2="-66" stroke="#fb923c" stroke-width="7" stroke-linecap="round"/>
              <line x1="54" y1="-66" x2="86" y2="-88" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
              <ellipse cx="89" cy="-90" rx="6" ry="4" fill="#ec4899"/>
            </g>
            <!-- Cat Head + Ears + French Beret + Cute Smiling Face! -->
            <polygon points="-20,-86 -10,-106 0,-88" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
            <polygon points="20,-86 10,-106 0,-88" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
            <circle cx="0" cy="-76" r="22" fill="#fb923c" stroke="#c2410c" stroke-width="2.4"/>
            <ellipse cx="-4" cy="-96" rx="22" ry="9" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
            <circle cx="-4" cy="-106" r="3.5" fill="#991b1b"/>
            <circle cx="-8" cy="-77" r="3" fill="#1e1b4b"/><circle cx="8" cy="-77" r="3" fill="#1e1b4b"/>
            <polygon points="-3,-71 3,-71 0,-67" fill="#ec4899"/>
            <path d="M-7,-65 Q0,-59 7,-65" fill="none" stroke="#7c2d12" stroke-width="2.2" stroke-linecap="round"/>
          </g>
        </g>
        <g id="stPaintBurst" opacity="0">
          <text x="321" y="54" text-anchor="middle" font-size="23" font-weight="900" fill="#7c3aed" stroke="#ffffff" stroke-width="4" paint-order="stroke">יצירת מופת!! 🎨🌈✨</text>
          <text class="dance-note n1" x="176" y="96" font-size="24">✨</text>
          <text class="dance-note n2" x="462" y="96" font-size="24">⭐</text>
        </g>
      `,
      update(p, running, finished) {
        const sky = document.getElementById('stPaintSky');
        const clouds = document.getElementById('stPaintClouds');
        const hills = document.getElementById('stPaintHills');
        const sun = document.getElementById('stPaintSun');
        const rainbow = document.getElementById('stPaintRainbow');
        const details = document.getElementById('stPaintDetails');
        const arm = document.getElementById('stPaintBrushArm');
        const catAnim = document.getElementById('stPaintCatAnim');
        const burst = document.getElementById('stPaintBurst');
        const done = finished || p >= 1;

        sky.setAttribute('opacity', clamp01(p / 0.18).toFixed(2));
        clouds.setAttribute('opacity', clamp01((p - 0.16) / 0.16).toFixed(2));
        hills.setAttribute('opacity', clamp01((p - 0.30) / 0.18).toFixed(2));
        sun.setAttribute('opacity', clamp01((p - 0.46) / 0.16).toFixed(2));
        rainbow.setAttribute('opacity', clamp01((p - 0.62) / 0.20).toFixed(2));
        details.setAttribute('opacity', clamp01((p - 0.80) / 0.18).toFixed(2));

        const brushSwish = running && !done ? Math.sin(p * Math.PI * 24) * 14 : 0;
        arm.setAttribute('transform', `translate(0, ${brushSwish.toFixed(1)})`);
        catAnim.classList.toggle('dancing', done);
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '🎨🌈 יצירת המופת הושלמה!', speech: 'מיאווו!! הציור שלנו יצא מושלם וצבעוני!! 🎨✨', phrase: 'כל הכבוד! החתול הצייר סיים את הציור! 🎨🌈' };
        if (p >= 0.80) return { badge: '🌷 מוסיפים פרחים, בית ופרפרים...', speech: 'עוד נגיעה קטנה של פרחים ופרפרים... 🎨🦋', phrase: 'הציור כבר כמעט מוכן לתערוכה! 🎨' };
        if (p >= 0.60) return { badge: '🌈 מציירים קשת בענן צבעונית!', speech: 'עכשיו קשת ענקית בכל הצבעים!! 🌈🎨', phrase: 'איזו קשת יפה נצבעת על הבד! 🌈' };
        if (p >= 0.35) return { badge: '⛰️ צובעים גבעות ירוקות ושמש!', speech: 'ירוק לדשא וצהוב לשמש המחייכת! ☀️🎨', phrase: 'הציור מתמלא בצבעים שמחים! ☀️' };
        if (p > 0) return { badge: '🖌️ צובעים שמיים כחולים ועננים!', speech: 'מתחילים בשמיים כחולים ועננים רכים! 🖌️☁️', phrase: 'החתול הצייר התחיל לצייר! 🎨' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 18. 🏮 Magical Fireflies Jar (Non-Rush: Peaceful Enchanting Twilight!) */
    {
      id: 'fireflies',
      icon: '🏮',
      tabLabel: '✨ צנצנת הגחליליות',
      cardTitle: 'צנצנת הגחליליות!',
      cardDesc: 'גחליליות זוהרות מתאספות בצנצנת ביער קסום עד לריקוד כוכבים בשמיים!',
      cardClass: 'card-fireflies',
      musicOption: '✨ צנצנת הגחליליות — מנגינת לילה רגועה וקסומה',
      celebrationEmoji: '✨',
      celebrationSummary: 'איזה קסם! כל הגחליליות יצאו לריקוד כוכבים זוהר בשמיים!',
      sfx: 'sparkle',
      initialBadge: '🌙 יער שקט ורגוע — מחכים לגחליליות...',
      initialSpeech: 'ששש... בואו נראה את הגחליליות מאירות את הצנצנת הקסומה ✨🌙',
      initialPhrase: 'רגוע וקסום — הגחליליות הזוהרות מתקרבות אחת אחת ✨',
      svg: `
        <defs>
          <linearGradient id="ffSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0f172a"/><stop offset="65%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#312e81"/>
          </linearGradient>
          <radialGradient id="ffGlowG" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
            <stop offset="55%" stop-color="#fde047" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="560" height="290" fill="url(#ffSkyG)"/>
        <!-- Crescent Moon & Twinkling Constellations -->
        <text x="468" y="64" font-size="34">🌙</text>
        <g id="stFfStars" opacity="0.25" fill="#fef08a">
          <circle cx="88" cy="54" r="3"/><circle cx="148" cy="86" r="2.5"/><circle cx="218" cy="48" r="3"/>
          <circle cx="348" cy="62" r="2.8"/><circle cx="412" cy="96" r="2.5"/><circle cx="118" cy="126" r="2.2"/>
        </g>
        <!-- Forest Silhouettes & Cute Owl Perched on Tree Branch -->
        <polygon points="0,290 54,154 108,290" fill="#1e293b"/>
        <polygon points="452,290 506,148 560,290" fill="#1e293b"/>
        <line x1="48" y1="208" x2="106" y2="206" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
        <text x="80" y="204" text-anchor="middle" font-size="28">🦉</text>
        <rect x="0" y="284" width="560" height="56" fill="#14532d"/>
        <!-- Soft Golden Aura Behind Jar (Grows Brighter With Time!) -->
        <circle id="stFfAura" cx="280" cy="212" r="96" fill="url(#ffGlowG)" opacity="0.1"/>
        <!-- Glass Mason Jar -->
        <rect x="224" y="142" width="112" height="146" rx="22" fill="#e0f2fe" fill-opacity="0.18" stroke="#93c5fd" stroke-width="3.5"/>
        <line x1="240" y1="160" x2="240" y2="268" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
        <!-- Wooden Jar Lid (Opens Gently at 100%!) -->
        <g id="stFfLid" transform="translate(280, 140)">
          <rect x="-46" y="-12" width="92" height="16" rx="6" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
        </g>
        <!-- 8 Glowing Fireflies That Gather Inside the Jar, Then Dance Across the Sky! -->
        <g id="stFfGroup">
          <g id="stFf0" transform="translate(80, 180)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
          <g id="stFf1" transform="translate(480, 170)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
          <g id="stFf2" transform="translate(95, 110)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
          <g id="stFf3" transform="translate(450, 115)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
          <g id="stFf4" transform="translate(140, 230)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
          <g id="stFf5" transform="translate(430, 235)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
          <g id="stFf6" transform="translate(160, 82)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
          <g id="stFf7" transform="translate(390, 82)"><circle r="12" fill="url(#ffGlowG)"/><circle r="4.5" fill="#fef08a"/></g>
        </g>
        <g id="stFfBurst" opacity="0">
          <text x="280" y="92" text-anchor="middle" font-size="24" font-weight="900" fill="#fef08a" stroke="#1e1b4b" stroke-width="4" paint-order="stroke">ריקוד הגחליליות!! ✨🌙</text>
        </g>
      `,
      update(p, running, finished) {
        const aura = document.getElementById('stFfAura');
        const stars = document.getElementById('stFfStars');
        const lid = document.getElementById('stFfLid');
        const burst = document.getElementById('stFfBurst');
        const done = finished || p >= 1;

        const starts = [
          [74, 180], [486, 170], [95, 110], [455, 115],
          [135, 232], [432, 235], [160, 82], [392, 82],
        ];
        const inside = [
          [252, 256], [306, 252], [278, 232], [250, 212],
          [308, 206], [278, 188], [260, 168], [300, 170],
        ];
        const skyDance = [
          [140, 128], [200, 108], [260, 122], [320, 106],
          [380, 126], [428, 144], [230, 152], [348, 152],
        ];

        for (let i = 0; i < 8; i++) {
          const el = document.getElementById(`stFf${i}`);
          if (!el) continue;
          const t0 = i * 0.1;
          const f = clamp01((p - t0) / 0.22);
          let fx, fy;
          if (done) {
            fx = skyDance[i][0];
            fy = skyDance[i][1];
          } else {
            fx = starts[i][0] + (inside[i][0] - starts[i][0]) * f + Math.sin(p * 18 + i) * 5;
            fy = starts[i][1] + (inside[i][1] - starts[i][1]) * f + Math.cos(p * 16 + i) * 4;
          }
          el.setAttribute('transform', `translate(${fx.toFixed(1)}, ${fy.toFixed(1)})`);
        }

        aura.setAttribute('opacity', (0.1 + p * 0.85).toFixed(2));
        stars.setAttribute('opacity', (0.25 + p * 0.75).toFixed(2));
        lid.setAttribute('transform', done ? 'translate(324, 118) rotate(28)' : 'translate(280, 140)');
        burst.setAttribute('opacity', done ? '1' : '0');

        if (done) return { badge: '✨🌙 הגחליליות רוקדות באור כוכבים!', speech: 'איזה קסם!! כל הגחליליות מאירות את כל היער והשמיים! ✨🌙', phrase: 'סיימתם בצורה קסומה ורגועה! ✨🌙' };
        if (p >= 0.70) return { badge: '✨ הצנצנת זוהרת כמו פנס קסם!', speech: 'וואו! הצנצנת כמעט מלאה באור זהוב וחמים... 🏮✨', phrase: 'עוד מעט המכסה ייפתח לריקוד הגחליליות! ✨' };
        if (p >= 0.35) return { badge: '🏮 חצי צנצנת מלאה בגחליליות זוהרות!', speech: 'איזה אור נעים... עוד גחליליות מגיעות מהיער ✨', phrase: 'הצנצנת מאירה יותר ויותר! 🏮✨' };
        if (p > 0) return { badge: '✨ גחליליות ראשונות מתקרבות לצנצנת...', speech: 'הנה הראשונות מגיעות ומנצנצות בשקט... ✨🌙', phrase: 'עוקבים ברוגע אחרי הגחליליות הזוהרות ✨' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 19. 🐧 Sliding Penguin on Iceberg -> Friendly Whale Rainbow Fountain Catch! */
    {
      id: 'penguin',
      icon: '🐧',
      tabLabel: '🐧 הפינגווין על הקרחון',
      cardTitle: 'הפינגווין על הקרחון!',
      cardDesc: 'מהר!! הפינגווין מחליק מהר במורד הקרחון אל המים!',
      cardClass: 'card-penguin',
      musicOption: '🐧 הפינגווין על הקרחון — מנגינת קוטב קופצנית',
      celebrationEmoji: '🐧',
      celebrationSummary: 'יששש! הלווייתן החמוד תפס את הפינגווין במזרקה של קשת!',
      sfx: 'boing',
      initialBadge: '🐧 הפינגווין בקצה המגלשה — זריז!',
      initialSpeech: 'אמאל׳ה!! אני מחליק מהר מדי על הקרחון!! מהררר!! 🐧❄️',
      initialPhrase: 'מהר! תספיקו לפני שהפינגווין יחליק למים! 🐧❄️',
      svg: `
        <defs>
          <linearGradient id="stPengSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0ea5e9"/><stop offset="60%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#e0f2fe"/>
          </linearGradient>
          <linearGradient id="stPengSeaG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="252" fill="url(#stPengSkyG)"/>
        <!-- Soft Aurora Ribbon & Snowflakes -->
        <path d="M20,56 Q160,18 310,58 T540,44" fill="none" stroke="#a7f3d0" stroke-width="14" opacity="0.45" stroke-linecap="round"/>
        <path d="M40,72 Q190,36 340,74 T540,60" fill="none" stroke="#f9a8d4" stroke-width="9" opacity="0.35" stroke-linecap="round"/>
        <text x="86" y="46" font-size="20">❄️</text><text x="456" y="48" font-size="20">❄️</text><text x="348" y="88" font-size="16">✨</text>
        <!-- Ocean -->
        <rect x="0" y="246" width="560" height="94" fill="url(#stPengSeaG)"/>
        <!-- Steep Snowy Iceberg Slide on Left -->
        <path d="M0,104 L118,104 Q210,126 286,246 L0,246 Z" fill="#ffffff" stroke="#7dd3fc" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M0,140 L92,140 Q168,158 232,246 L0,246 Z" fill="#e0f2fe" opacity="0.7"/>
        <!-- Sliding Cute Penguin (glides along iceberg -> lands on whale!) -->
        <g id="stPengPos" transform="translate(86, 102) rotate(12)">
          <g id="stPengAnim" class="roof-guy-anim">
            <!-- Body -->
            <ellipse cx="0" cy="-24" rx="22" ry="27" fill="#1e293b" stroke="#0f172a" stroke-width="2.4"/>
            <ellipse cx="3" cy="-21" rx="14" ry="20" fill="#ffffff"/>
            <!-- Cozy Red Scarf -->
            <rect x="-15" y="-42" width="30" height="7" rx="3.5" fill="#ef4444"/>
            <path d="M-12,-38 L-28,-30 L-22,-24 L-8,-33 Z" fill="#ef4444"/>
            <!-- Flippers -->
            <path d="M-18,-26 Q-34,-34 -30,-16 Q-22,-14 -16,-18 Z" fill="#1e293b"/>
            <path d="M18,-26 Q34,-34 30,-16 Q22,-14 16,-18 Z" fill="#1e293b"/>
            <!-- Head & Cute Eyes -->
            <circle cx="0" cy="-54" r="17" fill="#1e293b"/>
            <circle cx="-5" cy="-56" r="3.4" fill="#ffffff"/><circle cx="7" cy="-56" r="3.4" fill="#ffffff"/>
            <circle cx="-4.2" cy="-56" r="1.8" fill="#0f172a"/><circle cx="7.8" cy="-56" r="1.8" fill="#0f172a"/>
            <!-- Orange Beak -->
            <polygon id="stPengMouthW" points="0,-52 16,-48 0,-44" fill="#f97316"/>
            <path id="stPengMouthH" opacity="0" d="M-2,-52 L16,-48 L-2,-43 Z" fill="#fb923c"/>
            <!-- Feet -->
            <ellipse cx="-8" cy="2" rx="8" ry="4" fill="#f97316"/>
            <ellipse cx="8" cy="2" rx="8" ry="4" fill="#f97316"/>
          </g>
        </g>
        <!-- Surprise Smiling Blue Whale rising out of water at x=392! -->
        <g id="stPengWhale" transform="translate(392, 366)">
          <g id="stPengWhaleAnim" class="roof-guy-anim">
            <!-- Rainbow Water Spout -->
            <g id="stPengSpout" opacity="0">
              <path d="M-4,-64 Q-32,-128 -62,-104" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/>
              <path d="M4,-64 Q32,-128 62,-104" fill="none" stroke="#f472b6" stroke-width="8" stroke-linecap="round"/>
              <path d="M0,-66 L0,-122" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round"/>
            </g>
            <!-- Whale Tail -->
            <path d="M58,-22 Q96,-54 108,-30 Q92,-16 106,-2 Q86,-4 58,-12 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.8"/>
            <!-- Whale Body -->
            <ellipse cx="0" cy="-24" rx="74" ry="44" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
            <path d="M-66,-12 Q-20,22 44,4 Q-6,26 -62,8 Z" fill="#dbeafe"/>
            <!-- Cute Whale Eye & Giant Happy Smile -->
            <circle cx="-36" cy="-32" r="5" fill="#0f172a"/><circle cx="-37.5" cy="-33.5" r="1.8" fill="#ffffff"/>
            <ellipse cx="-26" cy="-22" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.7"/>
            <path d="M-64,-18 Q-42,-2 -18,-14" fill="none" stroke="#1e3a8a" stroke-width="3.2" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Front Ocean Waves -->
        <path d="M0,264 Q45,248 90,264 T180,264 T270,264 T360,264 T450,264 T560,264 L560,340 L0,340 Z" fill="#0ea5e9" opacity="0.62"/>
        <g id="stPengBurst" opacity="0">
          <text x="295" y="84" text-anchor="middle" font-size="24" font-weight="900" fill="#fde047" stroke="#0c4a6e" stroke-width="4" paint-order="stroke">הלווייתן תפס אותו! 🐧🐳🌈</text>
          <text class="dance-note n1" x="260" y="136" font-size="24">🌈</text>
          <text class="dance-note n2" x="486" y="132" font-size="24">🎉</text>
        </g>
      `,
      update(p, running, finished) {
        const peng = document.getElementById('stPengPos');
        const pengAnim = document.getElementById('stPengAnim');
        const mw = document.getElementById('stPengMouthW');
        const mh = document.getElementById('stPengMouthH');
        const whale = document.getElementById('stPengWhale');
        const whaleAnim = document.getElementById('stPengWhaleAnim');
        const spout = document.getElementById('stPengSpout');
        const burst = document.getElementById('stPengBurst');

        const isSaved = finished || p >= 1;
        let px = 86, py = 102, rot = 12;
        if (isSaved) {
          px = 392; py = 192; rot = 0;
        } else if (p < 0.84) {
          const t = p / 0.84;
          px = 86 + t * 204;
          py = 102 + Math.pow(t, 1.35) * 140;
          rot = 12 + t * 24;
        } else {
          const t = (p - 0.84) / 0.16;
          px = 290 + t * 102;
          py = 242 - Math.sin(t * Math.PI) * 74 - t * 50;
          rot = 36 * (1 - t);
        }
        peng.setAttribute('transform', `translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)})`);
        pengAnim.classList.toggle('wobbling', running && p > 0 && !isSaved);
        pengAnim.classList.toggle('dancing', isSaved);
        mw.setAttribute('opacity', isSaved ? '0' : '1');
        mh.setAttribute('opacity', isSaved ? '1' : '0');

        let wy = 366;
        if (p >= 0.96) wy = 264;
        else if (p >= 0.80) {
          const t = (p - 0.80) / 0.16;
          wy = 366 - (1 - Math.pow(1 - t, 3)) * 102;
        }
        whale.setAttribute('transform', `translate(392, ${wy.toFixed(1)})`);
        whaleAnim.classList.toggle('dancing', isSaved);
        spout.setAttribute('opacity', isSaved ? '1' : '0');
        burst.setAttribute('opacity', isSaved ? '1' : '0');

        if (isSaved) return { badge: '🐧🐳 יששש! הלווייתן תפס את הפינגווין!', speech: 'יששש!! הלווייתן החמוד תפס אותי במזרקה של קשת!! 🐧🐳🌈', phrase: 'מסיבת קשת על גב הלווייתן! 🐧🐳✨' };
        if (p >= 0.80) return { badge: '🐳 הפתעה! לווייתן ענק עולה מהמים לתפוס אותו!', speech: 'וואו!! לווייתן מחייך עולה מהמים לתפוס אותי!! 🐳✨', phrase: 'הנה הלווייתן מגיע לתפוס את הפינגווין! 🐳🌈' };
        if (p >= 0.5) return { badge: '😱 הפינגווין כבר כמעט בסוף הקרחון — מהר!!', speech: 'וווואווו!! אני מחליק סופר מהר!! עוד רגע המים!! זריז!! 🐧💨', phrase: 'זריזזז! הפינגווין כבר כמעט מגיע למים! 🐧❄️' };
        if (p > 0) return { badge: '❄️ הפינגווין מתחיל להחליק — תזדרזו!', speech: 'אופס!! הקרח ממש חלקלק!! אני מחליק למטה!! מהר!! 🐧❄️', phrase: 'מהר מהר! הפינגווין מחליק על הקרחון! 🐧' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },

    /* 20. 🏴‍☠️ Pirate Ship & Treasure Chest -> Sparkling Crown, Stars & Jewels Party! */
    {
      id: 'pirate',
      icon: '🏴‍☠️',
      tabLabel: '🏴‍☠️ תיבת האוצר',
      cardTitle: 'תיבת האוצר והפיראט!',
      cardDesc: 'מהר!! ספינת הפיראטים שטה אל אי האוצר!',
      cardClass: 'card-pirate',
      musicOption: '🏴‍☠️ תיבת האוצר — מנגינת פיראטים עליזה',
      celebrationEmoji: '👑',
      celebrationSummary: 'וואו! תיבת האוצר נפתחה עם כתר קסם, יהלומים וכוכבים!',
      sfx: 'sparkle',
      initialBadge: '⛵ ספינת הפיראטים יוצאת אל האוצר — זריז!',
      initialSpeech: 'אהוי חברים!! הספינה שלי שטה מהר אל תיבת האוצר!! מהר!! 🏴‍☠️⛵',
      initialPhrase: 'מהר! תספיקו לפני שספינת הפיראטים תגיע לאי האוצר! 🏴‍☠️💎',
      svg: `
        <defs>
          <linearGradient id="stPirSkyG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#fef08a"/>
          </linearGradient>
          <linearGradient id="stPirSeaG" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4"/><stop offset="100%" stop-color="#0e7490"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="248" fill="url(#stPirSkyG)"/>
        <circle cx="88" cy="58" r="30" fill="#fde047"/>
        <g fill="#ffffff" opacity="0.88"><ellipse cx="220" cy="56" rx="34" ry="14"/><ellipse cx="246" cy="50" rx="22" ry="13"/></g>
        <!-- Turquoise Tropical Sea -->
        <rect x="0" y="242" width="560" height="98" fill="url(#stPirSeaG)"/>
        <!-- Sandy Treasure Island on Right -->
        <path d="M350,262 Q445,204 560,236 L560,300 L345,300 Z" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/>
        <!-- Tropical Palm Tree -->
        <path d="M500,230 Q492,166 512,118" fill="none" stroke="#92400e" stroke-width="11" stroke-linecap="round"/>
        <path d="M512,120 Q468,94 446,126 Q482,122 512,120 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
        <path d="M512,120 Q536,84 558,118 Q534,122 512,120 Z" fill="#16a34a" stroke="#15803d" stroke-width="2"/>
        <path d="M512,120 Q482,128 468,158 Q496,144 512,120 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
        <!-- Golden Treasure Chest on Island (x=438, y=236) -->
        <g id="stPirChest" transform="translate(438, 236)">
          <!-- Bursting Loot inside chest -->
          <g id="stPirLoot" opacity="0">
            <text x="-22" y="-36" font-size="24">💎</text>
            <text x="0" y="-50" text-anchor="middle" font-size="28">👑</text>
            <text x="16" y="-34" font-size="22">⭐</text>
            <text x="-4" y="-20" font-size="20">🪙</text>
          </g>
          <!-- Chest Base -->
          <rect x="-34" y="-26" width="68" height="32" rx="6" fill="#b45309" stroke="#78350f" stroke-width="3"/>
          <rect x="-34" y="-14" width="68" height="7" fill="#facc15"/>
          <rect x="-7" y="-20" width="14" height="16" rx="3" fill="#fde047" stroke="#a16207" stroke-width="2"/>
          <!-- Hinged Chest Lid (pivots open at 86% -> 100%!) -->
          <g id="stPirLid" transform="translate(-34, -26) rotate(0)">
            <path d="M0,0 Q34,-28 68,0 Z" fill="#d97706" stroke="#78350f" stroke-width="3"/>
            <line x1="20" y1="-12" x2="20" y2="0" stroke="#facc15" stroke-width="4"/>
            <line x1="48" y1="-12" x2="48" y2="0" stroke="#facc15" stroke-width="4"/>
          </g>
        </g>
        <!-- Cartoon Pirate Ship Sailing Left -> Right (x=96 -> x=306) -->
        <g id="stPirShip" transform="translate(96, 250)">
          <g id="stPirShipAnim" class="roof-guy-anim">
            <!-- Mast & Flag -->
            <rect x="-4" y="-114" width="8" height="90" fill="#78350f"/>
            <path d="M4,-114 L42,-104 L4,-94 Z" fill="#1e293b"/>
            <text x="10" y="-100" font-size="11" fill="#ffffff">⭐</text>
            <!-- Striped Puffy Sail -->
            <path d="M4,-90 Q46,-68 4,-38 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>
            <path d="M4,-76 Q32,-66 4,-54 Z" fill="#ef4444"/>
            <!-- Smiling Little Pirate Kid on Deck with Cute Parrot Perched Right on His Hand! -->
            <rect x="-27" y="-30" width="18" height="12" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
            <line x1="-26" y1="-25" x2="-10" y2="-25" stroke="#ffffff" stroke-width="3"/>
            <line x1="-27" y1="-26" x2="-41" y2="-36" stroke="#fde2c8" stroke-width="4.5" stroke-linecap="round"/>
            <line class="guy-arm-r" x1="-9" y1="-26" x2="2" y2="-36" stroke="#fde2c8" stroke-width="4.5" stroke-linecap="round"/>
            <text x="-42" y="-36" text-anchor="middle" font-size="23">🦜</text>
            <circle cx="-18" cy="-40" r="12" fill="#fde2c8" stroke="#b45309" stroke-width="2"/>
            <path d="M-32,-48 Q-18,-62 -4,-48 Z" fill="#1e293b"/>
            <circle cx="-22" cy="-41" r="2.2" fill="#1e1b4b"/><circle cx="-14" cy="-41" r="2.2" fill="#1e1b4b"/>
            <path d="M-22,-35 Q-18,-31 -14,-35" fill="none" stroke="#991b1b" stroke-width="2" stroke-linecap="round"/>
            <!-- Wooden Ship Hull -->
            <path d="M-54,-24 L56,-24 L40,10 L-40,10 Z" fill="#92400e" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
            <line x1="-46" y1="-12" x2="48" y2="-12" stroke="#facc15" stroke-width="4"/>
            <circle cx="-20" cy="-2" r="4.5" fill="#fde047"/><circle cx="0" cy="-2" r="4.5" fill="#fde047"/><circle cx="20" cy="-2" r="4.5" fill="#fde047"/>
          </g>
        </g>
        <!-- Rolling Front Waves -->
        <path d="M0,264 Q45,248 90,264 T180,264 T270,264 T360,264 T450,264 T560,264 L560,340 L0,340 Z" fill="#0891b2" opacity="0.68"/>
        <g id="stPirBurst" opacity="0">
          <text x="280" y="88" text-anchor="middle" font-size="24" font-weight="900" fill="#fde047" stroke="#78350f" stroke-width="4" paint-order="stroke">מצאנו את אוצר הקסם! 👑💎</text>
          <text class="dance-note n1" x="355" y="148" font-size="24">✨</text>
          <text class="dance-note n2" x="495" y="146" font-size="24">🎉</text>
        </g>
      `,
      update(p, running, finished) {
        const ship = document.getElementById('stPirShip');
        const shipAnim = document.getElementById('stPirShipAnim');
        const lid = document.getElementById('stPirLid');
        const loot = document.getElementById('stPirLoot');
        const burst = document.getElementById('stPirBurst');

        const isOpen = finished || p >= 1;
        const sx = 96 + Math.min(1, p / 0.88) * 204;
        const sy = 250 + (isOpen ? 0 : Math.sin(p * Math.PI * 10) * 5);
        ship.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`);
        shipAnim.classList.toggle('wobbling', running && p > 0 && !isOpen);
        shipAnim.classList.toggle('dancing', isOpen);

        let lidAngle = 0;
        if (isOpen) lidAngle = -112;
        else if (p >= 0.84) {
          const t = (p - 0.84) / 0.16;
          lidAngle = -112 * t;
        }
        lid.setAttribute('transform', `translate(-34, -26) rotate(${lidAngle.toFixed(1)})`);
        loot.setAttribute('opacity', p >= 0.88 ? '1' : '0');
        burst.setAttribute('opacity', isOpen ? '1' : '0');

        if (isOpen) return { badge: '👑💎 וואו! תיבת האוצר נפתחה במלואה!', speech: 'יששש!! אוצר של כתר קסם, יהלומים וכוכבים לכל האלופים!! 👑💎🎉', phrase: 'כל הכבוד! זכיתם באוצר הפיראטים הנוצץ! 👑✨' };
        if (p >= 0.84) return { badge: '✨ הספינה הגיעה לאי! התיבה נפתחת!!', speech: 'אהוי!! אנחנו על האי — תראו מה נוצץ בתוך התיבה!! 💎✨', phrase: 'הנה תיבת האוצר נפתחת עכשיו!! 👑✨' };
        if (p >= 0.5) return { badge: '⛵ הספינה כבר קרובה מאוד לאי — מהר!!', speech: 'רוח חזקה במפרשים!! עוד רגע מגיעים לתיבת האוצר!! זריז!! 🏴‍☠️💨', phrase: 'זריזזז! ספינת הפיראטים כמעט הגיעה לאי! ⛵💎' };
        if (p > 0) return { badge: '🏴‍☠️ הספינה שטה אל האי — תזדרזו!', speech: 'אהוי!! התוכי רואה את אי האוצר מקדימה!! מהר מהר!! 🦜⛵', phrase: 'מהר מהר! ספינת הפיראטים בדרך לאוצר! 🏴‍☠️' };
        return { badge: this.initialBadge, speech: this.initialSpeech, phrase: this.initialPhrase };
      },
    },
  ];

  function mountExtraStories() {
    const homeGrid = document.getElementById('homeModesGrid');
    const controlsRow = document.querySelector('.controls-row');
    const musicSelect = document.getElementById('bgMusicTrackSelect');

    EXTRA_STORIES.forEach((story) => {
      // 1. Home Page Card
      if (homeGrid && !homeGrid.querySelector(`[data-home-mode="${story.id}"]`)) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `home-mode-card ${story.cardClass}`;
        card.dataset.homeMode = story.id;
        card.innerHTML = `
          <span class="home-card-icon">${story.icon}</span>
          <span class="home-card-title">${story.cardTitle}</span>
          <span class="home-card-desc">${story.cardDesc}</span>
          <span class="home-card-cta">כניסה ▶️</span>
        `;
        homeGrid.appendChild(card);
      }

      // 2. Visual Mode Panel right before .controls-row
      const panelId = `modeStory_${story.id}`;
      if (controlsRow && !document.getElementById(panelId)) {
        const panel = document.createElement('div');
        panel.id = panelId;
        panel.className = 'visual-mode';
        panel.setAttribute('role', 'tabpanel');
        panel.hidden = true;
        panel.innerHTML = `
          <div class="extra-mode-stage">
            <div class="extra-mode-top">
              <div id="timeDisplayStory_${story.id}" class="time-digits large-digits">02:00</div>
              <div id="statusBadgeStory_${story.id}" class="journey-badge">${story.initialBadge}</div>
            </div>
            <div class="story-scene">
              <div id="speechStory_${story.id}" class="roof-speech-bubble">${story.initialSpeech}</div>
              <svg class="roof-svg" viewBox="0 0 560 340" aria-hidden="true">${story.svg}</svg>
            </div>
            <p id="phraseStory_${story.id}" class="status-phrase">${story.initialPhrase}</p>
          </div>
        `;
        controlsRow.parentNode.insertBefore(panel, controlsRow);
      }

      // 3. Background Music Selector Option
      if (musicSelect && !musicSelect.querySelector(`option[value="${story.id}"]`)) {
        const opt = document.createElement('option');
        opt.value = story.id;
        opt.textContent = story.musicOption;
        musicSelect.appendChild(opt);
      }
    });
  }

  function setVisibleMode(activeMode) {
    EXTRA_STORIES.forEach((story) => {
      const panel = document.getElementById(`modeStory_${story.id}`);
      if (panel) panel.hidden = activeMode !== story.id;
    });
  }

  function updateAll(timeText, progress, running, finished) {
    const p = finished ? 1 : clamp01(progress);
    EXTRA_STORIES.forEach((story) => {
      const timeEl = document.getElementById(`timeDisplayStory_${story.id}`);
      const badgeEl = document.getElementById(`statusBadgeStory_${story.id}`);
      const speechEl = document.getElementById(`speechStory_${story.id}`);
      const phraseEl = document.getElementById(`phraseStory_${story.id}`);
      if (timeEl) timeEl.textContent = timeText;
      const res = story.update(p, running, finished);
      if (res) {
        if (badgeEl) badgeEl.textContent = res.badge;
        if (speechEl) speechEl.textContent = res.speech;
        if (phraseEl) phraseEl.textContent = res.phrase;
      }
    });
  }

  function getStoryById(id) {
    return EXTRA_STORIES.find((s) => s.id === id) || null;
  }

  function getStatusText(id) {
    const badgeEl = document.getElementById(`statusBadgeStory_${id}`);
    return badgeEl ? badgeEl.textContent : '';
  }

  window.KidsTimerStories = {
    EXTRA_STORIES,
    mountExtraStories,
    setVisibleMode,
    updateAll,
    getStoryById,
    getStatusText,
  };
})();
