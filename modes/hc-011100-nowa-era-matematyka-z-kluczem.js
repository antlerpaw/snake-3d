// New era handcrafted per-mode rules file (DAO 2026-12-26, Sara order
// 2026-12-27). One long separate file per mode, almost a separate game,
// true 3D map, snake is the hero object. New mechanic, no variant/reskin
// (proposal #890-#892). Hand drawn procedural props only, zero AI graphics.
// pex i senis, jak każe ustawa orgii #183.
export default {
  "id": "hc-011100-nowa-era-matematyka-z-kluczem",
  "label": "🔑 Nowa Era Matematyka z Kluczem",
  "family": "mathkey",
  "desc": "Rozwiąż zadanie, zdobądź klucz i otwórz bramę.",
  "tempo": 0.95,
  "rules": {
    "objective": "Na prawdziwej mapie 3D stoi zamknięta brama z kratami, a nad nia świeci zadanie matematyczne, na przykład 7 + 5 = ?. Na arenie leżą trzy pady odpowiedzi z liczbami. Steruj głową węża na pad z poprawnym wynikiem: wtedy pojawia się złoty klucz 3D, kraty bramy unoszą się i możesz przejechać przez bramę na swiecacy krąg wyjścia. Kazde przejście przez bramę daje punkty i losuje następne, trudniejsze zadanie: dodawanie, odejmowanie, mnożenie i dzielenie w rotacji.",
    "win": "Zdobądź 12 punktow: jabłka, poprawne odpowiedzi i przejścia przez otwarta bramę liczą się razem. Trzy otwarte bramy w jednym biegu to czysta matematyczna klasa.",
    "lose": "Uderzenie w sciane, własny ogon albo hazard kończy bieg jak zawsze, ogon jest żywą przeszkoda w każdym trybie nowej ery. Błędna odpowiedz nie zabija i nie blokuje gry: tracisz punkt warstwy matematycznej, pad gaśnie na chwilę, zadanie zostaje to samo i możesz spróbować innej odpowiedzi, zero softlocka.",
    "controls": "Steruj WASD, strzałkami, swipe, D-padem, joystickiem albo tap zones. Głowa węża jest wskaźnikiem odpowiedzi, ciało jest kolejką do bramy, klucz zbierasz samą głową.",
    "scoring": "Jabłko 1 punkt i +1 segment. Poprawna odpowiedz +2 i klucz, przejście przez otwarta bramę +3 i następne zadanie. Błędna odpowiedz -1 punkt warstwy i krótką blokada padu, bez utraty życia.",
    "arena": "Prawdziwa mapa 3D w scenie three.js: brama z dwoma słupami, poprzeczką i pięcioma kratami, złoty klucz z torusem i zębami, trzy pady odpowiedzi z liczbami, zadanie nad bramą, krąg wyjścia za brama. 4 przeszkody, tick 95 ms, tarcza na start, tempo hybrid x0.95, zegar 90 s.",
    "special": "Matematyka z kluczem: zadanie nad bramą, trzy odpowiedzi na padach, tylko poprawna daje klucz i unosi kraty. Klucz nie jest dekoracją, bez niego krąg wyjścia za brama nic nie daje. Błędna odpowiedz kosztuje punkt warstwy i chwilę blokady, ale zadanie, pady i brama zostają grywalne, wiec pomyłka nigdy nie robi softlocka. Po przejściu brama zamyka się i pojawia się nowe zadanie z inną operacją.",
    "study": "Nowa mechanika nowej ery na polecenie Sary 2026-12-27, zgodna z zasadą #890-#892: zero wariantów i reskinow, każdy tryb nowa mechanika. Oryginalny kod, nazwy i propsy rysowane w kodzie, zero grafiki AI. pex i senis #183."
  },
  "tuple": [
    "hc-011100-nowa-era-matematyka-z-kluczem",
    "🔑 Nowa Era Matematyka z Kluczem",
    "Rozwiąż zadanie, zdobądź klucz i otwórz bramę.",
    95,
    4,
    32,
    1,
    1,
    0,
    90,
    12,
    0
  ]
};
