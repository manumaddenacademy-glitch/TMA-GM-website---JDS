// ============================================================
// TMA: Rise of the Grandmaster — Game Engine
// A Bookworm Adventures-style quiz-battle RPG.
// Correct reads land blows. Wrong reads get you struck.
// ============================================================

// ---------------- RANKS (from the TMA gamification doc) ----------------
const RANKS = [
    { name: "Pawn",              icon: "♟", req: "Every hero starts here." },
    { name: "Rook",              icon: "♜", req: "Defeat the General of the 16 Spaces." },
    { name: "Knight",            icon: "♞", req: "Defeat the General of the Pre-Game Chess Match." },
    { name: "Bishop",            icon: "♝", req: "Defeat the General of the Mid-Play Chess Match." },
    { name: "Master",            icon: "♚", req: "Defeat the General of the Post-Play Chess Match." },
    { name: "Grandmaster",       icon: "🏆", req: "Cut through the Grim Elite guarding the Plant." },
    { name: "Super Grandmaster", icon: "🐺", req: "Defeat the Grim-master himself." }
];

// ---------------- CAMPAIGN ----------------
// type: 'minion' = untimed; 'general' = timed boss (rank up); 'grimmaster' = final boss
const CAMPAIGN = [
    {
        act: "ACT I — THE 16 SPACES", zone: "spaces16",
        stages: [
            { city: "Ruins of Flashville",      type: "minion",  enemy: { name: "Grim Minion",        sprite: "👾", hp: 60 } },
            { city: "Macro Alley",              type: "minion",  enemy: { name: "Macro Cultist",      sprite: "🧟", hp: 70 } },
            { city: "The Static Zone Wastes",   type: "minion",  enemy: { name: "Zone Drone",         sprite: "🤖", hp: 80 } },
            { city: "Fortress of the 1st General", type: "general", timer: 90,
              enemy: { name: "General Gridlock", sprite: "💀", hp: 140 } }
        ]
    },
    {
        act: "ACT II — PRE-GAME CHESS MATCH", zone: "pregame",
        stages: [
            { city: "Scoutfall City",           type: "minion",  enemy: { name: "Film Burner",        sprite: "👻", hp: 85 } },
            { city: "The Playbook Crypts",      type: "minion",  enemy: { name: "Meta Parrot",        sprite: "🦜", hp: 95 } },
            { city: "Depth Chart Dungeon",      type: "minion",  enemy: { name: "Roster Ghoul",       sprite: "🧛", hp: 105 } },
            { city: "Citadel of the 2nd General", type: "general", timer: 60,
              enemy: { name: "General Warplan",  sprite: "☠️", hp: 180 } }
        ]
    },
    {
        act: "ACT III — MID-PLAY CHESS MATCH", zone: "midplay",
        stages: [
            { city: "Switchblade Harbor",       type: "minion",  enemy: { name: "Stick Spammer",      sprite: "🦾", hp: 110 } },
            { city: "The Shifting Shells",      type: "minion",  enemy: { name: "Shell Phantom",      sprite: "🌀", hp: 120 } },
            { city: "Bait City",                type: "minion",  enemy: { name: "The Greedy One",     sprite: "👹", hp: 130 } },
            { city: "Keep of the 3rd General",  type: "general", timer: 45,
              enemy: { name: "General Midplay",  sprite: "🐍", hp: 220 } }
        ]
    },
    {
        act: "ACT IV — POST-PLAY CHESS MATCH", zone: "postplay",
        stages: [
            { city: "Third-and-Seventeen Gorge", type: "minion", enemy: { name: "Marker Guardian",    sprite: "🗿", hp: 135 } },
            { city: "Sack Canyon",               type: "minion", enemy: { name: "Blitz Wraith",       sprite: "⚡", hp: 145 } },
            { city: "The Film Vaults",           type: "minion", enemy: { name: "Mistake Repeater",   sprite: "🔁", hp: 155 } },
            { city: "Bastion of the 4th General", type: "general", timer: 30,
              enemy: { name: "General Hindsight", sprite: "🦂", hp: 260 } }
        ]
    },
    {
        act: "FINAL ACT — THE MIND ENSLAVEMENT PLANT", zone: "grimmaster",
        stages: [
            { city: "Gates of the Power Plant", type: "general", timer: 20,
              enemy: { name: "The Grim Elite",   sprite: "🛡️", hp: 300 } },
            { city: "The Mind Enslavement Plant", type: "grimmaster", timer: 15,
              enemy: { name: "THE GRIM-MASTER",  sprite: "👿", hp: 400 } }
        ]
    }
];

const STAGES = CAMPAIGN.flatMap((act, ai) =>
    act.stages.map((s, si) => ({ ...s, zone: act.zone, act: act.act, actIndex: ai, stageInAct: si })));

// ---------------- JOURNEY MAP MODEL (per the original doc) ----------------
// The doc: "# of cities = # of lessons x 2" — a travel-city sits between every
// lesson-city, and the daily mission ("move 1 city closer per right answer,
// 1 further per wrong") carries the hero across each travel-city toward the
// HIDDEN ("undisclosed") Mind Enslavement Plant, shown via a GPS progress bar.
//
// DISPLAY_NODES (bottom -> top): lesson0, travel(0->1), lesson1, travel(1->2), ... lessonLast(=Plant)
// Even display index d = lesson node (stage d/2); odd d = travel node (approaching stage (d+1)/2).
const TRAVEL_NAMES = {
    spaces16:   ["Fogged Backroads", "The Broken Overpass", "Chalkdust Flats"],
    pregame:    ["The War-Map Bridge", "Braziers Pass", "Scouts' Crossing"],
    midplay:    ["The Shifting Causeway", "Harbor of Echoes", "The Living Tunnels"],
    postplay:   ["Windhowl Ridge", "The Replay Ravine", "Vault Approach"],
    grimmaster: ["The Humming Approach", "Gate of Stolen Minds"]
};
const DISPLAY_NODES = [];
(function buildDisplayNodes() {
    const travelCount = {};
    STAGES.forEach((stage, si) => {
        DISPLAY_NODES.push({ kind: "lesson", stage: si, actIndex: stage.actIndex, zone: stage.zone });
        if (si < STAGES.length - 1) {
            const next = STAGES[si + 1];
            const pool = TRAVEL_NAMES[next.zone] || ["The Long Road"];
            const n = (travelCount[next.zone] = (travelCount[next.zone] || 0));
            travelCount[next.zone]++;
            DISPLAY_NODES.push({ kind: "travel", toStage: si + 1, actIndex: next.actIndex,
                                 zone: next.zone, city: pool[n % pool.length] });
        }
    });
})();
const LAST_D = DISPLAY_NODES.length - 1;          // display index of the hidden Plant
function currentD() {
    if (S.stage >= STAGES.length) return DISPLAY_NODES.length; // whole world freed
    return S.atLesson ? S.stage * 2 : S.stage * 2 - 1;
}
function stageOfLessonNode(d) { return d / 2; }

