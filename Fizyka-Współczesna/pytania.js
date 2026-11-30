// BANK PYTAŃ. Format: [pytanie, POPRAWNA, zła1, zła2, zła3, "opcjonalna etykieta"]
// Pierwsza odpowiedź jest zawsze poprawna (lub tablica poprawnych, patrz niżej), strona sama tasuje kolejność A/B/C/D.
// Etykieta (szósty element) pokazuje się jako znaczek, np. "kolos 2023 A".
// Nowy dział: dodaj kolejny klucz. Nowe pytanie: dopisz tablicę na końcu działu.
// Pytanie z WIELOMA poprawnymi: drugi element jest tablicą poprawnych, np.
//   ["Pytanie?", ["poprawna 1","poprawna 2"], "zła 1", "zła 2"]
// Zawsze wychodzi 4 odpowiedzi: liczba poprawnych + liczba złych = 4. Z etykietą: puste miejsca uzupełnij "" (etykieta musi być szóstym elementem).
const BANK = {
  "Elementy mechaniki kwantowej #1": [
    [
      "1] Podaj trzy najważniejsze problemy fizyczne XIX wieku, które doprowadziły do powstania nowej fizyki: (zaznacz wszystkie poprawne)",
      [
        "Problem eteru (w czym rozchodzi się promieniowanie elektromagnetyczne) – rozstrzygnięty ujemnie",
        "Równania elektrodynamiki Maxwella zmieniają się przy zastosowaniu transformacji Galileusza dla ruchomego źródła – odpowiedź: transformacje Lorentza i szczególna teoria względności Einsteina",
        "Promieniowanie ciała doskonale czarnego i tzw. katastrofa w nadfiolecie (klasyczna funkcja uciekała w nieskończoność) – odpowiedź: fizyka kwantowa"
      ],
      "Odkrycie fal grawitacyjnych i promieniowania Hawkinga wokół czarnych dziur",
      "",
      "",
      "I.1 - Stan wiedzy fizycznej pod koniec XIX w",
      {
        "Problem eteru (w czym rozchodzi się promieniowanie elektromagnetyczne) – rozstrzygnięty ujemnie": "nie ma czegoś takiego jak eter"
      }
    ],
    [
      "2] Co to jest widmo ciągłe (w kontekście promieniowania X)? (zaznacz wszystkie poprawne)",
      [
        "Powstaje wskutek hamowania przy anodzie elektronów rozpędzonych z katody",
        "Ma postać ciągłego obszaru lub szerokich pasów (składowe występują w sposób ciągły wzdłuż skali częstotliwości); jest emitowane przez ciała stałe i ciecze"
      ],
      "Powstaje wyłącznie po wybiciu elektronu z wewnętrznej powłoki atomowej i przeskoku innego elektronu z wyższej powłoki",
      "Składa się z pojedynczych, wąskich linii typowych wyłącznie dla rozrzedzonych gazów atomowych",
      "",
      "I.2 - PROMIENIOWANIE X",
      {
        "Powstaje wskutek hamowania przy anodzie elektronów rozpędzonych z katody": "inaczej promieniowanie hamowania – Bremsstrahlung"
      }
    ],
    [
      "3] Co to jest promieniowanie charakterystyczne?",
      "Promieniowanie powstające, gdy rozpędzone elektrony uderzają w anodę, wybijają elektron z wewnętrznej powłoki elektronowej, a na zwolnione miejsce przeskakuje inny elektron z powłoki wyższej",
      "Promieniowanie powstające wskutek stopniowego hamowania elektronów w polu elektrycznym anody o widmie ciągłym",
      "Promieniowanie cieplne emitowane przez rozżarzoną katodę w zakresie podczerwieni",
      "Promieniowanie wysyłane przez swobodne neutrony poruszające się w próżni",
      "I.2 - PROMIENIOWANIE X"
    ],
    [
      "4] Co to jest widmo liniowe?",
      "Inaczej promieniowanie charakterystyczne – widmo złożone z dyskretnych linii, typowe dla nieoddziałujących ze sobą atomów",
      "Widmo o składowych występujących w sposób ciągły wzdłuż całej skali częstotliwości, emitowane przez ciała stałe",
      "Widmo promieniowania hamowania (Bremsstrahlung) zależne wyłącznie od napięcia przyspieszającego U",
      "Widmo ciała doskonale czarnego opisane wzorem Rayleigha-Jeansa",
      "I.2 - PROMIENIOWANIE X",
      {
        "Inaczej promieniowanie charakterystyczne – widmo złożone z dyskretnych linii, typowe dla nieoddziałujących ze sobą atomów": "pierwiastków w stanie gazowym pod niezbyt dużym ciśnieniem"
      }
    ],
    [
      "5] Jaką długość fali ma promieniowanie X?",
      "Jest to promieniowanie fal krótkich o długości z zakresu ok. 0,1 nm < λ < 10 nm",
      "Jest to promieniowanie z zakresu światła widzialnego o długości 400 nm < λ < 700 nm",
      "Jest to promieniowanie długofalowe o długości 1 mm < λ < 10 cm",
      "Jest to promieniowanie o długości fali zawsze równej stałej Wiena 2898 μm",
      "I.2 - PROMIENIOWANIE X"
    ],
    [
      "6] Jak wygląda wzór na krótkofalową granicę promieniowania lampy rentgenowskiej λ_min oraz co oznaczają jego symbole? (zaznacz wszystkie poprawne)",
      [
        "λ_min = hc / (eU)",
        "λ_min – minimalna długość fali promieniowania X (krótkofalowa granica widma), U – napięcie przyspieszające między katodą a anodą",
        "h – stała Plancka, c – prędkość światła w próżni, e – ładunek elementarny"
      ],
      "λ_min = (eU) / (hc), gdzie U oznacza energię wewnętrzną atomu anody",
      "",
      "",
      "I.2 - PROMIENIOWANIE X",
      {
        "h – stała Plancka, c – prędkość światła w próżni, e – ładunek elementarny": "ładunek pojedynczego elektronu"
      }
    ],
    [
      "7] W jaki sposób możemy uzyskać promieniowanie X? (zaznacz wszystkie poprawne)",
      [
        "W lampie rentgenowskiej",
        "W synchrotronie"
      ],
      "Poprzez oświetlenie metalu światłem podczerwonym o małej częstotliwości",
      "Poprzez ochłodzenie ciała doskonale czarnego do temperatury 2,728 K",
      "",
      "I.2 - PROMIENIOWANIE X",
      {
        "W lampie rentgenowskiej": "poprzez rozpędzenie elektronów napięciem U i ich wyhamowanie/zderzenie z anodą",
        "W synchrotronie": "wykorzystującym pole magnetyczne i siłę dośrodkową działającą na wiązkę elektronów"
      }
    ],
    [
      "1] Co pozwoliło wyznaczyć stosunek ładunku do masy elektronu (q/m) w doświadczeniu Thomsona?",
      "Pomiar wychylenia wiązki promieni katodowych (elektronów) w polu elektrycznym",
      "Pomiar temperatury topnienia katody za pomocą kamery termowizyjnej",
      "Pomiar kąta załamania światła białego w pryzmacie kwarcowym",
      "Pomiar czasu rozpadu promieniotwórczego atomów niklu",
      "I.3 Odkrycie elektronu"
    ],
    [
      "2] Jak wygląda wzór Thomsona na stosunek ładunku do masy cząstki (q/m) oraz co oznaczają jego symbole? (zaznacz wszystkie poprawne)",
      [
        "q/m = (v₀² · tg θ) / (E · l) = (E · tg θ) / (B² · l)",
        "q – ładunek, m – masa, v₀ – prędkość cząstki przed wpadnięciem w pole elektryczne, θ – kąt odchylenia toru cząstki",
        "E – natężenie pola elektrycznego, B – indukcja magnetyczna pola, l – długość odcinka znajdującego się w polu"
      ],
      "q/m = (B² · l) / (E · tg θ), gdzie l oznacza liczbę kwantową orbitalną",
      "",
      "",
      "I.3 Odkrycie elektronu"
    ],
    [
      "3] W jaki sposób w doświadczeniu Thomsona wyznaczono początkową prędkość cząstek v₀?",
      "Stosując skrzyżowane (prostopadłe do siebie) pole elektryczne i magnetyczne",
      "Mierząc stoperem czas przelotu elektronu między katodą a ekranem fluorescencyjnym",
      "Korzystając bezpośrednio ze wzoru na krótkofalową granicę promieniowania X",
      "Podgrzewając katodę do temperatury wrzenia i mierząc ciśnienie gazu",
      "I.3 Odkrycie elektronu",
      {
        "Stosując skrzyżowane (prostopadłe do siebie) pole elektryczne i magnetyczne": "gdy siły się równoważą: v₀ = E/B"
      }
    ],
    [
      "4] Czym w rzeczywistości były badane przez J. J. Thomsona „promienie katodowe”?",
      "Strumieniem naładowanych ujemnie cząstek (elektronów)",
      "Strumieniem fotonów",
      "Falami elektromagnetycznymi rozchodzącymi się w eterze",
      "Strumieniem dodatnich jonów gazu resztkowego",
      "I.3 Odkrycie elektronu",
      {
        "Strumieniem fotonów": "światła o wysokiej częstotliwości"
      }
    ],
    [
      "5] Co oznacza symbol θ (theta) we wzorze na stosunek ładunku do masy q/m = (v₀²·tg θ)/(E·l)?",
      "Kąt odchylenia toru cząstki po przejściu przez obszar pola",
      "Indukcję magnetyczną pola",
      "Natężenie pola elektrycznego",
      "Długość odcinka płytek odchylających",
      "I.3 Odkrycie elektronu"
    ],
    [
      "1] Jakie fakty doświadczalne z XIX wieku dotyczące promieniowania cieplnego (termicznego) wymagały wyjaśnienia? (zaznacz wszystkie poprawne)",
      [
        "Wraz ze wzrostem temperatury ciała maksimum natężenia promieniowania termicznego przesuwa się w kierunku fal krótszych",
        "Wypromieniowana moc znacznie rośnie wraz ze wzrostem temperatury"
      ],
      "Wraz ze wzrostem temperatury maksimum promieniowania przesuwa się w stronę fal coraz dłuższych",
      "Widmo promieniowania cieplnego zależy wyłącznie od składu chemicznego, a w ogóle nie zależy od temperatury",
      "",
      "I.4 Kwantowa natura promieniowania",
      {
        "Wypromieniowana moc znacznie rośnie wraz ze wzrostem temperatury": "proporcjonalnie do T⁴"
      }
    ],
    [
      "2] Co to jest ciało doskonale czarne (CDC)?",
      "Ciało absorbujące całe promieniowanie elektromagnetyczne na nie padające, niezależnie od długości fali",
      "Ciało odbijające 100% padającego na nie promieniowania w całym zakresie widma",
      "Ciało, które w dowolnej temperaturze T > 0 K nie emituje żadnego promieniowania cieplnego",
      "Ciało emitujące promieniowanie wyłącznie w jednej wąskiej linii widmowej",
      "I.4 Kwantowa natura promieniowania"
    ],
    [
      "3] Jakie są przykłady ciał (w dobrym przybliżeniu) doskonale czarnych? (zaznacz wszystkie poprawne)",
      [
        "Powierzchnia dowolnego przedmiotu pokryta czarnym barwnikiem",
        "Mały otwór we wnęce utrzymywanej w stałej temperaturze T"
      ],
      "Idealnie wypolerowane lustro srebrne",
      "Przezroczysta płytka kwarcowa o grubości 1 mm",
      "",
      "I.4 Kwantowa natura promieniowania",
      {
        "Powierzchnia dowolnego przedmiotu pokryta czarnym barwnikiem": "np. sadza, czerń bizmutowa"
      }
    ],
    [
      "4] Czym jest i ile wynosi spektralna zdolność emisyjna S(λ) w klasycznej teorii Rayleigha-Jeansa? (zaznacz wszystkie poprawne)",
      [
        "Jest to emitowana moc przypadająca na jednostkowe pole powierzchni emitera i jednostkowy przedział długości fali",
        "Klasyczny wzór Rayleigha-Jeansa ma postać S(λ) = (2πckT) / λ⁴"
      ],
      "Klasyczny wzór Rayleigha-Jeansa ma postać S(λ) = 2πckT · λ⁴ i idealnie zgadza się z doświadczeniem dla krótkich fal",
      "Jest to całkowita energia kinetyczna elektronów wybitych z powierzchni metalu",
      "",
      "I.4 Kwantowa natura promieniowania",
      {
        "Klasyczny wzór Rayleigha-Jeansa ma postać S(λ) = (2πckT) / λ⁴": "prowadzi do katastrofy w nadfiolecie dla λ → 0"
      }
    ],
    [
      "5] Na czym polega hipoteza kwantowania Plancka i jak wyraża się energia oscylatora oraz pojedynczego fotonu? (zaznacz wszystkie poprawne)",
      [
        "Oscylator harmoniczny o jednym stopniu swobody i częstotliwości ν może przyjmować tylko skwantowane energie E = nhν",
        "Dla pojedynczego fotonu (n = 1) energia wynosi E = hν = hc/λ"
      ],
      "Oscylator harmoniczny może przyjmować dowolne wartości ciągłe energii niezależnie od częstotliwości ν",
      "Dla pojedynczego fotonu energia wyraża się wzorem E = hλ / c",
      "",
      "I.4 Kwantowa natura promieniowania",
      {
        "Oscylator harmoniczny o jednym stopniu swobody i częstotliwości ν może przyjmować tylko skwantowane energie E = nhν": "gdzie n = 0, 1, 2, … – liczba naturalna z zerem, h – stała Plancka, ν – częstotliwość",
        "Dla pojedynczego fotonu (n = 1) energia wynosi E = hν = hc/λ": "ponieważ ν = c/λ"
      }
    ],
    [
      "6] Jak wygląda prawidłowy wzór na spektralną zdolność emisyjną ciała doskonale czarnego, który wyprowadził Max Planck? (zaznacz wszystkie poprawne)",
      [
        "W funkcji długości fali: S_λ(λ) = (2πc²h / λ⁵) · 1 /",
        "W funkcji częstotliwości: S_ν(ν) = (2πhν³ / c²) · 1 /"
      ],
      "S_λ(λ) = (2πckT) / λ⁴",
      "S_ν(ν) = (2πhν³ / c²) · exp(hν/(kT))",
      "",
      "I.4 Kwantowa natura promieniowania",
      {
        "W funkcji długości fali: S_λ(λ) = (2πc²h / λ⁵) · 1 /": "exp(hc/(λkT)) − 1",
        "W funkcji częstotliwości: S_ν(ν) = (2πhν³ / c²) · 1 /": "exp(hν/(kT)) − 1"
      }
    ],
    [
      "7] Jak brzmi prawo Stefana-Boltzmanna oraz prawo przesunięć Wiena dla ciała doskonale czarnego? (zaznacz wszystkie poprawne)",
      [
        "Prawo Stefana-Boltzmanna: całkowita zdolność emisyjna wynosi R_T = σT⁴",
        "Prawo przesunięć Wiena: λ_max · T = C"
      ],
      "Prawo Stefana-Boltzmanna ma postać R_T = σT², a prawo Wiena ma postać λ_max / T = C",
      "Prawo Wiena mówi, że wraz ze wzrostem temperatury maksimum promieniowania przesuwa się w stronę fal dłuższych",
      "",
      "I.4 Kwantowa natura promieniowania",
      {
        "Prawo Stefana-Boltzmanna: całkowita zdolność emisyjna wynosi R_T = σT⁴": "gdzie σ = 5,67·10⁻⁸ W/(m²·K⁴), T – temperatura bezwzględna [K]",
        "Prawo przesunięć Wiena: λ_max · T = C": "gdzie λ_max – długość fali w maksimum widma, C = 2898 μm·K – stała Wiena"
      }
    ],
    [
      "1] Na podstawie czego Louis de Broglie przewidział, że materia ma dwoistą (korpuskularno-falową) naturę?",
      "Na podstawie wcześniej istniejących prac dotyczących podwójnej (korpuskularno-falowej) natury światła",
      "Na podstawie obserwacji promieniowania reliktowego Wszechświata o temperaturze 2,728 K",
      "Na podstawie odkrycia nadprzewodnictwa wysokotemperaturowego w kryształach niklu",
      "Na podstawie pomiaru rozpraszania cząstek alfa na złotej folii przez Rutherforda",
      "I.5 Fale de Broglie’a"
    ],
    [
      "2] Z każdą poruszającą się cząstką materii związana jest fala materii o długości:",
      "λ = h / p",
      "λ = p / h",
      "λ = h · p",
      "λ = h / p²",
      "I.5 Fale de Broglie’a"
    ],
    [
      "3] Co musi się stać, żeby można było zaobserwować falową naturę cząstki?",
      "Na torze cząstki musi stanąć przeszkoda lub szczelina o rozmiarach porównywalnych z jej długością fali de Broglie’a",
      "Cząstka musi zostać schłodzona do temperatury zera bezwzględnego (0 K)",
      "Cząstka musi poruszać się z prędkością większą od prędkości światła w próżni",
      "Na cząstkę musi działać stałe pole magnetyczne o bardzo dużej indukcji",
      "I.5 Fale de Broglie’a"
    ],
    [
      "4] Czym są zmienne we wzorze λ = h / p?",
      "λ – długość fali materii, h – stała Plancka, p – pęd cząstki",
      "λ – stała Plancka, h – wysokość bariery potencjału, p – ciśnienie gazu",
      "λ – długość fali materii, h – stała Boltzmana, p – moc promieniowania",
      "λ – okres drgań cząstki, h – stała Plancka, p – ładunek elektryczny",
      "I.5 Fale de Broglie’a"
    ],
    [
      "5] Jaki znasz wzór na nierelatywistyczną energię kinetyczną cząstki wyrażoną przez jej pęd p i masę m?",
      "E_k = p² / (2m)",
      "E_k = p / (2m²)",
      "E_k = 2m / p²",
      "E_k = p · m² / 2",
      "I.5 Fale de Broglie’a"
    ],
    [
      "6] Czy można zaobserwować efekty falowe dla przedmiotów makroskopowych?",
      "Mimo że w teorii każda materia ma związane ze sobą fale, dla przedmiotów makroskopowych długość tej fali jest tak mała, że nie da się zbudować tak małej szczeliny ani przeszkody",
      "Tak, ponieważ przedmioty makroskopowe mają dużą masę, więc ich długość fali de Broglie’a jest rzędu kilku metrów",
      "Nie, ponieważ równanie de Broglie’a λ = h/p obowiązuje wyłącznie dla cząstek o zerowej masie spoczynkowej",
      "Tak, efekty dyfrakcji piłki tenisowej można łatwo zaobserwować na zwykłej siatce dyfrakcyjnej",
      "I.5 Fale de Broglie’a"
    ],
    [
      "1] Co to jest zjawisko fotoelektryczne?",
      "Uwalnianie przez światło (promieniowanie elektromagnetyczne) elektronów z powierzchni różnych substancji",
      "Rozpraszanie fotonów na swobodnych elektronach połączone ze wzrostem długości fali fotonu",
      "Spontaniczny rozpad jądra atomowego z emisją cząstki alfa lub elektronu",
      "Emisja promieniowania cieplnego przez ciało doskonale czarne ogrzane powyżej 0 K",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "2] Jakie elementy zjawiska fotoelektrycznego nie dają się wyjaśnić przy pomocy falowej natury światła? (zaznacz wszystkie poprawne)",
      [
        "Energia kinetyczna najszybszych fotoelektronów K_max nie zależy od natężenia fali",
        "Istnieje częstotliwość graniczna ν₀, poniżej której zjawisko nie zachodzi",
        "Brak opóźnienia czasowego przy niskich natężeniach fali"
      ],
      "Wartość pracy wyjścia W rośnie wprost proporcjonalnie do natężenia padającego światła",
      "",
      "",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "3] Jaką energię ma pojedynczy foton o częstotliwości ν?",
      "E = hν",
      "E = h / ν",
      "E = ν / h",
      "E = hν²",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "4] Światło rozchodzi się w dyskretnych porcjach energii, czyli inaczej w…",
      "fotonach",
      "pozytonach",
      "elektronach",
      "fononach",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "5] Co oznaczają symbole w równaniu E = hν?",
      "E – energia fotonu, h – stała Plancka, ν – częstotliwość",
      "E – natężenie pola elektrycznego, h – stała Boltzmana, ν – prędkość fotonu",
      "E – energia fotonu, h – stała Wiena, ν – długość fali",
      "E – praca wyjścia, h – stała Stefana-Boltzmanna, ν – częstotliwość",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "6] Wybierz wzór na maksymalną energię kinetyczną najbardziej energetycznych fotoelektronów:",
      "K_max = hν − W",
      "K_max = hν + W",
      "K_max = W − hν",
      "K_max = hν / W",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "7] Co oznacza W we wzorze K_max = hν − W?",
      "Pracę wyjścia",
      "Moc wiązki światła padającej na fotokatodę",
      "Energię spoczynkową elektronu m₀c²",
      "Potencjał hamujący przyłożony między anodą a katodą",
      "I.6 Dualizm korpuskularno-falowy",
      {
        "Pracę wyjścia": "minimalną energię potrzebną elektronowi do opuszczenia powierzchni metalu"
      }
    ],
    [
      "8] Czym fizycznie (mikroskopowo) jest praca wyjścia W we wzorze K_max = hν − W?",
      "Pracą potrzebną do pokonania oddziaływań przyciągania w metalu i strat podczas zderzeń przy opuszczaniu jego powierzchni",
      "Pracą wykonywaną przez pole magnetyczne w celu zakrzywienia toru fotoelektronu",
      "Energią potrzebną do wybicia protonu z jądra atomowego fotokatody",
      "Pracą sił tarcia powietrza hamujących fotoelektron po wylocie z metalu",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "9] Wybierz stwierdzenie prawdziwe dotyczące mechanizmu zjawiska fotoelektrycznego:",
      "Jeden foton jest w całości absorbowany przez jeden elektron w fotokatodzie",
      "Jeden elektron gromadzi energię z wielu kolejnych fotonów przez kilka sekund, aż uzbiera energię równą pracy wyjścia",
      "Jeden foton dzieli swoją energię po równo między wszystkie elektrony w sieci krystalicznej",
      "Foton odbija się sprężyście od elektronu bez przekazywania mu energii",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "10] Wybierz zdania prawdziwe na temat zjawiska fotoelektrycznego: (zaznacz wszystkie poprawne)",
      [
        "Zwiększenie natężenia światła zmienia strumień fotonów, ale nie zmienia energii pojedynczego fotonu (hν)",
        "Energia fotonu musi wystarczyć na przezwyciężenie pracy wyjścia (hν ≥ W)",
        "Jeden foton wybija jeden elektron"
      ],
      "Energia fali świetlnej akumuluje się w elektronie przez pewien czas przed jego emisją",
      "",
      "",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "11] Co to jest rozpraszanie Comptona i jaki warunek spełnia? (zaznacz wszystkie poprawne)",
      [
        "Rozpraszanie fotonów na swobodnych elektronach, połączone ze zmianą (wzrostem) długości fali fotonu",
        "W procesie rozpraszania muszą być spełnione zasady zachowania energii i pędu"
      ],
      "Pochłonięcie fotonu światła widzialnego przez związany elektron z wybiciem go z metalu",
      "Zmniejszenie długości fali fotonu po zderzeniu z nieruchomym jądrem atomowym",
      "",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "12] Co by się stało po zderzeniu z elektronem, gdyby światło rzeczywiście było tylko klasyczną falą (oczywiście w rzeczywistości tak nie jest)?",
      "Fala padająca na elektron pobudzałaby go do drgań z tą samą częstotliwością ν, więc elektron wypromieniowałby falę o tej samej długości fali",
      "Fala zamieniłaby się natychmiast w parę elektron i pozyton",
      "Elektron zatrzymałby się w miejscu, a fala uległaby całkowitej anihilacji",
      "Długość fali uległaby skróceniu proporcjonalnie do kwadratu kąta rozproszenia",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "13] Ile wynosi masa spoczynkowa fotonu?",
      "m₀ = 0",
      "m₀ = 9,11·10⁻³¹ kg",
      "m₀ = 1,67·10⁻²⁷ kg",
      "m₀ = h / c²",
      "I.6 Dualizm korpuskularno-falowy",
      {
        "m₀ = 0": "foton jest cząstką bezmasową poruszającą się zawsze z prędkością c",
        "m₀ = 9,11·10⁻³¹ kg": "tyle samo co masa spoczynkowa elektronu",
        "m₀ = 1,67·10⁻²⁷ kg": "tyle samo co masa protonu",
        "m₀ = h / c²": "zależy od stałej Plancka"
      }
    ],
    [
      "14a] Wybierz poprawne wzory na energię fotonu: (zaznacz wszystkie poprawne)",
      [
        "E = hν",
        "E = hc / λ",
        "E = pc"
      ],
      "E = ½ m₀ c²",
      "",
      "",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "14b] Rozpraszanie Comptona jest istotne przede wszystkim dla…",
      "fotonów wysokoenergetycznych",
      "fal radiowych o długości kilku kilometrów",
      "promieniowania podczerwonego emitowanego przez ciało w temperaturze pokojowej",
      "światła widzialnego o bardzo małym natężeniu",
      "I.6 Dualizm korpuskularno-falowy",
      {
        "fotonów wysokoenergetycznych": "promieniowania X i γ"
      }
    ],
    [
      "15] Foton o odpowiednio wysokiej energii (w polu jądra atomowego) może utworzyć:",
      "parę cząstek: elektron i pozyton",
      "antyfoton",
      "sam elektron",
      "sam pozyton",
      "I.6 Dualizm korpuskularno-falowy",
      {
        "sam elektron": "bez żadnej innej cząstki",
        "sam pozyton": "bez żadnej innej cząstki"
      }
    ],
    [
      "16] Jaka jest minimalna (graniczna) energia fotonu, żeby doszło do kreacji pary elektron i pozyton? (zaznacz wszystkie poprawne)",
      [
        "2m₀c² (= 1,022 MeV), gdzie m₀ to masa spoczynkowa pozytonu",
        "2m₀c² (= 1,022 MeV), gdzie m₀ to masa spoczynkowa elektronu"
      ],
      "2m₀c² (= 1,022 MeV), gdzie m₀ to masa spoczynkowa fotonu",
      "2m₀c² (= 1,022 MeV), gdzie m₀ to suma mas pozytonu i elektronu",
      "",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "17] Możliwa jest kreacja par cząstka i antycząstka dla: (zaznacz wszystkie poprawne)",
      [
        "elektronu i pozytonu (e⁻ i e⁺)",
        "protonu i antyprotonu (p i p̄)"
      ],
      "protonu i elektronu",
      "fotonu i antyfotonu",
      "",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "18] Które z tych eksperymentów dowodzą falowej natury materii? (zaznacz wszystkie poprawne)",
      [
        "Dyfrakcja i interferencja elektronów na podwójnej szczelinie",
        "Doświadczenie Davissona i Germera"
      ],
      "Zjawisko fotoelektryczne zewnętrzne",
      "Rozpraszanie cząstek alfa na złotej folii",
      "",
      "I.6 Dualizm korpuskularno-falowy",
      {
        "Doświadczenie Davissona i Germera": "dyfrakcja elektronów na sieci krystalicznej",
        "Rozpraszanie cząstek alfa na złotej folii": "doświadczenie Rutherforda"
      }
    ],
    [
      "1] Co na początku XX wieku wskazywało na strukturę wewnętrzną atomu? (zaznacz wszystkie poprawne)",
      [
        "Wartościowość pierwiastków",
        "Związek atomów z elektromagnetyzmem",
        "Fakt, że każdy atom należy do jakiegoś typu (pierwiastka), a tych typów jest bardzo wiele"
      ],
      "Odkrycie fal grawitacyjnych i ciemnej materii",
      "",
      "",
      "I.7 Dualizm korpuskularno-falowy",
      {
        "Związek atomów z elektromagnetyzmem": "przewodniki, izolatory, materiały magnetyczne, dyskretne widma atomów"
      }
    ],
    [
      "2] Przez co jest utrzymywany elektron na orbitach wokół jądra w atomie?",
      "Przez oddziaływania elektrostatyczne",
      "Przez oddziaływania grawitacyjne między masą jądra a masą elektronu",
      "Przez silne oddziaływania jądrowe działające na duże odległości",
      "Przez ciśnienie promieniowania reliktowego wypełniającego atom",
      "I.7 Dualizm korpuskularno-falowy",
      {
        "Przez oddziaływania elektrostatyczne": "siłę przyciągania Coulomba między dodatnim jądrem a ujemnym elektronem"
      }
    ],
    [
      "3] Co to są stany stacjonarne w atomie (według postulatu Bohra)?",
      "Stany (orbity), w których elektron porusza się bez utraty energii przez emisję promieniowania elektromagnetycznego",
      "Stany, w których elektron całkowicie zatrzymuje się i spoczywa na powierzchni jądra",
      "Stany, w których elektron nieustannie emituje promieniowanie o widmie ciągłym",
      "Stany o dodatniej energii całkowitej, w których elektron opuszcza atom",
      "I.7 Dualizm korpuskularno-falowy"
    ],
    [
      "4] Kiedy jest możliwa emisja lub absorpcja promieniowania w atomie Bohra?",
      "Tylko w połączeniu ze zmianą stanu kwantowego elektronu",
      "W dowolnej chwili podczas ruchu elektronu po stałej orbicie stacjonarnej",
      "Wyłącznie wtedy, gdy temperatura gazu spadnie do 0 K",
      "Tylko wtedy, gdy elektron porusza się ruchem jednostajnym prostoliniowym",
      "I.7 Dualizm korpuskularno-falowy",
      {
        "Tylko w połączeniu ze zmianą stanu kwantowego elektronu": "przeskokiem między dozwolonymi poziomami energetycznymi: ΔE = |E₁ − E₂| = hν"
      }
    ],
    [
      "5] Jak wyraża się moment pędu elektronu na dozwolonej orbicie w modelu Bohra?",
      "Może przyjmować tylko dyskretne (skwantowane) wartości: L = mvr = nh/(2π) = nℏ",
      "Może przyjmować dowolne wartości ciągłe od 0 do nieskończoności",
      "Jest zawsze równy zeru dla każdej orbity w atomie wodoru",
      "Wyraża się wzorem L = mvr = n² · h",
      "I.7 Dualizm korpuskularno-falowy",
      {
        "Może przyjmować tylko dyskretne (skwantowane) wartości: L = mvr = nh/(2π) = nℏ": "gdzie n = 1, 2, 3, …",
        "Wyraża się wzorem L = mvr = n² · h": "gdzie n = 0, 1, 2, …"
      }
    ],
    [
      "6] Całkowita energia elektronu związanego w atomie wodoru jest: (zaznacz wszystkie poprawne)",
      [
        "ujemna",
        "skwantowana"
      ],
      "dodatnia i ciągła",
      "zawsze równa dokładnie zero niezależnie od numeru orbity n",
      "",
      "I.7 Dualizm korpuskularno-falowy",
      {
        "ujemna": "E_n < 0, co oznacza stan związany elektronu z jądrem",
        "skwantowana": "przyjmuje tylko dyskretne wartości E_n = −E₀/n²",
        "dodatnia i ciągła": "może przyjmować dowolną wartość większą od zera"
      }
    ],
    [
      "7] Co to jest widmo emisyjne?",
      "Zestaw długości fal (lub częstotliwości) promieniowania elektromagnetycznego wypromieniowywanego przez wzbudzony układ (np. atomy), gdy elektrony przechodzą ze stanów o wyższej energii na stany o niższej energii",
      "Zestaw ciemnych prążków powstałych wskutek pochłaniania światła przechodzącego przez chłodny gaz",
      "Ciągły rozkład prędkości elektronów uciekających z metalu w zjawisku fotoelektrycznym",
      "Widmo promieniowania hamowania powstające wyłącznie przy hamowaniu neutronów",
      "I.7 Dualizm korpuskularno-falowy"
    ],
    [
      "8] Co to jest widmo absorpcyjne?",
      "Zestaw długości fal (lub częstotliwości) promieniowania elektromagnetycznego pochłanianego przez materię (np. atomy), gdy elektrony przeskakują ze stanów o niższej energii na stany o wyższej energii",
      "Zestaw jasnych, kolorowych linii wysyłanych samorzutnie przez rozgrzany gaz w próżni",
      "Promieniowanie emitowane przez elektron podczas ruchu po orbicie stacjonarnej",
      "Całkowita moc promieniowania emitowana przez ciało doskonale czarne",
      "I.7 Dualizm korpuskularno-falowy"
    ],
    [
      "9] Jakie są porażki (ograniczenia) modelu Bohra atomu? (zaznacz wszystkie poprawne)",
      [
        "Działa poprawnie tylko dla atomów i jonów jednoelektronowych (H, He⁺, Li²⁺)",
        "Nie tłumaczy względnych natężeń linii spektralnych",
        "Nie tłumaczy rozszczepienia linii widmowych pod wpływem zewnętrznego pola elektrycznego (zjawisko Starka) i magnetycznego"
      ],
      "Tłumaczy szczegółowo mechanizm powstawania wszystkich wiązań chemicznych",
      "",
      "",
      "I.7 Dualizm korpuskularno-falowy",
      {
        "Nie tłumaczy rozszczepienia linii widmowych pod wpływem zewnętrznego pola elektrycznego (zjawisko Starka) i magnetycznego": "zjawisko Zeemana"
      }
    ],
    [
      "10] Czym jest masa zredukowana μ_e w modelu Bohra i jakim wzorem się wyraża? (zaznacz wszystkie poprawne)",
      [
        "μ_e = (m_e · M) / (m_e + M) = m_e / (1 + m_e/M)",
        "Jest to efektywna masa zastępująca masę elektronu m_e, pozwalająca uwzględnić skończoną masę jądra M i ruch obu ciał wokół wspólnego środka masy"
      ],
      "μ_e = m_e + M, czyli zwykła suma masy elektronu i masy jądra atomowego",
      "Jest to masa fotonu emitowanego podczas przeskoku elektronu między orbitami",
      "",
      "I.7 Dualizm korpuskularno-falowy"
    ],
    [
      "11] Jakie są sukcesy modelu Bohra? (zaznacz wszystkie poprawne)",
      [
        "Tłumaczy dyskretne widmo emisyjne i absorpcyjne atomu wodoru",
        "Poprawnie opisuje poziomy energetyczne i promienie orbit dla układów jednoelektronowych (H, He⁺, Li²⁺)"
      ],
      "Wyjaśnia widma wieloelektronowych atomów metali przejściowych (np. żelaza)",
      "Wyjaśnia rozszczepienie linii widmowych w polu magnetycznym",
      "",
      "I.7 Dualizm korpuskularno-falowy",
      {
        "Tłumaczy dyskretne widmo emisyjne i absorpcyjne atomu wodoru": "dokładne położenia/długości fal linii widmowych",
        "Wyjaśnia rozszczepienie linii widmowych w polu magnetycznym": "zjawisko Zeemana"
      }
    ]
  ],
  "Elementy mechaniki kwantowej #2": [
    [
      "1] Czym jest równanie Schrödingera?",
      "Podstawowym równaniem ruchu w mechanice kwantowej",
      "Klasycznym prawem zachowania pędu dla ciał makroskopowych",
      "Równaniem opisującym wyłącznie ruch bezmasowych fotonów w próżni",
      "Algebraicznym wzorem na siłę elektrostatyczną między protonem a elektronem",
      "II.1 Równanie Schrödingera",
      {
        "Podstawowym równaniem ruchu w mechanice kwantowej": "postulowane w 1925 r. liniowe cząstkowe równanie różniczkowe drugiego stopnia",
        "Klasycznym prawem zachowania pędu dla ciał makroskopowych": "dotyczy tylko obiektów o dużej masie",
        "Równaniem opisującym wyłącznie ruch bezmasowych fotonów w próżni": "równanie Schrödingera wymaga m > 0",
        "Algebraicznym wzorem na siłę elektrostatyczną między protonem a elektronem": "to prawo Coulomba"
      }
    ],
    [
      "2] Co pozwala wyznaczyć równanie Schrödingera? (zaznacz wszystkie poprawne)",
      [
        "Funkcję falową cząstki Ψ(x,t)",
        "Dozwolone poziomy energetyczne E układu kwantowego"
      ],
      "Dokładny, klasyczny tor ruchu cząstki x(t) z jednoczesną znajomością jej położenia i pędu",
      "Masę spoczynkową fotonu poruszającego się w próżni",
      "",
      "II.1 Równanie Schrödingera",
      {
        "Funkcję falową cząstki Ψ(x,t)": "opisującą stan kwantowy cząstki materialnej",
        "Dokładny, klasyczny tor ruchu cząstki x(t) z jednoczesną znajomością jej położenia i pędu": "zabrania tego zasada nieoznaczoności",
        "Masę spoczynkową fotonu poruszającego się w próżni": "foton ma masę spoczynkową m₀ = 0"
      }
    ],
    [
      "3] Na jaki problem miało odpowiedzieć równanie Schrödingera?",
      "Skoro cząstka materialna zachowuje się jak fala, to jakim równaniem falowym można ją opisać?",
      "Dlaczego światło ulega załamaniu na granicy dwóch ośrodków",
      "W jaki sposób wyznaczyć stosunek ładunku do masy elektronu q/m",
      "Dlaczego ciało doskonale czarne emituje promieniowanie proporcjonalne do T⁴",
      "II.1 Równanie Schrödingera",
      {
        "Dlaczego światło ulega załamaniu na granicy dwóch ośrodków": "to tłumaczy prawo Snella i optyka falowa",
        "W jaki sposób wyznaczyć stosunek ładunku do masy elektronu q/m": "to cel doświadczenia Thomsona",
        "Dlaczego ciało doskonale czarne emituje promieniowanie proporcjonalne do T⁴": "to prawo Stefana-Boltzmanna"
      }
    ],
    [
      "4] Jak wygląda zależne od czasu równanie Schrödingera (w 1D)?",
      "iℏ [[∂Ψ(x,t)|∂t]] = −[[ℏ²|2m]] [[∂²Ψ(x,t)|∂x²]] + VΨ(x,t)",
      "Ψ(x,t) = ψ(x) · f(t)",
      "−[[ℏ²|2m]] [[d²ψ(x)|dx²]] + Vψ(x) = Eψ(x)",
      "iℏ [[∂²Ψ(x,t)|∂t²]] = [[ℏ²|2m]] [[∂Ψ(x,t)|∂x]] − VΨ(x,t)",
      "II.1 Równanie Schrödingera",
      {
        "Ψ(x,t) = ψ(x) · f(t)": "to podstawienie w metodzie separacji zmiennych, a nie samo równanie",
        "−[[ℏ²|2m]] [[d²ψ(x)|dx²]] + Vψ(x) = Eψ(x)": "to równanie niezależne od czasu",
        "iℏ [[∂²Ψ(x,t)|∂t²]] = [[ℏ²|2m]] [[∂Ψ(x,t)|∂x]] − VΨ(x,t)": "błędne rzędy pochodnych: po czasie jest 1. rząd, po położeniu 2."
      }
    ],
    [
      "5] Dlaczego funkcja falowa Schrödingera Ψ(x,t) jest funkcją zespoloną? (zaznacz wszystkie poprawne)",
      [
        "Wymaga tego postać równania Schrödingera z jednostką urojoną i = √(−1) przy pierwszej pochodnej po czasie",
        "Pozwala zwarcie opisać falę (amplitudę i fazę, np. e^(i(kx−ωt))), a rzeczywistą gęstość prawdopodobieństwa daje dopiero |Ψ|² = Ψ*Ψ"
      ],
      "Ponieważ cząstka porusza się w dodatkowym, urojonym czwartym wymiarze przestrzennym (to fikcja)",
      "Ponieważ masa cząstki m w równaniu Schrödingera przyjmuje wartości urojone",
      "",
      "II.1 Równanie Schrödingera",
      {
        "Ponieważ masa cząstki m w równaniu Schrödingera przyjmuje wartości urojone": "masa jest zawsze rzeczywista"
      }
    ],
    [
      "6] Co jest oznaczone przez Ψ(x,t) w równaniu Schrödingera?",
      "Zespolona funkcja falowa zależna od położenia x i czasu t",
      "Gęstość prawdopodobieństwa znalezienia cząstki w punkcie x",
      "Energia potencjalna cząstki w chwili t",
      "Częstość kołowa drgań fali materii",
      "II.1 Równanie Schrödingera",
      {
        "Zespolona funkcja falowa zależna od położenia x i czasu t": "opisująca stan kwantowy cząstki",
        "Gęstość prawdopodobieństwa znalezienia cząstki w punkcie x": "to dopiero kwadrat modułu |Ψ|²",
        "Energia potencjalna cząstki w chwili t": "tę oznacza litera V",
        "Częstość kołowa drgań fali materii": "tę oznacza litera ω"
      }
    ],
    [
      "7] Co oznacza V w równaniu Schrödingera? (zaznacz wszystkie poprawne)",
      [
        "Energię potencjalną cząstki",
        "Potencjał"
      ],
      "Prędkość grupową paczki falowej",
      "Objętość studni potencjału",
      "",
      "II.1 Równanie Schrödingera",
      {
        "Potencjał": "pole potencjalne, w którym porusza się cząstka",
        "Prędkość grupową paczki falowej": "V to nie prędkość v",
        "Objętość studni potencjału": "w 1D szerokość studni oznacza się zwykle przez L"
      }
    ],
    [
      "8] Co jest oznaczone jako m w równaniu Schrödingera?",
      "Masa opisanej cząstki materialnej",
      "Masa spoczynkowa fotonu emitowanego przez układ",
      "Magnetyczna liczba kwantowa elektronu w atomie",
      "Współczynnik załamania ośrodka, w którym biegnie fala",
      "II.1 Równanie Schrödingera",
      {
        "Masa opisanej cząstki materialnej": "np. elektronu, protonu – musi być niezerowa, więc równanie nie opisuje fotonów",
        "Masa spoczynkowa fotonu emitowanego przez układ": "foton jest bezmasowy",
        "Magnetyczna liczba kwantowa elektronu w atomie": "to liczba kwantowa m_l, a nie masa w równaniu",
        "Współczynnik załamania ośrodka, w którym biegnie fala": "to wielkość z optyki"
      }
    ],
    [
      "9] Jakie klasyczne podejście uogólnił Schrödinger (przechodząc na operatory), żeby ułożyć swoje równanie? (zaznacz wszystkie poprawne)",
      [
        "Zasadę: Energia całkowita = Energia kinetyczna + Energia potencjalna",
        "Klasyczny wzór na energię: E = [[p²|2m]] + V"
      ],
      "Drugą zasadę dynamiki Newtona: F = m · a",
      "Prawo powszechnego ciążenia: F = G [[Mm|r²]]",
      "",
      "II.1 Równanie Schrödingera",
      {
        "Drugą zasadę dynamiki Newtona: F = m · a": "równanie Schrödingera opiera się na energii, a nie na siłach",
        "Prawo powszechnego ciążenia: F = G [[Mm|r²]]": "nie dotyczy skali kwantowej"
      }
    ],
    [
      "10] Czemu odpowiada lewa strona zależnego od czasu równania Schrödingera (iℏ [[∂Ψ|∂t]])?",
      "Energii całkowitej układu",
      "Wyłącznie energii potencjalnej V cząstki",
      "Pędowi liniowemu cząstki wzdłuż osi x",
      "Prawdopodobieństwu znalezienia cząstki w całej przestrzeni",
      "II.1 Równanie Schrödingera",
      {
        "Energii całkowitej układu": "operatorowi energii całkowitej działającemu na funkcję falową",
        "Wyłącznie energii potencjalnej V cząstki": "ta stoi jako drugi składnik po prawej stronie",
        "Pędowi liniowemu cząstki wzdłuż osi x": "operator pędu to −iℏ [[∂|∂x]]",
        "Prawdopodobieństwu znalezienia cząstki w całej przestrzeni": "to całka z |Ψ|²"
      }
    ],
    [
      "11] Czym jest ℏ (h-kreślone) w równaniu Schrödingera?",
      "Zredukowaną stałą Plancka: ℏ = [[h|2π]]",
      "Częstością kołową fali materii: ℏ = 2πν",
      "Odwrotnością stałej Plancka: ℏ = [[2π|h]]",
      "Ładunkiem elementarnym podzielonym przez 2π",
      "II.1 Równanie Schrödingera",
      {
        "Częstością kołową fali materii: ℏ = 2πν": "częstość kołowa to ω, a nie ℏ",
        "Odwrotnością stałej Plancka: ℏ = [[2π|h]]": "błędne odwrócenie ułamka",
        "Ładunkiem elementarnym podzielonym przez 2π": "w liczniku jest stała Plancka h, nie ładunek e"
      }
    ],
    [
      "12] Czym zastępuje się prędkość w zapisie energii kinetycznej w mechanice kwantowej?",
      "Pędem (p)",
      "Przyspieszeniem (a)",
      "Potencjałem (V)",
      "Prędkością światła (c)",
      "II.1 Równanie Schrödingera"
    ],
    [
      "13] Dlaczego w mechanice kwantowej w zapisie energii kinetycznej używa się pędu zamiast prędkości?",
      "Ponieważ w opisie falowym pęd wiąże się bezpośrednio z długością i liczbą falową (p = [[h|λ]] = ℏk) oraz z pochodną po położeniu",
      "Ponieważ cząstki kwantowe nigdy nie posiadają pędu",
      "Ponieważ prędkość cząstki materialnej jest zawsze równa prędkości światła c",
      "Ponieważ masa cząstki m znika wtedy całkowicie ze wzoru",
      "II.1 Równanie Schrödingera",
      {
        "Ponieważ cząstki kwantowe nigdy nie posiadają pędu": "posiadają pęd, nawet fotony",
        "Ponieważ prędkość cząstki materialnej jest zawsze równa prędkości światła c": "to nieprawda",
        "Ponieważ masa cząstki m znika wtedy całkowicie ze wzoru": "we wzorze E_k = [[p²|2m]] masa nadal występuje"
      }
    ],
    [
      "14] Wybierz poprawne klasyczne wzory na energię kinetyczną: (zaznacz wszystkie poprawne)",
      [
        "E_k = [[mv²|2]]",
        "E_k = [[p²|2m]]"
      ],
      "E_k = [[p|2m²]]",
      "E_k = [[2m|p²]]",
      "",
      "II.1 Równanie Schrödingera",
      {
        "E_k = [[p|2m²]]": "błędne potęgi p oraz m",
        "E_k = [[2m|p²]]": "odwrócony ułamek"
      }
    ],
    [
      "15] [Obliczeniowe] Stan stacjonarny ma postać Ψ(x,t) = ψ(x)e^(−iωt), gdzie energia cząstki wynosi E = 2ℏ. Ile wynosi częstość kołowa ω?",
      "ω = 2 rad/s",
      "ω = 2ℏ rad/s",
      "ω = [[1|2]] rad/s",
      "ω = 4π rad/s",
      "II.1 Równanie Schrödingera",
      {
        "ω = 2 rad/s": "ze wzoru E = ℏω ⇒ ω = [[E|ℏ]] = [[2ℏ|ℏ]] = 2",
        "ω = 2ℏ rad/s": "zapomniano podzielić przez ℏ",
        "ω = [[1|2]] rad/s": "odwrócono iloraz [[ℏ|E]]",
        "ω = 4π rad/s": "niepotrzebnie pomnożono przez 2π"
      }
    ],
    [
      "16] [Obliczeniowe] Wartość funkcji falowej w punkcie x wynosi Ψ(x,t) = [[1|√3]](1 + i√2). Ile wynosi gęstość prawdopodobieństwa ρ = |Ψ|² w tym punkcie?",
      "1",
      "[[1 − 2i|3]]",
      "[[1|3]]",
      "[[3|9]] = [[1|3]]",
      "II.1 Równanie Schrödingera",
      {
        "1": "ponieważ |Ψ|² = Ψ*Ψ = [[1|3]](1 − i√2)(1 + i√2) = [[1|3]](1 + 2) = 1",
        "[[1 − 2i|3]]": "podniesiono do kwadratu bez sprzężenia zespolonego Ψ*",
        "[[1|3]]": "pominięto część urojoną i√2",
        "[[3|9]] = [[1|3]]": "dwukrotnie podniesiono mianownik do kwadratu"
      }
    ],
    [
      "17] Na czym polega metoda separacji zmiennych przy rozwiązywaniu równania Schrödingera (gdy V = V(x) nie zależy od czasu)?",
      "Na zapisaniu funkcji falowej jako iloczynu funkcji zależnej tylko od położenia i funkcji zależnej tylko od czasu: Ψ(x,t) = ψ(x)·f(t)",
      "Na zapisaniu funkcji falowej jako sumy części rzeczywistej i urojonej: Ψ(x,t) = ψ(x) + f(t)",
      "Na pominięciu drugiej pochodnej po położeniu i przyjęciu, że V = 0",
      "Na zastąpieniu pochodnej po czasie całką po przestrzeni od −∞ do +∞",
      "II.1 Równanie Schrödingera",
      {
        "Na zapisaniu funkcji falowej jako sumy części rzeczywistej i urojonej: Ψ(x,t) = ψ(x) + f(t)": "to jest iloczyn, a nie suma",
        "Na pominięciu drugiej pochodnej po położeniu i przyjęciu, że V = 0": "to opisuje tylko cząstkę swobodną",
        "Na zastąpieniu pochodnej po czasie całką po przestrzeni od −∞ do +∞": "to warunek normalizacji"
      }
    ],
    [
      "18] Jaką postać ma część czasowa f(t) rozwiązania równania Schrödingera dla potencjału niezależnego od czasu V = V(x)? (zaznacz wszystkie poprawne)",
      [
        "f(t) = e^(−[[iEt|ℏ]])",
        "f(t) = e^(−iωt)"
      ],
      "f(t) = e^(+[[Et|ℏ]])",
      "f(t) = sin(ωt) + cos(kx)",
      "",
      "II.1 Równanie Schrödingera",
      {
        "f(t) = e^(−iωt)": "ponieważ E = ℏω",
        "f(t) = e^(+[[Et|ℏ]])": "brakuje jednostki urojonej i oraz minusa w wykładniku",
        "f(t) = sin(ωt) + cos(kx)": "mieszanina czasu i położenia bez jednostki urojonej"
      }
    ],
    [
      "19] Jak oblicza się gęstość prawdopodobieństwa w stanie stacjonarnym Ψ(x,t) = ψ(x)e^(−iωt) i dlaczego nie zależy ona od czasu?",
      "Ψ*Ψ = |ψ(x)|² · e^(+iωt) · e^(−iωt) = |ψ(x)|² · e⁰ = |ψ(x)|²",
      "Ψ² = ψ(x)² · e^(−2iωt)",
      "Ψ* + Ψ = 2·Re[ψ(x)] · cos(ωt)",
      "[[Ψ|Ψ*]] = e^(−2iωt)",
      "II.1 Równanie Schrödingera",
      {
        "Ψ*Ψ = |ψ(x)|² · e^(+iωt) · e^(−iωt) = |ψ(x)|² · e⁰ = |ψ(x)|²": "czynniki czasowe po sprzężeniu skracają się do 1",
        "Ψ² = ψ(x)² · e^(−2iωt)": "gęstość liczymy jako Ψ*Ψ, a nie zwykły kwadrat Ψ²",
        "Ψ* + Ψ = 2·Re[ψ(x)] · cos(ωt)": "to suma, a nie iloczyn funkcji i jej sprzężenia",
        "[[Ψ|Ψ*]] = e^(−2iωt)": "nie dzielimy funkcji przez jej sprzężenie"
      }
    ],
    [
      "20] Jak wygląda niezależne od czasu równanie Schrödingera (część przestrzenna dla potencjału V = V(x))?",
      "−[[ℏ²|2m]] [[d²ψ(x)|dx²]] + V(x)ψ(x) = Eψ(x)",
      "iℏ [[dψ(x)|dx]] = Eψ(x)",
      "−[[ℏ²|2m]] [[∂²Ψ(x,t)|∂x²]] + VΨ(x,t) = iℏ [[∂Ψ(x,t)|∂t]]",
      "[[d²ψ(x)|dx²]] + V(x) = 0",
      "II.1 Równanie Schrödingera",
      {
        "iℏ [[dψ(x)|dx]] = Eψ(x)": "zły rząd pochodnej i brak potencjału V",
        "−[[ℏ²|2m]] [[∂²Ψ(x,t)|∂x²]] + VΨ(x,t) = iℏ [[∂Ψ(x,t)|∂t]]": "to równanie zależne od czasu",
        "[[d²ψ(x)|dx²]] + V(x) = 0": "brakuje czynnika [[2m|ℏ²]], energii E oraz funkcji ψ(x) przy V"
      }
    ],
    [
      "21] Czym jest stan stacjonarny w mechanice kwantowej?",
      "Stanem opisanym rozwiązaniem Ψ(x,t) = ψ(x)e^(−iωt), dla którego gęstość prawdopodobieństwa |Ψ(x,t)|² = |ψ(x)|² nie zależy od czasu",
      "Stanem, w którym cząstka całkowicie stoi w miejscu i jej energia kinetyczna wynosi zero",
      "Stanem, w którym potencjał V(x,t) zmienia się sinusoidalnie w czasie",
      "Stanem, dla którego funkcja falowa Ψ(x,t) jest równa zeru w całej przestrzeni",
      "II.1 Równanie Schrödingera",
      {
        "Stanem, w którym cząstka całkowicie stoi w miejscu i jej energia kinetyczna wynosi zero": "cząstka ma niezerową energię",
        "Stanem, w którym potencjał V(x,t) zmienia się sinusoidalnie w czasie": "wtedy separacja zmiennych nie działa",
        "Stanem, dla którego funkcja falowa Ψ(x,t) jest równa zeru w całej przestrzeni": "wtedy cząstka by nie istniała"
      }
    ],
    [
      "22] Jak wygląda zależne od czasu równanie Schrödingera w trzech wymiarach (3D)?",
      "iℏ [[∂Ψ|∂t]] = −[[ℏ²|2m]] ([[∂²Ψ|∂x²]] + [[∂²Ψ|∂y²]] + [[∂²Ψ|∂z²]]) + VΨ",
      "iℏ [[∂Ψ|∂t]] = −[[ℏ²|2m]] ([[∂Ψ|∂x]] + [[∂Ψ|∂y]] + [[∂Ψ|∂z]]) + VΨ",
      "iℏ [[∂²Ψ|∂t²]] = −[[ℏ²|2m]] ([[∂²Ψ|∂x²]] + [[∂²Ψ|∂y²]] + [[∂²Ψ|∂z²]]) + VΨ",
      "−[[ℏ²|2m]] ([[∂²ψ|∂x²]] + [[∂²ψ|∂y²]] + [[∂²ψ|∂z²]]) = 0",
      "II.1 Równanie Schrödingera",
      {
        "iℏ [[∂Ψ|∂t]] = −[[ℏ²|2m]] ([[∂Ψ|∂x]] + [[∂Ψ|∂y]] + [[∂Ψ|∂z]]) + VΨ": "pochodne po współrzędnych muszą być 2. rzędu",
        "iℏ [[∂²Ψ|∂t²]] = −[[ℏ²|2m]] ([[∂²Ψ|∂x²]] + [[∂²Ψ|∂y²]] + [[∂²Ψ|∂z²]]) + VΨ": "pochodna po czasie musi być 1. rzędu",
        "−[[ℏ²|2m]] ([[∂²ψ|∂x²]] + [[∂²ψ|∂y²]] + [[∂²ψ|∂z²]]) = 0": "brakuje potencjału V i pochodnej po czasie"
      }
    ],
    [
      "1] W elektromagnetyzmie prawdopodobieństwo detekcji fotonu w pewnym punkcie jest proporcjonalne do: (zaznacz wszystkie poprawne)",
      [
        "natężenia fali w tym punkcie I(r)",
        "kwadratu natężenia pola elektrycznego E²(r) w tym punkcie"
      ],
      "pierwszej potęgi natężenia pola elektrycznego E(r)",
      "odwrotności długości fali podniesionej do czwartej potęgi [[1|λ⁴]]",
      "",
      "II.2 Znaczenie i właściwości funkcji falowej",
      {
        "pierwszej potęgi natężenia pola elektrycznego E(r)": "prawdopodobieństwo jest proporcjonalne do E², a nie do E",
        "odwrotności długości fali podniesionej do czwartej potęgi [[1|λ⁴]]": "to klasyczny wzór Rayleigha-Jeansa"
      }
    ],
    [
      "2] Ile wynosi gęstość prawdopodobieństwa znalezienia cząstki w punkcie x w chwili t?",
      "ρ(x,t) = Ψ*Ψ = |Ψ(x,t)|²",
      "ρ(x,t) = Ψ(x,t)",
      "ρ(x,t) = Ψ(x,t)²",
      "ρ(x,t) = ∫ Ψ(x,t) dx",
      "II.2 Znaczenie i właściwości funkcji falowej",
      {
        "ρ(x,t) = Ψ*Ψ = |Ψ(x,t)|²": "iloczyn funkcji falowej i jej sprzężenia zespolonego",
        "ρ(x,t) = Ψ(x,t)": "sama funkcja falowa może być zespolona lub ujemna, więc nie jest gęstością prawdopodobieństwa",
        "ρ(x,t) = Ψ(x,t)²": "zwykły kwadrat liczby zespolonej nie zawsze jest liczbą rzeczywistą nieujemną",
        "ρ(x,t) = ∫ Ψ(x,t) dx": "całka po całej przestrzeni daje prawdopodobieństwo całkowite, a nie gęstość w punkcie"
      }
    ],
    [
      "3] Ile wynosi prawdopodobieństwo znalezienia cząstki w nieskończenie małym przedziale (x, x + dx)?",
      "P(x) = ρ(x) dx = |Ψ(x,t)|² dx",
      "P(x) = ρ(x)",
      "P(x) = [[ρ(x)|dx]]",
      "P(x) = 1 w każdym punkcie x",
      "II.2 Znaczenie i właściwości funkcji falowej",
      {
        "P(x) = ρ(x)": "gęstość prawdopodobieństwa trzeba pomnożyć przez szerokość przedziału dx",
        "P(x) = [[ρ(x)|dx]]": "dzielenie przez dx dałoby nieskończoność",
        "P(x) = 1 w każdym punkcie x": "prawdopodobieństwo równe 1 dotyczy dopiero całki po całej przestrzeni"
      }
    ],
    [
      "4] Na czym polega warunek normalizacji funkcji falowej i z czego wynika?",
      "∫₋∞⁺∞ |Ψ(x,t)|² dx = 1 – wynika z faktu, że cząstka musi gdzieś się znajdować",
      "∫₋∞⁺∞ Ψ(x,t) dx = 0 – funkcja falowa nie musi mieć zerowej całki, normalizujemy moduł kwadratu |Ψ|²",
      "∫₋∞⁺∞ |Ψ(x,t)|² dx = ∞ – nieskończone prawdopodobieństwo nie ma sensu fizycznego",
      "Ψ(0,0) = 1 – wartość funkcji w punkcie x = 0 nie musi wynosić 1",
      "II.2 Znaczenie i właściwości funkcji falowej",
      {
        "∫₋∞⁺∞ |Ψ(x,t)|² dx = 1 – wynika z faktu, że cząstka musi gdzieś się znajdować": "prawdopodobieństwo znalezienia jej gdziekolwiek wynosi 1"
      }
    ],
    [
      "5] Jakie 4 warunki musi spełniać poprawna fizycznie funkcja falowa Ψ(x)? (zaznacz wszystkie poprawne)",
      [
        "Musi być wszędzie skończona (aby uniknąć nieskończonego prawdopodobieństwa) oraz jednowartościowa",
        "Dla skończonych potencjałów Ψ oraz [[∂Ψ|∂x]] muszą być ciągłe, a w nieskończoności musi zachodzić lim_(x→±∞) Ψ(x) = 0"
      ],
      "Musi przyjmować wyłącznie wartości dodatnie dla każdego x",
      "Musi być funkcją okresową o stałej amplitudzie w całym przedziale (−∞, +∞)",
      "",
      "II.2 Znaczenie i właściwości funkcji falowej",
      {
        "Musi być wszędzie skończona (aby uniknąć nieskończonego prawdopodobieństwa) oraz jednowartościowa": "aby prawdopodobieństwo w punkcie było jednoznaczne",
        "Dla skończonych potencjałów Ψ oraz [[∂Ψ|∂x]] muszą być ciągłe, a w nieskończoności musi zachodzić lim_(x→±∞) Ψ(x) = 0": "aby dało się ją znormalizować",
        "Musi przyjmować wyłącznie wartości dodatnie dla każdego x": "sama funkcja Ψ może być ujemna lub zespolona, nieujemny musi być dopiero moduł |Ψ|²",
        "Musi być funkcją okresową o stałej amplitudzie w całym przedziale (−∞, +∞)": "taka funkcja nie dąży do zera w ±∞ i nie da się jej znormalizować"
      }
    ],
    [
      "6] [Obliczeniowe] Gęstość prawdopodobieństwa znalezienia elektronu w przedziale (0; 0,5 nm) jest w przybliżeniu stała i wynosi ρ = 4 · 10⁸ m⁻¹. Ile wynosi prawdopodobieństwo znalezienia elektronu w tym przedziale?",
      "P = 0,2",
      "P = 2,0",
      "P = 8 · 10¹⁷",
      "P = 0,02",
      "II.2 Znaczenie i właściwości funkcji falowej",
      {
        "P = 0,2": "ze wzoru P ≈ ρ · Δx = 4 · 10⁸ m⁻¹ · 0,5 · 10⁻⁹ m = 0,2",
        "P = 2,0": "błąd w przeliczeniu nanometrów: 1 nm = 10⁻⁹ m, a nie 10⁻⁸ m",
        "P = 8 · 10¹⁷": "podzielono ρ przez Δx zamiast pomnożyć",
        "P = 0,02": "przesunięto przecinek o jedno miejsce za daleko"
      }
    ],
    [
      "7] [Obliczeniowe] Funkcja falowa ma postać Ψ(x) = C · φ(x), gdzie całka ∫₋∞⁺∞ |φ(x)|² dx = 9. Ile musi wynosić stała normalizacyjna C (zakładając C > 0), aby funkcja Ψ(x) była znormalizowana?",
      "C = [[1|3]]",
      "C = [[1|9]]",
      "C = 3",
      "C = 9",
      "II.2 Znaczenie i właściwości funkcji falowej",
      {
        "C = [[1|3]]": "z warunku ∫ |C·φ(x)|² dx = C² · 9 = 1 ⇒ C² = [[1|9]] ⇒ C = [[1|3]]",
        "C = [[1|9]]": "zapomniano spierwiastkować stałą: pod całką stoi |C|² = C², a nie samo C",
        "C = 3": "pomnożono przez √9 zamiast podzielić",
        "C = 9": "pomnożono przez 9 zamiast podzielić przez √9"
      }
    ],
    [
      "1] Na czym polega zasada nieoznaczoności Heisenberga? (zaznacz wszystkie poprawne)",
      [
        "Nie można równocześnie z dowolną dokładnością zmierzyć położenia i pędu cząstki",
        "Im dokładniej znasz położenie cząstki (mniejsze Δx), tym większy jest rozrzut/niepewność jej pędu (większe Δp_x) — i odwrotnie"
      ],
      "Każdy pomiar położenia cząstki nieodwracalnie zamienia ją na zawsze w klasyczną kulkę o zerowej długości fali",
      "Zasada ta wynika wyłącznie z niedoskonałości obecnych mikroskopów i zniknie po zbudowaniu lepszej aparatury",
      "",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Każdy pomiar położenia cząstki nieodwracalnie zamienia ją na zawsze w klasyczną kulkę o zerowej długości fali": "to nieprawda",
        "Zasada ta wynika wyłącznie z niedoskonałości obecnych mikroskopów i zniknie po zbudowaniu lepszej aparatury": "to fundamentalne prawo natury, nie wada sprzętu"
      }
    ],
    [
      "2] Zaznacz poprawne nierówności wynikające z zasady nieoznaczoności Heisenberga: (zaznacz wszystkie poprawne)",
      [
        "Δp_x · Δx ≥ [[ℏ|2]]",
        "ΔE · Δt ≥ [[ℏ|2]]"
      ],
      "Δp_x · Δy ≥ [[ℏ|2]]",
      "Δp_x · Δx ≤ [[ℏ|2]]",
      "",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Δp_x · Δy ≥ [[ℏ|2]]": "zasada nieoznaczoności nie obowiązuje dla różnych, prostopadłych składowych pędu i położenia, np. p_x oraz y",
        "Δp_x · Δx ≤ [[ℏ|2]]": "znak nierówności jest odwrotny: iloczyn niepewności nie może być mniejszy niż [[ℏ|2]]"
      }
    ],
    [
      "3] Czy ograniczenie wynikające z zasady nieoznaczoności Heisenberga da się jakoś obejść?",
      "Nie – jest to fundamentalne ograniczenie fizyczne wynikające z falowej natury cząstek (traktowania cząstki jako pakietu falowego), a nie z niedoskonałości aparatury",
      "Tak – wystarczy schłodzić przyrząd pomiarowy do temperatury bliskiej 0 K",
      "Tak – można użyć fotonów o bardzo małej energii, które w ogóle nie oddziałują z cząstką",
      "Tak – zasada dotyczy wyłącznie elektronów, a nie dotyczy protonów ani neutronów",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Tak – wystarczy schłodzić przyrząd pomiarowy do temperatury bliskiej 0 K": "temperatura nie usuwa natury falowej cząstek",
        "Tak – można użyć fotonów o bardzo małej energii, które w ogóle nie oddziałują z cząstką": "foton o niskiej energii ma dużą długość fali, więc daje duże Δx",
        "Tak – zasada dotyczy wyłącznie elektronów, a nie dotyczy protonów ani neutronów": "obowiązuje dla wszystkich cząstek kwantowych"
      }
    ],
    [
      "4] Co trzeba zrobić, żeby zbudować wąski w przestrzeni pakiet falowy (małe Δx, gdzie fale poza wąskim obszarem się wygaszają, a w środku wzmacniają)?",
      "Nałożyć na siebie szeroki wachlarz fal o wielu różnych długościach (liczbach falowych k), co skutkuje dużą niepewnością pędu Δp",
      "Użyć tylko jednej idealnej fali sinusoidalnej o ściśle określonej długości λ",
      "Nałożyć na siebie dwie fale o niemal identycznej częstotliwości",
      "Wyzerować stałą Plancka h w równaniu falowym",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Użyć tylko jednej idealnej fali sinusoidalnej o ściśle określonej długości λ": "pojedyncza fala ciągnie się w nieskończoność, więc Δx = ∞",
        "Nałożyć na siebie dwie fale o niemal identycznej częstotliwości": "powstają wtedy dudnienia rozciągnięte na dużej przestrzeni",
        "Wyzerować stałą Plancka h w równaniu falowym": "h jest stałą przyrody i nie można jej zmienić"
      }
    ],
    [
      "5] Co się stanie, jeżeli pakiet falowy zbudujemy z fal o bardzo zbliżonych do siebie długościach fal? (zaznacz wszystkie poprawne)",
      [
        "Paczka falowa jest bardzo rozciągnięta w przestrzeni (duże Δx)",
        "Rozrzut/niepewność pędu Δp jest mała"
      ],
      "Paczka falowa skupia się w jednym wąskim punkcie przestrzeni (małe Δx)",
      "Niepewność pędu Δp rośnie do nieskończoności",
      "",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Rozrzut/niepewność pędu Δp jest mała": "ponieważ wszystkie fale składowe mają niemal ten sam pęd p = [[h|λ]]",
        "Paczka falowa skupia się w jednym wąskim punkcie przestrzeni (małe Δx)": "do wąskiej paczki potrzeba szerokiego zakresu długości fal",
        "Niepewność pędu Δp rośnie do nieskończoności": "przeciwnie: zbliżone długości fal oznaczają małe Δp"
      }
    ],
    [
      "6] Co oznacza Δp_x w nierówności Heisenberga Δp_x · Δx ≥ [[ℏ|2]]?",
      "Niepewność (rozrzut wartości) składowej pędu wzdłuż osi x",
      "Całkowity pęd cząstki w chwili t = 0",
      "Zmianę potencjału elektrycznego na drodze Δx",
      "Długość fali de Broglie'a cząstki",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Całkowity pęd cząstki w chwili t = 0": "to byłoby p_x, a nie Δp_x",
        "Zmianę potencjału elektrycznego na drodze Δx": "potencjał oznaczamy przez V",
        "Długość fali de Broglie'a cząstki": "tę oznaczamy przez λ"
      }
    ],
    [
      "7] Dlaczego zasada nieoznaczoności Heisenberga ujawnia się dopiero w skali atomowej, a nie zauważamy jej dla piłki tenisowej na korcie?",
      "Ponieważ zredukowana stała Plancka ℏ ≈ 1,05 · 10⁻³⁴ J·s jest mikroskopijnie mała, więc dla obiektów makroskopowych iloczyn [[ℏ|2]] jest niemierzalnie mały",
      "Ponieważ piłka tenisowa nie posiada pędu ani energii kinetycznej",
      "Ponieważ zasada nieoznaczoności obowiązuje wyłącznie dla cząstek obdarzonych ładunkiem ujemnym",
      "Ponieważ w skali makroskopowej stała Plancka h przyjmuje wartość równą 1",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Ponieważ piłka tenisowa nie posiada pędu ani energii kinetycznej": "posiada ogromny pęd w skali atomowej",
        "Ponieważ zasada nieoznaczoności obowiązuje wyłącznie dla cząstek obdarzonych ładunkiem ujemnym": "obowiązuje dla całej materii",
        "Ponieważ w skali makroskopowej stała Plancka h przyjmuje wartość równą 1": "h jest stałą uniwersalną"
      }
    ],
    [
      "8] [Obliczeniowe] Jeżeli niepewność położenia cząstki Δx zmniejszymy 4-krotnie, to jak zmieni się minimalna możliwa niepewność jej pędu Δp_x?",
      "Wzrośnie 4-krotnie",
      "Zmniejszy się 4-krotnie",
      "Wzrośnie 16-krotnie",
      "Pozostanie bez zmian",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Wzrośnie 4-krotnie": "ponieważ Δp_x(min) = [[ℏ|2Δx]], więc jest odwrotnie proporcjonalna do Δx",
        "Zmniejszy się 4-krotnie": "błędne założenie proporcjonalności prostej",
        "Wzrośnie 16-krotnie": "nie ma tu kwadratu przy Δx",
        "Pozostanie bez zmian": "Δx i Δp_x są ze sobą sprzężone nierównością Heisenberga"
      }
    ],
    [
      "9] [Obliczeniowe] Niepewność położenia elektronu wynosi Δx = 10⁻¹⁰ m. Ile wynosi minimalna niepewność jego pędu Δp_x (przyjmij ℏ ≈ 1,05 · 10⁻³⁴ J·s)?",
      "Δp_x(min) = [[ℏ|2Δx]] ≈ [[1,05 · 10⁻³⁴|2 · 10⁻¹⁰]] = 5,25 · 10⁻²⁵ kg·m/s",
      "Δp_x(min) = ℏ · Δx ≈ 1,05 · 10⁻⁴⁴ kg·m/s",
      "Δp_x(min) = [[ℏ|Δx]] ≈ 1,05 · 10⁻²⁴ kg·m/s",
      "Δp_x(min) = [[2Δx|ℏ]] ≈ 1,9 · 10²⁴ kg·m/s",
      "II.3 Zasada nieoznaczoności Heisenberga",
      {
        "Δp_x(min) = ℏ · Δx ≈ 1,05 · 10⁻⁴⁴ kg·m/s": "pomnożono zamiast podzielić przez 2Δx",
        "Δp_x(min) = [[ℏ|Δx]] ≈ 1,05 · 10⁻²⁴ kg·m/s": "zapomniano o czynniku 2 w mianowniku",
        "Δp_x(min) = [[2Δx|ℏ]] ≈ 1,9 · 10²⁴ kg·m/s": "odwrócono ułamek"
      }
    ],
    [
      "1] Na jakich 3 głównych filarach opiera się interpretacja kopenhaska mechaniki kwantowej? (zaznacz wszystkie poprawne)",
      [
        "Zasadzie nieoznaczoności Heisenberga",
        "Zasadzie komplementarności Bohra",
        "Statystycznej interpretacji Maxa Borna"
      ],
      "Deterministycznych równaniach ruchu Newtona pozwalających przewidzieć dokładny tor każdego elektronu",
      "",
      "",
      "II.4 Interpretacja kopenhaska mechaniki kwantowej",
      {
        "Statystycznej interpretacji Maxa Borna": "prawdopodobieństwach wynikających z funkcji falowej",
        "Deterministycznych równaniach ruchu Newtona pozwalających przewidzieć dokładny tor każdego elektronu": "to fizyka klasyczna"
      }
    ],
    [
      "2] Na czym polega statystyczna interpretacja Maxa Borna?",
      "Na powiązaniu funkcji falowej z prawdopodobieństwem: kwadrat modułu funkcji falowej |Ψ(x,t)|² określa gęstość prawdopodobieństwa znalezienia cząstki w danym miejscu i czasie",
      "Na twierdzeniu, że elektron jest fizycznie rozsmarowanym ładunkiem, którego gęstość wynosi e·Ψ",
      "Na założeniu, że każdy elektron porusza się po ściśle określonej orbicie kołowej jak planeta wokół Słońca",
      "Na obliczaniu średniej temperatury gazu elektronowego ze stałej Boltzmana",
      "II.4 Interpretacja kopenhaska mechaniki kwantowej",
      {
        "Na twierdzeniu, że elektron jest fizycznie rozsmarowanym ładunkiem, którego gęstość wynosi e·Ψ": "tak pierwotnie sądził Schrödinger, ale to nie przeszło",
        "Na założeniu, że każdy elektron porusza się po ściśle określonej orbicie kołowej jak planeta wokół Słońca": "to uproszczony model Bohra",
        "Na obliczaniu średniej temperatury gazu elektronowego ze stałej Boltzmana": "to fizyka statystyczna klasyczna"
      }
    ],
    [
      "3] Na czym polega zasada komplementarności Nielsa Bohra?",
      "Aspekt falowy i cząsteczkowy są komplementarne (uzupełniają się) – nie można opisywać ani obserwować zjawiska równocześnie jako fali i jako cząstki",
      "Cząstka kwantowa przed pomiarem jest zawsze falą, a po pierwszym zderzeniu z fotonem staje się już na zawsze zwykłą kulką",
      "Fala materii i fala elektromagnetyczna to dokładnie ten sam rodzaj fali",
      "Każde równanie w mechanice kwantowej musi zawierać jednocześnie prędkość v i przyspieszenie a",
      "II.4 Interpretacja kopenhaska mechaniki kwantowej",
      {
        "Cząstka kwantowa przed pomiarem jest zawsze falą, a po pierwszym zderzeniu z fotonem staje się już na zawsze zwykłą kulką": "obiekt pozostaje bytem kwantowym",
        "Fala materii i fala elektromagnetyczna to dokładnie ten sam rodzaj fali": "fala materii opisuje cząstki obdarzone masą, a nie światło",
        "Każde równanie w mechanice kwantowej musi zawierać jednocześnie prędkość v i przyspieszenie a": "w QM operujemy pędem i energią"
      }
    ],
    [
      "4] Co według interpretacji kopenhaskiej dzieje się w eksperymencie z dyfrakcją elektronów na podwójnej szczelinie?",
      "Nie ma sensu pytać, przez którą szczelinę przeszedł elektron między emisją a detekcją – układ opisuje fala prawdopodobieństwa, a dopiero sam pomiar wybiera konkretny ślad na ekranie",
      "Każdy pojedynczy elektron rozpada się na dwie połówki masy m/2, które przelatują osobno przez obie szczeliny",
      "Elektron zygzakiem przelatuje najpierw przez jedną szczelinę, wraca i przelatuje przez drugą",
      "Wzór interferencyjny powstaje wyłącznie wtedy, gdy jednocześnie wystrzelimy miliony elektronów zderzających się ze sobą",
      "II.4 Interpretacja kopenhaska mechaniki kwantowej",
      {
        "Każdy pojedynczy elektron rozpada się na dwie połówki masy m/2, które przelatują osobno przez obie szczeliny": "elektron jest niepodzielny i przy detekcji zawsze daje cały ładunek e",
        "Elektron zygzakiem przelatuje najpierw przez jedną szczelinę, wraca i przelatuje przez drugą": "to klasyczne wyobrażenie toru, które tu nie działa",
        "Wzór interferencyjny powstaje wyłącznie wtedy, gdy jednocześnie wystrzelimy miliony elektronów zderzających się ze sobą": "wzór powstaje nawet przy wysyłaniu elektronów pojedynczo"
      }
    ],
    [
      "1] Czym jest cząstka swobodna w mechanice kwantowej?",
      "Cząstką, na którą nie działają żadne siły zewnętrzne, czyli jej energia potencjalna jest stała i przyjmujemy V = 0",
      "Cząstką zamkniętą w pudełku o nieskończenie wysokich ścianach V = ∞",
      "Cząstką bezmasową poruszającą się zawsze z prędkością światła c",
      "Cząstką, której energia całkowita wynosi zawsze dokładnie E = 0",
      "II.5 Cząstka swobodna",
      {
        "Cząstką zamkniętą w pudełku o nieskończenie wysokich ścianach V = ∞": "to nieskończona studnia potencjału",
        "Cząstką bezmasową poruszającą się zawsze z prędkością światła c": "to foton, a równanie Schrödingera dotyczy cząstek o m > 0",
        "Cząstką, której energia całkowita wynosi zawsze dokładnie E = 0": "cząstka swobodna ma dowolną energię kinetyczną E > 0"
      }
    ],
    [
      "2] Jak wygląda niezależne od czasu równanie Schrödingera dla cząstki swobodnej (V = 0) po podstawieniu k² = [[2mE|ℏ²]]?",
      "[[d²ψ(x)|dx²]] + k²ψ(x) = 0",
      "[[d²ψ(x)|dx²]] − k²ψ(x) = 0",
      "iℏ [[dψ(x)|dx]] + kψ(x) = 0",
      "[[d²ψ(x)|dx²]] + V₀ψ(x) = 0",
      "II.5 Cząstka swobodna",
      {
        "[[d²ψ(x)|dx²]] + k²ψ(x) = 0": "ma identyczną postać matematyczną jak równanie oscylatora harmonicznego",
        "[[d²ψ(x)|dx²]] − k²ψ(x) = 0": "minus występuje wewnątrz bariery potencjału dla E < V₀, a nie dla cząstki swobodnej",
        "iℏ [[dψ(x)|dx]] + kψ(x) = 0": "pochodna po x musi być drugiego rzędu",
        "[[d²ψ(x)|dx²]] + V₀ψ(x) = 0": "dla cząstki swobodnej potencjał V = 0"
      }
    ],
    [
      "3] Jak wygląda rozwiązanie części przestrzennej ψ(x) dla cząstki swobodnej?",
      "ψ(x) = Ae^(ikx) + Be^(−ikx)",
      "ψ(x) = Ce^(κx) + De^(−κx)",
      "ψ_n(x) = √([[2|L]]) sin([[nπ|L]] x)",
      "ψ(x) = Ae^(−x²)",
      "II.5 Cząstka swobodna",
      {
        "ψ(x) = Ae^(ikx) + Be^(−ikx)": "lub równoważnie kombinacja liniowa sin(kx) i cos(kx)",
        "ψ(x) = Ce^(κx) + De^(−κx)": "to rozwiązanie zanikające wewnątrz bariery potencjału, gdzie E < V₀",
        "ψ_n(x) = √([[2|L]]) sin([[nπ|L]] x)": "to fala stojąca w nieskończonej studni potencjału",
        "ψ(x) = Ae^(−x²)": "to pakiet Gaussa, a nie pojedyncza fala płaska o określonym k"
      }
    ],
    [
      "4] Jak wygląda pełna funkcja falowa zależna od czasu Ψ(x,t) dla cząstki swobodnej i co oznaczają jej dwa składniki?",
      "Ψ(x,t) = Ae^(i(kx − ωt)) + Be^(−i(kx + ωt)), gdzie wyraz z A to fala płaska biegnąca w prawo, a wyraz z B to fala biegnąca w lewo",
      "Ψ(x,t) = Ae^(i(kx + ωt)) + Be^(−i(kx − ωt))",
      "Ψ(x,t) = (A + B)e^(−iωt)",
      "Ψ(x,t) = Ae^(−kt) + Be^(−ωx)",
      "II.5 Cząstka swobodna",
      {
        "Ψ(x,t) = Ae^(i(kx + ωt)) + Be^(−i(kx − ωt))": "odwrotne znaki: (kx − ωt) biegnie w prawo, a (kx + ωt) w lewo",
        "Ψ(x,t) = (A + B)e^(−iωt)": "brakuje zależności od położenia x",
        "Ψ(x,t) = Ae^(−kt) + Be^(−ωx)": "pomieszane zmienne i brak jednostki urojonej i"
      }
    ],
    [
      "5] Jakie wartości może przyjmować energia E cząstki swobodnej?",
      "Dowolne nieujemne wartości ciągłe",
      "Wyłącznie dyskretne wartości E_n = [[n²h²|8mL²]]",
      "Wyłącznie ujemne wartości E < 0",
      "Tylko jedną ustaloną wartość E = [[ℏ|2]]",
      "II.5 Cząstka swobodna",
      {
        "Dowolne nieujemne wartości ciągłe": "energia cząstki swobodnej NIE jest skwantowana, ponieważ brak warunków brzegowych",
        "Wyłącznie dyskretne wartości E_n = [[n²h²|8mL²]]": "kwantowanie energii pojawia się dopiero po zamknięciu cząstki w studni potencjału",
        "Wyłącznie ujemne wartości E < 0": "ujemną energię mają stany związane, np. elektron w atomie wodoru",
        "Tylko jedną ustaloną wartość E = [[ℏ|2]]": "[[ℏ|2]] to minimalny iloczyn nieoznaczoności, a nie energia cząstki"
      }
    ],
    [
      "6] [Obliczeniowe] Cząstka swobodna o masie m porusza się z określoną liczbą falową k = 3 · 10⁹ m⁻¹. Ile razy wzrośnie jej energia E = [[ℏ²k²|2m]], jeżeli liczba falowa k wzrośnie 2-krotnie?",
      "Wzrośnie 4-krotnie",
      "Wzrośnie 2-krotnie",
      "Zmniejszy się 4-krotnie",
      "Wzrośnie 8-krotnie",
      "II.5 Cząstka swobodna",
      {
        "Wzrośnie 4-krotnie": "ponieważ energia E zależy od kwadratu liczby falowej: E ∝ k², więc 2² = 4",
        "Wzrośnie 2-krotnie": "błędne założenie zależności liniowej E ∝ k zamiast E ∝ k²",
        "Zmniejszy się 4-krotnie": "k stoi w liczniku wzoru E = [[ℏ²k²|2m]], więc energia rośnie, a nie maleje",
        "Wzrośnie 8-krotnie": "podniesiono k do trzeciej potęgi zamiast do drugiej"
      }
    ],
    [
      "7] [Obliczeniowe] Ile wynosi energia kinetyczna E cząstki swobodnej o masie m, której stan opisuje fala biegnąca w prawo Ψ(x,t) = Ae^(i(kx − ωt)) o pędzie p = 4ℏ?",
      "E = [[8ℏ²|m]]",
      "E = [[16ℏ²|m]]",
      "E = [[2ℏ²|m]]",
      "E = [[4ℏ|2m]]",
      "II.5 Cząstka swobodna",
      {
        "E = [[8ℏ²|m]]": "ze wzoru E = [[p²|2m]] = [[(4ℏ)²|2m]] = [[16ℏ²|2m]] = [[8ℏ²|m]]",
        "E = [[16ℏ²|m]]": "zapomniano podzielić przez 2 w mianowniku [[p²|2m]]",
        "E = [[2ℏ²|m]]": "nie podniesiono czwórki do kwadratu: policzono [[4ℏ²|2m]]",
        "E = [[4ℏ|2m]]": "w ogóle nie podniesiono pędu p do kwadratu"
      }
    ],
    [
      "1] Co to jest nieskończona studnia potencjału? (zaznacz wszystkie poprawne)",
      [
        "Najprostszy model kwantowy „uwięzionej” cząstki",
        "Układ, w którym wewnątrz pudełka (0 < x < L) potencjał wynosi V = 0, a na ściankach i poza nim (x ≤ 0 oraz x ≥ L) wynosi V = ∞, więc ψ(x) = 0"
      ],
      "Układ, w którym potencjał wewnątrz pudełka wynosi V = ∞, a na zewnątrz V = 0",
      "Model swobodnego elektronu poruszającego się w próżni bez żadnych barier",
      "",
      "II.6 Nieskończona studnia potencjału",
      {
        "Najprostszy model kwantowy „uwięzionej” cząstki": "np. elektronu zamkniętego w obszarze o szerokości L",
        "Układ, w którym potencjał wewnątrz pudełka wynosi V = ∞, a na zewnątrz V = 0": "odwrotnie: dno studni ma V = 0, a ściany V = ∞",
        "Model swobodnego elektronu poruszającego się w próżni bez żadnych barier": "wtedy V = 0 wszędzie, a nie tylko na odcinku L"
      }
    ],
    [
      "2] Ile wynosi amplituda (stała normalizacyjna) A unormowanej funkcji falowej ψ_n(x) w nieskończonej studni potencjału o szerokości L?",
      "A = √([[2|L]])",
      "A = [[2|L]]",
      "A = √([[L|2]])",
      "A = [[1|L]]",
      "II.6 Nieskończona studnia potencjału",
      {
        "A = √([[2|L]])": "wynika z warunku normalizacji ∫₀ᴸ A² sin²([[nπ|L]] x) dx = A² · [[L|2]] = 1",
        "A = [[2|L]]": "brakuje pierwiastka: z całki dostajemy A² = [[2|L]], więc samo A = √([[2|L]])",
        "A = √([[L|2]])": "odwrócony ułamek pod pierwiastkiem",
        "A = [[1|L]]": "błędna wartość całki z sin²"
      }
    ],
    [
      "3] Jak wyrażają się skwantowane poziomy energetyczne E_n cząstki w nieskończonej studni potencjału o szerokości L (dla n = 1, 2, 3, …)?",
      "E_n = [[n²π²ℏ²|2mL²]] = [[n²h²|8mL²]]",
      "E_n = [[nh²|8mL²]]",
      "E_n = [[n²h²|8mL]]",
      "E_n = −[[E₀|n²]]",
      "II.6 Nieskończona studnia potencjału",
      {
        "E_n = [[nh²|8mL²]]": "brakuje kwadratu przy liczbie kwantowej n: energia rośnie jak n², a nie liniowo",
        "E_n = [[n²h²|8mL]]": "brakuje kwadratu przy szerokości studni L w mianowniku: E_n ∝ [[1|L²]]",
        "E_n = −[[E₀|n²]]": "to wzór na energię elektronu w atomie wodoru Bohra, a nie w studni potencjału"
      }
    ],
    [
      "4] Jak wygląda wzór na unormowaną przestrzenną funkcję falową ψ_n(x) w nieskończonej studni potencjału (0 < x < L)?",
      "ψ_n(x) = √([[2|L]]) sin([[nπ|L]] x)",
      "ψ_n(x) = √([[2|L]]) cos([[nπ|L]] x)",
      "ψ_n(x) = [[2|L]] sin([[nπ|L]] x)",
      "ψ_n(x) = √([[2|L]]) sin([[2π|L]] x)",
      "II.6 Nieskończona studnia potencjału",
      {
        "ψ_n(x) = √([[2|L]]) sin([[nπ|L]] x)": "w studni powstaje fala stojąca",
        "ψ_n(x) = √([[2|L]]) cos([[nπ|L]] x)": "cosinus nie zeruje się na lewej ściance x = 0, więc odpada z warunku brzegowego ψ(0) = 0",
        "ψ_n(x) = [[2|L]] sin([[nπ|L]] x)": "brakuje pierwiastka przy [[2|L]]",
        "ψ_n(x) = √([[2|L]]) sin([[2π|L]] x)": "brakuje liczby kwantowej n decydującej o liczbie półfal"
      }
    ],
    [
      "5] Jaki jest najważniejszy wniosek fizyczny z zamknięcia cząstki w nieskończonej studni potencjału?",
      "Energia cząstki (oraz jej wektor falowy k_n = [[nπ|L]]) ulega skwantowaniu – cząstka może przyjmować tylko dyskretne wartości energii E_n, a jej energia podstawowa E₁ > 0",
      "Cząstka całkowicie zatrzymuje się na dnie studni i ma energię E = 0",
      "Cząstka może przyjmować dowolne ciągłe wartości energii od 0 do ∞",
      "Prawdopodobieństwo znalezienia cząstki jest identyczne w każdym punkcie studni",
      "II.6 Nieskończona studnia potencjału",
      {
        "Cząstka całkowicie zatrzymuje się na dnie studni i ma energię E = 0": "dla n = 1 mamy E₁ > 0, tzw. energia punktu zerowego",
        "Cząstka może przyjmować dowolne ciągłe wartości energii od 0 do ∞": "to prawda tylko dla cząstki swobodnej",
        "Prawdopodobieństwo znalezienia cząstki jest identyczne w każdym punkcie studni": "gęstość |ψ_n(x)|² ma maksima i węzły"
      }
    ],
    [
      "6] Co się dzieje w kropce kwantowej (trójwymiarowej studni potencjału), gdy zmniejszamy jej rozmiar L (mniejsza liczba centrów aktywnych)? (zaznacz wszystkie poprawne)",
      [
        "Rosną odstępy między poziomami energetycznymi ΔE",
        "Emitowany przy przeskoku elektronu foton ma większą energię, a więc krótszą falę"
      ],
      "Maleją odstępy między poziomami energetycznymi, więc emitowane światło przesuwa się w stronę czerwieni",
      "Kolor emitowanego światła w ogóle nie zależy od rozmiaru kropki L",
      "",
      "II.6 Nieskończona studnia potencjału",
      {
        "Rosną odstępy między poziomami energetycznymi ΔE": "ponieważ E_n ∝ [[1|L²]]",
        "Emitowany przy przeskoku elektronu foton ma większą energię, a więc krótszą falę": "barwa przesuwa się w stronę koloru niebieskiego",
        "Maleją odstępy między poziomami energetycznymi, więc emitowane światło przesuwa się w stronę czerwieni": "to dzieje się przy ZWIĘKSZANIU rozmiaru kropki L",
        "Kolor emitowanego światła w ogóle nie zależy od rozmiaru kropki L": "właśnie rozmiar L pozwala stroić kolor w ekranach QLED"
      }
    ],
    [
      "7] Jeżeli w wyniku przejścia między poziomami w kropce kwantowej emitowany jest foton o większej energii E, to: (zaznacz wszystkie poprawne)",
      [
        "emitowana fala elektromagnetyczna ma krótszą długość λ",
        "barwa emitowanego światła przesuwa się w stronę koloru niebieskiego / fioletowego"
      ],
      "emitowana fala ma większą długość λ i przesuwa się w stronę koloru czerwonego",
      "foton porusza się z większą prędkością niż c",
      "",
      "II.6 Nieskończona studnia potencjału",
      {
        "emitowana fala elektromagnetyczna ma krótszą długość λ": "ponieważ E = [[hc|λ]]",
        "emitowana fala ma większą długość λ i przesuwa się w stronę koloru czerwonego": "większa energia to krótsza fala, a nie dłuższa",
        "foton porusza się z większą prędkością niż c": "każdy foton w próżni porusza się z tą samą prędkością c"
      }
    ],
    [
      "8] Jakiego rodzaju widmo emisyjne generują kropki kwantowe (np. w telewizorach QLED)?",
      "Widmo dyskretne",
      "Widmo ciągłe ciała doskonale czarnego opisane prawem Rayleigha-Jeansa",
      "Wyłącznie promieniowanie rentgenowskie hamowania (Bremsstrahlung)",
      "Widmo bez żadnych linii ani pików o stałym natężeniu dla wszystkich długości fal",
      "II.6 Nieskończona studnia potencjału",
      {
        "Widmo dyskretne": "o bardzo wąskich pasmach/pikach wynikających ze skwantowanych poziomów energetycznych w studni potencjału",
        "Widmo ciągłe ciała doskonale czarnego opisane prawem Rayleigha-Jeansa": "kropki kwantowe mają dyskretne poziomy energii",
        "Wyłącznie promieniowanie rentgenowskie hamowania (Bremsstrahlung)": "QLED świeci w zakresie światła widzialnego"
      }
    ],
    [
      "9] [Obliczeniowe] Energia stanu podstawowego (n = 1) elektronu w nieskończonej studni potencjału wynosi E₁ = 2 eV. Ile wynosi energia trzeciego poziomu (n = 3) w tej samej studni?",
      "E₃ = 18 eV",
      "E₃ = 6 eV",
      "E₃ = 8 eV",
      "E₃ = [[2|9]] eV",
      "II.6 Nieskończona studnia potencjału",
      {
        "E₃ = 18 eV": "ze wzoru E_n = n² · E₁ ⇒ E₃ = 3² · 2 eV = 9 · 2 eV = 18 eV",
        "E₃ = 6 eV": "błędne założenie E_n = n · E₁ zamiast kwadratu n²",
        "E₃ = 8 eV": "obliczono 2³ zamiast 3²",
        "E₃ = [[2|9]] eV": "podzielono przez n² zamiast pomnożyć"
      }
    ],
    [
      "10] [Obliczeniowe] Jeżeli szerokość nieskończonej studni potencjału L zmniejszymy 3-krotnie, to jak zmieni się energia stanu podstawowego E₁?",
      "Wzrośnie 9-krotnie",
      "Wzrośnie 3-krotnie",
      "Zmniejszy się 9-krotnie",
      "Zmniejszy się 3-krotnie",
      "II.6 Nieskończona studnia potencjału",
      {
        "Wzrośnie 9-krotnie": "ze wzoru E₁ = [[h²|8mL²]] widać, że E₁ ∝ [[1|L²]], więc zmiana o [[1|3]] daje [[1|(1/3)²]] = 9",
        "Wzrośnie 3-krotnie": "zapomniano o kwadracie przy L w mianowniku",
        "Zmniejszy się 9-krotnie": "węższa studnia bardziej ściska falę, więc energia rośnie, a nie maleje",
        "Zmniejszy się 3-krotnie": "błędny kierunek zmiany oraz brak kwadratu"
      }
    ],
    [
      "1] Na czym polega kwantowe zjawisko tunelowania?",
      "Na niezerowym prawdopodobieństwie przejścia cząstki przez barierę potencjału o wysokości V₀ nawet wtedy, gdy energia cząstki jest MNIEJSZA od wysokości bariery (E < V₀)",
      "Na przejściu cząstki nad barierą potencjału, gdy jej energia jest WIĘKSZA od wysokości bariery (E > V₀)",
      "Na całkowitym odbiciu każdej cząstki od bariery o skończonej szerokości L",
      "Na zmianie masy spoczynkowej cząstki wewnątrz bariery potencjału",
      "II.7 Bariera potencjału",
      {
        "Na przejściu cząstki nad barierą potencjału, gdy jej energia jest WIĘKSZA od wysokości bariery (E > V₀)": "to zachowanie klasyczne, a nie tunelowanie",
        "Na całkowitym odbiciu każdej cząstki od bariery o skończonej szerokości L": "tak dzieje się tylko w fizyce klasycznej",
        "Na zmianie masy spoczynkowej cząstki wewnątrz bariery potencjału": "masa cząstki nie ulega zmianie"
      }
    ],
    [
      "2] Jak wyraża się współczynnik transmisji (prawdopodobieństwo przejścia) T cząstki przez barierę potencjału o wysokości V₀ i szerokości L (dla κL ≫ 1)? (zaznacz wszystkie poprawne)",
      [
        "T = [[|ψ_III|²| |ψ_I(pad)|²]] = [[F*F|A*A]]",
        "T ≈ 16 [[E|V₀]] (1 − [[E|V₀]]) e^(−2κL), gdzie κ = √([[2m(V₀ − E)|ℏ²]])"
      ],
      "T = [[A*A|F*F]]",
      "T ≈ e^(+2κL)",
      "",
      "II.7 Bariera potencjału",
      {
        "T = [[|ψ_III|²| |ψ_I(pad)|²]] = [[F*F|A*A]]": "stosunek gęstości prawdopodobieństwa fali przechodzącej do padającej",
        "T = [[A*A|F*F]]": "odwrócony stosunek: fala padająca w liczniku dałaby T > 1",
        "T ≈ e^(+2κL)": "brakuje minusa w wykładniku – prawdopodobieństwo malałoby zamiast rosnąć przy zwężaniu bariery"
      }
    ],
    [
      "3] Jak zmienia się prawdopodobieństwo przejścia (tunelowania) T cząstki przez barierę potencjału, gdy szerokość bariery L MALEJE?",
      "Prawdopodobieństwo przejścia T eksponencjalnie ROŚNIE",
      "Prawdopodobieństwo przejścia T eksponencjalnie MALEJE",
      "Prawdopodobieństwo przejścia T maleje liniowo jako [[1|L]]",
      "Prawdopodobieństwo przejścia T wynosi zawsze 0 dla każdego E < V₀",
      "II.7 Bariera potencjału",
      {
        "Prawdopodobieństwo przejścia T eksponencjalnie ROŚNIE": "ponieważ T ∝ e^(−2κL), więc mniejsze L daje mniejszy ujemny wykładnik i większe T",
        "Prawdopodobieństwo przejścia T eksponencjalnie MALEJE": "eksponencjalnie maleje, gdy szerokość bariery L ROŚNIE",
        "Prawdopodobieństwo przejścia T maleje liniowo jako [[1|L]]": "zależność jest wykładnicza, a nie liniowa",
        "Prawdopodobieństwo przejścia T wynosi zawsze 0 dla każdego E < V₀": "to przewidywanie fizyki klasycznej"
      }
    ],
    [
      "4] Jaką postać ma przestrzenna funkcja falowa ψ_II(x) wewnątrz bariery potencjału (obszar II: 0 < x < L, gdzie E < V₀)?",
      "ψ_II(x) = Ce^(κx) + De^(−κx), gdzie κ = √([[2m(V₀ − E)|ℏ²]])",
      "ψ_II(x) = Ce^(ikx) + De^(−ikx)",
      "ψ_II(x) = 0 w całym obszarze II",
      "ψ_II(x) = Ax + B",
      "II.7 Bariera potencjału",
      {
        "ψ_II(x) = Ce^(κx) + De^(−κx), gdzie κ = √([[2m(V₀ − E)|ℏ²]])": "wykładniczy zanik zamiast oscylacji",
        "ψ_II(x) = Ce^(ikx) + De^(−ikx)": "w obszarze II mamy E < V₀, więc pod pierwiastkiem pojawia się (V₀ − E) > 0 i znika jednostka urojona i",
        "ψ_II(x) = 0 w całym obszarze II": "funkcja zeruje się tylko wewnątrz NIESKOŃCZONEJ studni/bariery V = ∞",
        "ψ_II(x) = Ax + B": "rozwiązanie wewnątrz bariery jest wykładnicze, a nie liniowe"
      }
    ],
    [
      "5] Jakie warunki brzegowe należy nałożyć, aby „zszyć” rozwiązania równania Schrödingera na granicach bariery potencjału (x = 0 oraz x = L)?",
      "Ciągłość samej funkcji falowej oraz jej pierwszej pochodnej: ψ_I(0) = ψ_II(0), ψ_II(L) = ψ_III(L) oraz [[dψ_I(0)|dx]] = [[dψ_II(0)|dx]], [[dψ_II(L)|dx]] = [[dψ_III(L)|dx]]",
      "Zerowanie się funkcji falowej na obu granicach: ψ_I(0) = 0 i ψ_III(L) = 0",
      "Wyłącznie równość drugich pochodnych: [[d²ψ_I(0)|dx²]] = [[d²ψ_II(0)|dx²]]",
      "Równość współczynników: A = C = F oraz B = D = G",
      "II.7 Bariera potencjału",
      {
        "Zerowanie się funkcji falowej na obu granicach: ψ_I(0) = 0 i ψ_III(L) = 0": "to warunek dla nieskończonej studni V = ∞, a nie skończonej bariery",
        "Wyłącznie równość drugich pochodnych: [[d²ψ_I(0)|dx²]] = [[d²ψ_II(0)|dx²]]": "druga pochodna ma skok na granicy potencjału",
        "Równość współczynników: A = C = F oraz B = D = G": "współczynniki wyznaczamy dopiero z układu równań ciągłości"
      }
    ],
    [
      "6] W jakich zjawiskach i urządzeniach obserwujemy kwantowe tunelowanie? (zaznacz wszystkie poprawne)",
      [
        "Rozpad promieniotwórczy alfa (cząstki α tunelują z jądra atomowego) oraz fuzja termojądrowa",
        "Upływ prądu przez cienkie warstwy izolatora w układach VLSI, tunelowanie Josephsona w nadprzewodnikach oraz działanie skaningowego mikroskopu tunelowego (STM)"
      ],
      "Odbicie światła białego od zwykłego lustra srebrnego",
      "Spadek swobodny piłki tenisowej w polu grawitacyjnym Ziemi",
      "",
      "II.7 Bariera potencjału",
      {
        "Rozpad promieniotwórczy alfa (cząstki α tunelują z jądra atomowego) oraz fuzja termojądrowa": "jądra tunelują przez barierę kulombowską",
        "Odbicie światła białego od zwykłego lustra srebrnego": "to klasyczne odbicie fal elektromagnetycznych",
        "Spadek swobodny piłki tenisowej w polu grawitacyjnym Ziemi": "to czysta mechanika klasyczna"
      }
    ],
    [
      "7] [Obliczeniowe] Amplituda fali padającej na barierę potencjału wynosi A = 5, a amplituda fali przechodzącej za barierą wynosi F = 0,5 (obie liczby rzeczywiste). Ile wynosi współczynnik transmisji (prawdopodobieństwo przejścia) T = [[|F|²| |A|²]]?",
      "T = 0,01",
      "T = 0,1",
      "T = 100",
      "T = 0,25",
      "II.7 Bariera potencjału",
      {
        "T = 0,01": "czyli 1%, ponieważ T = [[0,5²|5²]] = [[0,25|25]] = 0,01",
        "T = 0,1": "zapomniano podnieść amplitudy do kwadratu: policzono [[0,5|5]]",
        "T = 100": "odwrócono ułamek [[|A|²| |F|²]] – prawdopodobieństwo nie może przekraczać 1",
        "T = 0,25": "podniesiono do kwadratu tylko licznik, zapominając o mianowniku 5²"
      }
    ],
    [
      "8] [Obliczeniowe] W przybliżonym wzorze na tunelowanie T ≈ T₀ · e^(−2κL) iloczyn κL początkowo wynosił 1. O ile zmieni się wykładnik i jak zmieni się prawdopodobieństwo przejścia T, gdy szerokość bariery L wzrośnie 2-krotnie?",
      "Wykładnik zmieni się z −2 na −4, więc prawdopodobieństwo T zmaleje e² razy",
      "Prawdopodobieństwo T zmaleje dokładnie 2-krotnie",
      "Prawdopodobieństwo T wzrośnie e² razy",
      "Prawdopodobieństwo T zmaleje e⁴ razy",
      "II.7 Bariera potencjału",
      {
        "Wykładnik zmieni się z −2 na −4, więc prawdopodobieństwo T zmaleje e² razy": "około 7,4-krotnie, ponieważ [[e⁻⁴|e⁻²]] = e⁻²",
        "Prawdopodobieństwo T zmaleje dokładnie 2-krotnie": "zależność od L jest wykładnicza, a nie odwrotnie proporcjonalna",
        "Prawdopodobieństwo T wzrośnie e² razy": "szersza bariera utrudnia tunelowanie, więc T maleje",
        "Prawdopodobieństwo T zmaleje e⁴ razy": "różnica wykładników wynosi −4 − (−2) = −2, a nie −4"
      }
    ]
  ],
