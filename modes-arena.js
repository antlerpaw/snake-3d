// Snake 3D — ARENA modes (SWARM batch). Pure data, no logic/rendering.
// tick: ms per step. timer: seconds. target: points/bones to win.
// ai/deer: opponent count. hazard: kind; spawnEvery/hazardLife in ticks.
export const ARENA_MODES = {
  "tournament": {
    label: "🏆 Turniej",
    desc: "Drabinka aren: trzech rywali AI, pierwszy do 15 punktów przechodzi dalej. Przegrana kończy turniej.",
    tick: 150, ai: 3, timer: 120, target: 15, appleValue: 1, growth: 1,
    hud: "🏆 {score}/{target} · 🤖 {aiScore} · ⏱ {time}",
  },
  "turf-war": {
    label: "🎨 Wojna o terytorium",
    desc: "Maluj planszę swoim ogonem i przejmuj pola rywali. Po 90 sekundach wygrywa większy % terytorium; ściany zawijają.",
    tick: 145, ai: 2, timer: 90, target: 50, appleValue: 1, growth: 2, wrap: true,
    hud: "🎨 {score}% terytorium · 🤖 {aiScore}% · ⏱ {time}",
  },
  "king-of-hill": {
    label: "👑 Król wzgórza",
    desc: "Trzymaj się świecącej strefy na środku areny: każda sekunda w środku to punkt, jabłka warte podwójnie. Jeleń próbuje cię wypchnąć.",
    tick: 150, ai: 2, deer: 1, timer: 90, target: 30, appleValue: 2, growth: 1,
    hud: "👑 {score}/{target} pkt wzgórza · ⏱ {time}",
  },
  "battle-royale": {
    label: "💥 Battle royale",
    desc: "Siedem węży AI, jedna arena i kurcząca się strefa ognia. Zostań ostatni przy życiu — jabłka tylko przedłużają agonię.",
    tick: 140, ai: 7, hazard: "shrinking-zone", spawnEvery: 60, hazardLife: 999, maxHazards: 4,
    appleValue: 1, growth: 1,
    hud: "💥 żywych: {alive} · 🍎 {score} · strefa za {hazardIn}",
  },
  "race": {
    label: "🏁 Wyścig",
    desc: "Sprint do 12 jabłek przeciwko trzem wężom AI. Szybki tick, zawijane ściany, zero litości i 60 sekund na mecie.",
    tick: 110, ai: 3, timer: 60, target: 12, appleValue: 1, growth: 1, wrap: true,
    hud: "🏁 {score}/{target} · 🤖 {aiScore}/{target} · ⏱ {time}",
  },
  "capture-bone": {
    label: "🦴 Zdobądź kość",
    desc: "Złota kość pojawia się na środku areny: donieś ją do swojej bazy 5 razy, zanim zrobi to AI albo ukradnie ją jeleń.",
    tick: 145, ai: 2, deer: 1, timer: 120, target: 5, appleValue: 3, growth: 1,
    hud: "🦴 {score}/{target} kości · 🤖 {aiScore}/{target} · ⏱ {time}",
  },
  "duel": {
    label: "⚔️ Pojedynek",
    desc: "Jeden na jeden z wężem AI na pustej arenie. Pierwszy do 10 jabłek albo ostatni żywy wygrywa.",
    tick: 140, ai: 1, timer: 90, target: 10, appleValue: 1, growth: 1,
    hud: "⚔️ ty {score}/{target} · 🤖 {aiScore}/{target} · ⏱ {time}",
  },
  "survival": {
    label: "☠️ Przetrwanie",
    desc: "Bez celu i bez końca: kolce wyrastają co 25 ticków i zostają na długo, a każdy kęs rośnie podwójnie. Wygrywa czas przeżycia.",
    tick: 130, hazard: "spikes", spawnEvery: 25, hazardLife: 160, maxHazards: 14,
    appleValue: 1, growth: 2,
    hud: "☠️ przetrwano {time} · 🍎 {score} · kolce: {hazards}",
  },
  "horde": {
    label: "🦌 Horda jeleni",
    desc: "Fale jeleni zalewają arenę i kradną jabłka. Zdobądź 20 punktów, zanim horda zje wszystko i zdepce ci ogon.",
    tick: 135, deer: 5, hazard: "deer-wave", spawnEvery: 90, hazardLife: 180, maxHazards: 8,
    timer: 150, target: 20, appleValue: 1, growth: 1,
    hud: "🦌 fala {wave} · 🍎 {score}/{target} · ⏱ {time}",
  },
  "championship": {
    label: "🌟 Mistrzostwa",
    desc: "Finał finałów: czterech rywali AI, boss jeleń, spadające meteory i 25 punktów do tytułu mistrza areny.",
    tick: 125, ai: 4, deer: 1, boss: true, timer: 180, target: 25,
    hazard: "meteors", spawnEvery: 35, hazardLife: 50, maxHazards: 6,
    appleValue: 2, growth: 1,
    hud: "🌟 {score}/{target} · 👑 boss HP {bossHp} · ⏱ {time}",
  },
};