// ---------------- ARMORY ----------------
const SHOP_ITEMS = [
    // Weapons — one equipped at a time, adds attack damage
    { id: "w1", slot: "weapon", name: "Playbook of Truth",     icon: "📖", cost: 50,  dmg: 5,
      desc: "+5 attack. Forged from real film study, not macro scrolls." },
    { id: "w2", slot: "weapon", name: "Hot Route Blade",       icon: "🗡️", cost: 150, dmg: 12,
      desc: "+12 attack. Cuts to the open space before the enemy can shift." },
    { id: "w3", slot: "weapon", name: "16 Spaces Sight",       icon: "👁️", cost: 350, dmg: 20,
      desc: "+20 attack. See the whole board in your mind's eye." },
    { id: "w4", slot: "weapon", name: "Grandmaster's Warhammer", icon: "🔨", cost: 700, dmg: 30,
      desc: "+30 attack. Only true readers can lift it." },
    // Armor — one equipped at a time, reduces damage taken
    { id: "a1", slot: "armor", name: "Cloak of Invisibility",  icon: "🧥", cost: 80,  def: 4,
      desc: "−4 damage taken. The Guide's own cloak, in 60-minute bursts." },
    { id: "a2", slot: "armor", name: "Grim-Forged Shield",     icon: "🛡️", cost: 250, def: 8,
      desc: "−8 damage taken. Torn from a fallen General." },
    { id: "a3", slot: "armor", name: "Mind Fortress",          icon: "🏰", cost: 500, def: 12, hp: 25,
      desc: "−12 damage taken, +25 max HP. An unenslaveble mind." },
    // Consumables — usable in battle, stackable
    { id: "c1", slot: "item", name: "Brain Cell Potion",       icon: "🧪", cost: 40,
      desc: "Restores 35 HP mid-battle." },
    { id: "c2", slot: "item", name: "Guide's Whisper",         icon: "💬", cost: 60,
      desc: "Manu removes two wrong answers from a question." },
    { id: "c3", slot: "item", name: "Second Wind",             icon: "🌪️", cost: 120,
      desc: "Auto-revives you once with 50 HP when you fall." }
];

// ---------------- STATE ----------------
const SAVE_KEY = "tma_rpg_save_v1";
const BASE_HP = 100;
const BASE_DMG = 16;

let S = null;          // persistent save state
let B = null;          // current battle state
let timerHandle = null;

function defaultSave() {
    return {
        started: false,
        stage: 0,               // index into STAGES = current lesson-city to complete
        atLesson: true,         // true = standing in the lesson-city; false = on the travel-city before it
        rank: 0,
        coins: 0,
        xp: 0,
        pieces: 0,              // chess pieces recovered (of 16)
        weapon: null, armor: null,
        items: {},              // consumable id -> count
        streak: 0, lastPlay: null,
        usedQuestions: {},      // zone -> [indices] asked this battle-cycle
        stars: {},              // stage index -> 1..3 best stars
        gmMember: false,        // GM Membership unlocks Acts II+
        lastDailyQuiz: null,    // date string of last completed daily quiz
        sound: true,            // SFX on/off
        seenCinema: {},         // stage index -> true once its arrival scene has played
        lessonSeen: {},         // stage index -> true once its lesson has been studied
        heroName: null          // shown on the leaderboard
    };
}

function load() {
    let parsed = null;
    try { parsed = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch { /* corrupt save */ }
    S = { ...defaultSave(), ...(parsed || {}) };
}

// First stage that requires GM Membership (everything after Act I — The 16 Spaces)
const GM_GATE_STAGE = CAMPAIGN[0].stages.length;
function stageLockedByMembership(i) { return i >= GM_GATE_STAGE && !S.gmMember; }
function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); }

// ---------------- DAILY STREAK (loss aversion) ----------------
function touchDaily() {
    const today = new Date().toDateString();
    if (S.lastPlay === today) return;
    const yesterday = new Date(Date.now() - 864e5).toDateString();
    if (S.lastPlay === yesterday) {
        S.streak += 1;
    } else if (S.lastPlay !== null) {
        // Missed a day: lose Brain Cells and get pushed back a city
        const penalty = Math.min(S.coins, 25);
        S.coins -= penalty;
        // Fear of loss: missing a day teleports the hero back 1 city (onto the travel-road)
        if (S.stage < STAGES.length) S.atLesson = false;
        S.streak = 1;
        setTimeout(() => showModal("👻", "The Grim Minions found you…",
            `<p>You abandoned your daily mission. The minions dragged you <strong>1 city back</strong> and stole
             <strong>${penalty} 🧠 Brain Cells</strong>.</p><p><em>"Return daily, hero. The fear of loss is real in the Grim World." — Manu</em></p>`,
            "Understood"), 400);
    } else {
        S.streak = 1;
    }
    S.lastPlay = today;
    save();
}

// ---------------- DERIVED STATS ----------------
function heroMaxHp() {
    const armor = SHOP_ITEMS.find(i => i.id === S.armor);
    return BASE_HP + (armor && armor.hp ? armor.hp : 0);
}
function heroDmg() {
    const w = SHOP_ITEMS.find(i => i.id === S.weapon);
    return BASE_DMG + (w ? w.dmg : 0);
}
function heroDef() {
    const a = SHOP_ITEMS.find(i => i.id === S.armor);
    return a ? a.def : 0;
}

// ---------------- SOUND (procedural WebAudio — no audio files) ----------------
let audioCtx = null;
function tone(freq, dur, type, delay, vol) {
    if (!S.sound) return;
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const t0 = audioCtx.currentTime + (delay || 0);
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type || "square";
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(vol || 0.08, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + dur);
    } catch { /* audio unavailable */ }
}
const SFX = {
    correct() { tone(523, 0.12, "square"); tone(784, 0.18, "square", 0.1); },
    wrong()   { tone(196, 0.25, "sawtooth"); tone(147, 0.35, "sawtooth", 0.12); },
    coin()    { tone(988, 0.08, "triangle", 0, 0.1); tone(1319, 0.15, "triangle", 0.07, 0.1); },
    win()     { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, "triangle", i * 0.13, 0.1)); },
    lose()    { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, "sawtooth", i * 0.18, 0.07)); },
    rankup()  { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, 0.25, "triangle", i * 0.1, 0.1)); },
    click()   { tone(660, 0.05, "square", 0, 0.04); },
    type()    { tone(880, 0.015, "square", 0, 0.015); }
};

// ---------------- SCREENS ----------------
const screens = ["title", "map", "battle", "shop", "profile", "daily", "cinema", "board", "lesson"];
function show(name) {
    screens.forEach(s => document.getElementById("screen-" + s).classList.toggle("active", s === name));
    document.getElementById("hud").classList.toggle("hidden", name === "title");
    if (name !== "battle") stopTimer();
    updateHud();
}

function updateHud() {
    const r = RANKS[S.rank];
    document.getElementById("hud-rank").textContent = `${r.icon} ${r.name}`;
    document.getElementById("hud-coins").textContent = S.coins;
    document.getElementById("hud-xp").textContent = S.xp;
    document.getElementById("hud-streak").textContent = S.streak;
}

// ---------------- MODAL ----------------
let modalCb = null;
function showModal(icon, title, bodyHtml, btnText, cb) {
    document.getElementById("modal-icon").textContent = icon;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    document.getElementById("modal-btn").textContent = btnText || "Continue";
    document.getElementById("modal").classList.remove("hidden");
    modalCb = cb || null;
}
document.getElementById("modal-btn").addEventListener("click", () => {
    document.getElementById("modal").classList.add("hidden");
    if (modalCb) { const cb = modalCb; modalCb = null; cb(); }
});

// ---------------- MAP (Candy Crush-style journey) ----------------
// Level 1 sits at the BOTTOM; the path snakes upward toward the Plant.
const NODE_GAP = 118;           // vertical px between levels
const MAP_PAD = 90;             // top/bottom padding px
const ACT_COLORS = ["#3ecf6e", "#3f8cff", "#a55cff", "#ff9c2e", "#ff3b3b"];

function nodeXY(d) {
    // Serpentine: x sways left/right as the path climbs; d = display-node index
    const x = 50 + 30 * Math.sin(d * 0.9 + 0.6);            // percent
    const y = MAP_PAD + (LAST_D - d) * NODE_GAP;            // px from top (bottom = start)
    return { x, y };
}