"Elementy fizyki atomowej": [
    [
      "1] Jak wygląda równanie radialne po separacji zmiennych równania Schrödingera dla atomu wodoru?",
      "[[1|r²]] [[∂|∂r]](r² [[∂R|∂r]]) + [[2μ|ℏ²]] [E − V − [[ℏ²|2μ]] [[l(l+1)|r²]]] R = 0",
      "[[1|sin θ]] [[d|dθ]](sin θ [[df|dθ]]) + [l(l+1) − [[m_l²|sin²θ]]] f = 0",
      "[[d²g|dφ²]] = −m_l² g",
      "−[[ℏ²|2μ]] [[d²R|dr²]] + V(r)R = 0",
      "III.1 Atom wodoru",
      {
        "[[1|r²]] [[∂|∂r]](r² [[∂R|∂r]]) + [[2μ|ℏ²]] [E − V − [[ℏ²|2μ]] [[l(l+1)|r²]]] R = 0": "stowarzyszone równanie Laguerre'a, którego rozwiązaniami są funkcje radialne R_nl(r)",
        "[[1|sin θ]] [[d|dθ]](sin θ [[df|dθ]]) + [l(l+1) − [[m_l²|sin²θ]]] f = 0": "to jest równanie kątowe (stowarzyszone równanie Legendre'a)",
        "[[d²g|dφ²]] = −m_l² g": "to jest równanie azymutalne"
      }
    ],
    [
      "2] Jak wygląda równanie kątowe po separacji zmiennych równania Schrödingera dla atomu wodoru?",
      "[[1|sin θ]] [[d|dθ]](sin θ [[df|dθ]]) + [l(l+1) − [[m_l²|sin²θ]]] f = 0",
      "[[1|r²]] [[∂|∂r]](r² [[∂R|∂r]]) + [[2μ|ℏ²]] [E − V − [[ℏ²|2μ]] [[l(l+1)|r²]]] R = 0",
      "[[d²g|dφ²]] = −m_l² g",
      "[[d²f|dθ²]] + l(l+1)f = 0",
      "III.1 Atom wodoru",
      {
        "[[1|sin θ]] [[d|dθ]](sin θ [[df|dθ]]) + [l(l+1) − [[m_l²|sin²θ]]] f = 0": "stowarzyszone równanie Legendre'a (rozwiązaniami są stowarzyszone funkcje Legendre'a)"
      }
    ],
    [
      "3] Jak wygląda równanie azymutalne po separacji zmiennych równania Schrödingera dla atomu wodoru?",
      "[[d²g|dφ²]] = −m_l² g",
      "[[1|sin θ]] [[d|dθ]](sin θ [[df|dθ]]) + [l(l+1) − [[m_l²|sin²θ]]] f = 0",
      "[[1|r²]] [[∂|∂r]](r² [[∂R|∂r]]) + [[2μ|ℏ²]] [E − V − [[ℏ²|2μ]] [[l(l+1)|r²]]] R = 0",
      "[[dg|dφ]] = −m_l g",
      "III.1 Atom wodoru",
      {
        "[[d²g|dφ²]] = −m_l² g": "równanie oscylatora harmonicznego o rozwiązaniu g(φ) = exp(±im_lφ)"
      }
    ],
    [
      "4] Co wynika bezpośrednio z rozwiązania równania radialnego dla atomu wodoru? (zaznacz wszystkie poprawne)",
      [
        "Skwantowane poziomy energetyczne E_n elektronu",
        "Główna liczba kwantowa n oraz radialna część funkcji falowej R_nl(r)"
      ],
      "Wyłącznie spinowa liczba kwantowa m_s = ±½",
      "Wyłącznie orientacja orbitalu w przestrzeni (liczba m_l)",
      "",
      "III.1 Atom wodoru"
    ],
    [
      "5] Skąd biorą się liczby kwantowe podczas rozwiązywania równania Schrödingera dla atomu wodoru?",
      "Podczas separacji zmiennych r, θ, φ pojawiają się stałe separacji, które przyjmują tylko dyskretne wartości i numerują dozwolone rozwiązania",
      "Są narzucane z zewnątrz przez przyłożenie silnego pola grawitacyjnego do jądra",
      "Wynikają z podziału masy spoczynkowej elektronu na mniejsze cząstki elementarne",
      "Biorą się wyłącznie z pomiaru temperatury gazu wodorowego",
      "III.1 Atom wodoru"
    ],
    [
      "6] Co wyznacza główna liczba kwantowa n? (zaznacz wszystkie poprawne)",
      [
        "Energię elektronu w atomie wodoru (gdy brak zewnętrznego pola magnetycznego): E_n = −[[E₀|n²]]",
        "Powłoki elektronowe K, L, M, N, … (dla n = 1, 2, 3, 4, …)"
      ],
      "Rzut spinu elektronu na oś z",
      "Wielkość orbitalnego momentu pędu L = √(l(l+1))ℏ",
      "",
      "III.1 Atom wodoru"
    ],
    [
      "7] Co definiuje orbitalna liczba kwantowa l? (zaznacz wszystkie poprawne)",
      [
        "Długość (wielkość) wektora orbitalnego momentu pędu elektronu: L = √(l(l+1))ℏ",
        "Podpowłoki elektronowe (s, p, d, f, …) w obrębie danej powłoki"
      ],
      "Rzut wektora momentu pędu na wyróżnioną oś z",
      "Całkowitą energię elektronu w atomie wodoru bez pola magnetycznego",
      "",
      "III.1 Atom wodoru"
    ],
    [
      "8] Co wyznacza magnetyczna liczba kwantowa m_l?",
      "Rzut wektora orbitalnego momentu pędu L na oś z (L_z = m_lℏ), czyli orientację wektora L względem osi z",
      "Długość wektora orbitalnego momentu pędu elektronu L",
      "Rzut spinu elektronu S na oś z",
      "Numer powłoki elektronowej K, L, M, …",
      "III.1 Atom wodoru"
    ],
    [
      "9] Co to jest kwantowanie przestrzenne i z czego wynika? (zaznacz wszystkie poprawne)",
      [
        "Wektor orbitalnego momentu pędu L może ustawiać się w przestrzeni tylko pod ściśle określonymi kątami względem osi z (tak aby L_z = m_lℏ)",
        "Jest konsekwencją kwantowej natury momentu pędu i zasady nieoznaczoności (L_z < L, więc wektor L nigdy nie pokrywa się idealnie z osią z)"
      ],
      "Elektron porusza się wyłącznie po płaskich okręgach leżących w płaszczyźnie xy",
      "Każdy atom w sieci krystalicznej może zajmować tylko jedno ściśle określone położenie x",
      "",
      "III.1 Atom wodoru"
    ],
    [
      "10] Co definiuje magnetyczna spinowa liczba kwantowa m_s?",
      "Rzut wektora spinu S (własnego momentu pędu elektronu) na oś z: S_z = m_sℏ",
      "Rzut wektora orbitalnego momentu pędu L na oś z",
      "Promień orbity Bohra w stanie podstawowym",
      "Liczbę węzłów radialnych funkcji falowej",
      "III.1 Atom wodoru"
    ],
    [
      "11] Jakie są dozwolone wartości głównej liczby kwantowej n?",
      "n = 1, 2, 3, … (liczby naturalne dodatnie)",
      "n = 0, 1, 2, 3, …",
      "n = −1, 0, +1",
      "n = ±½",
      "III.1 Atom wodoru"
    ],
    [
      "12] Jakie są dozwolone wartości orbitalnej liczby kwantowej l dla danego n?",
      "l = 0, 1, 2, …, n − 1",
      "l = 1, 2, …, n",
      "l = −n, …, 0, …, +n",
      "l = 0, 1, 2, …, n",
      "III.1 Atom wodoru"
    ],
    [
      "13] Jakie są dozwolone wartości magnetycznej liczby kwantowej m_l dla danego l?",
      "m_l = −l, −l + 1, …, 0, …, l − 1, l (łącznie 2l + 1 wartości)",
      "m_l = 0, 1, 2, …, l",
      "m_l = −n, …, 0, …, +n",
      "m_l = ±½",
      "III.1 Atom wodoru"
    ],
    [
      "14] Jakie są dozwolone wartości magnetycznej spinowej liczby kwantowej m_s dla elektronu?",
      "m_s = +½ oraz m_s = −½",
      "m_s = −1, 0, +1",
      "m_s = 0, 1, 2, …",
      "m_s = −l, …, +l",
      "III.1 Atom wodoru"
    ],
    [
      "15] Jaki wzór wiąże główną liczbę kwantową n z energią elektronu E_n w atomie wodoru (przy braku pola magnetycznego)?",
      "E_n = −[[μ|2]] ([[e²|4πε₀ℏ]])² [[1|n²]] = −[[E₀|n²]]",
      "E_n = −E₀ · n²",
      "E_n = √(n(n+1))ℏ",
      "E_n = n · ℏ",
      "III.1 Atom wodoru",
      {
        "E_n = −[[μ|2]] ([[e²|4πε₀ℏ]])² [[1|n²]] = −[[E₀|n²]]": "gdzie E₀ ≈ 13,6 eV"
      }
    ],
    [
      "16] Jaki wzór wiąże orbitalną liczbę kwantową l z wartością orbitalnego momentu pędu elektronu L?",
      "L = √(l(l+1)) ℏ",
      "L = l · ℏ",
      "L = √(l(l−1)) ℏ",
      "L = (2l + 1) ℏ",
      "III.1 Atom wodoru"
    ],
    [
      "17] Jaki wzór wiąże magnetyczną liczbę kwantową m_l ze składową z orbitalnego momentu pędu L_z?",
      "L_z = m_l · ℏ",
      "L_z = √(m_l(m_l+1)) ℏ",
      "L_z = (2m_l + 1) ℏ",
      "L_z = −[[E₀|m_l²]]",
      "III.1 Atom wodoru"
    ],
    [
      "18] Jakie wzory opisują długość wektora spinu S oraz jego rzut S_z na oś z (dla elektronu o s = ½ i m_s = ±½)? (zaznacz wszystkie poprawne)",
      [
        "S = √(s(s+1)) ℏ = √([[3|4]]) ℏ",
        "S_z = m_s · ℏ = ±[[1|2]] ℏ"
      ],
      "S = [[1|2]] ℏ",
      "S_z = √(m_s(m_s+1)) ℏ",
      "",
      "III.1 Atom wodoru"
    ],
    [
      "19] Co oznacza stopień degeneracji poziomu energetycznego?",
      "Liczbę różnych funkcji falowych (stanów kwantowych), które odpowiadają temu samemu poziomowi energii (gdy brak zewnętrznego pola magnetycznego)",
      "Liczbę elektronów wybitych z atomu podczas jonizacji",
      "Różnicę energii między stanem podstawowym n = 1 a stanem wzbudzonym n = 2",
      "Liczbę protonów i neutronów w jądrze atomowym",
      "III.1 Atom wodoru"
    ],
    [
      "20] Od jakich liczb kwantowych zależy część radialna R_nl(r) funkcji falowej atomu wodoru?",
      "Od n oraz l",
      "Od l oraz m_l",
      "Wyłącznie od m_s",
      "Od n, l, m_l oraz m_s jednocześnie",
      "III.1 Atom wodoru"
    ],
    [
      "21] Od jakich liczb kwantowych zależy część kątowa (harmoniki sferyczne Y_lm_l(θ, φ)) funkcji falowej atomu wodoru?",
      "Od l oraz m_l",
      "Od n oraz l",
      "Wyłącznie od n",
      "Od n oraz m_s",
      "III.1 Atom wodoru"
    ],
    [
      "22] Ile jest możliwych stanów kwantowych (z uwzględnieniem spinu elektronu) dla danej głównej liczby kwantowej n?",
      "2n²",
      "n²",
      "2l + 1",
      "2(2l + 1)",
      "III.1 Atom wodoru",
      {
        "2n²": "suma 2 · Σ(2l + 1) od l = 0 do n − 1 daje 2n²"
      }
    ],
    [
      "23] Jakie litery (nazwy podpowłok) odpowiadają kolejnym wartościom orbitalnej liczby kwantowej l = 0, 1, 2, 3?",
      "s, p, d, f",
      "K, L, M, N",
      "p, d, f, g",
      "α, β, γ, δ",
      "III.1 Atom wodoru"
    ],
    [
      "24] Jaka jest nazwa stanu elektronowego o liczbach kwantowych n = 2 oraz l = 0?",
      "2s",
      "2p",
      "0p",
      "2d",
      "III.1 Atom wodoru"
    ],
    [
      "25] Jaka jest nazwa stanu elektronowego o liczbach kwantowych n = 3 oraz l = 2?",
      "3d",
      "3p",
      "2f",
      "3s",
      "III.1 Atom wodoru"
    ],
    [
      "26] Czemu odpowiada radialna funkcja rozkładu r²|R_nl(r)|²?",
      "Gęstości prawdopodobieństwa znalezienia elektronu w odległości r od środka atomu (w cienkiej sferycznej warstwie o promieniu r i grubości dr)",
      "Energii potencjalnej przyciągania między protonem a elektronem",
      "Wartości orbitalnego momentu pędu w funkcji kąta θ",
      "Prędkości liniowej elektronu na orbicie kołowej o promieniu r",
      "III.1 Atom wodoru"
    ],
    [
      "27] Jak zachowuje się wektor orbitalnego momentu pędu L w przestrzeni w mechanice kwantowej?",
      "Nie może ustawić się w przestrzeni pod dowolnym kątem – przyjmuje tylko dyskretne orientacje względem osi z (takie, że L_z = m_lℏ) i nigdy nie jest idealnie równoległy do osi z",
      "Może ustawić się pod dowolnym kątem ciągłym od 0° do 180° względem osi z",
      "Zawsze ustawia się idealnie równolegle do osi z (L_z = L)",
      "Zawsze leży wyłącznie w płaszczyźnie xy (L_z = 0)",
      "III.1 Atom wodoru"
    ],
    [
      "28] O czym decyduje główna liczba kwantowa n w obrazie chmury elektronowej (gęstości prawdopodobieństwa |ψ|²)?",
      "O wielkości chmury elektronowej (średniej odległości od jądra) oraz liczbie „pierścieni” / węzłów radialnych (n − l − 1)",
      "O tym, czy chmura ma kształt kuli, hantli czy czterolistnej koniczyny",
      "O kierunku obrotu chmury wokół osi z w przestrzeni",
      "O znaku ładunku elektrycznego elektronu",
      "III.1 Atom wodoru"
    ],
    [
      "29] O czym decyduje orbitalna liczba kwantowa l w obrazie chmury elektronowej?",
      "O ogólnym kształcie chmury elektronowej (np. kula dla l = 0 [s], hantle dla l = 1 [p], czterolistna koniczyna dla l = 2 [d])",
      "Wyłącznie o promieniu zewnętrznym powłoki niezależnie od jej kształtu",
      "O kierunku zwrotu spinu elektronu (+½ lub −½)",
      "O energii wiązania elektronu w atomie wodoru (gdy brak pola magnetycznego)",
      "III.1 Atom wodoru"
    ],
    [
      "30] O czym decyduje magnetyczna liczba kwantowa m_l w obrazie chmury elektronowej?",
      "O orientacji przestrzennej orbitalu, czyli w którą stronę dany kształt chmury jest skierowany / obrócony w przestrzeni",
      "O liczbie węzłów radialnych (pierścieni) wokół jądra",
      "O tym, czy orbital jest typu s, p, d czy f",
      "O całkowitej pojemności powłoki równej 2n²",
      "III.1 Atom wodoru"
    ],
    [
      "31] Czym jest orbitalny moment magnetyczny elektronu μ_L i jaki ma zwrot względem orbitalnego momentu pędu L?",
      "Jest to moment magnetyczny wynikający z krążenia ujemnie naładowanego elektronu (jak pętli z prądem); wektor μ_L jest równoległy do L, ale ma przeciwny zwrot",
      "Jest to moment magnetyczny wynikający z masy jądra atomowego; wektor μ_L ma zawsze ten sam zwrot co L",
      "Jest to wielkość skalarna niezależna od ładunku elektronu, skierowana zawsze prostopadle do wektora L",
      "Jest to moment magnetyczny powstający wyłącznie po przyłożeniu zewnętrznego pola elektrycznego",
      "III.2 Efekt Zeemana"
    ],
    [
      "32] Jaki wzór wiąże orbitalny moment magnetyczny elektronu μ_L z jego orbitalnym momentem pędu L? (zaznacz wszystkie poprawne)",
      [
        "μ_L = −[[e|2m_e]] L",
        "μ_L = −[[μ_B|ℏ]] L"
      ],
      "μ_L = +[[e|2m_e]] L",
      "μ_L = −[[2m_e|e]] L",
      "",
      "III.2 Efekt Zeemana"
    ],
    [
      "33] Czym jest magneton Bohra μ_B i jakim wzorem się wyraża?",
      "Jest to podstawowa jednostka momentu magnetycznego w atomie: μ_B = [[eℏ|2m]]",
      "Jest to ładunek elementarny podzielony przez stałą Plancka: μ_B = [[e|2m]]",
      "Jest to energia jonizacji atomu wodoru w stanie podstawowym: μ_B = 13,6 eV",
      "Jest to promień pierwszej orbity Bohra: μ_B = [[4πε₀ℏ²|me²]]",
      "III.2 Efekt Zeemana"
    ],
    [
      "34] Dlaczego wektor orbitalnego momentu magnetycznego μ_L nie może ustawić się idealnie równolegle do zewnętrznego pola magnetycznego B?",
      "Ponieważ μ_L jest przeciwnie skierowany do L, a wielkość L = √(l(l+1))ℏ jest zawsze większa od maksymalnego rzutu L_z = m_lℏ (z zasady nieoznaczoności)",
      "Ponieważ elektron w zewnętrznym polu magnetycznym zatrzymuje się i jego moment pędu spada do zera",
      "Ponieważ magneton Bohra μ_B przyjmuje wartość ujemną",
      "Ponieważ zewnętrzne pole magnetyczne B działa wyłącznie na neutrony w jądrze",
      "III.2 Efekt Zeemana"
    ],
    [
      "35] Jak wyraża się dodatkowa energia potencjalna V_B momentu magnetycznego elektronu w zewnętrznym polu magnetycznym B (skierowanym wzdłuż osi z)?",
      "V_B = −μ · B = +μ_B m_l B",
      "V_B = −μ_B m_l B",
      "V_B = +μ_B l B",
      "V_B = +μ_B n B",
      "III.2 Efekt Zeemana",
      {
        "V_B = −μ · B = +μ_B m_l B": "plus bierze się z pomnożenia dwóch minusów (ze wzoru −μ·B oraz ujemnego ładunku elektronu)"
      }
    ],
    [
      "36] Na czym polega efekt Zeemana?",
      "Na rozszczepieniu poziomów energetycznych atomu (zniesieniu degeneracji względem m_l) oraz rozszczepieniu linii widmowych pod wpływem zewnętrznego pola magnetycznego B",
      "Na rozszczepieniu linii widmowych atomu pod wpływem silnego zewnętrznego pola elektrycznego",
      "Na emisji ciągłego promieniowania hamowania przy zderzeniu elektronów z anodą",
      "Na całkowitym zaniku wszystkich linii widmowych po umieszczeniu atomu w polu magnetycznym",
      "III.2 Efekt Zeemana"
    ],
    [
      "37] Co dokładnie dzieje się z poziomami energetycznymi i widmem atomu po włączeniu zewnętrznego pola magnetycznego B? (zaznacz wszystkie poprawne)",
      [
        "Zostaje zniesiona degeneracja ze względu na magnetyczną liczbę kwantową m_l (stany o różnych m_l zyskują różne energie V_B = +μ_B m_l B)",
        "Podpoziomy o l ≥ 1 ulegają rozszczepieniu (np. poziom p rozszczepia się na 3 podpoziomy oddalone o ΔE = μ_B B), a w normalnym efekcie Zeemana linia widmowa rozszczepia się na 3 linie"
      ],
      "Wszystkie powłoki elektronowe zlewają się w jeden wspólny poziom o zerowej energii",
      "Rozszczepieniu ulega wyłącznie poziom s (l = 0), natomiast poziomy p i d pozostają nierozszczepione",
      "",
      "III.2 Efekt Zeemana"
    ],
    [
      "38] Jakie są reguły wyboru dla dozwolonych przejść elektronowych w atomie (w efekcie Zeemana)?",
      "Δn dowolne, Δl = ±1, Δm_l = 0, ±1",
      "Δn = ±1, Δl = 0, Δm_l dowolne",
      "Δn = 0, Δl = ±1, Δm_l = ±2",
      "Δn dowolne, Δl dowolne, Δm_l = 0",
      "III.2 Efekt Zeemana"
    ],
[
      "39] Dlaczego w doświadczeniu Sterna-Gerlacha użyto wiązki atomów srebra (Ag)?",
      "Ponieważ atom srebra ma zerowy orbitalny moment pędu (L = 0) i jeden niesparowany elektron walencyjny, więc jego własności magnetyczne pochodzą wyłącznie od spinu tego elektronu",
      "Ponieważ atom srebra ma największy orbitalny moment pędu spośród wszystkich metali",
      "Ponieważ srebro jest jedynym pierwiastkiem, w którym nie występują protony ani neutrony",
      "Ponieważ atom srebra jest obdarzony silnym dodatnim ładunkiem elektrycznym",
      "III.3 Spin elektronu"
    ],
    [
      "40] Dlaczego w doświadczeniu Sterna-Gerlacha zastosowano NIEJEDNORODNE pole magnetyczne (dB/dz ≠ 0)?",
      "Ponieważ tylko w polu niejednorodnym na moment magnetyczny działa niezerowa wypadkowa siła F_z = μ_z (dB/dz), która odchyla tor lotu atomów (w polu jednorodnym dipol tylko by się obrócił)",
      "Ponieważ w polu jednorodnym elektron traci swój ładunek elektryczny i przestaje oddziaływać",
      "Ponieważ niejednorodne pole magnetyczne zmienia liczbę protonów w jądrze atomu srebra",
      "Ponieważ pole jednorodne rozszczepiłoby wiązkę na nieskończenie wiele linii",
      "III.3 Spin elektronu"
    ],
    [
      "41] Co zaobserwowano w doświadczeniu Sterna-Gerlacha i jaki wyciągnięto z tego wniosek? (zaznacz wszystkie poprawne)",
      [
        "Wiązka atomów Ag rozszczepiła się na 2 wyraźne wiązki (odpowiadające m_s = +½ oraz m_s = −½)",
        "Elektron posiada własny, wewnętrzny moment pędu (spin) oraz spinowy moment magnetyczny, skwantowany przestrzennie na 2 orientacje"
      ],
      "Wiązka atomów Ag rozszczepiła się na 3 wiązki, co dowiodło istnienia orbitalnej liczby kwantowej l = 1",
      "Wiązka nie uległa żadnemu odchyleniu, co dowiodło, że elektron nie posiada momentu magnetycznego",
      "",
      "III.3 Spin elektronu"
    ],
    [
      "42] Jaki wzór wiąże spinowy moment magnetyczny elektronu μ_s ze spinowym momentem pędu S i jaki mają one zwrot względem siebie? (zaznacz wszystkie poprawne)",
      [
        "μ_s = −2 [[μ_B|ℏ]] S",
        "Wektor μ_s jest antyrównoległy do S (równoległy, lecz o przeciwnym zwrocie z powodu ujemnego ładunku elektronu)"
      ],
      "μ_s = +[[μ_B|ℏ]] S (wektory są zgodne co do zwrotu)",
      "μ_s = −[[1|2]] [[μ_B|ℏ]] S",
      "",
      "III.3 Spin elektronu"
    ],
    [
      "43] Ile wynoszą wartości czynnika żyromagnetycznego dla orbitalnego momentu pędu (g_L) oraz dla spinu elektronu (g_S)?",
      "g_L = 1 oraz g_S = 2",
      "g_L = 2 oraz g_S = 1",
      "g_L = ½ oraz g_S = −½",
      "g_L = 1 oraz g_S = 1",
      "III.3 Spin elektronu"
    ],
    [
      "44] Jakie dwie liczby kwantowe opisują spin elektronu i jakie wzory wyznaczają długość wektora S oraz jego rzut S_z na oś z? (zaznacz wszystkie poprawne)",
      [
        "Spinowa liczba kwantowa s = ½ definiuje długość wektora spinu: S = √(s(s+1))ℏ = √([[3|4]])ℏ",
        "Magnetyczna spinowa liczba kwantowa m_s = ±½ definiuje rzut wektora S na oś z: S_z = m_sℏ = ±[[1|2]]ℏ"
      ],
      "Spinowa liczba kwantowa s = 1 definiuje długość S = ℏ",
      "Magnetyczna spinowa liczba kwantowa m_s = −1, 0, +1 definiuje rzut S_z = m_sℏ",
      "",
      "III.3 Spin elektronu"
    ],
[
      "45] Na czym polega zakaz Pauliego?",
      "W atomie żadne dwa elektrony nie mogą mieć tego samego zestawu czterech liczb kwantowych (n, l, m_l, m_s)",
      "W atomie żadne dwa elektrony nie mogą znajdować się na tej samej powłoce głównej n",
      "Elektrony w atomie mogą przyjmować dowolne ciągłe wartości energii",
      "Każdy orbital atomowy może pomieścić maksymalnie 6 elektronów",
      "III.4 Zakaz Pauliego"
    ],
    [
      "46] Których cząstek dotyczy zakaz Pauliego, a których nie obowiązuje? (zaznacz wszystkie poprawne)",
      [
        "Obowiązuje dla elektronów oraz wszystkich fermionów (cząstek o spinie połówkowym, np. protonów, neutronów)",
        "Nie obowiązuje dla bozonów (cząstek o spinie całkowitym, np. fotonów, fononów)"
      ],
      "Obowiązuje wyłącznie dla fotonów i fononów, a nie dotyczy elektronów",
      "Obowiązuje zarówno dla fermionów, jak i dla bozonów",
      "",
      "III.4 Zakaz Pauliego"
    ],
    [
      "47] Dlaczego w mechanice kwantowej funkcja falowa tożsamościowo równa zeru (Ψ ≡ 0) oznacza, że taki stan nie istnieje?",
      "Ponieważ |Ψ(x)|² to gęstość prawdopodobieństwa znalezienia cząstki, więc całka po całej przestrzeni wynosi 0 (0% szans na istnienie cząstki gdziekolwiek i brak możliwości normalizacji)",
      "Ponieważ każda cząstka kwantowa musi mieć zerową masę spoczynkową",
      "Ponieważ dla Ψ ≡ 0 energia potencjalna elektronu rośnie do nieskończoności",
      "Ponieważ funkcja falowa opisuje wyłącznie tor klasyczny cząstki",
      "III.4 Zakaz Pauliego"
    ],
    [
      "48] Jakie dwie zasady rządzą dodawaniem elektronów do atomu wieloelektronowego? (zaznacz wszystkie poprawne)",
      [
        "Zapełniane są stany o najniższej dostępnej energii",
        "Obowiązuje zakaz Pauliego"
      ],
      "Zapełniane są najpierw stany o najwyższej możliwej energii",
      "Wszystkie elektrony w atomie zajmują jednocześnie stan podstawowy 1s",
      "",
      "III.4 Zakaz Pauliego"
    ],
    [
      "49] Ile maksymalnie elektronów mieści się w pojedynczym orbitalu (określonym przez n, l, m_l) oraz w całej podpowłoce o orbitalnej liczbie kwantowej l? (zaznacz wszystkie poprawne)",
      [
        "W pojedynczym orbitalu (n, l, m_l) mieszczą się maksymalnie 2 elektrony (o przeciwnych spinach m_s = +½ i −½)",
        "W podpowłoce o liczbie l mieści się maksymalnie 2(2l + 1) elektronów (np. s: 2, p: 6, d: 10, f: 14)"
      ],
      "W pojedynczym orbitalu mieści się maksymalnie 2l + 1 elektronów",
      "W podpowłoce o liczbie l mieści się maksymalnie n² elektronów",
      "",
      "III.4 Zakaz Pauliego"
    ],
    [
      "50] Dlaczego w atomach wieloelektronowych podpowłoki o różnym l (w obrębie tego samego n) mają różne energie i np. stan 4s zapełnia się przed 3d?",
      "Elektrony o niskim l (np. s) przebywają bliżej jądra i częściowo ekranują (zasłaniają) jego dodatni ładunek +Ze, przez co elektrony o wyższym l (np. d) odczuwają mniejszy efektywny ładunek jądra i leżą wyżej energetycznie",
      "Ponieważ w atomach wieloelektronowych nie obowiązuje zakaz Pauliego dla podpowłoki d",
      "Ponieważ elektrony na orbitalach d mają ujemną masę spoczynkową",
      "Ponieważ jądro atomowe odpycha elektrostatycznie elektrony o wysokim l",
      "III.4 Zakaz Pauliego"
    ]
  ],
