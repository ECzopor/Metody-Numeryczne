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
  ["zwiększa je."],
  "nie wpływa.",
  "zwiększa dla liczb dodatnich i zmniejsza dla ujemnych.",
  "zmniejsza je."
],
["Zbiory liczb dokładnie reprezentowanych w formacie zmiennoprzecinkowym (p bitów mantysy): jak mają się liczności w [1, 2) i w [2, 4)?", "Są takie same i równe 2^p", "W [2, 4) jest dwa razy więcej niż w [1, 2)", "W [1, 2) jest dwa razy więcej niż w [2, 4)", "Obie liczności są równe 2^(p+1)", "kolos 25/26, kartkówka 2024"],
["Błąd numeryczny ilorazu różnicowego (f(x+h)−f(x))/h jako przybliżenia pochodnej, w zależności od kroku h:", "Maleje, gdy zmniejszamy h do pewnej wartości minimalnej (okolice pierwiastka z dokładności maszynowej), a potem rośnie", "Jest tym mniejszy, im krótszy jest krok h", "Zależy od h w sposób nieregularny w całym zakresie h", "Nie zależy od długości kroku h", "kolos 25/26"],
["a ∈ [1, 2), b ∈ (−2, −1] są zmiennymi typu double, c = a + b. Zmienna c może mieć wartość (zaznacz wszystkie poprawne):", ["0,5", "ε", "0"], "ε/16", "", "", "kolos 25/26"],
["Wskaż prawdziwe zdanie o błędach numerycznych w zadaniu wyznaczania współczynników wielomianu.", "Różne algorytmy zastosowane do tego samego zadania mogą powodować różne błędy numeryczne", "Każdy algorytm dla stopnia n ≤ 4 da wynik z dokładnie takim samym błędem", "Na błąd numeryczny nie ma wpływu wybór algorytmu, jeżeli jest poprawny", "Wyniki obliczeń dla wielomianów stopnia n ≤ 4 są zawsze dokładne", "kolos 25/26"],
["Które z liczb są reprezentowane w formacie zmiennoprzecinkowym (float/double) bez błędu zaokrąglenia?", ["17,5", "3/8", "1,25"], "0,2", "", "", "kolos 25/26"],
["Oblicz błąd bezwzględny aproksymacji x = −6,6 za pomocą x′ = −6,65.", "0,05", "0,5", "0,0076", "0,15", "kartkówka 2024"],
["Oblicz błąd względny aproksymacji x = 9,4 za pomocą x′ = 8,9 (liczba z przedziału [0,1]).", "≈ 0,053", "0,5", "≈ 0,056", "0,0053", "kolos 22"],
["Błąd względny: wartość faktyczna 5,5, zmierzona 5. Ile wynosi błąd względny?", "≈ 0,09", "0,5", "≈ 0,1", "0,9", "kartkówka 2024"],
["W IEEE 754 float64 ma 11 bitów cechy i 52 bity mantysy. Które zdania byłyby prawdziwe, gdyby cecha miała 10 bitów, a mantysa 53?", ["Maksymalny błąd względny zaokrąglenia zmaleje 2 razy", "Średnica przedziału reprezentowanych wartości zmaleje 2⁵¹² razy"], "Maksymalny błąd względny zaokrąglenia wzrośnie 2 razy", "Dokładność maszynowa ε wzrośnie 2⁵³ razy", "", "kartkówka 2024"],
["Wszystkie liczby całkowite z przedziału P są reprezentowane w double bez błędu zaokrąglenia (implikacja). To zdanie jest prawdziwe, gdy P jest przedziałem (zaznacz wszystkie prawidłowe):", ["[0, 2⁵⁰]", "[−308, 308]"], "[0, 10³⁰⁸]", "[−1,7·10³⁰⁸, 1,7·10³⁰⁸]", "", "kolos 2024"],
["W reprezentacji zmiennoprzecinkowej zgodnej z IEEE 754 (zaznacz wszystkie prawdziwe):", ["występują dwa zera (dodatnie i ujemne)", "maksymalny błąd względny reprezentacji liczby jest stały", "można zapisać bez błędu wszystkie liczby całkowite z pewnego ograniczonego przedziału"], "jeden z bitów mantysy reprezentuje jej znak", "", "", "kolos 2024"],
["Jak wzrost wartości cechy wpływa na odległości między kolejnymi dokładnie reprezentowanymi liczbami?", "Zwiększa je", "Zmniejsza je", "Nie wpływa", "Zwiększa dla liczb dodatnich i zmniejsza dla ujemnych", "kolos 2024"]
],
"Iteracyjne metody rozwiązywania równań nieliniowych": [
["W którym przypadku metoda Newtona-Raphsona (stycznych) z pewnością zbiega do rozwiązania?", "Gdy funkcja jest liniowa.", "Gdy funkcja jest kombinacją liniową funkcji trygonometrycznych.", "Gdy funkcja jest różniczkowalna.", "Gdy funkcja jest kwadratowa."],
["Algorytm bisekcji, h = b − a to długość przedziału. Które zdania są prawdziwe?", ["Po 10 iteracjach długość najkrótszego wyznaczonego przedziału, w którym jest miejsce zerowe, jest równa h/2¹⁰", "Minimalny błąd bezwzględny, z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji, jest równy 0"], "Minimalny błąd bezwzględny, z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji, jest równy h/2", "Bisekcja zawsze zbiega kwadratowo", "", "kolos 25/26"],
["Funkcja nieciągła zmienia znak w punkcie nieciągłości q (f ≤ 0 dla x ≤ q, f > 0 dla x > q). Co z bisekcją?", "Jest zbieżna do punktu nieciągłości (przy odpowiednim wyborze przybliżeń początkowych)", "Nie może być stosowana dla funkcji nieciągłych", "Dla każdej funkcji nieciągłej nie jest zbieżna do miejsca zerowego", "Bez ograniczenia liczby iteracji zawsze wykonuje się nieskończenie wiele razy", "kolos 25/26"],
["Która z metod wymaga znajomości pochodnej funkcji?", "Metoda Newtona-Raphsona", "Metoda bisekcji", "Metoda siecznych", "Metoda punktu stałego", "kolos 25/26"],
["Dla dowolnej funkcji f (miejsce zerowe poza [−1, 1], wartości f z dokładnością 2 cyfr) która metoda zagwarantuje błąd względny < 10⁻⁸?", "Bisekcji (połowienia)", "Stycznych (Newtona-Raphsona)", "Regula falsi", "Żadna z wymienionych", "kartkówka 2024"],
["Który warunek w metodzie bisekcji zawsze uniemożliwia rozpoczęcie iteracji?", "f(a) i f(b) są tego samego znaku", "f(a) = 0", "b − a < tol", "f(a) < f(b)", "kartkówka 2024"],
["Metoda rozwiązywania równania, w której długość przedziału maleje do zera, gdy liczba iteracji dąży do nieskończoności, to metoda:", "bisekcji", "Newtona", "siecznych", "iteracji prostej", "kartkówka 2024"],
["Stosując różne metody iteracyjne otrzymano ciągi błędów. Który ciąg jest zbieżny z wykładnikiem 2?", "1.0, 1e-1, 1e-2, 1e-4, 1e-8, 1e-16, …", "1.0, 0.1, 0.01, 0.001, 0.0001, …", "1.0, 1e-2, 1e-4, 1e-6, 1e-8, 1e-10, …", "1.0, 0.5, 0.25, 0.125, 0.0625, …", "kolos 2024"],
["Które z poniższych warunków można wykorzystać jako kryteria stopu w metodach iteracyjnych (tol – tolerancja)?", ["|f(xₙ)| < tol", "|xₙ − xₙ₋₁| < tol", "liczba wykonanych iteracji przekracza zadaną wartość maksymalną"], "f(xₙ) < tol", "", "", "kolos 2024"],
["W którym przypadku metoda Newtona-Raphsona z pewnością zbiega do rozwiązania?", "Gdy funkcja jest liniowa", "Gdy funkcja jest ciągła", "Gdy funkcja jest kwadratowa", "Gdy funkcja jest różniczkowalna", "kolos 2024"]
],
"Rozwiązywanie nieosobliwych układów równań liniowych": [
[
  "Wektor x=[0, 1, 0]^T nie jest wektorem jednostkowym gdy przyjmiemy normę:",
  ["Dla każdej z wymienionych norm jest wektorem jednostkowym"],
  "|| ||_2",
  "|| ||_1",
  "|| ||_∞"
],
[
  "Czym charakteryzuje się każda macierz diagonalnie dominująca?",
  ["Wartość bezwzględna i-tego elementu głównej przekątnej jest większa od sumy wartości bezwzględnych pozostałych elementów i-tego wiersza."],
  "Jest macierzą dobrze uwarunkowaną.",
  "Jest symetryczna i dodatnio określona.",
  "Wartość i-tego elementu głównej przekątnej jest większa od sumy wartości pozostałych elementów i-tego wiersza."
],
[
  "Efekt Rungego to",
  ["Pogorszenie jakości interpolacji wielomianowej wraz ze wzrostem liczby węzłów."],
  "Pogorszenie jakości interpolacji wielomianowej wraz ze spadkiem liczby węzłów.",
  "Poprawa jakość interpolacji będąca efektem większej liczby węzłów (mamy więcej danych, więc możemy dokładniej interpolować daną funkcję).",
  "Zjawisko związane z działaniem metody Rungego-Kutty czwartego rzędu (ode45)."
],
[
  "Metody iteracyjne rozwiązywania układu równań liniowych Ax = b.",
  ["Wektor (b) nie ma wpływu na zbieżność iteracyjnych metod rozwiązywania układów równań (tj. wartości elementów wektora (b) nie mają wpływu na to, czy ciąg iteracyjny będzie / nie będzie zbieżny)."],
  "Punktem startowym nie może być wektor zerowy (wszystkie elementy wektora równe zero).",
  "O tym, czy ciąg iteracyjny będzie / nie będzie zbieżny decyduje wybór punktu startowego.",
  "Dla każdej wartości współczynnika relaksacji ω metoda relaksacyjna jest szybciej zbieżna niż metoda Jacobiego."
],
[
  "Oblicz wskaźnik/współczynnik uwarunkowania (cond(A)) poniższej macierzy. Wykorzystaj normę kolumnową (poniższa macierz ma wymiary 2 na 2, kolejne wiersze tekstu to kolejne wiersze macierzy). -6, 0 / 0, -4",
  "1.5", "10", "1", "-10"
],
[
  "Oblicz wskaźnik/współczynnik uwarunkowania (cond(A)) poniższej macierzy. Wykorzystaj normę kolumnową (poniższa macierz ma wymiary 2 na 2, kolejne wiersze tekstu to kolejne wiersze macierzy). 7, 0 / 0, 3.5",
  "2", "7", "-3,5", "10.5"
],
["Które z wymienionych wektorów są wektorami jednostkowymi, jeżeli w przestrzeni R2 przyjmujemy normę || ||∞?", ["Wektor o współrzędnych [1, -1].", "Wektor o współrzędnych [-1,0]."], "Wektor o współrzędnych [1.5, -0.5].", "Wektor o współrzędnych [0.6, 0.8]."],
["Podręcznikowym przykładem macierzy źle uwarunkowanej jest:", "Macierz Hilberta", "Macierz jednostkowa", "Macierz obrotu o kąt π/2", "Macierz Van der Waalsa", "kolos 25/26, kolos 2024"],
["Nie znamy dokładnego rozwiązania Ax = b. Obliczone numerycznie rozwiązanie to x̃. Jak sprawdzić, czy błąd Δ rozwiązania jest dostatecznie mały?", "Obliczyć iloczyn b̃ = Ax̃ oraz błąd Δ = ‖b̃ − b‖₂", "Rozwiązać układ drugi raz i obliczyć Δ = ‖x̃₂ − x̃‖₂", "Obliczyć Δ = ‖x̃ − b‖₂", "Obliczyć Δ = ‖x̃‖₂", "kolos 25/26"],
["W których algorytmach (metodach) NIE stosuje się kryterium stopu (sprawdzającego, czy liczba wykonanych iteracji nie przekracza zadanej wartości granicznej)?", ["W metodzie Gaussa (eliminacja Gaussa)", "W procesie ortogonalizacji Grama-Schmidta"], "W metodach SOR, np. Younga", "W algorytmie QR dla wartości własnych", "", "kolos 25/26"],
["Zaznacz zdania prawdziwe o wyborze elementu głównego (pivotingu).", ["Pivoting w i-tym etapie algorytmu Gaussa polega na takiej permutacji wierszy (lub kolumn) i, i+1, …, n, aby wartość bezwzględna elementu na przekątnej głównej była największa", "Celem pivotingu jest zmniejszenie błędu numerycznego rozwiązania nieosobliwego układu równań"], "Celem pivotingu jest zmniejszenie wskaźnika uwarunkowania macierzy", "Pivoting umożliwia znalezienie jednoznacznego rozwiązania osobliwego układu równań", "", "kolos 25/26, kartkówka 2024"],
["Ile razy wykonywany jest wybór elementu głównego podczas eliminacji Gaussa z pivotingiem (macierz n × n)?", "n − 1 razy", "n razy", "Tylko raz", "n² razy", "kartkówka 2024"],
["Dla każdej macierzy A_{n×n} o skończonych elementach:", "0 ≤ ‖A‖ < ∞", "1 ≤ ‖A‖ < ∞", "‖A‖∞ ≥ 1", "‖A‖₁ ≤ 1", "kolos 2024"],
["Rozwiązanie którego układu Ax = b wymaga najmniejszej liczby operacji arytmetycznych? Gdy A jest macierzą:", "diagonalną", "ortogonalną", "pełną (każdy element ≠ 0)", "trójkątną", "kolos 2024"],
["Wektor x = [1/4, √2/2, 1/4]ᵀ jest jednostkowy, gdy przyjmiemy normę:", "Dla żadnej z wymienionych norm nie jest jednostkowy", "‖ ‖∞", "‖ ‖₁", "‖ ‖₂", "kolos 2024"],
["Czym charakteryzuje się każda macierz diagonalnie dominująca?", "|aᵢᵢ| jest większe od sumy wartości bezwzględnych pozostałych elementów i-tego wiersza", "Jest symetryczna i dodatnio określona", "Jest dobrze uwarunkowana", "Jej wartości własne są wyłącznie dodatnie", "kolos 2024"],
["Które z metod/macierzy można wykorzystać w rozwiązywaniu układów równań liniowych (jako jeden lub więcej kroków algorytmu)?", ["Rozkład LU", "Rozkład QR", "Pseudoodwrotność Moore'a-Penrose'a"], "Metodę bisekcji", "", "", "kolos 2024"],
["Metody iteracyjne rozwiązywania Ax = b. Które zdania są prawdziwe?", ["Jeżeli dla danego układu metoda Jacobiego jest zbieżna, to metoda Gaussa-Seidla też jest zbieżna", "Wartości elementów wektora b nie mają wpływu na to, czy ciąg iteracyjny będzie zbieżny"], "O zbieżności decyduje wybór punktu startowego", "Dla każdego ω metoda relaksacyjna jest szybciej zbieżna niż Jacobiego", "", "kolos 2024"],
["Jaką macierz musimy mieć, aby otrzymać rozwiązanie algorytmem podstawiania wstecz?", "Trójkątną (górną)", "Diagonalną", "Symetryczną", "Ortogonalną", "kartkówka 2024"],
["Dla macierzy m × n wzór ‖A‖ = max_{i=1..m} Σⱼ |aᵢⱼ| opisuje normę:", "∞", "1", "2", "0", "kolos 22"],
["Co to jest uwarunkowanie zadania (problemu)?", "Wrażliwość rozwiązania zadania na małe zmiany (zaburzenia) danych wejściowych. Zadanie jest źle uwarunkowane, gdy małe zmiany danych dają duże zmiany wyniku", "Własność użytego algorytmu: błędy nie narastają gwałtownie w trakcie obliczeń", "Liczba bitów mantysy, z którą wykonujemy obliczenia", "Różnica między rozwiązaniem dokładnym a rozwiązaniem otrzymanym numerycznie"],
["Które z poniższych są przykładami zadań (macierzy) źle uwarunkowanych?", ["Macierz Hilberta", "Macierz Vandermonde'a dużego rozmiaru (np. 15×15 dla węzłów 1, …, 15)"], "Macierz jednostkowa", "Macierz ortogonalna"],
["Co to jest stabilność (numeryczna)?", "Własność algorytmu: nie powoduje gwałtownego narastania błędów w trakcie obliczeń", "Własność zadania: małe zmiany danych dają małe zmiany wyniku", "Własność macierzy: wszystkie jej wartości własne są dodatnie", "Własność komputera: dokładność maszynowa jest mniejsza niż 10⁻¹⁶"],
["Jak wygląda norma 1 wektora x ∈ ℝⁿ?", "‖x‖₁ = Σᵢ |xᵢ|", "‖x‖₁ = maxᵢ |xᵢ|", "‖x‖₁ = √(Σᵢ xᵢ²)", "‖x‖₁ = Σᵢ xᵢ (bez wartości bezwzględnych)"],
["Jak wygląda norma 2 (euklidesowa) wektora x ∈ ℝⁿ?", "‖x‖₂ = √(Σᵢ xᵢ²)", "‖x‖₂ = Σᵢ |xᵢ|", "‖x‖₂ = Σᵢ xᵢ²", "‖x‖₂ = maxᵢ |xᵢ|"],
["Jak wygląda norma ∞ wektora x ∈ ℝⁿ?", "‖x‖∞ = maxᵢ |xᵢ|", "‖x‖∞ = Σᵢ |xᵢ|", "‖x‖∞ = √(Σᵢ xᵢ²)", "‖x‖∞ = minᵢ |xᵢ|"],
["Jak definiuje się normę macierzy A indukowaną przez normę wektorową?", "‖A‖ₚ = max po x ≠ 0 z ‖Ax‖ₚ / ‖x‖ₚ", "‖A‖ₚ = min po x ≠ 0 z ‖Ax‖ₚ / ‖x‖ₚ", "‖A‖ₚ = ‖Ax‖ₚ · ‖x‖ₚ", "‖A‖ₚ = Σᵢ aᵢᵢ"],
["Czym jest norma p = 1 macierzy?", "Maksimum z sum modułów elementów po kolumnach", "Maksimum z sum modułów elementów po wierszach", "Sumą modułów wszystkich elementów macierzy", "Pierwiastkiem z największej wartości własnej macierzy AᵀA"],
["Czym jest norma p = ∞ macierzy?", "Maksimum z sum modułów elementów po wierszach", "Maksimum z sum modułów elementów po kolumnach", "Największym co do modułu elementem macierzy", "Sumą modułów elementów przekątnej"],
["Czym jest norma p = 2 (spektralna) macierzy?", "Pierwiastkiem z największej wartości własnej macierzy AᵀA (największą wartością singularną)", "Maksimum z sum modułów elementów po wierszach", "Maksimum z sum modułów elementów po kolumnach", "Pierwiastkiem ze śladu macierzy AᵀA"],
["Czym jest norma Frobeniusa macierzy A?", "Pierwiastkiem ze śladu macierzy AᵀA, czyli √(Σ|aᵢⱼ|²)", "Pierwiastkiem z największej wartości własnej macierzy AᵀA", "Sumą wartości singularnych macierzy A", "Śladem macierzy A"],
["Czym jest norma spektralna macierzy A?", "Pierwiastkiem z największej wartości własnej macierzy AᵀA", "Sumą wartości własnych macierzy AᵀA", "Największą wartością własną macierzy A", "Pierwiastkiem ze śladu macierzy AᵀA"],
["Co to jest ślad macierzy?", "Suma elementów na przekątnej głównej", "Suma wszystkich elementów macierzy", "Iloczyn elementów na przekątnej głównej", "Największy element na przekątnej głównej"],
["Co to jest widmo macierzy?", "Zbiór wartości własnych macierzy", "Zbiór wektorów własnych macierzy", "Zbiór elementów przekątnej macierzy", "Rząd macierzy"],
["Czym jest norma nuklearna macierzy A?", "Sumą wartości singularnych macierzy A (pierwiastków z wartości własnych AᵀA)", "Największą wartością singularną macierzy A", "Pierwiastkiem z sumy kwadratów elementów macierzy", "Sumą elementów przekątnej macierzy A"],
["Co określa wskaźnik uwarunkowania macierzy A?", "Maksymalne możliwe powiększenie błędu względnego rozwiązania Ax = b względem błędu względnego wektora b", "Wartość wyznacznika macierzy A", "Liczbę iteracji potrzebnych do zbieżności metody Jacobiego", "Liczbę niezerowych elementów macierzy A"],
["Jaki jest wzór na wskaźnik uwarunkowania macierzy A?", "cond(A) = ‖A‖ · ‖A⁻¹‖", "cond(A) = ‖A‖ + ‖A⁻¹‖", "cond(A) = ‖A‖ / ‖A⁻¹‖", "cond(A) = det(A) · ‖A‖"],
["Jaka jest najmniejsza możliwa wartość wskaźnika uwarunkowania macierzy nieosobliwej?", "1", "0", "Dokładność maszynowa ε ≈ 2,22·10⁻¹⁶", "Nie ma dolnego ograniczenia"],
["Czym jest residuum (wektor reszt) przybliżonego rozwiązania x̃ układu Ax = b?", "r = b − A·x̃", "r = x̃ − x (różnica z rozwiązaniem dokładnym)", "r = A·x̃ + b", "r = A⁻¹·b − x̃"],
["Co można zrobić, aby uzyskać mniejszy błąd rozwiązania układu Ax = b?", ["Przeskalować układ: D₁AD₂y = D₁b (D₁, D₂ diagonalne)", "Iteracyjnie poprawić rozwiązanie: r = b − Ax̃, rozwiązać Ah = r, podstawić x̃ := x̃ + h"], "Zastąpić układ układem AᵀAx = Aᵀb", "Pomnożyć tylko wektor b przez dużą stałą"],
["Czym jest macierz wyważona wierszami?", "Macierz, w której suma modułów elementów w każdym wierszu jest taka sama", "Macierz, w której wszystkie elementy przekątnej są równe", "Macierz, w której suma elementów każdej kolumny wynosi zero", "Macierz symetryczna o równych wartościach własnych"],
["Które z poniższych są podstawowymi metodami ITERACYJNEGO rozwiązywania nieosobliwego układu równań liniowych?", ["Metoda Jacobiego", "Metoda Gaussa-Seidla", "Metody SOR"], "Rozkład LU"],
["Które z poniższych są podstawowymi metodami BEZPOŚREDNIEGO rozwiązywania nieosobliwego układu równań liniowych?", ["Metoda eliminacji Gaussa", "Wykorzystanie rozkładów macierzy (np. LU)"], "Metoda Jacobiego", "Metody SOR"],
["Na czym polegają metody iteracyjne rozwiązywania układu Ax = b?", "Na generowaniu ciągu przybliżeń x⁽ᵏ⁺¹⁾ = Tx⁽ᵏ⁾ + c (iteracja prosta, metoda punktu stałego) zbieżnego do rozwiązania", "Na sprowadzeniu macierzy A do postaci trójkątnej i podstawianiu wstecz", "Na wyznaczeniu macierzy odwrotnej A⁻¹ i obliczeniu x = A⁻¹b", "Na rozkładzie macierzy A na iloczyn macierzy ortogonalnej i trójkątnej"],
["Jaka jest złożoność obliczeniowa algorytmu eliminacji Gaussa dla macierzy n × n?", "O(n³): eliminacja ok. n³/3, podstawianie wsteczne ok. n²/2 par operacji mnożenia i dodawania", "O(n²), bo dominuje podstawianie wsteczne", "O(n⁴)", "O(n!)"],
["Jaka jest zaleta wyboru elementu głównego (pivotingu) w algorytmie eliminacji Gaussa?", "Poprawia stabilność algorytmu (unikamy dzielenia przez zero i przez bardzo małe liczby)", "Zmniejsza koszt eliminacji z O(n³) do O(n²)", "Zmniejsza wskaźnik uwarunkowania macierzy A", "Pozwala jednoznacznie rozwiązać układ osobliwy"],
["Jaki jest warunek (wystarczający) zbieżności iteracyjnego algorytmu x⁽ᵏ⁺¹⁾ = Tx⁽ᵏ⁾ + c?", "Dowolna norma macierzy iteracji spełnia ‖T‖ < 1 (zbieżność nie zależy od punktu startowego)", "‖A‖ < 1 dla macierzy układu", "‖T‖ > 1 w jakiejkolwiek normie", "Zbieżność zależy od wyboru punktu startowego x⁽⁰⁾"],
["Jak wygląda macierz iteracji metody Gaussa-Seidla (A = L + D + U)?", "T = −(L + D)⁻¹U", "T = −D⁻¹(L + U)", "T = −(U + D)⁻¹L", "T = (L + D)⁻¹U"],
["Jeżeli metoda Jacobiego jest zbieżna, to (twierdzenie Steina-Rosenberga):", "metoda Gaussa-Seidla też jest zbieżna, i to szybciej", "metoda Gaussa-Seidla może być rozbieżna", "metoda Gaussa-Seidla jest zbieżna, ale wolniej", "nie można nic powiedzieć o zbieżności metody Gaussa-Seidla"],
["W metodzie Gaussa-Seidla do obliczenia xᵢ⁽ᵏ⁺¹⁾ używa się:", "nowych wartości xⱼ⁽ᵏ⁺¹⁾ dla j < i (już obliczonych w bieżącej iteracji) oraz starych xⱼ⁽ᵏ⁾ dla j > i", "wyłącznie starych wartości z poprzedniej iteracji", "wyłącznie wartości z bieżącej iteracji, także xᵢ⁽ᵏ⁺¹⁾ po prawej stronie", "średniej z wartości z dwóch ostatnich iteracji"],
["W metodzie Jacobiego do wyznaczenia nowych składowych x⁽ᵏ⁺¹⁾ używa się:", "wyłącznie starych wartości z poprzedniej iteracji x⁽ᵏ⁾", "nowych wartości xⱼ⁽ᵏ⁺¹⁾ dla j < i oraz starych dla j > i", "wyłącznie wartości z bieżącej iteracji", "wartości z pierwszej iteracji x⁽¹⁾"],
["Na czym polega metoda SOR?", "Przybliżenie x⁽ᵏ⁺¹⁾ jest sumą ważoną (parametr ω) przybliżenia z metody Gaussa-Seidla i poprzedniego przybliżenia x⁽ᵏ⁾", "Na eliminacji Gaussa z wyborem elementu głównego zależnym od parametru ω", "Na rozkładzie macierzy A na iloczyn LU z parametrem ω", "Na uśrednianiu wyników metody Jacobiego i metody bisekcji"],
["Macierz A ma cond(A) = 10⁶, a względne zaburzenie wektora b wynosi ‖δb‖/‖b‖ = 10⁻⁸. Jakie jest maksymalne możliwe względne zaburzenie rozwiązania ‖δx‖/‖x‖?", "10⁻²", "10⁻¹⁴", "10⁻⁸", "10⁶"],
["Ile wynosi norma ‖A‖₁ macierzy A = [[1, −2], [3, 4]]?", "6", "4", "7", "10"],
["Dana jest macierz P = [[4,1,−1,0],[1,3,−1,0],[−1,−1,5,2],[0,0,2,4]]. Które stwierdzenie jest prawdziwe?", "P jest ściśle przekątniowo dominująca, więc metody Jacobiego i Gaussa-Seidla są zbieżne dla dowolnego x⁽⁰⁾", "P nie jest dominująca, bo w wierszu 3 suma modułów poza przekątną jest większa od 5", "P jest dominująca, ale zbieżność gwarantuje tylko metoda Jacobiego", "Zbieżność metod iteracyjnych dla P zależy od wyboru punktu startowego"],
["Zgodnie z twierdzeniem Kahana, dla jakich wartości parametru relaksacji ω metoda SOR może być zbieżna (aᵢᵢ ≠ 0)?", "0 < ω < 2", "ω > 1", "0 < ω < 1", "dla dowolnego ω ∈ ℝ"],
["Rozwiązujesz układ Hx = b z macierzą Hilberta 15×15 (cond rzędu 10¹⁷), raz przez numpy.linalg.solve, raz przez inv(H) @ b. Co jest najtrafniejszym wnioskiem?", "solve jest tańsze i zwykle dokładniejsze, ale przy tak dużym cond oba wyniki mogą być obarczone ogromnym błędem", "inv(H) @ b jest zawsze dokładniejsze, bo macierz odwrotna jest liczona wprost", "Oba dają dokładne wyniki, bo normy macierzy Hilberta są małe", "solve nie działa dla macierzy źle uwarunkowanych"],
["Na czym polega iteracyjne poprawianie rozwiązania x̃⁽ᵏ⁾ układu Ax = b?", "Obliczamy resztę r = b − Ax̃⁽ᵏ⁾, rozwiązujemy Ah = r i dodajemy poprawkę: x̃⁽ᵏ⁺¹⁾ = x̃⁽ᵏ⁾ + h", "Obliczamy resztę r = b − Ax̃⁽ᵏ⁾ i podstawiamy x̃⁽ᵏ⁺¹⁾ = r", "Mnożymy rozwiązanie x̃⁽ᵏ⁾ przez wskaźnik uwarunkowania cond(A)", "Rozwiązujemy Ah = x̃⁽ᵏ⁾ i odejmujemy h od b"],
["Dla macierzy m × n wzór ‖A‖ = max_{j=1..n} Σᵢ |aᵢⱼ| opisuje normę:", "1", "∞", "2", "0", "kartkówka 2026"]
],
"Interpolacja": [
[
  "Węzły interpolacji. Zaznacz zdania prawdziwe. Wybierz wszystkie poprawne:",
  ["Węzły interpolacji mają wartości takie, aby było możliwe uporządkowanie x_0 < x_1 < ... < x_n.", "Odległości między sąsiednimi węzłami w sześciennej interpolacji sklejanej nie muszą być takie same."],
  "Wartości węzłów są dozwolone, jeżeli spełniają warunek x_0 <= x_1 <= ... <= x_n.",
  "Każdy z n-1 węzłów x_1, x_2, ..., x_{n-1} leżących wewnątrz przedziału interpolacji [x_0, x_n] może mieć dowolną wartość z przedziału otwartego (x_0, x_n)."
],
["Ile wielomianów stopnia co najwyżej n−1 przechodzi przez n punktów o różnych węzłach xᵢ?", "Dokładnie jeden", "Żaden", "Nieskończenie wiele", "Dokładnie n"],
["Jaki wymiar ma macierz Vandermonde'a przy interpolacji w 5 węzłach?", "5 × 5", "4 × 5", "5 × 4", "6 × 6"],
["Co można powiedzieć o macierzy Vandermonde'a dla dużych n?", "Jest źle uwarunkowana: wskaźnik uwarunkowania szybko rośnie", "Jest zawsze dobrze uwarunkowana, bo jest kwadratowa", "Jest diagonalnie dominująca", "Jest zawsze macierzą jednostkową"],
["Co jest potrzebne, aby wykorzystać wzór na błąd interpolacji Lagrange'a f(x) − Lₙ(x) = f⁽ⁿ⁺¹⁾(c)/(n+1)! · Π(x − xᵢ)?", "Oszacowanie (n+1)-szej pochodnej f w przedziale oraz wartości iloczynu Π(x − xᵢ)", "Tylko wartości f w węzłach", "Wyznacznik macierzy Vandermonde'a", "Znajomość drugiej pochodnej f na krańcach przedziału"],
["Na czym polega efekt Rungego?", "Dodawanie równoodległych węzłów może pogorszyć interpolację, zwłaszcza na krańcach przedziału", "Błąd interpolacji zawsze maleje wraz z liczbą węzłów", "Funkcje sklejane przestają być ciągłe", "Macierz Vandermonde'a staje się osobliwa"],
["Jak można zmniejszyć efekt Rungego?", "Użyć węzłów Czebyszewa (zagęszczonych przy krańcach przedziału)", "Zmniejszyć liczbę węzłów do 2", "Użyć macierzy Hilberta", "Zwiększyć dokładność obliczeń wskaźnika uwarunkowania"],
["Funkcje φ₀,…,φₙ₋₁ tworzą bazę liniowo niezależną. Co z tego wynika dla interpolacji Φ(x) = Σ aᵢφᵢ(x)?", "Współczynniki aᵢ wyznacza się z układu n równań liniowych, a φᵢ mogą zależeć od x nieliniowo", "Funkcje φᵢ muszą być liniowe względem x", "Współczynniki trzeba wyznaczać metodami nieliniowymi", "Interpolacja jest wtedy niejednoznaczna"],
["Sześcienna funkcja sklejana na n podprzedziałach ma 4n współczynników. Ile warunków dają zgodność wartości w węzłach oraz ciągłość 1. i 2. pochodnej?", "4n − 2", "4n", "2n", "4n + 2"],
["Który zestaw dodatkowych warunków odpowiada naturalnej (otwartej) funkcji sklejanej?", "S″(x₀) = S″(xₙ) = 0", "S′(x₀) = f′(x₀) oraz S′(xₙ) = f′(xₙ)", "S‴₀(x₁) = S‴₁(x₁) oraz S‴ₙ₋₂(xₙ₋₁) = S‴ₙ₋₁(xₙ₋₁)", "S(x₀) = S(xₙ) = 0"],
["Jakie znaczenie praktyczne ma diagonalna dominacja macierzy H w algorytmie wyznaczania współczynników funkcji sklejanej?", "Układ Hc = b ma jednoznaczne rozwiązanie i można go stabilnie rozwiązać (np. metodami iteracyjnymi, bez problemów z pivotingiem)", "Macierz H jest wtedy macierzą jednostkową", "Układ ma zawsze nieskończenie wiele rozwiązań", "Funkcja sklejana staje się wielomianem Lagrange'a"],
["Od czego zależy oszacowanie błędu sześciennej interpolacji sklejanej |S(x) − f(x)| ≤ 5·M₂·maxᵢ hᵢ² ?", "Od max |f″(x)| oraz od największego kwadratu odległości między sąsiednimi węzłami", "Od max |f‴(x)| i liczby węzłów", "Wyłącznie od wskaźnika uwarunkowania macierzy H", "Od f(x₀) i f(xₙ)"],
["Zadanie 3 z labu: interpolacja 1/(25x²+1) wielomianem Lagrange'a w 21 równoodległych węzłach na [−5, 5]. Czego należy się spodziewać?", "Silnych oscylacji wielomianu przy krańcach przedziału", "Bardzo dokładnego dopasowania na całym przedziale", "Wielomianu stopnia 2", "Funkcji stałej"],
["Funkcja f(x) = 1/(1+x²) jest interpolowana wielomianem Lagrange'a. Co się dzieje, gdy zwiększamy liczbę równoodległych węzłów na stałym przedziale, np. [−5, 5]?", "Błąd na krańcach przedziału zaczyna rosnąć", "Błąd maleje równomiernie na całym przedziale", "Wielomian staje się funkcją liniową", "Błąd pozostaje dokładnie taki sam"],
["Funkcja sklejana sześcienna ma 6 węzłów x₀,…,x₅ (czyli n = 5 podprzedziałów). Ile ma współczynników i ile warunków trzeba dodać do 4n − 2, żeby była jednoznaczna?", "20 współczynników, 2 dodatkowe warunki", "24 współczynniki, 2 dodatkowe warunki", "20 współczynników, 4 dodatkowe warunki", "18 współczynników, 0 dodatkowych warunków"],
["Funkcja f ma max|f″| = 2 na przedziale, a największy odstęp między węzłami wynosi h = 0,1. Jakie oszacowanie błędu sześciennej interpolacji sklejanej daje wzór 5·M₂·max hᵢ² ?", "0,1", "0,01", "1", "0,5"],
["Ile wynosi stopień wielomianu zwróconego przez scipy.interpolate.lagrange dla 21 węzłów (jak w zadaniu 3 z labu)?", "20", "21", "22", "10"],
["Dla węzłów x = 0, 2, 3 (3 węzły) jak wygląda wiersz macierzy Vandermonde'a odpowiadający węzłowi x = 2?", "[1, 2, 4]", "[1, 2, 3]", "[2, 4, 8]", "[1, 4, 8]"],
["Dane do interpolacji: n+1 par współrzędnych {xᵢ, yᵢ}. Muszą być spełnione warunki (zaznacz wszystkie):", ["x₀ < x₁ < … < xₙ", "jeżeli wynik interpolacji ma być jednoznaczny i funkcją interpolującą ma być wielomian, to jego stopień musi być nie większy niż n"], "yᵢ ≠ yⱼ dla i ≠ j", "x₀ ≤ x₁ ≤ … ≤ xₙ", "", "kolos 25/26"],
["Wielomian interpolacyjny Lagrange'a przez n+1 węzłów. Które zdania są prawdziwe?", ["Istnieje nieskończenie wiele wielomianów stopnia m > n spełniających wszystkie warunki zgodności", "Jeżeli wielomian stopnia m < n spełnia wszystkie warunki zgodności, to jest on wielomianem interpolacyjnym Lagrange'a"], "Błąd interpolacji jest miarą niespełnienia warunków zgodności w węzłach", "Numerycznie obliczone współczynniki wielomianu spełniają warunki zgodności dokładnie", "", "kolos 25/26"],
["Sposobem na zminimalizowanie efektu Rungego w interpolacji danych (xᵢ, yᵢ) jest:", "Ustawienie węzłów tak, aby xᵢ były zerami wielomianu Czebyszewa", "Zwiększenie liczby węzłów", "Zastosowanie wielomianu interpolacyjnego Lagrange'a", "Rozmieszczenie węzłów równomiernie", "kolos 2023 B"],
["Interpolacja tych samych danych wielomianem Lagrange'a i wielomianem tego samego stopnia z bazy standardowej:", "daje ten sam wynik", "daje różne wyniki, dokładniejszy jest Lagrange'a", "daje różne wyniki, dokładniejszy jest wielomian z bazy standardowej", "daje różne wyniki, ale oba różne od wielomianu Newtona", "kolos 2023 A"],
["Efekt Rungego to:", "pogorszenie jakości interpolacji wielomianowej wraz ze wzrostem liczby węzłów", "pogorszenie jakości interpolacji wraz ze spadkiem liczby węzłów", "zjawisko związane z działaniem metody Rungego-Kutty czwartego rzędu", "poprawa jakości interpolacji będąca efektem większej liczby węzłów", "kolos 2023 A"],
["Czy wśród danych dla interpolacji lub aproksymacji może być kilka punktów o tej samej wartości x?", "Może, ale tylko w przypadku aproksymacji", "Może w obu przypadkach", "Nie może w żadnym przypadku", "Może, ale tylko w przypadku interpolacji", "kolos 2023 B, kolos 25/26"],
["Interpolacja. Zaznacz zdania prawdziwe.", ["Spełnienie warunku zgodności jest wymagane w każdej interpolacji.", "Warunek zgodności oznacza wymaganie równości wartości funkcji interpolowanej i interpolującej w każdym węźle interpolacji."], "W sześciennej interpolacji sklejanej spełnienie warunku zgodności nie jest wymagane.", "W interpolacji Lagrange'a warunek zgodności może być zastąpiony warunkiem stopnia.", "", "kartkówka 2026"]
],
"Rozkład QR i LU": [
[
  "Ortogonalizacja metodą odbić zwierciadlanych Householdera. Zaznacz prawdziwe zdania odnoszące się do tej metody.",
  ["Odbicia zwierciadlane Householdera są odbiciami względem odpowiednich wersorów układu współrzędnych.", "Unika niebezpieczeństwa utraty cyfr znaczących w operacji dodawania lub odejmowania", "Jest numerycznie stabilna."],
  "Umożliwia paralelizację - równoległe zerowanie elementów kilku kolumn macierzy."
],
[
  "Zaznacz prawdziwe zdania odnoszące się do stabilności procesu ortogonalizacji.",
  ["Algorytm ortogonalizacji Householdera jest numerycznie stabilny dla dowolnych danych."],
  "Stabilność algorytmu ortogonalizacji Householdera osiąga się przez wykonanie w każdej iteracji dwóch odbić zwierciadlanych względem tej samej hiperpłaszczyzny.",
  "Algorytm ortogonalizacji Grama-Schmidta jest numerycznie stabilny dla dowolnych danych.",
  "W każdej iteracji procesu Grama-Schmidta odbicie zwierciadlane kolejnego wektora jest wykonywane względem hiperpłaszczyzny prostopadłej do tego wektora."
],
[
  "Zaznacz macierze ortogonalne",
  ["macierz permutacji tj, macierz kwadratowa n x n, w której każdy wiersz ma dokładnie 1 element równy 1 i jednocześnie każda kolumna ma dokładnie jeden element równy 1. Pozostałe elementy macierzy są zerami. Dla n = 4 np. [[0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1]]", "kosinus alpha, minus sinus alpha / sinus alpha, kosinus alpha dla dowolnego kąta alpha"],
  "alfa, minus alfa / alfa, alfa dla dowolnego kąta alfa",
  "kosinus kwadrat alfa, minus sinus kwadrat alfa / sinus kwadrat alfa, kosinus kwadrat alfa dla dowolnego kąta alfa"
],
[
  "Które z poniższych stwierdzeń opisują własności macierzy ortogonalnej?",
  ["Transpozycja macierzy ortogonalnej jest równa jej macierzy odwrotnej.", "Każda kolumna macierzy jest liniowo niezależna od pozostałych.", "Iloczyn skalarny dwóch różnych wierszy macierzy jest równy zero."],
  "Iloczyn macierzy z jej transpozycją daje macierz zerową."
],
["Jaki jest koszt ponownego rozwiązania układu Ax = b z tą samą macierzą A (inne b), gdy rozkład LU jest już wyznaczony?", "O(n²): wystarczy podstawianie w przód (Ly = b) i wstecz (Ux = y)", "O(n³)", "O(n)", "O(n log n)"],
["Jaka jest zależność między Lᵢ⁻ oraz Lᵢ⁺?", "Są swoimi odwrotnościami", "Są sobie równe", "Są swoimi transpozycjami", "Nie ma między nimi zależności"],
["Czym różnią się wersje rozkładu LU: Doolittle'a i Crouta?", "Doolittle: l_kk = 1; Crout: u_kk = 1", "Doolittle: u_kk = 1; Crout: l_kk = 1", "Doolittle jest dla macierzy dodatnio określonych, Crout dla dowolnych", "Doolittle wymaga macierzy symetrycznej, Crout nie"],
["Które zdanie o rozkładzie Cholesky'ego A = LLᵀ jest prawdziwe?", "Wymaga macierzy symetrycznej, dodatnio określonej, a jego koszt jest ok. dwa razy mniejszy niż w LU", "Wymaga tylko symetrii, a koszt jest taki sam jak w LU", "Działa dla każdej macierzy nieosobliwej i kosztuje dwa razy więcej niż LU", "Daje rozkład A = LU z jedynkami na przekątnej L"],
["Na czym polega różnica między klasycznym a zmodyfikowanym procesem Grama-Schmidta?", "Zmodyfikowany odejmuje rzuty „pozostałości” wektora po odjęciu już obliczonych rzutów, co poprawia stabilność bez wzrostu kosztu", "Zmodyfikowany wykonuje normalizację dopiero na końcu", "Zmodyfikowany jest szybszy o rząd wielkości kosztem dokładności", "Różnią się tylko nazwą, wyniki są identyczne"],
["Macierz odbicia Householdera ma postać H = I − 2uuᵀ (‖u‖ = 1). Jaka jest jej własność?", "Jest symetryczna i ortogonalna, a H² = I", "Jest symetryczna, ale nie ortogonalna, a H² = 2I", "Jest antysymetryczna, a H² = −I", "Jest trójkątna górna i osobliwa"],
["Dlaczego w metodzie Householdera warto wybierać znak w v = a₁ ± ‖a₁‖₂e₁ tak, by uniknąć odejmowania bliskich liczb?", "Aby uniknąć utraty cyfr znaczących w v, która przenosiłaby się na u, H i kolejne etapy, grożąc niestabilnością", "Aby H było macierzą trójkątną", "Aby zmniejszyć koszt z O(n³) do O(n²)", "Aby v miało zawsze długość 1"],
["Ile różnych rozkładów QR ma rzeczywista macierz A n×n o pełnym rzędzie i jak uzyskuje się jednoznaczność?", "2ⁿ różnych par; jednoznaczność przez wymóg dodatnich elementów na przekątnej R", "Dokładnie jeden, bo Q jest ortogonalna", "n! różnych par; jednoznaczność przez wymóg symetrii Q", "Nieskończenie wiele; jednoznaczność przez wymóg diagonalnej R"],
["Podaj przykłady macierzy ortogonalnych.", "Diagonalne (po normalizacji, w tym jednostkowa), macierze permutacji i macierze obrotów", "Macierze trójkątne górne o dodatniej przekątnej", "Macierze Hilberta i Vandermonde'a", "Dowolne macierze symetryczne"],
["Jaka jest macierz R w rozkładzie QR?", "Trójkątna górna", "Trójkątna dolna", "Ortogonalna", "Diagonalna"],
["Funkcja scipy.linalg.lu zwraca (P, L, U) takie, że A = P·L·U. Jak poprawnie rozwiązać Ax = b?", "Ly = Pᵀb, Ux = y", "Ly = Pb, Ux = y", "Ux = Pᵀb, Ly = x", "Ly = b, Ux = Py"],
["Współczynnik uwarunkowania macierzy Hilberta 15×15 jest ogromny. Co to oznacza?", "Macierz jest bardzo źle uwarunkowana: drobne zaburzenia danych lub błędy zaokrągleń mogą dawać duże błędy rozwiązania, nawet przy stabilnej metodzie", "Macierz jest osobliwa i nie ma rozwiązania", "Macierz jest ortogonalna, więc rozwiązanie jest dokładne", "Metody LU nie mogą być użyte"],
["Dla a₁ = [3, 4]ᵀ odbicie Householdera wykonujesz tak, by uniknąć odejmowania bliskich liczb (v = a₁ + sign(a₁₁)‖a₁‖₂e₁). Jaki jest wektor v i do czego trafia a₁?", "v = [8, 4]ᵀ, Ha₁ = −5e₁", "v = [−2, 4]ᵀ, Ha₁ = 5e₁", "v = [8, 4]ᵀ, Ha₁ = 5e₁", "v = [3, 4]ᵀ, Ha₁ = −5e₁"],
["Proces Grama-Schmidta dla v₁ = [1, 1]ᵀ, v₂ = [1, 0]ᵀ. Ile wynosi u₂ (przed normalizacją)?", "[0,5; −0,5]ᵀ", "[1; −1]ᵀ", "[0,5; 0,5]ᵀ", "[1; 0]ᵀ"],
["Dlaczego macierz R w rozkładzie QR z procesu Grama-Schmidta jest trójkątna górna?", "Bo kolumna aⱼ jest kombinacją liniową tylko e₁, …, eⱼ, więc ⟨aⱼ, eᵢ⟩ = 0 dla i > j", "Bo wektory eᵢ są ortogonalne, więc R musi być diagonalna", "Bo Q jest trójkątna dolna", "Bo R powstaje z odbić Householdera"],
["W metodzie Householdera używa się macierzy klatkowych H′ₖ = [[Iₖ₋₁, 0], [0, Hₖ]]. Po co?", "Aby Hₖ działało tylko w podprzestrzeni o mniejszym wymiarze, a macierz H′ₖ miała rozmiar n×n i nie psuła już wyzerowanych kolumn", "Aby przyspieszyć mnożenie macierzy kosztem dokładności", "Aby Hₖ było symetryczne", "Aby macierz Q była trójkątna"],
["Jak poprawnie rozwiązać Ly = Pᵀb z macierzą L trójkątną dolną za pomocą scipy.linalg.solve_triangular?", "solve_triangular(L, P.T @ b, lower=True)", "solve_triangular(L, P @ b, lower=True)", "solve_triangular(L, P.T @ b)  # domyślnie lower=False", "solve_triangular(P.T @ b, L, lower=True)"],
["Po przekształceniu (metodą rozkładu QR) układu Ax = b do postaci QRx = b, aby wyznaczyć rozwiązanie x, wystarczy (zaznacz wszystkie poprawne):", ["pomnożyć obie strony lewostronnie przez Qᵀ, a następnie metodą podstawiania wstecz rozwiązać powstały układ Rx = Qᵀb", "rozwiązać układ Qy = b, a później metodą podstawiania wstecz rozwiązać układ z macierzą trójkątną Rx = y"], "wykonać tylko podstawianie wstecz", "wykonać dwa etapy: podstawianie wstecz, a później podstawianie w przód", "", "kolos 25/26, kartkówka 2024"],
["Zmodyfikowany proces ortogonalizacji Grama-Schmidta:", "ma na celu zmniejszenie błędu numerycznego wyniku ortogonalizacji", "rozszerza proces na macierze zespolone", "ma na celu zmniejszenie kosztu obliczeniowego", "polega na wstępnej permutacji kolumn macierzy", "kolos 25/26"],
["Rozkład Cholesky'ego istnieje dla wszystkich (zaznacz wszystkie poprawne):", ["macierzy symetrycznych i dodatnio określonych", "macierzy postaci AᵀA, gdzie A jest macierzą nieosobliwą", "macierzy postaci AAᵀ, gdzie A jest macierzą nieosobliwą"], "macierzy trójkątnych dolnych", "", "", "kolos 25/26, kartkówka 2024, kolos 2024"],
["W metodzie Householdera możliwy jest wybór jednego z dwóch różnych odbić zwierciadlanych. Które zdanie jest prawdziwe?", "Wybór jednego z nich gwarantuje uniknięcie utraty cyfr znaczących przy różnicy wektorów odbijanego i odbitego", "Obrazy tych dwóch odbić różnią się tylko zwrotem", "Wybór jednego z nich gwarantuje uniknięcie odejmowania wektorów", "Obydwa odbicia pierwszego wektora są odbiciami względem tej samej hiperpłaszczyzny", "kolos 25/26"],
["Stabilność numeryczna procesu ortogonalizacji:", "Metoda Householdera jest numerycznie stabilna, a klasyczny Gram-Schmidt nie", "Klasyczny Gram-Schmidt jest stabilny, a Householder nie", "Obie metody są zawsze niestabilne", "Obie metody są zawsze stabilne", "kartkówka 2024, kolos 2024"],
["Zaznacz macierze ortogonalne (rozumiane jako ortonormalne).", ["[[1, 0], [0, −1]]", "[[0, 1], [1, 0]]", "[[1, 0], [0, 1]]"], "[[1, 1], [1, −1]]", "", "", "kolos 25/26, kartkówka 2024"],
["Rozkład QR rzeczywistej macierzy A_{n×n} jest możliwy:", "dla każdej macierzy kwadratowej", "tylko dla macierzy symetrycznych, dodatnio określonych", "tylko dla macierzy ortogonalnych", "tylko dla macierzy symetrycznych", "kartkówka 2024"],
["Rozkład QR:", "jest niejednoznaczny, ale zawsze Q jest ortogonalna, a R trójkątna", "jest jednoznaczny: zawsze ta sama Q i ta sama R", "jest jednoznaczny nawet między metodami (Gram-Schmidt, Householder, Givens), różnią się tylko błędami numerycznymi", "jest jednoznaczny tylko dla macierzy symetrycznych", "kartkówka 2024"],
["Macierz [[a, −a], [a, a]] (a ≠ 0). Zaznacz prawdziwe zdania.", ["Jej kolumny są liniowo niezależne", "Jej kolumny są ortogonalne", "Jest ortonormalna dla a = ±√2/2"], "Jest ortonormalna dla a = ±1", "", "", "kartkówka 2024"],
["Które z poniższych stwierdzeń opisują własności macierzy ortogonalnej?", ["Iloczyn skalarny dwóch różnych wierszy macierzy jest równy zero", "Każda kolumna macierzy jest liniowo niezależna od pozostałych", "Transpozycja macierzy jest równa jej macierzy odwrotnej"], "Każda macierz ortogonalna jest symetryczna", "", "", "kartkówka 2024, kolos 2024"],
["Jakie warunki muszą być spełnione, aby macierz mogła być rozłożona na LU?", ["Macierz musi być kwadratowa", "Musi istnieć macierz do niej odwrotna"], "Macierz musi być symetryczna", "Macierz musi być diagonalnie dominująca", "", "kolos 2024"],
["Metoda rozwiązywania układu równań liniowych z rozkładem macierzy współczynników A na iloczyn macierzy LU wymaga wykonania (po obliczeniu macierzy L i U):", "najpierw etapu podstawiania w przód, a następnie podstawiania wstecz.", "jednego etapu podstawiania – wstecz albo w przód.", "etapu podstawiania wstecz i etapu podstawiania w przód – w dowolnej kolejności.", "najpierw etapu podstawiania wstecz, a następnie podstawiania w przód.", "kartkówka 2026"]
],
"Aproksymacja liniowa, najmniejsze kwadraty": [
[
  "Jeżeli dla aproksymacji 3 zmierzonych danych P_i(x_i, y_i) o współrzędnych (1,0), (3,1) i (5,0) wybierzemy wielomian 1. stopnia oraz jako wskaźnik jakości aproksymacji || ||_∞ to funkcją aproksymującą będzie funkcja stała y = a. Jaką wartość (z dokładnością do 2 miejsc po przecinku) ma stała a?",
  ["0.5"], "2", "1", "5"
],
[
  "Podane poniżej pary liczb -- (x_i, y_i), (wartości zmiennej niezależnej x i zależnej y) są danymi dla aproksymacji OLS. Zaznacz te zbiory par, które są prawidłowe i wystarczające dla jednoznacznego rozwiązania zadania aproksymacji funkcją y = a_0 + a_1 x + a_2 x^2.",
  ["{(0.0, 0.0), (2.0, 3.0), (2.0, 2.5), (-4.0, 7.0)}", "{(0.0, 0.0), (2.0, 3.0), (2.0, 3.0), (4.0, 7.0), (5.0, 12.5)}", "{(0.0, 0.0), (2.0, 3.0), (2.5, 2.5), (4.0, 7.0)}"],
  "{(0.0, 0.0), (2.0, 3.0)}"
],
[
  "Które z poniższych funkcji nie mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz wszystkie poprawne odpowiedzi",
  ["f(x) = suma od n=0 do N z (sin(a_n) * x^n + cos(a_n) * x^n)", "f(x) = a_0 * a_1 * x + a_1 * a_2 * x + a_2 * a_3 * x + ... + a_{n-1} * a_n * x", "f(x) = suma od n=0 do N z a_n * (e^{a_n * x} + cos(nx))"],
  "f(x) = a_0 + a_1 * x + a_2 * x^2 + ... + a_n * x^n"
],
[
  "Zadanie najmniejszych kwadratów. Przyjmijmy, że zmienną niezależną jest x, a zmienną zależną y. Funkcja aproksymująca ma postać f(x) = a0 + a1 x. Odległość każdego punktu danych od funkcji aproksymującej jest liczona",
  ["w kierunku osi zmiennej zależnej."],
  "wzdłuż kierunku osi zmiennej niezależnej.",
  "w kierunku prostopadłym do prostej będącej wykresem funkcji aproksymującej.",
  "wzdłuż dowolnie wybranego kierunku."
],
["1000 dzieci: tᵢ – wiek, hᵢ – wysokość, mᵢ – masa. Afiniczna aproksymacja BMI = m/h² w zależności od wieku, Xa = y. Jak wyglądają X i y?", "X: kolumna jedynek i kolumna tᵢ; y ma elementy mᵢ/hᵢ²", "X: kolumna mᵢ i kolumna 1/hᵢ²; y ma elementy tᵢ", "X: kolumna mᵢ i kolumna hᵢ; y ma elementy tᵢ", "Aproksymacja OLS jest tu niemożliwa, bo BMI nie zależy liniowo od h", "kolos 25/26"],
["Układ równań XᵀXa = Xᵀy w aproksymacji OLS (zaznacz wszystkie prawdziwe):", ["macierz XᵀX jest kwadratowa", "macierz XᵀX jest symetryczna"], "macierz XᵀX jest prostokątna", "układ jest nadokreślony", "", "kolos 25/26, kartkówka 2024"],
["20 pomiarów położenia aproksymujemy funkcją kwadratową: a = X⁺y. Zaznacz prawdziwe zdania o wymiarach macierzy.", ["X⁺ ma wymiary 3×20", "a ma wymiary 3×1"], "y ma wymiary 20×3", "X⁺ ma wymiary 20×3", "", "kolos 25/26, kartkówka 2024"],
["Wśród danych (xᵢ, yᵢ) dla aproksymacji OLS (zaznacz wszystkie poprawne):", ["mogą być dwie pary z tą samą wartością x", "mogą być dwie pary z tą samą wartością y", "mogą być dwie pary z tymi samymi wartościami x i y"], "muszą spełniać takie same warunki jak dane dla interpolacji", "", "", "kolos 25/26, kartkówka 2024"],
["Co oznacza OLS w kontekście aproksymacji?", "Ordinary Least Squares", "Optimal Least Squares", "Ordinary Linear Squares", "Optimal Linear System", "kolos 2024"],
["Jaki jest wpływ zwiększania stopnia wielomianu aproksymującego na błąd aproksymacji? (zaznacz wszystkie poprawne)", ["Zbyt duży stopień wielomianu może prowadzić do overfittingu (nadmiernego dopasowania)", "Błąd w zbiorze testowym może wzrosnąć względem błędu w zbiorze uczącym"], "Błąd aproksymacji jest niezależny od stopnia wielomianu", "Zwiększanie stopnia zawsze zmniejsza błąd na danych testowych", "", "kolos 2024"],
["Co jest potrzebne do aproksymacji liniowej (zaznacz wszystkie poprawne)?", ["Klasa funkcji aproksymujących", "Liczba współczynników (parametrów)"], "Punkt startowy", "Liczba iteracji", "", "kartkówka 2024, kolos 2023 A"],
["Dwie różne aproksymacje: raz y względem x, raz x względem y.", "Wykresy mogą być różne, ale w szczególnych przypadkach mogą być równe", "Zawsze dają te same wykresy", "Jedna funkcja jest zawsze odwrotnością drugiej", "Zawsze dają wykres y = x", "kartkówka 2024"],
["20 pomiarów czasu i położenia, aproksymacja x(t) = a₀ + a₁t + a₂t². Ile równań i niewiadomych trzeba ułożyć?", "20 równań i 3 niewiadome", "3 równania i 20 niewiadomych", "20 równań i 20 niewiadomych", "3 równania i 3 niewiadome", "kartkówka 2024"],
["Dodanie jednego parametru do funkcji aproksymującej (jej dotychczasowego zbioru parametrów) spowoduje:", "nie zwiększy błędu aproksymacji", "zwiększenie błędu aproksymacji", "nie wpłynie na wielkość błędu", "zwiększenie lub zmniejszenie błędu", "kolos 2023 A"],
["Które z poniższych funkcji NIE mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej? Zaznacz wszystkie poprawne odpowiedzi.", ["f(x) = Σ aₙ(e^(aₙx) + cos(nx))", "f(x) = Σ (sin(aₙ)xⁿ + cos(aₙ)xⁿ)", "f(x) = a₀a₁x + a₁a₂x + … + aₙ₋₁aₙx"], "f(x) = Σ aₙ sin(nx)", "", "", "kolos 2023 B, kolos 2023 A"],
["Ze zjawiskiem nadmiernego dopasowania (overfittingu) mamy do czynienia, gdy:", "model bardzo dobrze dopasowuje się do danych uczących, ale ma duży błąd na danych testowych (słabo uogólnia).", "model ma duży błąd zarówno na danych uczących, jak i testowych.", "błąd na danych testowych jest zawsze mniejszy niż na danych uczących.", "stopień wielomianu jest zbyt mały, by odtworzyć kształt danych.", "kartkówka 2026"]
],
"Aproksymacja nieliniowa": [
[
  "Które z poniższych funkcji nie mogą być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz wszystkie poprawne odpowiedzi",
  ["f(x) = suma od n=0 do N z (sin(a_n) * x^n + cos(a_n) * x^n)", "f(x) = suma od n=0 do N z a_n * (e^{a_n * x} + cos(nx))", "f(x) = a_0 * a_1 * x + a_1 * a_2 * x + a_2 * a_3 * x + ... + a_{n-1} * a_n * x"],
  "f(x) = suma od n=0 do N z a_n * (sin(nx) + cos(nx))"
],
["Czego wymaga algorytm aproksymacji nieliniowej, a czego nie wymaga liniowa?", "Punktu startowego (początkowych wartości parametrów)", "Klasy funkcji aproksymującej", "Liczby parametrów funkcji aproksymującej", "Miary błędu aproksymacji", "kolos 2023 B, kolos 2023 A"],
["Miara jakości aproksymacji to Σ(yᵢ − f(xᵢ))². Zależność funkcji aproksymującej od p parametrów jest liniowa, a od q parametrów nieliniowa. Które zdania są prawdziwe?", ["Algorytm można zbudować z algorytmu minimalizacji nieliniowej w przestrzeni tylko q-wymiarowej, a p parametrów obliczyć z układu p równań liniowych", "Jeżeli miarą jakości aproksymacji nieliniowej jest Σ|yᵢ − f(xᵢ)|, to algorytm szukania optymalnych parametrów nie powinien być gradientowy"], "Trzeba stosować minimalizację w przestrzeni co najmniej (p + q)-wymiarowej", "Liczba argumentów funkcji aproksymującej musi być równa liczbie danych", "", "kolos 2023 A"]
],
"Rozkład SVD i jego zastosowania": [
["Macierze U, Σ, V rozkładu SVD są macierzami przekształceń elementarnych:", "obrotów i skalowania (jednokładności)", "jednokładności (skalowania) i translacji", "obrotu, jednokładności i translacji", "obrotu i translacji", "kolos 25/26"],
["Wartości szczególne macierzy A to (zaznacz wszystkie poprawne):", ["wartości znajdujące się na przekątnej macierzy Σ z rozkładu SVD", "pierwiastki (niezerowych) wartości własnych macierzy AᵀA oraz AAᵀ"], "wartości obliczane w rozkładzie QR", "elementy wektorów osobliwych", "", "kolos 25/26, kolos 2024"],
["Wartości szczególne każdej macierzy rzeczywistej:", "są liczbami rzeczywistymi nieujemnymi", "mogą być dowolnymi liczbami zespolonymi", "mogą być zespolone, ale parami sprzężone", "mogą być rzeczywiste dodatnie lub ujemne", "kolos 25/26"],
["Dla niezerowych wektorów kolumnowych a ∈ ℝᵐ i b ∈ ℝⁿ, gdzie m > n > 1, możemy obliczyć iloczyn. Zaznacz wszystkie poprawne odpowiedzi.", ["c = abᵀ i c jest macierzą o wymiarach m × n", "c = abᵀ i c jest macierzą, a jej rząd jest równy 1"], "c = aᵀb i c jest liczbą (iloczynem skalarnym)", "c = abᵀ i c jest macierzą, a jej rząd jest równy min(m, n) i większy od 1", "", "kolos 25/26"],
["Liczba składników sumy skalowalnych iloczynów diadycznych z SVD potrzebna do uzyskania równości z macierzą A:", "jest zawsze równa rzędowi macierzy A", "jest zawsze równa n", "jest zawsze równa m", "jest zawsze równa min{m, n}", "kolos 2024"],
["Jakie czynności wykonuje się podczas wykorzystania SVD do redukcji wymiarowości danych? (zaznacz wszystkie poprawne)", ["Pominięcie najmniejszych wartości szczególnych", "Wykorzystanie iloczynów diadycznych do przybliżenia danych macierzą niższego rzędu", "Wybór największych wartości szczególnych i odpowiadających im wektorów osobliwych"], "Wykorzystanie rozkładu LU w roli bazy nowej przestrzeni macierzowej", "", "", "kolos 2024"],
["Liczba możliwych niezależnych obrotów w przestrzeni ℝⁿ: dla n = 2 jest 1, dla n = 3 jest 3. A dla n = 4 i n = 5?", "n = 4: 6, n = 5: 10", "n = 4: 6, n = 5: 12", "n = 4: 5, n = 5: 7", "n = 4: 4, n = 5: 5", "kolos 2024"],
["Macierze B₁ = AAᵀ i B₂ = AᵀA (A n × m). Co jest prawdą?", "Niezerowe wartości własne B₁ i B₂ są takie same i są kwadratami wartości szczególnych A", "B₁ i B₂ mają ten sam rozmiar", "Wartości własne B₁ i B₂ są równe wartościom szczególnym A", "Wartości własne B₁ i B₂ są zawsze ujemne", "kartkówka 2024"],
["Podział na „lewe i prawe” definiuje się w kontekście:", "wektorów szczególnych (osobliwych)", "wartości własnych", "wektorów własnych", "wartości szczególnych", "kartkówka 2024"],
["Rozkład SVD macierzy A można wyznaczyć:", "stosując algorytmy wyznaczania wartości i wektorów własnych macierzy AAᵀ i AᵀA", "rozwiązując układ m równań liniowych z n niewiadomymi", "dokładnie (bez błędów numerycznych) w skończonej liczbie kroków dla dowolnego n", "tylko dla macierzy kwadratowych", "kolos 2023 B"]
],
"Aproksymacja liniowa (wykład 5)": [
["Dla macierzy Aₘₓₙ o liniowo niezależnych wierszach (kolumnach) prawdziwe są stwierdzenia:", ["m < n — układ podokreślony: więcej zmiennych niż równań, nieskończenie wiele „klasycznych” rozwiązań.", "m > n — układ nadokreślony: więcej równań niż zmiennych, nie ma rozwiązania „klasycznego”."], "m < n — układ nadokreślony: więcej zmiennych niż równań, nie ma rozwiązania „klasycznego”.", "m > n — układ podokreślony: więcej równań niż zmiennych, nieskończenie wiele „klasycznych” rozwiązań.", "", "własne notatki"],
["Jak liczymy błąd aproksymacji średniokwadratowej wielomianem fₙ₋₁?", ["E = ‖yₖ − fₙ₋₁(xₖ)‖₂", "E = ∑ (k = 0 … m−1) [yₖ − fₙ₋₁(xₖ)]²"], "E = ∑ (k = 0 … m−1) |yₖ − fₙ₋₁(xₖ)|", "E = max |yₖ − fₙ₋₁(xₖ)| po k", "", "własne notatki"],
["Czego szukamy w aproksymacji średniokwadratowej wielomianem stopnia n − 1?", "Współczynników {a₀, a₁, …, aₙ₋₁} funkcji aproksymującej, dla których norma błędu aproksymacji jest najmniejsza.", "Współczynników {a₀, a₁, …, aₙ₋₁}, dla których wielomian przechodzi przez wszystkie punkty danych.", "Takich węzłów xₖ, dla których norma błędu aproksymacji jest najmniejsza.", "Stopnia wielomianu, dla którego błąd aproksymacji wynosi zero.", "własne notatki"],
["W aproksymacji średniokwadratowej wielomianem stopnia n − 1 czym jest X w równaniu Xa = y?", "Macierzą m×n, której k-ty wiersz to [1, xₖ, xₖ², …, xₖⁿ⁻¹] (dane xₖ w kolejnych potęgach od 0 do n−1).", "Macierzą m×n, której k-ty wiersz to [1, yₖ, yₖ², …, yₖⁿ⁻¹].", "Macierzą kwadratową n×n zawierającą tylko współczynniki wielomianu.", "Wektorem wartości xₖ (jedna kolumna).", "własne notatki"],
["W aproksymacji średniokwadratowej wielomianem stopnia n − 1 czym jest a w równaniu Xa = y?", "Wektorem kolejnych współczynników a₀, a₁, …, aₙ₋₁ wielomianu aproksymującego.", "Wektorem wartości yₖ danych aproksymowanych.", "Wektorem residuów yₖ − fₙ₋₁(xₖ).", "Wektorem węzłów x₀, x₁, …, xₘ₋₁.", "własne notatki"],
["Co robimy w aproksymacji średniokwadratowej wielomianem, mając układ Xa = y?", ["Szukamy minimum błędu względem normy 2.", "Szukamy minimum błędu ∑ (k = 0 … m−1) [yₖ − fₙ₋₁(xₖ)]²."], "Szukamy minimum błędu względem normy 1.", "Szukamy samego minimum funkcji fₙ₋₁.", "", "własne notatki"],
["Wybierz warunek konieczny istnienia minimum błędu E(a₀, …, aₙ₋₁):", ["Zerowanie się wszystkich pochodnych cząstkowych.", "∂E/∂aᵢ = 0 dla i = 0, 1, …, n − 1."], "Przechodzenie wielomianu przez wszystkie punkty danych (E = 0).", "Dodatniość wszystkich pochodnych cząstkowych.", "", "własne notatki"],
["Z czego wynika układ równań normalnych XᵀXa = Xᵀy w aproksymacji średniokwadratowej?", ["Z wymagania zerowania się wszystkich pochodnych cząstkowych błędu.", "Z równań dla i = 0, …, n−1: a₀·∑ xₖⁱ + a₁·∑ xₖⁱ⁺¹ + … + aₙ₋₁·∑ xₖⁱ⁺ⁿ⁻¹ = ∑ xₖⁱ yₖ (sumy po k = 0 … m−1)."], "Z wymagania, by wielomian przechodził przez wszystkie punkty danych.", "Z warunku, że macierz X jest kwadratowa i odwracalna.", "", "własne notatki"],
["Które zapisy są poprawne dla aproksymacji OLS (X o liniowo niezależnych kolumnach)?", ["Macierz pseudoodwrotna Moore’a–Penrose’a: X† = (XᵀX)⁻¹Xᵀ.", "Rozwiązanie problemu aproksymacji: a = X†y."], "X† = (XXᵀ)⁻¹Xᵀ", "a = X⁻¹y (dla macierzy prostokątnej X)", "", "własne notatki"],
["Jak można znaleźć rozwiązanie układu równań XᵀXa = Xᵀy?", ["metodą z obliczaniem macierzy X†", "metodą z rozkładem QR", "metodą Choleskiego (rozkład LLᵀ)"], "metodą bisekcji", "", "", "własne notatki"],
["Dlaczego do rozwiązania układu XᵀXa = Xᵀy można użyć metody Choleskiego? (muszą zajść oba warunki)", ["XᵀX jest macierzą symetryczną", "XᵀX jest macierzą nieosobliwą"], "XᵀX jest macierzą diagonalną", "XᵀX jest macierzą trójkątną", "", "własne notatki"],
["Czy sposób z obliczaniem X† jest dobry numerycznie?", "Nie — koszt obliczeniowy odwracania macierzy jest wysoki.", "Tak — to najtańsza ze znanych metod.", "Nie — bo XᵀX zawsze jest osobliwa.", "Tak — bo XᵀX jest zawsze diagonalna.", "własne notatki"],
["Wśród danych są punkty o tym samym wzroście, ale różnej masie. Które zdania są prawdziwe?", ["Takie dane nie są dopuszczalne w problemie interpolacji.", "Takie dane są dopuszczalne w zadaniu aproksymacji."], "Takie dane są dopuszczalne w problemie interpolacji.", "Takie dane nie są dopuszczalne w zadaniu aproksymacji.", "", "własne notatki"],
["Wśród danych są punkty o tym samym wzroście i tej samej masie. Które zdania są prawdziwe?", ["Takie dane są dopuszczalne w zadaniu aproksymacji.", "Powtarzające się punkty wpływają na wynik aproksymacji, więc nie należy ich zastępować jednym punktem."], "Takie dane są niedopuszczalne w zadaniu aproksymacji.", "Powtarzające się punkty nie wpływają na wynik, więc należy je zastąpić jednym punktem.", "", "własne notatki"],
["Współczynniki funkcji aproksymującej m = f(h) = a₀ + a₁h są rozwiązaniem układu Xa = y. Jaka jest struktura macierzy X?", "Macierz m×2: pierwsza kolumna to same jedynki, druga to wzrosty hₖ (wiersze [1, hₖ]).", "Macierz m×2: pierwsza kolumna to same jedynki, druga to masy mₖ.", "Macierz m×2: kolumny hₖ i hₖ².", "Macierz kwadratowa 2×2 z sum danych.", "własne notatki"],
["Współczynniki funkcji aproksymującej m = f(h) = a₀ + a₁h są rozwiązaniem układu Xa = y. Jakie wartości zawiera wektor y?", "Wartości y danych wejściowych, czyli masy mₖ.", "Wzrosty hₖ.", "Same jedynki.", "Residua mₖ − f(hₖ).", "własne notatki"],
["Znaleziona prosta aproksymująca leży „najbliżej” danych. Dla jakiej miary?", ["Dla minimum błędu w drugiej normie.", "Dla minimum błędu ∑ (k = 0 … m−1) [yₖ − fₙ₋₁(xₖ)]²."], "Dla minimum największego błędu max |yₖ − f(xₖ)|.", "Dla minimum błędu w pierwszej normie.", "", "własne notatki"],
["Czy do wyznaczenia prostej leżącej „najbliżej” danych możemy użyć innej miary błędu niż suma kwadratów?", "Tak, ale wtedy nie jest to już aproksymacja OLS (np. norma 1 lub norma maksimum).", "Nie, bo każda inna miara daje nieistniejące minimum.", "Tak, i nadal jest to OLS.", "Nie, bo wtedy nie da się zapisać układu Xa = y.", "własne notatki"],
["Dla jakiego podejścia liczymy odległość danych od prostej aproksymującej w kierunku prostopadłym?", "TLS (Total Least Squares)", "OLS (Ordinary Least Squares)", "LLSQ (liniowa aproksymacja najmniejszych kwadratów)", "Interpolacja wielomianowa", "własne notatki"],
["Czy w metodzie OLS można aproksymować dane, które nie są parami (x, y), np. trójkami (t, h, m)?", "Tak — wtedy aproksymujemy funkcją w ℝ³, np. płaszczyzną m = a₀ + a₁h + a₂t.", "Nie — OLS działa wyłącznie dla par (x, y).", "Nie — trzeba wtedy stosować interpolację.", "Tak — ale wtedy macierz X musi być kwadratowa.", "własne notatki"]
]
};