// A display node is behind a GM paywall if its act is past Act I and the hero isn't a member
function displayNodeLocked(nd) { return nd.actIndex >= 1 && !S.gmMember; }

function renderMap() {
    const mapEl = document.getElementById("candy-map");
    const nodesEl = document.getElementById("map-nodes");
    const svg = document.getElementById("map-path-svg");
    nodesEl.innerHTML = "";
    const H = MAP_PAD * 2 + LAST_D * NODE_GAP;
    mapEl.style.height = H + "px";
    svg.setAttribute("viewBox", `0 0 100 ${H}`);
    const cur = currentD();
    const curAct = DISPLAY_NODES[Math.min(cur, LAST_D)].actIndex;

    // Dashed candy path connecting every city
    const pts = DISPLAY_NODES.map((_, d) => nodeXY(d));
    svg.innerHTML = `
        <polyline points="${pts.map(p => `${p.x},${p.y}`).join(" ")}"
            fill="none" stroke="rgba(212,175,55,0.30)" stroke-width="7"
            stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        <polyline points="${pts.map(p => `${p.x},${p.y}`).join(" ")}"
            fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2.5" stroke-dasharray="1 9"
            stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;

    // Act band labels (anchored on each act's General lesson node)
    CAMPAIGN.forEach((act, ai) => {
        if (ai === CAMPAIGN.length - 1) return; // final act label is the Plant itself
        const generalStage = STAGES.findIndex(s => s.actIndex === ai && s.type !== "minion");
        const d = generalStage * 2;
        if (!S.gmMember && ai === 0) return; // the gate banner replaces Act I's top ribbon
        const label = document.createElement("div");
        label.className = "act-ribbon";
        label.style.top = (nodeXY(d).y - NODE_GAP * 0.6) + "px";
        label.style.borderColor = ACT_COLORS[ai];
        label.style.color = ACT_COLORS[ai];
        label.textContent = act.act;
        nodesEl.appendChild(label);
    });

    // GM Membership gate marker at the frontier (first travel-city into Act II)
    if (!S.gmMember) {
        const frontierD = GM_GATE_STAGE * 2 - 1; // travel node approaching Act II's first lesson
        const gate = document.createElement("button");
        gate.className = "gate-marker";
        gate.style.top = nodeXY(frontierD).y + "px";
        gate.innerHTML = `🔐 <span>GM MEMBERS ONLY BEYOND THIS POINT</span>`;
        gate.addEventListener("click", showGate);
        nodesEl.appendChild(gate);
    }

    DISPLAY_NODES.forEach((nd, d) => {
        const { x, y } = nodeXY(d);
        const isLesson = nd.kind === "lesson";
        const stg = isLesson ? STAGES[nd.stage] : null;
        const isPlant = d === LAST_D;
        const cleared = d < cur;
        const current = d === cur;
        const locked = displayNodeLocked(nd);
        // Hidden destination: reveal the current & next act; mist the acts beyond, and
        // keep the Plant "???" until the hero is nearly upon it ("1 undisclosed city").
        const fogged = !cleared && !current && nd.actIndex > curAct + 1 && !isPlant;
        const plantHidden = isPlant && cur < LAST_D - 1;

        const node = document.createElement("button");
        node.className = "lvl-node"
            + (cleared ? " lvl-cleared" : current ? " lvl-current" : " lvl-locked")
            + (isLesson && stg.type !== "minion" ? " lvl-boss" : "")
            + (!isLesson ? " lvl-travel" : "")
            + (locked ? " lvl-member" : "")
            + (fogged ? " lvl-fog" : "");
        node.style.left = x + "%";
        node.style.top = y + "px";
        node.style.setProperty("--act-color", ACT_COLORS[nd.actIndex]);

        const stars = isLesson ? (S.stars[nd.stage] || 0) : 0;
        let face, label, subtag = "";
        if (fogged || plantHidden) {
            face = "❓"; label = "??? undisclosed city";
        } else if (locked && !cleared) {
            face = "🔒"; label = isLesson ? stg.city : nd.city;
        } else if (isPlant) {
            face = cleared ? "🌟" : "🏭"; label = "The Mind Enslavement Plant";
            if (!cleared) subtag = `<div class="lvl-boss-tag">FINAL BOSS · ⏱${stg.timer}s</div>`;
        } else if (isLesson) {
            face = cleared ? stg.enemy.sprite : "🏙️";
            label = stg.city;
            if (stg.type !== "minion" && !cleared)
                subtag = `<div class="lvl-boss-tag">GENERAL · ⏱${stg.timer}s</div>`;
        } else {
            face = cleared ? "👣" : "🧭";
            label = nd.city;
            if (current && !S.atLesson) subtag = `<div class="lvl-travel-tag">DAILY MISSION</div>`;
        }

        node.innerHTML = `
            ${current ? `<div class="lvl-avatar">🐺</div>` : ""}
            <div class="lvl-circle">${face}</div>
            <div class="lvl-stars">${cleared && isLesson ? "★".repeat(stars) + "<span class='star-dim'>" + "★".repeat(3 - stars) + "</span>" : ""}</div>
            <div class="lvl-label">${label}</div>
            ${subtag}`;

        if (current) {
            node.addEventListener("click", () => onCurrentNodeClick());
            node.title = locked ? "GM Membership required"
                : S.atLesson ? "Your lesson-city — study & battle!"
                : "Daily mission — travel to the next city";
        } else if (locked && !cleared && !fogged) {
            node.addEventListener("click", showGate);
        } else {
            node.disabled = true;
        }
        nodesEl.appendChild(node);
    });

    // GPS panel
    const citiesLeft = Math.max(0, LAST_D - cur);
    document.getElementById("gps-count").textContent = citiesLeft === 0 ? "ARRIVED" : `${citiesLeft} cities`;
    const pct = LAST_D ? Math.min(100, cur / LAST_D * 100) : 0;
    document.getElementById("gps-fill").style.width = pct + "%";
    document.getElementById("gps-you").style.left = `calc(${pct}% - 8px)`;

    document.getElementById("pieces-count").textContent = S.pieces;
    document.getElementById("map-subtitle").textContent = S.stage >= STAGES.length
        ? "The Grim World is free. The light of freedom shines on every city you liberated."
        : displayNodeLocked(DISPLAY_NODES[cur] || {})
        ? "You stand at the Grim Frontier — GM Membership unlocks the road ahead."
        : S.atLesson
        ? `You've reached ${STAGES[S.stage].city}. Complete the lesson to defeat the enemy.`
        : `On the road to ${STAGES[S.stage].city}. Fulfill your daily mission to move 1 city closer.`;
    document.getElementById("daily-banner").classList.toggle("hidden", S.stage >= STAGES.length || S.atLesson);

    // Daily mission button
    const dbtn = document.getElementById("btn-daily");
    const doneToday = S.lastDailyQuiz === new Date().toDateString();
    dbtn.disabled = doneToday || S.stage >= STAGES.length;
    dbtn.textContent = doneToday ? "✅ Daily mission done — back tomorrow"
        : S.atLesson ? "📅 Daily Quiz — earn 🧠" : "🧭 Daily Mission — move 1 city closer";

    // Scroll so the hero's current node is in view
    requestAnimationFrame(() => {
        const curEl = nodesEl.querySelector(".lvl-current") || nodesEl.querySelector(".lvl-node");
        if (curEl) curEl.scrollIntoView({ block: "center", behavior: "auto" });
    });
}

// Clicking the hero's current city: a lesson-city runs the lesson+battle;
// a travel-city runs the daily mission (move 1 city closer).
function onCurrentNodeClick() {
    if (S.stage >= STAGES.length) return;
    if (displayNodeLocked(DISPLAY_NODES[currentD()] || {})) { showGate(); return; }
    if (S.atLesson) startBattle(S.stage);
    else startDailyMission();
}