"IV. Lasery": [
    [
      "1] Czym jest emisja spontaniczna i ile wynosi częstotliwość tego procesu [1/s]?",
      "Samorzutne przejście atomu ze stanu wyższego E₂ na niższy E₁ z emisją fotonu hν (bez konieczności padania fotonu z zewnątrz); częstotliwość wynosi A·N₂",
      "Pochłonięcie fotonu hν przez atom znajdujący się w stanie E₁ z przejściem na E₂; częstotliwość wynosi B₁₂·N₁·u(ν)",
      "Przejście atomu z E₂ na E₁ wymuszone nadlatującym fotonem; częstotliwość wynosi B₂₁·N₂·u(ν)",
      "Przejście elektronu między powłokami bez jakiejkolwiek zmiany energii układu",
      "IV.1 Emisja i absorpcja światła w atomach"
    ],
    [
      "2] Czym jest emisja wymuszona (stymulowana) i ile wynosi częstotliwość tego procesu [1/s]?",
      "Przejście atomu ze stanu E₂ na niższy E₁ wywołane przez padające promieniowanie (foton hν), w wyniku czego w układzie pojawiają się dwa fotony hν; częstotliwość wynosi B₂₁·N₂·u(ν)",
      "Samorzutne zejście atomu ze stanu E₂ na E₁ bez udziału zewnętrznego pola; częstotliwość wynosi A·N₂",
      "Pochłonięcie fotonu przez atom na poziomie E₁ prowadzące do jonizacji; częstotliwość wynosi B₁₂·N₁·u(ν)",
      "Zjawisko polegające na tym, że energia fotonu może być dowolna, niezależnie od E₂ − E₁",
      "IV.1 Emisja i absorpcja światła w atomach"
    ],
    [
      "3] Czym jest absorpcja wymuszona i ile wynosi częstotliwość tego procesu [1/s]?",
      "Przejście atomu ze stanu niższego E₁ na wyższy E₂ wskutek pochłonięcia fotonu o energii hν = E₂ − E₁; częstotliwość wynosi B₁₂·N₁·u(ν)",
      "Samorzutny spadek atomu ze stanu E₂ na E₁ z wypromieniowaniem fotonu; częstotliwość wynosi A·N₂",
      "Emisja dwóch fotonów po zderzeniu dwóch atomów w stanie podstawowym E₁",
      "Odbicie fotonu od atomu bez zmiany jego stanu energetycznego",
      "IV.1 Emisja i absorpcja światła w atomach"
    ],
    [
      "4] Jakie wnioski wynikają z porównania równania równowagi przejść atomowych ze wzorem Plancka dla ciała doskonale czarnego? (zaznacz wszystkie poprawne)",
      [
        "Prawdopodobieństwa wymuszonej emisji i absorpcji są takie same (B₁₂ = B₂₁)",
        "Jeśli możliwa jest emisja spontaniczna (A), to emisja wymuszona (B₂₁) też musi występować, a dla hν >> kT częstotliwość emisji spontanicznej jest dużo większa niż wymuszonej"
      ],
      "W równowadze termodynamicznej zachodzi więcej przejść 1→2 niż 2→1, a B₁₂ = 0",
      "Emisja wymuszona nie występuje w przyrodzie, a współczynnik A zawsze wynosi zero",
      "",
      "IV.1 Emisja i absorpcja światła w atomach"
    ],
    [
      "5] Jak wygląda warunek równowagi w jednostce czasu między przejściami 1→2 a 2→1 dla dwóch poziomów energetycznych E₁ i E₂?",
      "B₂₁·N₂·u(ν) + A·N₂ = B₁₂·N₁·u(ν)",
      "A·N₂ = B₁₂·N₁·u(ν) + B₂₁·N₂·u(ν)",
      "B₂₁·N₁·u(ν) + A·N₁ = B₁₂·N₂·u(ν)",
      "N₁ = N₂ oraz u(ν) = 0",
      "IV.1 Emisja i absorpcja światła w atomach"
    ],
    [
      "6] Jakie cechy mają fotony pochodzące z emisji spontanicznej? (zaznacz wszystkie poprawne)",
      [
        "Nie są spójne (niekoherentne)",
        "Są emitowane w losowych momentach czasu",
        "Mają przypadkowe fazy (oraz przypadkowe kierunki emisji)"
      ],
      "Mają zawsze identyczną fazę, kierunek i polaryzację jak foton padający",
      "",
      "",
      "IV.2 Właściwości światła laserowego"
    ],
    [
      "7] Czym charakteryzuje się foton powstający w wyniku emisji wymuszonej? (zaznacz wszystkie poprawne)",
      [
        "Ma taką samą fazę, jak foton wymuszający",
        "Fotony z emisji wymuszonej są ze sobą spójne (koherentne) oraz mają tę samą częstotliwość, kierunek i polaryzację"
      ],
      "Jest emitowany w całkowicie przypadkowym kierunku z losową fazą",
      "Ma dwa razy większą energię niż foton wymuszający (2hν)",
      "",
      "IV.2 Właściwości światła laserowego"
    ],
    [
      "8] Co oznacza angielski akronim LASER?",
      "Light Amplification through Stimulated Emission of Radiation",
      "Light Absorption by Spontaneous Emission of Radiation",
      "Linear Amplification of Stimulated Electronic Rays",
      "Light Attenuation through Spontaneous Energy Release",
      "IV.2 Właściwości światła laserowego"
    ],
    [
      "9] Jakie są najważniejsze właściwości światła laserowego? (zaznacz wszystkie poprawne)",
      [
        "Jest spójne (koherentne) i monochromatyczne",
        "Charakteryzuje się równoległym biegiem promieni (małą rozbieżnością wiązki)",
        "Jest spolaryzowane liniowo i daje się zogniskować w plamce o rozmiarach rzędu ~λ"
      ],
      "Ma widmo ciągłe (jak ciało doskonale czarne) i rozchodzi się izotropowo we wszystkich kierunkach",
      "",
      "",
      "IV.2 Właściwości światła laserowego"
    ],
    [
      "10] Jaką rolę pełni układ pompujący w laserze?",
      "Dostarcza energię i przenosi elektrony ze stanu podstawowego na wyższy poziom energetyczny (w modelu 3-poziomowym E₁ → E₃), co pozwala uzyskać inwersję obsadzeń",
      "Chłodzi lustra wnęki rezonansowej do temperatury zera bezwzględnego",
      "Zmienia długość fali emitowanego światła z czerwonego na promieniowanie rentgenowskie",
      "Usuwa atomy z ośrodka czynnego, aby w środku panowała idealna próżnia",
      "IV.3 Zasada działania lasera"
    ],
    [
      "11] Dlaczego do działania lasera potrzebny jest układ co najmniej 3 poziomów energetycznych, a nie tylko 2?",
      "Ponieważ w układzie 2-poziomowym zachodzi B₁₂ = B₂₁ i nie da się uzyskać inwersji obsadzeń (N₂ > N₁)",
      "Ponieważ w układzie 2-poziomowym nie występuje emisja spontaniczna (A = 0)",
      "Ponieważ w atomie nigdy nie istnieją mniej niż trzy powłoki elektronowe",
      "Ponieważ foton w laserze musi mieć energię równą sumie trzech poziomów",
      "IV.3 Zasada działania lasera"
    ],
    [
      "12] Czym jest inwersja obsadzeń i jaki warunek spełnia?",
      "Stanem, w którym na wyższym poziomie energetycznym (np. metastabilnym E₂) znajduje się więcej atomów niż na poziomie niższym (N₂ > N₁)",
      "Stanem, w którym wszystkie elektrony mają dodatni ładunek elektryczny",
      "Odwróceniem kierunku biegu światła w lustrze całkowicie odbijającym",
      "Sytuacją, w której gęstość energii promieniowania u(ν) wynosi zero",
      "IV.3 Zasada działania lasera"
    ],
    [
      "13] Jakie poziomy energetyczne występują w podstawowym schemacie 3-poziomowego lasera? (zaznacz wszystkie poprawne)",
      [
        "Stan podstawowy (E₁)",
        "Stan metastabilny (E₂)",
        "Stan krótkożyciowy (E₃)"
      ],
      "Stan nadprzewodzący (E₀)",
      "",
      "IV.3 Zasada działania lasera"
    ],
    [
      "14] Jakie cechy ma poziom metastabilny (E₂) w laserze? (zaznacz wszystkie poprawne)",
      [
        "Charakteryzuje się długim czasem życia (rzędu ~10⁻³ s, znacznie dłuższym niż ~10⁻⁹ s dla stanu krótkożyciowego), np. ze względu na przejście zabronione przez regułę wyboru Δl = ±1",
        "Pozwala zgromadzić dużą liczbę wzbudzonych atomów (N₂ > N₁), z których foton o energii hν = E₂ − E₁ wymusza emisję zgodnego w fazie fotonu"
      ],
      "Rozpada się natychmiast (w czasie poniżej 10⁻¹⁵ s) i nie może gromadzić obsadzeń",
      "Jest poziomem o najwyższej energii spośród wszystkich poziomów w układzie",
      "",
      "IV.3 Zasada działania lasera"
    ],
    [
      "15] Jak powstaje wiązka laserowa we wnęce rezonansowej i jak wychodzi na zewnątrz?",
      "Fotony zgodne w fazie odbijają się od luster wnęki rezonansowej, wywołując lawinową emisję wymuszoną, a część z nich (~1%) wychodzi przez lustro półprzepuszczalne",
      "Wszystkie fotony są w całości pochłaniane przez lustro w pełni odbijające, a wiązka powstaje dopiero po odbiciu od ekranu",
      "Fotony wylatują wyłącznie prostopadle do osi wnęki przez ścianki boczne rury",
      "Wiązka powstaje bez udziału luster dzięki samej emisji spontanicznej w dowolnych kierunkach",
      "IV.3 Zasada działania lasera"
    ],
    [
      "16] Co charakteryzuje laser helowo-neonowy (He-Ne) emitujący światło czerwone (λ ≈ 633 nm / 632,8 nm)? (zaznacz wszystkie poprawne)",
      [
        "Ośrodkiem czynnym jest mieszanina He-Ne (w proporcji ok. 10:1), a pompowanie odbywa się przez wyładowanie w gazie (zderzenia elektronów z atomami He i przekaz energii do Ne)",
        "Działa jako układ 4-poziomowy, w którym poziom 3p neonu szybko się opróżnia, co ogranicza reabsorpcję"
      ],
      "Ośrodkiem czynnym jest czysty ciekły azot pompowany promieniowaniem rentgenowskim",
      "Jest to prosty układ wyłącznie 1-poziomowy bez zderzeń w gazie",
      "",
      "IV.3 Zasada działania lasera"
    ],
[
      "17] Które z poniższych należą do zastosowań laserów? (zaznacz wszystkie poprawne)",
      [
        "Światłowód (telekomunikacja światłowodowa)",
        "CD, DVD, Blu-ray (odczyt i zapis nośników optycznych)",
        "Laserowa korekta kształtu rogówki"
      ],
      "Chłodzenie gazu wodorowego do uzyskania katastrofy w nadfiolecie",
      "",
      "",
      "IV.4 Zastosowania laserów"
    ],
    [
      "18] Które z poniższych należą do zastosowań laserów? (zaznacz wszystkie poprawne)",
      [
        "Mikroskopia konfokalna",
        "Pomiar odległości Ziemia–Księżyc"
      ],
      "Pomiar masy spoczynkowej fotonu w próżni",
      "Ekranowanie ładunku jądra przez bozony",
      "",
      "IV.4 Zastosowania laserów"
    ]
  ],
