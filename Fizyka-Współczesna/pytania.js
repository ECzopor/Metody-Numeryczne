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
        "Problem eteru (w czym rozchodzi się promieniowanie elektromagnetyczne) – rozstrzygnięty ujemnie (nie ma czegoś takiego jak eter)",
        "Równania elektrodynamiki Maxwella zmieniają się przy zastosowaniu transformacji Galileusza dla ruchomego źródła – odpowiedź: transformacje Lorentza i szczególna teoria względności Einsteina",
        "Promieniowanie ciała doskonale czarnego i tzw. katastrofa w nadfiolecie (klasyczna funkcja uciekała w nieskończoność) – odpowiedź: fizyka kwantowa"
      ],
      "Odkrycie fal grawitacyjnych i promieniowania Hawkinga wokół czarnych dziur",
      "",
      "",
      "I.1 - Stan wiedzy fizycznej pod koniec XIX w"
    ],
    [
      "2] Co to jest widmo ciągłe (w kontekście promieniowania X)? (zaznacz wszystkie poprawne)",
      [
        "Powstaje wskutek hamowania przy anodzie elektronów rozpędzonych z katody (inaczej promieniowanie hamowania – Bremsstrahlung)",
        "Ma postać ciągłego obszaru lub szerokich pasów (składowe występują w sposób ciągły wzdłuż skali częstotliwości); jest emitowane przez ciała stałe i ciecze"
      ],
      "Powstaje wyłącznie po wybiciu elektronu z wewnętrznej powłoki atomowej i przeskoku innego elektronu z wyższej powłoki",
      "Składa się z pojedynczych, wąskich linii typowych wyłącznie dla rozrzedzonych gazów atomowych",
      "",
      "I.2 - PROMIENIOWANIE X"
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
      "Inaczej promieniowanie charakterystyczne – widmo złożone z dyskretnych linii, typowe dla nieoddziałujących ze sobą atomów (pierwiastków w stanie gazowym pod niezbyt dużym ciśnieniem)",
      "Widmo o składowych występujących w sposób ciągły wzdłuż całej skali częstotliwości, emitowane przez ciała stałe",
      "Widmo promieniowania hamowania (Bremsstrahlung) zależne wyłącznie od napięcia przyspieszającego U",
      "Widmo ciała doskonale czarnego opisane wzorem Rayleigha-Jeansa",
      "I.2 - PROMIENIOWANIE X"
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
        "h – stała Plancka, c – prędkość światła w próżni, e – ładunek elementarny (ładunek pojedynczego elektronu)"
      ],
      "λ_min = (eU) / (hc), gdzie U oznacza energię wewnętrzną atomu anody",
      "",
      "",
      "I.2 - PROMIENIOWANIE X"
    ],
    [
      "7] W jaki sposób możemy uzyskać promieniowanie X? (zaznacz wszystkie poprawne)",
      [
        "W lampie rentgenowskiej (poprzez rozpędzenie elektronów napięciem U i ich wyhamowanie/zderzenie z anodą)",
        "W synchrotronie (wykorzystującym pole magnetyczne i siłę dośrodkową działającą na wiązkę elektronów)"
      ],
      "Poprzez oświetlenie metalu światłem podczerwonym o małej częstotliwości",
      "Poprzez ochłodzenie ciała doskonale czarnego do temperatury 2,728 K",
      "",
      "I.2 - PROMIENIOWANIE X"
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
      "Stosując skrzyżowane (prostopadłe do siebie) pole elektryczne i magnetyczne (gdy siły się równoważą: v₀ = E/B)",
      "Mierząc stoperem czas przelotu elektronu między katodą a ekranem fluorescencyjnym",
      "Korzystając bezpośrednio ze wzoru na krótkofalową granicę promieniowania X",
      "Podgrzewając katodę do temperatury wrzenia i mierząc ciśnienie gazu",
      "I.3 Odkrycie elektronu"
    ],
    [
      "4] Czym w rzeczywistości były badane przez J. J. Thomsona „promienie katodowe”?",
      "Strumieniem naładowanych ujemnie cząstek (elektronów)",
      "Strumieniem fotonów (światła o wysokiej częstotliwości)",
      "Falami elektromagnetycznymi rozchodzącymi się w eterze",
      "Strumieniem dodatnich jonów gazu resztkowego",
      "I.3 Odkrycie elektronu"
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
        "Wypromieniowana moc znacznie rośnie wraz ze wzrostem temperatury (proporcjonalnie do T⁴)"
      ],
      "Wraz ze wzrostem temperatury maksimum promieniowania przesuwa się w stronę fal coraz dłuższych",
      "Widmo promieniowania cieplnego zależy wyłącznie od składu chemicznego, a w ogóle nie zależy od temperatury",
      "",
      "I.4 Kwantowa natura promieniowania"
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
        "Powierzchnia dowolnego przedmiotu pokryta czarnym barwnikiem (np. sadza, czerń bizmutowa)",
        "Mały otwór we wnęce utrzymywanej w stałej temperaturze T"
      ],
      "Idealnie wypolerowane lustro srebrne",
      "Przezroczysta płytka kwarcowa o grubości 1 mm",
      "",
      "I.4 Kwantowa natura promieniowania"
    ],
    [
      "4] Czym jest i ile wynosi spektralna zdolność emisyjna S(λ) w klasycznej teorii Rayleigha-Jeansa? (zaznacz wszystkie poprawne)",
      [
        "Jest to emitowana moc przypadająca na jednostkowe pole powierzchni emitera i jednostkowy przedział długości fali",
        "Klasyczny wzór Rayleigha-Jeansa ma postać S(λ) = (2πckT) / λ⁴ (prowadzi do katastrofy w nadfiolecie dla λ → 0)"
      ],
      "Klasyczny wzór Rayleigha-Jeansa ma postać S(λ) = 2πckT · λ⁴ i idealnie zgadza się z doświadczeniem dla krótkich fal",
      "Jest to całkowita energia kinetyczna elektronów wybitych z powierzchni metalu",
      "",
      "I.4 Kwantowa natura promieniowania"
    ],
    [
      "5] Na czym polega hipoteza kwantowania Plancka i jak wyraża się energia oscylatora oraz pojedynczego fotonu? (zaznacz wszystkie poprawne)",
      [
        "Oscylator harmoniczny o jednym stopniu swobody i częstotliwości ν może przyjmować tylko skwantowane energie E = nhν (gdzie n = 0, 1, 2, … – liczba naturalna z zerem, h – stała Plancka, ν – częstotliwość)",
        "Dla pojedynczego fotonu (n = 1) energia wynosi E = hν = hc/λ (ponieważ ν = c/λ)"
      ],
      "Oscylator harmoniczny może przyjmować dowolne wartości ciągłe energii niezależnie od częstotliwości ν",
      "Dla pojedynczego fotonu energia wyraża się wzorem E = hλ / c",
      "",
      "I.4 Kwantowa natura promieniowania"
    ],
    [
      "6] Jak wygląda prawidłowy wzór na spektralną zdolność emisyjną ciała doskonale czarnego, który wyprowadził Max Planck? (zaznacz wszystkie poprawne)",
      [
        "W funkcji długości fali: S_λ(λ) = (2πc²h / λ⁵) · 1 / (exp(hc/(λkT)) − 1)",
        "W funkcji częstotliwości: S_ν(ν) = (2πhν³ / c²) · 1 / (exp(hν/(kT)) − 1)"
      ],
      "S_λ(λ) = (2πckT) / λ⁴",
      "S_ν(ν) = (2πhν³ / c²) · exp(hν/(kT))",
      "",
      "I.4 Kwantowa natura promieniowania"
    ],
    [
      "7] Jak brzmi prawo Stefana-Boltzmanna oraz prawo przesunięć Wiena dla ciała doskonale czarnego? (zaznacz wszystkie poprawne)",
      [
        "Prawo Stefana-Boltzmanna: całkowita zdolność emisyjna wynosi R_T = σT⁴ (gdzie σ = 5,67·10⁻⁸ W/(m²·K⁴), T – temperatura bezwzględna [K])",
        "Prawo przesunięć Wiena: λ_max · T = C (gdzie λ_max – długość fali w maksimum widma, C = 2898 μm·K – stała Wiena)"
      ],
      "Prawo Stefana-Boltzmanna ma postać R_T = σT², a prawo Wiena ma postać λ_max / T = C",
      "Prawo Wiena mówi, że wraz ze wzrostem temperatury maksimum promieniowania przesuwa się w stronę fal dłuższych",
      "",
      "I.4 Kwantowa natura promieniowania"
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
      "Pracę wyjścia (minimalną energię potrzebną elektronowi do opuszczenia powierzchni metalu)",
      "Moc wiązki światła padającej na fotokatodę",
      "Energię spoczynkową elektronu m₀c²",
      "Potencjał hamujący przyłożony między anodą a katodą",
      "I.6 Dualizm korpuskularno-falowy"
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
      "m₀ = 0 (foton jest cząstką bezmasową poruszającą się zawsze z prędkością c)",
      "m₀ = 9,11·10⁻³¹ kg (tyle samo co masa spoczynkowa elektronu)",
      "m₀ = 1,67·10⁻²⁷ kg (tyle samo co masa protonu)",
      "m₀ = h / c² (zależy od stałej Plancka)",
      "I.6 Dualizm korpuskularno-falowy"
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
      "fotonów wysokoenergetycznych (promieniowania X i γ)",
      "fal radiowych o długości kilku kilometrów",
      "promieniowania podczerwonego emitowanego przez ciało w temperaturze pokojowej",
      "światła widzialnego o bardzo małym natężeniu",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "15] Foton o odpowiednio wysokiej energii (w polu jądra atomowego) może utworzyć:",
      "parę cząstek: elektron i pozyton",
      "antyfoton",
      "sam elektron (bez żadnej innej cząstki)",
      "sam pozyton (bez żadnej innej cząstki)",
      "I.6 Dualizm korpuskularno-falowy"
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
        "Doświadczenie Davissona i Germera (dyfrakcja elektronów na sieci krystalicznej)"
      ],
      "Zjawisko fotoelektryczne zewnętrzne",
      "Rozpraszanie cząstek alfa na złotej folii (doświadczenie Rutherforda)",
      "",
      "I.6 Dualizm korpuskularno-falowy"
    ],
    [
      "1] Co na początku XX wieku wskazywało na strukturę wewnętrzną atomu? (zaznacz wszystkie poprawne)",
      [
        "Wartościowość pierwiastków",
        "Związek atomów z elektromagnetyzmem (przewodniki, izolatory, materiały magnetyczne, dyskretne widma atomów)",
        "Fakt, że każdy atom należy do jakiegoś typu (pierwiastka), a tych typów jest bardzo wiele"
      ],
      "Odkrycie fal grawitacyjnych i ciemnej materii",
      "",
      "",
      "I.7 Dualizm korpuskularno-falowy"
    ],
    [
      "2] Przez co jest utrzymywany elektron na orbitach wokół jądra w atomie?",
      "Przez oddziaływania elektrostatyczne (siłę przyciągania Coulomba między dodatnim jądrem a ujemnym elektronem)",
      "Przez oddziaływania grawitacyjne między masą jądra a masą elektronu",
      "Przez silne oddziaływania jądrowe działające na duże odległości",
      "Przez ciśnienie promieniowania reliktowego wypełniającego atom",
      "I.7 Dualizm korpuskularno-falowy"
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
      "Tylko w połączeniu ze zmianą stanu kwantowego elektronu (przeskokiem między dozwolonymi poziomami energetycznymi: ΔE = |E₁ − E₂| = hν)",
      "W dowolnej chwili podczas ruchu elektronu po stałej orbicie stacjonarnej",
      "Wyłącznie wtedy, gdy temperatura gazu spadnie do 0 K",
      "Tylko wtedy, gdy elektron porusza się ruchem jednostajnym prostoliniowym",
      "I.7 Dualizm korpuskularno-falowy"
    ],
    [
      "5] Jak wyraża się moment pędu elektronu na dozwolonej orbicie w modelu Bohra?",
      "Może przyjmować tylko dyskretne (skwantowane) wartości: L = mvr = nh/(2π) = nℏ (gdzie n = 1, 2, 3, …)",
      "Może przyjmować dowolne wartości ciągłe od 0 do nieskończoności",
      "Jest zawsze równy zeru dla każdej orbity w atomie wodoru",
      "Wyraża się wzorem L = mvr = n² · h (gdzie n = 0, 1, 2, …)",
      "I.7 Dualizm korpuskularno-falowy"
    ],
    [
      "6] Całkowita energia elektronu związanego w atomie wodoru jest: (zaznacz wszystkie poprawne)",
      [
        "ujemna (E_n < 0, co oznacza stan związany elektronu z jądrem)",
        "skwantowana (przyjmuje tylko dyskretne wartości E_n = −E₀/n²)"
      ],
      "dodatnia i ciągła (może przyjmować dowolną wartość większą od zera)",
      "zawsze równa dokładnie zero niezależnie od numeru orbity n",
      "",
      "I.7 Dualizm korpuskularno-falowy"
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
        "Nie tłumaczy rozszczepienia linii widmowych pod wpływem zewnętrznego pola elektrycznego (zjawisko Starka) i magnetycznego (zjawisko Zeemana)"
      ],
      "Tłumaczy szczegółowo mechanizm powstawania wszystkich wiązań chemicznych",
      "",
      "",
      "I.7 Dualizm korpuskularno-falowy"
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
        "Tłumaczy dyskretne widmo emisyjne i absorpcyjne atomu wodoru (dokładne położenia/długości fal linii widmowych)",
        "Poprawnie opisuje poziomy energetyczne i promienie orbit dla układów jednoelektronowych (H, He⁺, Li²⁺)"
      ],
      "Wyjaśnia widma wieloelektronowych atomów metali przejściowych (np. żelaza)",
      "Wyjaśnia rozszczepienie linii widmowych w polu magnetycznym (zjawisko Zeemana)",
      "",
      "I.7 Dualizm korpuskularno-falowy"
    ]
  ],
  "Elementy mechaniki kwantowej #2": [
    [
      "1] Czym jest równanie Schrödingera?",
      "Podstawowym równaniem ruchu w mechanice kwantowej (postulowanym przez Erwina Schrödingera w 1925 r., będące liniowym cząstkowym równaniem różniczkowym drugiego stopnia)",
      "Klasycznym prawem zachowania pędu dla ciał makroskopowych",
      "Równaniem opisującym wyłącznie ruch bezmasowych fotonów w próżni",
      "Algebraicznym wzorem na siłę elektrostatyczną między protonem a elektronem",
      "II.1 Równanie Schrödingera"
    ],
    [
      "2] Co pozwala wyznaczyć równanie Schrödingera? (zaznacz wszystkie poprawne)",
      [
        "Funkcję falową cząstki Ψ(x,t) (opisującą stan kwantowy cząstki materialnej)",
        "Dozwolone poziomy energetyczne E układu kwantowego"
      ],
      "Dokładny, klasyczny tor ruchu cząstki x(t) z jednoczesną znajomością jej położenia i pędu",
      "Masę spoczynkową fotonu poruszającego się w ośrodku materialnym",
      "",
      "II.1 Równanie Schrödingera"
    ],
    [
      "3] Na jaki problem miało odpowiedzieć równanie Schrödingera?",
      "Skoro cząstka materialna zachowuje się jak fala, to jakim równaniem falowym można ją opisać?",
      "Dlaczego światło ulega załamaniu na granicy dwóch ośrodków o różnej gęstości?",
      "W jaki sposób wyznaczyć stosunek ładunku do masy elektronu q/m w polu elektrycznym?",
      "Dlaczego ciało doskonale czarne emituje promieniowanie proporcjonalne do T⁴?",
      "II.1 Równanie Schrödingera"
    ],
    [
      "4] Jak wygląda zależne od czasu równanie Schrödingera (w 1D)?",
      "iℏ ∂Ψ(x,t)/∂t = −(ℏ² / 2m) · ∂²Ψ(x,t)/∂x² + VΨ(x,t)",
      "Ψ(x,t) = ψ(x) · f(t)",
      "−(ℏ² / 2m) · d²ψ(x)/dx² + Vψ(x) = Eψ(x)",
      "iℏ ∂²Ψ(x,t)/∂t² = (ℏ² / 2m) · ∂Ψ(x,t)/∂x − VΨ(x,t)",
      "II.1 Równanie Schrödingera"
    ],
    [
      "5] Dlaczego funkcja falowa Schrödingera Ψ(x,t) jest funkcją zespoloną? (zaznacz wszystkie poprawne)",
      [
        "Wymaga tego postać równania Schrödingera z jednostką urojoną i = √(−1) przy pierwszej pochodnej po czasie",
        "Pozwala zwarcie opisać stan falowy (amplitudę i fazę, np. przez e^(i(kx−ωt))), a rzeczywistą gęstość prawdopodobieństwa otrzymujemy dopiero z |Ψ|² = Ψ*Ψ"
      ],
      "Ponieważ cząstka porusza się w dodatkowym, urojonym czwartym wymiarze przestrzennym",
      "Ponieważ masa cząstki m w równaniu Schrödingera przyjmuje wartości urojone",
      "",
      "II.1 Równanie Schrödingera"
    ],
    [
      "6] Co jest oznaczone przez Ψ(x,t) w równaniu Schrödingera?",
      "Zespolona funkcja falowa zależna od położenia x i czasu t (opisująca stan kwantowy cząstki)",
      "Gęstość prawdopodobieństwa znalezienia cząstki w punkcie x",
      "Energia potencjalna cząstki w chwili t",
      "Częstość kołowa drgań fali materii",
      "II.1 Równanie Schrödingera"
    ],
    [
      "7] Co oznacza V w równaniu Schrödingera? (zaznacz wszystkie poprawne)",
      [
        "Energię potencjalną cząstki",
        "Potencjał (pole potencjalne, w którym znajduje się cząstka)"
      ],
      "Prędkość grupową paczki falowej",
      "Objętość studni potencjału",
      "",
      "II.1 Równanie Schrödingera"
    ],
    [
      "8] Co jest oznaczone jako m w równaniu Schrödingera?",
      "Masa opisanej cząstki materialnej (np. elektronu, protonu – musi być niezerowa, więc równanie nie opisuje bezmasowych fotonów)",
      "Masa spoczynkowa fotonu emitowanego przez układ",
      "Magnetyczna liczba kwantowa elektronu w atomie",
      "Współczynnik załamania ośrodka, w którym biegnie fala",
      "II.1 Równanie Schrödingera"
    ],
    [
      "9] Jakie klasyczne podejście uogólnił Schrödinger (przechodząc na operatory), żeby ułożyć swoje równanie? (zaznacz wszystkie poprawne)",
      [
        "Zasadę: Energia całkowita = Energia kinetyczna + Energia potencjalna",
        "Klasyczny wzór na energię: E = p²/(2m) + V"
      ],
      "Drugą zasadę dynamiki Newtona: F = m · a",
      "Prawo powszechnego ciążenia: F = G · (Mm)/r²",
      "",
      "II.1 Równanie Schrödingera"
    ],
    [
      "10] Czemu odpowiada lewa strona zależnego od czasu równania Schrödingera (iℏ ∂Ψ/∂t)?",
      "Energii całkowitej układu (operatorowi energii całkowitej działającemu na funkcję falową)",
      "Wyłącznie energii potencjalnej V cząstki",
      "Pędowi liniowemu cząstki wzdłuż osi x",
      "Prawdopodobieństwu znalezienia cząstki w całej przestrzeni",
      "II.1 Równanie Schrödingera"
    ],
    [
      "11] Czym jest ℏ (h-kreślone) w równaniu Schrödingera?",
      "Zredukowaną stałą Plancka: ℏ = h / (2π)",
      "Częstością kołową fali materii: ℏ = 2πν",
      "Odwrotnością stałej Plancka: ℏ = 2π / h",
      "Ładunkiem elementarnym podzielonym przez 2π",
      "II.1 Równanie Schrödingera"
    ],
    [
      "12] Czym zastępuje się prędkość w zapisie energii kinetycznej w mechanice kwantowej?",
      "Pędem (p)",
      "Przyspieszeniem (a)",
      "Potencjałem (V)",
      "Długością fali świetlnej (c)",
      "II.1 Równanie Schrödingera"
    ],
    [
      "13] Dlaczego w mechanice kwantowej w zapisie energii kinetycznej używa się pędu zamiast prędkości?",
      "Ponieważ w opisie falowym pęd wiąże się bezpośrednio z długością i liczbą falową (p = h/λ = ℏk) oraz odpowiada operatorowi różniczkowania po położeniu",
      "Ponieważ cząstki kwantowe nigdy nie posiadają pędu, a jedynie prędkość kątową",
      "Ponieważ prędkość cząstki jest zawsze równa prędkości światła c",
      "Ponieważ masa cząstki m nie występuje we wzorze z pędem",
      "II.1 Równanie Schrödingera"
    ],
    [
      "14] Wybierz poprawne klasyczne wzory na energię kinetyczną: (zaznacz wszystkie poprawne)",
      [
        "E_k = mv² / 2",
        "E_k = p² / (2m)"
      ],
      "E_k = p / (2m²)",
      "E_k = 2m / p²",
      "",
      "II.1 Równanie Schrödingera"
    ],
    [
      "15] Stan stacjonarny ma postać Ψ(x,t) = ψ(x)e^(−iωt), gdzie energia cząstki wynosi E = 2ℏ. Ile wynosi częstość kołowa ω?",
      "ω = 2 rad/s (ponieważ E = ℏω ⇒ ω = E/ℏ)",
      "ω = 2ℏ rad/s",
      "ω = 0,5 rad/s",
      "ω = 4π rad/s",
      "II.1 Równanie Schrödingera"
    ],
    [
      "16] Wartość funkcji falowej w punkcie x wynosi Ψ(x,t) = (1/√3)(1 + i√2). Ile wynosi gęstość prawdopodobieństwa ρ = |Ψ|² w tym punkcie?",
      "1 (ponieważ |Ψ|² = Ψ*Ψ = (1/3)(1 − i√2)(1 + i√2) = (1/3)(1 + 2) = 1)",
      "(1 − 2i) / 3",
      "1 / 3",
      "(1 + i√2)² / 3",
      "II.1 Równanie Schrödingera"
    ],
    [
      "17] Na czym polega metoda separacji zmiennych przy rozwiązywaniu równania Schrödingera (gdy V = V(x) nie zależy od czasu)?",
      "Na zapisaniu funkcji falowej jako iloczynu funkcji zależnej tylko od położenia i funkcji zależnej tylko od czasu: Ψ(x,t) = ψ(x)·f(t)",
      "Na zapisaniu funkcji falowej jako sumy części rzeczywistej i urojonej: Ψ(x,t) = ψ(x) + f(t)",
      "Na pominięciu drugiej pochodnej po położeniu i przyjęciu, że V = 0",
      "Na zastąpieniu pochodnej po czasie całką po przestrzeni od −∞ do +∞",
      "II.1 Równanie Schrödingera"
    ],
    [
      "18] Jaką postać ma część czasowa f(t) rozwiązania równania Schrödingera dla potencjału niezależnego od czasu V = V(x)? (zaznacz wszystkie poprawne)",
      [
        "f(t) = e^(−iEt/ℏ)",
        "f(t) = e^(−iωt) (ponieważ E = ℏω)"
      ],
      "f(t) = e^(+Et/ℏ)",
      "f(t) = sin(ωt) + cos(kx)",
      "",
      "II.1 Równanie Schrödingera"
    ],
    [
      "19] Jak oblicza się gęstość prawdopodobieństwa w stanie stacjonarnym Ψ(x,t) = ψ(x)e^(−iωt) i dlaczego nie zależy ona od czasu?",
      "Ψ*Ψ = |ψ(x)|² · e^(+iωt) · e^(−iωt) = |ψ(x)|² · e⁰ = |ψ(x)|² (czynniki czasowe skracają się do 1)",
      "Ψ² = ψ(x)² · e^(−2iωt) (zależy okresowo od czasu t)",
      "Ψ* + Ψ = 2·Re[ψ(x)] · cos(ωt)",
      "Ψ / Ψ* = e^(−2iωt)",
      "II.1 Równanie Schrödingera"
    ],
    [
      "20] Jak wygląda niezależne od czasu równanie Schrödingera (część przestrzenna dla potencjału V = V(x))?",
      "−(ℏ² / 2m) · d²ψ(x)/dx² + V(x)ψ(x) = Eψ(x)",
      "iℏ dψ(x)/dx = Eψ(x)",
      "−(ℏ² / 2m) · ∂²Ψ(x,t)/∂x² + VΨ(x,t) = iℏ ∂Ψ(x,t)/∂t",
      "d²ψ(x)/dx² + V(x) = 0",
      "II.1 Równanie Schrödingera"
    ],
    [
      "21] Czym jest stan stacjonarny w mechanice kwantowej?",
      "Stanem opisanym rozwiązaniem Ψ(x,t) = ψ(x)e^(−iωt), dla którego gęstość prawdopodobieństwa |Ψ(x,t)|² = |ψ(x)|² nie zależy od czasu",
      "Stanem, w którym cząstka całkowicie się nie porusza i jej energia kinetyczna wynosi dokładnie zero",
      "Stanem, w którym potencjał V(x,t) zmienia się sinusoidalnie w czasie",
      "Stanem, dla którego funkcja falowa Ψ(x,t) jest równa zeru w całej przestrzeni",
      "II.1 Równanie Schrödingera"
    ],
    [
      "22] Jak wygląda zależne od czasu równanie Schrödingera w trzech wymiarach (3D)?",
      "iℏ ∂Ψ/∂t = −(ℏ² / 2m) · (∂²Ψ/∂x² + ∂²Ψ/∂y² + ∂²Ψ/∂z²) + VΨ",
      "iℏ ∂Ψ/∂t = −(ℏ² / 2m) · (∂Ψ/∂x + ∂Ψ/∂y + ∂Ψ/∂z) + VΨ",
      "iℏ ∂²Ψ/∂t² = −(ℏ² / 2m) · (∂²Ψ/∂x² + ∂²Ψ/∂y² + ∂²Ψ/∂z²) + VΨ",
      "−(ℏ² / 2m) · (∂²ψ/∂x² + ∂²ψ/∂y² + ∂²ψ/∂z²) = 0",
      "II.1 Równanie Schrödingera"
    ]
  ]
};