// ---------------- GM MEMBERSHIP GATE ----------------
const GM_ACCESS_CODE = "GRANDMASTER";   // placeholder until real membership auth is wired in
function showGate() {
    document.getElementById("gate-code-msg").textContent = "";
    document.getElementById("gate-code").value = "";
    document.getElementById("gate-modal").classList.remove("hidden");
}
document.getElementById("gate-close").addEventListener("click", () =>
    document.getElementById("gate-modal").classList.add("hidden"));
document.getElementById("gate-code-btn").addEventListener("click", () => {
    const code = document.getElementById("gate-code").value.trim().toUpperCase();
    if (code === GM_ACCESS_CODE) {
        S.gmMember = true;
        save();
        document.getElementById("gate-modal").classList.add("hidden");
        showModal("👑", "GM Membership Active!",
            `<p>The Grim Frontier opens before you, hero. The Pre-Game, Mid-Play and Post-Play Chess Match
             courses — and the Grim-master himself — await.</p>
             <p><em>"Now the real war begins." — Manu</em></p>`,
            "March on", () => { renderMap(); show("map"); });
    } else {
        document.getElementById("gate-code-msg").textContent = "That code holds no power here. Check your membership email.";
    }
});

// ---------------- DAILY MISSION / DAILY QUIZ ----------------
// The doc's Daily Objective #1: "move 1 city closer per right answer, 1 further
// per wrong." When the hero is on a travel-city (S.atLesson === false), the daily
// mission is TRAVEL: net-positive reads carry them into the next lesson-city; a
// bad day jails them (lost Brain Cells). When already in a lesson-city, the daily
// button is a practice quiz (Brain Cells only).
const DAILY_QUESTIONS = 3;
const DAILY_REWARD_PER_CORRECT = 15;
let D = null; // daily state

function dailyPool() {
    const maxAct = Math.min(STAGES[Math.min(S.stage, STAGES.length - 1)].actIndex, S.gmMember ? CAMPAIGN.length - 1 : 0);
    const pool = [];
    CAMPAIGN.forEach((act, ai) => {
        if (ai <= maxAct) pool.push(...QUESTION_BANK[act.zone]);
    });
    return [...pool].sort(() => Math.random() - 0.5).slice(0, DAILY_QUESTIONS);
}

// Dispatcher used by the map's Daily button
function startDailyDispatch() {
    if (S.lastDailyQuiz === new Date().toDateString() || S.stage >= STAGES.length) return;
    if (S.atLesson) startDailyQuiz();
    else startDailyMission();
}

// Practice quiz (hero already stands in the lesson-city)
function startDailyQuiz() {
    if (S.lastDailyQuiz === new Date().toDateString()) return;
    D = { mode: "practice", qs: dailyPool(), i: 0, correct: 0, earned: 0 };
    document.getElementById("daily-subtitle").textContent = "Answer today's reads to earn Brain Cells.";
    show("daily");
    renderDailyQuestion();
}

// Travel mission (the doc's "move 1 city closer") with the decision prompt + coin-loss warning
function startDailyMission() {
    if (S.lastDailyQuiz === new Date().toDateString()) return;
    const target = STAGES[S.stage].city;
    const willing = confirm(
        `DAILY MISSION\n\nMove 1 city closer to the hidden power plant — on toward ${target}.\n\n` +
        `Answer the guide's reads: each correct read carries you forward, each wrong read lets the minions drag you back.\n\n` +
        `⚠️ Decline your duty and the Grim World steals your Brain Cells.\n\n` +
        `OK = fulfill your mission   ·   Cancel = decline`);
    if (!willing) {
        const penalty = Math.min(S.coins, 20);
        S.coins -= penalty;
        S.lastDailyQuiz = new Date().toDateString();
        SFX.wrong();
        save();
        showModal("👻", "Duty abandoned",
            `<p>You turned from your mission. The minions slipped in and stole <strong>${penalty} 🧠 Brain Cells</strong>.</p>
             <p><em>"The fear of loss is real here, hero. Return tomorrow and march." — Manu</em></p>`,
            "Back to the map", () => { renderMap(); show("map"); });
        return;
    }
    D = { mode: "travel", qs: dailyPool(), i: 0, correct: 0, earned: 0, steps: 0 };
    document.getElementById("daily-subtitle").textContent = `Move 1 city closer to ${target} — every correct read is a step forward.`;
    show("daily");
    renderDailyQuestion();
}

function renderDailyQuestion() {
    const q = D.qs[D.i];
    document.getElementById("daily-progress").textContent =
        (D.mode === "travel" ? "🧭 Travel read " : "Question ") + `${D.i + 1} of ${D.qs.length}`
        + (D.mode === "travel" ? `  ·  cities gained: ${D.steps >= 0 ? "+" : ""}${D.steps}` : "");
    document.getElementById("daily-feedback").innerHTML = "";
    document.getElementById("daily-question-text").textContent = q.q;
    const opts = document.getElementById("daily-question-options");
    opts.innerHTML = "";
    q.options.forEach((opt, oi) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.dataset.index = oi;
        btn.addEventListener("click", () => answerDaily(oi, btn));
        opts.appendChild(btn);
    });
}

function answerDaily(choice, btnEl) {
    const q = D.qs[D.i];
    const correct = choice === q.answer;
    document.querySelectorAll("#daily-question-options .option-btn").forEach(b => {
        b.disabled = true;
        const oi = Number(b.dataset.index);
        if (oi === q.answer) b.classList.add("reveal-correct");
        else if (b === btnEl && !correct) b.classList.add("reveal-wrong");
    });
    if (correct) {
        SFX.correct(); SFX.coin();
        D.correct++;
        D.earned += DAILY_REWARD_PER_CORRECT;
        if (D.mode === "travel") D.steps++;
        document.getElementById("daily-feedback").innerHTML =
            (D.mode === "travel" ? `🧭 <strong>1 city closer!</strong> ` : `💥 <strong>Correct!</strong> `) +
            `+${DAILY_REWARD_PER_CORRECT} 🧠 <div class="lore">“${q.lore}”</div>`;
    } else {
        SFX.wrong();
        if (D.mode === "travel") D.steps--;
        document.getElementById("daily-feedback").innerHTML =
            (D.mode === "travel" ? `⛓️ <strong>The minions drag you back a city!</strong> ` : `❌ <strong>Wrong read.</strong> `) +
            `<div class="lore">The truth: “${q.options[q.answer]}”</div>`;
    }
    setTimeout(() => {
        D.i++;
        if (D.i < D.qs.length) return renderDailyQuestion();
        S.lastDailyQuiz = new Date().toDateString();
        if (D.mode === "travel") return finishTravelMission();
        // Practice mode: Brain Cells only
        const perfect = D.correct === D.qs.length;
        const bonus = perfect ? 15 : 0;
        S.coins += D.earned + bonus;
        save();
        showModal(perfect ? "🌟" : "📅", "Daily Quiz complete!",
            `<p>You answered <strong>${D.correct}/${D.qs.length}</strong> correctly.</p>
             <p>🧠 +${D.earned + bonus} Brain Cells${perfect ? " (perfect-day bonus +15!)" : ""}</p>
             <p><em>"Return tomorrow, hero. Daily reps forge Grandmasters." — Manu</em></p>`,
            "Back to the map", () => { D = null; renderMap(); show("map"); });
    }, 1700);
}