"Elementy fizyki materii skondensowanej": [
    [
      "1] Co dzieje się, gdy atomy zbliżają się do siebie? (zaznacz wszystkie poprawne)",
      [
        "Oddziałują na siebie jądra atomowe",
        "Oddziałują na siebie chmury elektronowe"
      ],
      "Atomy tracą cały swój ładunek elektryczny i zamieniają się w neutrina",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "2] Jaki jest wzór na energię potencjalną oddziaływania V(r) między zbliżającymi się atomami?",
      "V(r) = [[A|rⁿ]] − [[B|rᵐ]]",
      "V(r) = [[A|rᵐ]] + [[B|rⁿ]]",
      "V(r) = A·rⁿ − B·rᵐ",
      "V(r) = −[[A|rⁿ]] − [[B|rᵐ]]",
      "V.1 Wiązania chemiczne"
    ],
    [
      "3] Zaznacz przykłady rodzajów wiązań chemicznych: (zaznacz wszystkie poprawne)",
      [
        "Jonowe",
        "Kowalencyjne"
      ],
      "Grawitacyjno-magnetyczne",
      "Kwantowo-relatywistyczne",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "4] Zaznacz kolejne przykłady rodzajów wiązań chemicznych: (zaznacz wszystkie poprawne)",
      [
        "Van der Waalsa",
        "Wodorowe",
        "Metaliczne"
      ],
      "Jądrowe silne",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "5] Dlaczego dwa atomy odpychają się na małych odległościach? (zaznacz wszystkie poprawne)",
      [
        "Na małych odległościach dodatnie jądra atomowe odpychają się elektrostatycznie",
        "Chmury elektronowe nie mogą się na siebie nałożyć"
      ],
      "Ponieważ ujemne jądra przyciągają dodatnie elektrony z siłą odwrotnie proporcjonalną do r⁶",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "6] Dlaczego atomy przyciągają się podczas tworzenia wiązania?",
      "Dodatnie jądra atomowe przyciągają ujemne chmury elektronowe drugiego atomu (oddziaływanie elektrostatyczne)",
      "Ponieważ elektrony w atomie mają dodatni ładunek elektryczny",
      "Ponieważ na dowolnej odległości działa tylko siła odpychająca",
      "Ponieważ zanika masa spoczynkowa elektronów",
      "V.1 Wiązania chemiczne"
    ],
    [
      "7] Na wykresie energii potencjalnej V(r) od odległości r dla wiązań występuje pewne minimum – co ono reprezentuje? (zaznacz wszystkie poprawne)",
      [
        "Współrzędna r minimum to odległość równowagowa (długość wiązania)",
        "Głębokość tego dołka poniżej zera to energia wiązania"
      ],
      "Współrzędna r minimum to zawsze nieskończoność, a głębokość dołka to temperatura wrzenia",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "8] Co to jest energia wiązania?",
      "Energia, jaką należy dostarczyć, aby ponownie rozdzielić związane atomy",
      "Energia kinetyczna swobodnego fotonu w próżni",
      "Różnica między masą protonu a masą neutronu",
      "Częstotliwość drgań sieci krystalicznej w temperaturze 0 K",
      "V.1 Wiązania chemiczne"
    ],
    [
      "9] Na czym polega wiązanie jonowe?",
      "Jeden atom oddaje elektron, a drugi go przyjmuje, tworząc jony o przeciwnych znakach, które przyciągają się elektrostatycznie",
      "Atomy dzielą po równo pary elektronowe bez powstawania jonów",
      "Elektrony krążą wyłącznie wokół jednego wspólnego jądra o ładunku +10e",
      "Wiązanie powstaje wyłącznie dzięki siłąm grawitacji między jonami",
      "V.1 Wiązania chemiczne"
    ],
    [
      "10] Dlaczego energia odpychania gwałtownie wzrasta dla bardzo małych odległości? (zaznacz wszystkie poprawne)",
      [
        "Osłabienie ekranowania jądra",
        "Zakaz Pauliego"
      ],
      "Całkowity zanik sił elektrostatycznych między ładunkami",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "11] Co to jest energia jonizacji?",
      "Energia potrzebna do oderwania elektronu od atomu (wytworzenia jonu dodatniego)",
      "Energia wydzielana podczas skraplania pary wodnej",
      "Odległość między sąsiednimi atomami w krysztale",
      "Prawdopodobieństwo tunelowania elektronu przez barierę",
      "V.1 Wiązania chemiczne"
    ],
    [
      "12] Co to jest powinowactwo elektronowe?",
      "Zmiana energii związana z przyłączeniem elektronu przez atom (np. atom chloru przyjmujący elektron)",
      "Liczba protonów w jądrze atomowym",
      "Różnica między długością fali światła widzialnego a promieniowania X",
      "Współczynnik odbicia światła od lustra półprzepuszczalnego",
      "V.1 Wiązania chemiczne"
    ],
    [
      "13] Co to jest energia przyciągania kulombowskiego?",
      "Energia oddziaływania elektrostatycznego (np. przyciągania przeciwnie naładowanych jonów, proporcjonalna do −[[1|R]])",
      "Energia związana wyłącznie z ruchem obrotowym jądra wokół własnej osi",
      "Energia potrzebna do rozszczepienia jądra uranu na dwa mniejsze",
      "Energia cieplna wypromieniowana przez ciało doskonale czarne",
      "V.1 Wiązania chemiczne"
    ],
    [
      "14] Co decyduje o opłacalności bilansu reakcji jonowej? (zaznacz wszystkie poprawne)",
      [
        "Energia jonizacji",
        "Powinowactwo elektronowe",
        "Energia przyciągania kulombowskiego"
      ],
      "Stała Wiena oraz współczynnik Einsteina A",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "15] Podaj przykłady związków / wiązań jonowych: (zaznacz wszystkie poprawne)",
      [
        "NaCl",
        "KCl",
        "NaF"
      ],
      "H₂ oraz N₂ (w postaci obojętnych cząsteczek dwuatomowych)",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "16] Podaj przykłady cząsteczek z wiązaniem kowalencyjnym: (zaznacz wszystkie poprawne)",
      [
        "H₂",
        "N₂"
      ],
      "Wyłącznie czyste jony Na⁺ i Cl⁻ bez elektronów walencyjnych",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "17] Ile jest możliwych funkcji falowych ze względu na symetrię potencjału (np. w układzie dwóch identycznych jąder)?",
      "2",
      "1",
      "3",
      "Nieskończenie wiele",
      "V.1 Wiązania chemiczne"
    ],
    [
      "18] Dlaczego dla wiązań kowalencyjnych (przy symetrii potencjału) możliwe są dwie funkcje falowe?",
      "Ze względu na symetrię potencjału funkcja położenia może być parzysta (even) albo nieparzysta (odd)",
      "Ponieważ elektron zawsze przyjmuje trzy różne wartości spinu",
      "Ponieważ jądro atomowe dzieli się na dwie równe części",
      "Ponieważ w cząsteczce nie działa siła elektrostatyczna",
      "V.1 Wiązania chemiczne"
    ],
    [
      "19] Stan z której funkcji falowej ma wyższą energię w wiązaniach kowalencyjnych?",
      "Nieparzysty (odd)",
      "Parzysty (even)",
      "Oba stany mają zawsze identyczną energię dla każdego R",
      "Żaden stan nie ma określonej energii",
      "V.1 Wiązania chemiczne"
    ],
    [
      "20] Co dzieje się z energią w wiązaniach kowalencyjnych, gdy odległość R maleje?",
      "Energia najpierw maleje (dzięki oddziaływaniom kulombowskim), a potem przy zbyt małym R rośnie (m.in. przez zakaz Pauliego)",
      "Energia od razu rośnie do nieskończoności bez żadnego minimum",
      "Energia pozostaje cały czas równa dokładnie zeru",
      "Energia spada w nieskończoność wraz z malejącym R",
      "V.1 Wiązania chemiczne"
    ],
    [
      "21] Co to jest wiązanie kowalencyjne?",
      "Wiązanie, w którym atomy łączą się przez współdzielenie elektronów",
      "Wiązanie polegające wyłącznie na przyciąganiu grawitacyjnym protonów",
      "Wiązanie występujące tylko w gazach szlachetnych w stanie gazowym",
      "Wiązanie polegające na całkowitym zaniku chmury elektronowej",
      "V.1 Wiązania chemiczne"
    ],
    [
      "22] Dlaczego stan z funkcją nieparzystą (odd) ma wyższą energię?",
      "Ponieważ w stanie z funkcją nieparzystą elektron ma małe prawdopodobieństwo przebywania między jądrami",
      "Ponieważ w stanie nieparzystym elektron ma ujemną masę",
      "Ponieważ funkcja nieparzysta jest zawsze dodatnia w całym obszarze",
      "Ponieważ w tym stanie nie występuje potencjał elektryczny",
      "V.1 Wiązania chemiczne"
    ],
    [
      "23] Na czym polega wiązanie metaliczne?",
      "Na uwspólnieniu elektronów walencyjnych przez wiele atomów/jonów w sieci (tworzy się wspólna chmura / „gaz” elektronowy)",
      "Na przeniesieniu wszystkich protonów z jądra na zewnątrz atomu",
      "Na tworzeniu wyłącznie wiązań wodorowych między atomami metalu",
      "Na całkowitym braku elektronów w strukturze materiału",
      "V.1 Wiązania chemiczne"
    ],
    [
      "24] Czym są wiązania wodorowe?",
      "Szczególnym rodzajem słabego wiązania (oddziaływania) z udziałem atomu wodoru i silnie elektroujemnego atomu",
      "Silnym wiązaniem jądrowym zachodzącym wewnątrz jądra helu",
      "Wiązaniem występującym tylko w próżni między fotonami",
      "Rodzajem promieniowania hamowania w lampie rentgenowskiej",
      "V.1 Wiązania chemiczne"
    ],
    [
      "25] Co opisuje moment dipolowy?",
      "Rozdział ładunków elektrycznych w dipolu",
      "Prędkość ruchu postępowego cząsteczki w próżni",
      "Liczbę protonów w jądrze atomowym",
      "Długość fali de Broglie'a elektronu",
      "V.1 Wiązania chemiczne"
    ],
    [
      "26] Kiedy może wystąpić wiązanie wodorowe?",
      "Gdy w układzie/cząsteczkach występuje wodór oraz silnie elektroujemny atom (np. N, O, F)",
      "Wyłącznie gdy w układzie nie ma żadnych atomów wodoru",
      "Tylko wtedy, gdy temperatura wynosi 0 K i brak jakichkolwiek ładunków",
      "Gdy atom wodoru zderza się z fotonem o energii 1,022 MeV",
      "V.1 Wiązania chemiczne"
    ],
    [
      "27] Jakim typem wiązania jest zazwyczaj wiązanie wodorowe?",
      "Słabym wiązaniem (w porównaniu do wiązań kowalencyjnych czy jonowych)",
      "Najmocniejszym wiązaniem jądrowym w przyrodzie",
      "Wiązaniem o nieskończonej energii wiązania",
      "Wiązaniem występującym wyłącznie w metalach alkalicznych",
      "V.1 Wiązania chemiczne"
    ],
    [
      "28] Z iloma innymi cząsteczkami może związać się wiązaniami wodorowymi każda cząsteczka w ciekłej wodzie?",
      "Z 4 innymi cząsteczkami",
      "Z 1 inną cząsteczką",
      "Z 10 innymi cząsteczkami",
      "Z 0 innymi cząsteczkami",
      "V.1 Wiązania chemiczne"
    ],
    [
      "29] Jakie są ważne skutki / zastosowania wiązań wodorowych w przyrodzie? (zaznacz wszystkie poprawne)",
      [
        "Udział w kształtowaniu struktury DNA",
        "Udział w drugorzędowej strukturze białek",
        "Anomalnie wysoka temperatura wrzenia wody"
      ],
      "Powstawanie promieniowania rentgenowskiego charakterystycznego",
      "",
      "",
      "V.1 Wiązania chemiczne"
    ],
    [
      "30] Co to jest dipol?",
      "Układ dwóch przeciwnych ładunków elektrycznych (np. +q i −q) oddzielonych od siebie",
      "Atom mający dokładnie dwa elektrony na pierwszej powłoce",
      "Cząsteczka złożona wyłącznie z dwóch neutronów",
      "Rodzaj wnęki rezonansowej w laserze",
      "V.1 Wiązania chemiczne"
    ],
    [
      "31] Dlaczego w ciekłej wodzie każda cząsteczka może związać się z akurat 4 innymi cząsteczkami?",
      "Ponieważ tlen ma 6 elektronów walencyjnych (w H₂O łącznie 8 elektronów, nie 10) – dwa tworzą wiązania z H, a zostają dwie wolne pary elektronowe, co przy dwóch atomach H pozwala na układ 4 wiązań wodorowych",
      "Ponieważ woda ma 10 elektronów walencyjnych na samym atomie tlenu",
      "Ponieważ atom wodoru ma 4 powłoki elektronowe",
      "Ponieważ wiązanie wodorowe jest wiązaniem jądrowym o sile 4 razy większej niż siła Coulomba",
      "V.1 Wiązania chemiczne"
    ],
    [
      "32] Jakie są podstawowe rodzaje ciał stałych? (zaznacz wszystkie poprawne)",
      [
        "Amorficzne",
        "Krystaliczne"
      ],
      "Gazowo-plazmowe",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "33] Co charakteryzuje ciało amorficzne? (zaznacz wszystkie poprawne)",
      [
        "Brak porządku dalekiego zasięgu w ułożeniu atomów",
        "Występuje tylko porządek lokalny (bliskiego zasięgu)",
        "Przykłady to m.in. szkło oraz większość polimerów"
      ],
      "Idealnie regularna sieć krystaliczna powtarzająca się w całej objętości jak w diumencie",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "34] Co charakteryzuje ciała krystaliczne? (zaznacz wszystkie poprawne)",
      [
        "Regularny wzór ułożenia atomów (sieć krystaliczna)",
        "Każda dozwolona sieć w 3D należy do jednego z 7 układów krystalograficznych"
      ],
      "Całkowity brak jakiegokolwiek porządku nawet dla najbliższych sąsiadów",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "35] Co to jest sieć krystaliczna?",
      "Regularny przestrzenny wzór ułożenia atomów w ciele krystalicznym",
      "Losowy, chaotyczny rozkład cząsteczek w gazie",
      "Pojedynczy foton odbijający się między dwoma lustrami",
      "Zjawisko pochłaniania światła przez szkło",
      "V.2 Struktura krystaliczna"
    ],
    [
      "36] Ile jest możliwych układów krystalograficznych w 3D?",
      "7",
      "2",
      "5",
      "12",
      "V.2 Struktura krystaliczna"
    ],
    [
      "37] Co to jest komórka elementarna?",
      "Najmniejszy powtarzalny fragment („cegiełka”) sieci krystalicznej, którego powielanie odtwarza strukturę kryształu",
      "Pojedynczy proton w jądrze atomu wodoru",
      "Całkowita objętość próbki szkła amorficznego",
      "Foton o najniższej możliwej energii",
      "V.2 Struktura krystaliczna"
    ],
    [
      "38] Ile jest typów sieci (Bravais'a) w 3D?",
      "14",
      "7",
      "3",
      "4",
      "V.2 Struktura krystaliczna"
    ],
    [
      "39] Co to są kryształy cząsteczkowe (molekularne)? (zaznacz wszystkie poprawne)",
      [
        "Są zbudowane z cząsteczek (inaczej kryształy molekularne)",
        "Cząsteczki mają sparowane elektrony, brak wiązań kowalencyjnych między nimi (oddziałują słabo)"
      ],
      "Składają się wyłącznie z sieci swobodnych elektronów bez atomów",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "40] Jakie są właściwości kryształów cząsteczkowych? (zaznacz wszystkie poprawne)",
      [
        "Słabe oddziaływania van der Waalsa między cząsteczkami",
        "Podatne na odkształcenia",
        "Niska temperatura topnienia"
      ],
      "Bardzo wysoka temperatura topnienia (powyżej 3000 °C) i brak podatności na odkształcenia",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "41] Podaj przykłady kryształów cząsteczkowych: (zaznacz wszystkie poprawne)",
      [
        "Zestalone O₂, N₂",
        "Gazy szlachetne (w stanie stałym)",
        "Lód"
      ],
      "Czysty metaliczny sód (Na) i miedź (Cu)",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "42] Co to są kryształy jonowe? (zaznacz wszystkie poprawne)",
      [
        "Naprzemiennie ułożone, gęsto upakowane jony + i − (jak kulki)",
        "Wiązanie niekierunkowe, struktura stabilizowana oddziaływaniem elektrostatycznym"
      ],
      "Układy zbudowane wyłącznie z obojętnych atomów połączonych gazem elektronowym",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "43] Co oznacza, że wiązanie jest niekierunkowe?",
      "Oddziaływanie nie narzuca ściśle określonych kątów między wiązaniami jak wiązanie kowalencyjne, lecz zależy głównie od odległości i ładunków/upakowania",
      "Wiązanie działa wyłącznie w jednym kierunku wzdłuż osi x",
      "Wiązanie występuje tylko w płaszczyźnie dwuwymiarowej",
      "Wiązanie nie zależy od odległości między cząstkami",
      "V.2 Struktura krystaliczna"
    ],
    [
      "44] Czym są oddziaływania van der Waalsa między cząsteczkami?",
      "Słabymi oddziaływaniami międzycząsteczkowymi (np. między chwilowymi lub indukowanymi dipolami)",
      "Silnymi wiązaniami jądrowymi wewnątrz protonu",
      "Przepływem prądu stałego w przewodniku omowym",
      "Rozszczepieniem linii widmowych w polu magnetycznym",
      "V.2 Struktura krystaliczna"
    ],
    [
      "45] Jakie są właściwości kryształów jonowych? (zaznacz wszystkie poprawne)",
      [
        "Twarde",
        "Wysoka temperatura topnienia",
        "Przezroczyste w świetle widzialnym, absorbują UV"
      ],
      "Nieprzezroczyste dla światła widzialnego, ponieważ mają swobodny gaz elektronowy jak metale",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "46] Podaj przykłady kryształów jonowych: (zaznacz wszystkie poprawne)",
      [
        "NaCl",
        "KCl"
      ],
      "Lód i zestalony azot N₂",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "47] Co to są kryształy atomowe (kowalentne)? (zaznacz wszystkie poprawne)",
      [
        "Inaczej kryształy kowalencyjne",
        "Atomy są połączone parami wspólnych elektronów walencyjnych"
      ],
      "Kryształy złożone wyłącznie z pojedynczych jonów bez wspólnych par elektronowych",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "48] Jakie cechy mają kryształy atomowe (kowalentne)? (zaznacz wszystkie poprawne)",
      [
        "Wiązania kierunkowe, które wyznaczają kształt kryształu",
        "Brak elektronów swobodnych – słabe przewodnictwo cieplne i elektryczne"
      ],
      "Bardzo duża liczba swobodnych elektronów przewodzących prąd jak w miedzi",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "49] Jakie są właściwości kryształów atomowych? (zaznacz wszystkie poprawne)",
      [
        "Twarde",
        "Niepodatne na odkształcenia"
      ],
      "Bardzo miękkie i łatwo rozciągliwe jak guma w temperaturze pokojowej",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "50] Podaj przykłady kryształów atomowych: (zaznacz wszystkie poprawne)",
      [
        "Si (krzem)",
        "Ge (german)",
        "Diament"
      ],
      "Chlorek sodu (NaCl) i chlorek potasu (KCl)",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "51] Co charakteryzuje ciała metaliczne?",
      "Elektrony walencyjne są wspólne dla wszystkich jonów, tworząc tzw. gaz elektronowy",
      "Brak jakichkolwiek elektronów w strukturze materiału",
      "Występowanie wyłącznie porządku bliskiego zasięgu jak w szkle",
      "Zbudowanie wyłącznie z pojedynczych, nieoddziałujących cząsteczek wody",
      "V.2 Struktura krystaliczna"
    ],
    [
      "52] Jakie są właściwości ciał metalicznych? (zaznacz wszystkie poprawne)",
      [
        "Dobrze przewodzą ciepło i prąd",
        "Są nieprzezroczyste, ponieważ elektrony mogą absorbować fotony o dowolnej energii"
      ],
      "Są idealnie przezroczyste w całym zakresie widzialnym i nie przewodzą prądu",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "53] Podaj przykłady ciał metalicznych: (zaznacz wszystkie poprawne)",
      [
        "Li",
        "Na",
        "K",
        "Ag",
        "Cu"
      ],
      "Diament i krzemionka (szkło)",
      "",
      "",
      "V.2 Struktura krystaliczna"
    ],
    [
      "54] Jaka jest różnica między monokryształami a polikryształami?",
      "Monokryształ to jednolita sieć krystaliczna w całej objętości próbki, natomiast polikryształ składa się z wielu drobnych ziaren (monokryształów) o różnych orientacjach",
      "Monokryształ jest zawsze cieczą, a polikryształ zawsze gazem",
      "Polikryształ nie ma żadnej struktury krystalicznej ani komórek elementarnych",
      "Monokryształ występuje wyłącznie w temperaturze powyżej 1000 °C",
      "V.2 Struktura krystaliczna"
    ],
    [
      "55] Jaka metoda służy do badania struktury krystalicznej?",
      "Krystalografia rentgenowska (dyfrakcja promieniowania X na sieci krystalicznej)",
      "Termometria rtęciowa",
      "Pomiar masy spoczynkowej fotonu w próżni",
      "Pomiar odległości Ziemia–Księżyc za pomocą dalmierza",
      "V.2 Struktura krystaliczna"
    ],
[
      "56] Wybierz wszystkie opcje, które wyjaśniają przewodnictwo elektryczne metali: (zaznacz wszystkie poprawne)",
      [
        "Elektrony walencyjne są słabo związane z jądrem i tworzą gaz elektronowy",
        "Elektrony poruszają się swobodnie w obszarze między jonami sieci krystalicznej",
        "Występuje duża koncentracja swobodnych elektronów"
      ],
      "Elektrony walencyjne są na stałe uwięzione w kierunkowych wiązaniach kowalencyjnych jak w diamencie",
      "",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "57] Co składa się na mechanizm przewodnictwa elektrycznego w metalach? (zaznacz wszystkie poprawne)",
      [
        "Chaotyczny ruch termiczny elektronów",
        "Ruch w polu elektrycznym – ruch pod wpływem przyłożonego pola daje wypadkowy przepływ prądu (źródło przewodnictwa)"
      ],
      "Brak jakiegokolwiek ruchu elektronów dopóki nie przyłoży się pola magnetycznego",
      "Przepływ wyłącznie dodatnich protonów sieci krystalicznej",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "58] Co to jest półprzewodnik?",
      "Materiał o przewodnictwie elektrycznym pośrednim między przewodnikiem (metalem) a izolatorem, w którym pasmo walencyjne i pasmo przewodnictwa rozdziela stosunkowo wąska przerwa energetyczna E_g (a przewodnictwo rośnie ze wzrostem temperatury)",
      "Materiał, w którym pasmo walencyjne i pasmo przewodnictwa całkowicie się pokrywają w temperaturze 0 K",
      "Materiał o nieskończenie dużej przerwie energetycznej, który nigdy nie przewodzi prądu w żadnej temperaturze",
      "Zestaw nieoddziałujących atomów gazu szlachetnego w próżni",
      "V.3 Półprzewodniki"
    ],
    [
      "59] Dlaczego półprzewodniki gorzej przewodzą prąd niż metale? (zaznacz wszystkie poprawne)",
      [
        "Koncentracja nośników ładunku jest mniejsza niż w metalach",
        "Występują pasma i przerwy energetyczne (elektrony muszą pokonać przerwę energetyczną E_g)"
      ],
      "W półprzewodnikach nie występują żadne elektrony walencyjne",
      "W półprzewodnikach przyłożenie napięcia zawsze zmniejsza liczbę nośników do zera",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "60] Co opisuje teoria pasmowa ciała stałego? (zaznacz wszystkie poprawne)",
      [
        "Pasma energetyczne – ciągłe (prawie ciągłe) przedziały energii dozwolone dla elektronów",
        "Przerwy energetyczne – obszary energii zabronionej dla elektronów",
        "Powstaje wskutek nakładania się funkcji falowych bardzo wielu zbliżonych do siebie atomów w sieci"
      ],
      "Opisuje wyłącznie izolowany pojedynczy atom wodoru bez sąsiednich atomów",
      "",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "61] Której kombinacji funkcji falowych dwóch zbliżonych atomów odpowiada niższa energia?",
      "Funkcji symetrycznej (Ψ_A + Ψ_B) – odpowiada jej niższa energia niż funkcji antysymetrycznej (Ψ_A − Ψ_B)",
      "Funkcji antysymetrycznej (Ψ_A − Ψ_B) – ma ona zawsze niższą energię od symetrycznej",
      "Obie funkcje (Ψ_A + Ψ_B) oraz (Ψ_A − Ψ_B) mają identyczną energię",
      "Funkcji zerowej (Ψ_A = Ψ_B = 0)",
      "V.3 Półprzewodniki"
    ],
    [
      "62] Co dzieje się z pasmem przewodnictwa i pasmem walencyjnym w metalu? (zaznacz wszystkie poprawne)",
      [
        "Pasmo przewodnictwa i pasmo walencyjne pokrywają się (przekrywają)",
        "Elektrony mogą poruszać się swobodnie, również pod wpływem zewnętrznego pola elektrycznego"
      ],
      "Rozdziela je bardzo szeroka przerwa energetyczna E_g, uniemożliwiająca przepływ prądu",
      "Pasmo walencyjne jest całkowicie puste w temperaturze 0 K",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "63] Co to jest rozkład Fermiego–Diraca?",
      "Funkcja określająca prawdopodobieństwo obsadzenia stanu kwantowego o energii E przez elektron w temperaturze T: F_FD(E) = [[1|exp((E − E_F)/(kT)) + 1]]",
      "Wzór na długość fali de Broglie'a swobodnego fotonu w próżni",
      "Rozkład temperatur wewnątrz lampy rentgenowskiej podczas hamowania elektronów",
      "Zasada zachowania pędu podczas zderzenia sprężystego",
      "V.3 Półprzewodniki"
    ],
    [
      "64] Co dzieje się z elektronami w paśmie walencyjnym i pasmem przewodnictwa w półprzewodnikach? (zaznacz wszystkie poprawne)",
      [
        "Elektrony w paśmie walencyjnym nie są swobodne, bo tworzą wiązania kowalencyjne",
        "W temperaturze T > 0 K elektrony z pasma walencyjnego mają szansę przejść do pasma przewodnictwa"
      ],
      "Pasmo przewodnictwa i walencyjne całkowicie się pokrywają jak w metalu",
      "Elektrony nigdy nie mogą przejść z pasma walencyjnego do pasma przewodnictwa",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "65] Co dzieje się z półprzewodnikiem, gdy rośnie temperatura (T > 0 K)?",
      "Lepiej przewodzi prąd (przewodnictwo rośnie wraz z temperaturą, ponieważ więcej elektronów przechodzi do pasma przewodnictwa)",
      "Staje się idealnym izolatorem o zerowym przewodnictwie",
      "Jego przerwa energetyczna rośnie do nieskończoności",
      "Znikają wszystkie dziury i elektrony swobodne",
      "V.3 Półprzewodniki"
    ],
    [
      "66] Co charakteryzuje pasma energetyczne w izolatorach?",
      "Mają bardzo dużą przerwę energetyczną E_g – pasmo przewodnictwa jest puste, brak przewodnictwa",
      "Pasmo walencyjne i pasmo przewodnictwa nakładają się na siebie",
      "Przerwa energetyczna E_g wynosi dokładnie zero",
      "Pasmo przewodnictwa jest całkowicie wypełnione elektronami w 0 K",
      "V.3 Półprzewodniki"
    ],
    [
      "67] Co jest nośnikami ładunku w półprzewodnikach?",
      "Elektrony i dziury",
      "Wyłącznie dodatnie protony sieci krystalicznej",
      "Wyłącznie bezmasowe fotony",
      "Wyłącznie obojętne neutrony",
      "V.3 Półprzewodniki"
    ],
    [
      "68] Jakie potencjalne nośniki ładunku wskazuje się dla struktury pasmowej półprzewodników i izolatorów?",
      "Elektrony i dziury (choć w izolatorach z powodu bardzo dużej przerwy E_g pasmo przewodnictwa pozostaje puste)",
      "Wyłącznie pozytony i neutrina",
      "Wyłącznie atomy helu",
      "Wyłącznie kwanty promieniowania X",
      "V.3 Półprzewodniki"
    ],
    [
      "69] Jaki wzór wyraża prawdopodobieństwo obsadzenia stanu o energii E w rozkładzie Fermiego–Diraca F_FD(E)?",
      "F_FD(E) = [[1|exp([[E − E_F|kT]]) + 1]]",
      "F_FD(E) = [[1|exp([[E − E_F|kT]]) − 1]]",
      "F_FD(E) = exp([[E − E_F|kT]]) + 1",
      "F_FD(E) = [[E − E_F|kT]]",
      "V.3 Półprzewodniki"
    ],
    [
      "70] Co dzieje się z obsadzeniem stanów energetycznych w temperaturze T = 0 K?",
      "Układ układa się w najniższym możliwym stanie energetycznym – wszystkie stany poniżej E_F są zajęte, a wszystkie powyżej E_F są wolne",
      "Wszystkie stany powyżej E_F są zajęte, a stany poniżej E_F są całkowicie puste",
      "Każdy stan energetyczny od 0 do ∞ jest zajęty dokładnie w 50%",
      "Elektrony przeskakują masowo do pasma przewodnictwa dzięki drganiom cieplnym",
      "V.3 Półprzewodniki"
    ],
    [
      "71] Czym jest energia Fermiego (E_F)?",
      "Najwyższą energią obsadzonego stanu w temperaturze T = 0 K",
      "Energią potrzebną do wybicia protonu z jądra atomowego",
      "Minimalną energią fotonu w zjawisku kreacji par",
      "Energią wiązania cząsteczki wody w lodzie",
      "V.3 Półprzewodniki"
    ],
    [
      "72] Gdzie leży poziom Fermiego E_F w izolatorach?",
      "Wewnątrz przerwy energetycznej",
      "Wewnątrz pasma przewodnictwa",
      "Poniżej wszystkich powłok wewnętrznych atomu",
      "W izolatorach nie definiuje się energii Fermiego",
      "V.3 Półprzewodniki"
    ],
    [
      "73] Gdzie leży poziom Fermiego E_F w półprzewodnikach?",
      "Wewnątrz przerwy energetycznej",
      "Zawsze powyżej pasma przewodnictwa",
      "Wewnątrz pasma walencyjnego poniżej poziomu 1s",
      "Na zewnątrz kryształu w próżni",
      "V.3 Półprzewodniki"
    ],
    [
      "74] Gdzie leży poziom Fermiego E_F w metalach?",
      "Bezpośrednio wewnątrz pasma stanów dozwolonych (w obszarze nakładających się / częściowo zapełnionych pasm)",
      "W środku szerokiej przerwy zabronionej o szerokości 10 eV",
      "Wyłącznie poniżej najniższego stanu rdzenia atomowego",
      "W metalach poziom Fermiego zawsze wynosi 0 J",
      "V.3 Półprzewodniki"
    ],
    [
      "75] Co musi się stać, aby elektron z pasma walencyjnego półprzewodnika mógł się swobodnie poruszać i przewodzić prąd?",
      "Trzeba dostarczyć mu wystarczającą energię, żeby zerwać wiązanie kowalencyjne i przeskoczyć przez przerwę energetyczną do pasma przewodnictwa",
      "Trzeba obniżyć temperaturę kryształu do dokładnie 0 K",
      "Elektron musi oddać całą swoją energię i przejść do stanu 1s",
      "Trzeba zwiększyć szerokość przerwy energetycznej E_g do nieskończoności",
      "V.3 Półprzewodniki"
    ],
    [
      "76] Jakie są dwa główne rodzaje półprzewodników ze względu na czystość / obecność domieszek? (zaznacz wszystkie poprawne)",
      [
        "Samoistne",
        "Domieszkowe"
      ],
      "Nadprzewodzące typu III",
      "Amorficzno-jonowe",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "77] Jakie są cechy półprzewodnika samoistnego (np. czystego Si lub Ge)? (zaznacz wszystkie poprawne)",
      [
        "Struktura diamentu",
        "4 elektrony walencyjne tworzą wiązania kowalencyjne",
        "Słabe przewodnictwo"
      ],
      "Zawiera celowo wprowadzoną domieszkę pierwiastka z sąsiedniej grupy",
      "",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "78] Co charakteryzuje półprzewodnik domieszkowy?",
      "Zawiera celowo wprowadzoną domieszkę pierwiastka z sąsiedniej grupy układu okresowego (co zwiększa koncentrację elektronów lub dziur)",
      "Jest całkowicie pozbawiony jakichkolwiek innych atomów poza jednym pierwiastkiem",
      "Nie posiada żadnych wiązań kowalencyjnych w sieci krystalicznej",
      "Przewodzi prąd wyłącznie w temperaturze 0 K",
      "V.3 Półprzewodniki"
    ],
    [
      "79] Jaka jest różnica między półprzewodnikami typu n i typu p? (zaznacz wszystkie poprawne)",
      [
        "W półprzewodniku typu n nośnikami większościowymi są elektrony",
        "W półprzewodniku typu p nośnikami większościowymi są dziury"
      ],
      "W półprzewodniku typu n nie ma żadnych elektronów, a w typu p nie ma żadnych atomów sieci",
      "W półprzewodniku typu p nośnikami większościowymi są neutrony",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "80] Co dzieje się w niespolaryzowanym złączu p–n (bez przyłożonego napięcia)? (zaznacz wszystkie poprawne)",
      [
        "Zachodzi dyfuzja nośników większościowych (elektronów z obszaru n i dziur z obszaru p) przez złącze",
        "Dziury rekombinują z elektronami, tworząc warstwę zubożoną (bez ruchomych nośników) z nieruchomymi jonami sieci oraz barierę potencjału hamującą dalszą dyfuzję"
      ],
      "Powstaje natychmiast wielki prąd przewodzenia bez udziału dyfuzji ani rekombinacji",
      "",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "81] Co charakteryzuje warstwę zubożoną w złączu p–n?",
      "Brak ruchomych nośników ładunku (po rekombinacji) oraz obecność nieruchomych jonów sieci wytwarzających pole elektryczne / barierę potencjału",
      "Bardzo wysoka koncentracja swobodnych elektronów i dziur poruszających się bez oporu",
      "Występowanie wyłącznie w temperaturze zera bezwzględnego w czystych metalach",
      "Całkowity zanik sił elektrostatycznych między jonami sieci",
      "V.3 Półprzewodniki"
    ],
    [
      "82] Co dzieje się w złączu p–n przy polaryzacji w kierunku przewodzenia?",
      "Dziury są wypychane z obszaru p i wstrzykiwane w obszar n, a elektrony z obszaru n w obszar p – warstwa zubożona zwęża się, maleje bariera potencjału i ładunki płyną swobodnie",
      "Warstwa zubożona maksymalnie się poszerza, a bariera potencjału rośnie, blokując prąd",
      "Znikają wszystkie dziury i elektrony w obu obszarach p oraz n",
      "Złącze zamienia się w idealny izolator dla dowolnego napięcia",
      "V.3 Półprzewodniki"
    ],
    [
      "83] Co dzieje się w złączu p–n przy polaryzacji w kierunku zaporowym?",
      "Warstwa zubożona poszerza się, rośnie bariera potencjału, nośniki mniejszościowe są wciągane w głąb złącza, a może płynąć tylko mały wsteczny prąd unoszenia",
      "Warstwa zubożona zanika całkowicie i płynie bardzo duży prąd większościowy",
      "Elektrony z obszaru p przeskakują do obszaru n, zwiększając przewodnictwo złącza",
      "Bariera potencjału spada do zera",
      "V.3 Półprzewodniki"
    ],
    [
      "84] Jak wygląda charakterystyka prądowo-napięciowa zwykłej diody (złącza p–n) i do czego się ją stosuje? (zaznacz wszystkie poprawne)",
      [
        "Prąd płynie praktycznie tylko w jednym kierunku zgodnie ze wzorem I = I₀(e^(eV/kT) − 1), a przy polaryzacji wstecznej płynie tylko mały prąd wsteczny",
        "Stosuje się ją m.in. w prostownikach (np. mostku prostowniczym)"
      ],
      "Prąd płynie identycznie w obie strony niezależnie od znaku napięcia V",
      "Stosuje się ją wyłącznie jako źródło światła laserowego w podczerwieni",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "85] Co charakteryzuje diodę Zenera oraz jakie jest jej zastosowanie? (zaznacz wszystkie poprawne)",
      [
        "Przy wysokiej polaryzacji wstecznej zachodzi w niej przebicie Zenera lub lawinowa multiplikacja nośników",
        "Stosuje się ją do regulacji napięcia (np. w źródłach napięciowych)"
      ],
      "Przy polaryzacji wstecznej nigdy nie dochodzi w niej do przebicia",
      "Służy wyłącznie do chłodzenia próbek w mikroskopie tunelowym STM",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "86] Jak zbudowany jest tranzystor bipolarny (np. typu n–p–n) i z czego wynika relacja prądów I_E ≈ I_C? (zaznacz wszystkie poprawne)",
      [
        "Składa się z dwóch diod n–p złączonych „plecami” (obszary: Emiter, Baza, Kolektor)",
        "Baza (B) jest bardzo wąska, dzięki czemu prawie cały prąd wpadający w emiter wychodzi kolektorem (I_E ≈ I_C)"
      ],
      "Baza jest bardzo szeroka i pochłania 100% prądu emitera, więc I_C = 0",
      "Tranzystor bipolarny składa się z jednego jednorodnego kawałka izolatora",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "87] Jak działa tranzystor bipolarny jako wzmacniacz napięciowy oraz jako wzmacniacz prądowy? (zaznacz wszystkie poprawne)",
      [
        "Jako wzmacniacz napięciowy: napięcie na wyjściu jest sterowane napięciem wejściowym, a poziom wzmocnienia zależy od względnych wielkości napięć na źródłach",
        "Jako wzmacniacz prądowy: mały prąd wpływający do bazy steruje dużym prądem między emiterem a kolektorem (EC)"
      ],
      "Jako wzmacniacz prądowy: duży prąd kolektora jest całkowicie odcięty przez zerowy prąd emitera",
      "Tranzystor bipolarny nie może pełnić funkcji wzmacniacza ani prądowego, ani napięciowego",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "88] Na czym polega zasada działania ogniwa fotowoltaicznego? (zaznacz wszystkie poprawne)",
      [
        "Padający foton przenosi elektron z pasma walencyjnego do pasma przewodzenia, generując parę elektron–dziura",
        "Wewnętrzne pole elektryczne złącza p–n rozdziela elektrony (do obszaru n) i dziury (do obszaru p), wywołując przepływ prądu w obwodzie zewnętrznym"
      ],
      "Ogniwo fotowoltaiczne zamienia energię elektryczną w promieniowanie rentgenowskie",
      "Działanie ogniwa polega na chłodzeniu półprzewodnika poniżej 0 K bez udziału światła",
      "",
      "V.3 Półprzewodniki"
    ],
    [
      "89] Dlaczego stosuje się wielowarstwowe ogniwa fotowoltaiczne (np. z warstwami o różnej przerwie energetycznej E_g)?",
      "Różne warstwy (np. o wysokiej i niskiej przerwie E_g) pochłaniają różne zakresy długości fal widma słonecznego, co zwiększa sprawność konwersji światła na prąd",
      "Aby całkowicie zablokować dopływ światła słonecznego do złącza p–n",
      "Aby zamienić półprzewodnik w zwykły metal o zerowej przerwie energetycznej",
      "Wyłącznie po to, aby zmniejszyć prąd wyjściowy do zera",
      "V.3 Półprzewodniki"
    ],[
      "90] Na czym polega zjawisko nadprzewodnictwa? (zaznacz wszystkie poprawne)",
      [
        "Na spadku oporu elektrycznego do zera w pewnej (niskiej) temperaturze krytycznej T_C",
        "Na wypychaniu pola magnetycznego z wnętrza nadprzewodnika (efekt Meissnera) – jest idealnym diamagnetykiem o podatności magnetycznej χ = −1"
      ],
      "Na gwałtownym wzroście oporu elektrycznego do nieskończoności poniżej temperatury T_C",
      "Na przyciąganiu silnego pola magnetycznego do wnętrza materiału (χ = +1000)",
      "",
      "V.4 Nadprzewodniki"
    ],
    [
      "91] Jak zewnętrzne pole magnetyczne wpływa na zjawisko nadprzewodnictwa?",
      "Zjawisko jest czułe na zewnętrzne pole magnetyczne: powyżej pola krytycznego B_c (H_c) pole wnika do wnętrza materiału i nadprzewodnictwo zanika",
      "Zewnętrzne pole magnetyczne w ogóle nie wpływa na nadprzewodnik, niezależnie od jego wartości",
      "Im silniejsze zewnętrzne pole magnetyczne, tym wyższa temperatura krytyczna T_C",
      "Zewnętrzne pole magnetyczne zamienia nadprzewodnik w izolator o nieskończonej przerwie energetycznej",
      "V.4 Nadprzewodniki"
    ],
    [
      "92] Co charakteryzuje nadprzewodniki I rodzaju? (zaznacz wszystkie poprawne)",
      [
        "Pole magnetyczne jest wypychane z ich wnętrza dla pól mniejszych od pola krytycznego H_c",
        "Następuje gwałtowna utrata nadprzewodnictwa po przekroczeniu pola krytycznego H_c"
      ],
      "Mają dwa pola krytyczne H_c1 oraz H_c2 i przechodzą w stan wirowy z worteksami",
      "Wytrzymują bez utraty nadprzewodnictwa pola magnetyczne rzędu 100 T",
      "",
      "V.4 Nadprzewodniki"
    ],
    [
      "93] Co charakteryzuje nadprzewodniki II rodzaju? (zaznacz wszystkie poprawne)",
      [
        "Mają dwa pola krytyczne: H_c1 oraz H_c2 (przy czym H_c2 może być bardzo duże, rzędu ~100 T)",
        "Poniżej H_c1 pole jest całkowicie wypychane (stan nadprzewodzący / Meissnera)",
        "Między H_c1 a H_c2 materiał wchodzi w stan mieszany (wirowy / vortex state) – pole wnika w postaci pojedynczych worteksów, a strumień jest skwantowany: Φ = nΦ₀ = [[nh|2e]]"
      ],
      "Po przekroczeniu pierwszego pola H_c1 nadprzewodnictwo natychmiast i całkowicie zanika w całej objętości",
      "",
      "",
      "V.4 Nadprzewodniki"
    ],
    [
      "94] Czym głównie różnią się nadprzewodniki I oraz II rodzaju?",
      "Sposobem reagowania na zewnętrzne pole magnetyczne (nadprzewodnik I rodzaju ma jedno pole krytyczne H_c i gwałtownie traci nadprzewodnictwo, a II rodzaju ma dwa pola H_c1, H_c2 i stan mieszany z worteksami między nimi)",
      "Tym, że nadprzewodniki I rodzaju przewodzą prąd z dużym oporem, a II rodzaju mają zerowy opór",
      "Tym, że w nadprzewodnikach I rodzaju nie występuje efekt Meissnera",
      "Tym, że nadprzewodniki II rodzaju działają wyłącznie w temperaturze powyżej 1000 K",
      "V.4 Nadprzewodniki"
    ],
    [
      "95] Jakie są główne zastosowania nadprzewodników? (zaznacz wszystkie poprawne)",
      [
        "Przesył prądu elektrycznego (bez strat oporowych)",
        "Magnesy nadprzewodzące",
        "Rezonans magnetyczny (MRI)"
      ],
      "Budowa żarników w tradycyjnych żarówkach oporowych",
      "",
      "",
      "V.4 Nadprzewodniki"
    ]
  ],
