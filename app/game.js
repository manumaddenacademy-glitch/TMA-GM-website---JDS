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
    act.stages.map(s => ({ ...s, zone: act.zone, act: act.act, actIndex: ai })));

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
        stage: 0,               // index into STAGES = current city
        rank: 0,
        coins: 0,
        xp: 0,
        pieces: 0,              // chess pieces recovered (of 16)
        weapon: null, armor: null,
        items: {},              // consumable id -> count
        streak: 0, lastPlay: null,
        usedQuestions: {}       // zone -> [indices] asked this battle-cycle
    };
}

function load() {
    try { S = JSON.parse(localStorage.getItem(SAVE_KEY)) || defaultSave(); }
    catch { S = defaultSave(); }
}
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
        if (S.stage > 0 && STAGES[S.stage - 1].actIndex === STAGES[S.stage].actIndex) S.stage -= 1;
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

// ---------------- SCREENS ----------------
const screens = ["title", "map", "battle", "shop", "profile"];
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

// ---------------- MAP ----------------
function renderMap() {
    const wrap = document.getElementById("map-acts");
    wrap.innerHTML = "";
    let idx = 0;
    CAMPAIGN.forEach(act => {
        const actEl = document.createElement("div");
        actEl.className = "map-act";
        const done = act.stages.every((_, i) => (idxOf(act, i)) < S.stage);
        actEl.innerHTML = `<div class="act-title ${done ? "act-done" : ""}">${act.act}</div>`;
        const row = document.createElement("div");
        row.className = "city-row";
        act.stages.forEach(stg => {
            const i = idx++;
            const node = document.createElement("button");
            const state = i < S.stage ? "cleared" : i === S.stage ? "current" : "locked";
            node.className = `city-node ${state} type-${stg.type}`;
            node.innerHTML = `
                <div class="city-sprite">${i < S.stage ? "✅" : stg.enemy.sprite}</div>
                <div class="city-name">${stg.city}</div>
                <div class="city-sub">${i < S.stage ? "Liberated" :
                    stg.type === "minion" ? "Minion battle" :
                    stg.type === "general" ? `⏱ General — ${stg.timer}s/question` :
                    `⏱ FINAL BOSS — ${stg.timer}s/question`}</div>`;
            if (state === "current") {
                node.addEventListener("click", () => startBattle(i));
                node.title = "Your current city — fight!";
            } else {
                node.disabled = true;
            }
            row.appendChild(node);
        });
        actEl.appendChild(row);
        wrap.appendChild(actEl);
    });
    document.getElementById("pieces-count").textContent = S.pieces;
    document.getElementById("map-subtitle").textContent = S.stage >= STAGES.length
        ? "The Grim World is free. The light of freedom shines on every city you liberated."
        : `Current position: ${STAGES[S.stage].city} — ${STAGES.length - S.stage} cities from the Plant.`;
    document.getElementById("daily-banner").classList.toggle("hidden", S.stage >= STAGES.length);
}
function idxOf(act, stageInAct) {
    let n = 0;
    for (const a of CAMPAIGN) {
        if (a === act) return n + stageInAct;
        n += a.stages.length;
    }
    return -1;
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

// ---------------- BATTLE ----------------
function startBattle(stageIndex) {
    const stg = STAGES[stageIndex];
    B = {
        stageIndex, stg,
        heroHp: heroMaxHp(),
        enemyHp: stg.enemy.hp,
        combo: 0,
        correct: 0, total: 0,
        coinsEarned: 0, xpEarned: 0,
        q: null,
        locked: false,
        whisperUsed: false
    };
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
        B.combo++;
        B.correct++;
        const dmg = heroDmg() + Math.min(B.combo - 1, 5) * 3;
        B.enemyHp -= dmg;
        B.coinsEarned += 5;
        B.xpEarned += 10;
        hitAnim("enemy-box", "hero-sprite");
        narrate(`💥 <strong>BOOM!</strong> Your wolf lands a ${dmg}-damage blow!` +
            (B.combo >= 2 ? ` 🔥 ${B.combo}x combo!` : "") +
            `<div class="lore">“${B.q.lore}”</div>`);
    } else {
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
    const stg = B.stg;
    const isBoss = stg.type !== "minion";
    const isFinal = stg.type === "grimmaster";
    const acc = Math.round(B.correct / B.total * 100);

    let bonus = stg.type === "minion" ? 25 + stg.actIndex * 10
              : stg.type === "general" ? 100 + stg.actIndex * 30 : 500;
    let xpBonus = stg.type === "minion" ? 40 : stg.type === "general" ? 150 : 1000;
    S.coins += B.coinsEarned + bonus;
    S.xp += B.xpEarned + xpBonus;
    S.stage = Math.min(B.stageIndex + 1, STAGES.length);
    if (isBoss) S.pieces = Math.min(16, S.pieces + (isFinal ? 4 : 3));

    // Rank progression: each boss defeated raises the ladder
    let rankMsg = "";
    if (isBoss) {
        const newRank = Math.min(RANKS.length - 1, stg.actIndex + (isFinal ? 2 : 1));
        if (newRank > S.rank) {
            S.rank = newRank;
            const r = RANKS[S.rank];
            rankMsg = `<p class="rankup">${r.icon} <strong>RANK UP → ${r.name}!</strong><br>
                <em>The Discord town criers announce your ascension to all aspiring Grandmasters.</em></p>`;
        }
    }
    save();

    const body = `
        <p>The <strong>${stg.enemy.name}</strong> falls! ${stg.city} is liberated.</p>
        <p>🧠 +${B.coinsEarned + bonus} Brain Cells &nbsp;·&nbsp; ⚡ +${B.xpEarned + xpBonus} XP &nbsp;·&nbsp; 🎯 ${acc}% accuracy</p>
        ${isBoss && !isFinal ? `<p>♟ You recover <strong>chess pieces</strong> from the General's vault! (${S.pieces}/16)</p>` : ""}
        ${rankMsg}
        ${isFinal ? `
            <p>A golden chess piece appears on your map. A blinding <strong>light of freedom</strong> transcends the
            palace, glowing across every city you liberated — killing all evil it touches.</p>
            <p><em>"The power I had was inside you the whole time, hero. You see that now. My work is done."
            — Manu fades, smiling.</em></p>
            <p>🐺 <strong>You are a SUPER GRANDMASTER.</strong> The first 10 to reach this receive the exclusive wolf design.</p>` : ""}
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
    const stg = B.stg;
    // Doc rules: minion loss = dragged 1 city back (jail); boss loss = booted to start of the act
    let msg;
    if (stg.type === "minion") {
        if (S.stage > 0 && STAGES[S.stage - 1].actIndex === stg.actIndex) S.stage -= 1;
        msg = `<p>The grim minions spotted you and hauled you to a jail <strong>1 city further</strong> from the power plant.</p>`;
    } else {
        S.stage = STAGES.findIndex(s => s.actIndex === stg.actIndex);
        msg = `<p>The ${stg.enemy.name} was too strong. You are booted back to the <strong>start of this act</strong>.</p>`;
    }
    S.coins += B.coinsEarned; // keep what you earned
    S.xp += B.xpEarned;
    save();
    showModal("⛓️", "Captured!",
        msg + `<p>You keep 🧠 +${B.coinsEarned} and ⚡ +${B.xpEarned} XP from the fight.</p>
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
    S.started = true;
    touchDaily();
    save();
    renderMap();
    show("map");
});
document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Erase your entire journey and start over as a Pawn?")) {
        localStorage.removeItem(SAVE_KEY);
        load();
        location.reload();
    }
});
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
updateHud();