function finishTravelMission() {
    const arrived = D.steps >= 1;             // net-positive reads = reached the next city
    const target = STAGES[S.stage].city;
    S.coins += D.earned;                       // keep Brain Cells earned en route
    if (arrived) {
        S.atLesson = true;                     // crossed the travel-city into the lesson-city
        SFX.win();
        save();
        showModal("🛰️", "1 city closer!",
            `<p>Manu's cloak of invincibility carried you into <strong>${target}</strong> — ${D.steps} net ${D.steps === 1 ? "city" : "cities"} closer to the hidden plant.</p>
             <p>🧠 +${D.earned} Brain Cells earned on the road.</p>
             <p><em>"Quickly — my cloak protects us only in bursts. Study today's lesson before the minions find you."</em></p>`,
            "Enter the city", () => { D = null; renderMap(); show("map"); });
    } else {
        const penalty = Math.min(S.coins, 10);
        S.coins -= penalty;
        SFX.lose();
        save();
        showModal("⛓️", "Still on the road",
            `<p>The minions matched your steps — you didn't gain ground toward <strong>${target}</strong> today${penalty ? ` and lost <strong>${penalty} 🧠</strong>` : ""}.</p>
             <p><em>"Sharpen your reads and try again tomorrow, hero." — Manu</em></p>`,
            "Back to the map", () => { D = null; renderMap(); show("map"); });
    }
}

// ---------------- QUESTIONS ----------------
function nextQuestion(zone) {
    const bank = QUESTION_BANK[zone];
    if (!S.usedQuestions[zone]) S.usedQuestions[zone] = [];
    let unused = bank.map((_, i) => i).filter(i => !S.usedQuestions[zone].includes(i));
    if (unused.length === 0) { S.usedQuestions[zone] = []; unused = bank.map((_, i) => i); }
    const pick = unused[Math.floor(Math.random() * unused.length)];
    S.usedQuestions[zone].push(pick);
    return bank[pick];
}

// ---------------- CINEMATICS (the Guide's story beats) ----------------
// Per the plan: each day the hero arrives lost in a new city, hears the
// Guide's voice, gets context + encouragement, then the battle triggers.
const ACT_SCENERY = [
    "🌲🏚️🌫️🗼🌲",   // Act I — grim forests & ruins
    "🏰🌩️🗺️📜🏰",   // Act II — war-room citadels
    "🌀🌉⚓🌌🌀",     // Act III — shifting harbors
    "🏜️🌋🗿⚡🏜️",   // Act IV — canyons & vaults
    "🏭🔮👁️⚙️🏭"    // Final — the Mind Enslavement Plant
];
const ACT_ARRIVALS = [
    "You wake in {city}, lost in the fog of the Grim World. The minions' chant echoes between broken towers… \"thou must copy my macros or lose…\"",
    "The citadel gates of {city} creak open. War maps burn in the braziers — this is where game plans are forged… or stolen.",
    "The ground shifts beneath {city}. Nothing here stays where it was a second ago — the zones themselves are alive.",
    "A cold wind howls through {city}. Up here, every mistake is remembered — the vaults replay them, over and over.",
    "{city}. The air hums with stolen thoughts. Somewhere inside, the Grim-master feeds on enslaved minds."
];
const ACT_GUIDANCE = [
    "Hear me, hero. My cloak of invisibility protects you — but only in bursts. See the field as 16 Spaces and no minion can touch you.",
    "The battle is won before the snap, hero. Enter the enemy's mind. Ask what HE is thinking — then take it from him.",
    "Forget your hands — this war is fought in your head. Read mid-play. Two Mississippi is all the board will give you.",
    "Your future self is watching, hero. On the long downs, take back HALF — and you'll take back everything.",
    "This is it. Everything I taught you was already inside you. Free their minds — and free your own."
];

let cinemaState = null;
function playCinema(lines, actIndex, onDone) {
    cinemaState = { lines, i: 0, typing: false, onDone };
    document.getElementById("cinema-scenery").textContent = ACT_SCENERY[actIndex] || ACT_SCENERY[0];
    const scr = document.getElementById("screen-cinema");
    scr.className = "screen cinema-screen act-theme-" + actIndex;
    show("cinema");
    typeLine();
}
function typeLine() {
    const el = document.getElementById("cinema-text");
    const line = cinemaState.lines[cinemaState.i];
    el.textContent = "";
    cinemaState.typing = true;
    document.getElementById("cinema-next").textContent =
        cinemaState.i < cinemaState.lines.length - 1 ? "▶ Continue" : "▶ Onward";
    let c = 0;
    const iv = setInterval(() => {
        if (!cinemaState) return clearInterval(iv);
        el.textContent = line.slice(0, ++c);
        if (c % 3 === 0) SFX.type();
        if (c >= line.length) { clearInterval(iv); cinemaState.typing = false; }
    }, 26);
    cinemaState.cancelType = () => { clearInterval(iv); el.textContent = line; cinemaState.typing = false; };
}
function cinemaAdvance() {
    if (!cinemaState) return;
    if (cinemaState.typing) return cinemaState.cancelType();
    cinemaState.i++;
    if (cinemaState.i < cinemaState.lines.length) typeLine();
    else cinemaEnd();
}
function cinemaEnd() {
    const done = cinemaState && cinemaState.onDone;
    cinemaState = null;
    if (done) done();
}
document.getElementById("cinema-next").addEventListener("click", cinemaAdvance);
document.getElementById("cinema-skip").addEventListener("click", cinemaEnd);

// ---------------- LEADERBOARD (per-status, hero centered) ----------------
// Per the plan: NO global board. Each status has its own ladder, the hero
// sits mid-board, and rivals drift daily — fall behind and they pass you.
const RIVAL_NAMES = [
    "MacroSlayer99", "Row4Raider", "GrimHunterX", "CoverThreeKing", "SwitchStickSam",
    "TheDragLord", "FlatzOnFlatz", "MindsEye16", "NoMacroMike", "FutureSelfFred",
    "BaitMasterB", "TwoMississippi", "MarkerGuard", "YacAttack21", "ChessNotCheckers",
    "PreSnapProphet", "TheReadWolf", "HalfBackHero", "ZoneWhisperer", "ClutchCaller"
];
function dayNumber() { return Math.floor(Date.now() / 864e5); }
function seededRand(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}
function renderBoard() {
    const rank = RANKS[S.rank];
    document.getElementById("board-title").textContent = `${rank.icon} ${rank.name} Leaderboard`;
    const list = document.getElementById("board-list");
    list.innerHTML = "";
    const day = dayNumber();
    const myXp = S.xp;
    // 4 rivals ahead, 4 behind; gaps drift daily so the board breathes
    const rows = [];
    const usedNames = new Set();
    const pickName = seed => {
        let i = Math.floor(seededRand(seed) * RIVAL_NAMES.length);
        while (usedNames.has(RIVAL_NAMES[i % RIVAL_NAMES.length])) i++;
        const name = RIVAL_NAMES[i % RIVAL_NAMES.length];
        usedNames.add(name);
        return name;
    };
    for (let k = 4; k >= 1; k--) {
        const drift = Math.floor(seededRand(day * 7 + k * 13 + S.rank * 31) * 40);
        rows.push({ name: pickName(day * 3 + k * 5 + S.rank * 11), xp: myXp + k * 35 + drift, me: false });
    }
    rows.push({ name: S.heroName || "YOU — the Hero", xp: myXp, me: true });
    for (let k = 1; k <= 4; k++) {
        const drift = Math.floor(seededRand(day * 11 + k * 17 + S.rank * 29) * 30);
        rows.push({ name: pickName(day * 13 + k * 19 + S.rank * 7), xp: Math.max(0, myXp - k * 30 - drift), me: false });
    }
    rows.forEach((r, i) => {
        const div = document.createElement("div");
        div.className = "board-row" + (r.me ? " board-me" : "");
        const delta = r.xp - myXp;
        div.innerHTML = `
            <span class="board-pos">#${i + 1}</span>
            <span class="board-icon">${r.me ? "🐺" : "🎮"}</span>
            <span class="board-name">${r.name}</span>
            <span class="board-xp">⚡ ${r.xp}</span>
            <span class="board-delta">${r.me ? "← YOU" :
                delta > 0 ? `${delta} ahead` : `${-delta} behind`}</span>`;
        list.appendChild(div);
    });
    const chase = rows[3];
    const threat = rows[5];
    const note = document.createElement("div");
    note.className = "board-callout";
    note.innerHTML = `🎯 <strong>${chase.name}</strong> is only ${chase.xp - myXp} XP ahead — one battle could pass them.
        &nbsp;⚠️ <strong>${threat.name}</strong> is ${myXp - threat.xp} XP behind you and climbing daily.`;
    list.appendChild(note);
}