"Elementy fizyki jądrowej": [
    // --- VI.1 Budowa jądra atomowego ---
    [
      "1] Co to jest izotop?",
      "Nuklidy tego samego pierwiastka (o tej samej liczbie protonów Z), różniące się liczbą neutronów N (oraz liczbą masową A)",
      "Nuklidy różnych pierwiastków o tej samej liczbie neutronów N",
      "Nuklidy o tej samej liczbie masowej A, ale różnej liczbie protonów Z",
      "Cząstki elementarne pozbawione masy spoczynkowej",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "2] Co to jest izoton?",
      "Nuklidy o tej samej liczbie neutronów N (lecz różnej liczbie protonów Z)",
      "Nuklidy o tej samej liczbie protonów Z",
      "Nuklidy o tej samej liczbie masowej A",
      "Atomy o identycznej liczbie elektronów walencyjnych i protonów",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "3] Co to jest izobar?",
      "Nuklidy o tej samej liczbie masowej A (lecz różnej liczbie protonów Z i neutronów N)",
      "Nuklidy o tej samej liczbie neutronów N",
      "Nuklidy o tej samej liczbie protonów Z",
      "Jądra atomowe pozbawione neutronów",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "4] Czym jest liczba Z?",
      "Liczbą atomową (liczbą protonów w jądrze atomowym)",
      "Liczbą neutronów w jądrze atomowym",
      "Liczbą masową (sumą protonów i neutronów)",
      "Ładunkiem elektrycznym wyrażonym w kulombach",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "5] Czym jest liczba N?",
      "Liczbą neutronów w jądrze atomowym",
      "Liczbą protonów w jądrze atomowym",
      "Sumą protonów i neutronów w jądrze",
      "Liczbą powłok elektronowych atomu",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "6] Czym jest liczba A?",
      "Liczbą masową (łączną liczbą nukleonów w jądrze: A = Z + N, czyli protony + neutrony)",
      "Liczbą samych protonów w jądrze",
      "Liczbą samych neutronów w jądrze",
      "Energią wiązania jądra w megaelektronowoltach",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "7] Co to jest nuklid?",
      "Każde jądro atomowe o ściśle określonej liczbie protonów Z i liczbie neutronów N",
      "Wyłącznie promieniotwórczy izotop uranu",
      "Dowolny swobodny elektron w paśmie przewodnictwa",
      "Cząstka złożona z jednego kwarku i jednego leptonu",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "8] Który zestaw przedstawia przykład izotopów?",
      "¹²₆C, ¹³₆C, ¹⁴₆C, ¹⁵₆C (ta sama liczba Z = 6, różna liczba neutronów N)",
      "¹⁴₆C, ¹⁵₇N, ¹⁶₈O (ta sama liczba neutronów N = 8)",
      "¹⁶₆C, ¹⁶₇N, ¹⁶₈O, ¹⁶₉F (ta sama liczba masowa A = 16)",
      "¹₁H, ⁴₂He, ¹²₆C, ⁵⁶₂₆Fe",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "9] Który zestaw przedstawia przykład izotonów?",
      "¹⁴₆C, ¹⁵₇N, ¹⁶₈O (ta sama liczba neutronów N = 8)",
      "¹²₆C, ¹³₆C, ¹⁴₆C, ¹⁵₆C (ta sama liczba protonów Z = 6)",
      "¹⁶₆C, ¹⁶₇N, ¹⁶₈O, ¹⁶₉F (ta sama liczba masowa A = 16)",
      "²¹H, ³₁H, ⁴₂He",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "10] Który zestaw przedstawia przykład izobarów?",
      "¹⁶₆C, ¹⁶₇N, ¹⁶₈O, ¹⁶₉F (ta sama liczba masowa A = 16)",
      "¹²₆C, ¹³₆C, ¹⁴₆C, ¹⁵₆C (ta sama liczba protonów Z = 6)",
      "¹⁴₆C, ¹⁵₇N, ¹⁶₈O (ta sama liczba neutronów N = 8)",
      "²³⁵₉₂U, ²³⁸₉₂U, ²³⁹₉₄Pu",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "11] Jaki wzór definiuje magneton jądrowy μ_N (jednostkę jądrowego momentu magnetycznego)?",
      "μ_N = [[eℏ|2m_p]]",
      "μ_N = [[eℏ|2m_e]]",
      "μ_N = [[2m_p|eℏ]]",
      "μ_N = [[h|2e]]",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "12] Jakie właściwości charakteryzują neutron? (zaznacz wszystkie poprawne)",
      [
        "Ma niezerowy moment magnetyczny (skierowany przeciwnie do spinu)",
        "Jest obojętny elektrycznie",
        "Jego moment magnetyczny jest znacznie mniejszy niż moment magnetyczny elektronu"
      ],
      "Ma dodatni ładunek elektryczny równy +e",
      "",
      "",
      "VI.1 Budowa jądra atomowego"
    ],
    [
      "13] Jakie właściwości charakteryzują proton? (zaznacz wszystkie poprawne)",
      [
        "Ma moment magnetyczny równoległy do spinu",
        "Ma mniejszą energię spoczynkową (masę) niż neutron"
      ],
      "Jest obojętny elektrycznie",
      "Ma znacznie większy moment magnetyczny niż elektron",
      "",
      "VI.1 Budowa jądra atomowego"
    ],

    // --- VI.2 Stabilność jąder atomowych ---
    [
      "14] Co to jest ścieżka stabilności jąder atomowych i jakie reguły ją opisują? (zaznacz wszystkie poprawne)",
      [
        "Pasmo trwałych nuklidów na wykresie liczby neutronów N od liczby protonów Z: dla A ≤ 40 preferowane jest N ≈ Z, a dla A > 40 preferowane jest N > Z",
        "Dla Z > 83 brak stabilnych nuklidów (z powodu odpychania kulombowskiego), najcięższym stabilnym nuklidem jest ²⁰⁹Bi, a większość stabilnych nuklidów jest parzysto-parzysta (tylko 4 to nieparzysto-nieparzyste: ²H, ⁶Li, ¹⁰Be, ¹⁴N)"
      ],
      "Zbiór wszystkich jąder, które rozpadają się wyłącznie na fotony X",
      "",
      "",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "15] Jak rozpadają się nuklidy z nadmiarem neutronów (powyżej ścieżki stabilności)?",
      "Ulegają rozpadowi β⁻",
      "Ulegają rozpadowi β⁺",
      "Są zawsze absolutnie stabilne dla dowolnego A",
      "Rozpadają się wyłącznie poprzez fotodezintegrację",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "16] Jak rozpadają się nuklidy z niedoborem neutronów (poniżej ścieżki stabilności)?",
      "Ulegają rozpadowi β⁺",
      "Ulegają rozpadowi β⁻",
      "Mają zawsze parzystą liczbę neutronów i protonów",
      "Przechodzą w stan nadprzewodzący",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "17] Jakim procesom mogą ulegać ciężkie nuklidy? (zaznacz wszystkie poprawne)",
      [
        "Rozpadowi α",
        "Rozszczepieniu"
      ],
      "Wyłącznie wiązaniu kowalencyjnemu",
      "",
      "",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "18] Co to są stabilne nuklidy?",
      "Jądra atomowe (określone przez Z i N), które nie ulegają samorzutnym rozpadom promieniotwórczym",
      "Jądra atomowe, które rozpadają się natychmiast po powstaniu",
      "Bezmasowe kwanty promieniowania elektromagnetycznego",
      "Elektrony znajdujące się na poziomie Fermiego E_F",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "19] Co się dzieje z energią wiązania na nukleon (B/A) dla małych liczb masowych A?",
      "Następuje jej gwałtowny wzrost wraz ze wzrostem A",
      "Spada gwałtownie do zera dla A = 4",
      "Pozostaje całkowicie stała i równa dokładnie 100 MeV",
      "Przyjmuje wartości ujemne",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "20] Co to jest energia wiązania jądra atomowego?",
      "Energia, którą należy dostarczyć, aby rozbić jądro na pojedyncze, swobodne nukleony (lub energia wydzielana przy utworzeniu jądra z wolnych nukleonów)",
      "Energia kinetyczna elektronów walencyjnych w metalu w temperaturze T = 0 K",
      "Minimalna energia fotonu potrzebna do wywołania zjawiska fotoelektrycznego",
      "Praca potrzebna do przesunięcia ładunku wzdłuż powierzchni ekwipotencjalnej",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "21] Co widać na wykresie energii wiązania na nukleon (B/A) dla jąder parzysto-parzystych?",
      "Występują dla nich ostre piki (gwałtowny wzrost / wyraźnie wyższa energia wiązania na nukleon względem sąsiednich jąder)",
      "Występują głębokie minima oznaczające natychmiastowy rozpad",
      "Nie ma żadnej różnicy względem jąder nieparzysto-nieparzystych",
      "Energia wiązania na nukleon wynosi dla nich zawsze zero",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "22] Co to są jądra parzysto-parzyste?",
      "Jądra atomowe mające jednocześnie parzystą liczbę protonów Z oraz parzystą liczbę neutronów N",
      "Jądra atomowe mające tyle samo protonów co elektronów walencyjnych",
      "Jądra złożone wyłącznie z samych neutronów",
      "Jądra o nieparzystej liczbie masowej A",
      "VI.2 Stabilność jąder atomowych"
    ],
    [
      "23] Czym charakteryzują się ciężkie stabilne jądra (A > 40) pod względem proporcji nukleonów?",
      "Mają nadmiar neutronów (N > Z), ponieważ dodatnie protony silnie się odpychają kulombowsko",
      "Mają znaczny nadmiar protonów (Z >> N)",
      "Mają dokładnie tyle samo protonów co neutronów aż do Z = 120",
      "Nie zawierają w ogóle neutronów",
      "VI.2 Stabilność jąder atomowych"
    ],

    // --- VI.3 Rozpady promieniotwórcze ---
    [
      "24] Na czym polega prawo rozpadu promieniotwórczego?",
      "Liczba nierozpadłych jąder maleje wykładniczo w czasie: N(t) = N₀ · e^(−λt), gdzie λ to stała rozpadu (prawdopodobieństwo rozpadu pojedynczego jądra na 1 s)",
      "Liczba jąder rośnie liniowo z czasem: N(t) = N₀ + λt",
      "Wszystkie jądra w próbce rozpadają się jednocześnie dokładnie po czasie t₁/₂",
      "Liczba jąder zależy wyłącznie od temperatury otoczenia według prawa Wiensa",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "25] Czym jest wielkość R we wzorze R = (liczba rozpadów) / s = N(t)λ?",
      "Aktywnością promieniotwórczą (liczbą rozpadów zachodzących w jednostce czasu)",
      "Opornością elektryczną próbki promieniotwórczej",
      "Promieniem jądra atomowego wyrażonym w metrach",
      "Stałą gazową dla przemian jądrowych",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "26] Jaka jest jednostka aktywności promieniotwórczej R w układzie SI?",
      "Bekerel (1 Bq = 1 s⁻¹)",
      "Tesl (1 T)",
      "Siwert (1 Sv = 1 J/kg)",
      "Elektronowolt (1 eV)",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "27] Z czego składa się promieniowanie α, β⁻, β⁺ oraz γ? (zaznacz wszystkie poprawne)",
      [
        "Promieniowanie α to jądra helu-4 (⁴₂He²⁺)",
        "Promieniowanie β⁻ to elektrony, a β⁺ to pozytony",
        "Promieniowanie γ to wysokoenergetyczne fotony emitowane z jądra atomowego"
      ],
      "Promieniowanie γ to strumień ciężkich neutronów o ładunku +2e",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "28] Jaki jest związek między promieniowaniem gamma (γ) a promieniowaniem rentgenowskim (X)? (zaznacz wszystkie poprawne)",
      [
        "Są spokrewnione, ponieważ oba są falami elektromagnetycznymi (strumieniem fotonów)",
        "Różnią się źródłem pochodzenia (γ pochodzi z jądra atomowego, a X z przemian/hamowania elektronów)",
        "Ich zakresy energii i długości fal mogą częściowo na siebie nachodzić"
      ],
      "Promieniowanie γ ma masę spoczynkową równą masie protonu, a X jest bezmasowe",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "29] Jak wygląda przenikliwość promieniowania α, β i γ przez materiały osłonowe?",
      "α zatrzymuje już kartka papieru, β zatrzymuje warstwa pleksi/aluminium, a γ jest najbardziej przenikliwe i wymaga grubej warstwy ołowiu",
      "γ zatrzymuje kartka papieru, a α przenika przez gruby blok ołowiu",
      "Wszystkie trzy rodzaje promieniowania są zatrzymywane przez zwykłą kartkę papieru",
      "β jest bardziej przenikliwe od γ i wymaga kilku metrów ołowiu",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "30] Skąd biorą się rozpady promieniotwórcze i dlaczego zachodzą?",
      "Niektóre jądra atomowe są niestabilne (mają nadmiar energii) i samorzutnie przechodzą w bardziej stabilny, niższy energetycznie stan",
      "Jądra rozpadają się wyłącznie wtedy, gdy na atom świeci światło widzialne",
      "Rozpady wynikają z przyciągania grawitacyjnego między elektronami walencyjnymi",
      "Jądra rozpadają się, aby zwiększyć swoją całkowitą energię wewnętrzną",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "31] Jakie dwa główne oddziaływania ścierają się ze sobą wewnątrz jądra atomowego? (zaznacz wszystkie poprawne)",
      [
        "Oddziaływanie jądrowe silne — przyciąga nukleony (protony i neutrony), ale działa tylko na bardzo krótkim dystansie",
        "Oddziaływanie elektrostatyczne (kulombowskie) — dodatnie protony wzajemnie się odpychają, działa na większym zasięgu i rośnie wraz z liczbą protonów Z"
      ],
      "Oddziaływanie grawitacyjne jako dominująca siła utrzymująca kwarki w neutronie",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "32] Jak model studni potencjału łączy się z opisem jądra atomowego?",
      "Nukleony są uwięzione w jądrze dzięki krótkozasięgowym przyciągającym siłom jądrowym — można to wyobrazić jako studnię potencjału ze skwantowanymi poziomami energetycznymi",
      "Elektrony walencyjne poruszają się w studni potencjału o szerokości 1 metra poza atomem",
      "Studnia potencjału oznacza brak jakichkolwiek sił między protonami i neutronami",
      "Nukleony swobodnie opuszczają jądro bez pokonywania żadnej bariery",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "33] Jak tunelowanie kwantowe wiąże się z rozpadem α i od czego zależy jego prawdopodobieństwo? (zaznacz wszystkie poprawne)",
      [
        "Cząstka α może opuścić jądro, przenikając (tunelując) przez barierę potencjału w jądrze mimo energii niższej od szczytu bariery",
        "Prawdopodobieństwo tunelowania cząstki α silnie zależy od jej energii (oraz szerokości/wysokości bariery)"
      ],
      "Tunelowanie zachodzi tylko wtedy, gdy cząstka α ma energię większą niż 100 GeV",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "34] Dlaczego ciężkie jądra są niestabilne oraz gdzie w atomie znajduje się bariera potencjału dla cząstki α? (zaznacz wszystkie poprawne)",
      [
        "Ciężkie jądra są niestabilne z powodu silnego odpychania kulombowskiego protonów (dla Z > 83 brak stabilnych nuklidów)",
        "Bariera potencjału dla cząstki α znajduje się na granicy jądra atomowego"
      ],
      "Bariera potencjału dla cząstki α znajduje się dopiero na zewnętrznej powłoce walencyjnej atomu",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "35] Jakie są cechy rozpadu β? (zaznacz wszystkie poprawne)",
      [
        "Występują trzy rodzaje: β⁻ (emisja elektronu), β⁺ (emisja pozytonu) oraz wychwyt elektronu",
        "Jest przejawem oddziaływania słabego"
      ],
      "Polega na emisji jądra helu-4 (⁴₂He²⁺) przez oddziaływanie grawitacyjne",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "36] Na czym polega wychwyt elektronu?",
      "Elektrony z wewnętrznych powłok (głównie K i L) spędzają część czasu w obszarze jądra i mogą zostać wychwycone przez proton (p + e⁻ → n + ν_e)",
      "Swobodny pozyton z przestrzeni kosmicznej wybija wszystkie elektrony walencyjne atomu",
      "Jądro atomowe emituje jednocześnie dwa protony i dwa neutrony",
      "Elektron z pasma przewodnictwa zamienia się w foton promieniowania podczerwonego",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "37] Co to są neutrina i jakie mają właściwości? (zaznacz wszystkie poprawne)",
      [
        "Są ultralekkimi (prawie bezmasowymi), elektrycznie obojętnymi leptonami, które bardzo słabo oddziałują z materią",
        "Nie działa na nie oddziaływanie silne",
        "Są konieczne, aby w rozpadzie β spełnione były zasady zachowania (m.in. energii, pędu, momentu pędu i liczby leptonowej)"
      ],
      "Są ciężkimi składnikami jądra atomowego zbudowanymi z trzech kwarków",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "38] Czym różni się neutrino od neutronu?",
      "Neutron to ciężki barion (zbudowany z kwarków) wchodzący w skład jądra atomowego, natomiast neutrino to ultralekki lepton niewchodzący w skład atomów i niezwykle słabo oddziałujący z materią",
      "Neutron jest antycząstką neutrina",
      "Neutrino ma ładunek +1e, a neutron −1e",
      "Nie ma między nimi żadnej różnicy — to dwie nazwy tej samej cząstki",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "39] Jakie cząstki powstają (oprócz jądra potomnego) w rozpadzie β⁻, a jakie w rozpadzie β⁺? (zaznacz wszystkie poprawne)",
      [
        "W rozpadzie β⁻ powstaje elektron (e⁻) oraz antyneutrino elektronowe (ν̄_e)",
        "W rozpadzie β⁺ powstaje pozyton (e⁺) oraz neutrino elektronowe (ν_e)"
      ],
      "W rozpadzie β⁻ powstaje proton i cząstka α",
      "W rozpadzie β⁺ powstaje elektron i antyneutron",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "40] Jaki może być końcowy stan energetyczny jądra po rozpadzie α oraz jak jądro pozbywa się nadmiaru energii ze stanu wzbudzonego? (zaznacz wszystkie poprawne)",
      [
        "Końcowym stanem rozpadu α może być stan podstawowy albo stan wzbudzony jądra potomnego",
        "Jądro pozbywa się nadmiaru energii ze stanu wzbudzonego poprzez rozpad γ (emisję fotonu γ)"
      ],
      "Jądro ze stanu wzbudzonego zawsze pozbywa się energii wyłącznie przez emisję neutronu",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "41] Jakie są ogólne schematy reakcji rozpadów α, β⁻, β⁺, wychwytu elektronu oraz γ? (zaznacz wszystkie poprawne)",
      [
        "Rozpad α: ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂He",
        "Rozpad β⁻: ᴬ_Z X → ᴬ_{Z+1} Y + e⁻ + ν̄_e",
        "Rozpad β⁺: ᴬ_Z X → ᴬ_{Z−1} Y + e⁺ + ν_e  oraz wychwyt e⁻: ᴬ_Z X + e⁻ → ᴬ_{Z−1} Y + ν_e",
        "Rozpad γ: ᴬ_Z X* → ᴬ_Z X + γ"
      ],
      "Rozpad α: ᴬ_Z X → ᴬ_{Z+2} Y + ⁴₂He",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],
    [
      "42] Czy każdy stan wzbudzony jądra od razu ulega rozpadowi γ oraz jaka jest energia emitowanego fotonu γ? (zaznacz wszystkie poprawne)",
      [
        "Nie każdy stan wzbudzony rozpada się natychmiast — istnieją długożyciowe stany wzbudzone (izomery jądrowe)",
        "Energia emitowanego fotonu γ jest równa różnicy energii poziomów jądrowych: hν = E₂ − E₁"
      ],
      "Każdy stan wzbudzony rozpada się w czasie dokładnie 0 s, emitując foton o energii hν = E₂ + E₁",
      "",
      "",
      "VI.3 Rozpady promieniotwórcze"
    ],

    // --- VI.4 Reakcje jądrowe ---
    [
      "43] Co to jest jądro złożone?",
      "Przejściowy układ powstający na skutek wniknięcia (uderzenia) cząstki w jądro tarczowe, który następnie rozpada się na różne możliwe sposoby",
      "Cząsteczka chemiczna złożona z dwóch atomów wodoru i atomu tlenu",
      "Stabilne jądro o liczbie atomowej Z > 120",
      "Zbiór swobodnych elektronów w metalu",
      "VI.4 Reakcje jądrowe"
    ],
    [
      "44] Co to jest transmutacja jądrowa?",
      "Przemiana jednego pierwiastka (jądra atomowego) w inny pod wpływem bombardowania jądra energetycznymi cząstkami",
      "Przejście elektronu między dwiema powłokami w tym samym atomie bez zmiany jądra",
      "Zmiana stanu skupienia wody z ciekłego w gazowy",
      "Zjawisko zaniku oporu elektrycznego w niskiej temperaturze",
      "VI.4 Reakcje jądrowe"
    ],
    [
      "45] Co to jest fotodezintegracja oraz na czym polega wychwyt radiacyjny (p lub n)? (zaznacz wszystkie poprawne)",
      [
        "Fotodezintegracja to rozbicie jądra atomowego za pomocą wysokoenergetycznego fotonu γ, np. ²H(γ, n)¹H",
        "Wychwyt radiacyjny polega na pochłonięciu protonu lub neutronu przez jądro z jednoczesną emisją fotonu γ, np. ⁹₄Be(p, γ)¹⁰₅B lub ¹⁶₈O(n, γ)¹⁷₈O"
      ],
      "Fotodezintegracja to emisja cząstki α przez atom pod wpływem pola magnetycznego",
      "",
      "",
      "VI.4 Reakcje jądrowe"
    ],
    [
      "46] Co oznacza skrótowy zapis reakcji jądrowej ¹⁴N(α, p)¹⁷O?",
      "Jądro azotu ¹⁴N zostało zbombardowane cząstką α, w wyniku czego powstało jądro tlenu ¹⁷O oraz został wyemitowany proton p (α + ¹⁴₇N → p + ¹⁷₈O)",
      "Jądro azotu ¹⁴N rozpadło się samorzutnie na tlen ¹⁷O bez udziału innych cząstek",
      "W jądro azotu strzelano jednocześnie cząstkami α i protonami",
      "Jądro tlenu ¹⁷O pochłonęło proton i zamieniło się w azot ¹⁴N",
      "VI.4 Reakcje jądrowe"
    ],

    // --- VI.5 Reakcje rozszczepienia ---
    [
      "47] Dla jakich jąder zachodzi reakcja rozszczepienia?",
      "Dla bardzo ciężkich jąder atomowych (np. ²³⁵U, ²³⁹Pu)",
      "Wyłącznie dla najlżejszych izotopów wodoru (¹H i ²H)",
      "Dla wszystkich stabilnych nuklidów poniżej A = 40",
      "Dla pojedynczych elektronów i neutrin",
      "VI.5 Reakcje rozszczepienia"
    ],
    [
      "48] Jakie są główne cechy reakcji rozszczepienia jąder? (zaznacz wszystkie poprawne)",
      [
        "Istnieje wiele możliwych ścieżek rozszczepienia, a jądro rozpada się zwykle na dwa nierówne fragmenty",
        "Rozszczepienie samoistne jest mało prawdopodobne",
        "Rozszczepienie wymuszone zachodzi najczęściej po oddziaływaniu z neutronem"
      ],
      "Jądro dzieli się zawsze na dwa identyczne jądra wodoru",
      "",
      "",
      "VI.5 Reakcje rozszczepienia"
    ],
    [
      "49] Dlaczego przy reakcji rozszczepienia może zajść reakcja łańcuchowa?",
      "Fragmenty rozszczepienia są bogate w neutrony i następuje natychmiastowa emisja nadmiarowych neutronów, które mogą wywoływać kolejne rozszczepienia",
      "Podczas rozszczepienia powstają fotony podczerwone rozbijające kolejne jądra",
      "Każde rozszczepienie pochłania wszystkie neutrony z otoczenia bez emisji nowych",
      "Fragmenty rozszczepienia łączą się z powrotem w jedno cięższe jądro",
      "VI.5 Reakcje rozszczepienia"
    ],
    [
      "50] Co to jest masa krytyczna?",
      "Minimalna masa materiału rozszczepialnego (o określonym kształcie/gęstości), przy której liczba neutronów wywołujących kolejne rozszczepienia równoważy ich ucieczkę i pochłanianie — umożliwiając podtrzymanie reakcji łańcuchowej",
      "Maksymalna masa pojedynczego protonu w spoczynku",
      "Masa ołowiu potrzebna do zatrzymania promieniowania α",
      "Masa paliwa zużywana przez elektrownię węglową w ciągu jednej sekundy",
      "VI.5 Reakcje rozszczepienia"
    ],
    [
      "51] Czym są neutrony termiczne i dlaczego są ważne w reaktorach? (zaznacz wszystkie poprawne)",
      [
        "To neutrony znajdujące się w równowadze termodynamicznej z otoczeniem o temperaturze bliskiej pokojowej",
        "Spędzają dłuższy czas w pobliżu jądra",
        "Mają znacznie większe prawdopodobieństwo wywołania rozszczepienia (np. ²³⁵U)"
      ],
      "To neutrony poruszające się z prędkością równą prędkości światła c",
      "",
      "",
      "VI.5 Reakcje rozszczepienia"
    ],

    // --- VI.6 Reaktory jądrowe ---
    [
      "52] Jakie są podstawowe elementy reaktora jądrowego i ich role? (zaznacz wszystkie poprawne)",
      [
        "Paliwo (materiał rozszczepialny, np. ²³⁵U, ²³⁹Pu) oraz moderator spowalniający neutrony (np. H w H₂O, grafit, Be)",
        "Pręty kontrolne z absorbenta neutronów (np. Cd) oraz reflektor zapobiegający ucieczce neutronów (H₂O) w zbiorniku ciśnieniowym z osłoną radiacyjną"
      ],
      "Nadprzewodnik I rodzaju jako główne paliwo ulegające rozszczepieniu",
      "",
      "",
      "VI.6 Reaktory jądrowe"
    ],
    [
      "53] Jakie są typy reaktorów jądrowych ze względu na zastosowanie? (zaznacz wszystkie poprawne)",
      [
        "Reaktory mocy (jako elektrownie)",
        "Reaktory badawcze",
        "Reaktory do produkcji radioizotopów (np. Maria w Otwocku)"
      ],
      "Reaktory służące wyłącznie do przyspieszania fotonów powyżej prędkości światła",
      "",
      "",
      "VI.6 Reaktory jądrowe"
    ],
    [
      "54] Jaki typ reaktora jądrowego jest wskazany na wykładzie jako kupowany przez Polskę od USA (w odróżnieniu od reaktora wodnego wrzącego BWR)?",
      "Reaktor wodny ciśnieniowy (Pressurized Water Reactor, PWR)",
      "Reaktor grafitowo-gazowy bez osłony radiacyjnej",
      "Reaktor termojądrowy typu tokamak",
      "Reaktor na zimną fuzję w temperaturze pokojowej",
      "VI.6 Reaktory jądrowe"
    ],

    // --- VI.7 Reakcje syntezy jądrowej ---
    [
      "55] Dla jakich jąder może wystąpić reakcja syntezy (fuzji) jądrowej?",
      "Dla bardzo lekkich jąder atomowych (ponieważ ich połączenie prowadzi do układu o wyższej energii wiązania na nukleon)",
      "Dla najcięższych jąder o liczbie masowej A > 230",
      "Wyłącznie dla jąder powyżej żelaza ⁵⁶Fe w warunkach pokojowych",
      "Dla izolowanych pojedynczych neutronów bez udziału protonów",
      "VI.7 Reakcje syntezy jądrowej"
    ],
    [
      "56] Dlaczego kontrolowana fuzja jądrowa jest tak trudna do praktycznego wykorzystania na Ziemi?",
      "Trzeba wystarczająco rozpędzić / podgrzać dwa dodatnio naładowane jądra (utrzymując gorącą plazmę), aby pokonać silne odpychanie kulombowskie między nimi",
      "Ponieważ lekkie jądra przyciągają się elektrostatycznie już w temperaturze 0 K i wybuchają samoistnie",
      "Ponieważ w wyniku fuzji zawsze pochłaniana jest energia zamiast się wydzielać",
      "Ponieważ na Ziemi nie występuje żaden izotop wodoru",
      "VI.7 Reakcje syntezy jądrowej"
    ],
    [
      "57] Jakie procesy odpowiadają za energię emitowaną przez gwiazdy (wg slajdu VI.7)? (zaznacz wszystkie poprawne)",
      [
        "Łańcuch protonowy (T > 4·10⁶ K): łącznie 6 ¹H → ⁴He + 2 ¹H z wydzieleniem 26,7 MeV (a w kolejnych etapach m.in. 3 ⁴He → ¹²C)",
        "Cykl CNO (T > 15·10⁶ K): 4 ¹H + ¹²C → ⁴He + ¹²C",
        "Gdy paliwo się wypala, gwiazda zaczyna się zapadać, podnosi się temperatura i uruchamia się nowa ścieżka syntezy prowadząca do cięższych jąder"
      ],
      "Rozszczepienie ²³⁵U przez neutrony termiczne jako główne źródło energii Słońca",
      "",
      "",
      "VI.7 Reakcje syntezy jądrowej"
    ],
    [
      "58] Jaka reakcja jest najbardziej obiecująca dla kontrolowanej fuzji jądrowej i skąd pozyskuje się paliwo? (zaznacz wszystkie poprawne)",
      [
        "Reakcja deuteru z trytem: ²H + ³H → n + ⁴He o energii Q = 17,6 MeV",
        "Deuter (²H) można pozyskać z wody morskiej, a tryt (³H) wytwarza się w reakcjach neutronów z litem (n + ⁶Li → ³H + ⁴He oraz n + ⁷Li → ³H + ³He + n)"
      ],
      "Rozpad ²⁰⁹Bi → ²⁰⁵Tl + α o energii Q = 17,6 MeV",
      "",
      "",
      "VI.7 Reakcje syntezy jądrowej"
    ],
    [
      "59] Jakie są dwie główne metody uwięzienia plazmy w badaniach nad kontrolowaną fuzją jądrową? (zaznacz wszystkie poprawne)",
      [
        "Magnetyczne uwięzienie plazmy (np. tokamak)",
        "Inercyjne uwięzienie plazmy (np. National Ignition Facility)"
      ],
      "Grawitacyjne uwięzienie plazmy w polu Ziemi",
      "Chemiczne uwięzienie plazmy w roztworze wodnym",
      "",
      "VI.7 Reakcje syntezy jądrowej"
    ]
  ],
