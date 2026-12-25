// Snake 3D — ARENA modes (SWARM batch). Pure data, no logic/rendering.
// tick: ms per step. timer: seconds. target: points/bones to win.
// ai/deer: opponent count. hazard: kind; spawnEvery/hazardLife in ticks.
export const ARENA_MODES = {
  "tournament": {
    label: "🏆 Tournament",
    desc: "An arena ladder: three AI rivals, first to 15 points moves on. Losing ends the tournament.",
    tick: 150, ai: 3, timer: 120, target: 15, appleValue: 1, growth: 1,
    hud: "🏆 {score}/{target} · 🤖 {aiScore} · ⏱ {time}",
  },
  "turf-war": {
    label: "🎨 Turf War",
    desc: "Paint the board with your tail and take over your rivals' cells. After 90 seconds, the larger % of territory wins; walls wrap.",
    tick: 145, ai: 2, timer: 90, target: 50, appleValue: 1, growth: 2, wrap: true,
    hud: "🎨 {score}% territory · 🤖 {aiScore}% · ⏱ {time}",
  },
  "king-of-hill": {
    label: "👑 King of the Hill",
    desc: "Stay in the glowing zone in the middle of the arena: every second inside is a point, apples worth double. A deer tries to push you out.",
    tick: 150, ai: 2, deer: 1, timer: 90, target: 30, appleValue: 2, growth: 1,
    hud: "👑 {score}/{target} hill pts · ⏱ {time}",
  },
  "battle-royale": {
    label: "💥 Battle royale",
    desc: "Seven AI snakes, one arena and a shrinking zone of fire. Be the last one alive — apples only prolong the agony.",
    tick: 140, ai: 7, hazard: "shrinking-zone", spawnEvery: 60, hazardLife: 999, maxHazards: 4,
    appleValue: 1, growth: 1,
    hud: "💥 alive: {alive} · 🍎 {score} · zone in {hazardIn}",
  },
  "race": {
    label: "🏁 Race",
    desc: "A sprint to 12 apples against three AI snakes. Fast tick, wrapping walls, zero mercy and 60 seconds to the finish.",
    tick: 110, ai: 3, timer: 60, target: 12, appleValue: 1, growth: 1, wrap: true,
    hud: "🏁 {score}/{target} · 🤖 {aiScore}/{target} · ⏱ {time}",
  },
  "capture-bone": {
    label: "🦴 Capture the Bone",
    desc: "A golden bone appears in the middle of the arena: carry it to your base 5 times before the AI does or a deer steals it.",
    tick: 145, ai: 2, deer: 1, timer: 120, target: 5, appleValue: 3, growth: 1,
    hud: "🦴 {score}/{target} bones · 🤖 {aiScore}/{target} · ⏱ {time}",
  },
  "duel": {
    label: "⚔️ Duel",
    desc: "One on one against an AI snake on an empty arena. First to 10 apples or last one alive wins.",
    tick: 140, ai: 1, timer: 90, target: 10, appleValue: 1, growth: 1,
    hud: "⚔️ you {score}/{target} · 🤖 {aiScore}/{target} · ⏱ {time}",
  },
  "survival": {
    label: "☠️ Survival",
    desc: "No goal and no end: spikes grow every 25 ticks and stay for a long time, and every bite grows you double. Survival time wins.",
    tick: 130, hazard: "spikes", spawnEvery: 25, hazardLife: 160, maxHazards: 14,
    appleValue: 1, growth: 2,
    hud: "☠️ survived {time} · 🍎 {score} · spikes: {hazards}",
  },
  "horde": {
    label: "🦌 Deer Horde",
    desc: "Waves of deer flood the arena and steal apples. Score 20 points before the horde eats everything and tramples your tail.",
    tick: 135, deer: 5, hazard: "deer-wave", spawnEvery: 90, hazardLife: 180, maxHazards: 8,
    timer: 150, target: 20, appleValue: 1, growth: 1,
    hud: "🦌 wave {wave} · 🍎 {score}/{target} · ⏱ {time}",
  },
  "championship": {
    label: "🌟 Championship",
    desc: "The final of finals: four AI rivals, a boss deer, falling meteors and 25 points to the arena champion title.",
    tick: 125, ai: 4, deer: 1, boss: true, timer: 180, target: 25,
    hazard: "meteors", spawnEvery: 35, hazardLife: 50, maxHazards: 6,
    appleValue: 2, growth: 1,
    hud: "🌟 {score}/{target} · 👑 boss HP {bossHp} · ⏱ {time}",
  },
};