// ---------------- LESSON FLOW ----------------
// Per the course structure: Lesson -> Training Plan -> Cheat Sheet -> Quiz.
// The quiz battle only unlocks after studying; XP only flows from winning it.
let L = null; // lesson state
const LESSON_SECTIONS = [
    { key: "points", label: "📖 Lesson", next: "Next: Training Plan →" },
    { key: "drills", label: "🏋️ Training Plan", next: "Next: Cheat Sheet →" },
    { key: "cheats", label: "📋 Cheat Sheet", next: "⚔️ Ready to defeat the Mainstream Madden Minions?" }
];
function chapterOf(stg) {
    const chapters = LESSON_CONTENT[stg.zone] || [];
    return chapters[Math.min(stg.stageInAct, chapters.length - 1)];
}
function showLesson(stageIndex) {
    const stg = STAGES[stageIndex];
    L = { stageIndex, step: 0 };
    document.getElementById("lesson-loc").textContent = `${stg.act} · ${stg.city}`;
    document.getElementById("lesson-title").textContent = chapterOf(stg).title;
    renderLessonStep();
    show("lesson");
}
function renderLessonStep() {
    const stg = STAGES[L.stageIndex];
    const chapter = chapterOf(stg);
    const section = LESSON_SECTIONS[L.step];
    document.getElementById("lesson-section-title").textContent = section.label;
    const ul = document.getElementById("lesson-content");
    ul.innerHTML = "";
    chapter[section.key].forEach(line => {
        const li = document.createElement("li");
        li.textContent = line;
        ul.appendChild(li);
    });
    document.querySelectorAll(".lesson-step").forEach((el, i) => {
        el.classList.toggle("step-active", i === L.step);
        el.classList.toggle("step-done", i < L.step);
    });
    document.getElementById("lesson-next").textContent = section.next;
    const backBtn = document.getElementById("lesson-back");
    backBtn.textContent = L.step === 0
        ? (S.lessonSeen[L.stageIndex] ? "⚔️ Skip to battle (studied before)" : "← Back to map")
        : "← Back";
}
document.getElementById("lesson-next").addEventListener("click", () => {
    if (!L) return;
    SFX.click();
    if (L.step < LESSON_SECTIONS.length - 1) {
        L.step++;
        renderLessonStep();
    } else {
        // Studied all three sections -> the quiz battle begins
        S.lessonSeen[L.stageIndex] = true;
        save();
        const idx = L.stageIndex;
        L = null;
        beginBattle(idx);
    }
});
document.getElementById("lesson-back").addEventListener("click", () => {
    if (!L) return;
    SFX.click();
    if (L.step > 0) {
        L.step--;
        renderLessonStep();
    } else if (S.lessonSeen[L.stageIndex]) {
        const idx = L.stageIndex;
        L = null;
        beginBattle(idx);
    } else {
        L = null;
        renderMap();
        show("map");
    }
});

// ---------------- BATTLE ----------------
function startBattle(stageIndex) {
    if (stageLockedByMembership(stageIndex)) { showGate(); return; }
    // First arrival in a city triggers the Guide's cinematic scene
    if (!S.seenCinema[stageIndex]) {
        S.seenCinema[stageIndex] = true;
        save();
        const stg0 = STAGES[stageIndex];
        const lines = [
            ACT_ARRIVALS[stg0.actIndex].replace("{city}", stg0.city),
            ACT_GUIDANCE[stg0.actIndex],
            `You have until the minions find you to study today's lesson. Learn it well — then we fight ${stg0.enemy.name}.`
        ];
        playCinema(lines, stg0.actIndex, () => showLesson(stageIndex));
        return;
    }
    showLesson(stageIndex);
}

function beginBattle(stageIndex) {
    const stg = STAGES[stageIndex];
    B = {
        stageIndex, stg,
        heroHp: heroMaxHp(),
        enemyHp: stg.enemy.hp,
        combo: 0,
        correct: 0, total: 0,
        coinsEarned: 0,
        q: null,
        locked: false,
        whisperUsed: false
    };
    document.getElementById("screen-battle").className = "screen act-theme-" + stg.actIndex;
    document.getElementById("battle-location").textContent = `${stg.act} · ${stg.city}`;
    document.getElementById("enemy-name").textContent = stg.enemy.name;
    document.getElementById("enemy-sprite").textContent = stg.enemy.sprite;
    renderBars();
    renderItems();
    show("battle");
    narrate(stg.type === "minion"
        ? `A ${stg.enemy.name} blocks your path, chanting the Grim-master's song. It lunges — the world pauses…`
        : stg.type === "general"
        ? `⚠️ ${stg.enemy.name} commands this city. Timed combat: ${stg.timer} seconds per read. Steel your mind…`
        : `👿 "So. The little hero collected his chess pieces." The Grim-master rises. ${stg.timer} seconds per read. This is the war for every mind in the Madden world.`);
    setTimeout(askQuestion, 1400);
}

function narrate(text) {
    document.getElementById("battle-narration").innerHTML = text;
}

function renderBars() {
    const hMax = heroMaxHp();
    document.getElementById("hero-hp-fill").style.width = Math.max(0, B.heroHp / hMax * 100) + "%";
    document.getElementById("hero-hp-text").textContent = `${Math.max(0, B.heroHp)} / ${hMax} HP`;
    document.getElementById("enemy-hp-fill").style.width = Math.max(0, B.enemyHp / B.stg.enemy.hp * 100) + "%";
    document.getElementById("enemy-hp-text").textContent = `${Math.max(0, B.enemyHp)} / ${B.stg.enemy.hp} HP`;
    document.getElementById("combo-meter").textContent = B.combo >= 2 ? `🔥 ${B.combo}x COMBO` : "";
}

function askQuestion() {
    if (!B) return;
    B.q = nextQuestion(B.stg.zone);
    B.locked = false;
    B.total++;
    const qBox = document.getElementById("question-box");
    document.getElementById("question-text").textContent = B.q.q;
    const opts = document.getElementById("question-options");
    opts.innerHTML = "";
    B.q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.dataset.index = i;
        btn.addEventListener("click", () => answer(i, btn));
        opts.appendChild(btn);
    });
    qBox.classList.remove("hidden");
    narrate("⚔️ The enemy strikes — <strong>answer to counter!</strong>");
    startTimer();
    save();
}

function startTimer() {
    stopTimer();
    if (!B.stg.timer) return;
    let remain = B.stg.timer;
    const el = document.getElementById("battle-timer");
    el.classList.remove("hidden");
    document.getElementById("timer-value").textContent = remain + "s";
    timerHandle = setInterval(() => {
        remain--;
        document.getElementById("timer-value").textContent = remain + "s";
        el.classList.toggle("timer-low", remain <= 5);
        if (remain <= 0) {
            stopTimer();
            if (B && !B.locked) answer(-1, null); // timeout = wrong
        }
    }, 1000);
}
function stopTimer() {
    if (timerHandle) clearInterval(timerHandle);
    timerHandle = null;
    document.getElementById("battle-timer").classList.add("hidden");
}

