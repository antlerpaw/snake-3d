// Snake 3D — weather / disaster modes (SWARM batch POGODA, Antler & Paw Labs)
// Pure data only: the coordinator wires these into index.html rendering/input.
//
// Field units / semantics:
//   tick        ms per snake step (lower = faster)
//   hazard      hazard kind spawned on the board
//   spawnEvery  ticks between hazard spawns
//   hazardLife  ticks a spawned hazard stays lethal/active
//   maxHazards  cap on simultaneously active hazards
//   wrap        (optional) walls wrap to the opposite side instead of killing
//   fog         (optional) limited visibility around the head
//   appleValue  (optional) points per apple (default 1)
//   growth      (optional) segments gained per apple (default 1)
//   timer       (optional) seconds on the clock
//   target      (optional) points needed to win before the timer runs out
//   hud         short status line shown during play

export const WEATHER_MODES = {
  blizzard: {
    label: "❄️ Zamieć",
    desc: "Śnieżyca zasypuje planszę zaspami, a mgła ogranicza widoczność. Jabłka warte podwójnie.",
    tick: 200,
    hazard: "snow",
    spawnEvery: 6,
    hazardLife: 40,
    maxHazards: 18,
    fog: true,
    appleValue: 2,
    hud: "❄️ zamieć: zaspy rosną, widoczność słaba",
  },
  storm: {
    label: "⛈️ Burza",
    desc: "Pioruny uderzają w losowe pola i znikają po chwili. Szybkie tempo, jabłka warte podwójnie.",
    tick: 135,
    hazard: "lightning",
    spawnEvery: 5,
    hazardLife: 8,
    maxHazards: 6,
    appleValue: 2,
    hud: "⛈️ burza: uważaj na pioruny",
  },
  quake: {
    label: "🌍 Trzęsienie ziemi",
    desc: "Ziemia pęka, a gruzy zalegają na planszy na długo. Każde jabłko wydłuża o 2 segmenty.",
    tick: 160,
    hazard: "rubble",
    spawnEvery: 7,
    hazardLife: 60,
    maxHazards: 14,
    growth: 2,
    hud: "🌍 trzęsienie: gruzy blokują drogę",
  },
  volcano: {
    label: "🌋 Wulkan",
    desc: "Kałuże lawy powoli zalewają planszę i długo nie stygną. Jabłka warte 3, wzrost +2.",
    tick: 150,
    hazard: "lava",
    spawnEvery: 8,
    hazardLife: 90,
    maxHazards: 12,
    appleValue: 3,
    growth: 2,
    hud: "🌋 wulkan: lawa nie wybacza",
  },
  tornado: {
    label: "🌪️ Tornado",
    desc: "Wirujące trąby powietrzne wędrują po planszy. Ściany nie zabijają — wychodzisz z drugiej strony.",
    tick: 120,
    hazard: "vortex",
    spawnEvery: 10,
    hazardLife: 30,
    maxHazards: 4,
    wrap: true,
    hud: "🌪️ tornado: ściany zawijają, wiry zabijają",
  },
  asteroids: {
    label: "☄️ Deszcz asteroid",
    desc: "Meteory spadają gęsto i szybko. Zdobądź 15 punktów w 90 sekund.",
    tick: 130,
    hazard: "meteor",
    spawnEvery: 4,
    hazardLife: 12,
    maxHazards: 10,
    timer: 90,
    target: 15,
    hud: "☄️ asteroidy: cel 15 pkt / 90 s",
  },
  rain: {
    label: "🌧️ Ulewa",
    desc: "Gęsty deszcz zalewa pola kałużami. Spokojniejsze tempo, ale kałuż jest mnóstwo.",
    tick: 155,
    hazard: "rain",
    spawnEvery: 3,
    hazardLife: 20,
    maxHazards: 20,
    hud: "🌧️ ulewa: kałuże wszędzie",
  },
  heatwave: {
    label: "🔥 Fala upałów",
    desc: "Ogień rozprzestrzenia się po wysuszonej planszy. Zdobądź 12 punktów w 60 sekund, jabłka warte podwójnie.",
    tick: 125,
    hazard: "fire",
    spawnEvery: 6,
    hazardLife: 35,
    maxHazards: 10,
    appleValue: 2,
    timer: 60,
    target: 12,
    hud: "🔥 upał: cel 12 pkt / 60 s",
  },
  flood: {
    label: "🌊 Powódź",
    desc: "Woda przybiera i długo nie opada, zalewając coraz więcej pól. Ściany zawijają na drugą stronę.",
    tick: 175,
    hazard: "rain",
    spawnEvery: 5,
    hazardLife: 70,
    maxHazards: 22,
    wrap: true,
    hud: "🌊 powódź: woda przybiera, ściany zawijają",
  },
  eclipse: {
    label: "🌑 Zaćmienie",
    desc: "Ciemność i mgła, a w mroku błyskają wyładowania. Jabłka warte 3, masz 75 sekund na 15 punktów.",
    tick: 165,
    hazard: "lightning",
    spawnEvery: 9,
    hazardLife: 25,
    maxHazards: 8,
    fog: true,
    appleValue: 3,
    timer: 75,
    target: 15,
    hud: "🌑 zaćmienie: cel 15 pkt / 75 s, mgła",
  },
};
