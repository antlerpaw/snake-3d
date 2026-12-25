// Snake 3D — CHAOS modes (Antler & Paw Labs, swarm batch CHAOS)
// Pure data only: no logic, no rendering. index.html interprets these fields.
//   tick        ms per step (lower = faster)
//   wrap        walls teleport to the opposite side instead of killing
//   mirror      left/right controls are swapped
//   ghost       snake passes through its own body
//   fog         visibility radius in cells around the head
//   hazard      hazard kind spawned on the board
//   spawnEvery  ticks between hazard spawns
//   hazardLife  ticks a hazard stays active
//   maxHazards  cap on simultaneous hazards
//   appleValue  points per apple
//   growth      segments gained per apple
//   timer       seconds on the clock
//   target      apples needed to win
//   hud         short status line shown during play

export const CHAOS_MODES = {
  "gravity": {
    label: "Grawitacja",
    desc: "Niewidzialna siła ściąga węża w dół planszy. Walcz o każdy ruch w górę.",
    tick: 150,
    hazard: "gravity-pull",
    appleValue: 2,
    growth: 1,
    hud: "Grawitacja: ciągnie w dół!",
  },
  "ice": {
    label: "Lodowisko",
    desc: "Śliska tafla, zero hamulców: wąż ślizga się dalej, niż planowałeś.",
    tick: 110,
    appleValue: 1,
    growth: 1,
    hud: "Lód: uważaj na poślizg!",
  },
  "mines": {
    label: "Pole minowe",
    desc: "Miny pojawiają się co chwilę i nie znikają. Jabłka warte podwójnie.",
    tick: 170,
    hazard: "mine",
    spawnEvery: 18,
    hazardLife: 9999,
    maxHazards: 12,
    appleValue: 2,
    growth: 1,
    hud: "Miny nie znikają. Omijaj!",
  },
  "lasers": {
    label: "Lasery",
    desc: "Wiązki laserowe przecinają planszę i gasną po chwili. Przeczekaj albo giń.",
    tick: 150,
    hazard: "laser",
    spawnEvery: 24,
    hazardLife: 18,
    maxHazards: 3,
    appleValue: 2,
    growth: 1,
    hud: "Laser aktywny — nie przecinaj wiązki!",
  },
  "black-hole": {
    label: "Czarna dziura",
    desc: "Czarna dziura wędruje po planszy i pożera wszystko, co podejdzie za blisko.",
    tick: 160,
    wrap: true,
    hazard: "black-hole",
    spawnEvery: 90,
    hazardLife: 60,
    maxHazards: 1,
    appleValue: 3,
    growth: 2,
    hud: "Czarna dziura przyciąga. Trzymaj dystans!",
  },
  "giant": {
    label: "Gigant",
    desc: "Każde jabłko to cztery nowe segmenty. Szybko zabraknie planszy.",
    tick: 200,
    appleValue: 1,
    growth: 4,
    hud: "Gigant: +4 segmenty za jabłko!",
  },
  "tiny": {
    label: "Maleństwo",
    desc: "Wąż nie rośnie, ale czas ucieka: zbierz 15 jabłek w 90 sekund.",
    tick: 130,
    wrap: true,
    appleValue: 2,
    growth: 0,
    timer: 90,
    target: 15,
    hud: "Cel: 15 jabłek przed końcem czasu!",
  },
  "rainbow": {
    label: "Tęcza",
    desc: "Kolorowe jabłka, potrójne punkty i podwójny wzrost. Psychodeliczny las.",
    tick: 140,
    appleValue: 3,
    growth: 2,
    hud: "Tęcza: jabłko warte 3 punkty!",
  },
  "hardcore": {
    label: "Hardcore",
    desc: "Błyskawiczne tempo, potrójny wzrost, zero litości. Ściany zabijają.",
    tick: 90,
    appleValue: 1,
    growth: 3,
    hud: "Hardcore: jeden błąd i koniec!",
  },
  "zen": {
    label: "Zen",
    desc: "Powoli, bez ścian i bez śmierci od własnego ogona. Czysta medytacja.",
    tick: 260,
    wrap: true,
    ghost: true,
    appleValue: 1,
    growth: 1,
    hud: "Zen: oddychaj i pełznij.",
  },
  "drunk": {
    label: "Pijany wąż",
    desc: "Sterowanie odbite w lustrze: lewo to prawo. Powodzenia po trzech piwach.",
    tick: 170,
    wrap: true,
    mirror: true,
    appleValue: 2,
    growth: 1,
    hud: "Lustro: lewo = prawo!",
  },
  "teleport": {
    label: "Teleporty",
    desc: "Portale pojawiają się na planszy i wyrzucają węża w losowe miejsce. Mgła gratis.",
    tick: 150,
    wrap: true,
    fog: 5,
    hazard: "teleport",
    spawnEvery: 30,
    hazardLife: 40,
    maxHazards: 2,
    appleValue: 2,
    growth: 1,
    hud: "Portal aktywny — dokąd tym razem?",
  },
};