function answer(choice, btnEl) {
    if (!B || B.locked) return;
    B.locked = true;
    stopTimer();
    const correct = choice === B.q.answer;
    const optBtns = document.querySelectorAll(".option-btn");
    optBtns.forEach(b => {
        b.disabled = true;
        const i = Number(b.dataset.index);
        if (i === B.q.answer) b.classList.add("reveal-correct");
        else if (b === btnEl && !correct) b.classList.add("reveal-wrong");
    });

    if (correct) {
        SFX.correct();
        B.combo++;
        B.correct++;
        const dmg = heroDmg() + Math.min(B.combo - 1, 5) * 3;
        B.enemyHp -= dmg;
        B.coinsEarned += 5;   // journey quiz answers earn Brain Cells (XP comes only from finishing the lesson)
        hitAnim("enemy-box", "hero-sprite");
        narrate(`💥 <strong>BOOM!</strong> Your wolf lands a ${dmg}-damage blow!` +
            (B.combo >= 2 ? ` 🔥 ${B.combo}x combo!` : "") +
            `<div class="lore">“${B.q.lore}”</div>`);
    } else {
        SFX.wrong();
        B.combo = 0;
        const raw = 12 + B.stg.actIndex * 4 + (B.stg.type !== "minion" ? 6 : 0);
        const dmg = Math.max(5, raw - heroDef());
        B.heroHp -= dmg;
        hitAnim("hero-box", "enemy-sprite");
        narrate((choice === -1 ? "⏱ <strong>Too slow!</strong>" : "❌ <strong>Wrong read!</strong>") +
            ` The ${B.stg.enemy.name} strikes you for ${dmg} damage.` +
            `<div class="lore">The truth: “${B.q.options[B.q.answer]}”</div>`);
        // Second Wind auto-revive
        if (B.heroHp <= 0 && (S.items.c3 || 0) > 0) {
            S.items.c3--;
            B.heroHp = 50;
            narrate(`🌪️ <strong>Second Wind!</strong> Manu's voice pulls you back to your feet — 50 HP restored. The relic crumbles.`);
        }
    }
    renderBars();
    renderItems();
    document.getElementById("question-box").classList.add("hidden");
    save();

    setTimeout(() => {
        if (B.enemyHp <= 0) return winBattle();
        if (B.heroHp <= 0) return loseBattle();
        askQuestion();
    }, 2200);
}

function hitAnim(boxId, attackerId) {
    const box = document.getElementById(boxId);
    const atk = document.getElementById(attackerId);
    box.classList.remove("shake"); atk.classList.remove("attack");
    void box.offsetWidth;
    box.classList.add("shake"); atk.classList.add("attack");
}

// ---------------- BATTLE ITEMS ----------------
function renderItems() {
    const wrap = document.getElementById("battle-items");
    wrap.innerHTML = "";
    [["c1", "🧪 Potion"], ["c2", "💬 Whisper"]].forEach(([id, label]) => {
        const count = S.items[id] || 0;
        if (count <= 0) return;
        const btn = document.createElement("button");
        btn.className = "item-btn";
        btn.textContent = `${label} ×${count}`;
        btn.addEventListener("click", () => useItem(id));
        wrap.appendChild(btn);
    });
    const sw = S.items.c3 || 0;
    if (sw > 0) {
        const tag = document.createElement("span");
        tag.className = "item-passive";
        tag.textContent = `🌪️ Second Wind ready ×${sw}`;
        wrap.appendChild(tag);
    }
}

function useItem(id) {
    if (!B || (S.items[id] || 0) <= 0) return;
    if (id === "c1") {
        S.items.c1--;
        B.heroHp = Math.min(heroMaxHp(), B.heroHp + 35);
        renderBars();
    } else if (id === "c2") {
        if (B.locked || document.getElementById("question-box").classList.contains("hidden")) return;
        S.items.c2--;
        // remove two wrong options
        const wrong = [...document.querySelectorAll(".option-btn")]
            .filter(b => Number(b.dataset.index) !== B.q.answer && !b.disabled);
        wrong.sort(() => Math.random() - 0.5).slice(0, 2).forEach(b => {
            b.disabled = true;
            b.classList.add("eliminated");
        });
    }
    renderItems();
    save();
}