"Wzory": [
    // --- 1. Elementy mechaniki kwantowej #1 ---
    [
      "1] Który wzór określa krótkofalową granicę widma promieniowania X w lampie rentgenowskiej (przy napięciu przyspieszającym U)?",
      "λ_min = [[hc|eU]]",
      "λ_min = [[eU|hc]]",
      "λ_min = [[h|2mU]]",
      "λ_min = [[eB|mc]]",
      "1.2 Promieniowanie X"
    ],
    [
      "2] Jeśli napięcie przyspieszające w lampie rentgenowskiej zwiększymy 3 razy, to jak zmieni się krótkofalowa granica widma λ_min?",
      "Zmaleje 3 razy",
      "Wzrośnie 3 razy",
      "Wzrośnie 9 razy",
      "Zmaleje 9 razy",
      "1.2 Promieniowanie X"
    ],
    [
      "3] Który wzór wyraża energię pojedynczego fotonu o długości fali λ i częstotliwości ν?",
      "E = hν = [[hc|λ]]",
      "E = [[h|ν]] = [[λ|hc]]",
      "E = [[1|2]]hν²",
      "E = mc²λ",
      "1.5 Hipoteza kwantowania Plancka"
    ],
    [
      "4] Ile razy wzrośnie całkowita zdolność emisyjna R_T ciała doskonale czarnego (prawo Stefana-Boltzmanna), jeśli jego temperaturę bezwzględną T zwiększymy 2 razy?",
      "Wzrośnie 16 razy (ponieważ R_T = σT⁴)",
      "Wzrośnie 2 razy",
      "Wzrośnie 4 razy",
      "Wzrośnie 8 razy",
      "1.6 Prawo Stefana-Boltzmanna"
    ],
    [
      "5] Który wzór opisuje prawo przesunięć Wiena dla ciała doskonale czarnego?",
      "λ_max · T = C  (czyli λ_max = [[C|T]])",
      "λ_max · T⁴ = C",
      "[[λ_max|T]] = C",
      "λ_max · T² = C",
      "1.7 Prawo Wiena"
    ],
    [
      "6] Temperatura pewnej gwiazdy jest 2 razy wyższa niż temperatura innej gwiazdy. Ile razy krótsza jest długość fali λ_max, dla której przypada maksimum jej emisji?",
      "2 razy krótsza",
      "4 razy krótsza",
      "16 razy krótsza",
      "Taka sama",
      "1.7 Prawo Wiena"
    ],
    [
      "7] Które wzory poprawnie wyrażają długość fali de Broglie'a cząstki o pędzie p i nierelatywistycznej energii kinetycznej E_k? (zaznacz wszystkie poprawne)",
      [
        "λ = [[h|p]]",
        "λ = [[h|√(2mE_k)]]"
      ],
      "λ = [[p|h]]",
      "λ = [[h|2mE_k]]",
      "",
      "1.8 Fale de Broglie'a"
    ],
    [
      "8] Jeśli energię kinetyczną E_k nierelatywistycznego elektronu zwiększymy 4 razy, to jak zmieni się jego długość fali de Broglie'a λ?",
      "Zmaleje 2 razy",
      "Zmaleje 4 razy",
      "Wzrośnie 2 razy",
      "Zmaleje 16 razy",
      "1.8 Fale de Broglie'a"
    ],
    [
      "9] Który wzór opisuje zjawisko fotoelektryczne (maksymalną energię kinetyczną fotoelektronów K_max)?",
      "K_max = hν − W  (gdzie W = hν₀ to praca wyjścia)",
      "K_max = hν + W",
      "K_max = [[W|hν]]",
      "K_max = h(ν + ν₀)",
      "1.9 Zjawisko fotoelektryczne"
    ],
    [
      "10] Na metal o pracy wyjścia W = 2,2 eV padają fotony o energii E = 5,0 eV. Ile wynosi maksymalna energia kinetyczna wybitych fotoelektronów?",
      "2,8 eV",
      "7,2 eV",
      "2,2 eV",
      "11,0 eV",
      "1.9 Zjawisko fotoelektryczne"
    ],
    [
      "11] Który wzór wyraża przesunięcie Comptona Δλ = λ' − λ przy rozpraszaniu fotonu na swobodnym elektronie pod kątem θ?",
      "Δλ = [[h|m₀c]](1 − cos θ)",
      "Δλ = [[h|m₀c]](1 + cos θ)",
      "Δλ = [[m₀c|h]] sin θ",
      "Δλ = [[h|m₀c²]] cos θ",
      "1.10 Rozpraszanie Comptona"
    ],
    [
      "12] Ile wynosi energia progowa fotonu hν₀ potrzebna do zajścia kreacji pary elektron–pozyton?",
      "2m₀c² = 1,022 MeV",
      "m₀c² = 0,511 MeV",
      "13,6 eV",
      "0,0243 MeV",
      "1.11 Kreacja par i anihilacja"
    ],
    [
      "13] Które wzory opisują promień n-tej orbity r_n oraz energię E_n elektronu w modelu Bohra atomu wodoru? (zaznacz wszystkie poprawne)",
      [
        "r_n = a₀ · n²  (gdzie a₀ ≈ 0,53 Å)",
        "E_n = −[[E₀|n²]]  (gdzie E₀ = 13,6 eV)"
      ],
      "r_n = [[a₀|n²]]",
      "E_n = −E₀ · n²",
      "",
      "1.13 Model Bohra atomu wodoru"
    ],
    [
      "14] Ile wynosi energia elektronu na drugiej orbicie (n = 2) oraz promień trzeciej orbity (n = 3) w atomie wodoru (w jednostkach E₀ = 13,6 eV i a₀)? (zaznacz wszystkie poprawne)",
      [
        "E₂ = −3,4 eV",
        "r₃ = 9a₀"
      ],
      "E₂ = −6,8 eV",
      "r₃ = 3a₀",
      "",
      "1.13 Model Bohra atomu wodoru"
    ],

    // --- 2. Elementy mechaniki kwantowej #2 ---
    [
      "15] Który wzór wyraża gęstość prawdopodobieństwa ρ(x,t) znalezienia cząstki na podstawie funkcji falowej Ψ(x,t)?",
      "ρ(x,t) = Ψ*Ψ = |Ψ|²",
      "ρ(x,t) = Ψ + Ψ*",
      "ρ(x,t) = [[1|Ψ]]",
      "ρ(x,t) = Re(Ψ)",
      "2.2 Znaczenie i właściwości funkcji falowej"
    ],
    [
      "16] Które nierówności wyrażają zasadę nieoznaczoności Heisenberga dla położenia i pędu oraz dla energii i czasu? (zaznacz wszystkie poprawne)",
      [
        "Δp_x · Δx ≥ [[ℏ|2]]",
        "ΔE · Δt ≥ [[ℏ|2]]"
      ],
      "Δp_x · Δx ≤ [[ℏ|2]]",
      "ΔE · Δt = 0",
      "",
      "2.3 Zasada nieoznaczoności Heisenberga"
    ],
    [
      "17] Jeśli nieoznaczoność położenia cząstki Δx zmniejszymy 5 razy, to jak zmieni się minimalna nieoznaczoność jej pędu Δp_x?",
      "Wzrośnie 5 razy",
      "Zmaleje 5 razy",
      "Wzrośnie 25 razy",
      "Nie zmieni się",
      "2.3 Zasada nieoznaczoności Heisenberga"
    ],
    [
      "18] Który wzór podaje dozwolone energie cząstki o masie m w jednowymiarowej nieskończonej studni potencjału o szerokości L?",
      "E_n = [[π²ℏ²|2mL²]] n² = n²E₁",
      "E_n = [[π²ℏ²|2mL]] n",
      "E_n = −[[E₁|n²]]",
      "E_n = [[ℏ²L²|2m]] n²",
      "2.5 Nieskończona studnia potencjału (szerokość L)"
    ],
    [
      "19] Jeśli szerokość L nieskończonej studni potencjału zmniejszymy 2 razy, to ile razy wzrośnie energia stanu podstawowego E₁ cząstki?",
      "Wzrośnie 4 razy",
      "Wzrośnie 2 razy",
      "Zmaleje 4 razy",
      "Wzrośnie 8 razy",
      "2.5 Nieskończona studnia potencjału (szerokość L)"
    ],

    // --- 3. Elementy fizyki atomowej ---
    [
      "20] Które wzory określają wartość orbitalnego momentu pędu L, jego składową L_z oraz spinowego momentu pędu S i składową S_z? (zaznacz wszystkie poprawne)",
      [
        "L = √(l(l + 1)) ℏ   oraz   L_z = m_l ℏ",
        "S = √(s(s + 1)) ℏ   oraz   S_z = m_s ℏ"
      ],
      "L = lℏ   oraz   S = sℏ",
      "L_z = √(m_l) ℏ",
      "",
      "3.2 Liczby kwantowe"
    ],
    [
      "21] Ile wynosi maksymalna liczba elektronów (degeneracja z uwzględnieniem spinu) na powłoce o głównej liczbie kwantowej n oraz na podpowłoce o liczbie l? (zaznacz wszystkie poprawne)",
      [
        "Na powłoce n: 2n²",
        "Na podpowłoce l: 2(2l + 1)"
      ],
      "Na powłoce n: n²",
      "Na podpowłoce l: 2l + 1",
      "",
      "3.6 Zakaz Pauliego i atomy wieloelektronowe"
    ],
    [
      "22] Ile maksymalnie elektronów mieści powłoka M (n = 3) oraz podpowłoka d (l = 2)? (zaznacz wszystkie poprawne)",
      [
        "Powłoka M (n = 3): 18 elektronów",
        "Podpowłoka d (l = 2): 10 elektronów"
      ],
      "Powłoka M (n = 3): 9 elektronów",
      "Podpowłoka d (l = 2): 6 elektronów",
      "",
      "3.6 Zakaz Pauliego i atomy wieloelektronowe"
    ],
    [
      "23] Który wzór definiuje magneton Bohra μ_B?",
      "μ_B = [[eℏ|2m]]",
      "μ_B = [[eℏ|2m_p]]",
      "μ_B = [[h|2e]]",
      "μ_B = [[2m|eℏ]]",
      "3.4 Efekt Zeemana"
    ],

    // --- 4. Lasery i 5. Materia skondensowana ---
    [
      "24] Jaki jest warunek rezonansu (częstotliwości przejścia) przy emisji i absorpcji fotonu między poziomami E₁ i E₂ oraz warunek inwersji obsadzeń w laserze? (zaznacz wszystkie poprawne)",
      [
        "E₂ − E₁ = hν",
        "Inwersja obsadzeń: N₂ > N₁"
      ],
      "E₂ + E₁ = hν",
      "Inwersja obsadzeń: N₂ < N₁",
      "",
      "4.2 Zasada działania lasera"
    ],
    [
      "25] Który wzór wyraża prawo Bragga opisujące ugięcie fal na płaszczyznach sieci krystalicznej odległych o d?",
      "2d sin θ = nλ",
      "d sin θ = 2nλ",
      "2d cos θ = nλ",
      "d tan θ = nλ",
      "5.2 Struktura krystaliczna"
    ],
    [
      "26] Które wzory opisują: rozkład Fermiego-Diraca F_FD(E), charakterystykę prądowo-napięciową diody p-n oraz kwantowanie strumienia magnetycznego w nadprzewodniku II rodzaju? (zaznacz wszystkie poprawne)",
      [
        "F_FD(E) = [[1|exp([[E − E_F|kT]]) + 1]]",
        "Dioda p-n: I = I₀(e^(eV/kT) − 1)",
        "Kwant strumienia: Φ = nΦ₀ = [[nh|2e]]"
      ],
      "Kwant strumienia: Φ = [[nh|e]]",
      "",
      "",
      "5.3–5.4 Półprzewodniki i nadprzewodniki"
    ],

    // --- 6. Elementy fizyki jądrowej ---
    [
      "27] Który wzór wyraża promień jądra atomowego R w zależności od liczby masowej A?",
      "R = r₀ · A^(1/3)  (gdzie r₀ ≈ 1,2 fm)",
      "R = r₀ · A",
      "R = r₀ · A³",
      "R = r₀ · Z^(1/2)",
      "6.1 Budowa jądra atomowego"
    ],
    [
      "28] Jeśli liczba masowa A jednego jądra jest 8 razy większa niż drugiego jądra, to ile razy większy jest jego promień R i jak zmienia się gęstość materii jądrowej ρ? (zaznacz wszystkie poprawne)",
      [
        "Promień R jest 2 razy większy",
        "Gęstość materii jądrowej ρ jest w przybliżeniu stała (nie zależy od A)"
      ],
      "Promień R jest 8 razy większy",
      "Gęstość materii jądrowej ρ rośnie 8 razy",
      "",
      "6.1 Budowa jądra atomowego"
    ],
    [
      "29] Które wzory opisują prawo rozpadu promieniotwórczego N(t), aktywność R oraz czas połowicznego rozpadu t₁/₂? (zaznacz wszystkie poprawne)",
      [
        "N(t) = N₀ e^(−λt)",
        "R = λN(t)  ([R] = Bq = s⁻¹)",
        "t₁/₂ = [[ln 2|λ]] ≈ [[0,693|λ]]"
      ],
      "t₁/₂ = [[λ|ln 2]]",
      "",
      "",
      "6.3 Prawo rozpadu promieniotwórczego"
    ],
    [
      "30] Czas połowicznego rozpadu pewnego izotopu wynosi 10 dni. Jaka część początkowej liczby jąder N₀ pozostanie nierozpadnięta po 30 dniach?",
      "[[1|8]] N₀  (czyli 12,5%)",
      "[[1|3]] N₀  (czyli 33,3%)",
      "[[1|6]] N₀  (czyli 16,7%)",
      "[[1|4]] N₀  (czyli 25%)",
      "6.3 Prawo rozpadu promieniotwórczego"
    ]
  ],
