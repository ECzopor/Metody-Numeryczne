// BANK PYTAŃ. Format: [pytanie, POPRAWNA, zła1, zła2, zła3, "opcjonalna etykieta"]
// Pierwsza odpowiedź jest zawsze poprawna (lub tablica poprawnych, patrz niżej), strona sama tasuje kolejność A/B/C/D.
// Etykieta (szósty element) pokazuje się jako znaczek, np. "kolos 2023 A".
// Nowy dział: dodaj kolejny klucz. Nowe pytanie: dopisz tablicę na końcu działu.
// Pytanie z WIELOMA poprawnymi: drugi element jest tablicą poprawnych, np.
//   ["Pytanie?", ["poprawna 1","poprawna 2"], "zła 1", "zła 2"]
// Zawsze wychodzi 4 odpowiedzi: liczba poprawnych + liczba złych = 4. Z etykietą: puste miejsca uzupełnij "" (etykieta musi być szóstym elementem).
const BANK = {
  "Reprezentacja zmiennoprzecinkowa oraz błędy numeryczne": [
    [
      "Jak w standardowej reprezentacji zmiennoprzecinkowej wzrost wartości cechy wpływa na odległości pomiędzy kolejnymi dokładnie reprezentowanymi liczbami? (Odległość rozumianą jako bezwzględną wartość różnicy).",
      [
        "zwiększa je."
      ],
      "nie wpływa.",
      "zwiększa dla liczb dodatnich i zmniejsza dla ujemnych.",
      "zmniejsza je."
    ],
    [
      "Zbiory liczb dokładnie reprezentowanych w formacie zmiennoprzecinkowym (p bitów mantysy): jak mają się liczności w [1, 2) i w [2, 4)?",
      "Są takie same i równe 2^p",
      "W [2, 4) jest dwa razy więcej niż w [1, 2)",
      "W [1, 2) jest dwa razy więcej niż w [2, 4)",
      "Obie liczności są równe 2^(p+1)",
      "kolos 25/26, kartkówka 2024"
    ],
    [
      "Błąd numeryczny ilorazu różnicowego (f(x+h)−f(x))/h jako przybliżenia pochodnej, w zależności od kroku h:",
      "Maleje, gdy zmniejszamy h do pewnej wartości minimalnej (okolice pierwiastka z dokładności maszynowej), a potem rośnie",
      "Jest tym mniejszy, im krótszy jest krok h",
      "Zależy od h w sposób nieregularny w całym zakresie h",
      "Nie zależy od długości kroku h",
      "kolos 25/26"
    ],
    [
      "a ∈ [1, 2), b ∈ (−2, −1] są zmiennymi typu double, c = a + b. Zmienna c może mieć wartość (zaznacz wszystkie poprawne):",
      [
        "0,5",
        "ε",
        "0"
      ],
      "ε/16",
      "",
      "",
      "kolos 25/26"
    ],
    [
      "Wskaż prawdziwe zdanie o błędach numerycznych w zadaniu wyznaczania współczynników wielomianu.",
      "Różne algorytmy zastosowane do tego samego zadania mogą powodować różne błędy numeryczne",
      "Każdy algorytm dla stopnia n ≤ 4 da wynik z dokładnie takim samym błędem",
      "Na błąd numeryczny nie ma wpływu wybór algorytmu, jeżeli jest poprawny",
      "Wyniki obliczeń dla wielomianów stopnia n ≤ 4 są zawsze dokładne",
      "kolos 25/26"
    ],
    [
      "Które z liczb są reprezentowane w formacie zmiennoprzecinkowym (float/double) bez błędu zaokrąglenia?",
      [
        "17,5",
        "3/8",
        "1,25"
      ],
      "0,2",
      "",
      "",
      "kolos 25/26"
    ],
    [
      "Oblicz błąd bezwzględny aproksymacji x = −6,6 za pomocą x′ = −6,65.",
      "0,05",
      "0,5",
      "0,0076",
      "0,15",
      "kartkówka 2024"
    ],
    [
      "Oblicz błąd względny aproksymacji x = 9,4 za pomocą x′ = 8,9 (liczba z przedziału [0,1]).",
      "≈ 0,053",
      "0,5",
      "≈ 0,056",
      "0,0053",
      "kolos 22"
    ],
    [
      "Błąd względny: wartość faktyczna 5,5, zmierzona 5. Ile wynosi błąd względny?",
      "≈ 0,09",
      "0,5",
      "≈ 0,1",
      "0,9",
      "kartkówka 2024"
    ],
    [
      "W IEEE 754 float64 ma 11 bitów cechy i 52 bity mantysy. Które zdania byłyby prawdziwe, gdyby cecha miała 10 bitów, a mantysa 53?",
      [
        "Maksymalny błąd względny zaokrąglenia zmaleje 2 razy",
        "Średnica przedziału reprezentowanych wartości zmaleje 2⁵¹² razy"
      ],
      "Maksymalny błąd względny zaokrąglenia wzrośnie 2 razy",
      "Dokładność maszynowa ε wzrośnie 2⁵³ razy",
      "",
      "kartkówka 2024"
    ],
    [
      "Wszystkie liczby całkowite z przedziału P są reprezentowane w double bez błędu zaokrąglenia (implikacja). To zdanie jest prawdziwe, gdy P jest przedziałem (zaznacz wszystkie prawidłowe):",
      [
        "[0, 2⁵⁰]",
        "[−308, 308]"
      ],
      "[0, 10³⁰⁸]",
      "[−1,7·10³⁰⁸, 1,7·10³⁰⁸]",
      "",
      "kolos 2024"
    ],
    [
      "W reprezentacji zmiennoprzecinkowej zgodnej z IEEE 754 (zaznacz wszystkie prawdziwe):",
      [
        "występują dwa zera (dodatnie i ujemne)",
        "maksymalny błąd względny reprezentacji liczby jest stały",
        "można zapisać bez błędu wszystkie liczby całkowite z pewnego ograniczonego przedziału"
      ],
      "jeden z bitów mantysy reprezentuje jej znak",
      "",
      "",
      "kolos 2024"
    ],
    [
      "Jak wzrost wartości cechy wpływa na odległości między kolejnymi dokładnie reprezentowanymi liczbami?",
      "Zwiększa je",
      "Zmniejsza je",
      "Nie wpływa",
      "Zwiększa dla liczb dodatnich i zmniejsza dla ujemnych",
      "kolos 2024"
    ],
    [
      "Liczby dualne są jednym ze sposobów implementacji:",
      "metody różniczkowania automatycznego w przód.",
      "metod różniczkowania numerycznego.",
      "metod różniczkowania symbolicznego.",
      "metod różniczkowania za pomocą ilorazów różnicowych.",
      "kolos 25/26"
    ],
    [
      "Wybierz prawdziwe stwierdzenia dotyczące metod różniczkowania symbolicznego (zaznacz wszystkie poprawne):",
      [
        "dają najbardziej dokładne wyniki",
        "cechuje je duża złożoność obliczeniowa"
      ],
      "dają gorsze wyniki niż różniczkowanie automatyczne.",
      "cechuje je niewielka złożoność obliczeniowa.",
      "kolos 25/26"
    ],
    [
      "Metoda ilorazów różnicowych dla funkcji analitycznej f. Wybierz wszystkie prawdziwe zdania:",
      [
        "W algorytmie obliczania pochodnej metodą ilorazów z urojonym krokiem ih nie jest wykonywana operacja odejmowania dwóch wartości funkcji f.",
        "Minimalny błąd ε(h) przybliżenia pochodnej metodą ilorazów różnicowych z krokiem urojonym jest mniejszy od minimalnego błędu analogicznej metody z krokiem rzeczywistym."
      ],
      "Metody ilorazów różnicowych wymagają znajomości wzoru funkcji pochodnej.",
      "Gdy h jest rzeczywiste i h → 0, błąd ε(h) metody ilorazów różnicowych monotonicznie dąży do zera.",
      "kolos 25/26"
    ],
    [
      "Wskazać zdania prawdziwe o błędzie względnym i bezwzględnym:",
      "Błąd względny jest wielkością bezwymiarową.",
      "Błąd bezwzględny jest zawsze bezwymiarowy.",
      "Błąd względny można zawsze obliczyć także wtedy, gdy wartość dokładna wynosi 0.",
      "Błąd bezwzględny może być ujemny.",
      "kartkówka 2024"
    ],
    [
      "Dwie liczby: x = 0,25 oraz y = 8 są pamiętane w formacie zmiennoprzecinkowym. Po wykonaniu mnożenia wynik z = x * y zapisano także w tym formacie (wartość dokładna iloczynu wynosi 2). Wybierz poprawną odpowiedź:",
      "Błąd względny wyniku z jest dokładnie taki sam, jak błąd względny zaokrąglenia liczby 0,25 (oraz liczby 8 — oba wynoszą 0).",
      "Błąd względny wyniku z może być większy od błędu względnego zaokrąglenia liczby 0,25.",
      "Błąd bezwzględny wyniku z jest taki sam jak błąd bezwzględny zaokrąglenia liczby 0,25, nawet gdyby był niezerowy.",
      "Żadne z tych zdań nie jest prawdziwe.",
      "kolos 2024"
    ],
    [
      "Postaci liczb w formacie zmiennoprzecinkowym IEEE 754 double (001 0000000000000 – realmin, 3ff 0000000000000 – 1, 400 0000000000000 – 2, 7fe fffffffffffff – realmax). L[a, b] oznacza liczbę kodów w [a, b]. Zaznacz wszystkie prawdziwe zdania:",
      [
        "Kod liczby 8 − ε w formacie zmiennoprzecinkowym to: 401 fffffffffffff"
      ],
      "L[realmin, 1] = L[1, 2]",
      "L[realmin, 2] = L[2 − ε, realmin]",
      "Kod liczby 8 − ε w formacie zmiennoprzecinkowym to: 402 0000000000000",
      "kolos 22"
    ],
    [
      "Niech realmax oznacza maksymalną liczbę wymierną mniejszą od INF, a p liczbę bitów mantysy. Wskaż przedział, z którego wszystkie liczby całkowite są zapisywane w formacie zmiennoprzecinkowym bez błędu zaokrąglenia:",
      "[−2ᵖ⁺¹, 2ᵖ⁺¹]",
      "[−realmax, realmax]",
      "[0, realmax]",
      "Każda liczba całkowita jest reprezentowana bez błędu zaokrąglenia.",
      "kolos 22"
    ],
    [
      "Oblicz błąd względny aproksymacji x = 5,5 za pomocą x′ = 5. Wynik podaj w postaci liczby z przedziału [0, 1].",
      "0,0909",
      "0,5",
      "0,1",
      "0,05",
      "kolos 22"
    ],
    [
      "Załóżmy, że mantysa jest zapisywana w polu o długości p bitów. Wtedy maksymalny względny błąd zaokrąglenia liczby z przedziału [4, 8) wynosi:",
      "2⁻ᵖ (przy zaokrąglaniu do najbliższej: 2⁻ᵖ⁻¹)",
      "2⁻ᵖ⁺¹",
      "0,5 · 2ᵖ",
      "2ᵖ",
      "kolos 22"
    ],
    [
      "Oblicz błąd bezwzględny aproksymacji x = −9,6 za pomocą x′ = −9,5:",
      "0,1",
      "0,01041",
      "−0,1",
      "19,1",
      "kolos 22"
    ],
    [
      "Standard IEEE 754 dotyczy:",
      "reprezentacji liczb zmiennoprzecinkowych",
      "reprezentacji liczb stałoprzecinkowych",
      "realizacji operacji matematycznych w procesorze x86",
      "reprezentacji liczb typu int",
      "kolos 22"
    ],
    [
      "Oblicz błąd względny aproksymacji x = 8,7 za pomocą x′ = 8,8. Wynik podaj w postaci liczby z przedziału [0, 1].",
      "0,01149",
      "0,1",
      "0,01136",
      "0,087",
      "kolos 22"
    ],
    [
      "Niech x oznacza najlepsze możliwe w danej maszynie przybliżenie wartości liczby π. Załóżmy, że błąd bezwzględny tego przybliżenia wynosi δ. Błąd bezwzględny wyniku operacji dzielenia x / 8 jest równy:",
      "= δ / 8",
      "= δ",
      "= 8δ",
      "> δ",
      "kolos 22"
    ],
    [
      "Jak nazywa się błąd powstający na skutek przybliżenia sumy szeregu nieskończonego sumą skończoną?",
      "Błąd obcięcia",
      "Błąd zaokrąglenia",
      "Błąd niedomiaru",
      "Błąd niedoszacowania",
      "kolos 22"
    ],
    [
      "Oblicz błąd względny aproksymacji x = 7,7 za pomocą x′ = 6,93. Wynik podaj w postaci liczby z przedziału [0, 1].",
      "0,1",
      "0,77",
      "0,111",
      "0,077",
      "kolos 22"
    ],
    [
      "Oblicz błąd względny aproksymacji x = −8,4 za pomocą x′ = −9. Wynik podaj w postaci liczby z przedziału [0, 1].",
      "≈ 0,0714",
      "0,6",
      "≈ 0,0667",
      "0,084",
      "kolos 22"
    ]
  ],
  "Iteracyjne metody rozwiązywania równań nieliniowych": [
    [
      "W którym przypadku metoda Newtona-Raphsona (stycznych) z pewnością zbiega do rozwiązania?",
      "Gdy funkcja jest liniowa.",
      "Gdy funkcja jest kombinacją liniową funkcji trygonometrycznych.",
      "Gdy funkcja jest różniczkowalna.",
      "Gdy funkcja jest kwadratowa."
    ],
    [
      "Algorytm bisekcji, h = b − a to długość przedziału. Które zdania są prawdziwe?",
      [
        "Po 10 iteracjach długość najkrótszego wyznaczonego przedziału, w którym jest miejsce zerowe, jest równa h/2¹⁰",
        "Minimalny błąd bezwzględny, z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji, jest równy 0"
      ],
      "Minimalny błąd bezwzględny, z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji, jest równy h/2",
      "Bisekcja zawsze zbiega kwadratowo",
      "",
      "kolos 25/26"
    ],
    [
      "Funkcja nieciągła zmienia znak w punkcie nieciągłości q (f ≤ 0 dla x ≤ q, f > 0 dla x > q). Co z bisekcją?",
      "Jest zbieżna do punktu nieciągłości (przy odpowiednim wyborze przybliżeń początkowych)",
      "Nie może być stosowana dla funkcji nieciągłych",
      "Dla każdej funkcji nieciągłej nie jest zbieżna do miejsca zerowego",
      "Bez ograniczenia liczby iteracji zawsze wykonuje się nieskończenie wiele razy",
      "kolos 25/26"
    ],
    [
      "Która z metod wymaga znajomości pochodnej funkcji?",
      "Metoda Newtona-Raphsona",
      "Metoda bisekcji",
      "Metoda siecznych",
      "Metoda punktu stałego",
      "kolos 25/26"
    ],
    [
      "Dla dowolnej funkcji f (miejsce zerowe poza [−1, 1], wartości f z dokładnością 2 cyfr) która metoda zagwarantuje błąd względny < 10⁻⁸?",
      "Bisekcji (połowienia)",
      "Stycznych (Newtona-Raphsona)",
      "Regula falsi",
      "Żadna z wymienionych",
      "kartkówka 2024"
    ],
    [
      "Który warunek w metodzie bisekcji zawsze uniemożliwia rozpoczęcie iteracji?",
      "f(a) i f(b) są tego samego znaku",
      "f(a) = 0",
      "b − a < tol",
      "f(a) < f(b)",
      "kartkówka 2024"
    ],
    [
      "Metoda rozwiązywania równania, w której długość przedziału maleje do zera, gdy liczba iteracji dąży do nieskończoności, to metoda:",
      "bisekcji",
      "Newtona",
      "siecznych",
      "iteracji prostej",
      "kartkówka 2024"
    ],
    [
      "Stosując różne metody iteracyjne otrzymano ciągi błędów. Który ciąg jest zbieżny z wykładnikiem 2?",
      "1.0, 1e-1, 1e-2, 1e-4, 1e-8, 1e-16, …",
      "1.0, 0.1, 0.01, 0.001, 0.0001, …",
      "1.0, 1e-2, 1e-4, 1e-6, 1e-8, 1e-10, …",
      "1.0, 0.5, 0.25, 0.125, 0.0625, …",
      "kolos 2024"
    ],
    [
      "Które z poniższych warunków można wykorzystać jako kryteria stopu w metodach iteracyjnych (tol – tolerancja)?",
      [
        "|f(xₙ)| < tol",
        "|xₙ − xₙ₋₁| < tol",
        "liczba wykonanych iteracji przekracza zadaną wartość maksymalną"
      ],
      "f(xₙ) < tol",
      "",
      "",
      "kolos 2024"
    ],
    [
      "W którym przypadku metoda Newtona-Raphsona z pewnością zbiega do rozwiązania?",
      "Gdy funkcja jest liniowa",
      "Gdy funkcja jest ciągła",
      "Gdy funkcja jest kwadratowa",
      "Gdy funkcja jest różniczkowalna",
      "kolos 2024"
    ],
    [
      "Jeżeli jednokrotne obliczenie f(x) jest bardzo kosztowne, to które metody oprócz pierwszej iteracji nie wymagają nadmiernie większego kosztu (obliczają tylko jedną wartość funkcji na krok)? Wybierz wszystkie poprawne:",
      [
        "Metoda bisekcji",
        "Metoda iteracji prostej",
        "Metoda siecznych"
      ],
      "Metoda Newtona z numerycznym obliczaniem pochodnej w każdym kroku",
      "",
      "kartkówka 2024"
    ],
    [
      "Metoda Δ² Aitkena (wybierz wszystkie poprawne):",
      [
        "może wykorzystać (jako dane wejściowe) ciąg iteracyjny zbieżny liniowo, ale o stałej zbieżności > 1.",
        "wymaga obliczenia ciągu przybliżeń rozwiązania, który jest zbieżny liniowo."
      ],
      "generuje ciąg przybliżeń, którego wykładnik zbieżności jest zawsze równy 2.",
      "zwiększa dwukrotnie stałą zbieżności ciągu przybliżeń.",
      "kolos 22"
    ],
    [
      "Która z niżej wymienionych metod ma w ogólnym przypadku najniższy współczynnik/wykładnik zbieżności (jest najwolniej zbieżna)?",
      "Metoda bisekcji",
      "Metoda siecznych",
      "Metoda Newtona (Newtona-Raphsona)",
      "Metoda Brenta-Dekkera",
      "kolos 22"
    ],
    [
      "Modyfikacja metody stycznych prowadząca do metody nazywanej „Uproszczoną metodą Newtona” odróżnia się od oryginalnej metody stycznych tym, że:",
      "obliczanie wartości pochodnej f′(xᵢ) jest zastąpione przyjęciem, że f′(xᵢ) = f′(x₀).",
      "nie wymaga obliczania pochodnej funkcji nawet w punkcie startowym.",
      "w każdej iteracji wartość pochodnej funkcji jest przybliżana skończonym ilorazem różnicowym.",
      "iteracje są kończone, gdy funkcja pierwszy raz zmieni znak.",
      "kolos 22"
    ],
    [
      "Metodę Steffensena rozwiązywania równania nieliniowego można interpretować jako modyfikację metody siecznych lub stycznych. Modyfikacja ta prowadzi do (zaznacz wszystkie prawdziwe opcje):",
      [
        "zwiększenia rzędu (wykładnika) zbieżności w stosunku do rzędu metody siecznych.",
        "zwiększenia kosztu obliczeniowego jednej iteracji — w stosunku do metody siecznych."
      ],
      "uzyskania bezwarunkowej gwarancji zbieżności ciągu iteracyjnego.",
      "zmniejszenia kosztu obliczeniowego jednej iteracji — w stosunku do metody stycznych.",
      "kolos 22"
    ],
    [
      "Miejsca zerowe funkcji f(x) = tg(1 − x) − x są punktami stałymi funkcji iteracji prostej φ(x), gdy (zaznacz wszystkie prawidłowe możliwości):",
      [
        "φ(x) = tg(1 − x)",
        "φ(x) = 2x − tg(1 − x)",
        "φ(x) = 1 − arctg(x)"
      ],
      "φ(x) = tg(1 − x) − 2x",
      "",
      "kolos 22"
    ],
    [
      "Jeżeli w metodzie siecznych x⁽ᵏ⁾, x⁽ᵏ⁺¹⁾ oznaczają 2 kolejne przybliżenia miejsca zerowego funkcji f(x), to dobrym kryterium stopu jest warunek:",
      "Jeżeli |x⁽ᵏ⁺¹⁾ − x⁽ᵏ⁾| < AbsTol to stop (gdzie AbsTol jest dopuszczalnym błędem bezwzględnym)",
      "x⁽ᵏ⁺¹⁾ == x⁽ᵏ⁾ (Jeżeli zachodzi dokładna równość to stop)",
      "Jeżeli f(x⁽ᵏ⁺¹⁾) * f(x⁽ᵏ⁾) < 0 to stop",
      "Jeżeli x⁽ᵏ⁺¹⁾ jest przeciwnego znaku niż x⁽ᵏ⁾, to stop",
      "kolos 22"
    ],
    [
      "Jeżeli funkcją iteracji prostej φ(x) (dla metody „Fixed point”) jest funkcja φ(x) = 1 − arctg(x), to (wybierz najmocniejsze prawdziwe twierdzenie):",
      "warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu — będzie zbieżny albo niezbieżny w zależności od wyboru punktu startowego; jeżeli ciąg będzie zbieżny, to zbieżność będzie liniowa.",
      "warunek wystarczający zbieżności gwarantuje, że otrzymany ciąg iteracyjny na pewno będzie zbieżny niezależnie od punktu startowego (rząd zbieżności = 1).",
      "ciąg iteracyjny na pewno nie będzie zbieżny.",
      "jeżeli ciąg będzie zbieżny, to rząd zbieżności będzie większy od 1, ale mniejszy od 2.",
      "kolos 22"
    ],
    [
      "Które metody (spośród wymienionych w odpowiedziach) można zastosować do obliczania zer dwukrotnych funkcji (tj. takich, w których f(x̄) = 0, f′(x̄) = 0 i f″(x̄) ≠ 0)? Wybierz wszystkie poprawne:",
      [
        "Metoda stycznych (Newtona)",
        "Metoda siecznych"
      ],
      "Metoda bisekcji (połowienia)",
      "Reguła falsi",
      "kolos 22"
    ],
    [
      "Metoda bisekcji: aₙ < bₙ oznaczają granice przedziału obliczonego w n-tej iteracji, a Δₙ = |xₙ − x̄| oznacza bezwzględny błąd wyznaczenia miejsca zerowego. Zaznacz wszystkie prawidłowe odpowiedzi:",
      [
        "Δ₀ < (b₀ − a₀) / 2",
        "Δₙ < 2⁻ⁿ⁻¹ (b₀ − a₀)"
      ],
      "Δₙ < 2⁻ⁿ⁻¹ (aₙ + bₙ)",
      "Δₙ < (bₙ + aₙ) / (n + 1)",
      "kolos 22"
    ],
    [
      "W których metodach wyznaczenie kolejnego przybliżenia x⁽ᵏ⁺¹⁾ miejsca zerowego może okazać się niemożliwe (np. przez dzielenie przez zero) nawet przy spełnieniu warunków początkowych i ciągłości/różniczkowalności funkcji?",
      "tylko w metodzie siecznych i metodzie stycznych",
      "tylko w metodzie siecznych i regule falsi",
      "tylko w metodzie stycznych i regule falsi",
      "tylko w metodzie stycznych",
      "kolos 22"
    ]
  ],
  "Rozwiązywanie nieosobliwych układów równań liniowych": [
    [
      "Wektor x=[0, 1, 0]^T nie jest wektorem jednostkowym gdy przyjmiemy normę:",
      [
        "Dla każdej z wymienionych norm jest wektorem jednostkowym"
      ],
      "|| ||_2",
      "|| ||_1",
      "|| ||_∞"
    ],
    [
      "Czym charakteryzuje się każda macierz diagonalnie dominująca?",
      [
        "Wartość bezwzględna i-tego elementu głównej przekątnej jest większa od sumy wartości bezwzględnych pozostałych elementów i-tego wiersza."
      ],
      "Jest macierzą dobrze uwarunkowaną.",
      "Jest symetryczna i dodatnio określona.",
      "Wartość i-tego elementu głównej przekątnej jest większa od sumy wartości pozostałych elementów i-tego wiersza."
    ],
    [
      "Efekt Rungego to",
      [
        "Pogorszenie jakości interpolacji wielomianowej wraz ze wzrostem liczby węzłów."
      ],
      "Pogorszenie jakości interpolacji wielomianowej wraz ze spadkiem liczby węzłów.",
      "Poprawa jakość interpolacji będąca efektem większej liczby węzłów (mamy więcej danych, więc możemy dokładniej interpolować daną funkcję).",
      "Zjawisko związane z działaniem metody Rungego-Kutty czwartego rzędu (ode45)."
    ],
    [
      "Metody iteracyjne rozwiązywania układu równań liniowych Ax = b.",
      [
        "Wektor (b) nie ma wpływu na zbieżność iteracyjnych metod rozwiązywania układów równań (tj. wartości elementów wektora (b) nie mają wpływu na to, czy ciąg iteracyjny będzie / nie będzie zbieżny)."
      ],
      "Punktem startowym nie może być wektor zerowy (wszystkie elementy wektora równe zero).",
      "O tym, czy ciąg iteracyjny będzie / nie będzie zbieżny decyduje wybór punktu startowego.",
      "Dla każdej wartości współczynnika relaksacji ω metoda relaksacyjna jest szybciej zbieżna niż metoda Jacobiego."
    ],
    [
      "Oblicz wskaźnik/współczynnik uwarunkowania (cond(A)) poniższej macierzy. Wykorzystaj normę kolumnową (poniższa macierz ma wymiary 2 na 2, kolejne wiersze tekstu to kolejne wiersze macierzy). -6, 0 / 0, -4",
      "1.5",
      "10",
      "1",
      "-10"
    ],
    [
      "Oblicz wskaźnik/współczynnik uwarunkowania (cond(A)) poniższej macierzy. Wykorzystaj normę kolumnową (poniższa macierz ma wymiary 2 na 2, kolejne wiersze tekstu to kolejne wiersze macierzy). 7, 0 / 0, 3.5",
      "2",
      "7",
      "-3,5",
      "10.5"
    ],
    [
      "Które z wymienionych wektorów są wektorami jednostkowymi, jeżeli w przestrzeni R2 przyjmujemy normę || ||∞?",
      [
        "Wektor o współrzędnych [1, -1].",
        "Wektor o współrzędnych [-1,0]."
      ],
      "Wektor o współrzędnych [1.5, -0.5].",
      "Wektor o współrzędnych [0.6, 0.8]."
    ],
    [
      "Podręcznikowym przykładem macierzy źle uwarunkowanej jest:",
      "Macierz Hilberta",
      "Macierz jednostkowa",
      "Macierz obrotu o kąt π/2",
      "Macierz Van der Waalsa",
      "kolos 25/26, kolos 2024"
    ],
    [
      "Nie znamy dokładnego rozwiązania Ax = b. Obliczone numerycznie rozwiązanie to x̃. Jak sprawdzić, czy błąd Δ rozwiązania jest dostatecznie mały?",
      "Obliczyć iloczyn b̃ = Ax̃ oraz błąd Δ = ‖b̃ − b‖₂",
      "Rozwiązać układ drugi raz i obliczyć Δ = ‖x̃₂ − x̃‖₂",
      "Obliczyć Δ = ‖x̃ − b‖₂",
      "Obliczyć Δ = ‖x̃‖₂",
      "kolos 25/26"
    ],
    [
      "W których algorytmach (metodach) NIE stosuje się kryterium stopu (sprawdzającego, czy liczba wykonanych iteracji nie przekracza zadanej wartości granicznej)?",
      [
        "W metodzie Gaussa (eliminacja Gaussa)",
        "W procesie ortogonalizacji Grama-Schmidta"
      ],
      "W metodach SOR, np. Younga",
      "W algorytmie QR dla wartości własnych",
      "",
      "kolos 25/26"
    ],
    [
      "Zaznacz zdania prawdziwe o wyborze elementu głównego (pivotingu).",
      [
        "Pivoting w i-tym etapie algorytmu Gaussa polega na takiej permutacji wierszy (lub kolumn) i, i+1, …, n, aby wartość bezwzględna elementu na przekątnej głównej była największa",
        "Celem pivotingu jest zmniejszenie błędu numerycznego rozwiązania nieosobliwego układu równań"
      ],
      "Celem pivotingu jest zmniejszenie wskaźnika uwarunkowania macierzy",
      "Pivoting umożliwia znalezienie jednoznacznego rozwiązania osobliwego układu równań",
      "",
      "kolos 25/26, kartkówka 2024"
    ],
    [
      "Ile razy wykonywany jest wybór elementu głównego podczas eliminacji Gaussa z pivotingiem (macierz n × n)?",
      "n − 1 razy",
      "n razy",
      "Tylko raz",
      "n² razy",
      "kartkówka 2024"
    ],
    [
      "Dla każdej macierzy A_{n×n} o skończonych elementach:",
      "0 ≤ ‖A‖ < ∞",
      "1 ≤ ‖A‖ < ∞",
      "‖A‖∞ ≥ 1",
      "‖A‖₁ ≤ 1",
      "kolos 2024"
    ],
    [
      "Rozwiązanie którego układu Ax = b wymaga najmniejszej liczby operacji arytmetycznych? Gdy A jest macierzą:",
      "diagonalną",
      "ortogonalną",
      "pełną (każdy element ≠ 0)",
      "trójkątną",
      "kolos 2024"
    ],
    [
      "Wektor x = [1/4, √2/2, 1/4]ᵀ jest jednostkowy, gdy przyjmiemy normę:",
      "Dla żadnej z wymienionych norm nie jest jednostkowy",
      "‖ ‖∞",
      "‖ ‖₁",
      "‖ ‖₂",
      "kolos 2024"
    ],
    [
      "Czym charakteryzuje się każda macierz diagonalnie dominująca?",
      "|aᵢᵢ| jest większe od sumy wartości bezwzględnych pozostałych elementów i-tego wiersza",
      "Jest symetryczna i dodatnio określona",
      "Jest dobrze uwarunkowana",
      "Jej wartości własne są wyłącznie dodatnie",
      "kolos 2024"
    ],
    [
      "Które z metod/macierzy można wykorzystać w rozwiązywaniu układów równań liniowych (jako jeden lub więcej kroków algorytmu)?",
      [
        "Rozkład LU",
        "Rozkład QR",
        "Pseudoodwrotność Moore'a-Penrose'a"
      ],
      "Metodę bisekcji",
      "",
      "",
      "kolos 2024"
    ],
    [
      "Metody iteracyjne rozwiązywania Ax = b. Które zdania są prawdziwe?",
      [
        "Jeżeli dla danego układu metoda Jacobiego jest zbieżna, to metoda Gaussa-Seidla też jest zbieżna",
        "Wartości elementów wektora b nie mają wpływu na to, czy ciąg iteracyjny będzie zbieżny"
      ],
      "O zbieżności decyduje wybór punktu startowego",
      "Dla każdego ω metoda relaksacyjna jest szybciej zbieżna niż Jacobiego",
      "",
      "kolos 2024"
    ],
    [
      "Jaką macierz musimy mieć, aby otrzymać rozwiązanie algorytmem podstawiania wstecz?",
      "Trójkątną (górną)",
      "Diagonalną",
      "Symetryczną",
      "Ortogonalną",
      "kartkówka 2024"
    ],
    [
      "Dla macierzy m × n wzór ‖A‖ = max_{i=1..m} Σⱼ |aᵢⱼ| opisuje normę:",
      "∞",
      "1",
      "2",
      "0",
      "kolos 22"
    ],
    [
      "Co to jest uwarunkowanie zadania (problemu)?",
      "Wrażliwość rozwiązania zadania na małe zmiany (zaburzenia) danych wejściowych. Zadanie jest źle uwarunkowane, gdy małe zmiany danych dają duże zmiany wyniku",
      "Własność użytego algorytmu: błędy nie narastają gwałtownie w trakcie obliczeń",
      "Liczba bitów mantysy, z którą wykonujemy obliczenia",
      "Różnica między rozwiązaniem dokładnym a rozwiązaniem otrzymanym numerycznie"
    ],
    [
      "Które z poniższych są przykładami zadań (macierzy) źle uwarunkowanych?",
      [
        "Macierz Hilberta",
        "Macierz Vandermonde'a dużego rozmiaru (np. 15×15 dla węzłów 1, …, 15)"
      ],
      "Macierz jednostkowa",
      "Macierz ortogonalna"
    ],
    [
      "Co to jest stabilność (numeryczna)?",
      "Własność algorytmu: nie powoduje gwałtownego narastania błędów w trakcie obliczeń",
      "Własność zadania: małe zmiany danych dają małe zmiany wyniku",
      "Własność macierzy: wszystkie jej wartości własne są dodatnie",
      "Własność komputera: dokładność maszynowa jest mniejsza niż 10⁻¹⁶"
    ],
    [
      "Jak wygląda norma 1 wektora x ∈ ℝⁿ?",
      "‖x‖₁ = Σᵢ |xᵢ|",
      "‖x‖₁ = maxᵢ |xᵢ|",
      "‖x‖₁ = √(Σᵢ xᵢ²)",
      "‖x‖₁ = Σᵢ xᵢ (bez wartości bezwzględnych)"
    ],
    [
      "Jak wygląda norma 2 (euklidesowa) wektora x ∈ ℝⁿ?",
      "‖x‖₂ = √(Σᵢ xᵢ²)",
      "‖x‖₂ = Σᵢ |xᵢ|",
      "‖x‖₂ = Σᵢ xᵢ²",
      "‖x‖₂ = maxᵢ |xᵢ|"
    ],
    [
      "Jak wygląda norma ∞ wektora x ∈ ℝⁿ?",
      "‖x‖∞ = maxᵢ |xᵢ|",
      "‖x‖∞ = Σᵢ |xᵢ|",
      "‖x‖∞ = √(Σᵢ xᵢ²)",
      "‖x‖∞ = minᵢ |xᵢ|"
    ],
    [
      "Jak definiuje się normę macierzy A indukowaną przez normę wektorową?",
      "‖A‖ₚ = max po x ≠ 0 z ‖Ax‖ₚ / ‖x‖ₚ",
      "‖A‖ₚ = min po x ≠ 0 z ‖Ax‖ₚ / ‖x‖ₚ",
      "‖A‖ₚ = ‖Ax‖ₚ · ‖x‖ₚ",
      "‖A‖ₚ = Σᵢ aᵢᵢ"
    ],
    [
      "Czym jest norma p = 1 macierzy?",
      "Maksimum z sum modułów elementów po kolumnach",
      "Maksimum z sum modułów elementów po wierszach",
      "Sumą modułów wszystkich elementów macierzy",
      "Pierwiastkiem z największej wartości własnej macierzy AᵀA"
    ],
    [
      "Czym jest norma p = ∞ macierzy?",
      "Maksimum z sum modułów elementów po wierszach",
      "Maksimum z sum modułów elementów po kolumnach",
      "Największym co do modułu elementem macierzy",
      "Sumą modułów elementów przekątnej"
    ],
    [
      "Czym jest norma p = 2 (spektralna) macierzy?",
      "Pierwiastkiem z największej wartości własnej macierzy AᵀA (największą wartością singularną)",
      "Maksimum z sum modułów elementów po wierszach",
      "Maksimum z sum modułów elementów po kolumnach",
      "Pierwiastkiem ze śladu macierzy AᵀA"
    ],
    [
      "Czym jest norma Frobeniusa macierzy A?",
      "Pierwiastkiem ze śladu macierzy AᵀA, czyli √(Σ|aᵢⱼ|²)",
      "Pierwiastkiem z największej wartości własnej macierzy AᵀA",
      "Sumą wartości singularnych macierzy A",
      "Śladem macierzy A"
    ],
    [
      "Czym jest norma spektralna macierzy A?",
      "Pierwiastkiem z największej wartości własnej macierzy AᵀA",
      "Sumą wartości własnych macierzy AᵀA",
      "Największą wartością własną macierzy A",
      "Pierwiastkiem ze śladu macierzy AᵀA"
    ],
    [
      "Co to jest ślad macierzy?",
      "Suma elementów na przekątnej głównej",
      "Suma wszystkich elementów macierzy",
      "Iloczyn elementów na przekątnej głównej",
      "Największy element na przekątnej głównej"
    ],
    [
      "Co to jest widmo macierzy?",
      "Zbiór wartości własnych macierzy",
      "Zbiór wektorów własnych macierzy",
      "Zbiór elementów przekątnej macierzy",
      "Rząd macierzy"
    ],
    [
      "Czym jest norma nuklearna macierzy A?",
      "Sumą wartości singularnych macierzy A (pierwiastków z wartości własnych AᵀA)",
      "Największą wartością singularną macierzy A",
      "Pierwiastkiem z sumy kwadratów elementów macierzy",
      "Sumą elementów przekątnej macierzy A"
    ],
    [
      "Co określa wskaźnik uwarunkowania macierzy A?",
      "Maksymalne możliwe powiększenie błędu względnego rozwiązania Ax = b względem błędu względnego wektora b",
      "Wartość wyznacznika macierzy A",
      "Liczbę iteracji potrzebnych do zbieżności metody Jacobiego",
      "Liczbę niezerowych elementów macierzy A"
    ],
    [
      "Jaki jest wzór na wskaźnik uwarunkowania macierzy A?",
      "cond(A) = ‖A‖ · ‖A⁻¹‖",
      "cond(A) = ‖A‖ + ‖A⁻¹‖",
      "cond(A) = ‖A‖ / ‖A⁻¹‖",
      "cond(A) = det(A) · ‖A‖"
    ],
    [
      "Jaka jest najmniejsza możliwa wartość wskaźnika uwarunkowania macierzy nieosobliwej?",
      "1",
      "0",
      "Dokładność maszynowa ε ≈ 2,22·10⁻¹⁶",
      "Nie ma dolnego ograniczenia"
    ],
    [
      "Czym jest residuum (wektor reszt) przybliżonego rozwiązania x̃ układu Ax = b?",
      "r = b − A·x̃",
      "r = x̃ − x (różnica z rozwiązaniem dokładnym)",
      "r = A·x̃ + b",
      "r = A⁻¹·b − x̃"
    ],
    [
      "Co można zrobić, aby uzyskać mniejszy błąd rozwiązania układu Ax = b?",
      [
        "Przeskalować układ: D₁AD₂y = D₁b (D₁, D₂ diagonalne)",
        "Iteracyjnie poprawić rozwiązanie: r = b − Ax̃, rozwiązać Ah = r, podstawić x̃ := x̃ + h"
      ],
      "Zastąpić układ układem AᵀAx = Aᵀb",
      "Pomnożyć tylko wektor b przez dużą stałą"
    ],
    [
      "Czym jest macierz wyważona wierszami?",
      "Macierz, w której suma modułów elementów w każdym wierszu jest taka sama",
      "Macierz, w której wszystkie elementy przekątnej są równe",
      "Macierz, w której suma elementów każdej kolumny wynosi zero",
      "Macierz symetryczna o równych wartościach własnych"
    ],
    [
      "Które z poniższych są podstawowymi metodami ITERACYJNEGO rozwiązywania nieosobliwego układu równań liniowych?",
      [
        "Metoda Jacobiego",
        "Metoda Gaussa-Seidla",
        "Metody SOR"
      ],
      "Rozkład LU"
    ],
    [
      "Które z poniższych są podstawowymi metodami BEZPOŚREDNIEGO rozwiązywania nieosobliwego układu równań liniowych?",
      [
        "Metoda eliminacji Gaussa",
        "Wykorzystanie rozkładów macierzy (np. LU)"
      ],
      "Metoda Jacobiego",
      "Metody SOR"
    ],
    [
      "Na czym polegają metody iteracyjne rozwiązywania układu Ax = b?",
      "Na generowaniu ciągu przybliżeń x⁽ᵏ⁺¹⁾ = Tx⁽ᵏ⁾ + c (iteracja prosta, metoda punktu stałego) zbieżnego do rozwiązania",
      "Na sprowadzeniu macierzy A do postaci trójkątnej i podstawianiu wstecz",
      "Na wyznaczeniu macierzy odwrotnej A⁻¹ i obliczeniu x = A⁻¹b",
      "Na rozkładzie macierzy A na iloczyn macierzy ortogonalnej i trójkątnej"
    ],
    [
      "Jaka jest złożoność obliczeniowa algorytmu eliminacji Gaussa dla macierzy n × n?",
      "O(n³): eliminacja ok. n³/3, podstawianie wsteczne ok. n²/2 par operacji mnożenia i dodawania",
      "O(n²), bo dominuje podstawianie wsteczne",
      "O(n⁴)",
      "O(n!)"
    ],
    [
      "Jaka jest zaleta wyboru elementu głównego (pivotingu) w algorytmie eliminacji Gaussa?",
      "Poprawia stabilność algorytmu (unikamy dzielenia przez zero i przez bardzo małe liczby)",
      "Zmniejsza koszt eliminacji z O(n³) do O(n²)",
      "Zmniejsza wskaźnik uwarunkowania macierzy A",
      "Pozwala jednoznacznie rozwiązać układ osobliwy"
    ],
    [
      "Jaki jest warunek (wystarczający) zbieżności iteracyjnego algorytmu x⁽ᵏ⁺¹⁾ = Tx⁽ᵏ⁾ + c?",
      "Dowolna norma macierzy iteracji spełnia ‖T‖ < 1 (zbieżność nie zależy od punktu startowego)",
      "‖A‖ < 1 dla macierzy układu",
      "‖T‖ > 1 w jakiejkolwiek normie",
      "Zbieżność zależy od wyboru punktu startowego x⁽⁰⁾"
    ],
    [
      "Jak wygląda macierz iteracji metody Gaussa-Seidla (A = L + D + U)?",
      "T = −(L + D)⁻¹U",
      "T = −D⁻¹(L + U)",
      "T = −(U + D)⁻¹L",
      "T = (L + D)⁻¹U"
    ],
    [
      "Jeżeli metoda Jacobiego jest zbieżna, to (twierdzenie Steina-Rosenberga):",
      "metoda Gaussa-Seidla też jest zbieżna, i to szybciej",
      "metoda Gaussa-Seidla może być rozbieżna",
      "metoda Gaussa-Seidla jest zbieżna, ale wolniej",
      "nie można nic powiedzieć o zbieżności metody Gaussa-Seidla"
    ],
    [
      "W metodzie Gaussa-Seidla do obliczenia xᵢ⁽ᵏ⁺¹⁾ używa się:",
      "nowych wartości xⱼ⁽ᵏ⁺¹⁾ dla j < i (już obliczonych w bieżącej iteracji) oraz starych xⱼ⁽ᵏ⁾ dla j > i",
      "wyłącznie starych wartości z poprzedniej iteracji",
      "wyłącznie wartości z bieżącej iteracji, także xᵢ⁽ᵏ⁺¹⁾ po prawej stronie",
      "średniej z wartości z dwóch ostatnich iteracji"
    ],
    [
      "W metodzie Jacobiego do wyznaczenia nowych składowych x⁽ᵏ⁺¹⁾ używa się:",
      "wyłącznie starych wartości z poprzedniej iteracji x⁽ᵏ⁾",
      "nowych wartości xⱼ⁽ᵏ⁺¹⁾ dla j < i oraz starych dla j > i",
      "wyłącznie wartości z bieżącej iteracji",
      "wartości z pierwszej iteracji x⁽¹⁾"
    ],
    [
      "Na czym polega metoda SOR?",
      "Przybliżenie x⁽ᵏ⁺¹⁾ jest sumą ważoną (parametr ω) przybliżenia z metody Gaussa-Seidla i poprzedniego przybliżenia x⁽ᵏ⁾",
      "Na eliminacji Gaussa z wyborem elementu głównego zależnym od parametru ω",
      "Na rozkładzie macierzy A na iloczyn LU z parametrem ω",
      "Na uśrednianiu wyników metody Jacobiego i metody bisekcji"
    ],
    [
      "Macierz A ma cond(A) = 10⁶, a względne zaburzenie wektora b wynosi ‖δb‖/‖b‖ = 10⁻⁸. Jakie jest maksymalne możliwe względne zaburzenie rozwiązania ‖δx‖/‖x‖?",
      "10⁻²",
      "10⁻¹⁴",
      "10⁻⁸",
      "10⁶"
    ],
    [
      "Ile wynosi norma ‖A‖₁ macierzy A = [[1, −2], [3, 4]]?",
      "6",
      "4",
      "7",
      "10"
    ],
    [
      "Dana jest macierz P = [[4,1,−1,0],[1,3,−1,0],[−1,−1,5,2],[0,0,2,4]]. Które stwierdzenie jest prawdziwe?",
      "P jest ściśle przekątniowo dominująca, więc metody Jacobiego i Gaussa-Seidla są zbieżne dla dowolnego x⁽⁰⁾",
      "P nie jest dominująca, bo w wierszu 3 suma modułów poza przekątną jest większa od 5",
      "P jest dominująca, ale zbieżność gwarantuje tylko metoda Jacobiego",
      "Zbieżność metod iteracyjnych dla P zależy od wyboru punktu startowego"
    ],
    [
      "Zgodnie z twierdzeniem Kahana, dla jakich wartości parametru relaksacji ω metoda SOR może być zbieżna (aᵢᵢ ≠ 0)?",
      "0 < ω < 2",
      "ω > 1",
      "0 < ω < 1",
      "dla dowolnego ω ∈ ℝ"
    ],
    [
      "Rozwiązujesz układ Hx = b z macierzą Hilberta 15×15 (cond rzędu 10¹⁷), raz przez numpy.linalg.solve, raz przez inv(H) @ b. Co jest najtrafniejszym wnioskiem?",
      "solve jest tańsze i zwykle dokładniejsze, ale przy tak dużym cond oba wyniki mogą być obarczone ogromnym błędem",
      "inv(H) @ b jest zawsze dokładniejsze, bo macierz odwrotna jest liczona wprost",
      "Oba dają dokładne wyniki, bo normy macierzy Hilberta są małe",
      "solve nie działa dla macierzy źle uwarunkowanych"
    ],
    [
      "Na czym polega iteracyjne poprawianie rozwiązania x̃⁽ᵏ⁾ układu Ax = b?",
      "Obliczamy resztę r = b − Ax̃⁽ᵏ⁾, rozwiązujemy Ah = r i dodajemy poprawkę: x̃⁽ᵏ⁺¹⁾ = x̃⁽ᵏ⁾ + h",
      "Obliczamy resztę r = b − Ax̃⁽ᵏ⁾ i podstawiamy x̃⁽ᵏ⁺¹⁾ = r",
      "Mnożymy rozwiązanie x̃⁽ᵏ⁾ przez wskaźnik uwarunkowania cond(A)",
      "Rozwiązujemy Ah = x̃⁽ᵏ⁾ i odejmujemy h od b"
    ],
    [
      "Dla macierzy m × n wzór ‖A‖ = max_{j=1..n} Σᵢ |aᵢⱼ| opisuje normę:",
      "1",
      "∞",
      "2",
      "0",
      "kartkówka 2026"
    ],
    [
      "Dla dwóch niezerowych, pionowych (kolumnowych) wektorów a = [a₁, a₂, a₃, a₄]ᵀ oraz b = [b₁, b₂, b₃, b₄]ᵀ można wykonać operację (zaznacz wszystkie poprawne):",
      [
        "dodawania a + b",
        "mnożenia aᵀb",
        "mnożenia abᵀ"
      ],
      "mnożenia ab",
      "",
      "kolos 25/26"
    ],
    [
      "Poniższe zdania odnoszą się do metod eliminacyjnych rozwiązywania nieosobliwych układów równań liniowych. Zaznacz wszystkie prawdziwe:",
      [
        "Uzupełnienie algorytmu eliminacyjnego o wybór elementu głównego może zmniejszyć numeryczny błąd rozwiązania.",
        "Stosowanie algorytmu z wyborem elementu głównego wyklucza konieczność występowania zerowego elementu na przekątnej macierzy przed etapem zerowania elementów kolumny pod przekątną."
      ],
      "Wybór elementu głównego jest stosowany w celu zmniejszenia kosztu obliczeniowego rozwiązywania układu równań.",
      "Jeżeli skalowanie układu równań zmniejszy wskaźnik uwarunkowania 3-krotnie, to numeryczny błąd rozwiązania też zmaleje 3-krotnie.",
      "kolos 25/26"
    ],
    [
      "Zaznacz algorytmy, które można zaliczyć do grupy metod iteracyjnych typu fixed-point (wybierz wszystkie poprawne):",
      [
        "Algorytmy iteracyjnego rozwiązywania układów równań liniowych, np. Jacobiego, Gaussa-Seidela.",
        "Metoda potęgowa wyznaczania wartości i wektora własnego.",
        "Algorytm QR dla wartości i wektorów własnych."
      ],
      "Rozkład Choleskiego LLᵀ.",
      "",
      "kolos 25/26"
    ],
    [
      "Wskazać wektory znormalizowane w normie ‖·‖₂ (euklidesowej). Wybierz wszystkie poprawne:",
      [
        "[−1, 0]",
        "[0,6; 0,8]"
      ],
      "[1, −1]",
      "[0,5; 0,5]",
      "kartkówka 2024"
    ],
    [
      "Skalowanie macierzy układu równań Ax = b (zaznacz wszystkie prawdziwe):",
      [
        "Poprawne skalowanie A może poprawić wskaźnik uwarunkowania macierzy.",
        "Skalowanie może zmniejszyć zakres błędu rozwiązania."
      ],
      "Skalowanie samego wektora b poprawia uwarunkowanie układu.",
      "Skalowanie zawsze gwarantuje dokładne rozwiązanie bez błędów zaokrągleń.",
      "kartkówka 2024"
    ],
    [
      "Które z norm macierzowych można wykorzystać do obliczenia wskaźnika uwarunkowania cond(A)? Wybierz wszystkie poprawne:",
      [
        "Norma spektralna (euklidesowa indukowana).",
        "Norma nieskończoności (maksimum).",
        "Norma kolumnowa (1)."
      ],
      "Norma Frobeniusa (w klasycznej definicji normy indukowanej nie jest normą operatorową, choć bywa uogólniana — na wykładzie stosuje się normy 1, 2, ∞).",
      "",
      "kolos 2024"
    ],
    [
      "Norma ‖·‖ macierzy k · I, gdzie k ≠ 0, a I jest macierzą jednostkową o rozmiarach n × n, jest równa (dla norm indukowanych 1, 2, ∞):",
      "|k| (czyli k dla k > 0)",
      "n · k",
      "1",
      "kⁿ",
      "kolos 22"
    ],
    [
      "Oblicz wskaźnik uwarunkowania cond(A) macierzy [[50, 0], [0, 40]] wykorzystując normę kolumnową:",
      "1,25",
      "50",
      "40",
      "0,8",
      "kolos 22"
    ],
    [
      "Wzór ‖A‖ = √(max{σ(AᵀA)}) opisuje normę:",
      "2 (spektralną)",
      "∞",
      "1",
      "0",
      "kolos 22"
    ],
    [
      "Wektor x = [−1, √2/2, 1/4]ᵀ jest wektorem jednostkowym, gdy przyjmiemy normę:",
      "‖ ‖∞",
      "‖ ‖₁",
      "‖ ‖₂",
      "Dla każdej z wymienionych norm nie jest wektorem jednostkowym",
      "kolos 22"
    ],
    [
      "Wektor x = [−1/2, 1/4, −1/4]ᵀ jest wektorem jednostkowym, gdy przyjmiemy normę:",
      "‖ ‖₁",
      "‖ ‖₂",
      "‖ ‖∞",
      "Dla każdej z wymienionych norm nie jest wektorem jednostkowym",
      "kolos 22"
    ],
    [
      "Za pomocą metody przekształceń elementarnych Gaussa możemy (wybierz wszystkie poprawne):",
      [
        "Rozwiązać w skończonym czasie dowolny układ równań liniowych Ax = b z nieosobliwą macierzą kwadratową A.",
        "Znaleźć odwrotność dowolnej macierzy nieosobliwej A."
      ],
      "Rozwiązać w skończonym czasie dowolny układ równań liniowych Ax = b z osobliwą macierzą A.",
      "Znaleźć odwrotność dowolnej macierzy osobliwej A.",
      "kolos 22"
    ],
    [
      "Macierz źle uwarunkowana to macierz o:",
      "wysokim wskaźniku uwarunkowania",
      "dużej liczbie wymiarów",
      "dużej normie",
      "zerowym wyznaczniku",
      "kolos 22"
    ],
    [
      "Przedstawienie macierzy A w postaci L + D + U jest:",
      "łatwe (nie wymaga wykonywania obliczeń arytmetycznych, tylko podziału elementów)",
      "trudne i wymaga wielu iteracji",
      "przebiega wolniej niż rozkład algorytmem LU lub QR",
      "możliwe tylko dla macierzy symetrycznych",
      "kolos 22"
    ],
    [
      "Dana jest ortogonalna (ortonormalna) macierz kwadratowa A. Ile wynosi jej współczynnik uwarunkowania cond₂(A)?",
      "1",
      "0",
      "dodatni, mniejszy od 1",
      "może być większy od 1",
      "kolos 22"
    ],
    [
      "Iteracyjne poprawianie rozwiązania układu równań liniowych (wybierz wszystkie poprawne):",
      [
        "jest stosowane po otrzymaniu wyniku metody bezpośredniej.",
        "nie wymaga znajomości rozwiązania dokładnego."
      ],
      "jest stosowane jako dodatkowa iteracja w metodach iteracyjnych.",
      "wymaga wykonania w każdej iteracji etapu triangularyzacji macierzy współczynników.",
      "kolos 22"
    ],
    [
      "Należy zaznaczyć wszystkie zdania prawdziwe dotyczące skalowania i wyważania macierzy:",
      [
        "Spośród wszystkich macierzy powstających z danej macierzy A przez skalowanie wierszami, macierz wyważona wierszami ma najmniejszy wskaźnik uwarunkowania w normie ‖ ‖∞.",
        "Zmniejszenie wartości wskaźnika uwarunkowania macierzy poprzez odpowiednie skalowanie prowadzi do zmniejszenia górnego oszacowania błędu numerycznego rozwiązania układu równań liniowych.",
        "W macierzy wyważonej wierszami sumy modułów elementów każdego wiersza są równe sobie."
      ],
      "W macierzy wyważonej wierszami sumy elementów (bez modułów) każdego wiersza są równe sobie.",
      "",
      "kolos 22"
    ],
    [
      "Wektor x = [−1/2, √2/2, −1/2]ᵀ jest wektorem jednostkowym, gdy przyjmiemy normę:",
      "‖ ‖₂",
      "‖ ‖₁",
      "‖ ‖∞",
      "Dla każdej z wymienionych norm nie jest wektorem jednostkowym",
      "kolos 22"
    ]
  ],
  "Interpolacja": [
    [
      "Węzły interpolacji. Zaznacz zdania prawdziwe. Wybierz wszystkie poprawne:",
      [
        "Węzły interpolacji mają wartości takie, aby było możliwe uporządkowanie x_0 < x_1 < ... < x_n.",
        "Odległości między sąsiednimi węzłami w sześciennej interpolacji sklejanej nie muszą być takie same."
      ],
      "Wartości węzłów są dozwolone, jeżeli spełniają warunek x_0 <= x_1 <= ... <= x_n.",
      "Każdy z n-1 węzłów x_1, x_2, ..., x_{n-1} leżących wewnątrz przedziału interpolacji [x_0, x_n] może mieć dowolną wartość z przedziału otwartego (x_0, x_n)."
    ],
    [
      "Ile wielomianów stopnia co najwyżej n−1 przechodzi przez n punktów o różnych węzłach xᵢ?",
      "Dokładnie jeden",
      "Żaden",
      "Nieskończenie wiele",
      "Dokładnie n"
    ],
    [
      "Jaki wymiar ma macierz Vandermonde'a przy interpolacji w 5 węzłach?",
      "5 × 5",
      "4 × 5",
      "5 × 4",
      "6 × 6"
    ],
    [
      "Co można powiedzieć o macierzy Vandermonde'a dla dużych n?",
      "Jest źle uwarunkowana: wskaźnik uwarunkowania szybko rośnie",
      "Jest zawsze dobrze uwarunkowana, bo jest kwadratowa",
      "Jest diagonalnie dominująca",
      "Jest zawsze macierzą jednostkową"
    ],
    [
      "Co jest potrzebne, aby wykorzystać wzór na błąd interpolacji Lagrange'a f(x) − Lₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n+1)! · Π(x − xᵢ)?",
      "Oszacowanie (n+1)-szej pochodnej f w przedziale oraz wartości iloczynu Π(x − xᵢ)",
      "Tylko wartości f w węzłach",
      "Wyznacznik macierzy Vandermonde'a",
      "Znajomość drugiej pochodnej f na krańcach przedziału"
    ],
    [
      "Na czym polega efekt Rungego?",
      "Dodawanie równoodległych węzłów może pogorszyć interpolację, zwłaszcza na krańcach przedziału",
      "Błąd interpolacji zawsze maleje wraz z liczbą węzłów",
      "Funkcje sklejane przestają być ciągłe",
      "Macierz Vandermonde'a staje się osobliwa"
    ],
    [
      "Jak można zmniejszyć efekt Rungego?",
      "Użyć węzłów Czebyszewa (zagęszczonych przy krańcach przedziału)",
      "Zmniejszyć liczbę węzłów do 2",
      "Użyć macierzy Hilberta",
      "Zwiększyć dokładność obliczeń wskaźnika uwarunkowania"
    ],
    [
      "Funkcje φ₀,…,φₙ₋₁ tworzą bazę liniowo niezależną. Co z tego wynika dla interpolacji Φ(x) = Σ aᵢφᵢ(x)?",
      "Współczynniki aᵢ wyznacza się z układu n równań liniowych, a φᵢ mogą zależeć od x nieliniowo",
      "Funkcje φᵢ muszą być liniowe względem x",
      "Współczynniki trzeba wyznaczać metodami nieliniowymi",
      "Interpolacja jest wtedy niejednoznaczna"
    ],
    [
      "Sześcienna funkcja sklejana na n podprzedziałach ma 4n współczynników. Ile warunków dają zgodność wartości w węzłach oraz ciągłość 1. i 2. pochodnej?",
      "4n − 2",
      "4n",
      "2n",
      "4n + 2"
    ],
    [
      "Który zestaw dodatkowych warunków odpowiada naturalnej (otwartej) funkcji sklejanej?",
      "S″(x₀) = S″(xₙ) = 0",
      "S′(x₀) = f′(x₀) oraz S′(xₙ) = f′(xₙ)",
      "S‴₀(x₁) = S‴₁(x₁) oraz S‴ₙ₋₂(xₙ₋₁) = S‴ₙ₋₁(xₙ₋₁)",
      "S(x₀) = S(xₙ) = 0"
    ],
    [
      "Jakie znaczenie praktyczne ma diagonalna dominacja macierzy H w algorytmie wyznaczania współczynników funkcji sklejanej?",
      "Układ Hc = b ma jednoznaczne rozwiązanie i można go stabilnie rozwiązać (np. metodami iteracyjnymi, bez problemów z pivotingiem)",
      "Macierz H jest wtedy macierzą jednostkową",
      "Układ ma zawsze nieskończenie wiele rozwiązań",
      "Funkcja sklejana staje się wielomianem Lagrange'a"
    ],
    [
      "Od czego zależy oszacowanie błędu sześciennej interpolacji sklejanej |S(x) − f(x)| ≤ 5·M₂·maxᵢ hᵢ² ?",
      "Od max |f″(x)| oraz od największego kwadratu odległości między sąsiednimi węzłami",
      "Od max |f‴(x)| i liczby węzłów",
      "Wyłącznie od wskaźnika uwarunkowania macierzy H",
      "Od f(x₀) i f(xₙ)"
    ],
    [
      "Zadanie 3 z labu: interpolacja 1/(25x²+1) wielomianem Lagrange'a w 21 równoodległych węzłach na [−5, 5]. Czego należy się spodziewać?",
      "Silnych oscylacji wielomianu przy krańcach przedziału",
      "Bardzo dokładnego dopasowania na całym przedziale",
      "Wielomianu stopnia 2",
      "Funkcji stałej"
    ],
    [
      "Funkcja f(x) = 1/(1+x²) jest interpolowana wielomianem Lagrange'a. Co się dzieje, gdy zwiększamy liczbę równoodległych węzłów na stałym przedziale, np. [−5, 5]?",
      "Błąd na krańcach przedziału zaczyna rosnąć",
      "Błąd maleje równomiernie na całym przedziale",
      "Wielomian staje się funkcją liniową",
      "Błąd pozostaje dokładnie taki sam"
    ],
    [
      "Funkcja sklejana sześcienna ma 6 węzłów x₀,…,x₅ (czyli n = 5 podprzedziałów). Ile ma współczynników i ile warunków trzeba dodać do 4n − 2, żeby była jednoznaczna?",
      "20 współczynników, 2 dodatkowe warunki",
      "24 współczynniki, 2 dodatkowe warunki",
      "20 współczynników, 4 dodatkowe warunki",
      "18 współczynników, 0 dodatkowych warunków"
    ],
    [
      "Funkcja f ma max|f″| = 2 na przedziale, a największy odstęp między węzłami wynosi h = 0,1. Jakie oszacowanie błędu sześciennej interpolacji sklejanej daje wzór 5·M₂·max hᵢ² ?",
      "0,1",
      "0,01",
      "1",
      "0,5"
    ],
    [
      "Ile wynosi stopień wielomianu zwróconego przez scipy.interpolate.lagrange dla 21 węzłów (jak w zadaniu 3 z labu)?",
      "20",
      "21",
      "22",
      "10"
    ],
    [
      "Dla węzłów x = 0, 2, 3 (3 węzły) jak wygląda wiersz macierzy Vandermonde'a odpowiadający węzłowi x = 2?",
      "[1, 2, 4]",
      "[1, 2, 3]",
      "[2, 4, 8]",
      "[1, 4, 8]"
    ],
    [
      "Dane do interpolacji: n+1 par współrzędnych {xᵢ, yᵢ}. Muszą być spełnione warunki (zaznacz wszystkie):",
      [
        "x₀ < x₁ < … < xₙ",
        "jeżeli wynik interpolacji ma być jednoznaczny i funkcją interpolującą ma być wielomian, to jego stopień musi być nie większy niż n"
      ],
      "yᵢ ≠ yⱼ dla i ≠ j",
      "x₀ ≤ x₁ ≤ … ≤ xₙ",
      "",
      "kolos 25/26"
    ],
    [
      "Wielomian interpolacyjny Lagrange'a przez n+1 węzłów. Które zdania są prawdziwe?",
      [
        "Istnieje nieskończenie wiele wielomianów stopnia m > n spełniających wszystkie warunki zgodności",
        "Jeżeli wielomian stopnia m < n spełnia wszystkie warunki zgodności, to jest on wielomianem interpolacyjnym Lagrange'a"
      ],
      "Błąd interpolacji jest miarą niespełnienia warunków zgodności w węzłach",
      "Numerycznie obliczone współczynniki wielomianu spełniają warunki zgodności dokładnie",
      "",
      "kolos 25/26"
    ],
    [
      "Sposobem na zminimalizowanie efektu Rungego w interpolacji danych (xᵢ, yᵢ) jest:",
      "Ustawienie węzłów tak, aby xᵢ były zerami wielomianu Czebyszewa",
      "Zwiększenie liczby węzłów",
      "Zastosowanie wielomianu interpolacyjnego Lagrange'a",
      "Rozmieszczenie węzłów równomiernie",
      "kolos 2023 B"
    ],
    [
      "Interpolacja tych samych danych wielomianem Lagrange'a i wielomianem tego samego stopnia z bazy standardowej:",
      "daje ten sam wynik",
      "daje różne wyniki, dokładniejszy jest Lagrange'a",
      "daje różne wyniki, dokładniejszy jest wielomian z bazy standardowej",
      "daje różne wyniki, ale oba różne od wielomianu Newtona",
      "kolos 2023 A"
    ],
    [
      "Efekt Rungego to:",
      "pogorszenie jakości interpolacji wielomianowej wraz ze wzrostem liczby węzłów",
      "pogorszenie jakości interpolacji wraz ze spadkiem liczby węzłów",
      "zjawisko związane z działaniem metody Rungego-Kutty czwartego rzędu",
      "poprawa jakości interpolacji będąca efektem większej liczby węzłów",
      "kolos 2023 A"
    ],
    [
      "Czy wśród danych dla interpolacji lub aproksymacji może być kilka punktów o tej samej wartości x?",
      "Może, ale tylko w przypadku aproksymacji",
      "Może w obu przypadkach",
      "Nie może w żadnym przypadku",
      "Może, ale tylko w przypadku interpolacji",
      "kolos 2023 B, kolos 25/26"
    ],
    [
      "Interpolacja. Zaznacz zdania prawdziwe.",
      [
        "Spełnienie warunku zgodności jest wymagane w każdej interpolacji.",
        "Warunek zgodności oznacza wymaganie równości wartości funkcji interpolowanej i interpolującej w każdym węźle interpolacji."
      ],
      "W sześciennej interpolacji sklejanej spełnienie warunku zgodności nie jest wymagane.",
      "W interpolacji Lagrange'a warunek zgodności może być zastąpiony warunkiem stopnia.",
      "",
      "kartkówka 2026"
    ]
  ],
  "Rozkład QR i LU": [
    [
      "Ortogonalizacja metodą odbić zwierciadlanych Householdera. Zaznacz prawdziwe zdania odnoszące się do tej metody.",
      [
        "Odbicia zwierciadlane Householdera są odbiciami względem odpowiednich wersorów układu współrzędnych.",
        "Unika niebezpieczeństwa utraty cyfr znaczących w operacji dodawania lub odejmowania",
        "Jest numerycznie stabilna."
      ],
      "Umożliwia paralelizację - równoległe zerowanie elementów kilku kolumn macierzy."
    ],
    [
      "Zaznacz prawdziwe zdania odnoszące się do stabilności procesu ortogonalizacji.",
      [
        "Algorytm ortogonalizacji Householdera jest numerycznie stabilny dla dowolnych danych."
      ],
      "Stabilność algorytmu ortogonalizacji Householdera osiąga się przez wykonanie w każdej iteracji dwóch odbić zwierciadlanych względem tej samej hiperpłaszczyzny.",
      "Algorytm ortogonalizacji Grama-Schmidta jest numerycznie stabilny dla dowolnych danych.",
      "W każdej iteracji procesu Grama-Schmidta odbicie zwierciadlane kolejnego wektora jest wykonywane względem hiperpłaszczyzny prostopadłej do tego wektora."
    ],
    [
      "Zaznacz macierze ortogonalne",
      [
        "macierz permutacji tj, macierz kwadratowa n x n, w której każdy wiersz ma dokładnie 1 element równy 1 i jednocześnie każda kolumna ma dokładnie jeden element równy 1. Pozostałe elementy macierzy są zerami. Dla n = 4 np. [[0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1]]",
        "kosinus alpha, minus sinus alpha / sinus alpha, kosinus alpha dla dowolnego kąta alpha"
      ],
      "alfa, minus alfa / alfa, alfa dla dowolnego kąta alfa",
      "kosinus kwadrat alfa, minus sinus kwadrat alfa / sinus kwadrat alfa, kosinus kwadrat alfa dla dowolnego kąta alfa"
    ],
    [
      "Które z poniższych stwierdzeń opisują własności macierzy ortogonalnej?",
      [
        "Transpozycja macierzy ortogonalnej jest równa jej macierzy odwrotnej.",
        "Każda kolumna macierzy jest liniowo niezależna od pozostałych.",
        "Iloczyn skalarny dwóch różnych wierszy macierzy jest równy zero."
      ],
      "Iloczyn macierzy z jej transpozycją daje macierz zerową."
    ],
    [
      "Jaki jest koszt ponownego rozwiązania układu Ax = b z tą samą macierzą A (inne b), gdy rozkład LU jest już wyznaczony?",
      "O(n²): wystarczy podstawianie w przód (Ly = b) i wstecz (Ux = y)",
      "O(n³)",
      "O(n)",
      "O(n log n)"
    ],
    [
      "Jaka jest zależność między Lᵢ⁻ oraz Lᵢ⁺?",
      "Są swoimi odwrotnościami",
      "Są sobie równe",
      "Są swoimi transpozycjami",
      "Nie ma między nimi zależności"
    ],
    [
      "Czym różnią się wersje rozkładu LU: Doolittle'a i Crouta?",
      "Doolittle: l_kk = 1; Crout: u_kk = 1",
      "Doolittle: u_kk = 1; Crout: l_kk = 1",
      "Doolittle jest dla macierzy dodatnio określonych, Crout dla dowolnych",
      "Doolittle wymaga macierzy symetrycznej, Crout nie"
    ],
    [
      "Które zdanie o rozkładzie Cholesky'ego A = LLᵀ jest prawdziwe?",
      "Wymaga macierzy symetrycznej, dodatnio określonej, a jego koszt jest ok. dwa razy mniejszy niż w LU",
      "Wymaga tylko symetrii, a koszt jest taki sam jak w LU",
      "Działa dla każdej macierzy nieosobliwej i kosztuje dwa razy więcej niż LU",
      "Daje rozkład A = LU z jedynkami na przekątnej L"
    ],
    [
      "Na czym polega różnica między klasycznym a zmodyfikowanym procesem Grama-Schmidta?",
      "Zmodyfikowany odejmuje rzuty „pozostałości” wektora po odjęciu już obliczonych rzutów, co poprawia stabilność bez wzrostu kosztu",
      "Zmodyfikowany wykonuje normalizację dopiero na końcu",
      "Zmodyfikowany jest szybszy o rząd wielkości kosztem dokładności",
      "Różnią się tylko nazwą, wyniki są identyczne"
    ],
    [
      "Macierz odbicia Householdera ma postać H = I − 2uuᵀ (‖u‖ = 1). Jaka jest jej własność?",
      "Jest symetryczna i ortogonalna, a H² = I",
      "Jest symetryczna, ale nie ortogonalna, a H² = 2I",
      "Jest antysymetryczna, a H² = −I",
      "Jest trójkątna górna i osobliwa"
    ],
    [
      "Dlaczego w metodzie Householdera warto wybierać znak w v = a₁ ± ‖a₁‖₂e₁ tak, by uniknąć odejmowania bliskich liczb?",
      "Aby uniknąć utraty cyfr znaczących w v, która przenosiłaby się na u, H i kolejne etapy, grożąc niestabilnością",
      "Aby H było macierzą trójkątną",
      "Aby zmniejszyć koszt z O(n³) do O(n²)",
      "Aby v miało zawsze długość 1"
    ],
    [
      "Ile różnych rozkładów QR ma rzeczywista macierz A n×n o pełnym rzędzie i jak uzyskuje się jednoznaczność?",
      "2ⁿ różnych par; jednoznaczność przez wymóg dodatnich elementów na przekątnej R",
      "Dokładnie jeden, bo Q jest ortogonalna",
      "n! różnych par; jednoznaczność przez wymóg symetrii Q",
      "Nieskończenie wiele; jednoznaczność przez wymóg diagonalnej R"
    ],
    [
      "Podaj przykłady macierzy ortogonalnych.",
      "Diagonalne (po normalizacji, w tym jednostkowa), macierze permutacji i macierze obrotów",
      "Macierze trójkątne górne o dodatniej przekątnej",
      "Macierze Hilberta i Vandermonde'a",
      "Dowolne macierze symetryczne"
    ],
    [
      "Jaka jest macierz R w rozkładzie QR?",
      "Trójkątna górna",
      "Trójkątna dolna",
      "Ortogonalna",
      "Diagonalna"
    ],
    [
      "Funkcja scipy.linalg.lu zwraca (P, L, U) takie, że A = P·L·U. Jak poprawnie rozwiązać Ax = b?",
      "Ly = Pᵀb, Ux = y",
      "Ly = Pb, Ux = y",
      "Ux = Pᵀb, Ly = x",
      "Ly = b, Ux = Py"
    ],
    [
      "Współczynnik uwarunkowania macierzy Hilberta 15×15 jest ogromny. Co to oznacza?",
      "Macierz jest bardzo źle uwarunkowana: drobne zaburzenia danych lub błędy zaokrągleń mogą dawać duże błędy rozwiązania, nawet przy stabilnej metodzie",
      "Macierz jest osobliwa i nie ma rozwiązania",
      "Macierz jest ortogonalna, więc rozwiązanie jest dokładne",
      "Metody LU nie mogą być użyte"
    ],
    [
      "Dla a₁ = [3, 4]ᵀ odbicie Householdera wykonujesz tak, by uniknąć odejmowania bliskich liczb (v = a₁ + sign(a₁₁)‖a₁‖₂e₁). Jaki jest wektor v i do czego trafia a₁?",
      "v = [8, 4]ᵀ, Ha₁ = −5e₁",
      "v = [−2, 4]ᵀ, Ha₁ = 5e₁",
      "v = [8, 4]ᵀ, Ha₁ = 5e₁",
      "v = [3, 4]ᵀ, Ha₁ = −5e₁"
    ],
    [
      "Proces Grama-Schmidta dla v₁ = [1, 1]ᵀ, v₂ = [1, 0]ᵀ. Ile wynosi u₂ (przed normalizacją)?",
      "[0,5; −0,5]ᵀ",
      "[1; −1]ᵀ",
      "[0,5; 0,5]ᵀ",
      "[1; 0]ᵀ"
    ],
    [
      "Dlaczego macierz R w rozkładzie QR z procesu Grama-Schmidta jest trójkątna górna?",
      "Bo kolumna aⱼ jest kombinacją liniową tylko e₁, …, eⱼ, więc ⟨aⱼ, eᵢ⟩ = 0 dla i > j",
      "Bo wektory eᵢ są ortogonalne, więc R musi być diagonalna",
      "Bo Q jest trójkątna dolna",
      "Bo R powstaje z odbić Householdera"
    ],
    [
      "W metodzie Householdera używa się macierzy klatkowych H′ₖ = [[Iₖ₋₁, 0], [0, Hₖ]]. Po co?",
      "Aby Hₖ działało tylko w podprzestrzeni o mniejszym wymiarze, a macierz H′ₖ miała rozmiar n×n i nie psuła już wyzerowanych kolumn",
      "Aby przyspieszyć mnożenie macierzy kosztem dokładności",
      "Aby Hₖ było symetryczne",
      "Aby macierz Q była trójkątna"
    ],
    [
      "Jak poprawnie rozwiązać Ly = Pᵀb z macierzą L trójkątną dolną za pomocą scipy.linalg.solve_triangular?",
      "solve_triangular(L, P.T @ b, lower=True)",
      "solve_triangular(L, P @ b, lower=True)",
      "solve_triangular(L, P.T @ b)  # domyślnie lower=False",
      "solve_triangular(P.T @ b, L, lower=True)"
    ],
    [
      "Po przekształceniu (metodą rozkładu QR) układu Ax = b do postaci QRx = b, aby wyznaczyć rozwiązanie x, wystarczy (zaznacz wszystkie poprawne):",
      [
        "pomnożyć obie strony lewostronnie przez Qᵀ, a następnie metodą podstawiania wstecz rozwiązać powstały układ Rx = Qᵀb",
        "rozwiązać układ Qy = b, a później metodą podstawiania wstecz rozwiązać układ z macierzą trójkątną Rx = y"
      ],
      "wykonać tylko podstawianie wstecz",
      "wykonać dwa etapy: podstawianie wstecz, a później podstawianie w przód",
      "",
      "kolos 25/26, kartkówka 2024"
    ],
    [
      "Zmodyfikowany proces ortogonalizacji Grama-Schmidta:",
      "ma na celu zmniejszenie błędu numerycznego wyniku ortogonalizacji",
      "rozszerza proces na macierze zespolone",
      "ma na celu zmniejszenie kosztu obliczeniowego",
      "polega na wstępnej permutacji kolumn macierzy",
      "kolos 25/26"
    ],
    [
      "Rozkład Cholesky'ego istnieje dla wszystkich (zaznacz wszystkie poprawne):",
      [
        "macierzy symetrycznych i dodatnio określonych",
        "macierzy postaci AᵀA, gdzie A jest macierzą nieosobliwą",
        "macierzy postaci AAᵀ, gdzie A jest macierzą nieosobliwą"
      ],
      "macierzy trójkątnych dolnych",
      "",
      "",
      "kolos 25/26, kartkówka 2024, kolos 2024"
    ],
    [
      "W metodzie Householdera możliwy jest wybór jednego z dwóch różnych odbić zwierciadlanych. Które zdanie jest prawdziwe?",
      "Wybór jednego z nich gwarantuje uniknięcie utraty cyfr znaczących przy różnicy wektorów odbijanego i odbitego",
      "Obrazy tych dwóch odbić różnią się tylko zwrotem",
      "Wybór jednego z nich gwarantuje uniknięcie odejmowania wektorów",
      "Obydwa odbicia pierwszego wektora są odbiciami względem tej samej hiperpłaszczyzny",
      "kolos 25/26"
    ],
    [
      "Stabilność numeryczna procesu ortogonalizacji:",
      "Metoda Householdera jest numerycznie stabilna, a klasyczny Gram-Schmidt nie",
      "Klasyczny Gram-Schmidt jest stabilny, a Householder nie",
      "Obie metody są zawsze niestabilne",
      "Obie metody są zawsze stabilne",
      "kartkówka 2024, kolos 2024"
    ],
    [
      "Zaznacz macierze ortogonalne (rozumiane jako ortonormalne).",
      [
        "[[1, 0], [0, −1]]",
        "[[0, 1], [1, 0]]",
        "[[1, 0], [0, 1]]"
      ],
      "[[1, 1], [1, −1]]",
      "",
      "",
      "kolos 25/26, kartkówka 2024"
    ],
    [
      "Rozkład QR rzeczywistej macierzy A_{n×n} jest możliwy:",
      "dla każdej macierzy kwadratowej",
      "tylko dla macierzy symetrycznych, dodatnio określonych",
      "tylko dla macierzy ortogonalnych",
      "tylko dla macierzy symetrycznych",
      "kartkówka 2024"
    ],
    [
      "Rozkład QR:",
      "jest niejednoznaczny, ale zawsze Q jest ortogonalna, a R trójkątna",
      "jest jednoznaczny: zawsze ta sama Q i ta sama R",
      "jest jednoznaczny nawet między metodami (Gram-Schmidt, Householder, Givens), różnią się tylko błędami numerycznymi",
      "jest jednoznaczny tylko dla macierzy symetrycznych",
      "kartkówka 2024"
    ],
    [
      "Macierz [[a, −a], [a, a]] (a ≠ 0). Zaznacz prawdziwe zdania.",
      [
        "Jej kolumny są liniowo niezależne",
        "Jej kolumny są ortogonalne",
        "Jest ortonormalna dla a = ±√2/2"
      ],
      "Jest ortonormalna dla a = ±1",
      "",
      "",
      "kartkówka 2024"
    ],
    [
      "Które z poniższych stwierdzeń opisują własności macierzy ortogonalnej?",
      [
        "Iloczyn skalarny dwóch różnych wierszy macierzy jest równy zero",
        "Każda kolumna macierzy jest liniowo niezależna od pozostałych",
        "Transpozycja macierzy jest równa jej macierzy odwrotnej"
      ],
      "Każda macierz ortogonalna jest symetryczna",
      "",
      "",
      "kartkówka 2024, kolos 2024"
    ],
    [
      "Jakie warunki muszą być spełnione, aby macierz mogła być rozłożona na LU?",
      [
        "Macierz musi być kwadratowa",
        "Musi istnieć macierz do niej odwrotna"
      ],
      "Macierz musi być symetryczna",
      "Macierz musi być diagonalnie dominująca",
      "",
      "kolos 2024"
    ],
    [
      "Metoda rozwiązywania układu równań liniowych z rozkładem macierzy współczynników A na iloczyn macierzy LU wymaga wykonania (po obliczeniu macierzy L i U):",
      "najpierw etapu podstawiania w przód, a następnie podstawiania wstecz.",
      "jednego etapu podstawiania – wstecz albo w przód.",
      "etapu podstawiania wstecz i etapu podstawiania w przód – w dowolnej kolejności.",
      "najpierw etapu podstawiania wstecz, a następnie podstawiania w przód.",
      "kartkówka 2026"
    ],
    [
      "Załóżmy, że macierz Aₙₓₙ ma n ortonormalnych wektorów własnych. Stwierdzenie: „kierunek pierwszego wersora wyznaczonej nowej bazy jest kierunkiem tego kolumnowego wektora macierzy A, który był użyty w pierwszej iteracji procesu” jest prawdziwe dla (wybierz wszystkie poprawne):",
      [
        "procesu ortogonalizacji Grama-Schmidta",
        "zmodyfikowanego procesu ortogonalizacji Grama-Schmidta"
      ],
      "procesu ortogonalizacji metodą odbić zwierciadlanych Householdera.",
      "procesu ortogonalizacji metodą obrotów Givensa.",
      "kolos 25/26"
    ],
    [
      "Podprzestrzeń (dla n = 2 prosta), względem której jest wyznaczane odbicie w pierwszej iteracji procesu ortogonalizacji macierzy Aₙₓₙ metodą odbić zwierciadlanych Householdera (wybierz wszystkie poprawne):",
      [
        "nie jest wyznaczana jednoznacznie, czyli są dwie możliwości, z których wybiera się tę, która powoduje mniejszy błąd numeryczny."
      ],
      "jest ortogonalna względem pierwszej kolumny macierzy A.",
      "jest ortogonalna względem pierwszego wersora zadanej bazy.",
      "zawiera wektor pierwszej kolumny macierzy A i pierwszy wersor zadanej bazy.",
      "kolos 25/26"
    ],
    [
      "W którym kroku algorytmu zerowana jest i-ta kolumna pod przekątną w rozkładzie QR metodą Householdera oraz w eliminacji Gaussa?",
      "W i-tej iteracji.",
      "W ostatniej iteracji jednocześnie dla wszystkich kolumn.",
      "W (n − i)-tej iteracji.",
      "Dopiero na etapie podstawiania wstecz.",
      "kartkówka 2024"
    ],
    [
      "Dana jest macierz ortogonalna 5×5 w postaci heatmapy (obrazka). Jak wygląda heatmapa macierzy odwrotnej A⁻¹?",
      "Jest odbiciem względem głównej przekątnej (transpozycją Aᵀ), więc wszystkie elementy na głównej przekątnej zostają na swoich miejscach.",
      "Wszystkie elementy zmieniają znak na przeciwny.",
      "Wiersze są odwrócone w kolejności od dołu do góry.",
      "Elementy poza główną przekątną stają się równe zero.",
      "kartkówka 2024"
    ]
  ],
  "Aproksymacja liniowa, najmniejsze kwadraty": [
    [
      "Jeżeli dla aproksymacji 3 zmierzonych danych P_i(x_i, y_i) o współrzędnych (1,0), (3,1) i (5,0) wybierzemy wielomian 1. stopnia oraz jako wskaźnik jakości aproksymacji || ||_∞ to funkcją aproksymującą będzie funkcja stała y = a. Jaką wartość (z dokładnością do 2 miejsc po przecinku) ma stała a?",
      [
        "0.5"
      ],
      "2",
      "1",
      "5"
    ],
    [
      "Podane poniżej pary liczb -- (x_i, y_i), (wartości zmiennej niezależnej x i zależnej y) są danymi dla aproksymacji OLS. Zaznacz te zbiory par, które są prawidłowe i wystarczające dla jednoznacznego rozwiązania zadania aproksymacji funkcją y = a_0 + a_1 x + a_2 x^2.",
      [
        "{(0.0, 0.0), (2.0, 3.0), (2.0, 2.5), (-4.0, 7.0)}",
        "{(0.0, 0.0), (2.0, 3.0), (2.0, 3.0), (4.0, 7.0), (5.0, 12.5)}",
        "{(0.0, 0.0), (2.0, 3.0), (2.5, 2.5), (4.0, 7.0)}"
      ],
      "{(0.0, 0.0), (2.0, 3.0)}"
    ],
    [
      "Które z poniższych funkcji nie mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz wszystkie poprawne odpowiedzi",
      [
        "f(x) = suma od n=0 do N z (sin(a_n) * x^n + cos(a_n) * x^n)",
        "f(x) = a_0 * a_1 * x + a_1 * a_2 * x + a_2 * a_3 * x + ... + a_{n-1} * a_n * x",
        "f(x) = suma od n=0 do N z a_n * (e^{a_n * x} + cos(nx))"
      ],
      "f(x) = a_0 + a_1 * x + a_2 * x^2 + ... + a_n * x^n"
    ],
    [
      "Zadanie najmniejszych kwadratów. Przyjmijmy, że zmienną niezależną jest x, a zmienną zależną y. Funkcja aproksymująca ma postać f(x) = a0 + a1 x. Odległość każdego punktu danych od funkcji aproksymującej jest liczona",
      [
        "w kierunku osi zmiennej zależnej."
      ],
      "wzdłuż kierunku osi zmiennej niezależnej.",
      "w kierunku prostopadłym do prostej będącej wykresem funkcji aproksymującej.",
      "wzdłuż dowolnie wybranego kierunku."
    ],
    [
      "1000 dzieci: tᵢ – wiek, hᵢ – wysokość, mᵢ – masa. Afiniczna aproksymacja BMI = m/h² w zależności od wieku, Xa = y. Jak wyglądają X i y?",
      "X: kolumna jedynek i kolumna tᵢ; y ma elementy mᵢ/hᵢ²",
      "X: kolumna mᵢ i kolumna 1/hᵢ²; y ma elementy tᵢ",
      "X: kolumna mᵢ i kolumna hᵢ; y ma elementy tᵢ",
      "Aproksymacja OLS jest tu niemożliwa, bo BMI nie zależy liniowo od h",
      "kolos 25/26"
    ],
    [
      "Układ równań XᵀXa = Xᵀy w aproksymacji OLS (zaznacz wszystkie prawdziwe):",
      [
        "macierz XᵀX jest kwadratowa",
        "macierz XᵀX jest symetryczna"
      ],
      "macierz XᵀX jest prostokątna",
      "układ jest nadokreślony",
      "",
      "kolos 25/26, kartkówka 2024"
    ],
    [
      "20 pomiarów położenia aproksymujemy funkcją kwadratową: a = X⁺y. Zaznacz prawdziwe zdania o wymiarach macierzy.",
      [
        "X⁺ ma wymiary 3×20",
        "a ma wymiary 3×1"
      ],
      "y ma wymiary 20×3",
      "X⁺ ma wymiary 20×3",
      "",
      "kolos 25/26, kartkówka 2024"
    ],
    [
      "Wśród danych (xᵢ, yᵢ) dla aproksymacji OLS (zaznacz wszystkie poprawne):",
      [
        "mogą być dwie pary z tą samą wartością x",
        "mogą być dwie pary z tą samą wartością y",
        "mogą być dwie pary z tymi samymi wartościami x i y"
      ],
      "muszą spełniać takie same warunki jak dane dla interpolacji",
      "",
      "",
      "kolos 25/26, kartkówka 2024"
    ],
    [
      "Co oznacza OLS w kontekście aproksymacji?",
      "Ordinary Least Squares",
      "Optimal Least Squares",
      "Ordinary Linear Squares",
      "Optimal Linear System",
      "kolos 2024"
    ],
    [
      "Jaki jest wpływ zwiększania stopnia wielomianu aproksymującego na błąd aproksymacji? (zaznacz wszystkie poprawne)",
      [
        "Zbyt duży stopień wielomianu może prowadzić do overfittingu (nadmiernego dopasowania)",
        "Błąd w zbiorze testowym może wzrosnąć względem błędu w zbiorze uczącym"
      ],
      "Błąd aproksymacji jest niezależny od stopnia wielomianu",
      "Zwiększanie stopnia zawsze zmniejsza błąd na danych testowych",
      "",
      "kolos 2024"
    ],
    [
      "Co jest potrzebne do aproksymacji liniowej (zaznacz wszystkie poprawne)?",
      [
        "Klasa funkcji aproksymujących",
        "Liczba współczynników (parametrów)"
      ],
      "Punkt startowy",
      "Liczba iteracji",
      "",
      "kartkówka 2024, kolos 2023 A"
    ],
    [
      "Dwie różne aproksymacje: raz y względem x, raz x względem y.",
      "Wykresy mogą być różne, ale w szczególnych przypadkach mogą być równe",
      "Zawsze dają te same wykresy",
      "Jedna funkcja jest zawsze odwrotnością drugiej",
      "Zawsze dają wykres y = x",
      "kartkówka 2024"
    ],
    [
      "20 pomiarów czasu i położenia, aproksymacja x(t) = a₀ + a₁t + a₂t². Ile równań i niewiadomych trzeba ułożyć?",
      "20 równań i 3 niewiadome",
      "3 równania i 20 niewiadomych",
      "20 równań i 20 niewiadomych",
      "3 równania i 3 niewiadome",
      "kartkówka 2024"
    ],
    [
      "Dodanie jednego parametru do funkcji aproksymującej (jej dotychczasowego zbioru parametrów) spowoduje:",
      "nie zwiększy błędu aproksymacji",
      "zwiększenie błędu aproksymacji",
      "nie wpłynie na wielkość błędu",
      "zwiększenie lub zmniejszenie błędu",
      "kolos 2023 A"
    ],
    [
      "Które z poniższych funkcji NIE mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej? Zaznacz wszystkie poprawne odpowiedzi.",
      [
        "f(x) = Σ aₙ(e^(aₙx) + cos(nx))",
        "f(x) = Σ (sin(aₙ)xⁿ + cos(aₙ)xⁿ)",
        "f(x) = a₀a₁x + a₁a₂x + … + aₙ₋₁aₙx"
      ],
      "f(x) = Σ aₙ sin(nx)",
      "",
      "",
      "kolos 2023 B, kolos 2023 A"
    ],
    [
      "Ze zjawiskiem nadmiernego dopasowania (overfittingu) mamy do czynienia, gdy:",
      "model bardzo dobrze dopasowuje się do danych uczących, ale ma duży błąd na danych testowych (słabo uogólnia).",
      "model ma duży błąd zarówno na danych uczących, jak i testowych.",
      "błąd na danych testowych jest zawsze mniejszy niż na danych uczących.",
      "stopień wielomianu jest zbyt mały, by odtworzyć kształt danych.",
      "kartkówka 2026"
    ],
    [
      "Dla macierzy Aₘₓₙ o liniowo niezależnych wierszach (kolumnach) prawdziwe są stwierdzenia:",
      [
        "m < n — układ podokreślony: więcej zmiennych niż równań, nieskończenie wiele „klasycznych” rozwiązań.",
        "m > n — układ nadokreślony: więcej równań niż zmiennych, nie ma rozwiązania „klasycznego”."
      ],
      "m < n — układ nadokreślony: więcej zmiennych niż równań, nie ma rozwiązania „klasycznego”.",
      "m > n — układ podokreślony: więcej równań niż zmiennych, nieskończenie wiele „klasycznych” rozwiązań.",
      "",
      "własne notatki"
    ],
    [
      "Jak liczymy błąd aproksymacji średniokwadratowej wielomianem fₙ₋₁?",
      [
        "E = ‖yₖ − fₙ₋₁(xₖ)‖₂",
        "E = ∑ (k = 0 … m−1) [yₖ − fₙ₋₁(xₖ)]²"
      ],
      "E = ∑ (k = 0 … m−1) |yₖ − fₙ₋₁(xₖ)|",
      "E = max |yₖ − fₙ₋₁(xₖ)| po k",
      "",
      "własne notatki"
    ],
    [
      "Czego szukamy w aproksymacji średniokwadratowej wielomianem stopnia n − 1?",
      "Współczynników {a₀, a₁, …, aₙ₋₁} funkcji aproksymującej, dla których norma błędu aproksymacji jest najmniejsza.",
      "Współczynników {a₀, a₁, …, aₙ₋₁}, dla których wielomian przechodzi przez wszystkie punkty danych.",
      "Takich węzłów xₖ, dla których norma błędu aproksymacji jest najmniejsza.",
      "Stopnia wielomianu, dla którego błąd aproksymacji wynosi zero.",
      "własne notatki"
    ],
    [
      "W aproksymacji średniokwadratowej wielomianem stopnia n − 1 czym jest X w równaniu Xa = y?",
      "Macierzą m×n, której k-ty wiersz to [1, xₖ, xₖ², …, xₖⁿ⁻¹] (dane xₖ w kolejnych potęgach od 0 do n−1).",
      "Macierzą m×n, której k-ty wiersz to [1, yₖ, yₖ², …, yₖⁿ⁻¹].",
      "Macierzą kwadratową n×n zawierającą tylko współczynniki wielomianu.",
      "Wektorem wartości xₖ (jedna kolumna).",
      "własne notatki"
    ],
    [
      "W aproksymacji średniokwadratowej wielomianem stopnia n − 1 czym jest a w równaniu Xa = y?",
      "Wektorem kolejnych współczynników a₀, a₁, …, aₙ₋₁ wielomianu aproksymującego.",
      "Wektorem wartości yₖ danych aproksymowanych.",
      "Wektorem residuów yₖ − fₙ₋₁(xₖ).",
      "Wektorem węzłów x₀, x₁, …, xₘ₋₁.",
      "własne notatki"
    ],
    [
      "Co robimy w aproksymacji średniokwadratowej wielomianem, mając układ Xa = y?",
      [
        "Szukamy minimum błędu względem normy 2.",
        "Szukamy minimum błędu ∑ (k = 0 … m−1) [yₖ − fₙ₋₁(xₖ)]²."
      ],
      "Szukamy minimum błędu względem normy 1.",
      "Szukamy samego minimum funkcji fₙ₋₁.",
      "",
      "własne notatki"
    ],
    [
      "Wybierz warunek konieczny istnienia minimum błędu E(a₀, …, aₙ₋₁):",
      [
        "Zerowanie się wszystkich pochodnych cząstkowych.",
        "∂E/∂aᵢ = 0 dla i = 0, 1, …, n − 1."
      ],
      "Przechodzenie wielomianu przez wszystkie punkty danych (E = 0).",
      "Dodatniość wszystkich pochodnych cząstkowych.",
      "",
      "własne notatki"
    ],
    [
      "Z czego wynika układ równań normalnych XᵀXa = Xᵀy w aproksymacji średniokwadratowej?",
      [
        "Z wymagania zerowania się wszystkich pochodnych cząstkowych błędu.",
        "Z równań dla i = 0, …, n−1: a₀·∑ xₖⁱ + a₁·∑ xₖⁱ⁺¹ + … + aₙ₋₁·∑ xₖⁱ⁺ⁿ⁻¹ = ∑ xₖⁱ yₖ (sumy po k = 0 … m−1)."
      ],
      "Z wymagania, by wielomian przechodził przez wszystkie punkty danych.",
      "Z warunku, że macierz X jest kwadratowa i odwracalna.",
      "",
      "własne notatki"
    ],
    [
      "Które zapisy są poprawne dla aproksymacji OLS (X o liniowo niezależnych kolumnach)?",
      [
        "Macierz pseudoodwrotna Moore’a–Penrose’a: X† = (XᵀX)⁻¹Xᵀ.",
        "Rozwiązanie problemu aproksymacji: a = X†y."
      ],
      "X† = (XXᵀ)⁻¹Xᵀ",
      "a = X⁻¹y (dla macierzy prostokątnej X)",
      "",
      "własne notatki"
    ],
    [
      "Jak można znaleźć rozwiązanie układu równań XᵀXa = Xᵀy?",
      [
        "metodą z obliczaniem macierzy X†",
        "metodą z rozkładem QR",
        "metodą Choleskiego (rozkład LLᵀ)"
      ],
      "metodą bisekcji",
      "",
      "",
      "własne notatki"
    ],
    [
      "Dlaczego do rozwiązania układu XᵀXa = Xᵀy można użyć metody Choleskiego? (muszą zajść oba warunki)",
      [
        "XᵀX jest macierzą symetryczną",
        "XᵀX jest macierzą nieosobliwą"
      ],
      "XᵀX jest macierzą diagonalną",
      "XᵀX jest macierzą trójkątną",
      "",
      "własne notatki"
    ],
    [
      "Czy sposób z obliczaniem X† jest dobry numerycznie?",
      "Nie — koszt obliczeniowy odwracania macierzy jest wysoki.",
      "Tak — to najtańsza ze znanych metod.",
      "Nie — bo XᵀX zawsze jest osobliwa.",
      "Tak — bo XᵀX jest zawsze diagonalna.",
      "własne notatki"
    ],
    [
      "Wśród danych są punkty o tym samym wzroście, ale różnej masie. Które zdania są prawdziwe?",
      [
        "Takie dane nie są dopuszczalne w problemie interpolacji.",
        "Takie dane są dopuszczalne w zadaniu aproksymacji."
      ],
      "Takie dane są dopuszczalne w problemie interpolacji.",
      "Takie dane nie są dopuszczalne w zadaniu aproksymacji.",
      "",
      "własne notatki"
    ],
    [
      "Wśród danych są punkty o tym samym wzroście i tej samej masie. Które zdania są prawdziwe?",
      [
        "Takie dane są dopuszczalne w zadaniu aproksymacji.",
        "Powtarzające się punkty wpływają na wynik aproksymacji, więc nie należy ich zastępować jednym punktem."
      ],
      "Takie dane są niedopuszczalne w zadaniu aproksymacji.",
      "Powtarzające się punkty nie wpływają na wynik, więc należy je zastąpić jednym punktem.",
      "",
      "własne notatki"
    ],
    [
      "Współczynniki funkcji aproksymującej m = f(h) = a₀ + a₁h są rozwiązaniem układu Xa = y. Jaka jest struktura macierzy X?",
      "Macierz m×2: pierwsza kolumna to same jedynki, druga to wzrosty hₖ (wiersze [1, hₖ]).",
      "Macierz m×2: pierwsza kolumna to same jedynki, druga to masy mₖ.",
      "Macierz m×2: kolumny hₖ i hₖ².",
      "Macierz kwadratowa 2×2 z sum danych.",
      "własne notatki"
    ],
    [
      "Współczynniki funkcji aproksymującej m = f(h) = a₀ + a₁h są rozwiązaniem układu Xa = y. Jakie wartości zawiera wektor y?",
      "Wartości y danych wejściowych, czyli masy mₖ.",
      "Wzrosty hₖ.",
      "Same jedynki.",
      "Residua mₖ − f(hₖ).",
      "własne notatki"
    ],
    [
      "Znaleziona prosta aproksymująca leży „najbliżej” danych. Dla jakiej miary?",
      [
        "Dla minimum błędu w drugiej normie.",
        "Dla minimum błędu ∑ (k = 0 … m−1) [yₖ − fₙ₋₁(xₖ)]²."
      ],
      "Dla minimum największego błędu max |yₖ − f(xₖ)|.",
      "Dla minimum błędu w pierwszej normie.",
      "",
      "własne notatki"
    ],
    [
      "Czy do wyznaczenia prostej leżącej „najbliżej” danych możemy użyć innej miary błędu niż suma kwadratów?",
      "Tak, ale wtedy nie jest to już aproksymacja OLS (np. norma 1 lub norma maksimum).",
      "Nie, bo każda inna miara daje nieistniejące minimum.",
      "Tak, i nadal jest to OLS.",
      "Nie, bo wtedy nie da się zapisać układu Xa = y.",
      "własne notatki"
    ],
    [
      "Dla jakiego podejścia liczymy odległość danych od prostej aproksymującej w kierunku prostopadłym?",
      "TLS (Total Least Squares)",
      "OLS (Ordinary Least Squares)",
      "LLSQ (liniowa aproksymacja najmniejszych kwadratów)",
      "Interpolacja wielomianowa",
      "własne notatki"
    ],
    [
      "Czy w metodzie OLS można aproksymować dane, które nie są parami (x, y), np. trójkami (t, h, m)?",
      "Tak — wtedy aproksymujemy funkcją w ℝ³, np. płaszczyzną m = a₀ + a₁h + a₂t.",
      "Nie — OLS działa wyłącznie dla par (x, y).",
      "Nie — trzeba wtedy stosować interpolację.",
      "Tak — ale wtedy macierz X musi być kwadratowa.",
      "własne notatki"
    ]
  ],
  "Aproksymacja nieliniowa": [
    [
      "Które z poniższych funkcji nie mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz wszystkie poprawne odpowiedzi",
      [
        "f(x) = suma od n=0 do N z (sin(a_n) * x^n + cos(a_n) * x^n)",
        "f(x) = suma od n=0 do N z a_n * (e^{a_n * x} + cos(nx))",
        "f(x) = a_0 * a_1 * x + a_1 * a_2 * x + a_2 * a_3 * x + ... + a_{n-1} * a_n * x"
      ],
      "f(x) = suma od n=0 do N z a_n * (sin(nx) + cos(nx))"
    ],
    [
      "Czego wymaga algorytm aproksymacji nieliniowej, a czego nie wymaga liniowa?",
      "Punktu startowego (początkowych wartości parametrów)",
      "Klasy funkcji aproksymującej",
      "Liczby parametrów funkcji aproksymującej",
      "Miary błędu aproksymacji",
      "kolos 2023 B, kolos 2023 A"
    ],
    [
      "Miara jakości aproksymacji to Σ(yᵢ − f(xᵢ))². Zależność funkcji aproksymującej od p parametrów jest liniowa, a od q parametrów nieliniowa. Które zdania są prawdziwe?",
      [
        "Algorytm można zbudować z algorytmu minimalizacji nieliniowej w przestrzeni tylko q-wymiarowej, a p parametrów obliczyć z układu p równań liniowych",
        "Jeżeli miarą jakości aproksymacji nieliniowej jest Σ|yᵢ − f(xᵢ)|, to algorytm szukania optymalnych parametrów nie powinien być gradientowy"
      ],
      "Trzeba stosować minimalizację w przestrzeni co najmniej (p + q)-wymiarowej",
      "Liczba argumentów funkcji aproksymującej musi być równa liczbie danych",
      "",
      "kolos 2023 A"
    ],
    [
      "Mamy 100 danych osób (ich wagę oraz wzrost) i chcemy zapisać aproksymację funkcją nieafiniczną z jednym parametrem. Ile równań i niewiadomych powstaje?",
      "100 równań i 1 niewiadoma.",
      "1 równanie i 100 niewiadomych.",
      "100 równań i 2 niewiadome.",
      "2 równania i 1 niewiadoma.",
      "kartkówka 2024"
    ],
    [
      "Należy wskazać te funkcje aproksymujące, dla których liczba rozwiązań optymalnych (wektorów parametrów minimalizujących błąd) jest nieskończona (wybierz wszystkie poprawne):",
      [
        "f(x; a₁, b₁, b₂) = (1 + a₁x) / (b₁ + b₂x)",
        "f(x; a₁, b₁, b₂) = a₁ / (b₁x + b₂)",
        "f(x; a₁, a₂, a₃) = a₁ · e^(a₂x + a₃)"
      ],
      "f(x; a₁, a₂, a₃, a₄) = e^(a₁x + a₂) + a₃x + a₄",
      "",
      "kolos 2022 B"
    ],
    [
      "Należy wskazać zdania prawdziwe na temat aproksymacji nieparametrycznej (wybierz wszystkie poprawne):",
      [
        "Rozwiązanie zadania aproksymacji nieparametrycznej polega na znalezieniu wartości funkcji aproksymującej f(x̄) na podstawie danych wartości funkcji aproksymowanej tylko w kilku punktach (xᵢ, yᵢ) w sąsiedztwie zadanej wartości x̄.",
        "Jednym z etapów aproksymacji nieparametrycznej jest parametryczna aproksymacja liniowa z małą liczbą danych i parametrów."
      ],
      "W aproksymacji nieparametrycznej zawsze stosowane są wyłącznie algorytmy aproksymacji nieliniowej.",
      "Polega na znalezieniu jednej globalnej funkcji aproksymującej na podstawie wszystkich danych.",
      "kolos 2022 B"
    ]
  ],
  "Rozkład SVD i jego zastosowania": [
    [
      "Macierze U, Σ, V rozkładu SVD są macierzami przekształceń elementarnych:",
      "obrotów i skalowania (jednokładności)",
      "jednokładności (skalowania) i translacji",
      "obrotu, jednokładności i translacji",
      "obrotu i translacji",
      "kolos 25/26"
    ],
    [
      "Wartości szczególne macierzy A to (zaznacz wszystkie poprawne):",
      [
        "wartości znajdujące się na przekątnej macierzy Σ z rozkładu SVD",
        "pierwiastki (niezerowych) wartości własnych macierzy AᵀA oraz AAᵀ"
      ],
      "wartości obliczane w rozkładzie QR",
      "elementy wektorów osobliwych",
      "",
      "kolos 25/26, kolos 2024"
    ],
    [
      "Wartości szczególne każdej macierzy rzeczywistej:",
      "są liczbami rzeczywistymi nieujemnymi",
      "mogą być dowolnymi liczbami zespolonymi",
      "mogą być zespolone, ale parami sprzężone",
      "mogą być rzeczywiste dodatnie lub ujemne",
      "kolos 25/26"
    ],
    [
      "Dla niezerowych wektorów kolumnowych a ∈ ℝᵐ i b ∈ ℝⁿ, gdzie m > n > 1, możemy obliczyć iloczyn. Zaznacz wszystkie poprawne odpowiedzi.",
      [
        "c = abᵀ i c jest macierzą o wymiarach m × n",
        "c = abᵀ i c jest macierzą, a jej rząd jest równy 1"
      ],
      "c = aᵀb i c jest liczbą (iloczynem skalarnym)",
      "c = abᵀ i c jest macierzą, a jej rząd jest równy min(m, n) i większy od 1",
      "",
      "kolos 25/26"
    ],
    [
      "Liczba składników sumy skalowalnych iloczynów diadycznych z SVD potrzebna do uzyskania równości z macierzą A:",
      "jest zawsze równa rzędowi macierzy A",
      "jest zawsze równa n",
      "jest zawsze równa m",
      "jest zawsze równa min{m, n}",
      "kolos 2024"
    ],
    [
      "Jakie czynności wykonuje się podczas wykorzystania SVD do redukcji wymiarowości danych? (zaznacz wszystkie poprawne)",
      [
        "Pominięcie najmniejszych wartości szczególnych",
        "Wykorzystanie iloczynów diadycznych do przybliżenia danych macierzą niższego rzędu",
        "Wybór największych wartości szczególnych i odpowiadających im wektorów osobliwych"
      ],
      "Wykorzystanie rozkładu LU w roli bazy nowej przestrzeni macierzowej",
      "",
      "",
      "kolos 2024"
    ],
    [
      "Liczba możliwych niezależnych obrotów w przestrzeni ℝⁿ: dla n = 2 jest 1, dla n = 3 jest 3. A dla n = 4 i n = 5?",
      "n = 4: 6, n = 5: 10",
      "n = 4: 6, n = 5: 12",
      "n = 4: 5, n = 5: 7",
      "n = 4: 4, n = 5: 5",
      "kolos 2024"
    ],
    [
      "Macierze B₁ = AAᵀ i B₂ = AᵀA (A n × m). Co jest prawdą?",
      "Niezerowe wartości własne B₁ i B₂ są takie same i są kwadratami wartości szczególnych A",
      "B₁ i B₂ mają ten sam rozmiar",
      "Wartości własne B₁ i B₂ są równe wartościom szczególnym A",
      "Wartości własne B₁ i B₂ są zawsze ujemne",
      "kartkówka 2024"
    ],
    [
      "Podział na „lewe i prawe” definiuje się w kontekście:",
      "wektorów szczególnych (osobliwych)",
      "wartości własnych",
      "wektorów własnych",
      "wartości szczególnych",
      "kartkówka 2024"
    ],
    [
      "Rozkład SVD macierzy A można wyznaczyć:",
      "stosując algorytmy wyznaczania wartości i wektorów własnych macierzy AAᵀ i AᵀA",
      "rozwiązując układ m równań liniowych z n niewiadomymi",
      "dokładnie (bez błędów numerycznych) w skończonej liczbie kroków dla dowolnego n",
      "tylko dla macierzy kwadratowych",
      "kolos 2023 B"
    ],
    [
      "W których problemach numerycznych pojawiają się iloczyny zewnętrzne (diadyczne) wektorów? Wybierz wszystkie poprawne:",
      [
        "Aproksymacja macierzy (redukcja wymiarowości) — macierz A = UΣVᵀ jest sumą iloczynów diadycznych wektorów σᵢuᵢvᵢᵀ.",
        "Ortogonalizacja metodą odbić zwierciadlanych Householdera — macierz odbicia jest wyrażona z użyciem iloczynu diadycznego wektora."
      ],
      "Aproksymacja OLS — macierz XᵀX jest sumą iloczynów diadycznych wierszy danych (w rzeczywistości XᵀX to suma iloczynów diadycznych wierszy X).",
      "Obliczanie wskaźnika uwarunkowania macierzy — wartość cond(A) jest sumą iloczynów diadycznych kolumn macierzy.",
      "kolos 25/26"
    ],
    [
      "W rozkładzie macierzy według wartości własnych A = PΛP⁻¹ (zaznacz wszystkie poprawne):",
      [
        "P to macierz przejścia, której kolumnami są wektory własne macierzy A.",
        "Λ to macierz diagonalna zawierająca na przekątnej wartości własne A."
      ],
      "P to macierz ortogonalna zawierająca wartości szczególne macierzy A.",
      "Λ to macierz trójkątna górna z elementami wyznaczonymi metodą eliminacji Gaussa.",
      "",
      "wykład 6"
    ],
    [
      "Jak wygląda rozkład macierzy A według wartości własnych?",
      "A = PΛP⁻¹",
      "A = UΣVᵀ",
      "A = QR",
      "A = PΛPᵀ",
      "wykład 6"
    ],
    [
      "Jak wygląda potęgowanie macierzy Aⁿ z wykorzystaniem rozkładu macierzy według wartości własnych?",
      "Aⁿ = PΛⁿP⁻¹",
      "Aⁿ = PⁿΛP⁻ⁿ",
      "Aⁿ = PΛP⁻ⁿ",
      "Aⁿ = P⁻¹ΛⁿP",
      "wykład 6"
    ],
    [
      "Jak wygląda odwrotność macierzy A⁻¹ z wykorzystaniem rozkładu macierzy według wartości własnych?",
      "A⁻¹ = PΛ⁻¹P⁻¹",
      "A⁻¹ = P⁻¹Λ⁻¹P",
      "A⁻¹ = PΛ⁻¹Pᵀ",
      "A⁻¹ = P⁻¹ΛP",
      "wykład 6"
    ],
    [
      "Co to jest rozkład Jordana?",
      "Uogólnienie rozkładu według wartości własnych na wszystkie macierze kwadratowe.",
      "Szczególny przypadek rozkładu SVD dla macierzy prostokątnych.",
      "Rozkład macierzy symetrycznej na iloczyn macierzy ortogonalnej i trójkątnej.",
      "Rozkład macierzy dodatnio określonej na iloczyn LLᵀ.",
      "wykład 6"
    ],
    [
      "Co to jest rozkład spektralny? (zaznacz wszystkie poprawne)",
      [
        "Szczególny przypadek rozkładu według wartości własnych występujący dla macierzy symetrycznych.",
        "Rozkład postaci A = QΛQᵀ."
      ],
      "Rozkład dowolnej macierzy prostokątnej na iloczyn trzech macierzy A = UΣVᵀ.",
      "Rozkład występujący wyłącznie dla macierzy osobliwych.",
      "",
      "wykład 6"
    ],
    [
      "Co wiemy o wektorach własnych macierzy symetrycznych?",
      "Wektory własne macierzy symetrycznej (odpowiadające różnym wartościom własnym) są ortogonalne.",
      "Wektory własne macierzy symetrycznej są zawsze zespolone.",
      "Wektory własne macierzy symetrycznej mają zawsze jednakową normę równą wyznacznikowi macierzy.",
      "Macierz symetryczna ma zawsze dokładnie jeden liniowo niezależny wektor własny.",
      "wykład 6"
    ],
    [
      "Co wiemy o wartościach własnych macierzy symetrycznych?",
      "Wartości własne macierzy symetrycznej są rzeczywiste.",
      "Wartości własne macierzy symetrycznej są zawsze ujemne.",
      "Wartości własne macierzy symetrycznej występują wyłącznie w parach liczb zespolonych sprzężonych.",
      "Wartości własne macierzy symetrycznej są zawsze równe zero.",
      "wykład 6"
    ],
    [
      "Odpowiednikiem wartości własnych dla macierzy prostokątnych są wartości (zaznacz wszystkie poprawne):",
      [
        "szczególne",
        "singularne",
        "osobliwe"
      ],
      "wyznacznikowe",
      "",
      "",
      "wykład 6"
    ],
    [
      "Ponieważ macierz A w rozkładzie SVD jest prostokątna, istnieją dwa zbiory wektorów szczególnych:",
      "wektory lewo- i prawostronne.",
      "wektory górno- i dolnotrójkątne.",
      "wektory wierszowe i wyznacznikowe.",
      "wektory główne i sprzężone.",
      "wykład 6"
    ],
    [
      "Rozkład spektralny A = UΛUᵀ istnieje tylko wtedy, gdy:",
      "A jest symetryczna.",
      "A jest dowolną macierzą prostokątną.",
      "A jest macierzą trójkątną górną.",
      "A jest macierzą osobliwą o wyznaczniku równym 0.",
      "wykład 6"
    ],
    [
      "Każdą macierz A ∈ ℝᵐˣⁿ można przedstawić w postaci iloczynu Aₘₓₙ = Uₘₓₘ Σₘₓₙ Vᵀₙₓₙ, gdzie (zaznacz wszystkie poprawne):",
      [
        "Kolumny U to lewostronne wektory szczególne.",
        "Kolumny V to prawostronne wektory szczególne.",
        "Σ to macierz przekątniowo-diagonalna zawierająca na przekątnej wartości szczególne uporządkowane malejąco."
      ],
      "Σ zawiera na przekątnej wartości własne macierzy A uporządkowane rosnąco.",
      "",
      "",
      "wykład 6"
    ],
    [
      "W macierzy Σ = diag(σ₁, σ₂, ..., σᵣ, 0, ..., 0)ₘₓₙ liczba niezerowych wartości szczególnych r jest równa:",
      "r = rank(A) (rzędowi macierzy A)",
      "r = m + n",
      "r = det(A)",
      "r = tr(A)",
      "wykład 6"
    ],
    [
      "Z równości AAᵀ = UΣ²Uᵀ wynika, że:",
      "lewostronne wektory szczególne macierzy A są ortonormalnymi wektorami własnymi macierzy AAᵀ.",
      "prawostronne wektory szczególne macierzy A są ortonormalnymi wektorami własnymi macierzy AAᵀ.",
      "wartości szczególne macierzy A są równe kwadratom wartości własnych macierzy AAᵀ.",
      "macierz U jest macierzą diagonalną.",
      "wykład 6"
    ],
    [
      "Z równości AᵀA = VΣ²Vᵀ wynika, że:",
      "prawostronne wektory szczególne macierzy A są ortonormalnymi wektorami własnymi macierzy AᵀA.",
      "lewostronne wektory szczególne macierzy A są ortonormalnymi wektorami własnymi macierzy AᵀA.",
      "macierz V zawiera na przekątnej wartości szczególne macierzy A.",
      "macierz AᵀA jest zawsze osobliwa.",
      "wykład 6"
    ],
    [
      "Niezerowe wartości szczególne macierzy A są pierwiastkami niezerowych wartości własnych:",
      "zarówno macierzy AAᵀ, jak i AᵀA.",
      "wyłącznie macierzy A.",
      "wyłącznie macierzy U i V.",
      "macierzy odwrotnej A⁻¹.",
      "wykład 6"
    ],
    [
      "Ile parametrów (stopni swobody) ma operacja obrotu ortogonalnego Vᵀ w przestrzeni ℝⁿ?",
      "n(n − 1) / 2",
      "n²",
      "n",
      "n(n + 1) / 2",
      "wykład 6"
    ],
    [
      "Ile parametrów (stopni swobody) ma operacja skalowania diagonalnego Σ w przestrzeni ℝⁿ?",
      "n",
      "n(n − 1) / 2",
      "n²",
      "2n",
      "wykład 6"
    ],
    [
      "Ile parametrów (stopni swobody) ma operacja obrotu ortogonalnego U w przestrzeni ℝⁿ?",
      "n(n − 1) / 2",
      "n²",
      "n",
      "n − 1",
      "wykład 6"
    ],
    [
      "Ile łącznie parametrów (stopni swobody) ma przekształcenie liniowe w przestrzeni ℝⁿ (suma parametrów obrotów U, Vᵀ oraz skalowania Σ)?",
      "n²",
      "n(n − 1) / 2",
      "2n²",
      "n² − n",
      "wykład 6"
    ]
  ],
  "Optymalizacja": [
    [
      "Które metody (spośród wymienionych niżej) znajdują minimum globalne dowolnej funkcji F(x), x ∈ ℝⁿ? Należy zaznaczyć wszystkie poprawne odpowiedzi.",
      "żadna z wymienionych.",
      "najszybszego spadku.",
      "gradientu sprzężonego.",
      "Newtona.",
      "mini_test, kolos 25/26"
    ],
    [
      "Które z poniższych metod są metodami gradientowymi pierwszego rzędu? (zaznacz wszystkie poprawne)",
      [
        "metoda RMSProp",
        "metoda Adam",
        "metoda z pędem Nesterowa"
      ],
      "metoda Newtona",
      "",
      "",
      "mini_test"
    ],
    [
      "Wskaż poprawną (niezależnie od postaci funkcji f) zależność pomiędzy problemem minimalizacji i maksymalizacji:",
      "max f(x) = −min(−f(x))",
      "max f(x) = −max f(x)",
      "max f(x) = min f(−x)",
      "max f(x) = −min f(x)",
      "mini_test, kolos 25/26"
    ],
    [
      "Do metod optymalizacji, które tworzą przybliżenie funkcji (której minimum szukamy) funkcją stopnia drugiego (np. obliczając w tym celu hesjan) należą (zaznacz wszystkie poprawne):",
      [
        "metoda trust-region (obszaru wiarygodności)",
        "metoda Newtona"
      ],
      "metoda najszybszego spadku",
      "metoda gradientu sprzężonego",
      "metoda minimalizacji wzdłuż współrzędnych (Gaussa-Seidla)",
      "kolos 2022 B"
    ],
    [
      "W każdej iteracji metod optymalizacji jest etap wyboru kierunku szukania minimum i długości kroku. Kolejność tych etapów: najpierw decyzja o długości kroku, a później o kierunku poszukiwania jest cechą metody:",
      "trust-region (obszaru wiarygodności).",
      "Newtona.",
      "gradientu sprzężonego.",
      "najszybszego spadku.",
      "kolos 2022 B"
    ],
    [
      "Jeżeli funkcja, której minimum należy znaleźć, jest „funkcją kwadratową”, a dokładniej ma postać formy kwadratowej F(x) = xᵀAx + bᵀx + c, x ∈ ℝⁿ i macierz A jest dowolną macierzą dodatnio określoną, czyli funkcja jest wypukła, to liczba koniecznych iteracji metody gradientu sprzężonego jest:",
      "równa n",
      "większa od n",
      "większa od 1 i mniejsza od n",
      "1",
      "kolos 2022 B"
    ],
    [
      "Zadanie znalezienia punktu, w którym funkcja ma minimum jest sprowadzane do zadania znalezienia punktu, w którym wszystkie pochodne cząstkowe funkcji względem jej zmiennych są równe zeru:",
      "w metodach pośrednich.",
      "w metodach bezpośrednich.",
      "w metodach zarówno pośrednich jak i bezpośrednich.",
      "nie dotyczy metod bezpośrednich ani pośrednich.",
      "kolos 2022 A"
    ],
    [
      "Metodą optymalizacji stosowaną w rozwiązywaniu problemów „zaszumionych” (ang. noisy) jest:",
      "simpleksu Neldera-Meada.",
      "trust-region (ograniczonej wiarygodności).",
      "Newtona.",
      "najszybszego spadku.",
      "kolos 2022 A"
    ],
    [
      "Jeżeli funkcja, której minimum należy znaleźć, jest „funkcją kwadratową”, a dokładniej ma postać formy kwadratowej F(x) = xᵀAx + bᵀx + c, x ∈ ℝⁿ i macierz A jest dowolną macierzą dodatnio określoną, czyli funkcja jest wypukła, to liczba koniecznych iteracji metody Newtona jest:",
      "równa 1",
      "większa od n",
      "większa od 1 i mniejsza od n",
      "równa n",
      "kolos 2022 A"
    ],
    [
      "Kwadratury złożone:",
      "w stosunku do kwadratur prostych — umożliwiają zmniejszenie błędu przybliżenia, ale zwiększają koszt obliczeniowy.",
      "w stosunku do kwadratur prostych — zmniejszają koszt obliczeniowy bez powiększania błędu przybliżenia.",
      "wymagają użycia bardziej złożonego wzoru niż ważona suma wartości funkcji podcałkowej.",
      "są złożeniem różnych kwadratur w różnych podprzedziałach przedziału całkowania.",
      "kolos 2022 B"
    ],
    [
      "Jeżeli znamy wartości funkcji podcałkowej obliczone w 3 punktach: f(x₀ − h), f(x₀), f(x₀ + h), to dla małej wartości h przybliżoną wartość całki w przedziale [x₀ − h, x₀ + h] obliczymy z najmniejszym błędem:",
      "metodą Simpsona",
      "złożoną metodą trapezów",
      "złożoną metodą prostokątów wstecz",
      "złożoną metodą prostokątów w przód",
      "kolos 2022 B"
    ],
    [
      "Wybierz prawidłowe stwierdzenie dotyczące kwadratur:",
      "Kwadratury pozwalają przybliżać wartości całek oznaczonych.",
      "Kwadratury pozwalają przybliżać wartości całek oznaczonych i nieoznaczonych.",
      "Kwadratury pozwalają przybliżać wartości całek nieoznaczonych.",
      "Kwadratury pozwalają przybliżać wartości całek oznaczonych, nieoznaczonych i krzywoliniowych.",
      "kolos 2022 A"
    ],
    [
      "Algorytmy numerycznego obliczania całki. Należy wskazać zdanie fałszywe:",
      "Algorytmy adaptacyjne wymagają podania jako dane wejściowe (oprócz funkcji podcałkowej i granic przedziału całkowania) liczby podprzedziałów albo ich długości.",
      "Algorytmy adaptacyjne wymagają podania wartości maksymalnego dopuszczalnego błędu przybliżenia.",
      "Algorytmy adaptacyjne muszą zawierać metodę szacowania błędu kwadratury.",
      "Algorytmy adaptacyjne skracają długości podprzedziałów aż do zmniejszenia oszacowanego błędu do wymaganego poziomu.",
      "kolos 2022 A"
    ]
  ],
  "mini_test": [
[
      "Za pomocą prostego wzoru Trapezów oblicz całkę ∫₄⁵ (1/3)x² dx w granicach a = 4, b = 5:",
      "6,83",
      "6,75",
      "6,80",
      "7,00",
      "mini-test"
    ],
    [
      "Wybierz poprawne zdania odnoszące się do zmodyfikowanego procesu ortogonalizacji Grama-Schmidta. Wybierz wszystkie poprawne:",
      "Celem modyfikacji jest zmniejszenie błędu numerycznego wyniku ortogonalizacji.",
      "Modyfikacja polega na rozszerzeniu zastosowania procesu dla macierzy zespolonych.",
      "Modyfikacja polega na wstępnej permutacji kolumn macierzy (przed pierwszą iteracją procesu).",
      "Celem modyfikacji jest zmniejszenie kosztu obliczeniowego procesu ortogonalizacji.",
      "mini-test"
    ],
    [
      "Macierze U, Σ, V rozkładu SVD macierzy (rozkładu według wartości szczególnych) są macierzami przekształceń elementarnych:",
      "obrotów i skalowania (jednokładności).",
      "obrotu, jednokładności (skalowania) i translacji (przesunięcia).",
      "jednokładności (skalowania) i translacji (przesunięcia).",
      "obrotu i translacji (przesunięcia).",
      "mini-test"
    ],
    [
      "Gdy m > n > 1, to dla dwóch niezerowych, pionowych (kolumnowych) wektorów a = [a₁, a₂, …, aₘ]ᵀ i b = [b₁, b₂, …, bₙ]ᵀ możemy obliczyć iloczyn. Wybierz wszystkie poprawne:",
      [
        "c = abᵀ i c jest macierzą i jej rząd jest równy 1.",
        "c = abᵀ i c jest macierzą o wymiarach m × n."
      ],
      "c = aᵀb i c jest liczbą (iloczynem skalarnym).",
      "c = ab i c jest liczbą (iloczynem skalarnym).",
      "c = abᵀ i c jest macierzą i jej rząd jest równy min(m, n) i większy od 1.",
      "mini-test"
    ],
    [
      "Jakie czynności wykonuje się podczas wykorzystania SVD do redukcji wymiarowości danych?",
      [
        "Pominięcie najmniejszych wartości szczególnych.",
        "Wykorzystanie iloczynów diadycznych do przybliżenia danych macierzą niższego rzędu.",
        "Wybór największych wartości szczególnych i odpowiadających im wektorów osobliwych."
      ],
      "Minimalizacja normy Frobeniusa w celu znalezienia sigma-ciała przestrzeni ortogonalnej.",
      "Wykorzystanie rozkładu LU w roli bazy nowej przestrzeni macierzowej.",
      "mini-test"
    ],
    [
      "Ile wynosi maksymalny błąd względny przybliżania całki z funkcji liniowej prostym wzorem trapezów?",
      "0",
      "1/2 (b − a), gdzie a i b to granice przedziału całkowania",
      "1",
      "√(b − a), gdzie a i b to granice przedziału całkowania",
      "√(b² − a²), gdzie a i b to granice przedziału całkowania",
      "mini-test"
    ],
    [
      "W których problemach numerycznych pojawiają się iloczyny zewnętrzne (diadyczne) wektorów? Wybierz wszystkie poprawne:",
      [
        "Aproksymacja macierzy (redukcja wymiarowości macierzy). Macierz A = UΣVᵀ jest sumą iloczynów diadycznych wektorów σᵢuᵢvᵢᵀ.",
        "Ortogonalizacja metodą odbić zwierciadlanych Householdera. Ortogonalna macierz Q jest sumą iloczynów diadycznych wektorów wyznaczających podprzestrzenie odbić."
      ],
      "Obliczanie wskaźnika uwarunkowania macierzy. Wartość wskaźnika σ jest sumą iloczynów diadycznych wektorów (kolumn) macierzy.",
      "Aproksymacja OLS — w obliczaniu macierzy pseudoinwersji Moore'a-Penrose'a. Macierz XXᵀ jest sumą iloczynów diadycznych wektorów danych.",
      "mini-test"
    ],
    [
      "Nie znamy dokładnego rozwiązania układu równań liniowych Ax = b. Obliczone numerycznie oznaczmy symbolem x̂. Aby sprawdzić, czy błąd Δ rozwiązania jest dostatecznie mały wybieramy normę || ||₂ i:",
      "obliczamy iloczyn b̂ = Ax̂ oraz błąd Δ = ||b̂ − b||₂.",
      "obliczamy błąd Δ = ||x̂||₂.",
      "rozwiązujemy drugi raz ten sam układ równań, otrzymujemy drugie rozwiązanie x̂₂ i obliczamy błąd Δ = ||x̂₂ − x̂||₂.",
      "obliczamy błąd Δ = ||x̂ − b||₂.",
      "mini-test"
    ],
    [
      "Wybierz wszystkie poprawne zdania na temat metody Grama-Schmidta.",
      [
        "Liczba iteracji algorytmu jest równa liczbie kolumn macierzy A.",
        "Metoda ta prowadzi do przedstawienia macierzy w postaci iloczynu macierzy ortogonalnej i macierzy trójkątnej."
      ],
      "Liczba iteracji algorytmu nie zależy od rozmiaru macierzy.",
      "Klasyczny algorytm jest stabilny numerycznie.",
      "",
      "mini_test"
    ],
    [
      "Które z poniższych stwierdzeń opisują wartości i wektory własne macierzy symetrycznych dodatnio określonych?",
      [
        "Wektory własne mogą tworzyć bazę przestrzeni.",
        "Wektory własne tej macierzy są ortogonalne (o ile ma ona różne parami wartości własne).",
        "Wszystkie wartości własne są rzeczywiste."
      ],
      "Wszystkie wartości własne są ujemne.",
      "",
      "",
      "mini_test"
    ],
    [
      "Które metody (spośród wymienionych niżej) znajdują minimum globalne dowolnej funkcji F(x), x ∈ ℝⁿ? Należy zaznaczyć wszystkie poprawne odpowiedzi.",
      "żadna z wymienionych.",
      "najszybszego spadku.",
      "gradientu sprzężonego.",
      "Newtona.",
      "mini_test"
    ],
    [
      "Wartości szczególne każdej macierzy rzeczywistej:",
      "są liczbami rzeczywistymi nieujemnymi.",
      "mogą być liczbami rzeczywistymi dodatnimi lub ujemnymi.",
      "mogą być dowolnymi liczbami zespolonymi, ale parami sprzężonymi.",
      "mogą być dowolnymi liczbami zespolonymi.",
      "mini_test"
    ],
    [
      "Dla dowolnej rzeczywistej macierzy A_{m×n}, m ≠ n tworzymy dwie macierze: B₁ = AAᵀ oraz B₂ = AᵀA. Zaznacz zdania prawdziwe.",
      [
        "Wektory własne tych macierzy związane z niezerowymi wartościami własnymi tworzą zbiór ortogonalny.",
        "Macierze B₁ i B₂ zawsze mają takie same niezerowe wartości własne."
      ],
      "Macierze B₁ i B₂ mają te same wymiary.",
      "Wartości własne macierzy B₁ i B₂ nie istnieją, bo nie są to macierze kwadratowe.",
      "",
      "mini_test"
    ],
    [
      "Zaznacz, które określenia wartości i wektorów macierzy są tożsame (można używać zamiennie):",
      "osobliwe = szczególne = singularne",
      "osobliwe = własne",
      "szczególne = własne",
      "własne = singularne",
      "mini_test"
    ],
    [
      "W przypadku aproksymacji liniowej algorytm wyznaczania wartości parametrów funkcji aproksymującej wymaga wcześniejszego wyboru (zaznacz wszystkie poprawne):",
      [
        "Klasy funkcji aproksymującej.",
        "Liczby parametrów funkcji aproksymującej."
      ],
      "Punktu startowego (początkowych wartości parametrów funkcji aproksymującej).",
      "Liczby iteracji algorytmu.",
      "",
      "mini_test"
    ],
    [
      "Znając rozkład SVD macierzy A_{m×n} można tę macierz zapisać jako sumę niezerowych skalowalnych iloczynów zewnętrznych (diadycznych). Liczba składników tej sumy konieczna do uzyskania równości macierzy i tej sumy (pomijając błąd obliczeń numerycznych):",
      "jest zawsze równa rzędowi macierzy A.",
      "jest dla macierzy A_{m×n} zawsze równa min{m, n}.",
      "jest dla macierzy A_{m×n} zawsze równa m.",
      "jest dla macierzy A_{m×n} zawsze równa n.",
      "mini_test"
    ],
    [
      "Które z poniższych metod są metodami gradientowymi pierwszego rzędu? (zaznacz wszystkie poprawne)",
      [
        "metoda RMSProp",
        "metoda Adam",
        "metoda z pędem Nesterowa"
      ],
      "metoda Newtona",
      "",
      "",
      "mini_test"
    ],
    [
      "Dla każdej macierzy A_{n×n} o skończonych elementach −∞ < aᵢⱼ < ∞, i, j ∈ [1, n]:",
      "0 ≤ ‖A‖ < ∞.",
      "1 ≤ ‖A‖ < ∞.",
      "‖A‖₁ ≤ 1.",
      "‖A‖∞ ≥ 1.",
      "mini_test"
    ],
    [
      "Należy zaznaczyć zdania prawdziwe (wartości własne i rozkład SVD):",
      "Rozkład SVD macierzy A można wyznaczyć stosując algorytmy wyznaczania wartości i wektorów własnych macierzy AAᵀ i AᵀA.",
      "Istnieją algorytmy wyznaczania dokładnych (pomijając błędy numeryczne) wartości własnych macierzy A_{n×n} (dla dowolnego naturalnego n) w skończonej liczbie kroków.",
      "Każda rzeczywista, symetryczna macierz A_{n×n} ma n nieujemnych wartości własnych.",
      "Rozkład SVD macierzy A_{m×n} można wyznaczyć rozwiązując układ m równań liniowych z n niewiadomymi.",
      "mini_test"
    ],
    [
      "Ze zjawiskiem nadmiernego dopasowania (overfitting) mamy do czynienia, gdy:",
      "Błąd w zbiorze uczącym/treningowym jest niewielki, a błąd w zbiorze testowym jest duży.",
      "Błąd w zbiorze uczącym/treningowym jest duży, a błąd w zbiorze testowym jest niewielki.",
      "Błąd w zbiorze uczącym/treningowym oraz testowym jest niewielki.",
      "Błąd w zbiorze uczącym/treningowym oraz testowym jest duży.",
      "mini_test"
    ],
    [
      "Interpolacja. Zaznacz zdania prawdziwe (wybierz wszystkie poprawne):",
      [
        "Spełnienie warunku zgodności jest wymagane w każdej interpolacji.",
        "Warunek zgodności oznacza wymaganie równości wartości funkcji interpolowanej i interpolującej w każdym węźle interpolacji."
      ],
      "W sześciennej interpolacji sklejanej spełnienie warunku zgodności nie jest wymagane.",
      "W interpolacji Lagrange'a warunek zgodności może być zastąpiony warunkiem stopnia.",
      "",
      "mini_test"
    ],
    [
      "Dla macierzy m × n wzór ‖A‖ = max_{j=1,...,n} ∑_{i=1}^{m} |aᵢⱼ| opisuje normę:",
      "1",
      "2",
      "0",
      "∞",
      "mini_test"
    ],
    [
      "Jaki jest wpływ zwiększania stopnia wielomianu aproksymującego na błąd aproksymacji? (zaznacz wszystkie poprawne)",
      [
        "Błąd w zbiorze testowym może wzrosnąć względem błędu w zbiorze uczącym.",
        "Zbyt duży stopień wielomianu może prowadzić do overfittingu (nadmiernego dopasowania)."
      ],
      "Błąd aproksymacji jest niezależny od stopnia wielomianu.",
      "Błąd aproksymacji w zbiorze uczącym zawsze rośnie.",
      "",
      "mini_test"
    ],
    [
      "Metoda rozwiązywania układu równań liniowych z rozkładem macierzy współczynników A na iloczyn macierzy LU wymaga wykonania (po obliczeniu macierzy L i U):",
      "najpierw etapu podstawiania w przód, a następnie podstawiania wstecz.",
      "jednego etapu podstawiania - wstecz albo w przód.",
      "etapu podstawiania wstecz i etapu podstawiania w przód - w dowolnej kolejności.",
      "najpierw etapu podstawiania wstecz, a następnie podstawiania w przód.",
      "mini_test"
    ],
    [
      "Które z poniższych metod/macierzy można wykorzystać podczas rozwiązania układu równań liniowych (jako jeden lub więcej kroków w algorytmie)?",
      [
        "Rozkład LU.",
        "Pseudoodwrotność Moore'a-Penrose'a.",
        "Rozkład QR."
      ],
      "Metodę bisekcji.",
      "",
      "",
      "mini_test"
    ],
    [
      "Które z poniższych stwierdzeń opisują własności macierzy ortogonalnej (rozumianej jako ortonormalna)?",
      [
        "Każda kolumna macierzy jest liniowo niezależna od pozostałych.",
        "Iloczyn skalarny dwóch różnych wierszy macierzy jest równy zero.",
        "Transpozycja macierzy ortogonalnej jest równa jej macierzy odwrotnej."
      ],
      "Każda macierz ortogonalna jest symetryczna.",
      "",
      "",
      "mini_test"
    ],
    [
      "Sposobem na zminimalizowanie efektu Rungego w interpolacji danych postaci (xᵢ, yᵢ) jest:",
      "Wybór węzłów interpolacji w taki sposób, aby współrzędne xᵢ były zerami wielomianu Czebyszewa.",
      "Zwiększenie liczby węzłów (punktów danych).",
      "Wybór węzłów interpolacji w taki sposób, aby były rozmieszczone równomiernie w przedziale interpolacji.",
      "Zastosowanie wielomianu interpolacyjnego Lagrange'a.",
      "mini_test"
    ],
    [
      "Wskaż poprawną (niezależnie od postaci funkcji f) zależność pomiędzy problemem minimalizacji i maksymalizacji:",
      "max f(x) = −min(−f(x))",
      "max f(x) = −max f(x)",
      "max f(x) = min f(−x)",
      "max f(x) = −min f(x)",
      "mini_test"
    ],
    [
      "Macierze U, Σ, V rozkładu SVD macierzy (rozkładu według wartości szczególnych) są macierzami przekształceń elementarnych:",
      "obrotów i skalowania (jednokładności).",
      "jednokładności (skalowania) i translacji (przesunięcia).",
      "obrotu i translacji (przesunięcia).",
      "obrotu, jednokładności (skalowania) i translacji (przesunięcia).",
      "mini_test"
    ],
    [
      "Zaznacz zdania fałszywe (dotyczące aproksymacji OLS i TLS):",
      [
        "W totalnej aproksymacji najmniejszych kwadratów (TLS) minimalizowana jest suma kwadratów różnicy wartości aproksymowanych i aproksymujących.",
        "W standardowej aproksymacji najmniejszych kwadratów (OLS) minimalizowana jest suma kwadratów odległości danych aproksymowanych od funkcji aproksymującej (w interpretacji graficznej - mierzonej wzdłuż prostopadłej do wykresu funkcji)."
      ],
      "W totalnej aproksymacji najmniejszych kwadratów (TLS) minimalizowana jest suma kwadratów odległości danych aproksymowanych od funkcji aproksymującej (w interpretacji graficznej - mierzonej wzdłuż prostopadłej do wykresu funkcji).",
      "W standardowej aproksymacji najmniejszych kwadratów (OLS) minimalizowana jest suma kwadratów różnicy wartości aproksymowanych i aproksymujących.",
      "",
      "mini_test"
    ]
  ]
,
  "rok 2022/23": [
    [
"Do metod optymalizacji, które tworzą przybliżenie funkcji (której minimum szukamy) funkcją stopnia drugiego (np. obliczając w tym celu hesjan) należą: (zaznacz wszystkie prawidłowe odpowiedzi)",
[
        "metoda trust-region (obszaru wiarygodności)",
        "metoda Newtona"
      ],
"metoda najszybszego spadku",
"metoda gradientu sprzężonego",
"metoda minimalizacji wzdłuż współrzędnych (Gaussa-Seidela)",
"metoda simpleksów Neldera-Mead'a",
"kolos II 2022 B"
    ],
    [
"Należy wskazać te funkcje aproksymujące, dla których liczba rozwiązań optymalnych (wektora parametrów minimalizujących błąd) jest nieskończona:",
[
        "f(x; a₁, b₁, b₂) = (1 + a₁x) / (b₁ + b₂x)",
        "f(x; a₁, b₁, b₂) = a₁ / (b₁x + b₂)",
        "f(x; a₁, a₂, a₃) = a₁ · e^(a₂x + a₃)"
      ],
"f(x; a₁, a₂, a₃, a₄) = e^(a₁x + a₂) + a₃x + a₄",
"kolos II 2022 B"
    ],
    [
"Należy zaznaczyć zdania prawdziwe (wartości szczególne, rozkład SVD i wartości własne):",
"Rozkład SVD macierzy A można wyznaczyć stosując algorytmy wyznaczania wartości i wektorów własnych macierzy AAᵀ i AᵀA.",
"Istnieją algorytmy wyznaczania dokładnych (pomijając błędy numeryczne) wartości szczególnych macierzy Aₙₓₙ (dla dowolnego naturalnego n) w skończonej liczbie kroków.",
"Rozkład SVD macierzy Aₘₓₙ można wyznaczyć rozwiązując układ m równań liniowych z n niewiadomymi.",
"Każda rzeczywista, symetryczna macierz Aₙₓₙ ma n nieujemnych wartości własnych.",
"kolos II 2022 B"
    ],
    [
"W każdej iteracji metod optymalizacji jest etap wyboru kierunku szukania minimum i długości kroku. Kolejność tych etapów: najpierw decyzja o długości kroku, a później o kierunku poszukiwania jest cechą metody:",
"trust-region (obszaru wiarygodności).",
"Newtona.",
"gradientu sprzężonego.",
"najszybszego spadku.",
"kolos II 2022 B"
    ],
    [
"Czy wśród danych dla interpolacji funkcją f(x) lub aproksymacji funkcją F(x) może być kilka punktów o tej samej wartości współrzędnej niezależnej x?",
"Może, ale tylko w przypadku aproksymacji",
"Może – w przypadku interpolacji oraz aproksymacji",
"Nie może – ani w przypadku interpolacji, ani aproksymacji",
"Może, ale tylko w przypadku interpolacji",
"kolos II 2022 B"
    ],
    [
"Kwadratury złożone:",
"w stosunku do kwadratur prostych – umożliwiają zmniejszenie błędu przybliżenia, ale zwiększają koszt obliczeniowy.",
"w stosunku do kwadratur prostych – zmniejszają koszt obliczeniowy bez powiększania błędu przybliżenia.",
"wymagają użycia bardziej złożonego wzoru niż ważona suma wartości funkcji podcałkowej.",
"są złożeniem różnych kwadratur w różnych podprzedziałach przedziału całkowania.",
"kolos II 2022 B"
    ],
    [
"Jeżeli znamy wartości funkcji podcałkowej obliczone w 3 punktach f(x₀ − h), f(x₀), f(x₀ + h), to dla małej wartości h przybliżoną wartość całki w przedziale [x₀ − h, x₀ + h] obliczymy:",
"z najmniejszym błędem – metodą Simpsona",
"z najmniejszym błędem – złożoną metodą trapezów",
"z najmniejszym błędem – złożoną metodą prostokątów wstecz",
"z najmniejszym błędem – złożoną metodą prostokątów w przód",
"kolos II 2022 B"
    ],
    [
"Sposobem na zminimalizowanie efektu Rungego w interpolacji danych postaci (xᵢ, yᵢ) jest:",
"Ustawienie węzłów interpolacji tak, aby współrzędne xᵢ były zerami wielomianu Czebyszewa.",
"Zwiększenie liczby węzłów (punktów danych).",
"Zastosowanie wielomianu interpolacyjnego Lagrange'a.",
"Ustawienie węzłów interpolacji tak, aby były rozmieszczone równomiernie w przedziale interpolacji.",
"kolos II 2022 B"
    ],
    [
"Należy wskazać zdania prawdziwe (aproksymacja nieparametryczna):",
"Rozwiązanie zadania aproksymacji nieparametrycznej polega na znalezieniu wartości funkcji aproksymującej f(x̄) na podstawie danych wartości funkcji aproksymowanej tylko w kilku punktach (xᵢ, yᵢ) w sąsiedztwie zadanej wartości x̄.",
"W aproksymacji nieparametrycznej są stosowane algorytmy aproksymacji nieliniowej.",
"Rozwiązanie zadania aproksymacji nieparametrycznej polega na znalezieniu funkcji aproksymującej na podstawie wszystkich danych wartości funkcji aproksymowanej, a następnie obliczeniu jej wartości dla zadanej wartości.",
"Jednym z etapów aproksymacji nieparametrycznej jest parametryczna aproksymacja liniowa z małą liczbą danych i parametrów.",
"kolos II 2022 B"
    ],
    [
"Jeżeli funkcja, której minimum należy znaleźć, jest „funkcją kwadratową”, a dokładniej – ma postać formy kwadratowej F(x) = xᵀAx + bx + c, x ∈ ℝⁿ i macierz A jest dowolną macierzą dodatnio określoną, czyli funkcja jest wypukła, to liczba koniecznych iteracji metody gradientu sprzężonego jest:",
"równa n",
"większa od n",
"większa od 1 i mniejsza od n",
"1",
"kolos II 2022 B"
    ],
    [
"W przypadku aproksymacji nieliniowej algorytm wyznaczania wartości parametrów funkcji aproksymującej wymaga wcześniejszego wyboru: (zaznacz wszystkie prawidłowe)",
[
        "Punktu startowego (początkowych wartości parametrów funkcji aproksymującej).",
        "Klasy funkcji aproksymującej.",
        "Miary błędu aproksymacji.",
        "Liczby parametrów funkcji aproksymującej."
      ],
"kolos II 2022 B"
    ],
    [
"Które z poniższych funkcji nie mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz wszystkie poprawne odpowiedzi:",
[
        "f(x) = ∑_{n=0}^{N} aₙ(e^(aₙx) + cos(nx))",
        "f(x) = ∑_{n=0}^{N} (sin(aₙ)xⁿ + cos(aₙ)xⁿ)",
        "f(x) = a₀a₁x + a₁a₂x + a₂a₃x + … + aₙ₋₁aₙx"
      ],
"f(x) = ∑_{n=0}^{N} aₙ sin(nx)",
"f(x) = a₀ + a₁x + a₂x² + … + aₙxⁿ",
"f(x) = ∑_{n=0}^{N} aₙ(sin(nx) + cos(nx))",
"kolos II 2022 B"
    ],
    [
"Metoda wyznaczania wartości własnych z rozkładem QR macierzy. Należy zaznaczyć zdanie prawdziwe:",
"Pojedyncza iteracja wymaga rozkładu macierzy A na macierze Q i R, a następnie obliczenia iloczynu A = R·Q.",
"W każdej iteracji algorytmu QR jest obliczona jedna wartość własna macierzy i odpowiadający jej wektor własny, dlatego liczba iteracji jest równa rzędowi macierzy A.",
"Pojedyncza iteracja wymaga rozkładu macierzy A na macierze Q i R, a następnie obliczenia iloczynu A = Q·R.",
"Metoda ta pozwala obliczyć tylko jedną wartość własną (tę o maksymalnym module).",
"kolos II 2022 B"
    ],
    [
"Zadanie znalezienia punktu, w którym funkcja ma minimum jest sprowadzane do zadania znalezienia punktu, w którym wszystkie pochodne cząstkowe funkcji względem jej zmiennych są równe zeru:",
"w metodach pośrednich.",
"nie dotyczy metod bezpośrednich ani pośrednich.",
"w metodach zarówno pośrednich jak i bezpośrednich.",
"w metodach bezpośrednich.",
"kolos II 2022 A"
    ],
    [
"Należy zaznaczyć wszystkie prawdziwe zdania na temat aproksymacji:",
[
        "Jeżeli miarą jakości aproksymacji jest ∑ᵢ(yᵢ − f(xᵢ))² oraz zależność funkcji aproksymującej od p parametrów jest liniowa, a od q parametrów – nieliniowa, to algorytm szukania optymalnych wartości parametrów można zbudować z algorytmu szukania minimum funkcji nieliniowej w przestrzeni tylko q wymiarowej z obliczaniem wartości p parametrów z układu p równań liniowych.",
        "Jeżeli miarą jakości aproksymacji nieliniowej jest ∑ᵢ|yᵢ − f(xᵢ)|, to algorytmem szukania optymalnych wartości parametrów a funkcji aproksymującej f(x;a) nie powinien być algorytm gradientowy."
      ],
"Jeżeli miarą jakości aproksymacji jest ∑ᵢ(yᵢ − f(xᵢ))² oraz zależność od p jest liniowa, a od q nieliniowa, to wymaga to algorytmu w przestrzeni co najmniej p+q wymiarowej.",
"W każdym przypadku aproksymacji liniowej liczba argumentów funkcji aproksymującej musi być równa liczbie danych.",
"kolos II 2022 A"
    ],
    [
"Każda macierz A ∈ ℝ^{m×n} ma wartości szczególne σᵢ, i = 1, 2, …, r takie, że:",
"σᵢ ≥ 0, r = min{m, n}",
"σᵢ ≤ 0, r = min{m, n}",
"σᵢ > 0, r ≤ min{m, n}",
"σᵢ > 0, r = max{m, n}",
"kolos II 2022 A"
    ],
    [
"Dodanie jednego parametru do funkcji aproksymującej (jej dotychczasowego zbioru parametrów) spowoduje:",
"nie zwiększy błędu aproksymacji",
"nie wpłynie na wielkość błędu aproksymacji",
"zwiększenie błędu aproksymacji",
"zwiększenie lub zmniejszenie błędu aproksymacji",
"kolos II 2022 A"
    ],
    [
"Dysponujemy zbiorem n punktów danych. Wskaż poprawne sformułowanie:",
"Interpolacja tych danych za pomocą wielomianu interpolacyjnego Lagrange'a i wielomianu interpolacyjnego tego samego stopnia z bazy standardowej przestrzeni wielomianów da ten sam wynik.",
"Interpolacja za pomocą wielomianu Lagrange'a i z bazy standardowej da różne wyniki; wielomian z bazy standardowej będzie dokładniejszy.",
"Wielomian interpolacyjny Lagrange'a i wielomian tego samego stopnia z bazy standardowej będą takie same i różne od wielomianu interpolacyjnego Newtona.",
"Interpolacja za pomocą wielomianu Lagrange'a i z bazy standardowej da różne wyniki; wielomian Lagrange'a będzie dokładniejszy.",
"kolos II 2022 A"
    ],
    [
"Wybierz prawidłowe stwierdzenie (kwadratury):",
"Kwadratury pozwalają przybliżać wartości całek oznaczonych",
"Kwadratury pozwalają przybliżać wartości całek oznaczonych i nieoznaczonych",
"Kwadratury pozwalają przybliżać wartości całek nieoznaczonych",
"Kwadratury pozwalają przybliżać wartości całek oznaczonych, nieoznaczonych i krzywoliniowych",
"kolos II 2022 A"
    ],
    [
"Metodą optymalizacji stosowaną w rozwiązywaniu problemów „zaszumionych” (ang. noisy) jest:",
"simpleksu Neldera-Meada.",
"trust-region (ograniczonej wiarygodności).",
"Newtona.",
"najszybszego spadku.",
"kolos II 2022 A"
    ],
    [
"Algorytmy numerycznego obliczania całki. Należy wskazać zdanie fałszywe:",
"Algorytmy adaptacyjne wymagają podania jako dane wejściowe (oprócz funkcji podcałkowej i granic przedziału całkowania) liczby podprzedziałów albo ich długości.",
"Algorytmy adaptacyjne wymagają podania jako dane wejściowe wartości maksymalnego dopuszczalnego błędu przybliżenia.",
"Algorytmy adaptacyjne muszą zawierać metodę szacowania błędu kwadratury.",
"Algorytmy adaptacyjne skracają długości podprzedziałów aż do zmniejszenia oszacowanego błędu do wymaganego poziomu.",
"kolos II 2022 A"
    ],
    [
"Należy zaznaczyć zdanie odnoszące się do metody potęgowej dla zagadnienia własnego macierzy A, które nie jest prawdziwe:",
"Metoda potęgowa jest zbieżna dla każdej macierzy rzeczywistej.",
"Wartość własna, która jest granicą ciągu iteracyjnego metody potęgowej, jest tą wartością własną, której moduł jest największy.",
"Podstawowymi etapami każdej iteracji (poza sprawdzeniem kryterium stopu) jest mnożenie przez macierz A wektora wyznaczonego w poprzedniej iteracji oraz normalizacja wyniku.",
"Granicami ciągów iteracyjnych metody potęgowej jest wartość własna i wektor własny macierzy.",
"kolos II 2022 A"
    ],
    [
"Które z poniższych funkcji mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz wszystkie poprawne odpowiedzi:",
[
        "f(x) = ∑_{n=0}^{N} aₙ (e^(-nx) / x²)",
        "f(x) = ax + b",
        "f(x) = a₀ + a₁x + a₂x² + … + aₙxⁿ"
      ],
"f(x) = a₀a₁x + a₁a₂x + a₂a₃x + … + aₙ₋₁aₙx",
"f(x) = ∏_{n=0}^{N} Δₙx + aₙ, N > 0",
"f(x) = a₀a₁x + a₁a₂x² + a₂a₃x³ + … + aₙ₋₁aₙxⁿ",
"kolos II 2022 A"
    ],
    [
"Jeżeli funkcja, której minimum należy znaleźć, jest „funkcją kwadratową”, a dokładniej ma postać formy kwadratowej F(x) = xᵀAx + bᵀx + c, x ∈ ℝⁿ i macierz A jest dowolną macierzą dodatnio określoną, czyli funkcja jest wypukła, to liczba koniecznych iteracji metody Newtona jest:",
"równa 1",
"większa od n",
"większa od 1 i mniejsza od n",
"równa n",
"kolos II 2022 A"
    ],
    [
"Efekt Rungego to:",
"Pogorszenie jakości interpolacji wielomianowej wraz ze wzrostem liczby węzłów",
"Pogorszenie jakości interpolacji wielomianowej wraz ze spadkiem liczby węzłów",
"Zjawisko związane z działaniem metody Rungego-Kutty czwartego rzędu (ode45)",
"Poprawa jakości interpolacji będąca efektem większej liczby węzłów",
"kolos II 2022 A"
    ],
    [
"W przypadku aproksymacji liniowej algorytm wyznaczania wartości parametrów funkcji aproksymującej wymaga wcześniejszego wyboru: (zaznacz wszystkie prawidłowe)",
[
        "Liczby parametrów funkcji aproksymującej.",
        "Klasy funkcji aproksymującej."
      ],
"Punktu startowego (początkowych wartości parametrów funkcji aproksymującej).",
"Liczby iteracji algorytmu.",
"kolos II 2022 A"
    ],
    [
"Metoda Δ² Aitkena: (zaznacz wszystkie prawdziwe)",
[
        "może wykorzystać (jako dane wejściowe) ciąg iteracyjny zbieżny liniowo, ale o stałej zbieżności > 1.",
        "wymaga obliczenia ciągu przybliżeń rozwiązania, który jest zbieżny liniowo."
      ],
"generuje ciąg (przybliżeń rozwiązania), którego wykładnik zbieżności jest równy 2.",
"zwiększa dwukrotnie stałą zbieżności ciągu przybliżeń.",
"kolos I 2022"
    ],
    [
"Która z niżej wymienionych metod ma w ogólnym przypadku najniższy współczynnik zbieżności (jest najwolniej zbieżna)?",
"Metoda bisekcji",
"Metoda Brenta-Dekkera",
"Metoda Newtona (Newtona-Raphsona)",
"Metoda siecznych",
"kolos I 2022"
    ],
    [
"Metoda rozwiązywania układu równań liniowych z rozkładem macierzy współczynników A na iloczyn macierzy QR wymaga wykonania (po obliczeniu macierzy Q i R):",
"najpierw mnożenia Qᵀb (w teście Qᵀx), a następnie podstawiania wstecz.",
"najpierw etapu podstawiania wstecz, a następnie mnożenia przez Qᵀ.",
"etapu podstawiania wstecz i etapu podstawiania w przód – w dowolnej kolejności.",
"jednego etapu podstawiania – albo wstecz albo w przód.",
"kolos I 2022"
    ],
    [
"Oblicz błąd względny aproksymacji x = 9,4 za pomocą x′ = 8,9. Wynik podaj w postaci liczby z przedziału [0,1].",
"0,053",
"0,5",
"0,0053",
"0,1",
"kolos I 2022"
    ],
    [
"Zadanie, w którym niewielka zmiana danych wejściowych powoduje dużą zmianę rozwiązania nazywamy zadaniem/problemem źle uwarunkowanym. Przykładem takiego problemu jest poszukiwanie zer wielomianu Wilkinsona.",
"Prawda",
"Fałsz",
"Dotyczy tylko układów równań liniowych",
"Dotyczy tylko kwadratur",
"kolos I 2022"
    ],
    [
"Dla macierzy m × n wzór ||A|| = max_{i=1,...,m} ∑_{j=1}^{n} |a_{i,j}| opisuje normę:",
"∞",
"1",
"2",
"0",
"kolos I 2022"
    ],
    [
"Która z niżej wymienionych metod rozwiązywania równań nieliniowych wymaga znajomości pochodnej?",
"Metoda Newtona (Newtona-Raphsona)",
"Metoda Siecznych",
"Metoda punktu stałego",
"Metoda Bisekcji",
"kolos I 2022"
    ],
    [
"Postaci liczb w formacie zmiennoprzecinkowym (001 0000000000000 – realmin, 3ff 0000000000000 – 1, 3ff fffffffffffff – 2−ε, 400 0000000000000 – 2, 7fe fffffffffffff – realmax). L[a,b] – liczba kodów w [a,b]. Zaznacz wszystkie prawdziwe zdania:",
[
        "Kod liczby 8−ε w formacie zmiennoprzecinkowym: 401 fffffffffffff"
      ],
"L[realmin,1] = L[1,2]",
"L[realmin,2] = L[2−ε,realmin]",
"Kod liczby 8−ε w formacie zmiennoprzecinkowym: 402 0000000000000",
"kolos I 2022"
    ],
    [
"Norma ||·||₁ macierzy k·I, gdzie k ≠ 0, I jest macierzą jednostkową o rozmiarach n×n, jest równa:",
"|k| (czyli k dla k > 0)",
"n*k",
"1",
"kⁿ",
"kolos I 2022"
    ],
    [
"Oblicz wskaźnik/współczynnik uwarunkowania (cond(A)) poniższej macierzy. Wykorzystaj normę kolumnową (macierz 2×2: wiersze 50,0 oraz 0,40):",
"1,25",
"2",
"0,8",
"50",
"kolos I 2022"
    ],
    [
"Wzór ||A|| = √(max{σ(AᵀA)}) opisuje normę:",
"2",
"0",
"1",
"∞",
"kolos I 2022"
    ],
    [
"Niech realmax oznacza maksymalną liczbę wymierną, mniejszą od reprezentowanych przez symbol INF. Należy wskazać przedział, z którego wszystkie liczby całkowite są zapisywane w formacie zmiennoprzecinkowym bez błędu zaokrąglenia:",
"[−2^{p+1}, 2^{p+1}] (p – liczba bitów mantysy)",
"Każda liczba całkowita jest reprezentowana bez błędu zaokrąglenia.",
"[0, realmax]",
"[−2^{c+1}, 2^{c+1}] (c – liczba bitów cechy)",
"[−realmax, realmax]",
"kolos I 2022"
    ],
    [
"Wektor x = [−1, √2/2, 1/4]ᵀ jest wektorem jednostkowym gdy przyjmiemy normę:",
"||·||∞",
"Dla każdej z wymienionych norm nie jest wektorem jednostkowym",
"||·||₁",
"||·||₂",
"kolos I 2022"
    ],
    [
"Modyfikacja metody stycznych prowadząca do metody nazywanej „Uproszczoną metodą Newtona” odróżnia się od oryginalnej metody stycznych tym, że:",
"obliczanie wartości pochodnej f′(xᵢ) jest zastąpione przyjęciem, że f′(xᵢ) = f′(x₀).",
"nie wymaga obliczania pochodnej funkcji.",
"iteracje są kończone gdy funkcja pierwszy raz zmieni znak, tj. gdy f(x_{i-1})·f(xᵢ) ≤ 0",
"w każdej iteracji wartość pochodnej funkcji jest przybliżana skończonym ilorazem różnicowym.",
"kolos I 2022"
    ],
    [
"Oblicz błąd względny aproksymacji x = 5,5 za pomocą x′ = 5. Wynik podaj w postaci liczby z przedziału [0,1].",
"0,0909",
"0,5",
"0,1",
"0,05",
"kolos I 2022"
    ],
    [
"Dla macierzy m × n wzór ||A|| = max_{j=1,...,n} ∑_{i=1}^{m} |a_{i,j}| opisuje normę:",
"1",
"0",
"2",
"∞",
"kolos I 2022"
    ],
    [
"Wektor x = [−1/2, 1/4, −1/4]ᵀ jest wektorem jednostkowym gdy przyjmiemy normę:",
"||·||₁",
"||·||∞",
"Dla każdej z wymienionych norm nie jest wektorem jednostkowym",
"||·||₂",
"kolos I 2022"
    ],
    [
"Oblicz wskaźnik/współczynnik uwarunkowania (cond(A)) poniższej macierzy. Wykorzystaj normę kolumnową (macierz 2×2: wiersze −3,5, 0 oraz 0,7):",
"2",
"1,25",
"0,5",
"3,5",
"kolos I 2022"
    ],
    [
"Jak w standardowej reprezentacji zmiennoprzecinkowej wzrost wartości cechy wpływa na odległości pomiędzy kolejnymi dokładnie reprezentowanymi liczbami? (Odległość rozumianą jako bezwzględną wartość różnicy):",
"zwiększa je",
"zmniejsza je",
"zwiększa dla liczb ujemnych i zmniejsza dla dodatnich",
"zwiększa dla liczb dodatnich i zmniejsza dla ujemnych",
"nie wpływa",
"kolos I 2022"
    ],
    [
"Za pomocą metody przekształceń elementarnych Gaussa możemy: (zaznacz wszystkie prawidłowe)",
[
        "Rozwiązać w skończonym czasie dowolny układ równań liniowych Ax = b z nieosobliwą macierzą kwadratową A",
        "Znaleźć odwrotność dowolnej macierzy nieosobliwej A"
      ],
"Znaleźć odwrotność dowolnej macierzy osobliwej A",
"Rozwiązać w skończonym czasie dowolny układ równań liniowych Ax = b z osobliwą macierzą A",
"kolos I 2022"
    ],
    [
"Załóżmy, że mantysa jest zapisywana w polu o długości p bitów. Wtedy maksymalny względny błąd zaokrąglenia liczby z przedziału [4, 8) wynosi:",
"2^{−p−1}",
"2^{−p}",
"2^{−p+1}",
"0.5 * 2^p",
"kolos I 2022"
    ],
    [
"Oblicz błąd bezwzględny aproksymacji x = −9,6 za pomocą x′ = −9,5:",
"0,1",
"0,01041",
"−0,1",
"9,55",
"kolos I 2022"
    ],
    [
"Metodę Steffensena rozwiązywania równania nieliniowego można interpretować jako modyfikację metody siecznych lub stycznych. Modyfikacja ta prowadzi do: (zaznacz wszystkie prawdziwe opcje)",
[
        "zwiększenia rzędu (wykładnika) zbieżności w stosunku do rzędu metody siecznych.",
        "zwiększenia kosztu obliczeniowego jednej iteracji – w stosunku do metody siecznych."
      ],
"uzyskania gwarancji zbieżności ciągu iteracyjnego.",
"zmniejszenia kosztu obliczeniowego jednej iteracji – w stosunku do metody stycznych.",
"kolos I 2022"
    ],
    [
"Standard IEEE 754 dotyczy:",
"reprezentacji liczb zmiennoprzecinkowych",
"reprezentacji liczb stałoprzecinkowych",
"realizacji operacji matematycznych w procesorze x86",
"reprezentacji liczb typu int",
"kolos I 2022"
    ],
    [
"Macierz źle uwarunkowana to macierz o:",
"wysokim wskaźniku uwarunkowania",
"dużej liczbie wymiarów",
"dużej normie",
"kolos I 2022"
    ],
    [
"Podręcznikowym przykładem macierzy źle uwarunkowanej jest: (zaznacz wszystkie poprawne)",
[
        "Macierz Hilberta",
        "Macierz Vandermonde'a"
      ],
"Macierz Gilberta",
"Macierz jednostkowa",
"Macierz van der Waalsa",
"kolos I 2022"
    ],
    [
"Miejsca zerowe funkcji f(x) = tg(1−x) − x są punktami stałymi funkcji iteracji prostej Φ(x) gdy: (zaznacz wszystkie prawidłowe możliwości)",
[
        "Φ(x) = 2x − tg(1−x)",
        "Φ(x) = 1 − arctg(x)",
        "Φ(x) = tg(1−x)"
      ],
"Φ(x) = tg(1−x) − 2x",
"Φ(x) = tg(1−x) + x",
"kolos I 2022"
    ],
    [
"Jeżeli w metodzie siecznych x^{(k)}, x^{(k+1)} oznaczają 2 kolejne przybliżenia wartości miejsca zerowego funkcji f(x), to dobrym kryterium stopu jest warunek:",
"Jeżeli |x^{(k+1)} − x^{(k)}| < Abs Tol to stop (gdzie Abs Tol jest dopuszczalnym błędem bezwzględnym)",
"x^{(k+1)} == x^{(k)} (Jeżeli zachodzi równość to stop?)",
"Jeżeli f(x^{(k+1)}) * f(x^{(k)}) < 0 to stop",
"Jeżeli x^{(k+1)} jest przeciwnego znaku niż x^{(k)}, to stop",
"kolos I 2022"
    ],
    [
"Jeżeli funkcją iteracji prostej Φ(x) (dla metody „Fixed point”) jest funkcja Φ(x) = 1 − arctg(x) to ... (wybierz najmocniejsze prawdziwe twierdzenie):",
"warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu – będzie zbieżny albo niezbieżny, w zależności od wyboru punktu startowego. Jeżeli ciąg będzie zbieżny, to zbieżność będzie liniowa.",
"ciąg iteracyjny nie będzie zbieżny.",
"warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu; jeżeli ciąg będzie zbieżny, to rząd zbieżności będzie większy od 1 ale mniejszy od 2.",
"warunek wystarczający zbieżności tej metody gwarantuje, że otrzymany ciąg iteracyjny na pewno będzie zbieżny (niezależnie od wyboru punktu startowego), rząd zbieżności = 1.",
"kolos I 2022"
    ],
    [
"Oblicz błąd względny aproksymacji x = 8,7 za pomocą x′ = 8,8. Wynik podaj w postaci liczby z przedziału [0,1].",
"0,01149",
"0,1",
"0,01136",
"0,087",
"kolos I 2022"
    ],
    [
"Niech x oznacza najlepsze (możliwe w danej maszynie) przybliżenie wartości liczby π. Załóżmy, że błąd bezwzględny tego przybliżenia wynosi δ. Błąd bezwzględny wyniku operacji dzielenia x/8 jest:",
"= δ/8",
"= δ",
"= 8δ",
"> δ",
"kolos I 2022"
    ],
    [
"Które metody (spośród wymienionych w odpowiedziach) można zastosować do obliczania zer dwukrotnych funkcji (tj. takich, w których gdy f(x̄) = 0, to f′(x̄) = 0 i f″(x̄) ≠ 0)? (zaznacz wszystkie poprawne)",
[
        "Stycznych.",
        "Siecznych."
      ],
"Bisekcji (połowienia).",
"Reguła falsi.",
"kolos I 2022"
    ],
    [
"W reprezentacji zmiennoprzecinkowej zgodnej ze standardem IEEE754: (zaznacz wszystkie prawdziwe)",
[
        "występują dwa zera (dodatnie i ujemne)",
        "maksymalny błąd względny reprezentacji liczby jest stały",
        "można zapisać bez błędu wszystkie liczby całkowite z pewnego ograniczonego przedziału"
      ],
"jeden z bitów mantysy reprezentuje jej znak",
"jeden z bitów cechy reprezentuje jej znak",
"można zapisać bez błędu wszystkie liczby rzeczywiste",
"można zapisać bez błędu wszystkie liczby wymierne",
"maksymalny błąd bezwzględny reprezentacji liczby jest stały",
"kolos I 2022"
    ],
    [
"Przedstawienie macierzy A w postaci L + D + U jest:",
"łatwe",
"wymaga obliczeń",
"przebiega wolniej niż rozkład algorytmem LU lub QR",
"trudny",
"kolos I 2022"
    ],
    [
"Wiadomo, że transponowanie macierzy kwadratowej nie zmienia jej wartości własnych. Dana jest ortogonalna i ortonormalna macierz A. Ile wynosi jej współczynnik uwarunkowania?",
"1",
"dodatni, mniejszy od 1",
"może być większy od 1",
"0",
"kolos I 2022"
    ],
    [
"Iteracyjne poprawianie rozwiązania układu równań liniowych: (zaznacz wszystkie prawdziwe)",
[
        "jest stosowane po otrzymaniu wyniku metody bezpośredniej.",
        "nie wymaga znajomości rozwiązania dokładnego."
      ],
"jest stosowane jako dodatkowa iteracja w metodach iteracyjnych.",
"jest stosowane po etapie triangularyzacji, a przed etapem podstawiania wstecznego.",
"wymaga wykonania (w każdej iteracji poprawiania) etapu triangularyzacji macierzy współczynników układu równań.",
"kolos I 2022"
    ],
    [
"Jak nazywa się błąd powstający na skutek przybliżenia sumy szeregu nieskończonego sumą skończoną?",
"Błąd obcięcia",
"Błąd niedomiaru",
"Błąd zaokrąglenia",
"Błąd niedoszacowania",
"kolos I 2022"
    ],
    [
"Niech x₁ będzie liczbą różnych liczb rzeczywistych z przedziału (1,2] reprezentowanych w formacie zmiennoprzecinkowym dokładnie (tj. z zerowym błędem zaokrąglenia), a x₂ analogiczną liczbą liczb dokładnych z przedziału (2,4].",
"x₁ = x₂ = 2^p gdzie p jest liczbą bitów w polu mantysy",
"x₂ = 2x₁",
"x₁ > x₂",
"x₁ = x₂ = 2^{p+1} gdzie p jest liczbą bitów w polu mantysy",
"x₁ = x₂ = 2^{p−1} gdzie p jest liczbą bitów w polu mantysy",
"kolos I 2022"
    ],
    [
"Oblicz błąd względny aproksymacji x = 7,7 za pomocą x′ = 6,93. Wynik podaj w postaci liczby z przedziału [0,1].",
"0,1",
"0,77",
"0,111",
"0,077",
"kolos I 2022"
    ],
    [
"Klasyczna metoda Grama-Schmidta: (zaznacz wszystkie prawdziwe)",
[
        "Liczba iteracji algorytmu jest równa liczbie kolumn macierzy A.",
        "Metoda ta prowadzi do przedstawienia macierzy w postaci iloczynu macierzy ortogonalnej i macierzy trójkątnej."
      ],
"Liczba iteracji algorytmu nie zależy od rozmiaru macierzy.",
"Klasyczny algorytm jest stabilny numerycznie.",
"kolos I 2022"
    ],
    [
"Wektor x = [0, 1, 0]ᵀ nie jest wektorem jednostkowym gdy przyjmiemy normę:",
"Dla każdej z wymienionych norm jest wektorem jednostkowym",
"||·||₁",
"||·||₂",
"||·||∞",
"kolos I 2022"
    ],
    [
"Oblicz wskaźnik/współczynnik uwarunkowania (cond(A)) poniższej macierzy. Wykorzystaj normę kolumnową (macierz 2×2: wiersze 1,0 oraz 0,2):",
"2",
"1",
"0,5",
"4",
"kolos I 2022"
    ],
    [
"Która/e metoda/y (spośród wymienionych w odpowiedziach) wyznaczają w każdej iteracji przedział, w którym istnieje co najmniej jedno miejsce zerowe? (zaznacz wszystkie poprawne)",
[
        "reguła falsi",
        "bisekcji"
      ],
"stycznych",
"siecznych",
"kolos I 2022"
    ],
    [
"Metoda bisekcji. Niech aₙ, bₙ (aₙ < bₙ) oznaczają granice przedziału w n-tej iteracji, xₙ środek przedziału w n-tej iteracji, x̄ szukane miejsce zerowe, Δₙ = |xₙ − x̄|. Należy zaznaczyć wszystkie prawidłowe odpowiedzi:",
[
        "Δ₀ < (b₀ − a₀)/2",
        "Δₙ < 2^{−n−1}(bₙ − aₙ)"
      ],
"Δₙ < 2^{−n−1}(aₙ + bₙ)",
"Δₙ < (bₙ + aₙ)/(n + 1)",
"kolos I 2022"
    ],
    [
"Rozwiązanie którego układu równań liniowych Ax = b sprowadza się do wykonania tylko algorytmu podstawiania wstecz? Gdy A jest macierzą:",
"trójkątną",
"ortogonalną",
"pełną (każdy element macierzy jest różny od 0)",
"pełną (każdy element macierzy jest różny od 0) ale przekątniowo dominującą",
"kolos I 2022"
    ],
    [
"Jeżeli funkcją iteracji prostej Φ(x) (dla metody „Fixed point”) jest funkcja Φ(x) = 2 − e^x, to ... (wybierz najmocniejsze prawdziwe twierdzenie):",
"wiedząc, że punkt stały tej funkcji jest > 0, można znaleźć punkt startowy, dla którego warunek wystarczający zbieżności ciągu jest spełniony.",
"warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu. Jeżeli ciąg będzie zbieżny, to zbieżność będzie liniowa.",
"warunek wystarczający zbieżności tej metody gwarantuje, że otrzymany ciąg iteracyjny na pewno będzie zbieżny (niezależnie od wyboru punktu startowego), rząd zbieżności = 1.",
"warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu. Jeżeli ciąg będzie zbieżny, to rząd zbieżności będzie większy od 1 ale mniejszy od 2.",
"kolos I 2022"
    ],
    [
"Oblicz błąd względny aproksymacji x = −8,4 za pomocą x′ = −9. Wynik podaj w postaci liczby z przedziału [0,1].",
"0,071",
"0,6",
"0,067",
"0,084",
"kolos I 2022"
    ],
    [
"Metody iteracyjne rozwiązywania układu równań liniowych Ax = b: (zaznacz wszystkie prawdziwe)",
[
        "Jeżeli dla danego układu równań liniowych metoda Jacobiego jest zbieżna, to metoda Gaussa-Seidela też jest zbieżna.",
        "Wartości elementów wektora b nie mają wpływu na to, czy ciąg iteracyjny będzie / nie będzie zbieżny."
      ],
"Dla każdej wartości współczynnika relaksacji ω metoda relaksacyjna jest szybciej zbieżna niż metoda Jacobiego.",
"Punktem startowym nie może być wektor zerowy (wszystkie elementy wektora równe zeru).",
"O tym, czy ciąg iteracyjny będzie / nie będzie zbieżny decyduje wybór punktu startowego.",
"kolos I 2022"
    ],
    [
"Rozwiązanie którego układu równań liniowych Ax = b wymaga wykonania najmniejszej liczby operacji arytmetycznych? Gdy A jest macierzą:",
"diagonalną",
"trójkątną",
"pełną (każdy element macierzy jest różny od 0)",
"ortogonalną",
"kolos I 2022"
    ],
    [
"Niech x oznacza najlepsze (możliwe w danej maszynie) przybliżenie wartości liczby niewymiernej np. π. Załóżmy, że błąd względny tego przybliżenia wynosi δ. Błąd względny wyniku operacji mnożenia 8*x jest:",
"= δ",
"= 8*δ",
"> δ",
"= δ/8",
"kolos I 2022"
    ],
    [
"W których metodach (spośród wymienionych w odpowiedziach) wyznaczenie kolejnego przybliżenia x^{(k+1)} miejsca zerowego (czyli wykonanie k+1. kroku) może okazać się niemożliwe (nawet przy spełnieniu warunków na punkty startowe i ciągłości/różniczkowalności na (−∞, +∞))?",
"tylko w siecznych i stycznych",
"tylko w siecznych i regule falsi",
"tylko w stycznych i regule falsi",
"tylko w stycznych",
"kolos I 2022"
    ],
    [
"Załóżmy, że mantysa jest zapisywana w polu o długości p bitów. Wtedy maksymalny bezwzględny błąd zaokrąglenia liczby z przedziału [4,8) wynosi:",
"2^{−p+1}",
"2^{−p}",
"0.5*2^p",
"2^{−p−1}",
"kolos I 2022"
    ],
    [
"Należy zaznaczyć wszystkie zdania prawdziwe (skalowanie i wyważanie macierzy):",
[
        "Spośród wszystkich macierzy powstających z danej macierzy A przez skalowanie wierszami, macierz wyważona wierszami ma najmniejszy wskaźnik uwarunkowania w normie ||·||∞.",
        "Zmniejszenie wartości wskaźnika uwarunkowania macierzy poprzez odpowiednie skalowanie prowadzi do zmniejszenia górnego oszacowania błędu numerycznego rozwiązania układu równań liniowych z tą macierzą.",
        "W macierzy wyważonej wierszami sumy modułów elementów każdego wiersza są równe sobie."
      ],
"Zmniejszenie wartości wskaźnika uwarunkowania macierzy poprzez odpowiednie skalowanie prowadzi do zmniejszenia błędu numerycznego rozwiązania układu równań liniowych z tą macierzą.",
"W macierzy wyważonej wierszami sumy elementów każdego wiersza są równe sobie.",
"kolos I 2022"
    ],
    [
"Wektor x = [−1/2, √2/2, −1/2]ᵀ jest wektorem jednostkowym gdy przyjmiemy normę:",
"||·||₂",
"||·||₁",
"||·||∞",
"Dla każdej z wymienionych norm nie jest wektorem jednostkowym",
"kolos I 2022"
    ]
  ]
,
  "rok 2023/24": [
    [
"Dla przypomnienia: Dokładność maszynowa ε = 2⁻⁵² ≈ 2,22·10⁻¹⁶, realmax ≈ 1,8·10³⁰⁸. Wszystkie liczby całkowite z przedziału P są reprezentowane (w formacie zmiennoprzecinkowym dla typu double) bez błędu zaokrąglenia. To zdanie jest prawdziwe, gdy P jest przedziałem: (zaznacz wszystkie prawidłowe odpowiedzi, uwaga: tu jest implikacja, a nie równoważność)",
[
        "[0, 2⁵⁰]",
        "[−308, 308]"
      ],
"[−1,7·10³⁰⁸, 1,7·10³⁰⁸]",
"[0, 2³⁰⁸]",
"[0, 10³⁰⁸]",
"[0, 1,7·10³⁰⁸]",
"kolos 2024"
    ],
    [
"Znając rozkład SVD macierzy A_{m×n} można tę macierz zapisać jako sumę niezerowych skalowalnych iloczynów zewnętrznych (diadycznych). Liczba składników tej sumy konieczna do uzyskania równości macierzy i tej sumy (pomijając błąd obliczeń numerycznych):",
"jest zawsze równa rzędowi macierzy A.",
"jest dla macierzy A_{m×n} zawsze równa n.",
"jest dla macierzy A_{m×n} zawsze równa min{m, n}.",
"jest dla macierzy A_{m×n} zawsze równa m.",
"kolos 2024"
    ],
    [
"Dane jest n+1 niewspółliniowych węzłów interpolacji. Ile różnych wielomianów interpolacyjnych Lagrange'a co najwyżej n-tego stopnia można przeprowadzić przez te węzły w przypadku ogólnym?",
"1",
"n − 1",
"nieskończenie wiele",
"n",
"kolos 2024"
    ],
    [
"Dwie liczby: x = 0,25 oraz y = 8 są pamiętane w formacie zmiennoprzecinkowym. Po wykonaniu mnożenia, wynik z = x * y zapisano także w tym formacie. Przyjmujemy, że wartość dokładna iloczynu z jest równa 2. Wybierz wszystkie poprawne:",
[
        "Błąd względny wyniku z jest dokładnie taki sam, jak błąd względny zaokrąglenia liczby 8.",
        "Błąd względny wyniku z jest dokładnie taki sam, jak błąd względny zaokrąglenia liczby 0,25.",
        "Błąd bezwzględny wyniku z jest dokładnie taki sam, jak błąd bezwzględny zaokrąglenia liczby 0,25."
      ],
"Żadne z tych zdań nie jest prawdziwe.",
"Błąd względny wyniku z może być większy od błędu względnego zaokrąglenia liczby 0,25.",
"kolos 2024"
    ],
    [
"Podręcznikowym przykładem macierzy źle uwarunkowanej jest:",
"Macierz Hilberta.",
"Macierz jednostkowa.",
"Macierz Van der Waalsa.",
"Macierz Gilberta.",
"Macierz Voldemorta.",
"Macierz obrotu o kąt π/2.",
"kolos 2024"
    ],
    [
"Dla każdej macierzy A_{n×n} o skończonych elementach −∞ < a_{ij} < ∞, i, j ∈ [1, n]:",
"0 ≤ ||A|| < ∞",
"1 ≤ ||A|| < ∞",
"||A||∞ ≥ 1",
"||A||₁ ≤ 1",
"kolos 2024"
    ],
    [
"Stosując różne metody iteracyjne otrzymano cztery ciągi błędów kolejnych przybliżeń wartości dokładnej. Zaznacz ciąg (ciągi) zbieżne z wykładnikiem 2:",
"1.0, 1e-1, 1e-2, 1e-4, 1e-8, 1e-16, ...",
"1.0, 0.1, 0.01, 0.001, 0.0001, ...",
"1.0, 1e-2, 1e-4, 1e-6, 1e-8, 1e-10, ...",
"1.0, 0.9, 0.8, 0.7, 0.6, 0.5, ...",
"1.0, 0.5, 0.25, 0.125, 0.0625, ...",
"kolos 2024"
    ],
    [
"Rozwiązanie którego układu równań liniowych Ax = b wymaga wykonania najmniejszej liczby operacji arytmetycznych? Gdy A jest macierzą:",
"diagonalną.",
"ortogonalną.",
"pełną (każdy element macierzy jest różny od 0).",
"trójkątną.",
"kolos 2024"
    ],
    [
"W reprezentacji zmiennoprzecinkowej zgodnej ze standardem IEEE 754:",
[
        "maksymalny błąd względny reprezentacji liczby jest stały.",
        "można zapisać bez błędu wszystkie liczby całkowite z pewnego ograniczonego przedziału (tj. istnieje taki przedział).",
        "występują dwa zera (dodatnie i ujemne)."
      ],
"jeden z bitów mantysy reprezentuje jej znak.",
"można zapisać bez błędu wszystkie liczby rzeczywiste.",
"można zapisać bez błędu wszystkie liczby wymierne.",
"jeden z bitów cechy reprezentuje jej znak.",
"maksymalny błąd bezwzględny reprezentacji liczby jest stały.",
"kolos 2024"
    ],
    [
"Jak w standardowej reprezentacji zmiennoprzecinkowej wzrost wartości cechy wpływa na odległości pomiędzy kolejnymi dokładnie reprezentowanymi liczbami? (Odległość rozumianą jako bezwzględną wartość różnicy):",
"zwiększa je.",
"zwiększa dla liczb dodatnich i zmniejsza dla ujemnych.",
"zmniejsza je.",
"nie wpływa.",
"zwiększa dla liczb ujemnych i zmniejsza dla dodatnich.",
"kolos 2024"
    ],
    [
"Wektor x = [1/4, √2/2, 1/4]ᵀ jest wektorem jednostkowym gdy przyjmiemy normę:",
"Dla każdej z wymienionych norm nie jest wektorem jednostkowym.",
"||·||∞",
"||·||₁",
"||·||₂",
"kolos 2024"
    ],
    [
"Co oznacza OLS w kontekście aproksymacji?",
"Ordinary Least Squares.",
"Optimal Linear System.",
"Ordinary Linear Squares.",
"Optimal Least Squares.",
"kolos 2024"
    ],
    [
"Czym charakteryzuje się dominująca wartość własna?",
[
        "Jest największa co do modułu spośród wszystkich wartości własnych macierzy.",
        "Jest pierwszą wartością własną znajdowaną w metodzie potęgowej."
      ],
"Jest to największa wartość spośród wszystkich wartości własnych macierzy.",
"Może mieć dowolną krotność algebraiczną.",
"kolos 2024"
    ],
    [
"Czym charakteryzuje się każda macierz diagonalnie dominująca?",
"Wartość bezwzględna i-tego elementu głównej przekątnej jest większa od sumy wartości bezwzględnych pozostałych elementów i-tego wiersza.",
"Jest symetryczna i dodatnio określona.",
"Wartość i-tego elementu głównej przekątnej jest większa od sumy wartości pozostałych elementów i-tego wiersza.",
"Jest macierzą dobrze uwarunkowaną.",
"Jest symetryczna i półdodatnio określona.",
"Wartości własne są wyłącznie dodatnie.",
"kolos 2024"
    ],
    [
"Jaki jest wpływ zwiększania stopnia wielomianu aproksymującego na błąd aproksymacji?",
[
        "Zbyt duży stopień wielomianu może prowadzić do overfittingu (nadmiernego dopasowania).",
        "Błąd w zbiorze testowym może wzrosnąć względem błędu w zbiorze uczącym."
      ],
"Błąd aproksymacji jest niezależny od stopnia wielomianu.",
"Błąd aproksymacji w zbiorze uczącym zawsze rośnie.",
"kolos 2024"
    ],
    [
"Jakie czynności wykonuje się podczas wykorzystania SVD do redukcji wymiarowości danych?",
[
        "Pominięcie najmniejszych wartości szczególnych.",
        "Wykorzystanie iloczynów diadycznych do przybliżenia danych macierzą niższego rzędu.",
        "Wybór największych wartości szczególnych i odpowiadających im wektorów osobliwych."
      ],
"Wykorzystanie rozkładu LU w roli bazy nowej przestrzeni macierzowej.",
"Minimalizacja normy Frobeniusa w celu znalezienia sigma-ciała przestrzeni ortogonalnej.",
"kolos 2024"
    ],
    [
"Jakie warunki muszą być spełnione, aby macierz mogła być rozłożona na LU?",
[
        "Macierz musi być kwadratowa.",
        "Musi istnieć macierz do niej odwrotna."
      ],
"Macierz musi być diagonalnie dominująca.",
"Macierz musi być symetryczna.",
"Macierz musi być trójkątna.",
"Macierz musi być dodatnio określona.",
"kolos 2024"
    ],
    [
"Którą/Które z norm macierzowych można wykorzystać do obliczenia wskaźnika uwarunkowania?",
[
        "Norma euklidesowa.",
        "Norma nieskończoności (maksimum).",
        "Norma spektralna.",
        "Norma kolumnowa."
      ],
"Norma Frobeniusa.",
"kolos 2024"
    ],
    [
"Które z poniższych metod/macierzy można wykorzystać podczas rozwiązania układu równań liniowych (jako jeden lub więcej kroków w algorytmie)?",
[
        "Rozkład LU.",
        "Pseudoodwrotność Moore'a-Penrose'a.",
        "Rozkład QR.",
        "Metodę gradientów sprzężonych."
      ],
"Metodę bisekcji.",
"Dwupunktowy iloraz różnicowy.",
"Metodę Rungego-Kutty.",
"kolos 2024"
    ],
    [
"Które z poniższych stwierdzeń opisują wartości i wektory własne macierzy symetrycznych dodatnio określonych?",
[
        "Wektory własne mogą tworzyć bazę przestrzeni.",
        "Wszystkie wartości własne są rzeczywiste."
      ],
"Wszystkie wartości własne są ujemne.",
"Wszystkie wartości własne są równe zero.",
"kolos 2024"
    ],
    [
"Które z poniższych stwierdzeń opisują własności macierzy ortogonalnej?",
[
        "Iloczyn skalarny dwóch różnych wierszy macierzy jest równy zero.",
        "Każda kolumna macierzy jest liniowo niezależna od pozostałych.",
        "Transpozycja macierzy ortogonalnej jest równa jej macierzy odwrotnej."
      ],
"Każda macierz ortogonalna jest symetryczna.",
"W każdej macierzy ortogonalnej wszystkie elementy leżące poza przekątną są równe zeru.",
"Iloczyn macierzy z jej transpozycją daje macierz zerową.",
"kolos 2024"
    ],
    [
"Które z poniższych warunków można wykorzystać jako kryteria stopu w metodach iteracyjnych? (tol jest wartością zadanej tolerancji):",
[
        "Liczba wykonanych iteracji przekracza zadaną wartość maksymalną.",
        "Wartość funkcji |f(xₙ)| < tol.",
        "Zmiana wartości zmiennej niezależnej xₙ w kolejnych iteracjach jest mniejsza od zadanej tolerancji |xₙ − xₙ₋₁| < tol."
      ],
"Wartość funkcji f(xₙ) < tol.",
"kolos 2024"
    ],
    [
"Macierz A_{n×n} jest operatorem przekształcenia przestrzeni ℝⁿ w przestrzeń ℝⁿ. Rozkład SVD pokazuje, że jest to przekształcenie złożone z obrotów w jednej przestrzeni (dziedzinie), skalowania i obrotów w przestrzeni obrazu. Liczba możliwych, niezależnych obrotów w jednej przestrzeni dla n = 2 jest równa 1, dla n = 3 wynosi ona 3. Wybierz poprawną odpowiedź:",
"Dla n = 4 liczba obrotów to 6, dla n = 5 liczba obrotów to 10.",
"Dla n = 4 liczba obrotów to 5, dla n = 5 liczba obrotów to 7.",
"Dla n = 4 liczba obrotów to 6, dla n = 5 liczba obrotów to 12.",
"Dla n = 4 liczba obrotów to 4, dla n = 5 liczba obrotów to 5.",
"kolos 2024"
    ],
    [
"Ortogonalizacja metodą odbić zwierciadlanych Householdera. Zaznacz prawdziwe zdania odnoszące się do tej metody:",
[
        "Jest numerycznie stabilna.",
        "Unika niebezpieczeństwa utraty cyfr znaczących w operacji dodawania lub odejmowania."
      ],
"Odbicia zwierciadlane Householdera są odbiciami względem odpowiednich wersorów układu współrzędnych.",
"Umożliwia paralelizację – równoległe zerowanie elementów kilku kolumn macierzy.",
"kolos 2024"
    ],
    [
"Rozkład Cholesky'ego istnieje dla wszystkich:",
[
        "Każdej macierzy postaci AᵀA gdzie A jest macierzą nieosobliwą.",
        "Macierzy symetrycznych i dodatnio określonych.",
        "Każdej macierzy postaci AAᵀ gdzie A jest macierzą nieosobliwą."
      ],
"Macierzy rzadkich.",
"Macierzy trójkątnych dolnych.",
"Macierzy ortogonalnych.",
"kolos 2024"
    ],
    [
"W którym przypadku metoda Newtona-Raphsona (stycznych) z pewnością zbiega do rozwiązania?",
"Gdy funkcja jest liniowa.",
"Gdy funkcja jest ciągła.",
"Gdy funkcja jest kwadratowa.",
"Gdy funkcja jest kombinacją liniową funkcji trygonometrycznych.",
"Gdy funkcja jest różniczkowalna.",
"kolos 2024"
    ],
    [
"Wartości szczególne macierzy A to:",
[
        "wartości znajdujące się na przekątnej macierzy Σ z rozkładu SVD.",
        "pierwiastki wartości własnych macierzy AᵀA oraz AAᵀ."
      ],
"wartości obliczane w rozkładzie QR.",
"elementy wektorów osobliwych.",
"promienie spektralne widm lewo- i prawostronnych macierzy wektorów osobliwych.",
"kolos 2024"
    ],
    [
"Zagadnienie własne. Zaznacz zdania prawdziwe:",
[
        "W każdej iteracji odwrotnej metody potęgowej konieczne jest rozwiązanie układu równań liniowych z tą samą w każdej iteracji macierzą współczynników.",
        "Obie metody – potęgowa i algorytm QR wyznaczania wartości i wektorów własnych – są metodami iteracyjnymi typu fixed-point.",
        "Koszt obliczeniowy jednej iteracji metody potęgowej sprowadza się do jednego mnożenia wektora przez macierz i normalizacji jednego wektora."
      ],
"Koszt obliczeniowy jednej iteracji metody potęgowej i jednej iteracji odwrotnej metody potęgowej jest taki sam.",
"Koszt obliczeniowy jednej iteracji algorytmu QR sprowadza się do jednego mnożenia macierzy przez macierz R·Q.",
"kolos 2024"
    ],
    [
"Zaznacz prawidłowe wnioski z twierdzenia Gerszgorina:",
[
        "Wartości własne macierzy diagonalnej są równe elementom leżącym na głównej przekątnej.",
        "Załóżmy, że macierz ma wartości własne |λ₁| > |λ₂| > |λ₃|. Informacja o przybliżonym położeniu wartości własnych umożliwia (po przesunięciu widma macierzy) obliczenie λ₂ odwrotną metodą potęgową.",
        "Błąd przybliżenia położenia wartości własnych na płaszczyźnie zespolonej jest tym mniejszy, im macierz jest mocniej zdominowana przekątniowo."
      ],
"Błąd przybliżenia położenia wartości własnych na płaszczyźnie zespolonej jest tym mniejszy, im moduł jednej wartości własnej mocniej dominuje nad pozostałymi.",
"Załóżmy, że macierz ma rzeczywiste wartości własne |λ₁| > |λ₂| > |λ₃|. Informacja o przybliżonym położeniu wartości własnych umożliwia (po przesunięciu widma macierzy) obliczenie λ₂ metodą potęgową.",
"kolos 2024"
    ],
    [
"Metody iteracyjne rozwiązywania układu równań liniowych Ax = b:",
[
        "Jeżeli dla danego układu równań liniowych metoda Jacobiego jest zbieżna, to metoda Gaussa-Seidela też jest zbieżna.",
        "Wartości elementów wektora b nie mają wpływu na to, czy ciąg iteracyjny będzie / nie będzie zbieżny."
      ],
"O tym, czy ciąg iteracyjny będzie / nie będzie zbieżny decyduje wybór punktu startowego.",
"Dla każdej wartości współczynnika relaksacji ω metoda relaksacyjna jest szybciej zbieżna niż metoda Jacobiego.",
"Punktem startowym nie może być wektor zerowy (wszystkie elementy wektora równe zeru).",
"kolos 2024"
    ],
    [
"Dla jakich macierzy mówimy o wartościach i wektorach własnych?",
"Tylko dla kwadratowych",
"Tylko dla kwadratowych symetrycznych",
"Dla n na m dowolnych",
"Dla n na m gdzie m > n",
"kartkówka 2024"
    ],
    [
"Dla macierzy A n na m definiujemy B₁ = AAᵀ i B₂ = AᵀA. Zaznacz prawdziwe zdania:",
[
        "Niezerowe wartości własne macierzy B₁ i B₂ są takie same",
        "Niezerowe wartości własne B₁ i B₂ są kwadratami wartości szczególnych macierzy A"
      ],
"Macierze B₁ i B₂ są tego samego rozmiaru",
"Wartości własne B₁ i B₂ są równe wartościom szczególnym macierzy A",
"kartkówka 2024"
    ],
    [
"Co potrzebuje aproksymacja liniowa? (zaznacz wszystkie poprawne)",
[
        "Klasa funkcji",
        "Liczba współczynników"
      ],
"Punkt startowy",
"Liczba iteracji",
"kartkówka 2024"
    ],
    [
"Algorytm Cholesky'ego rozkładu macierzy A na iloczyn LLᵀ wymaga, aby macierz A była:",
"symetryczna i dodatnio określona",
"dowolną macierzą kwadratową",
"trójkątna dolna",
"ortogonalna",
"kartkówka 2024"
    ],
    [
"Stabilność procesu ortogonalizacji (zaznacz prawdziwe):",
"Ortogonalizacja Householdera jest numerycznie stabilna",
"Klasyczna ortogonalizacja Grama-Schmidta jest numerycznie stabilna",
"Żadna z metod ortogonalizacji nie jest stabilna numerycznie",
"Obie metody są zawsze niestabilne",
"kartkówka 2024"
    ],
    [
"Dla aproksymacji pary punktów (xᵢ, yᵢ) mogą spełniać warunki (zaznacz wszystkie poprawne):",
[
        "x mogą być te same",
        "y mogą być te same",
        "x i y mogą być te same"
      ],
"muszą spełniać te same warunki co dla interpolacji",
"kartkówka 2024"
    ],
    [
"Dwie różne aproksymacje: raz po x i raz po y:",
"Dają różne wykresy, ale w szczególnych przypadkach mogą być równe",
"Zawsze dają te same wykresy",
"Jedna jest zawsze odwrotnością drugiej",
"Zawsze dają prostą y = x",
"kartkówka 2024"
    ],
    [
"Macierz [[a, −a], [a, a]] (dla a ≠ 0) ma własności (zaznacz wszystkie poprawne):",
[
        "Jej kolumny są liniowo niezależne",
        "Jej kolumny są ortogonalne",
        "Jest ortonormalna dla a = ±√2/2"
      ],
"Jej kolumny są liniowo zależne",
"Jest ortonormalna dla a = ±1",
"kartkówka 2024"
    ],
    [
"Załóżmy, że: 1) Algorytm obliczania wartości funkcji f dostarcza wynik z dokładnością do tylko dwóch cyfr znaczących, a w miejscu zerowym x̄ zwraca 0.0; 2) Spełnione są warunki początkowe zastosowanej metody; 3) Miejsce zerowe funkcji f leży poza przedziałem [−1, 1]. Zaznacz metody, które dla dowolnej funkcji f pozwalają obliczyć jej miejsce zerowe z błędem względnym mniejszym od 10⁻⁸:",
"Bisekcji (połowienia)",
"Stycznych (Newtona-Raphsona)",
"Regula falsi (domniemanego położenia zera)",
"Żadna z wymienionych",
"kartkówka 2024"
    ],
    [
"Zaznacz zdania prawdziwe (pivoting):",
[
        "Pivoting w i-tym etapie algorytmu Gaussa polega na takiej permutacji wierszy i, i+1, ..., n lub kolumn i, i+1, ..., n macierzy A, aby wartość bezwzględna i-tego elementu na przekątnej głównej macierzy była największa.",
        "Celem pivotingu jest zmniejszenie błędu numerycznego rozwiązania nieosobliwego układu równań liniowych."
      ],
"Celem pivotingu jest zmniejszenie wskaźnika uwarunkowania macierzy.",
"W rozwiązywaniu osobliwego układu równań liniowych (gdy wyznacznik macierzy A jest równy 0) pivoting umożliwia znalezienie jednoznacznego rozwiązania tego układu równań.",
"kartkówka 2024"
    ],
    [
"Oblicz błąd bezwzględny aproksymacji x = −6,6 za pomocą x′ = −6,65:",
"0,05",
"−0,05",
"0,5",
"0,0075",
"kartkówka 2024"
    ],
    [
"Rozwiązywanie nieosobliwego układu równań. Po przekształceniu (metodą rozkładu QR) układu równań Ax = b do postaci QRx = b, aby wyznaczyć rozwiązanie wystarczy tylko (zaznacz wszystkie poprawne):",
[
        "1. rozwiązać układ równań Qy = b, 2. później metodą podstawiania wstecz rozwiązać układ równań z macierzą trójkątną Rx = y.",
        "1. pomnożyć obie strony równania lewostronnie przez Qᵀ, 2. rozwiązać powstały układ równań metodą podstawiania wstecz."
      ],
"wykonać tylko algorytm podstawiania wstecz.",
"wykonać dwa etapy: podstawiania wstecz, a później podstawiania w przód.",
"1. najpierw wykonać podstawianie wstecz, 2. potem pomnożyć obie strony równania przez Qᵀ.",
"kartkówka 2024"
    ],
    [
"Rozkład QR rzeczywistej macierzy A_{n×n} jest możliwy:",
"dla każdej macierzy kwadratowej.",
"tylko dla macierzy symetrycznych, dodatnio określonych.",
"tylko dla macierzy ortogonalnych.",
"tylko dla macierzy symetrycznych.",
"kartkówka 2024"
    ],
    [
"Jaki warunek w metodzie bisekcji zawsze uniemożliwia zaczęcie iteracji?",
"f(a) i f(b) są tego samego znaku",
"f(a) = 0",
"b − a < tol",
"f(a) < f(b)",
"kartkówka 2024"
    ],
    [
"Wskazać zdania prawdziwe o błędzie względnym i bezwzględnym:",
"Błąd względny jest bezwymiarowy",
"Błąd bezwzględny jest zawsze bezwymiarowy",
"Błąd względny można zawsze obliczyć nawet gdy wartość dokładna wynosi 0",
"Błąd bezwzględny może być ujemny",
"kartkówka 2024"
    ],
    [
"Jeżeli jednokrotne obliczenie f(x) jest bardzo kosztowne, to które metody oprócz pierwszej iteracji nie wymagają nadmiernie większego kosztu do obliczenia następnej iteracji? (zaznacz wszystkie poprawne)",
[
        "Bisekcja",
        "Iteracji prostej",
        "Siecznych"
      ],
"Newtona (z numerycznym obliczaniem pochodnej w każdym kroku)",
"kartkówka 2024"
    ],
    [
"Wskazać wektory znormalizowane w normie ||·||₂ (euklidesowej): (zaznacz wszystkie poprawne)",
[
        "[−1, 0]",
        "[0,6; 0,8]"
      ],
"[1, −1]",
"[0,5; 0,5]",
"kartkówka 2024"
    ],
    [
"W standardzie IEEE 754 float64 ma 11 bitów cechy i 52 bity mantysy. Wskazać, które zdania byłyby prawdziwe, gdyby cecha miała 10 bitów, a mantysa 53: (zaznacz wszystkie poprawne)",
[
        "Średnica przedziału reprezentowanych wartości zmaleje 2⁵¹² razy",
        "Maksymalny błąd względny zaokrąglenia zmaleje 2 razy"
      ],
"Maksymalny błąd względny zaokrąglenia wzrośnie 2 razy",
"Średnica przedziału reprezentowanych wartości wzrośnie 2⁵¹² razy",
"kartkówka 2024"
    ],
    [
"Skalowanie macierzy układu równań Ax = b (zaznacz wszystkie prawdziwe):",
[
        "Poprawne skalowanie A może poprawić wskaźnik uwarunkowania macierzy",
        "Skalowanie może zmniejszyć zakres błędu rozwiązania"
      ],
"Skalowanie samego wektora b poprawia uwarunkowanie macierzy A",
"Skalowanie zawsze eliminuje błędy zaokrągleń",
"kartkówka 2024"
    ],
    [
"Metoda rozwiązywania równań, w której przedział maleje do zera kiedy n (liczba iteracji) dąży do nieskończoności, to:",
"metoda bisekcji",
"metoda Newtona",
"metoda siecznych",
"metoda iteracji prostej",
"kartkówka 2024"
    ],
    [
"Błąd względny: wartość faktyczna = 5,5, zmierzona = 5. Ile wynosi wynik?",
"0,09 (dokładniej 0,0909)",
"0,5",
"0,1",
"0,05",
"kartkówka 2024"
    ],
    [
"Liczebność zbioru liczb dokładnie reprezentowanych w formacie zmiennoprzecinkowym w przedziałach [1, 2) i [2, 4) wynosi:",
"2ᵖ (taka sama w obu przedziałach)",
"2ᵖ⁺¹ w [2, 4) i 2ᵖ w [1, 2)",
"2ᵖ⁻¹ w [1, 2) i 2ᵖ w [2, 4)",
"nieskończenie wiele",
"kartkówka 2024"
    ],
    [
"Jaką macierz musimy mieć, aby otrzymać rozwiązanie algorytmem podstawiania wstecz?",
"macierz trójkątną (górną)",
"macierz diagonalną",
"macierz symetryczną",
"macierz ortogonalną",
"kartkówka 2024"
    ],
    [
"Gdzie zerowana jest i-ta kolumna pod przekątną w i-tej iteracji? (zaznacz wszystkie poprawne)",
[
        "QR metodą Householdera",
        "Algorytm eliminacji Gaussa do postaci schodkowej"
      ],
"Metoda Jacobiego",
"Metoda potęgowa",
"kartkówka 2024"
    ],
    [
"Mamy 100 danych osób (ich wagę oraz wzrost) i chcemy zapisać aproksymację funkcją nieafiniczną z jednym parametrem. Ile powstaje równań i niewiadomych?",
"100 równań z 1 niewiadomą",
"1 równanie ze 100 niewiadomymi",
"100 równań ze 100 niewiadomymi",
"2 równania z 1 niewiadomą",
"kartkówka 2024"
    ],
    [
"Czym można rozwiązać układ równań normalnych XᵀXa = Xᵀy? (zaznacz wszystkie poprawne)",
[
        "Metoda Gaussa-Seidla",
        "Rozkład Cholesky'ego",
        "Rozkład QR",
        "Eliminacja Gaussa",
        "Pseudoodwrotność Moore'a-Penrose'a"
      ],
"Metoda bisekcji",
"kartkówka 2024"
    ],
    [
"Układ równań XᵀXA = Xᵀb: (zaznacz wszystkie poprawne)",
[
        "macierz stojąca przed A jest symetryczna",
        "macierz stojąca przed A jest kwadratowa"
      ],
"macierz stojąca przed A jest prostokątna",
"układ równań jest nadokreślony",
"kartkówka 2024"
    ],
    [
"Wybór elementu głównego (pivoting) jest wykonywany podczas algorytmu eliminacji Gaussa dla macierzy n × n:",
"n − 1 razy",
"n razy",
"tylko 1 raz",
"n² razy",
"kartkówka 2024"
    ],
    [
"Mamy 20 pomiarów czasu i położenia i chcemy zrobić aproksymację funkcją x(t) = a₀ + a₁t + a₂t². Ile równań i niewiadomych trzeba ułożyć?",
"20 równań i 3 niewiadome",
"3 równania i 20 niewiadomych",
"20 równań i 20 niewiadomych",
"3 równania i 3 niewiadome",
"kartkówka 2024"
    ],
    [
"Rozkład QR: (zaznacz wszystkie poprawne)",
"jest niejednoznaczny, ale zawsze Q jest ortogonalna i R jest trójkątna",
"jest jednoznaczny dla danej macierzy A, czyli zawsze dostaniemy tę samą macierz Q i tę samą R",
"jest jednoznaczny dla tej samej macierzy A, nawet między różnymi metodami (Gram-Schmidt, Householder, Givens), różnią się tylko błędami numerycznymi",
"jest możliwy tylko dla macierzy symetrycznych",
"kartkówka 2024"
    ],
    [
"Dana jest macierz 5×5 w postaci obrazka (heatmapa), o której wiadomo, że jest ortogonalna. Jak wygląda heatmapa dla macierzy odwrotnej?",
"Jest odbiciem względem głównej przekątnej (transpozycją), więc wszystkie elementy co były na głównej przekątnej na niej zostaną",
"Wszystkie elementy zmieniają znak na przeciwny",
"Wiersze są odwrócone z góry na dół",
"Elementy poza główną przekątną są równe zero",
"kartkówka 2024"
    ],
    [
"Podział na „lewe i prawe” definiuje się w kontekście:",
"wektorów szczególnych",
"wartości własnych",
"wektorów własnych",
"wartości szczególnych",
"kartkówka 2024"
    ],
    [
"Mamy równanie a = X⁺y przybliżające funkcją kwadratową 20 pomiarów położenia. Jakiej struktury (wymiarów) są poszczególne macierze? (zaznacz wszystkie poprawne)",
[
        "X⁺ jest 3×20 (X ma wymiary 20×3)",
        "a jest 3×1"
      ],
"y jest 20×3",
"X⁺ jest 20×3",
"kartkówka 2024"
    ]
  ],
"rok 2025/26": [
    [
      "Liczby dualne są jednym ze sposobów implementacji:",
      "metody różniczkowania automatycznego w przód.",
      "metod różniczkowania numerycznego.",
      "metod różniczkowania symbolicznego.",
      "metod różniczkowania za pomocą ilorazów różnicowych.",
      "kolos gr B 25/26"
    ],
    [
      "Jednym z wektorów własnych macierzy A = [[2, 0, 0], [0, 0, −4], [0, −1, 0]] jest wektor [1, 0, 0]ᵀ. Wartość własna odpowiadająca temu wektorowi jest równa:",
      "2",
      "−1",
      "Żadna spośród wymienionych.",
      "0",
      "kolos gr B 25/26"
    ],
    [
      "Zaznacz prawidłowe wnioski z twierdzenia Gerszgorina:",
      [
        "Błąd przybliżenia położenia wartości własnych na płaszczyźnie zespolonej jest tym mniejszy, im macierz jest mocniej zdominowana przekątniowo.",
        "Załóżmy, że macierz ma wartości własne |λ₁| > |λ₂| > |λ₃|. Informacja o przybliżonym położeniu wartości własnych umożliwia (po przesunięciu widma macierzy) obliczenie λ₂ odwrotną metodą potęgową.",
        "Wartości własne macierzy diagonalnej są równe elementom leżącym na głównej przekątnej."
      ],
      "Błąd przybliżenia położenia wartości własnych na płaszczyźnie zespolonej jest tym mniejszy, im moduł jednej wartości własnej mocniej dominuje nad pozostałymi.",
      "Załóżmy, że macierz ma wartości własne |λ₁| > |λ₂| > |λ₃|. Informacja o przybliżonym położeniu wartości własnych umożliwia (po przesunięciu widma macierzy) obliczenie λ₂ metodą potęgową.",
      "kolos gr B 25/26"
    ],
    [
      "Wybierz prawdziwe stwierdzenia dotyczące metod różniczkowania symbolicznego:",
      [
        "dają najbardziej dokładne wyniki",
        "cechuje je duża złożoność obliczeniowa"
      ],
      "dają gorsze wyniki niż różniczkowanie automatyczne.",
      "cechuje je niewielka złożoność obliczeniowa.",
      "kolos gr B 25/26"
    ],
    [
      "Rozwiązywanie nieosobliwego układu równań. Po przekształceniu (metodą rozkładu QR) układu równań Ax = b do postaci QRx = b, aby wyznaczyć rozwiązanie x wystarczy tylko:",
      [
        "pomnożyć obie strony równania lewostronnie przez Qᵀ, a następnie rozwiązać powstały układ równań metodą podstawiania wstecz.",
        "rozwiązać układ równań Qy = b, a później metodą podstawiania wstecz rozwiązać układ równań z macierzą trójkątną Rx = y."
      ],
      "wykonać tylko algorytm podstawiania wstecz.",
      "wykonać dwa etapy: podstawiania wstecz, a później podstawiania w przód.",
      "najpierw wykonać podstawianie wstecz, a potem pomnożyć obie strony równania przez Qᵀ.",
      "kolos gr B 25/26"
    ],
    [
      "Algorytm bisekcji dla obliczania miejsca zerowego funkcji f(x) rozpoczęto od przedziału (a, b), w którym jest miejsce zerowe; h = b − a jest długością tego przedziału. Wybierz wszystkie poprawne:",
      [
        "Minimalny błąd bezwzględny, z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji, jest równy 0.",
        "Po 10 iteracjach długość najkrótszego wyznaczonego przedziału, w którym jest miejsce zerowe, jest równa h / 2¹⁰."
      ],
      "Po drugiej iteracji został wyznaczony przedział (c, d), w którym jest miejsce zerowe. Dla każdej funkcji f(x) będą prawdziwe nierówności a < c < d < b.",
      "Minimalny błąd bezwzględny, z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji, jest równy h / 2.",
      "kolos gr B 25/26"
    ],
    [
      "Macierze U, Σ, V rozkładu SVD macierzy (rozkładu według wartości szczególnych) są macierzami przekształceń elementarnych:",
      "obrotów i skalowania (jednokładności).",
      "jednokładności (skalowania) i translacji (przesunięcia).",
      "obrotu, jednokładności (skalowania) i translacji (przesunięcia).",
      "obrotu i translacji (przesunięcia).",
      "kolos gr B 25/26"
    ],
    [
      "Wartości szczególne macierzy A to:",
      [
        "pierwiastki wartości własnych macierzy AᵀA oraz AAᵀ.",
        "wartości znajdujące się na przekątnej macierzy Σ z rozkładu SVD."
      ],
      "elementy wektorów osobliwych.",
      "wartości obliczane w rozkładzie QR.",
      "promienie spektralne widm lewo- i prawostronnych macierzy wektorów osobliwych.",
      "kolos gr B 25/26"
    ],
    [
      "Gdy m > n > 1, to dla dwóch niezerowych, pionowych (kolumnowych) wektorów a ∈ ℝᵐ i b ∈ ℝⁿ możemy obliczyć iloczyn. Wybierz wszystkie poprawne:",
      [
        "c = abᵀ i c jest macierzą o wymiarach m × n.",
        "c = abᵀ i c jest macierzą, a jej rząd jest równy 1."
      ],
      "c = aᵀb i c jest liczbą (iloczynem skalarnym).",
      "c = abᵀ i c jest macierzą, a jej rząd jest równy min(m, n) i większy od 1.",
      "kolos gr B 25/26"
    ],
    [
      "Podręcznikowym przykładem macierzy źle uwarunkowanej jest:",
      "Macierz Hilberta.",
      "Macierz jednostkowa.",
      "Macierz Voldemorta.",
      "Macierz Van der Waalsa.",
      "Macierz Gilberta.",
      "Macierz obrotu o kąt π/2.",
      "kolos gr B 25/26"
    ],
    [
      "Wartości szczególne każdej macierzy rzeczywistej:",
      "są liczbami rzeczywistymi nieujemnymi.",
      "mogą być dowolnymi liczbami zespolonymi, ale parami sprzężonymi.",
      "mogą być dowolnymi liczbami zespolonymi.",
      "mogą być liczbami rzeczywistymi dodatnimi lub ujemnymi.",
      "kolos gr B 25/26"
    ],
    [
      "Rozwiązanie zadania najmniejszych kwadratów można sprowadzić do postaci a = X⁺y, gdzie X⁺ jest macierzą pseudoinwersji w sensie Moore'a–Penrose'a. W przypadku aproksymacji 20 danych (20 pomiarów położenia pojazdu — funkcja kwadratowa — w 20 momentach czasu) wymiary są następujące: (wybierz poprawne)",
      [
        "a ma wymiary 3 × 1",
        "X⁺ ma wymiary 3 × 20"
      ],
      "X ma wymiary 3 × 20",
      "y ma wymiary 20 × 3",
      "kolos gr B 25/26"
    ],
    [
      "W których algorytmach (metodach) nie stosuje się (tj. nie ma sensu stosować) kryterium stopu, które sprawdza, czy liczba wykonanych już iteracji nie przekracza zadanej wartości granicznej? Wybierz wszystkie poprawne:",
      [
        "W procesie ortogonalizacji Grama-Schmidta.",
        "W metodzie Gaussa rozwiązywania układów równań liniowych (algorytmie eliminacji Gaussa)."
      ],
      "W metodach SOR, np. Younga, rozwiązywania układów równań liniowych.",
      "W algorytmie QR dla wartości własnych.",
      "kolos gr B 25/26"
    ],
    [
      "Dla dwóch niezerowych, pionowych (kolumnowych) wektorów a = [a₁, a₂, a₃, a₄]ᵀ oraz b = [b₁, b₂, b₃, b₄]ᵀ można wykonać operację. Wybierz wszystkie poprawne:",
      [
        "dodawania a + b",
        "mnożenia aᵀb",
        "mnożenia abᵀ"
      ],
      "mnożenia ab",
      "kolos gr B 25/26"
    ],
    [
      "W którym algorytmie iteracyjnym wszystkie iteracje są wykonywane z tą samą macierzą A o tych samych elementach (w postaci jednej macierzy lub iloczynu lub sumy kilku macierzy)? Wybierz wszystkie poprawne:",
      [
        "Iteracyjne metody rozwiązywania układów równań liniowych, np. relaksacyjne.",
        "Algorytm iteracyjnego poprawiania rozwiązania układu równań liniowych.",
        "Metoda potęgowa."
      ],
      "Algorytm QR dla wartości własnych.",
      "kolos gr B 25/26"
    ],
    [
      "Które metody (spośród wymienionych niżej) znajdują minimum globalne dowolnej funkcji F(x), x ∈ ℝⁿ? Należy zaznaczyć wszystkie poprawne odpowiedzi:",
      "żadna z wymienionych.",
      "gradientu prostego.",
      "gradientu sprzężonego.",
      "najszybszego spadku.",
      "Newtona.",
      "kolos gr B 25/26"
    ],
    [
      "W których problemach numerycznych pojawiają się iloczyny zewnętrzne (diadyczne) wektorów? Wybierz wszystkie poprawne:",
      [
        "Aproksymacja macierzy (redukcja wymiarowości macierzy). Macierz A = UΣVᵀ jest sumą iloczynów diadycznych wektorów σᵢuᵢvᵢᵀ.",
        "Ortogonalizacja metodą odbić zwierciadlanych Householdera. Ortogonalna macierz odbicia jest wyrażona z użyciem iloczynu diadycznego wektorów wyznaczających podprzestrzenie odbić."
      ],
      "Aproksymacja OLS — w obliczaniu macierzy pseudoinwersji Moore'a–Penrose'a. Macierz X⁺ jest sumą iloczynów diadycznych wektorów danych.",
      "Obliczanie wskaźnika uwarunkowania macierzy. Wartość wskaźnika jest sumą iloczynów diadycznych wektorów (kolumn) macierzy.",
      "kolos gr B 25/26"
    ],
    [
      "Nie znamy dokładnego rozwiązania układu równań liniowych Ax = b. Obliczone numerycznie oznaczmy symbolem x̂. Aby sprawdzić, czy błąd Δ rozwiązania jest dostatecznie mały, wybieramy normę ||·||. Wybierz wszystkie poprawne:",
      "obliczamy iloczyn b̂ = Ax̂ oraz błąd Δ = ||b̂ − b||₂.",
      "rozwiązujemy drugi raz ten sam układ równań, otrzymujemy drugie rozwiązanie x̂₂ i obliczamy błąd Δ = ||x̂₂ − x̂||₂.",
      "obliczamy błąd Δ = ||x̂ − b||₂.",
      "obliczamy błąd Δ = ||x̂||₂.",
      "kolos gr B 25/26"
    ],
    [
      "Macierz A₅×₅ ma wartości własne: λ₁ = 10, λ₂ = 5, λ₃ = 2, λ₄ = 0,5, λ₅ = 0,1. Stosujemy odwrotną metodę potęgową z przesunięciem widma q = 1. Wybierz wszystkie poprawne:",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₄ = 0,5 i liczba −2. Obliczona wartość własna to λ₄.",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₅ = 0,1 i liczba 10. Obliczona wartość własna to λ₅.",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₄ = 0,5 i liczba 0,5. Obliczona wartość własna to λ₂.",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₃ = 2 i liczba 2. Obliczona wartość własna to λ₃.",
      "kolos gr B 25/26"
    ],
    [
      "Która z niżej wymienionych metod rozwiązywania równań nieliniowych wymaga znajomości pochodnej?",
      "Metoda Newtona (Newtona-Raphsona).",
      "Metoda punktu stałego.",
      "Metoda Bisekcji.",
      "Metoda Siecznych.",
      "kolos gr B 25/26"
    ],
    [
      "Zaznacz prawdziwe zdania o metodzie potęgowej i odwrotnej potęgowej dla zagadnienia własnego. Wybierz wszystkie poprawne:",
      [
        "Zbieżność odwrotnej metody potęgowej można przyspieszyć stosując odpowiednie przesunięcie widma.",
        "Metoda potęgowa w wersji podstawowej jest zbieżna dla macierzy osobliwej (o ile macierz ta ma co najmniej jedną pojedynczą i dominującą wartość własną)."
      ],
      "Obie metody potęgowe (podstawowa i odwrotna bez przesunięć widma) są równocześnie zbieżne do tej samej wartości własnej tylko w przypadku, gdy wszystkie wartości własne macierzy są sobie równe.",
      "Wartość własną dowolnej macierzy A spełniającej warunki stawiane w metodzie potęgowej można wyznaczyć dokładnie (w arytmetyce dokładnej, czyli bez błędów numerycznych) w n krokach (n – liczba kolumn macierzy A).",
      "Odwrotna metoda potęgowa w wersji podstawowej jest zbieżna dla macierzy osobliwej.",
      "kolos gr B 25/26"
    ],
    [
      "Nie znamy wyrażenia matematycznego opisującego funkcję jednej zmiennej y = f(x), ale możemy obliczać (lub inaczej mierzyć) jej wartości dla dowolnego x, wiedząc, że funkcja ta w punkcie nieciągłości q zmienia znak (tj. funkcja jest dodatnia dla x < q i ujemna dla x > q). Chcemy zastosować metodę bisekcji. Wybierz wszystkie poprawne:",
      [
        "Jeżeli kryterium stopu nie zawiera warunku ograniczającego liczbę iteracji, to algorytm metody bisekcji będzie wykonywany nieskończenie (w arytmetyce dokładnej lub do osiągnięcia rozdzielczości reprezentacji).",
        "Dla tej funkcji metoda bisekcji jest zbieżna do punktu nieciągłości (pod warunkiem odpowiedniego wyboru przybliżeń początkowych, np. x_a < q i x_b > q)."
      ],
      "Metoda bisekcji nie może być stosowana dla funkcji nieciągłych.",
      "Dla każdej funkcji nieciągłej metoda bisekcji nie jest zbieżna do miejsca zerowego nawet w przypadku, gdy miejsce zerowe istnieje.",
      "kolos gr B 25/26"
    ],
    [
      "Niech x₁ będzie liczbą różnych liczb rzeczywistych z przedziału (1, 2) reprezentowanych w formacie zmiennoprzecinkowym dokładnie (tj. z zerowym błędem zaokrąglenia), a x₂ analogiczną liczbą dokładnych z przedziału (2, 4). Spośród poniższych wybierz wszystkie poprawne relacje:",
      "x₁ = x₂ = 2ᵖ, gdzie p jest liczbą bitów w polu mantysy.",
      "x₁ > x₂",
      "x₁ = x₂ = 2ᵖ⁺¹, gdzie p jest liczbą bitów w polu mantysy.",
      "x₁ = x₂ = 2ᵖ⁻¹, gdzie p jest liczbą bitów w polu mantysy.",
      "x₂ = 2x₁",
      "kolos gr B 25/26"
    ],
    [
      "Błąd numerycznego wyznaczania przybliżenia pochodnej funkcji f(x) w punkcie metodą ilorazów różnicowych z krokiem rzeczywistym (np. wg formuły dwupunktowej):",
      "maleje, gdy zmniejszamy długość kroku do pewnej wartości minimalnej (w okolicy pierwiastka z dokładności maszynowej) i rośnie przy dalszym zmniejszaniu długości h.",
      "jest tym mniejszy, im krótszy jest krok h (ale taki, że x₀ + h ≠ x₀).",
      "zależy od długości kroku h w sposób nieregularny w całym zakresie długości h.",
      "nie zależy od długości kroku h.",
      "kolos gr B 25/26"
    ],
    [
      "Porównaj algorytm QR dla zagadnienia własnego z podstawową metodą potęgową (dla symetrycznej macierzy A spełniającej warunki zbieżności obydwóch metod). Wybierz wszystkie poprawne:",
      [
        "W każdej iteracji algorytmu QR elementy macierzy Aₖ zmieniają się, ale wszystkie macierze (w kolejnych iteracjach) są do siebie podobne, czyli mają te same wartości własne.",
        "W każdej iteracji podstawowej metody potęgowej jest wykonywane mnożenie wektora (zmieniającego się w każdej iteracji) przez tę samą macierz A.",
        "Ostatnia iteracja podstawowej metody potęgowej: wynikiem mnożenia wektora przez macierz jest przybliżenie nieunormowanego wektora własnego, a jego długość jest przybliżeniem wartości własnej."
      ],
      "Wynikiem rozkładu QR w ostatniej iteracji algorytmu QR są macierze Qₖ i Rₖ. Macierz Rₖ zawiera przybliżenia wartości własnych, a kolumny macierzy Qₖ są przybliżeniami wektorów własnych.",
      "kolos gr B 25/26"
    ],
    [
      "Wybierz poprawne zdania odnoszące się do zmodyfikowanego procesu ortogonalizacji Grama-Schmidta. Wybierz wszystkie poprawne:",
      "Celem modyfikacji jest zmniejszenie błędu numerycznego wyniku ortogonalizacji.",
      "Modyfikacja polega na rozszerzeniu zastosowania procesu dla macierzy zespolonych.",
      "Celem modyfikacji jest zmniejszenie kosztu obliczeniowego procesu ortogonalizacji.",
      "Modyfikacja polega na wstępnej permutacji kolumn macierzy (przed pierwszą iteracją procesu).",
      "kolos gr B 25/26"
    ],
    [
      "Dla przypomnienia: Dokładność maszynowa ε ≈ 2,22·10⁻¹⁶, realmin = 2,22·10⁻³⁰⁸. a, b, c są zmiennymi typu double, a ∈ [1, 2), b ∈ (−2, −1]. Obliczono c = a + b. Zmienna c może mieć wartość: (zaznacz wszystkie poprawne)",
      [
        "0,5",
        "0",
        "ε"
      ],
      "ε / 16",
      "~10⁻¹⁰⁰",
      "10⁻⁶",
      "kolos gr B 25/26"
    ],
    [
      "Zadanie numeryczne: dla zadanych wartości liczbowych współczynników należy obliczyć numerycznie pierwiastki wielomianu. Wybierz wszystkie poprawne:",
      "Różne algorytmy zastosowane do tego samego zadania numerycznego mogą powodować różne błędy numeryczne.",
      "Każdy numeryczny algorytm dla stopnia n ≤ 4 da wynik z dokładnie takim samym błędem numerycznym.",
      "Wyniki numerycznych obliczeń pierwiastków każdego wielomianu stopnia n ≤ 4 są dokładne.",
      "Na numeryczny błąd wyniku nie ma wpływu wybór algorytmu, jeżeli tylko algorytm jest poprawny.",
      "kolos gr B 25/26"
    ],
    [
      "Algorytm Cholesky'ego rozkładu macierzy A na iloczyn LLᵀ można stosować dla macierzy:",
      "symetrycznych, dodatnio określonych",
      "dowolnych, rzeczywistych macierzy kwadratowych",
      "kwadratowych, nieosobliwych",
      "symetrycznych (niedodatnio określonych)",
      "kolos gr B 25/26"
    ],
    [
      "Należy zaznaczyć liczby (ew. wartości podanych ilorazów), które są reprezentowane w formacie zmiennoprzecinkowym (liczby typu float lub double) bez błędu zaokrąglenia. Wybierz wszystkie poprawne:",
      [
        "17,5",
        "3/8",
        "1,25"
      ],
      "0,2",
      "2/3",
      "kolos gr B 25/26"
    ],
    [
      "n+1 par współrzędnych (xᵢ, yᵢ), i = 0, 1, …, n są węzłami zadanymi w zadaniu interpolacji funkcją jednej zmiennej. Muszą być spełnione warunki: (wybierz wszystkie poprawne)",
      [
        "x₀ < x₁ < x₂ < ··· < xₙ",
        "Jeżeli wynik interpolacji ma być jednoznaczny i funkcją interpolującą ma być wielomian, to jego stopień musi być nie większy niż n."
      ],
      "yᵢ ≠ yⱼ dla i, j ∈ [0, n], i ≠ j.",
      "x₀ ≤ x₁ ≤ x₂ ≤ ··· ≤ xₙ",
      "kolos gr B 25/26"
    ],
    [
      "W metodzie odbić Householdera mamy możliwość wyboru jednego z dwóch różnych odbić zwierciadlanych. Wybierz wszystkie poprawne:",
      "Wybór jednego z nich gwarantuje uniknięcie numerycznego błędu utraty cyfr znaczących przy obliczaniu różnicy wektorów odbijanego i odbitego.",
      "Obrazy tych dwóch odbić różnią się od siebie tylko zwrotem.",
      "Wybór jednego z nich gwarantuje uniknięcie operacji odejmowania wektorów.",
      "Obydwa odbicia pierwszego wektora są odbiciami względem tej samej hiperpłaszczyzny.",
      "kolos gr B 25/26"
    ],
    [
      "Wśród danych dla zwyczajnej aproksymacji (OLS) funkcją y = f(x) zmiennej niezależnej x i zależnej y mogą być: (wybierz wszystkie poprawne)",
      [
        "dwie pary z tą samą wartością zmiennej niezależnej x.",
        "dwie pary z tą samą wartością zmiennej zależnej y.",
        "dwie pary z tymi samymi wartościami zmiennej niezależnej x i zmiennej zależnej y."
      ],
      "Dane dla aproksymacji OLS muszą spełniać takie same warunki jak dane dla interpolacji.",
      "kolos gr B 25/26"
    ],
    [
      "Pary liczb (xᵢ, yᵢ), xᵢ ≠ xⱼ dla i ≠ j, i, j = 0, 1, …, n, są współrzędnymi zadanych węzłów w interpolacji wielomianem potęgowym (wielomian potęgowy to wielomian aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ··· + a₀). Zaznacz zdania prawdziwe. Wybierz wszystkie poprawne:",
      "Istnieje nieskończenie wiele wielomianów potęgowych Wₘ(x) stopnia m > n, spełniających wszystkie warunki zgodności Wₘ(xᵢ) = yᵢ, i = 0, 1, …, n.",
      "Jeżeli wielomian potęgowy Wₘ(x) stopnia m ≤ n spełnia wszystkie warunki zgodności Wₘ(xᵢ) = yᵢ, i = 0, 1, …, n, to jest on wielomianem interpolacyjnym Lagrange'a.",
      "Błąd interpolacji wielomianem Lagrange'a jest miarą błędu niespełnienia warunków zgodności w węzłach.",
      "Numerycznie obliczone współczynniki wielomianu interpolacyjnego Lagrange'a Lₙ(x) spełniają dokładnie warunki zgodności Lₙ(xᵢ) = yᵢ, i = 0, 1, …, n.",
      "kolos gr B 25/26"
    ],
    [
      "Zaznacz te zadania numeryczne, w których jest (lub powinno być) zastosowane skalowanie. Wybierz wszystkie poprawne:",
      "Żadne z wymienionych.",
      "Obliczanie wskaźnika uwarunkowania macierzy.",
      "Interpolacja.",
      "Aproksymacja.",
      "kolos gr B 25/26"
    ],
    [
      "Załóżmy, że macierz A_{n×n} ma n ortonormalnych wektorów własnych. Stwierdzenie: „kierunek pierwszego wersora wyznaczonej nowej bazy jest kierunkiem tego kolumnowego wektora macierzy A, który był użyty w pierwszej iteracji procesu” jest prawdziwe dla: (wybierz wszystkie poprawne)",
      [
        "zmodyfikowanego procesu ortogonalizacji Grama-Schmidta.",
        "procesu ortogonalizacji Grama-Schmidta."
      ],
      "procesu ortogonalizacji metodą obrotów Givensa.",
      "procesu ortogonalizacji metodą odbić zwierciadlanych Householdera.",
      "kolos gr B 25/26"
    ],
    [
      "Poniższe zdania odnoszą się do metod eliminacyjnych rozwiązywania nieosobliwych układów równań liniowych. Zaznacz wszystkie prawdziwe:",
      [
        "Uzupełnienie algorytmu eliminacyjnego o wybór elementu głównego może zmniejszyć numeryczny błąd rozwiązania.",
        "Stosowanie algorytmu z wyborem elementu głównego wyklucza konieczność występowania zerowego elementu na przekątnej macierzy przed etapem zerowania elementów kolumny pod przekątną."
      ],
      "Wybór elementu głównego jest stosowany w celu zmniejszenia kosztu obliczeniowego rozwiązywania układu równań.",
      "Jeżeli skalowanie układu równań zmniejszy wskaźnik uwarunkowania 3-krotnie, to numeryczny błąd rozwiązania metodami eliminacyjnymi też zmaleje 3-krotnie.",
      "kolos gr B 25/26"
    ],
    [
      "Zaznacz algorytmy, które można zaliczyć do grupy metod iteracyjnych typu fixed-point. Wybierz wszystkie poprawne:",
      [
        "Algorytmy iteracyjnego rozwiązywania układów równań liniowych, np. Jacobiego, Gaussa-Seidela.",
        "Metoda potęgowa wyznaczania wartości i wektora własnego.",
        "Algorytm QR dla wartości i wektorów własnych."
      ],
      "Rozkład Choleskiego LLᵀ.",
      "kolos gr B 25/26"
    ],
    [
      "Metoda ilorazów różnicowych. Zależność błędu przybliżania wartości pochodnej funkcji analitycznej f w punkcie x, x ∈ ℝ metodą ilorazów różnicowych według formuły dwupunktowej od kroku h można zapisać wzorem ε(h) = |(f(x+h) − f(x))/h − f′(x)|. Wybierz wszystkie poprawne:",
      [
        "W algorytmie obliczania przybliżenia wartości pochodnej funkcji f w punkcie x metodą ilorazów z urojonym krokiem ih (i jest jednostką urojoną) nie jest wykonywana operacja odejmowania dwóch wartości funkcji f (obliczanych dla dwóch różnych wartości argumentu).",
        "Minimalny błąd ε(h) przybliżenia pochodnej funkcji otrzymanego numeryczną metodą ilorazów różnicowych z krokiem urojonym jest mniejszy od minimalnego błędu analogicznej metody z krokiem rzeczywistym."
      ],
      "Metody ilorazów różnicowych wymagają znajomości wzoru (przepisu, formuły) funkcji pochodnej.",
      "Gdy h jest liczbą rzeczywistą i h → 0, to numerycznie obliczany błąd ε(h) metody ilorazów różnicowych z krokiem rzeczywistym monotonicznie dąży do zera.",
      "kolos gr B 25/26"
    ],
    [
      "Który algorytm (metoda) wykonywany na liczbach dokładnych (bez błędów numerycznych) wymaga wykonania nieskończenie wielu iteracji, aby otrzymać wynik dokładny? Wybierz wszystkie poprawne:",
      [
        "Metoda potęgowa obliczania wartości i wektorów własnych.",
        "Metody nadrelaksacyjne (np. Younga) rozwiązywania układów równań liniowych.",
        "Algorytm QR dla wartości i wektorów własnych."
      ],
      "Rozkład LU macierzy.",
      "Rozkład QR macierzy.",
      "kolos gr B 25/26"
    ],
    [
      "Zebrano dane 1000 dzieci (tᵢ wiek, hᵢ wysokość i mᵢ masa ciała) w celu wyznaczenia afinicznej aproksymacji zależności współczynnika masy ciała BMI od wieku dziecka (BMI to iloraz masy przez kwadrat wysokości). Dane dla układu równań Xa = y w aproksymacji OLS należy zapisać w macierzy X i wektorze y. Wybierz zdania prawdziwe:",
      "Macierz X ma kolumnę z wszystkimi elementami równymi 1 i kolumnę z tᵢ, a wektor y ma elementy o wartościach mᵢ / hᵢ².",
      "Macierz X ma kolumnę z elementami mᵢ i kolumnę z 1/hᵢ², a wektor y ma elementy tᵢ.",
      "Aproksymacja OLS w tym przypadku nie jest możliwa, bo zależność BMI od h nie jest liniowa.",
      "Macierz X ma kolumnę z elementami mᵢ i kolumnę z hᵢ, a wektor y ma elementy tᵢ.",
      "kolos gr B 25/26"
    ],
    [
      "Wskaż poprawną (niezależnie od postaci funkcji f) zależność pomiędzy problemem minimalizacji i maksymalizacji:",
      "max f(x) = −min(−f(x))",
      "max f(x) = min f(−x)",
      "max f(x) = min −f(x)",
      "max f(x) = max f(−x)",
      "max f(x) = −max f(x)",
      "kolos gr B 25/26"
    ],
    [
      "Zaznacz macierze ortogonalne (rozumiane jako ortonormalne). Wybierz wszystkie poprawne:",
      [
        "[[1, 0], [0, −1]]",
        "[[1, 0], [0, 1]]"
      ],
      "[[1, 1], [1, −1]]",
      "kolos gr B 25/26"
    ],
    [
      "Zaznacz wszystkie prawdziwe dokończenia zdania (które odnosi się do procesu ortogonalizacji macierzy A_{n×n} metodą odbić zwierciadlanych Householdera): „Podprzestrzeń (dla n = 2 prosta), względem której jest wyznaczane odbicie w pierwszej iteracji...”:",
      "nie jest wyznaczana jednoznacznie, czyli są dwie możliwości, z których wybiera się tę, która powoduje mniejszy błąd numeryczny.",
      "zawiera wektor pierwszej kolumny macierzy A i pierwszy wersor zadanej bazy.",
      "jest ortogonalna względem pierwszej kolumny macierzy A.",
      "jest ortogonalna względem pierwszego wersora zadanej bazy.",
      "kolos gr B 25/26"
    ],
    [
      "Zadania najmniejszych kwadratów można sprowadzić do rozwiązania układu równań postaci XᵀXa = Xᵀy. Jest to układ równań: (wybierz wszystkie poprawne)",
      [
        "z kwadratową macierzą współczynników",
        "z symetryczną macierzą współczynników"
      ],
      "nadokreślony.",
      "z prostokątną (niekwadratową) macierzą współczynników.",
      "kolos gr B 25/26"
    ]
  ],
"Metody wyznaczania wartości i wektorów własnych": [
    [
      "Jednym z wektorów własnych macierzy A = [[2, 0, 0], [0, 0, −4], [0, −1, 0]] jest wektor [1, 0, 0]ᵀ. Wartość własna odpowiadająca temu wektorowi jest równa:",
      "2",
      "−1",
      "0",
      "Żadna spośród wymienionych.",
      "kolos 25/26"
    ],
    [
      "Zaznacz prawidłowe wnioski z twierdzenia Gerszgorina (wybierz wszystkie poprawne):",
      [
        "Błąd przybliżenia położenia wartości własnych na płaszczyźnie zespolonej jest tym mniejszy, im macierz jest mocniej zdominowana przekątniowo.",
        "Wartości własne macierzy diagonalnej są równe elementom leżącym na głównej przekątnej.",
        "Dla |λ₁| > |λ₂| > |λ₃| informacja o przybliżonym położeniu wartości własnych umożliwia (po przesunięciu widma) obliczenie λ₂ odwrotną metodą potęgową."
      ],
      "Błąd przybliżenia położenia wartości własnych jest tym mniejszy, im moduł jednej wartości własnej mocniej dominuje nad pozostałymi.",
      "",
      "kolos 25/26, kolos 2024"
    ],
    [
      "W którym algorytmie iteracyjnym wszystkie iteracje są wykonywane z tą samą macierzą A o tych samych elementach (w postaci jednej macierzy lub iloczynu/sumy kilku macierzy)? Wybierz wszystkie poprawne:",
      [
        "Iteracyjne metody rozwiązywania układów równań liniowych, np. relaksacyjne",
        "Algorytm iteracyjnego poprawiania rozwiązania układu równań liniowych.",
        "Metoda potęgowa."
      ],
      "Algorytm QR dla wartości własnych.",
      "",
      "kolos 25/26"
    ],
    [
      "Macierz A₅ₓ₅ ma wartości własne: λ₁ = 10, λ₂ = 5, λ₃ = 2, λ₄ = 0,5, λ₅ = 0,1. Stosujemy odwrotną metodę potęgową z przesunięciem widma q = 1. Wybierz poprawną odpowiedź:",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₄ = 0,5 i liczba −2 (dla macierzy (A − qI)⁻¹). Obliczona wartość własna macierzy A to λ₄.",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₅ = 0,1 i liczba 10. Obliczona wartość własna to λ₅.",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₃ = 2 i liczba 2. Obliczona wartość własna to λ₃.",
      "Granice ciągów iteracyjnych to: wektor własny przynależny do λ₄ = 0,5 i liczba 0,5. Obliczona wartość własna to λ₂.",
      "kolos 25/26"
    ],
    [
      "Zaznacz prawdziwe zdania o metodzie potęgowej i odwrotnej potęgowej dla zagadnienia własnego (wybierz wszystkie poprawne):",
      [
        "Zbieżność odwrotnej metody potęgowej można przyspieszyć stosując odpowiednie przesunięcie widma.",
        "Metoda potęgowa w wersji podstawowej jest zbieżna dla macierzy osobliwej (o ile macierz ta ma dominującą wartość własną)."
      ],
      "Odwrotna metoda potęgowa w wersji podstawowej jest zbieżna dla macierzy osobliwej.",
      "Wartość własną dowolnej macierzy A można wyznaczyć dokładnie w n krokach metody potęgowej.",
      "kolos 25/26"
    ],
    [
      "Porównaj algorytm QR dla zagadnienia własnego z podstawową metodą potęgową (dla symetrycznej macierzy A spełniającej warunki zbieżności obu metod). Wybierz wszystkie poprawne:",
      [
        "W każdej iteracji algorytmu QR elementy macierzy Aₖ zmieniają się, ale wszystkie macierze w kolejnych iteracjach są do siebie podobne (mają te same wartości własne).",
        "W każdej iteracji podstawowej metody potęgowej wykonywane jest mnożenie zmieniającego się wektora przez tę samą macierz A.",
        "Wynikiem mnożenia wektora przez macierz w ostatniej iteracji metody potęgowej jest przybliżenie nieunormowanego wektora własnego, a jego długość jest przybliżeniem wartości własnej."
      ],
      "Wynikiem rozkładu QR w ostatniej iteracji są Qₖ i Rₖ: macierz Rₖ zawiera przybliżenia wartości własnych, a kolumny Qₖ wektorów własnych.",
      "",
      "kolos 25/26"
    ],
    [
      "Który algorytm wykonywany na liczbach dokładnych (bez błędów numerycznych) wymaga wykonania nieskończenie wielu iteracji, aby otrzymać wynik dokładny? Wybierz wszystkie poprawne:",
      [
        "Metoda potęgowa obliczania wartości i wektorów własnych.",
        "Metody nadrelaksacyjne (np. Younga) rozwiązywania układów równań liniowych.",
        "Algorytm QR dla wartości i wektorów własnych."
      ],
      "Rozkład LU macierzy.",
      "",
      "kolos 25/26"
    ],
    [
      "Dla jakich macierzy mówimy o wartościach i wektorach własnych?",
      "Tylko dla macierzy kwadratowych.",
      "Tylko dla macierzy kwadratowych symetrycznych.",
      "Dla dowolnych macierzy m × n.",
      "Tylko dla macierzy prostokątnych, gdzie m > n.",
      "kartkówka 2024"
    ],
    [
      "Zagadnienie własne. Zaznacz zdania prawdziwe (wybierz wszystkie poprawne):",
      [
        "W każdej iteracji odwrotnej metody potęgowej konieczne jest rozwiązanie układu równań liniowych z tą samą w każdej iteracji macierzą współczynników.",
        "Obie metody — potęgowa i algorytm QR wyznaczania wartości i wektorów własnych — są metodami iteracyjnymi typu fixed-point.",
        "Koszt obliczeniowy jednej iteracji metody potęgowej sprowadza się do jednego mnożenia wektora przez macierz i normalizacji jednego wektora."
      ],
      "Koszt obliczeniowy jednej iteracji metody potęgowej i jednej iteracji odwrotnej metody potęgowej jest taki sam.",
      "",
      "kolos 2024"
    ],
    [
      "Metoda wyznaczania wartości własnych z rozkładem QR macierzy. Należy zaznaczyć zdanie prawdziwe:",
      "Pojedyncza iteracja wymaga rozkładu macierzy A na macierze Q i R, a następnie obliczenia iloczynu A = R * Q.",
      "Pojedyncza iteracja wymaga rozkładu macierzy A na macierze Q i R, a następnie obliczenia iloczynu A = Q * R.",
      "W każdej iteracji jest obliczona jedna wartość własna, więc liczba iteracji jest równa rzędowi macierzy A.",
      "Metoda ta pozwala obliczyć tylko jedną wartość własną (tę o maksymalnym module).",
      "kolos 2022 B"
    ],
    [
      "Należy zaznaczyć zdanie odnoszące się do metody potęgowej dla zagadnienia własnego macierzy A, które NIE jest prawdziwe:",
      "Metoda potęgowa jest zbieżna dla każdej macierzy rzeczywistej.",
      "Wartość własna będąca granicą ciągu iteracyjnego metody potęgowej ma największy moduł.",
      "Podstawowymi etapami każdej iteracji jest mnożenie przez macierz A wektora z poprzedniej iteracji oraz normalizacja wyniku.",
      "Granicami ciągów iteracyjnych metody potęgowej są wartość własna i wektor własny macierzy.",
      "kolos 2022 A"
    ]
  ],
"Całkowanie i różniczkowanie numeryczne": [
    [
      "Co to jest kwadratura numeryczna i co oznaczają symbole we wzorze Q[f] = ∑ᵢ wᵢ f(xᵢ)?",
      "Przybliżenie całki oznaczonej jako ważona suma wartości funkcji podcałkowej f(xᵢ) w węzłach xᵢ z wagami wᵢ",
      "Dokładny wzór na całkę nieoznaczoną funkcji f(x), gdzie wᵢ to pochodne, a xᵢ to miejsca zerowe",
      "Aproksymacja pochodnej funkcji w punkcie xᵢ za pomocą ilorazu różnicowego o kroku wᵢ",
      "Metoda interpolacji wielomianowej, gdzie wᵢ to współczynniki wielomianu, a xᵢ to stopnie potęg"
    ],
    [
      "Podaj przykłady klasycznych kwadratur numerycznych:",
      [
        "Metoda prostokątów",
        "Metoda trapezów",
        "Kwadratura Simpsona"
      ],
      "Metoda eliminacji Gaussa",
      "",
      ""
    ],
    [
      "Co oznacza symbol Pₚ (klasa wielomianów) w kontekście całkowania numerycznego?",
      "Zbiór wszystkich wielomianów o stopniu co najwyżej p (≤ p)",
      "Zbiór wszystkich wielomianów o stopniu dokładnie równym p",
      "Zbiór wszystkich wielomianów o stopniu co najmniej p (≥ p)",
      "Zbiór funkcji ciągłych posiadających p-tą pochodną na przedziale [a, b]"
    ],
    [
      "Ile wynosi błąd przybliżenia całki kwadraturą numeryczną?",
      "E[f] = I[f] − Q[f], gdzie I[f] to dokładna wartość całki, a Q[f] to wartość przybliżona kwadraturą",
      "E[f] = I[f] / Q[f], czyli stosunek wartości dokładnej całki do przybliżonej",
      "E[f] = I[f] + Q[f], czyli suma wartości dokładnej i przybliżonej",
      "E[f] = f(b) − f(a), czyli różnica wartości funkcji na końcach przedziału"
    ],
    [
      "Co to jest rząd dokładności kwadratury (metody całkowania)?",
      "Najwyższy stopień p wielomianu, dla którego kwadratura daje wynik dokładny (błąd E[W] = 0 dla każdego W ∈ Pₚ)",
      "Liczba węzłów użytych we wzorze kwadratury pomniejszona o jeden",
      "Liczba podprzedziałów, na jakie dzielimy przedział całkowania [a, b]",
      "Najniższy stopień wielomianu, dla którego kwadratura przestaje być zbieżna"
    ],
    [
      "Co oznaczają symbole I[f] oraz Q[f] w kontekście całkowania numerycznego?",
      "I[f] oznacza dokładną wartość całki oznaczonej, a Q[f] oznacza przybliżoną wartość wyznaczoną kwadraturą",
      "I[f] oznacza wielomian interpolacyjny, a Q[f] oznacza macierz ortogonalną z rozkładu QR",
      "I[f] oznacza błąd przybliżenia całki, a Q[f] oznacza dokładną wartość całki oznaczonej",
      "I[f] oznacza liczbę iteracji algorytmu, a Q[f] oznacza iloraz różnicowy"
    ],
    [
      "Czy stopień wielomianu interpolacyjnego n jest zawsze równy rzędowi dokładności p opartej na nim kwadratury?",
      "Nie — np. dla kwadratur o nieparzystej liczbie węzłów (symetrycznych, jak wzór prostokątów czy Simpsona) rząd dokładności wynosi p = n + 1",
      "Tak — rząd kwadratury jest zawsze dokładnie równy stopniowi wielomianu interpolacyjnego",
      "Nie — rząd kwadratury jest zawsze o 1 mniejszy od stopnia wielomianu interpolacyjnego",
      "Tak — z wyjątkiem funkcji trygonometrycznych i wykładniczych"
    ],
    [
      "Na czym polega kwadratura Newtona-Cotesa i jak rozmieszczone są jej węzły?",
      "Polega na zastąpieniu funkcji podcałkowej wielomianem interpolacyjnym na równoodległych węzłach (odległość h jest stała) i scałkowaniu tego wielomianu",
      "Polega na doborze węzłów będących zerami wielomianów Legendre'a w celu maksymalizacji rzędu dokładności",
      "Polega na losowaniu punktów z przedziału [a, b] zgodnie z rozkładem jednostajnym (metoda Monte Carlo)",
      "Polega na zagęszczaniu węzłów wyłącznie w pobliżu końców przedziału całkowania"
    ],
    [
      "Czym różnią się kwadratury zamknięte od otwartych w rodzinie metod Newtona-Cotesa?",
      "Zamknięte wykorzystują końce przedziału całkowania (x₀ = a, xₙ = b), a otwarte z nich nie korzystają (wszystkie węzły leżą wewnątrz (a, b))",
      "Zamknięte działają tylko na przedziałach skończonych, a otwarte wyłącznie na przedziałach nieskończonych",
      "Zamknięte mają stałe wagi równe 1, a otwarte mają wagi wyznaczane z układu równań liniowych",
      "Zamknięte służą do całek pojedynczych, a otwarte wyłącznie do całek wielokrotnych"
    ],
    [
      "Jaki rząd dokładności p mają podstawowe kwadratury Newtona-Cotesa (prostokątów, trapezów, Simpsona)?",
      "Wzór prostokątów (punktu środkowego): p = 1; wzór trapezów: p = 1; wzór Simpsona: p = 3",
      "Wzór prostokątów: p = 0; wzór trapezów: p = 1; wzór Simpsona: p = 2",
      "Wzór prostokątów: p = 1; wzór trapezów: p = 2; wzór Simpsona: p = 4",
      "Wszystkie trzy wzory mają ten sam rząd dokładności równy p = 2"
    ],
    [
      "Na czym polegają proste wzory: prostokątów, trapezów oraz Simpsona?",
      "Przybliżają funkcję podcałkową odpowiednio: stałą (wielomianem st. 0 w środku przedziału), odcinkiem (wielomianem st. 1 na końcach) oraz parabolą (wielomianem st. 2 na końcach i w środku)",
      "Przybliżają funkcję podcałkową odpowiednio: parabolą, funkcją wykładniczą oraz funkcją trygonometryczną",
      "Wszystkie polegają na aproksymacji średniokwadratowej funkcji na zbiorze 100 pomiarów",
      "Polegają na różniczkowaniu funkcji podcałkowej w punktach a, (a+b)/2 oraz b"
    ],
    [
      "Jakie są główne problemy prostych kwadratur Newtona-Cotesa wysokiego rzędu (zwiększania liczby węzłów na jednym przedziale)?",
      [
        "Występuje niestabilność numeryczna związana z efektem Rungego na węzłach równoodległych",
        "Dla dużych n pojawiają się ujemne wagi kwadratury, co prowadzi do utraty cyfr znaczących",
        "Na długich przedziałach [a, b] pojedynczy wielomian daje duży błąd przybliżenia"
      ],
      "Koszt obliczeniowy rośnie wykładniczo jak O(2ⁿ) dla każdego pojedynczego węzła",
      "",
      ""
    ],
    [
      "Jaki jest główny pomysł kwadratur złożonych i dlaczego stosuje się je zamiast zwiększać stopień pojedynczego wielomianu?",
      "Dzielimy przedział [a, b] na m mniejszych podprzedziałów i na każdym stosujemy prostą kwadraturę niskiego stopnia, unikając niestabilności numerycznej (efektu Rungego i ujemnych wag)",
      "Zwiększamy stopień wielomianu interpolacyjnego do n → ∞, aby błąd zawsze dążył do zera",
      "Stosujemy kwadratury złożone wyłącznie wtedy, gdy funkcja podcałkowa jest nieciągła w każdym punkcie",
      "Zastępujemy całkę sumą wartości funkcji w losowych punktach przedziału"
    ],
    [
      "Na czym polega kwadratura Gaussa i ile parametrów (swobody) daje użycie n + 1 węzłów?",
      "Węzły xᵢ oraz wagi wᵢ dobiera się optymalnie (jako zera wielomianów ortogonalnych), co daje 2n + 2 parametrów i pozwala osiągnąć maksymalny rząd dokładności p = 2n + 1",
      "Węzły są równoodległe, a dobiera się tylko n + 1 wag, co daje rząd dokładności p = n",
      "Wagi są zawsze równe 1, a dobiera się tylko n + 1 węzłów, co daje rząd dokładności p = n + 1",
      "Polega na podziale przedziału na n + 1 równych części i zastosowaniu na każdej wzoru trapezów"
    ],
    [
      "Co to jest kwadratura adaptacyjna?",
      "Metoda, która automatycznie zagęszcza podział przedziału [a, b] tylko tam, gdzie funkcja szybko się zmienia (lokalny szacowany błąd przekracza zadaną tolerancję)",
      "Kwadratura, w której użytkownik musi z góry podać stałą liczbę podprzedziałów przed rozpoczęciem obliczeń",
      "Metoda całkowania wykorzystująca wyłącznie wielomiany stopnia zerowego o stałym kroku h",
      "Algorytm zamieniający dowolną całkę oznaczoną na układ równań liniowych o macierzy diagonalnej"
    ],
    [
      "Co to jest metoda Romberga?",
      "Metoda całkowania łącząca złożony wzór trapezów z ekstrapolacją Richardsona w celu systematycznego eliminowania kolejnych wyrazów błędu i uzyskania bardzo wysokiej dokładności",
      "Metoda wyznaczania wartości własnych macierzy symetrycznej przy użyciu obrotów Givensa",
      "Metoda Monte Carlo polegająca na losowaniu punktów pod wykresem funkcji",
      "Kwadratura otwarta wykorzystująca wyłącznie punkty leżące poza przedziałem [a, b]"
    ],
    [
      "Jaki rząd błędu przybliżenia p ma klasyczna formuła dwupunktowa w przód dla pierwszej pochodnej f′(x₀) przy kroku h > 0 (dla f ∈ C²)?",
      "p = 1",
      "p = 0",
      "p = 2",
      "p = 3"
    ],
    [
      "Dlaczego trzypunktowa formuła centralna dla f′(x₀) ma wyższy rząd dokładności (p = 2) niż formuły dwupunktowe?",
      "Symetryczny dobór węzłów x₀ − h oraz x₀ + h kasuje wyraz z h¹f″(x₀)",
      "Wymaga obliczania wartości funkcji tylko w jednym punkcie x₀",
      "Całkowicie eliminuje wszelkie błędy zaokrągleń zmiennoprzecinkowych",
      "Zastępuje szereg Taylora interpolacją wielomianem stopnia zerowego"
    ],
    [
      "Jaką przewagę ma trzypunktowa formuła centralna dla f′(x₀) nad trzypunktowymi formułami jednostronnymi (progresywną i regresywną) przy tym samym kroku h?",
      "Wymaga mniej ewaluacji funkcji i ma dwukrotnie mniejszą główną część błędu",
      "Ma rząd błędu p = 4 zamiast p = 2",
      "Daje wynik dokładny dla dowolnej funkcji bez zależności od kroku h",
      "Eliminuje całkowicie błędy reprezentacji zmiennoprzecinkowej"
    ],
    [
      "Dlaczego w różniczkowaniu numerycznym zbyt małe zmniejszanie kroku h (np. do 10⁻¹⁶) pogarsza dokładność wyniku zamiast ją poprawiać?",
      "Rosną błędy wynikające ze skończonej precyzji liczb zmiennoprzecinkowych i odejmowania bliskich wartości",
      "Błąd metody teoretycznej rośnie proporcjonalnie do 1/h",
      "Wartość funkcji w punkcie x₀ staje się nieokreślona dla h < 10⁻⁸",
      "Szereg Taylora przestaje być zbieżny dla małych przyrostów"
    ],
    [
      "Która cecha jest głównym atutem ilorazu różnicowego z krokiem zespolonym f′(x₀) ≈ Im(f(x₀ + ih)) / h?",
      "Brak odejmowania dwóch bliskich wartości funkcji, co ogranicza utratę cyfr znaczących przy małym h",
      "Ma błąd rzędu O(h⁴) dla dowolnej funkcji gładkiej",
      "Działa dla każdej funkcji, nawet nieokreślonej na liczbach zespolonych ani w otoczeniu x₀",
      "Nie wymaga dzielenia przez h w końcowym wzorze"
    ],
    [
      "Które z poniższych stwierdzeń jest prawdziwym ograniczeniem lub wadą metody z krokiem zespolonym?",
      "Wymaga, aby funkcja była poprawnie zdefiniowana i analityczna (holomorficzna) w odpowiednim otoczeniu zespolonym",
      "Zastępuje regułę łańcuchową w grafach obliczeniowych sieci neuronowych",
      "Zawsze daje błąd większy niż iloraz progresywny dwupunktowy",
      "Może być stosowany wyłącznie do funkcji stałych"
    ],
    [
      "Jaką potęgę kroku h zawiera główny wyraz błędu w pięciopunktowych formułach różniczkowania pierwszej pochodnej (p = 4)?",
      "h⁴",
      "h²",
      "h⁶",
      "h¹"
    ],
    [
      "Dlaczego klasyczny wzór na pochodną f′(x) = lim_{h→0} (f(x+h) − f(x))/h wprost nie wystarcza dla odwzorowania f : ℝᵐ → ℝⁿ przy m > 1?",
      "Zmiana argumentu zachodzi w przestrzeni wielowymiarowej, a pełna pochodna przyjmuje postać macierzy Jacobiego",
      "W przestrzeni ℝᵐ liczba h musi być zawsze równa 1",
      "Funkcje o wartościach wektorowych w ogóle nie posiadają pochodnych cząstkowych",
      "Dla m > 1 granica zawsze równa się zero"
    ],
    [
      "W przypadku funkcji f : ℝⁿ → ℝᵐ (n > 1, m > 1), ile przejść przez graf obliczeniowy wymaga znalezienie pełnej macierzy Jacobiego w różniczkowaniu automatycznym?",
      [
        "n przejść metodą „w przód” (forward mode)",
        "m przejść metodą „wstecz” (reverse mode)"
      ],
      "m przejść metodą „w przód”",
      "n przejść metodą „wstecz”",
      ""
    ],
    [
      "Co jest prawdziwe o metodach „w przód” (forward) i „wstecz” (reverse) różniczkowania automatycznego?",
      [
        "Metoda „w przód” jest szybsza, gdy n i m są podobne (lub n ≪ m)",
        "Metoda „wstecz” jest analogiczna do metody Jacobiego (propagacji wstecznej gradientu)"
      ],
      "Metoda „wstecz” jest szybsza, gdy n i m są podobne",
      "Metoda „w przód” jest analogiczna do metody Jacobiego",
      ""
    ],
    [
      "Co to jest liczba dualna i jaki jest w niej element neutralny mnożenia?",
      [
        "Para liczb rzeczywistych z = v + εv′, gdzie ε² = 0 oraz ε ≠ 0",
        "Elementem neutralnym mnożenia w liczbach dualnych jest (1, 0), czyli 1 + 0ε"
      ],
      "Elementem neutralnym mnożenia jest (0, 1)",
      "Jednostka dualna spełnia warunek ε² = −1",
      ""
    ],
    [
      "Która z poniższych metod całkowania numerycznego osiąga najwyższy rząd dokładności (p = 2n + 1) przy użyciu n + 1 węzłów?",
      "Kwadratura Gaussa",
      "Złożony wzór trapezów",
      "Wzór prostokątów",
      "Prosta kwadratura Simpsona"
    ],
    [
      "Dlaczego w kwadraturach Newtona-Cotesa na długim przedziale [a, b] zamiast zwiększać stopień pojedynczego wielomianu (n → ∞) stosuje się kwadratury złożone?",
      "Ponieważ zwiększanie stopnia pojedynczego wielomianu na węzłach równoodległych prowadzi do niestabilności numerycznej",
      "Ponieważ kwadratury złożone działają tylko dla funkcji z danymi pomiarowymi",
      "Ponieważ unikają konieczności wyznaczania pochodnych funkcji podcałkowej",
      "Ponieważ pojedynczy wielomian wysokiego stopnia zawsze ma rząd dokładności równy zero"
    ],
    [
      "Dlaczego w liczbach dualnych z = v + εv′ przyjmuje się ε² = 0 przy jednoczesnym ε ≠ 0?",
      "Aby wyzerować wyrazy z wyższymi potęgami ε w rozwinięciu Taylora i zachować pochodną w części dualnej",
      "Ponieważ ε jest po prostu bardzo małą liczbą zmiennoprzecinkową typu float",
      "Aby zastąpić regułę łańcuchową interpolacją Lagrange'a",
      "Ponieważ w algebrze liczb dualnych każde mnożenie przez ε daje zero"
    ]
  ],
"Wektory włąsne -NUAKA": [
    [
      "Jaka jest baza przestrzeni zbudowanej z wektorów własnych?",
      "Niejednoznaczna (każdy wektor własny można przeskalować dowolnym niezerowym skalarem c ≠ 0, a wybór bazy zależy od przyjętych wektorów)",
      "Jednoznacznie wyznaczona przez macierz A",
      "Zawsze ortonormalna dla każdej macierzy kwadratowej",
      "Pusta, jeśli macierz jest nieosobliwa"
    ],
    [
      "Co można powiedzieć o krotnościach algebraicznych i geometrycznych wartości własnych macierzy symetrycznej?",
      "Dla każdej rzeczywistej macierzy symetrycznej krotności algebraiczne i geometryczne wartości własnych są zgodne (równe)",
      "Krotność geometryczna jest zawsze większa od algebraicznej",
      "Krotność algebraiczna jest zawsze równa 1",
      "Krotność geometryczna zawsze wynosi 0"
    ],
    [
      "Co to jest krotność algebraiczna wartości własnej λ?",
      "Krotność λ jako pierwiastka wielomianu charakterystycznego det(A − λI) = 0",
      "Liczba liniowo niezależnych wektorów własnych odpowiadających λ",
      "Wartość modułu |λ| zaokrąglona do liczby całkowitej",
      "Liczba wierszy macierzy A"
    ],
    [
      "Co to jest krotność geometryczna wartości własnej λ?",
      "Maksymalna liczba liniowo niezależnych wektorów własnych związanych z λ (wymiar podprzestrzeni własnej ker(A − λI))",
      "Krotność λ jako pierwiastka równania charakterystycznego",
      "Liczba niezerowych elementów na przekątnej macierzy",
      "Liczba iteracji algorytmu potrzebna do znalezienia λ"
    ],
    [
      "Co to jest wartość własna λ i jak interpretować |λ|?",
      [
        "Skalar λ spełniający równanie Av = λv dla niezerowego wektora v (odpowiadający niezerowemu rozwiązaniu jednorodnego układu (A − λI)v = 0)",
        "|λ| określa skalowanie długości wektora własnego po przekształceniu macierzą A"
      ],
      "|λ| oznacza kąt obrotu wektora własnego po pomnożeniu przez A",
      "Wartość własna zawsze oznacza wyznacznik macierzy A",
      ""
    ],
    [
      "Jaka jest interpretacja geometryczna wektora własnego?",
      "Wektory własne to takie niezerowe wektory, które po przekształceniu macierzą A nie zmieniają swojego kierunku (leżą na tej samej prostej), a jedynie skalują swoją długość (i ewentualnie zmieniają zwrot, gdy λ < 0)",
      "Wektory własne zawsze obracają się o kąt 90° po pomnożeniu przez macierz A",
      "Wektory własne zawsze mają długość równą 1 po przemnożeniu przez A",
      "Wektory własne zawsze przechodzą na wektor zerowy"
    ],
    [
      "Czy liczba wektorów własnych jest równa liczbie wartości własnych?",
      "Nie — jeśli v jest wektorem własnym, to dla każdego c ≠ 0 wektor c·v również jest wektorem własnym (stąd wektorów własnych jest nieskończenie wiele, nawet gdy wartości własnych jest skończenie wiele)",
      "Tak — każda macierz ma dokładnie n wartości własnych i n wektorów własnych",
      "Nie — macierz zawsze ma o jeden wektor własny mniej niż wartości własnych",
      "Tak — pod warunkiem, że macierz jest odwracalna"
    ],
    [
      "Na czym bazuje algorytm potęgowy?",
      "Na iteracyjnym przybliżaniu wektora i wartości własnej metodą punktu stałego (fixed point)",
      "Na bezpośrednim rozkładzie Choleskiego",
      "Na całkowaniu numerycznym metodą Simpsona",
      "Na eliminacji Gaussa z wyborem elementu głównego"
    ],
    [
      "Co znajduje podstawowa metoda potęgowa?",
      "Dominującą wartość własną (o największym module |λ|) oraz odpowiadający jej wektor własny",
      "Wszystkie wartości i wektory własne macierzy jednocześnie",
      "Wyłącznie najmniejszą wartość własną macierzy",
      "Rozkład według wartości osobliwych (SVD)"
    ],
    [
      "Jak wyznaczyć kolejną wartość własną po podstawowym algorytmie potęgowym?",
      [
        "Stosując algorytm na zmodyfikowanej macierzy po usunięciu znalezionej pary własnej (deflacja, np. dla macierzy zredukowanej A − λ₁v₁v₁ᵀ przy wektorze jednostkowym v₁)",
        "Metoda Hotellinga (deflacja polegająca na odjęciu składowej odpowiadającej dominującej parze własnej)"
      ],
      "Podnosząc macierz A do potęgi −1 bez żadnych zmian",
      "Dzieląc każdy element macierzy A przez λ₁",
      ""
    ],
    [
      "Jakie są wady metody Hotellinga?",
      "Propagacja błędu (błędy z wyznaczenia wcześniejszych wartości i wektorów własnych przenoszą się na kolejne kroki)",
      "Działa wyłącznie dla macierzy diagonalnych",
      "Nie wymaga znajomości żadnej wcześniejszej wartości własnej",
      "Ma wykładniczy koszt pojedynczego mnożenia macierz–wektor"
    ],
    [
      "Co to jest widmo macierzy?",
      "Zbiór wszystkich wartości własnych danej macierzy",
      "Zbiór wszystkich wektorów własnych danej macierzy",
      "Macierz odwrotna do macierzy A",
      "Suma elementów na głównej przekątnej macierzy"
    ],
    [
      "Co mówi twierdzenie Gerszgorina?",
      "Każda wartość własna macierzy kwadratowej A należy do sumy tzw. kół Gerszgorina zbudowanych na podstawie jej wierszy (lub kolumn)",
      "Każda macierz symetryczna ma wszystkie wartości własne równe 1",
      "Wyznacznik macierzy jest równy iloczynowi jej wartości własnych tylko dla macierzy trójkątnych",
      "Wartości własne macierzy są zawsze liczbami całkowitymi"
    ],
    [
      "Co wiemy o kołach Gerszgorina, jeżeli k z nich nachodzi na siebie (tworząc spójny obszar rozłączny z pozostałymi)?",
      "W sumie tych k kół znajduje się dokładnie k wartości własnych macierzy",
      "W sumie tych k kół nie ma żadnej wartości własnej",
      "Wszystkie wartości własne macierzy leżą wyłącznie w punkcie przecięcia kół",
      "Macierz nie ma żadnych wartości własnych rzeczywistych"
    ],
    [
      "Jaki jest wzór na koła Gerszgorina według twierdzenia Gerszgorina?",
      "Dla i-tego wiersza: { z ∈ ℂ : |z − aᵢᵢ| ≤ ∑_{j ≠ i} |aᵢⱼ| } (środkiem jest aᵢᵢ, a promieniem Rᵢ = ∑_{j ≠ i} |aᵢⱼ|)",
      "Dla i-tego wiersza: { z ∈ ℂ : |z + aᵢᵢ| < |aᵢᵢ| }",
      "Dla i-tego wiersza: { z ∈ ℂ : |z − aᵢᵢ| = ∑_j aᵢⱼ }",
      "Dla i-tego wiersza: { z ∈ ℂ : |z| ≤ |aᵢᵢ| }"
    ],
    [
      "Do czego jest stosowana odwrotna metoda potęgowa?",
      "Do znajdowania wartości własnej (i jej wektora własnego) położonej najbliżej zadanej liczby (przesunięcia) q",
      "Do obliczania całek oznaczonych metodą trapezów",
      "Do wyznaczania wyznacznika macierzy prostokątnej",
      "Do rozwiązywania układów równań nieliniowych metodą siecznych"
    ],
    [
      "Jakie są wartości własne macierzy (A − qI)⁻¹ (gdy λᵢ to wartości własne macierzy A)?",
      "1 / (λ₁ − q), 1 / (λ₂ − q), …, 1 / (λₙ − q)",
      "λ₁ − q, λ₂ − q, …, λₙ − q",
      "q / λ₁, q / λ₂, …, q / λₙ",
      "(λ₁ − q)², (λ₂ − q)², …, (λₙ − q)²"
    ],
    [
      "Do jakiej wartości zbiega odwrotna metoda potęgowa, gdy q = 0?",
      "Do wartości własnej macierzy A o najmniejszym module |λ| (odpowiadającej największemu modułowi |1/λ|)",
      "Do wartości własnej o największym module w macierzy A",
      "Zawsze do zera",
      "Zawsze do 1"
    ],
    [
      "Po co przydaje się twierdzenie Gerszgorina m.in. w metodach wyznaczania wartości własnych?",
      "Pozwala oszacować obszar występowania wartości własnych i dobrać sensowne wartości przesunięcia q (np. w odwrotnej metodzie potęgowej)",
      "Pozwala od razu wyznaczyć dokładne wektory własne bez dzielenia przez zero",
      "Zastępuje konieczność mnożenia macierzy w algorytmie QR",
      "Gwarantuje zbieżność metody potęgowej w jednym kroku"
    ],
    [
      "Kiedy dwie macierze kwadratowe A i B są podobne?",
      [
        "Gdy istnieje odwracalna macierz P taka, że B = P⁻¹AP",
        "Macierze A i B opisują to samo przekształcenie liniowe zapisane w różnych bazach",
        "Mają identyczne wartości własne (oraz ten sam ślad, wyznacznik i wielomian charakterystyczny)"
      ],
      "Gdy mają ten sam rozmiar i ten sam element w lewym górnym rogu",
      "",
      ""
    ],
    [
      "Gdy macierze A i B są podobne (B = P⁻¹AP) oraz Av = λv, to jaki jest związek z wektorem własnym macierzy B?",
      "Wektorem własnym macierzy B (dla tej samej wartości własnej λ) jest wektor w = P⁻¹v",
      "Wektorem własnym macierzy B jest zawsze sam wektor v",
      "Wartością własną macierzy B jest λ⁻¹",
      "Macierz B nie ma wektorów własnych"
    ],
    [
      "Co to jest podobieństwo ortogonalne?",
      [
        "Przypadek podobieństwa, gdy macierz przejścia jest ortogonalna (Q⁻¹ = Qᵀ), więc B = QᵀAQ",
        "Zmiana bazy odbywa się w tym przypadku wyłącznie przez obroty i odbicia (bez deformacji kątów i długości)"
      ],
      "Mnożenie macierzy przez dowolną macierz osobliwą",
      "Zamiana wierszy z kolumnami bez zmiany bazy",
      ""
    ],
    [
      "Gdzie przydatne jest podobieństwo ortogonalne?",
      "W algorytmie QR wyznaczania wartości i wektorów własnych (zapewnia stabilność numeryczną i zachowuje własności widmowe)",
      "Wyłącznie w interpolacji wielomianowej Newtona",
      "W metodzie bisekcji dla równań skalarnych",
      "W kompresji plików dźwiękowych metodą Fouriera"
    ],
    [
      "Co to jest postać Schura?",
      "Rozkład A = QTQᵀ (dla macierzy ortogonalnej Q), w którym T jest macierzą trójkątną górną mającą na przekątnej wartości własne macierzy A (a dla macierzy symetrycznej T redukuje się do macierzy diagonalnej)",
      "Postać macierzy złożona wyłącznie z zer i jedynek",
      "Rozkład macierzy na iloczyn macierzy dolnotrójkątnej i jej transpozycji",
      "Zapis wektora własnego we współrzędnych biegunowych"
    ],
    [
      "Co to jest postać Hessenberga?",
      "Macierz (uzyskiwana np. przekształceniami ortogonalnymi przed algorytmem QR), która ma zera poniżej pierwszej podprzekątnej (dla macierzy górnego Hessenberga: aᵢⱼ = 0 dla i > j + 1)",
      "Macierz diagonalna, na której przekątnej stoją kwadraty wartości własnych",
      "Macierz kwadratowa, której wszystkie wyrazy poza przekątną są równe 1",
      "Macierz prostokątna o wymiarach m × n, gdzie m ≠ n"
    ],
    [
      "Co to są przesunięcia Wilkinsona w algorytmie QR?",
      "Technika doboru przesunięcia shiftu w iteracjach QR (wykorzystująca wartości własne podmacierzy 2×2 na dolnym końcu), która znacznie przyspiesza zbieżność algorytmu QR",
      "Metoda zastępowania wielomianu interpolacyjnego funkcją sklejkową",
      "Sposób na zmniejszenie liczby wierszy macierzy poprzez usuwanie zer",
      "Reguła wyboru kroku całkowania w metodzie Romberga"
    ],
    [
      "Zaznacz zdania prawdziwe o metodzie potęgowej:",
      [
        "Wyznacza jedną (dominującą) wartość własną i odpowiadający jej wektor własny",
        "Jest oparta na iteracyjnym mnożeniu macierzy przez wektor (wraz z normalizacją)"
      ],
      "Wyznacza od razu wszystkie wartości własne dla dowolnej macierzy",
      "Nie wymaga żadnego wektora początkowego",
      ""
    ],
    [
      "Co można powiedzieć o zbieżności metody potęgowej i algorytmu QR?",
      [
        "Metoda potęgowa ma słabą / wolną zbieżność, gdy |λ₁| ≈ |λ₂| (albo gdy składowa wzdłuż v₁ w wektorze startowym jest mała)",
        "Algorytm QR jest stabilny i uniwersalny (zwłaszcza z przesunięciami)"
      ],
      "Metoda potęgowa zawsze zbiega szybciej niż algorytm QR niezależnie od stosunku |λ₂|/|λ₁|",
      "Algorytm QR nie jest zbieżny dla żadnej macierzy symetrycznej",
      ""
    ],
    [
      "Jaki jest koszt kroku (pojedynczej iteracji) w metodzie potęgowej oraz w algorytmie QR?",
      [
        "Metoda potęgowa ma niski koszt pojedynczego kroku (głównie mnożenie macierzy przez wektor)",
        "Algorytm QR ma wyższy koszt pojedynczej iteracji (ze względu na rozkład QR i mnożenie macierzy)"
      ],
      "Obie metody mają identyczny koszt pojedynczej iteracji dla każdej macierzy",
      "Metoda potęgowa ma wyższy koszt kroku niż pełny rozkład QR",
      ""
    ],
    [
      "Jakie są główne cechy algorytmu QR?",
      [
        "Jest dobry, gdy szukamy pełnego widma (wszystkich wartości własnych)",
        "Wyznacza wszystkie wartości własne naraz (sprowadzając macierz do postaci trójkątnej górnej / diagonalnej)"
      ],
      "Znajduje wyłącznie jedną wartość własną o najmniejszym module",
      "Stosuje się go tylko do wektorów w przestrzeni trójwymiarowej",
      ""
    ]
  ]
};