// ---------------- WIN / LOSE ----------------
function winBattle() {
    stopTimer();
    SFX.win();
    const stg = B.stg;
    const isBoss = stg.type !== "minion";
    const isFinal = stg.type === "grimmaster";
    const acc = Math.round(B.correct / B.total * 100);

    let bonus = stg.type === "minion" ? 25 + stg.actIndex * 10
              : stg.type === "general" ? 100 + stg.actIndex * 30 : 500;
    // XP is ONLY awarded here — for successfully completing the full lesson
    // (study -> training plan -> cheat sheet -> quiz battle won)
    const lessonXp = stg.type === "minion" ? 60 : stg.type === "general" ? 200 : 1200;
    S.coins += B.coinsEarned + bonus;
    S.xp += lessonXp;
    // Lesson-city cleared -> advance to the next lesson, standing on the travel-city
    // before it (S.atLesson=false) so the next daily mission carries the hero across.
    S.stage = Math.min(B.stageIndex + 1, STAGES.length);
    S.atLesson = false;
    if (isBoss) S.pieces = Math.min(16, S.pieces + (isFinal ? 4 : 3));

    // Stars for the journey map: 100% = 3★, 80%+ = 2★, else 1★
    const starsEarned = acc >= 100 ? 3 : acc >= 80 ? 2 : 1;
    S.stars[B.stageIndex] = Math.max(S.stars[B.stageIndex] || 0, starsEarned);

    // Rank progression: each boss defeated raises the ladder
    let rankMsg = "";
    if (isBoss) {
        const newRank = Math.min(RANKS.length - 1, stg.actIndex + (isFinal ? 2 : 1));
        if (newRank > S.rank) {
            S.rank = newRank;
            SFX.rankup();
            const r = RANKS[S.rank];
            rankMsg = `<p class="rankup">${r.icon} <strong>RANK UP → ${r.name}!</strong><br>
                <em>The Discord town criers announce your ascension to all aspiring Grandmasters.</em></p>`;
        }
    }
    save();

    const chapter = chapterOf(stg);
    const body = `
        <p>The <strong>${stg.enemy.name}</strong> falls! ${stg.city} is liberated.</p>
        <p>📚 <strong>Lesson complete: “${chapter.title}”</strong> — ⚡ +${lessonXp} XP</p>
        <p>🧠 +${B.coinsEarned + bonus} Brain Cells &nbsp;·&nbsp; 🎯 ${acc}% quiz accuracy</p>
        ${isBoss && !isFinal ? `<p>♟ You recover <strong>chess pieces</strong> from the General's vault! (${S.pieces}/16)</p>` : ""}
        ${rankMsg}
        ${isFinal ? `
            <p>A golden chess piece appears on your map. A blinding <strong>light of freedom</strong> transcends the
            palace, glowing across every city you liberated — killing all evil it touches.</p>
            <p><em>"The power I had was inside you the whole time, hero. You see that now. My work is done."
            — Manu fades, smiling.</em></p>
            <p>🐺 <strong>You are a SUPER GRANDMASTER.</strong> The first 10 to reach this receive the exclusive wolf design.</p>` : ""}
        ${isBoss && !isFinal && B.stageIndex === GM_GATE_STAGE - 1 && !S.gmMember ? `
            <p>🔐 <strong>The Grim Frontier rises ahead.</strong> The road beyond the 16 Spaces belongs to
            <strong>GM Members</strong> — unlock GM Membership to continue your march.</p>` : ""}
        ${!isFinal ? `<p><em>"Well fought. But rest, hero — tomorrow's battle will be harder." — Manu</em></p>` : ""}`;

    showModal(isFinal ? "🌟" : isBoss ? "♟" : "🏆",
        isFinal ? "THE MADDEN WORLD IS FREE!" : isBoss ? "General Defeated!" : "Victory!",
        body, isFinal ? "Bask in the light" : "Onward", () => {
            B = null;
            renderMap();
            show("map");
        });
}

function loseBattle() {
    stopTimer();
    SFX.lose();
    const stg = B.stg;
    // Doc rules: minion loss = dragged 1 city back (jail); boss loss = booted to start of the act
    let msg;
    if (stg.type === "minion") {
        // Knocked back onto the travel-road before this city — must re-travel (daily mission) to re-enter
        S.atLesson = false;
        msg = `<p>The grim minions spotted you and hauled you to a jail <strong>1 city further</strong> from the power plant.</p>`;
    } else {
        S.stage = STAGES.findIndex(s => s.actIndex === stg.actIndex);
        S.atLesson = true;
        msg = `<p>The ${stg.enemy.name} was too strong. You are booted back to the <strong>start of this act</strong>.</p>`;
    }
    S.coins += B.coinsEarned; // keep the Brain Cells you earned — but no XP: the lesson wasn't completed
    save();
    showModal("⛓️", "Captured!",
        msg + `<p>You keep 🧠 +${B.coinsEarned} Brain Cells from the fight — but the lesson stays incomplete: <strong>no XP</strong> until you defeat this enemy.</p>
        <p><em>"Your mental must be top notch, hero. Study, re-arm at the Armory, and strike again." — Manu</em></p>`,
        "Back to the map", () => {
            B = null;
            renderMap();
            show("map");
        });
}

// ---------------- SHOP ----------------
function renderShop() {
    const grid = document.getElementById("shop-grid");
    grid.innerHTML = "";
    SHOP_ITEMS.forEach(item => {
        const owned = item.slot === "item" ? (S.items[item.id] || 0)
                    : (S.weapon === item.id || S.armor === item.id) ? "E"
                    : null;
        const card = document.createElement("div");
        card.className = "shop-card";
        const statLine = item.dmg ? `⚔️ +${item.dmg} ATK` : item.def ? `🛡️ −${item.def} DMG${item.hp ? ` · ❤️ +${item.hp} HP` : ""}` : "🎒 Consumable";
        card.innerHTML = `
            <div class="shop-icon">${item.icon}</div>
            <div class="shop-name">${item.name} ${owned === "E" ? `<span class="equipped-tag">EQUIPPED</span>` : owned ? `<span class="equipped-tag">×${owned}</span>` : ""}</div>
            <div class="shop-stat">${statLine}</div>
            <div class="shop-desc">${item.desc}</div>`;
        const btn = document.createElement("button");
        btn.className = "btn-primary shop-buy";
        if (owned === "E") {
            btn.textContent = "Equipped";
            btn.disabled = true;
        } else {
            btn.textContent = `Buy — 🧠 ${item.cost}`;
            btn.disabled = S.coins < item.cost;
            btn.addEventListener("click", () => buyItem(item));
        }
        card.appendChild(btn);
        grid.appendChild(card);
    });
}

function buyItem(item) {
    if (S.coins < item.cost) return;
    SFX.coin();
    S.coins -= item.cost;
    if (item.slot === "weapon") S.weapon = item.id;
    else if (item.slot === "armor") S.armor = item.id;
    else S.items[item.id] = (S.items[item.id] || 0) + 1;
    save();
    updateHud();
    renderShop();
}

// ---------------- PROFILE ----------------
function renderProfile() {
    const r = RANKS[S.rank];
    const w = SHOP_ITEMS.find(i => i.id === S.weapon);
    const a = SHOP_ITEMS.find(i => i.id === S.armor);
    document.getElementById("profile-summary").innerHTML =
        `${r.icon} <strong>${r.name}</strong> · ⚡ ${S.xp} XP · 🧠 ${S.coins} Brain Cells · 🔥 ${S.streak}-day streak<br>
         ⚔️ ${w ? w.icon + " " + w.name : "Bare fists"} (+${heroDmg()} ATK) ·
         🛡️ ${a ? a.icon + " " + a.name : "No armor"} (−${heroDef()} DMG, ${heroMaxHp()} HP)`;
    const ladder = document.getElementById("rank-ladder");
    ladder.innerHTML = "";
    RANKS.forEach((rank, i) => {
        const li = document.createElement("div");
        li.className = "rank-row " + (i < S.rank ? "rank-past" : i === S.rank ? "rank-now" : "rank-locked");
        li.innerHTML = `<span class="rank-icon">${rank.icon}</span>
            <span class="rank-name">${rank.name}</span>
            <span class="rank-req">${i === S.rank ? "← YOU ARE HERE" : rank.req}</span>`;
        ladder.appendChild(li);
    });
}

// ---------------- WIRING ----------------
document.getElementById("btn-start").addEventListener("click", () => {
    const firstRun = !S.started;
    S.started = true;
    if (firstRun && !S.heroName) {
        const n = prompt("Name your hero, aspiring Grandmaster:", "");
        if (n && n.trim()) S.heroName = n.trim().slice(0, 20);
    }
    touchDaily();
    save();
    if (firstRun) {
        playCinema([
            "So… you finally woke up" + (S.heroName ? ", " + S.heroName : ", hero") + ". Good. I don't have long — my voice can only reach you in bursts.",
            "The Grim-master rules everything you see. His minions gave up their minds for macros. You will NOT.",
            "Sixteen chess pieces. Hidden across his cities. Recover them, and we end this at his Mind Enslavement Plant.",
            "Your controller is useless here. Your MIND is the weapon. Now — your first city awaits."
        ], 0, () => { renderMap(); show("map"); });
    } else {
        renderMap();
        show("map");
    }
});
document.getElementById("hud-board").addEventListener("click", () => {
    if (B && !confirm("Flee the battle? The city remains unliberated.")) return;
    B = null;
    renderBoard();
    show("board");
});
document.getElementById("hud-sound").addEventListener("click", () => {
    S.sound = !S.sound;
    save();
    document.getElementById("hud-sound").textContent = S.sound ? "🔊" : "🔇";
    if (S.sound) SFX.click();
});
document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Erase your entire journey and start over as a Pawn?")) {
        localStorage.removeItem(SAVE_KEY);
        load();
        location.reload();
    }
});
document.getElementById("btn-daily").addEventListener("click", startDailyDispatch);
document.getElementById("hud-home").addEventListener("click", () => {
    if (B && !confirm("Flee the battle? The city remains unliberated.")) return;
    B = null;
    renderMap();
    show("map");
});
document.getElementById("hud-shop").addEventListener("click", () => {
    if (B && !confirm("Flee the battle? The city remains unliberated.")) return;
    B = null;
    renderShop();
    show("shop");
});
document.getElementById("hud-profile").addEventListener("click", () => {
    if (B && !confirm("Flee the battle? The city remains unliberated.")) return;
    B = null;
    renderProfile();
    show("profile");
});

// ---------------- BOOT ----------------
load();
if (S.started) {
    document.getElementById("btn-start").textContent = "⚔️ Continue Your Mission";
    document.getElementById("btn-reset").classList.remove("hidden");
}
document.getElementById("hud-sound").textContent = S.sound ? "🔊" : "🔇";
updateHud();