"test": [
    [
      "1] Wybierz jedno poprawne stwierdzenie dotyczące spinu i momentu magnetycznego cząstek:",
      "Spiny elektronu i neutronu mają zwroty przeciwne do momentów magnetycznych tych cząstek, a moment magnetyczny protonu ma zwrot zgodny ze spinem protonu",
      "Elektron ma spin połówkowy, a proton i neutron – spiny całkowite",
      "Momenty magnetyczne protonu, neutronu i elektronu mają ten sam rząd wielkości",
      "Neutron nie posiada momentu magnetycznego, ponieważ jest elektrycznie obojętny",
      "Kolokwium 2022 / 2021"
    ],
    [
      "2] Kiedy można stosować niezależne od czasu równanie Schrödingera?",
      "Gdy potencjał V nie zależy od czasu",
      "Gdy prędkość cząstki jest mała w porównaniu z prędkością światła",
      "Gdy potencjał V zależy od czasu",
      "Gdy poziomy energetyczne cząstki są skwantowane",
      "Kolokwium 2022 / 2021"
    ],
    [
      "3] Wybierz jedno poprawne stwierdzenie dotyczące półprzewodników samoistnych:",
      "W temperaturze T = 0 K nie posiadają swobodnych nośników ładunku i nie przewodzą prądu",
      "Wraz ze wzrostem temperatury rośnie w nich koncentracja dziur, przez co ich przewodnictwo elektryczne spada",
      "Niezależnie od temperatury elektrony nie mogą przeskoczyć przez przerwę do pasma przewodnictwa",
      "Wykazują lepsze przewodnictwo niż półprzewodniki domieszkowe",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "4] Wybierz jedną prawidłową odpowiedź dotyczącą własności protonu i neutronu:",
      "Masa neutronu jest nieco większa od masy protonu, dlatego swobodny neutron jest niestabilny i ulega rozpadowi β⁻",
      "Masa protonu jest nieco większa od masy neutronu, dlatego swobodny proton jest niestabilny i ulega rozpadowi β⁺",
      "Neutron jest obojętny elektrycznie, więc nie ma momentu magnetycznego",
      "Moment magnetyczny elektronu jest ok. 1800× mniejszy niż moment magnetyczny protonu",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "5] Która (dokładnie jedna) z poniższych informacji na temat neutrin jest prawdziwa?",
      "Powstają w rozpadach β i bardzo słabo oddziałują z materią",
      "Wchodzą w skład jąder atomowych",
      "Nie da się ich zaobserwować na Ziemi",
      "Nie niosą ze sobą pędu",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "6] Wybierz jedno poprawne stwierdzenie dotyczące energii jonizacji pierwiastków:",
      "Gazy szlachetne mają wysoką energię jonizacji z uwagi na zapełnione powłoki walencyjne, a metale alkaliczne niską, gdyż pojedynczy elektron na powłoce walencyjnej jest słabo związany",
      "Energia jonizacji pierwiastków w obrębie jednego okresu układu okresowego maleje ze wzrostem liczby atomowej Z",
      "Najmniejszą energię jonizacji ze wszystkich pierwiastków ma hel",
      "Energia jonizacji atomu nie zależy od jego liczby atomowej Z",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "7] Rozszczepienie wiązki atomów srebra na dwie w doświadczeniu Sterna-Gerlacha:",
      "Jest dowodem na istnienie wewnętrznego momentu pędu elektronu zwanego spinem",
      "Jest spowodowane orbitalnym momentem pędu elektronów walencyjnych",
      "Było wynikiem błędu pomiarowego",
      "Można zaobserwować zarówno w jednorodnym, jak i w niejednorodnym polu magnetycznym",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "8] Z jakich cząstek składa się promieniowanie powstające w rozpadach promieniotwórczych?",
      "α – jądra ⁴He, β – elektrony i pozytony, γ – fotony",
      "α – elektrony i pozytony, β – jądra ⁴He, γ – fotony",
      "α – fotony, β – elektrony i pozytony, γ – jądra ⁴He",
      "α – jądra ⁴He, β – fotony, γ – elektrony i pozytony",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "9] Z rozwiązania równania Schrödingera dla atomu wodoru wynika, że:",
      "Rozkład gęstości prawdopodobieństwa dla elektronów typu s jest sferycznie symetryczny, a im wyższa liczba kwantowa n, tym elektron dalej od jądra (średnio)",
      "Energia elektronu zależy od liczb kwantowych n, l i m_l",
      "Orbitalny moment pędu może być dokładnie równoległy do zewnętrznego pola magnetycznego",
      "Rozkłady gęstości prawdopodobieństwa wszystkich elektronów mają symetrię sferyczną",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "10] Wybierz jedną prawdziwą informację o rozpadzie α:",
      "Zachodzi dla ciężkich jąder",
      "Cząstki emitowane w jego wyniku przenikają przez płytę aluminiową",
      "Cząstki emitowane w jego wyniku przenikają przez płytę ołowianą",
      "W odróżnieniu od rozpadów β nie wymaga pokonania przez cząstkę emitowaną z jądra bariery potencjału",
      "Kolokwium 2022 (gr. A i B)"
    ],
    [
      "11] Cząstka o energii E pada na prostokątną barierę potencjału o wysokości V₀ i dużej szerokości L (κL >> 1, κ² = 2m(V₀ − E)/ℏ²), przy czym E ≤ V₀. Największe prawdopodobieństwo tunelowania przez barierę ma cząstka o energii:",
      "E = V₀",
      "E = [[1|2]] V₀",
      "E = [[1|4]] V₀",
      "Prawdopodobieństwo tunelowania nie zależy od energii tej cząstki",
      "Kolokwium 2021"
    ],
    [
      "12] Ile elektronów może maksymalnie zmieścić się w atomie na 4. powłoce (n = 4)?",
      "32",
      "18",
      "16",
      "8",
      "Kolokwium 2021"
    ],
    [
      "13] Wykorzystując układ okresowy (B, Al, Ga w III grupie; Si, Ge w IV grupie; P, As w V grupie), wybierz prawidłowe stwierdzenie na temat półprzewodników domieszkowych:",
      "Krzem domieszkowany fosforem jest półprzewodnikiem typu n, a domieszkowany galem – półprzewodnikiem typu p",
      "W krzemie domieszkowanym arsenem większościowymi nośnikami ładunku są dziury, a w krzemie domieszkowanym indem elektrony",
      "Domieszkowanie krzemu fosforem lub glinem powoduje zmniejszenie przewodnictwa elektrycznego w temperaturze pokojowej",
      "Krzem domieszkowany glinem w temperaturze pokojowej posiada większą koncentrację elektronów niż krzem niedomieszkowany",
      "Kolokwium 2021"
    ]
  ]
```[cite: 24, 25, 26, 27, 28, 29, 30, 31]

*(Wskazówka do pytania 11: w oryginalnym arkuszu z 2021 r. przy opcji `E = V₀` współczynnik transmisji w przybliżeniu szerokiej bariery nie ma wykładniczego tłumienia $e^{-2\kappa L}$ bo $\kappa = 0$, więc z podanych wariantów to właśnie dla największej energii $E = V_0$ prawdopodobieństwo przejścia przez barierę jest największe).*
};
