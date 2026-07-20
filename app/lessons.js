// ============================================================
// TMA: Rise of the Grandmaster — Lesson Content
// Mirrors the TMA Course PPTX Builder structure:
// Lesson -> Training Plan -> Cheat Sheet -> Quiz (battle).
// XP is ONLY earned by completing a full lesson successfully.
// One chapter per city, keyed by zone.
// ============================================================

const LESSON_CONTENT = {

    spaces16: [
        {
            title: "The Board: Seeing the 16 Spaces",
            points: [
                "The field is not grass — it's a chessboard: 4 rows × 4 columns = 16 attackable spaces.",
                "Every route, every zone, every read lives inside one of those 16 spaces.",
                "Madden is chess, not Fortnite. The speed that matters is the processing speed in your HEAD.",
                "80% of the chess match is knowing WHICH of the 16 Spaces will be attacked."
            ],
            drills: [
                "In practice mode, freeze pre-snap and name the 16 spaces out loud, row by row.",
                "Watch one of your recent games: pause 5 pass plays and call out which space the throw attacked.",
                "Draw the 4×4 grid from memory before your next session."
            ],
            cheats: [
                "Rows 1–4: deep → short. Columns 1–4: left → right.",
                "Row 1 = deep shots · Row 4 = flats, drags, screens.",
                "Ask every snap: which spaces are GUARDED, which are NAKED?"
            ]
        },
        {
            title: "Why Macro Copiers Lose",
            points: [
                "Mainstream Madden chants 'copy my macros or lose' — but macros are memorization, not reading.",
                "Take the macro away and the copier is blind; a reader is never blind.",
                "Every shell leaves spaces unguarded. Example: Cover 3 corners bail deep — the flats (outside Row 4) go naked.",
                "Your job is not to memorize plays. It's to find the naked space, every snap."
            ],
            drills: [
                "Run Cover 3 in practice mode as defense — watch which spaces NO defender ends up standing in.",
                "Call one play you've never used and beat a defense purely by finding the open space.",
                "Name the weakness of Cover 2 and Cover 4 using rows/columns, not route names."
            ],
            cheats: [
                "Cover 3 → flats naked (outside Row 4).",
                "Every coverage = a pattern of guarded spaces with holes.",
                "Reader > memorizer, every time the meta shifts."
            ]
        },
        {
            title: "The Old Math: 8 Defenders, 16 Spaces",
            points: [
                "Max coverage = 3-man rush + 8 in coverage. Static zones guard 1 space each.",
                "16 spaces − 8 static defenders = 8 spaces WIDE OPEN, even in max coverage.",
                "Madden gives quarterbacks more time than the NFL's 2–2.5 seconds — so open spaces get found.",
                "This is why crossers and corner routes felt unguardable for years."
            ],
            drills: [
                "Set a max-coverage defense in practice mode and count the open spaces against 4 verts + drags.",
                "Time your own average time-to-throw across 10 plays.",
                "Identify which 8 spaces YOUR favorite defense leaves open."
            ],
            cheats: [
                "16 − 8 = 8 open. The old world's unbeatable math.",
                "More time to throw = naked spaces WILL be found.",
                "Know your own defense's holes before your opponent does."
            ]
        },
        {
            title: "Proof & The Reader's Eye",
            points: [
                "Mark Dettling: 55 years old, dyslexic, 80-hour weeks — battled 25-year-old pros for a $250k tournament seat.",
                "His weapon wasn't reflexes. He learned to SEE the 16 Spaces in his mind's eye.",
                "Experience beats finger speed: chess Grandmasters peak in their late 20s–30s.",
                "Target: diagnose where the attack lands within 2 Mississippi of the snap."
            ],
            drills: [
                "10 plays in practice mode: say the attacked space aloud within 2 seconds of the snap.",
                "Re-watch a loss and find 3 plays where you reacted instead of read.",
                "One full game where your ONLY goal is naming spaces — ignore the score."
            ],
            cheats: [
                "You don't need a high IQ — you need the 4×4 grid in your mind's eye.",
                "2 Mississippi: the read window.",
                "Wisdom > reflexes. Your reps are your edge."
            ]
        }
    ],

    pregame: [
        {
            title: "The Three Pillars: Mechanics, META, MENTAL",
            points: [
                "Mechanics ✓ + META ✓ is NOT enough — warriors with both still get slaughtered by 'bots'.",
                "The missing pillar is the MENTAL: situational thinking nobody in Mainstream Madden teaches.",
                "The MENTAL is invisible on film — which is why the minions never find it.",
                "Every lesson in this academy sharpens the MENTAL first."
            ],
            drills: [
                "Grade yourself 1–10 on each pillar honestly. Write it down.",
                "Pick your last loss: was it hands (mechanics), knowledge (META), or decisions (MENTAL)?",
                "Set one MENTAL goal for your next session (e.g. 'no forced deep balls on 3rd & long')."
            ],
            cheats: [
                "Mechanics = hands · META = knowledge · MENTAL = decisions.",
                "Most losses that 'feel unlucky' are MENTAL losses.",
                "Grade the pillar, then train the pillar."
            ]
        },
        {
            title: "Scouting: Film Is a Confession",
            points: [
                "Every enemy has habits — film is where their habits confess.",
                "Hunt their defensive tendencies: the shells and adjustments they lean on under pressure.",
                "A scouted opponent is a solved opponent; an unscouted one is a coin flip.",
                "Scout yourself too — your opponent is circling YOUR favorite play right now."
            ],
            drills: [
                "Before your next ranked match, watch 5 minutes of your own film and find your most repeated call.",
                "Chart an opponent's 3rd-down defensive calls for one game.",
                "Write down your top 3 tendencies an enemy could exploit."
            ],
            cheats: [
                "Tendencies under pressure = the truest film.",
                "Chart 3rd downs first — that's where habits live.",
                "If you can't name your own tendencies, your opponent will."
            ]
        },
        {
            title: "The Playbook Is an Arsenal",
            points: [
                "A playbook is not a pile of tricks — each play is a counter forged for a specific enemy look.",
                "Organize by situation: openers, 3rd-and-short, 3rd-and-long, red zone, 2-minute.",
                "When they bury your favorite weapon, the prepared hero draws the next one.",
                "Depth chart = pieces on a board: place each warrior where the enemy's weakest defender must face him."
            ],
            drills: [
                "Build a 10-play script: 2 openers, 3 situational calls, 3 counters, 2 red-zone calls.",
                "For your favorite play, write the counter you'll use when it gets taken away.",
                "Audit your depth chart for 2 matchup upgrades (speed vs zone, size vs man)."
            ],
            cheats: [
                "Every play answers a question. Know the question.",
                "First option taken away → second and third already chosen.",
                "Ratings fill rosters; matchups win wars."
            ]
        },
        {
            title: "Enter the Enemy's Mind",
            points: [
                "You cannot only think about what YOU want to call.",
                "Ask every snap: what is my opponent MENTALLY thinking — where are his pieces shifting and why?",
                "The 'unstoppable play' dies by the second quarter against a thinking enemy.",
                "Only a thinking hero cannot be stopped."
            ],
            drills: [
                "One full game: before every call, say out loud what you think THEY will call.",
                "Track how many of your predictions hit — aim for 50%+.",
                "When a play of yours gets stopped, name what the enemy read to stop it."
            ],
            cheats: [
                "Their shift tells you their fear.",
                "Predict → call → verify. Every snap.",
                "Win the mind, and the army moves for you."
            ]
        }
    ],

    midplay: [
        {
            title: "Switch Stick Is a MENTAL Skill",
            points: [
                "The name fools everyone: Switch Stick is NOT stickwork, reflexes, or button speed.",
                "It's the processing speed in your head — if you can read a defense, your hands will follow.",
                "Madden is chess, not Call of Duty. Position from reading beats reaction every time.",
                "Any age can master this. The mind is the muscle."
            ],
            drills: [
                "5 plays: control a deep safety and just WATCH routes develop — no buttons, only eyes.",
                "Name the route combo before the ball is thrown, 10 plays in a row.",
                "Note the plays where you pressed buttons before you understood the picture."
            ],
            cheats: [
                "Read first. Move second.",
                "Eyes beat thumbs.",
                "If the picture isn't clear, your hands can't help you."
            ]
        },
        {
            title: "The Revolution: Static → Dynamic Zones",
            points: [
                "Before Madden 25, zones were static: one defender, one space, forever.",
                "Switch Stick made zones ALIVE: pull a flat defender from Space 13 into Space 14, release — he snaps back.",
                "One defender now guards TWO spaces.",
                "The unguardable spaces of the old world are unguardable no more."
            ],
            drills: [
                "Practice mode: S.S. a flat-zone defender into the neighboring space and release him 10 times.",
                "Do the same with a hook zone. Feel the 'snap back'.",
                "Guard a drag AND a flat with one defender for a full drive."
            ],
            cheats: [
                "Pull → cover → release → he snaps home.",
                "1 defender = 2 spaces.",
                "Start with flats — they're the easiest zones to double."
            ]
        },
        {
            title: "The New Math: Guard Everything",
            points: [
                "8 in coverage + 3 defenders repositioned mid-play = every attackable space guarded.",
                "90% of players will never even try this — that's exactly why you must.",
                "In the S.S. era, the best DEFENSIVE players are the best READERS of offense.",
                "Open spaces now change mid-play — pre-snap adjusting alone is a relic."
            ],
            drills: [
                "One game: reposition at least 2 defenders on every passing down.",
                "Chart which 3 spaces your opponent attacks most, then pre-plan your 3 repositions.",
                "Guard a full route combo (e.g. drag + corner) using only S.S. moves."
            ],
            cheats: [
                "8 + 3 doubled = the whole board.",
                "Reposition the 3 spaces THEY love most.",
                "Mid-play reading is the tier-1 defensive skill now."
            ]
        },
        {
            title: "Baiting & The Giveaway Receiver",
            points: [
                "One receiver always betrays the play — key him and the whole combo snaps into focus.",
                "The art of baiting: show the enemy an open space you secretly guard, invite the throw, snap the trap shut.",
                "Your enemy's greedy immediate self will take the honey — be the hornets.",
                "Diagnose the combo within 2 Mississippi and the pick is yours."
            ],
            drills: [
                "Pick the #1 receiver threat each play and watch ONLY him for a full drive.",
                "Leave a flat 'open' on purpose, S.S. onto it at the throw — practice the trap 5 times.",
                "Count your diagnosis time: combo named within 2 seconds, 10 plays straight."
            ],
            cheats: [
                "Find the giveaway man — he tells you everything.",
                "Show honey, hide hornets.",
                "2 Mississippi or it's too late."
            ]
        }
    ],

    postplay: [
        {
            title: "The PkDelay Paradox",
            points: [
                "PkDelay: 400k followers, viral tips, elite mechanics, top-100 META feeds — and slaughtered daily by 'bots'.",
                "His missing piece was purely MENTAL: zero situational playcalling.",
                "To him, '3rd and 17' meant GET 17 YARDS NOW — so he forced it and got sacked, again and again.",
                "It's not your fault no one taught you this. It IS your responsibility to correct it."
            ],
            drills: [
                "Review your last 3 sacks: were they forced throws into stacked coverage?",
                "Write your current honest answer: what does 3rd & 17 mean to you?",
                "Find one situation where you 'call your best play regardless' — flag it."
            ],
            cheats: [
                "A good call on 3rd & 4 is NOT a good call on 3rd & 17.",
                "Same defense, different down = different answer.",
                "Situations change the enemy's mind — so they must change yours."
            ]
        },
        {
            title: "Think Like the Defense",
            points: [
                "On 3rd & 17, the enemy guards the damn marker — 17 yards = the Row 2/3 border, so his pieces stack there.",
                "No logical opponent rolls over and gifts you 17.",
                "Which means Row 4 — drags, flats, short routes — is WIDE OPEN in the spaces he vacated.",
                "Expect the marker to be defended; your knights live in Row 4."
            ],
            drills: [
                "In practice mode set 3rd & 17: watch where the defense aligns and name the vacated spaces.",
                "Call only drags/flats on long downs for one full game.",
                "Chart how many yards YAC gives you on those short throws."
            ],
            cheats: [
                "They stack the marker → Row 4 opens.",
                "Long downs = drags & flats.",
                "The vacated space is the gift. Take it."
            ]
        },
        {
            title: "Get HALF Back: Immediate vs Future Self",
            points: [
                "The immediate self wants all 17 NOW — and marches you into the enemy's teeth.",
                "The future self wants field position and a manageable next down: 4th & 8 is a WIN.",
                "Aim for all → get none (or a sack). Aim for half → YAC often gets you ALL of it back.",
                "Before every decision: does this make it EASIER on my future self, or am I being greedy?"
            ],
            drills: [
                "One session where every 3rd & long call targets HALF the distance.",
                "Count how many 'get half' throws became full conversions via YAC.",
                "Catch your immediate self once per game — say 'greedy' out loud and re-call."
            ],
            cheats: [
                "3rd & 17 = get to 4th & 8.",
                "Half back → often all back (thanks, YAC).",
                "Your future self is almost always right. Listen."
            ]
        },
        {
            title: "The Post-Play Chess Match: Film Review",
            points: [
                "The battle after the battle: interrogate your own film.",
                "Hunt error PATTERNS, not single mistakes — find the root cause of each.",
                "Forge every correction into next match's game plan.",
                "The minions repeat their mistakes for eternity. The hero never meets the same defeat twice."
            ],
            drills: [
                "After your next loss, log 3 errors, and for each write the ROOT cause (read? call? greed?).",
                "Turn each root cause into one rule for your next game plan.",
                "Re-watch one win too — find the mistake that ALMOST cost you."
            ],
            cheats: [
                "Pattern > incident.",
                "Root cause → rule → game plan.",
                "Review wins too; luck hides lessons."
            ]
        }
    ],

    grimmaster: [
        {
            title: "Synthesis: The Four Disciplines",
            points: [
                "The 16 Spaces: see the board — every snap is 16 squares, guarded or naked.",
                "Pre-Game: enter his mind before kickoff — scout, plan, counter his counters.",
                "Mid-Play: read within 2 Mississippi, reposition, bait the greedy.",
                "Post-Play: get half back, feed the future self, interrogate the film."
            ],
            drills: [
                "Write the four disciplines from memory with one rule each.",
                "Play one full game consciously cycling all four: plan → read → decide → review.",
                "Rate yourself on each discipline; your weakest one is the Grim Elite's weapon."
            ],
            cheats: [
                "See the board. Enter his mind. Read fast. Feed the future self.",
                "Your weakest discipline is where he'll strike.",
                "Everything you need, you already carry."
            ]
        },
        {
            title: "The Final MENTAL",
            points: [
                "The Grim-master's power was never magic — it was the surrendered minds of his minions.",
                "Under pressure, heroes fall back on training. Yours is complete.",
                "Speed is the final test: the truth, at 15 seconds a read.",
                "The power of the Guide was inside you the whole time."
            ],
            drills: [
                "Timed reps: answer reads aloud in under 10 seconds each.",
                "Breathe: 3 slow breaths before the battle. Pressure is a liar.",
                "Remember why you started: freedom of the mind — yours, and every aspiring Grandmaster's."
            ],
            cheats: [
                "Training beats pressure.",
                "Fast truth > slow doubt.",
                "The power was always yours."
            ]
        }
    ]
};
