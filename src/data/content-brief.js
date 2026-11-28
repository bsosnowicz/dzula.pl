// Treść dla V31/V32 — zgodna z brief.pdf (struktura landingu skonsolidowana
// z pięciu stron brief'u: Start, Współpraca, O mnie, FAQ, Kontakt).

// Zdjęcia z public/ względem adresu strony (lokalnie "/", u klienta podfolder prototypu).
const asset = (path) => import.meta.env.BASE_URL + path.slice(1);

export const briefContent = {
  nav: {
    items: ["Współpraca", "O mnie", "Media", "FAQ", "Kontakt"],
    cta: "Sprawdź współpracę",
  },

  hero: {
    headline: "Nie potrzebujesz kolejnej diety. Potrzebujesz wiedzieć, co naprawdę warto zmienić.",
    lead1:
      "Pracuję 1:1 z osobami, które chcą poprawić zdrowie, sposób odżywiania lub masę ciała bez kolejnych skrajnych diet, przypadkowych eliminacji i rozwiązań, których nie da się utrzymać w normalnym życiu.",
    lead2:
      "Analizuję wyniki badań, objawy, sposób odżywiania, leki, suplementację, aktywność, sen i codzienny styl życia. Na tej podstawie ustalamy priorytety i tworzymy plan, który ma sens nie tylko na papierze, ale również w praktyce.",
    name: "Sebastian Dzuła",
    title: "mgr dietetyki, dietetyk kliniczny",
    ctaPrimary: "Zobacz, jak wygląda współpraca",
    ctaSecondary: "Poznaj moje podejście",
    motto:
      "Najlepszy plan nie jest tym najbardziej idealnym. Jest tym, który potrafisz realizować również wtedy, gdy życie nie przebiega idealnie.",
  },

  pillars: {
    label: "Co wyróżnia moją współpracę?",
    title: "Dietetyka bez zgadywania",
    intro:
      "Nie patrzę wyłącznie na kalorie ani pojedynczy wynik badania. Analizuję sposób odżywiania, objawy, historię zdrowotną, wyniki badań, stosowane leki i suplementy, aktywność, sen oraz codzienny styl życia.",
    introBold:
      "Dzięki temu możemy ustalić, co rzeczywiście warto zmienić, co wymaga dalszej diagnostyki, a czego nie ma potrzeby komplikować.",
    // kicker = zdanie otwierające filar w brief.pdf ("Cztery filary współpracy"), dopisane 2026-09-28 dla Third/Fourth.
    items: [
      {
        title: "Najpierw analiza",
        kicker: "Nie chodzi o szukanie problemu za wszelką cenę.",
        text: "Zanim zmienimy dietę, analizuję informacje z wywiadu, wyniki badań, objawy, dotychczasowy sposób żywienia, leki, suplementację, aktywność, sen i codzienne funkcjonowanie.",
      },
      {
        title: "Nie zmieniamy wszystkiego naraz",
        kicker: "Duża liczba zaleceń nie oznacza lepszego planu.",
        text: "Na początku ustalamy kilka najważniejszych priorytetów i koncentrujemy się na zmianach, które mają największe znaczenie dla Twojego celu.",
      },
      {
        title: "Plan zmienia się razem z Tobą",
        kicker: "To, co wygląda dobrze na pierwszej konsultacji, nie zawsze sprawdza się po kilku tygodniach.",
        text: "Podczas współpracy regularnie analizujemy reakcję organizmu, realizację zaleceń i codzienne trudności, a plan jest na bieżąco dostosowywany.",
      },
      {
        title: "Celem jest samodzielność",
        kicker: "Nie chcę, żebyś przez całe życie potrzebował kolejnej rozpiski.",
        text: "Chcę, żebyś rozumiał swoje potrzeby, wiedział, dlaczego wprowadzamy konkretne zmiany, i z czasem potrafił podejmować coraz więcej decyzji samodzielnie.",
      },
    ],
    quote:
      "Nie potrzebujesz większej liczby zaleceń. Potrzebujesz wiedzieć, które z nich naprawdę mają znaczenie właśnie dla Ciebie.",
  },

  // Tekst od klienta (przekazany 2026-09-28, spoza brief.pdf) — rozwinięcie "Poznaj moje podejście". Obecnie nieużywany
  // (blok usunięty z Sixth na prośbę klienta), zostawiony do ewentualnego wykorzystania.
  // Zdanie o codziennym życiu rozbite na część wstępną i listę; kroki czytane po kolei dają oryginalne zdanie.
  approachStory: {
    badge: "Moje podejście", // pierwotnie nagłówek "Poznaj moje podejście"; zdanie "Dlatego nie zaczynam od listy zakazów." usunięte na prośbę klienta
    lead: "W pracy z pacjentami łączę aktualną wiedzę naukową z tym, jak wygląda ich rzeczywiste życie:",
    life: ["praca", "rodzina", "wyjazdy", "aktywność zawodowa", "gorsze tygodnie", "zmieniające się samopoczucie"],
    steps: [
      "Najpierw próbuję zrozumieć problem,",
      "oddzielić rzeczy istotne od tych, które prawdopodobnie nie mają większego znaczenia,",
      "a następnie ustalamy kolejność działań.",
    ],
  },

  // Oś czasu współpracy na stronie głównej (z podstrony "Współpraca" w brief.pdf): etapy i ceny są w packages.tiers,
  // tu dane samej osi. Każdy tydzień = cotygodniowy raport, węzły = konsultacje online (brief: 2 w wariancie
  // 3-miesięcznym, 4 w 6-miesięcznym). Położenie konsultacji w 3 mies. wynika z briefu (start, ok. 6. tygodnia).
  // W 6 mies. brief mówi tylko "rozmieszczone w kluczowych momentach procesu" — przyjęte tygodnie 0, 6, 12, 18
  // (jak dwa cykle 3-miesięczne): DO POTWIERDZENIA z klientem.
  processTimeline: {
    title: "Jak wygląda proces?",
    // Skrócone copy (za zgodą klienta, 2026-09-28) — pełne opisy etapów zostają w packages.tiers[].timeline.
    lead: "Dwa warianty, ten sam sposób pracy. Różni je czas i liczba konsultacji.",
    stageText: [
      [
        "Wywiad, analiza i pierwsza konsultacja",
        "Pierwsze zmiany i cotygodniowe raporty",
        "Druga konsultacja i aktualizacja planu",
        "Drugi etap i więcej samodzielności",
        "Podsumowanie i decyzja, co dalej",
      ],
      [
        "Analiza, priorytety, pierwsze zmiany",
        "Ocena reakcji i pierwsze korekty",
        "Podsumowanie etapu i większa aktualizacja",
        "Kolejny etap, więcej elastyczności",
        "Utrwalanie zmian w różnych sytuacjach",
        "Samodzielność i plan na dalej",
      ],
    ],
    // Twarde spacje (NBSP): kwota nie odrywa się od waluty, "2 × 3 miesiące" nie łamie się w środku.
    payment: ["Jednorazowo lub w 2 ratach.", "Jednorazowo lub w 2–3 ratach. Taniej niż 2 × 3 miesiące (2800 zł)."],
    // Na etap: liczba cotygodniowych raportów i gdzie w etapie wypada konsultacja ("start" | "mid" | "end").
    stages: [
      [{ reports: 0, consult: "start" }, { reports: 5 }, { reports: 1, consult: "mid" }, { reports: 6 }, { reports: 0, end: true }],
      [
        { reports: 4, consult: "start" },
        { reports: 4, consult: "mid" },
        { reports: 4, consult: "end" },
        { reports: 4 },
        { reports: 4, consult: "mid" },
        { reports: 4, end: true },
      ],
    ],
    consultations: ["2 konsultacje online", "4 konsultacje online"],
    legendReport: "cotygodniowy raport",
    legendConsult: "konsultacja online",
    endSelf: "Działasz samodzielnie — do tego dążymy",
    endNext: "Albo kolejny etap, jeśli ma sens",
    noObligation: "Zapis nie zobowiązuje do rozpoczęcia współpracy.",
    // Oś w Main bez przełącznika wariantów (feedback 2026-09-29: przełącznik u góry długiej osi był niewygodny).
    // Etapy wspólne dla 3 i 6 miesięcy, zebrane z packages.tiers[].timeline; różnice w variantsNote.
    general: {
      title: "Jak wygląda nasza współpraca?",
      lead: "Ten sam sposób pracy w obu wariantach. Różni je czas, liczba konsultacji i liczba etapów.",
      stages: [
        { label: "Start", text: "Wywiad, analiza sytuacji i pierwsza konsultacja. Ustalamy priorytety.", icon: "search", consult: true },
        { label: "Pierwsze tygodnie", text: "Wdrażasz pierwsze zmiany, co tydzień wysyłasz raport, a plan jest na bieżąco korygowany.", icon: "reports", reports: true },
        { label: "Kolejna konsultacja", text: "Podsumowanie etapu i aktualizacja planu na podstawie raportów i reakcji organizmu.", icon: "video", consult: true },
        { label: "Kolejne etapy", text: "Dalsze modyfikacje, więcej elastyczności i coraz więcej samodzielnych decyzji.", icon: "trend", reports: true },
        { label: "Podsumowanie", text: "Oceniamy efekty i wspólnie decydujemy, co dalej.", icon: "flag" },
      ],
      variantsNote: "3 miesiące: 2 konsultacje online · 6 miesięcy: 4 konsultacje online i więcej etapów",
      compareLink: "Porównaj warianty",
    },
    // Wskaźnik na końcu osi. LICZBA PRZYKŁADOWA podana w rozmowie (2026-09-29) — DO POTWIERDZENIA z klientem przed
    // publikacją (twierdzenie o wynikach pacjentów musi mieć pokrycie w jego danych).
    independence: {
      value: 8,
      of: 10,
      label: "osób po zakończeniu współpracy zaczyna działać samodzielnie",
      note: "To orientacyjna proporcja, nie obietnica. Ile czasu i wsparcia potrzebujesz, zależy od Twojej sytuacji: historii zdrowotnej, wyników analizy, celu i tego, jak organizm reaguje na zmiany.",
    },
  },

  // Sekcja z treściami z Instagrama (od klienta, 2026-09-28). Profil i posty — ze zrzutu profilu @dzula.dietetyk.
  // Okładki w /photos/instagram/ to TYMCZASOWE miniatury wycięte ze zrzutu (ok. 216×289 px): do podmiany na
  // eksporty okładek (albo krótkie pliki wideo). Linki prowadzą na profil, bo adresy pojedynczych postów nie są znane.
  instagram: {
    handle: "dzula.dietetyk",
    url: "https://www.instagram.com/dzula.dietetyk/",
    headline: "Mówię o zdrowiu i odżywianiu bez mitów, bez straszenia i bez skrajności.",
    highlight: "bez mitów",
    subline: "Zobacz, jak to brzmi w praktyce.",
    // Druga wersja tekstu od klienta (do wyboru):
    headlineAlt: "Mniej mitów, więcej zdrowego rozsądku.",
    sublineAlt: "Zobacz, jak mówię o jedzeniu, zdrowiu i odchudzaniu w mediach.",
    posts: [
      { type: "Rolka", title: "Białko – ewolucyjny sekret skutecznego odchudzania?", cover: asset("/photos/instagram/bialko-odchudzanie.webp") },
      { type: "Karuzela", title: "Czy wszyscy mamy zaburzoną mikrobiotę?", cover: asset("/photos/instagram/mikrobiota-dysbioza.webp") },
      { type: "Rolka", title: "Jak uniknąć anemii? Przez lata regularnie oddawałem krew", cover: asset("/photos/instagram/anemia-oddawanie-krwi.webp") },
      {
        type: "Karuzela",
        title: "Po latach pracy z osobami na redukcji widzę jeden powtarzający się błąd",
        cover: asset("/photos/instagram/redukcja-powtarzajacy-sie-blad.webp"),
      },
      { type: "Rolka", title: "Wypadają Ci włosy? Żelazo w normie, niska ferrytyna", cover: asset("/photos/instagram/wlosy-ferrytyna.webp") },
      { type: "Karuzela", title: "Ozempic, Mounjaro, Wegovy. Recepta to dopiero początek", cover: asset("/photos/instagram/ozempic-recepta.webp") },
      { type: "Rolka", title: "Wysokobiałkowe FIT Rafaello o smaku płynu do naczyń?", cover: asset("/photos/instagram/fit-rafaello.webp") },
      {
        type: "Karuzela",
        title: "Na rok po odstawieniu semaglutydu nawet 60% masy ciała wraca",
        cover: asset("/photos/instagram/semaglutyd-powrot-masy.webp"),
      },
      {
        type: "Karuzela",
        title: "Co wspólnego ma kupa trzech przypadkowych osób z samopoczuciem Twojego dziecka z ADHD? Prawie nic",
        cover: asset("/photos/instagram/adhd-mikrobiota-influencerzy.webp"),
      },
    ],
  },

  helpAreas: {
    title: "W czym najczęściej pomagam?",
    items: [
      {
        title: "Zdrowie i wyniki badań",
        text: "Niedobory żelaza, ferrytyny, witaminy B12 i innych składników, nieprawidłowe wyniki badań, przewlekłe zmęczenie i problemy metaboliczne.",
      },
      {
        title: "Przewód pokarmowy",
        text: "Wzdęcia, bóle brzucha, biegunki, zaparcia, refluks, zespół jelita drażliwego i trudności z tolerancją produktów.",
      },
      {
        title: "Masa ciała i redukcja",
        text: "Sposób jedzenia, który pozwala osiągnąć cel, a jednocześnie buduje nawyki i elastyczność potrzebne do utrzymania efektów.",
      },
      {
        title: "Codzienny sposób odżywiania",
        text: "Nieregularność posiłków, podjadanie i organizacja jedzenia przy intensywnej pracy, aktywności i życiu, które nie zawsze przebiega zgodnie z planem.",
      },
    ],
  },

  qualification: {
    title: "Ta współpraca nie jest dla każdego",
    notForIntro: "Moja oferta nie jest dla Ciebie, jeśli:",
    notFor: [
      "Oczekujesz eliminacji wielu produktów „na wszelki wypadek”.",
      "Szukasz wyłącznie gotowej rozpiski posiłków bez pracy nad sposobem odżywiania.",
      "W przypadku redukcji zależy Ci wyłącznie na szybkim efekcie na kilka tygodni, bez pracy nad nawykami.",
    ],
    rulesIntro: "Kilka zasad, którymi kieruję się w pracy",
    rules: [
      "Nie każda dolegliwość wymaga suplementu.",
      "Nie każdy nieprawidłowy wynik da się poprawić dietą.",
      "Nie każda dieta musi być idealna, żeby była zdrowa.",
      "Nie ma sensu eliminować produktów bez konkretnego powodu.",
      "Nie zmieniamy dziesięciu rzeczy naraz, jeżeli wystarczą trzy najważniejsze.",
      "Jeśli coś wymaga diagnostyki lekarskiej, mówię o tym wprost.",
    ],
    closing:
      "Celem nie jest perfekcyjny jadłospis. Celem jest poprawa zdrowia i sposób odżywiania, który da się utrzymać.",
    // Zdanie z briefu między "nie dla Ciebie, jeśli…" a zasadami.
    bridge: "Ale jeśli chcesz podejść do tematu kompleksowo i osiągnąć efekty na dłużej, sprawdź poniższe warunki.",
  },

  process: {
    title: "Jak pracujemy?",
    intro:
      "Nie kupujesz ode mnie samego jadłospisu. Współpraca jest procesem, podczas którego najpierw analizujemy sytuację, następnie ustalamy najważniejsze działania, wdrażamy je i sprawdzamy, jak funkcjonują w praktyce.",
    steps: [
      { title: "Analiza sytuacji", text: "Zaczynam od wywiadu, wyników badań i zrozumienia problemu." },
      { title: "Ustalenie priorytetów", text: "Nie próbujemy zmieniać wszystkiego jednocześnie." },
      {
        title: "Plan działania",
        text: "Dobieram narzędzie do sytuacji: jadłospis, elastyczny schemat, konkretne zasady lub połączenie kilku metod.",
      },
      { title: "Wdrożenie", text: "Wprowadzasz zmiany w swoim codziennym życiu." },
      { title: "Ocena i korekta", text: "Na podstawie raportów sprawdzamy, co działa i co należy zmienić." },
      {
        title: "Kolejny etap",
        text: "Jeżeli jest potrzebny, rozszerzamy plan i pracujemy nad większą samodzielnością.",
      },
    ],
    cta: "Zobacz szczegóły współpracy",
  },

  packages: {
    label: "Warianty współpracy",
    title: "Wybierz wariant, który pasuje do Twojej sytuacji",
    intro:
      "Dostępne są dwa warianty współpracy. Oba obejmują analizę, konsultacje, stały kontakt, raporty i możliwość aktualizacji planu — różnią się czasem pracy, liczbą konsultacji i zakresem możliwych etapów.",
    tiers: [
      {
        name: "Indywidualna współpraca 1:1",
        duration: "3 miesiące",
        price: "1400 zł",
        payment: "Płatność jednorazowa lub w 2 ratach.",
        timeline: [
          { label: "Start", text: "Wywiad → analiza → pierwsza konsultacja → ustalenie priorytetów" },
          { label: "Tydzień 1–5", text: "Wdrożenie pierwszych działań → cotygodniowe raporty → bieżące korekty" },
          { label: "Ok. 6. tygodnia", text: "Druga konsultacja → podsumowanie pierwszego etapu → aktualizacja planu" },
          { label: "Tydzień 7–12", text: "Drugi etap → dalsze modyfikacje → budowanie większej samodzielności" },
          { label: "Koniec 3. miesiąca", text: "Podsumowanie → ocena efektów → decyzja o dalszym kierunku" },
        ],
        forWhom: [
          "Masz konkretny problem, który wymaga prowadzenia w czasie.",
          "Chcesz poprawić sposób odżywiania i potrzebujesz pomocy we wdrożeniu zmian.",
          "Pracujemy nad redukcją masy ciała.",
          "Ważna jest regularna analiza postępów i możliwość modyfikacji zaleceń.",
          "Nie potrzebujesz półrocznego, wieloetapowego procesu.",
        ],
        value:
          "Możemy przejść pełny cykl: analiza → wdrożenie → ocena → korekta. Zamiast przygotować plan i zostawić Cię z nim samemu, mamy czas sprawdzić, jak rzeczywiście funkcjonuje.",
      },
      {
        name: "Rozszerzona współpraca 1:1",
        duration: "6 miesięcy",
        price: "2500 zł",
        priceNote: "Dwa okresy po 3 miesiące kosztowałyby łącznie 2800 zł.",
        payment: "Płatność jednorazowa lub w 2–3 ratach.",
        featured: true,
        timeline: [
          { label: "Miesiąc 1", text: "Analiza sytuacji, ustalenie priorytetów i pierwsze zmiany" },
          { label: "Miesiąc 2", text: "Ocena reakcji, pierwsze korekty i dostosowanie planu" },
          { label: "Miesiąc 3", text: "Podsumowanie pierwszego etapu i większa aktualizacja sposobu działania" },
          { label: "Miesiąc 4", text: "Przejście do kolejnego etapu i stopniowe zwiększanie elastyczności" },
          { label: "Miesiąc 5", text: "Utrwalanie zachowań oraz sprawdzanie planu w różnych sytuacjach" },
          { label: "Miesiąc 6", text: "Większa samodzielność, podsumowanie procesu i plan dalszego działania" },
        ],
        forWhom: [
          "Masz za sobą wiele wcześniejszych prób i chcesz podejść do zmiany długoterminowo.",
          "Problem jest bardziej złożony — pracujemy nad kilkoma elementami jednocześnie.",
          "Celem jest większa redukcja masy ciała.",
          "Zależy Ci nie tylko na rozpoczęciu zmian, ale również na ich utrwaleniu.",
          "Przewidujemy kilka etapów modyfikacji planu.",
        ],
        value:
          "Sześć miesięcy daje większą przestrzeń na problemy wymagające kilku etapów, szerszą zmianę sposobu odżywiania i stopniowe utrwalanie nowych zachowań.",
      },
    ],
    comparisonRows: [
      { label: "Czas współpracy", short: "12 tygodni", long: "24 tygodnie" },
      { label: "Konsultacje online", short: "2", long: "4" },
      { label: "Cotygodniowe raporty", short: true, long: true },
      { label: "Bieżący kontakt", short: true, long: true },
      { label: "Indywidualny plan działania", short: true, long: true },
      { label: "Jadłospis lub inne narzędzie", short: true, long: true },
      { label: "Aktualizacje planu", short: true, long: true },
      { label: "Aktualizacje jadłospisu", short: true, long: true },
      { label: "Analiza nowych wyników", short: true, long: true },
      { label: "Praca wieloetapowa", short: false, long: "rozszerzona" },
      { label: "Praca nad samodzielnością", short: false, long: "rozszerzona" },
    ],
    includes: [
      {
        title: "Szczegółowa analiza",
        text: "Wywiad zdrowotny, historia zdrowotna, wyniki badań, sposób odżywiania oraz stosowane leki i suplementy.",
      },
      {
        title: "Konsultacje online",
        text: "2 konsultacje w wariancie 3-miesięcznym, 4 w wariancie 6-miesięcznym — w kluczowych momentach współpracy.",
      },
      {
        title: "Priorytety i plan działania",
        text: "Konkretne, możliwe do wdrożenia zalecenia dopasowane do Twojej sytuacji — nie kilkunastostronicowa lista.",
      },
      {
        title: "Dopasowane narzędzie żywieniowe",
        text: "Jadłospis, elastyczny schemat, zasady komponowania posiłków lub połączenie kilku metod.",
      },
      {
        title: "Suplementacja, jeśli ma sens",
        text: "Indywidualny plan suplementacji tylko wtedy, gdy jest rzeczywiście uzasadniony.",
      },
      {
        title: "Cotygodniowe raporty",
        text: "Co tydzień sprawdzamy, co działa, gdzie pojawiają się trudności i co warto zmienić.",
      },
      {
        title: "Bieżący kontakt",
        text: "Pytania między raportami — odpowiadam w dni robocze, standardowo w ciągu 24 godzin.",
      },
      {
        title: "Regularne aktualizacje planu",
        text: "Modyfikacje jadłospisu i sposobu pracy na podstawie wyników, reakcji organizmu i nowych informacji.",
      },
    ],
    afterEnding: {
      title: "Co po zakończeniu?",
      text: "Nie zakładam, że współpraca powinna trwać bez końca. Pod koniec procesu wspólnie oceniamy, co udało się osiągnąć, które problemy zostały rozwiązane i czy dalsze prowadzenie rzeczywiście wniesie dodatkową wartość.",
      // Rozbicie z brief.pdf (podstrona Współpraca): nagłówek, lista ocen i dwa możliwe zakończenia.
      lead: "Nie zakładam, że współpraca powinna trwać bez końca.",
      checksIntro: "Pod koniec procesu wspólnie oceniamy:",
      checks: [
        "co udało się osiągnąć,",
        "które problemy zostały rozwiązane,",
        "nad czym nadal warto pracować,",
        "czy dalsze prowadzenie rzeczywiście wniesie dodatkową wartość.",
      ],
      self: "Jeżeli jesteś gotowy działać samodzielnie, właśnie do tego dążymy.",
      next: "Jeżeli potrzebny jest kolejny etap, możliwość i forma przedłużenia współpracy ustalana jest indywidualnie.",
    },
    // "Dlaczego 6 miesięcy?" z karty wariantu 6-miesięcznego w brief.pdf (skrócone).
    whyLonger: {
      title: "Dlaczego 6 miesięcy?",
      lines: [
        "Nie chodzi o to, żeby przez pół roku być „na diecie”.",
        "Chodzi o to, żeby przejść przez różne sytuacje, problemy i etapy, stopniowo zwiększając elastyczność oraz samodzielność.",
        "Redukcja ma być etapem, a nie kolejną dietą, po której trzeba zaczynać wszystko od początku.",
      ],
    },
    whyLimited: {
      title: "Dlaczego liczba miejsc jest ograniczona?",
      text: "Każdego pacjenta prowadzę osobiście — analizuję cotygodniowe raporty, odpowiadam na wiadomości i na bieżąco modyfikuję plan. Dlatego liczba osób, z którymi mogę jednocześnie pracować, jest ograniczona.",
    },
    cta: "Dołącz do listy oczekujących",
  },

  reviews: {
    title: "Opinie",
    note: "Sekcja opinii Google pojawi się tutaj, gdy zbierze się pierwsza grupa recenzji od pacjentów.",
  },

  media: {
    title: "Edukuję również poza gabinetem",
    text1:
      "Poza indywidualną pracą z pacjentami biorę udział w konferencjach, programach, podcastach i materiałach internetowych, w których omawiam zdrowie i odżywianie bez mitów, w oparciu o aktualną wiedzę naukową.",
    text2:
      "Zależy mi jednak na tym, żeby nie zatrzymywać się na samych danych. Nauka ma pomóc lepiej rozumieć człowieka i podejmować rozsądniejsze decyzje w praktyce.",
    cta: "Poznaj mnie bliżej",
  },

  about: {
    title: "Krótko o mnie",
    text1:
      "Jestem dietetykiem klinicznym, absolwentem Pomorskiego Uniwersytetu Medycznego w Szczecinie. Sam w przeszłości doświadczyłem otyłości i trudnej relacji z jedzeniem, dlatego wiem, że sposób odżywiania nie sprowadza się wyłącznie do wiedzy o kaloriach i zdrowych produktach.",
    text2:
      "Lubię dobrze zjeść, podróżować i korzystać z życia. Nie uważam, że zdrowie wymaga podporządkowania codzienności diecie. Właśnie dlatego w swojej pracy szukam rozwiązań, które pozostają skuteczne również poza idealnymi warunkami.",
    credentials: ["mgr dietetyki", "Dietetyk kliniczny", "Pomorski Uniwersytet Medyczny w Szczecinie"],
    cta: "Poznaj mnie",
    // Zajawka "Krótko o mnie" na stronie głównej w Main: nagłówek przeredagowany z text1 ("…sposób odżywiania nie
    // sprowadza się wyłącznie do wiedzy o kaloriach i zdrowych produktach"), akapity skrócone, sens bez zmian.
    teaser: {
      title: "Sposób odżywiania to nie tylko wiedza o kaloriach i zdrowych produktach.",
      paragraphs: [
        "Jestem dietetykiem klinicznym, absolwentem Pomorskiego Uniwersytetu Medycznego w Szczecinie. Sam w przeszłości doświadczyłem otyłości i trudnej relacji z jedzeniem.",
        "Lubię dobrze zjeść, podróżować i korzystać z życia. Nie uważam, że zdrowie wymaga podporządkowania codzienności diecie, dlatego szukam rozwiązań, które działają również poza idealnymi warunkami.",
      ],
      highlight: "doświadczyłem otyłości i trudnej relacji z jedzeniem",
      chips: ["mgr dietetyki", "Dietetyk kliniczny", "absolwent PUM w Szczecinie"],
    },
  },

  faq: {
    title: "Najczęstsze pytania",
    // Pełna lista z podstrony FAQ w brief.pdf (13 pytań). id = kotwica na podstronie (/faq#online otwiera to pytanie),
    // groups = kategorie na podstronie FAQ w Main.
    items: [
      {
        id: "online",
        q: "Czy konsultacja i współpraca online jest równie skuteczna jak stacjonarna?",
        a: "Tak. Wywiad, analiza wyników badań, konsultacje, raporty i bieżący kontakt mogą być skutecznie prowadzone online. Dzięki temu możemy regularnie analizować sytuację bez dojazdów, a wszystkie materiały masz w jednym miejscu.",
      },
      {
        id: "jadlospis",
        q: "Czy muszę korzystać z jadłospisu?",
        a: "Nie. Jadłospis jest jednym z możliwych narzędzi. Jeżeli lepiej sprawdzi się elastyczny schemat posiłków, konkretne zasady komponowania dań albo stopniowe modyfikowanie obecnego sposobu jedzenia, możemy pracować właśnie w ten sposób.",
      },
      {
        id: "kalorie",
        q: "Czy będę musiał ważyć jedzenie i liczyć kalorie?",
        a: "Nie zawsze. Sposób pracy dobieramy do Twojego celu i sytuacji. U części osób liczenie przez pewien czas może być pomocne, u innych nie będzie potrzebne. Nie jest ono celem samym w sobie.",
      },
      {
        id: "kontakt",
        q: "Jak wygląda kontakt podczas współpracy?",
        a: "Co tydzień przesyłasz raport z podsumowaniem ostatnich dni. Analizuję go i przekazuję informację zwrotną. Między raportami możesz zadawać pytania o realizację planu i sytuacje, które pojawiają się w trakcie. Na wiadomości odpowiadam w dni robocze, standardowo w ciągu 24 godzin.",
      },
      {
        id: "minimum",
        q: "Dlaczego współpraca trwa minimum 3 miesiące?",
        a: "Samo przygotowanie zaleceń zwykle nie jest największym problemem. Potrzebujemy czasu na ich wdrożenie, sprawdzenie w codziennym życiu, ocenę efektów i ewentualne zmiany. Trzy miesiące pozwalają przejść przez pełny pierwszy cykl współpracy.",
      },
      {
        id: "szesc-miesiecy",
        q: "Kiedy wybrać 6 miesięcy?",
        a: "Wariant 6-miesięczny jest szczególnie przydatny przy bardziej złożonych problemach i długoterminowych celach. Daje więcej czasu na przejście przez kilka etapów, większe modyfikacje planu, utrwalenie zachowań i zwiększenie samodzielności.",
      },
      {
        id: "po-zakonczeniu",
        q: "Co dzieje się po zakończeniu współpracy?",
        a: "Pod koniec procesu oceniamy, co zostało osiągnięte i czy dalsze prowadzenie rzeczywiście wniesie dodatkową wartość. Jeśli możesz działać samodzielnie, kończymy współpracę. Jeśli potrzebny jest kolejny etap, możemy ją kontynuować, a warunki ustalam indywidualnie.",
      },
      {
        id: "badania",
        q: "Czy przed rozpoczęciem współpracy muszę wykonać badania?",
        a: "Nie. Jeśli masz aktualne wyniki badań, prześlij je do analizy. Jeżeli ich nie masz, nie wykonuj przypadkowego pakietu badań na wszelki wypadek. Po analizie wywiadu ocenię, czy warto omówić z lekarzem dodatkową diagnostykę.",
      },
      {
        id: "leczenie",
        q: "Czy zajmujesz się leczeniem chorób?",
        a: "Dietetyk nie zastępuje lekarza. Mogę wspierać leczenie odpowiednio dobranym żywieniem i suplementacją oraz pomóc uporządkować informacje, wyniki i dalsze działania. Jeżeli problem wymaga diagnostyki lub leczenia lekarskiego, zaznaczam to podczas współpracy.",
      },
      {
        id: "choroby",
        q: "Czy mogę się zgłosić, jeśli mam chorobę przewlekłą, alergię lub nietolerancję?",
        a: "Tak, o ile problem mieści się w zakresie pracy dietetyka i może być wspierany żywieniowo. Każdy przypadek oceniam indywidualnie. Jeżeli wymaga równoległego prowadzenia przez lekarza lub innego specjalistę, mówię o tym wprost.",
      },
      {
        id: "pierwszenstwo",
        q: "Czy obecni pacjenci mają pierwszeństwo przed listą oczekujących?",
        a: "Tak. Osoby w aktywnej współpracy mogą zarezerwować kolejny etap przed przyjęciem nowej osoby z listy oczekujących. Decyzję o kontynuacji ustalamy najpóźniej 14 dni przed końcem aktualnego procesu.",
      },
      {
        id: "miejsca",
        q: "Co jeśli wszystkie miejsca są zajęte?",
        a: "Każdego pacjenta prowadzę osobiście, dlatego liczba miejsc jest ograniczona. Jeżeli nie mogę teraz rozpocząć nowej współpracy, możesz dołączyć do listy oczekujących. Skontaktuję się z Tobą, kiedy pojawi się możliwość rozpoczęcia pracy.",
      },
      {
        id: "raty",
        q: "Czy mogę płacić w ratach?",
        a: "Tak. Współpraca 3-miesięczna może być opłacona jednorazowo lub w 2 ratach, a 6-miesięczna jednorazowo lub w 2 albo 3 ratach.",
      },
    ],
    groups: [
      {
        id: "pytania-wspolpraca",
        title: "Jak wygląda współpraca",
        items: ["online", "jadlospis", "kalorie", "kontakt", "minimum", "szesc-miesiecy", "po-zakonczeniu"],
      },
      { id: "pytania-zdrowie", title: "Zdrowie i badania", items: ["badania", "leczenie", "choroby"] },
      { id: "pytania-miejsca", title: "Miejsca i płatności", items: ["pierwszenstwo", "miejsca", "raty"] },
    ],
  },

  contact: {
    title: "Chcesz rozpocząć współpracę?",
    text: "Ze względu na indywidualny charakter prowadzenia liczba osób, z którymi mogę jednocześnie pracować, jest ograniczona. Jeżeli aktualnie nie ma wolnych miejsc, możesz dołączyć do listy oczekujących.",
    stepsTitle: "Jak to wygląda?",
    steps: [
      { title: "Wypełnij formularz", text: "Krótko opisz swoją sytuację, najważniejszy problem i cel." },
      {
        title: "Wybierz wariant",
        text: "Współpraca 3 miesiące, 6 miesięcy, lub „nie wiem, który wariant będzie odpowiedni”.",
      },
      {
        title: "Poczekaj na kontakt",
        text: "Gdy pojawi się możliwość rozpoczęcia współpracy, skontaktuję się z Tobą i ustalimy dalsze kroki.",
      },
    ],
    formNote:
      "Nie musisz dokładnie wiedzieć, czego potrzebujesz. Opisz najważniejszy problem, dotychczasowe działania i to, czego oczekujesz od współpracy. Na tej podstawie łatwiej będzie ocenić, czy moja forma pracy jest dla Ciebie odpowiednia.",
    // Formularz zgłoszeniowy — pola, opcje i komunikaty z podstrony Kontakt w brief.pdf. Które pola są wymagane,
    // brief nie mówi: required to założenie prototypu (do potwierdzenia z klientem).
    form: {
      title: "Formularz zgłoszeniowy",
      fields: {
        name: { label: "Imię i nazwisko", required: true },
        age: { label: "Wiek" },
        email: { label: "Adres e-mail", required: true },
        reason: { label: "Z czym się zgłaszasz?", required: true },
        occupation: { label: "Czym się zajmujesz na co dzień?" },
        health: {
          label: "Opisz krótko swoje zdrowie",
          hint: "Jakie masz problemy? Czy cierpisz na jakieś choroby, nietolerancje, alergie, niedobory?",
        },
        goals: { label: "Jakie są Twoje oczekiwania i cele współpracy?" },
        extra: { label: "Dodatkowe informacje, które warto wiedzieć" },
      },
      variantLabel: "Interesuje mnie",
      variants: [
        { value: "3", label: "Współpraca 3-miesięczna" },
        { value: "6", label: "Współpraca 6-miesięczna" },
        { value: "nie-wiem", label: "Nie wiem, która będzie odpowiednia" },
      ],
      sourceLabel: "Skąd dowiedziałeś/aś się o mnie?",
      sources: ["Instagram", "YouTube", "Google", "Z polecenia", "Podcast / wywiad / wystąpienie", "Inne"],
      sourceOther: "Inne — jakie?",
      requiredNote: "Pola oznaczone gwiazdką są wymagane.",
      // W briefie "[Regulaminem współpracy]" to link — treść regulaminu jest na obecnej stronie klienta, do przeniesienia.
      consent:
        "Wysyłając zgłoszenie, potwierdzasz, że zapoznałeś/aś się z Regulaminem współpracy i akceptujesz jego postanowienia.",
      sentTitle: "Dziękuję za zgłoszenie.",
      sentText:
        "Jeśli pojawi się możliwość rozpoczęcia współpracy, skontaktuję się z Tobą mailowo. Zapis na listę nie zobowiązuje do rozpoczęcia współpracy.",
    },
    cta: "Wyślij zgłoszenie",
  },

  // ── Podstrony w Main (routing: każda zakładka nawigacji to osobna podstrona z dwiema sekcjami), 2026-09-28.
  // Treści z brief.pdf (strony Współpraca, O mnie, FAQ, Kontakt i blok o wystąpieniach), skrócone za zgodą klienta —
  // sens bez zmian, bez nowych twierdzeń.
  pages: {
    cooperation: {
      label: "Współpraca",
      title: "Indywidualna współpraca dietetyczna 1:1",
      lead: "To nie jest zakup jadłospisu ani zestawu uniwersalnych zaleceń. To okres indywidualnej pracy: analizujemy Twoją sytuację, ustalamy priorytety, wdrażamy zmiany, obserwujemy reakcję organizmu i regularnie dostosowujemy plan.",
      includesTitle: "Co zawiera współpraca?",
      // 17 punktów z briefu zebrane w 9 (sąsiednie punkty o analizie, raportach i aktualizacjach połączone).
      includes: [
        {
          title: "Wywiad i szczegółowa analiza",
          text: "Sposób odżywiania, objawy, historia zdrowotna, wyniki badań, leki i suplementy. Nie szukamy odchyleń za wszelką cenę, tylko tego, co ma znaczenie dla dalszego postępowania.",
        },
        {
          title: "Konsultacje online",
          text: "Omawiamy sytuację, priorytety i kolejne etapy. 2 konsultacje w wariancie 3-miesięcznym, 4 w 6-miesięcznym.",
        },
        {
          title: "Priorytety",
          text: "Nie poprawiamy wszystkiego jednocześnie. Wybieramy działania, które w danym momencie mają największe znaczenie.",
        },
        {
          title: "Indywidualny plan działania",
          text: "Konkretne zalecenia na najbliższy etap, możliwe do wdrożenia i dopasowane do Twojej sytuacji. Nie kilkunastostronicowa lista idealnych zmian.",
        },
        {
          title: "Dopasowane narzędzie żywieniowe",
          text: "Pełny jadłospis, elastyczny schemat posiłków, zasady komponowania dań, konkretne cele żywieniowe, modyfikacja tego, co już jesz, albo połączenie kilku metod.",
        },
        {
          title: "Suplementacja, jeśli ma sens",
          text: "Indywidualny plan tylko wtedy, gdy ma uzasadnienie. Suplementy nie są obowiązkowym elementem współpracy.",
        },
        {
          title: "Wskazanie dalszej diagnostyki",
          text: "Jeśli z wywiadu lub wyników wynika, że problem wymaga konsultacji lekarskiej albo dalszej diagnostyki, mówię o tym.",
        },
        {
          title: "Cotygodniowe raporty",
          text: "Raz w tygodniu krótkie podsumowanie, a nie sprawdzian z „trzymania diety”. Każdy raport analizuję i odpowiadam wskazówkami na kolejny tydzień.",
        },
        {
          title: "Bieżący kontakt i aktualizacje",
          text: "Pytania między raportami (odpowiadam w dni robocze, zwykle w ciągu 24 godzin). Plan, jadłospis albo sam sposób pracy zmieniamy, gdy wymagają tego reakcja organizmu, postępy lub nowe wyniki.",
        },
      ],
      // "Co jest największą wartością 3 miesięcy? Możemy przejść pełny cykl: analiza → wdrożenie → ocena → korekta…"
      // (brief, karta wariantu 3-miesięcznego). Opisy etapów z "Jak pracujemy?" i filarów, zdanie o 6 miesiącach
      // skrócone z karty wariantu 6-miesięcznego.
      cycle: {
        title: "Co jest największą wartością 3 miesięcy?",
        lead: "Możemy przejść pełny cykl. Zamiast przygotować plan i zostawić Cię z nim samemu, mamy czas sprawdzić, jak rzeczywiście funkcjonuje.",
        center: ["3 miesiące", "pełny cykl"],
        steps: [
          { label: "Analiza", text: "Wywiad, wyniki badań i zrozumienie problemu." },
          { label: "Wdrożenie", text: "Wprowadzasz zmiany w swoim codziennym życiu." },
          { label: "Ocena", text: "Na podstawie raportów sprawdzamy, co działa." },
          { label: "Korekta", text: "Plan jest na bieżąco dostosowywany." },
        ],
        longerLabel: "6 miesięcy",
        longer: "to przestrzeń na kilka etapów: szerszą zmianę sposobu odżywiania i stopniowe utrwalanie nowych zachowań.",
      },
      variantsTitle: "3 czy 6 miesięcy?",
      // Wiersz "Najlepiej sprawdzi się" z tabeli porównawczej briefu i wstępy do list "Dla kogo?".
      bestFor: [
        "Najlepiej sprawdzi się przy większości problemów wymagających prowadzenia.",
        "Najlepiej sprawdzi się przy bardziej złożonych i długoterminowych celach.",
      ],
      forWhomIntro: ["Ten wariant może być odpowiedni, jeśli:", "Wariant 6-miesięczny może być lepszy, jeśli:"],
      commonLabel: "W obu wariantach",
      compareLink: "Porównaj warianty",
    },

    about: {
      label: "O mnie",
      name: "Sebastian Dzuła",
      title: "Dietetyk kliniczny. Nauka, praktyka i zdrowy rozsądek.",
      intro:
        "Jestem dyplomowanym dietetykiem klinicznym, absolwentem Pomorskiego Uniwersytetu Medycznego w Szczecinie. W pracy łączę trzy rzeczy, których moim zdaniem nie powinno się rozdzielać:",
      pillars: ["aktualną wiedzę naukową", "doświadczenie kliniczne", "realne życie człowieka"],
      // Sekcja "Jak myślę o dietetyce" z podstrony O mnie w briefie (zasady = qualification.rules + closing).
      principlesTitle: "Jak myślę o dietetyce",
      // Pytanie z bloku "Teoria połączona z praktyką" (brief, podstrona O mnie) — w Third jako cytat.
      question: "Co z tego rzeczywiście ma znaczenie dla konkretnego człowieka?",
      closing: "Nawet najlepiej uzasadnione zalecenie nie zadziała, jeśli nie da się go wprowadzić w codziennym życiu.",
      whyTitle: "Dlaczego pracuję właśnie w ten sposób?",
      why: [
        {
          icon: "book",
          title: "Teoria połączona z praktyką",
          text: "Studia dały mi solidne podstawy, ale wiedza medyczna i żywieniowa nie stoi w miejscu. Regularnie analizuję nowe publikacje, przeglądy i zalecenia. Samo przeczytanie badań nie wystarcza: trzeba jeszcze odpowiedzieć, co z tego ma znaczenie dla konkretnego człowieka.",
        },
        {
          icon: "user",
          title: "Własne doświadczenia",
          text: "Sam doświadczyłem otyłości i trudnej relacji z jedzeniem. Wiem, że zmiana sposobu odżywiania to nie tylko wiedza i silna wola, i jak łatwo dieta zaczyna zajmować zbyt dużą część życia. Chcę, żeby jedzenie z czasem stało się jego normalną częścią.",
        },
        {
          icon: "stethoscope",
          title: "Doświadczenie kliniczne",
          text: "Podobne objawy mogą mieć bardzo różne przyczyny, więc nie upraszczam problemów bardziej, niż pozwalają na to informacje. Czasem najważniejszą decyzją dietetyka jest powiedzieć, że kolejny krok powinien wykonać lekarz. W wielu przypadkach współpracuję równolegle z innymi specjalistami.",
        },
        {
          icon: "mic",
          title: "Doświadczenie edukatora",
          text: "Tworzę materiały edukacyjne, występuję publicznie i regularnie tłumaczę tematy związane ze zdrowiem i żywieniem. To zmusza mnie do ciągłego aktualizowania wiedzy i krytycznego patrzenia również na własne przekonania.",
        },
        {
          icon: "cutlery",
          title: "Poza gabinetem",
          text: "Lubię dobrze zjeść, restauracje, podróże i aktywność fizyczną. Nie uważam, że zdrowie wymaga kontrolowania każdego posiłku, dlatego pomagam zbudować sposób jedzenia, który zostawia miejsce na normalne życie.",
        },
      ],
      // Końcowy komunikat marki z podstrony O mnie w briefie.
      brand: [
        "Najlepszy plan nie jest tym najbardziej idealnym.",
        "Jest tym, który potrafisz realizować również wtedy, gdy życie nie przebiega idealnie.",
      ],
    },

    media: {
      label: "Media i wystąpienia",
      title: "Edukuję również poza gabinetem",
      lead: "Występuję na konferencjach, w telewizji i w internecie. Biorę udział w programach, podcastach i innych formatach edukacyjnych, w których mówię o zdrowiu i odżywianiu bez mitów: merytorycznie, w oparciu o naukę, ale przystępnie i tak, żeby dało się to zastosować w praktyce.",
      // Podpisy = formaty z briefu (bez nazw wydarzeń i programów, których brief nie podaje).
      // position = kadr zdjęcia (object-position) w pionowej karcie 3:4.
      photos: [
        {
          src: asset("/photos/stage-konferencja.jpg"),
          caption: "Konferencje",
          alt: "Sebastian Dzuła na scenie podczas wykładu na konferencji",
          position: "50% 85%",
        },
        { src: asset("/photos/podcast-cityfit.jpg"), caption: "Podcasty", alt: "Sebastian Dzuła w studiu podcastu CityFit", position: "50% 40%" },
        { src: asset("/photos/panel-dyskusyjny.jpg"), caption: "Wystąpienia", alt: "Sebastian Dzuła mówi do mikrofonu na scenie", position: "50% 0%" },
        { src: asset("/photos/studio-zero.jpg"), caption: "Programy i wywiady", alt: "Sebastian Dzuła w studiu nagraniowym", position: "50% 0%" },
      ],
      // CTA z briefu: "Kontakt w sprawie wystąpień (link do standardowego formularza kontaktowego)".
      contactTitle: "Kontakt w sprawie wystąpień",
      contactText:
        "Zależy mi, żeby wiedza była zrozumiała i użyteczna. Suche dane są ważne, ale dopiero odpowiednia interpretacja pokazuje, co z nich wynika dla konkretnego człowieka.",
      form: {
        name: "Imię i nazwisko",
        email: "Adres e-mail",
        message: "Wiadomość",
        messageHint: "Czego dotyczy zaproszenie: wydarzenie, format, termin.",
        cta: "Wyślij wiadomość",
        sentTitle: "Dziękuję za wiadomość.",
      },
    },

    faq: {
      label: "FAQ",
      lead: "Nie ma tu Twojego pytania? Opisz swoją sytuację w formularzu.",
      // Dodatkowe CTA z briefu: "Nie wiesz, czy to dla Ciebie? Opisz swoją sytuację".
      unsureTitle: "Nie wiesz, czy to dla Ciebie?",
      unsureText:
        "Jeśli chcesz podejść do tematu kompleksowo i osiągnąć efekty na dłużej, opisz swoją sytuację. Nie musisz dokładnie wiedzieć, czego potrzebujesz.",
      unsureCta: "Opisz swoją sytuację",
      // Nad "W czym najczęściej pomagam?" (helpAreas) — zdanie z odpowiedzi FAQ o chorobach przewlekłych.
      helpLead: "Każdy przypadek oceniam indywidualnie.",
    },

    contact: {
      label: "Kontakt",
      toForm: "Przejdź do formularza",
      // "Dlaczego liczba miejsc jest ograniczona?" (brief, podstrona Współpraca) + komunikat po wysłaniu formularza
      // i odpowiedź FAQ o pierwszeństwie obecnych pacjentów.
      capacity: {
        lead: "Każdego pacjenta prowadzę osobiście.",
        actions: [
          { icon: "reports", label: "Analizuję cotygodniowe raporty" },
          { icon: "chat", label: "Odpowiadam na wiadomości" },
          { icon: "sliders", label: "Na bieżąco modyfikuję plan" },
        ],
        text: "Dlatego zgłoszenie jest też zapisem na listę oczekujących. Gdy pojawi się możliwość rozpoczęcia współpracy, skontaktuję się z Tobą mailowo. Zapis nie zobowiązuje do rozpoczęcia współpracy.",
        priority: "Osoby w aktywnej współpracy mogą zarezerwować kolejny etap, zanim przyjmę nową osobę z listy.",
      },
    },
  },

  // Z maila klienta (2026-10-21) do podstrony Oferta (dawniej Współpraca) w „Main - feedback” (Main74) — pełne brzmienia
  // podane przez klienta; starsze, skrócone wersje (helpAreas, qualification, process, packages.whyLimited) zostają dla
  // innych wersji bez zmian. Podstrony: Oferta / O mnie / FAQ / Kontakt / Regulamin (regulamin klient doślę).
  offerPage: {
    label: "Oferta",
    helpAreas: {
      title: "W czym najczęściej pomagam?",
      items: [
        {
          title: "Zdrowie i wyniki badań",
          text: [
            "Nieprawidłowe wyniki i niedobory pokarmowe: niedobór żelaza, niska ferrytyna, niska witamina B12 i innych składników, przewlekłe zmęczenie, problemy metaboliczne i sytuacje, w których trudno ustalić, gdzie leży problem i co rzeczywiście warto zmienić w diecie oraz suplementacji.",
          ],
        },
        {
          title: "Przewód pokarmowy",
          text: [
            "Wzdęcia, bóle brzucha, biegunki, zaparcia, refluks, zespół jelita drażliwego, trudności z tolerancją produktów oraz problemy, które wymagają stopniowego i uporządkowanego podejścia zamiast kolejnych przypadkowych eliminacji.",
          ],
        },
        {
          title: "Masa ciała i redukcja",
          text: [
            "Redukcja nie powinna być kolejnym kilkumiesięcznym okresem „bycia na diecie”.",
            "Pracujemy nad sposobem jedzenia, który pozwala osiągnąć cel, ale jednocześnie budujemy nawyki, elastyczność i podejście, które zwiększają szansę utrzymania efektów po zakończeniu redukcji.",
          ],
        },
        {
          title: "Codzienny sposób odżywiania",
          text: [
            "Nieregularność posiłków, podjadanie, organizacja jedzenia przy intensywnej pracy, aktywności, wyjazdach i życiu, które nie zawsze przebiega zgodnie z planem.",
          ],
        },
      ],
    },
    qualification: {
      title: "Ta współpraca nie jest dla każdego",
      notForIntro: "Moja oferta nie jest dla Ciebie, jeśli:",
      // Interpunkcja na końcach punktów ujednolicona (przecinek, kropka na końcu listy) — treść bez zmian.
      notFor: [
        "oczekujesz eliminacji wielu produktów „na wszelki wypadek” lub w ramach „mody”,",
        "szukasz wyłącznie gotowej rozpiski posiłków bez pracy nad sposobem odżywiania,",
        "w przypadku redukcji zależy Ci wyłącznie na szybkim efekcie na kilka tygodni, bez pracy nad nawykami i sposobem jedzenia, który ma funkcjonować również później.",
      ],
      bridge: "Ale jeśli chcesz podejść do tematu kompleksowo i osiągnąć efekty na dłużej, sprawdź poniższe warunki.",
      // Oferta, sekcja #dla-kogo (2026-10-30, wg scratch/oferta-dla-kogo r01 v4): punkty skrócone do dużych, przekreślanych
      // zdań i zdanie pod nagłówkiem (bridge z „warianty współpracy” zamiast „poniższe warunki”).
      notForShort: ["Oczekujesz eliminacji produktów „na wszelki wypadek”.", "Szukasz samej rozpiski posiłków.", "Liczy się tylko szybki efekt na kilka tygodni."],
      bridgeShort: "Ale jeśli chcesz podejść do tematu kompleksowo i osiągnąć efekty na dłużej, sprawdź warianty współpracy.",
      rulesTitle: "Kilka zasad, którymi kieruję się w pracy",
      rules: [
        "Nie każda dolegliwość wymaga suplementu.",
        "Nie każdy nieprawidłowy wynik da się poprawić dietą.",
        "Nie każda dieta musi być idealna, żeby była zdrowa.",
        "Nie ma sensu eliminować produktów bez konkretnego powodu.",
        "Nie zmieniamy dziesięciu rzeczy naraz, jeżeli wystarczą trzy najważniejsze.",
        "Jeśli coś wymaga diagnostyki lekarskiej, mówię o tym wprost.",
      ],
      closing: ["Celem nie jest perfekcyjny jadłospis.", "Celem jest poprawa zdrowia i sposób odżywiania, który da się utrzymać."],
    },
    process: {
      title: "Jak pracujemy?",
      // Kroki jak w process.steps (brzmienie z maila jest identyczne).
      lead: "Nie kupujesz ode mnie samego jadłospisu.",
      text: [
        "Współpraca jest procesem, podczas którego najpierw analizujemy sytuację, następnie ustalamy najważniejsze działania, wdrażamy je i sprawdzamy, jak funkcjonują w praktyce.",
        "Na podstawie raportów, objawów, wyników i Twojej informacji zwrotnej plan może być aktualizowany.",
      ],
      cta: "Zobacz szczegóły współpracy",
    },
    // Lead hero podstrony 1:1 z brief.pdf (strona „Współpraca”, akapit pierwszy).
    lead: "Nie jest to zakup jadłospisu ani zestawu uniwersalnych zaleceń. To okres indywidualnej pracy, podczas którego analizujemy Twoją sytuację, ustalamy priorytety, wdrażamy zmiany, obserwujemy reakcję organizmu i regularnie dostosowujemy plan.",
    // Drugi akapit hero 1:1 z brief.pdf (strona „Współpraca”) — MAIN DZULA poprawki (2026-10-26).
    leadVariants:
      "Dostępne są dwa warianty współpracy: 3 i 6 miesięcy. Oba obejmują analizę, konsultacje, stały kontakt, raporty i możliwość aktualizacji planu. Różnią się czasem pracy, liczbą konsultacji i zakresem możliwych etapów.",
    // Karty wariantów 1:1 z brief.pdf (strona „Współpraca”: „Dla kogo?” i wartość wariantu) — MAIN DZULA poprawki (2026-10-26).
    variantDetails: [
      {
        forWhom: [
          "masz konkretny problem, który wymaga prowadzenia w czasie,",
          "chcesz poprawić sposób odżywiania i potrzebujesz pomocy we wdrożeniu zmian,",
          "pracujemy nad redukcją masy ciała,",
          "potrzebujesz uporządkować dietę przy problemach zdrowotnych,",
          "ważna jest regularna analiza postępów i możliwość modyfikacji zaleceń,",
          "nie potrzebujesz półrocznego, wieloetapowego procesu.",
        ],
        valueTitle: "Co jest największą wartością 3 miesięcy?",
        value: [
          "Możemy przejść pełny cykl: analiza → wdrożenie → ocena → korekta.",
          "Zamiast przygotować plan i pozostawić Cię z nim samemu, mamy czas sprawdzić, jak rzeczywiście funkcjonuje.",
        ],
      },
      {
        forWhom: [
          "masz za sobą wiele wcześniejszych prób i chcesz podejść do zmiany sposobu jedzenia długoterminowo,",
          "problem jest bardziej złożony,",
          "pracujemy nad kilkoma elementami jednocześnie,",
          "potrzebne jest obserwowanie efektów przez dłuższy czas,",
          "celem jest większa redukcja masy ciała,",
          "zależy Ci nie tylko na rozpoczęciu zmian, ale również na ich utrwaleniu,",
          "oczekujesz częstszych konsultacji na żywo w trakcie procesu,",
          "przewidujemy kilka etapów modyfikacji planu.",
        ],
        valueTitle: "",
        value: [
          "Sześć miesięcy daje większą przestrzeń na problemy wymagające kilku etapów, szerszą zmianę sposobu odżywiania i stopniowe utrwalanie nowych zachowań.",
        ],
      },
    ],
    // Rozwijana sekcja pod CTA — 17 punktów 1:1 z brief.pdf (strona „Współpraca”, „CO ZAWIERA WSPÓŁPRACA?”).
    includesTitle: "Co zawiera współpraca?",
    includes: [
      {
        title: "Szczegółowy wywiad zdrowotny i żywieniowy",
        text: ["Przed rozpoczęciem pracy chcę możliwie dobrze poznać Twoją sytuację, dotychczasowy sposób odżywiania, objawy, historię zdrowotną i główne trudności."],
      },
      {
        title: "Analiza historii zdrowotnej",
        text: ["Uwzględniam dotychczasowe rozpoznania, przebieg leczenia, wcześniejsze problemy i informacje istotne z punktu widzenia sposobu odżywiania."],
      },
      {
        title: "Analiza wyników badań",
        text: [
          "Jeśli masz aktualne wyniki, analizuję je razem z pozostałymi informacjami.",
          "Nie szukamy odchyleń za wszelką cenę. Interesuje nas przede wszystkim to, czy dany wynik ma znaczenie dla dalszego postępowania.",
        ],
      },
      {
        title: "Analiza dotychczasowego sposobu odżywiania",
        text: ["Sprawdzamy nie tylko co jesz, ale również kiedy, w jakich warunkach, jak wygląda regularność i które elementy mogą utrudniać osiągnięcie celu."],
      },
      {
        title: "Analiza stosowanych leków i suplementów",
        text: ["Uwzględniam farmakoterapię i aktualną suplementację, ponieważ mogą wpływać zarówno na sposób żywienia, jak i interpretację części problemów."],
      },
      {
        title: "Konsultacje online",
        text: [
          "Konsultacja nie służy jedynie przekazaniu zaleceń.",
          "Wspólnie omawiamy sytuację, ustalamy priorytety i kolejne etapy działania.",
          "W wariancie 3-miesięcznym odbywają się 2 konsultacje online. W wariancie 6-miesięcznym odbywają się 4 konsultacje online.",
        ],
      },
      {
        title: "Ustalenie problemów i priorytetów",
        text: ["Nie próbujemy poprawić wszystkiego jednocześnie.", "Wybieramy działania, które w danym momencie mają największe znaczenie."],
      },
      {
        title: "Indywidualny plan działania",
        text: [
          "Po analizie otrzymujesz konkretne zalecenia dotyczące najbliższego etapu.",
          "Nie jest to automatycznie kilkunastostronicowa lista idealnych zmian.",
          "Plan ma być konkretny, możliwy do wdrożenia i dopasowany do Twojej sytuacji.",
        ],
      },
      {
        title: "Dopasowane narzędzie żywieniowe",
        text: ["Nie każdy potrzebuje klasycznego jadłospisu.", "W zależności od przypadku możemy pracować na:"],
        list: [
          "pełnym jadłospisie,",
          "bardziej elastycznym schemacie posiłków,",
          "zasadach komponowania posiłków,",
          "konkretnych celach żywieniowych,",
          "modyfikacji tego, co już jesz,",
          "połączeniu kilku metod.",
        ],
      },
      {
        title: "Zalecenia dotyczące suplementacji",
        text: ["Jeżeli suplementacja ma uzasadnienie, przygotowuję indywidualny plan.", "Nie traktuję suplementów jako obowiązkowego elementu każdej współpracy."],
      },
      {
        title: "Wskazanie dalszej diagnostyki lub konsultacji lekarskiej",
        text: ["Jeżeli z wywiadu lub wyników wynika, że dany problem powinien zostać skonsultowany z lekarzem albo wymaga dalszej diagnostyki, informuję o tym."],
      },
      {
        title: "Cotygodniowe raporty",
        text: [
          "Raz w tygodniu przesyłasz krótkie podsumowanie.",
          "Raport nie jest sprawdzianem z tego, czy „trzymałeś dietę”.",
          "Pozwala mi zobaczyć, co działa, gdzie pojawiają się trudności i co warto zmienić.",
        ],
      },
      {
        title: "Indywidualna informacja zwrotna",
        text: ["Każdy raport analizuję i na jego podstawie otrzymujesz informację zwrotną oraz ewentualne wskazówki na kolejny tydzień."],
      },
      {
        title: "Bieżący kontakt podczas współpracy",
        text: ["Pomiędzy raportami możesz zadawać pytania związane z realizacją zaleceń i sytuacjami pojawiającymi się w trakcie współpracy."],
      },
      {
        title: "Regularne modyfikowanie planu",
        text: [
          "Plan nie jest zamknięty na trzy czy sześć miesięcy.",
          "Jeżeli sytuacja tego wymaga, zmieniamy go na podstawie reakcji organizmu, postępów i Twojej informacji zwrotnej.",
        ],
      },
      {
        title: "Aktualizacja jadłospisu lub sposobu pracy",
        text: [
          "Jeżeli korzystamy z jadłospisu, może on zostać zmodyfikowany lub szerzej zaktualizowany.",
          "Jeśli okaże się, że inne narzędzie będzie lepsze niż jadłospis, możemy również zmienić sam sposób pracy.",
        ],
      },
      {
        title: "Analiza nowych informacji i wyników pojawiających się w trakcie",
        text: ["Jeżeli w trakcie współpracy wykonujesz badania związane z prowadzonym problemem albo pojawiają się nowe istotne informacje, uwzględniamy je w dalszym planie działania."],
      },
    ],
    // „Jak wygląda proces?” z kart wariantów w brief.pdf 1:1 (etykiety jak w briefie; na Ofercie w kartach wariantów).
    processTitle: "Jak wygląda proces?",
    timelines: [
      [
        { label: "Start", text: "Wywiad → analiza → pierwsza konsultacja → ustalenie priorytetów" },
        { label: "Tydzień 1–5", text: "Wdrożenie pierwszych działań → cotygodniowe raporty → bieżące korekty" },
        { label: "Około 6. tygodnia", text: "Druga konsultacja → podsumowanie pierwszego etapu → aktualizacja planu" },
        { label: "Tydzień 7–12", text: "Drugi etap → dalsze modyfikacje → budowanie większej samodzielności" },
        { label: "Koniec 3. miesiąca", text: "Podsumowanie → ocena efektów → decyzja o dalszym kierunku" },
      ],
      [
        { label: "Miesiąc 1", text: "Analiza sytuacji, ustalenie priorytetów i pierwsze zmiany" },
        { label: "Miesiąc 2", text: "Ocena reakcji, pierwsze korekty i dostosowanie planu" },
        { label: "Miesiąc 3", text: "Podsumowanie pierwszego etapu i większa aktualizacja sposobu działania" },
        { label: "Miesiąc 4", text: "Przejście do kolejnego etapu i stopniowe zwiększanie elastyczności" },
        { label: "Miesiąc 5", text: "Utrwalanie zachowań oraz sprawdzanie planu w różnych sytuacjach" },
        { label: "Miesiąc 6", text: "Większa samodzielność, podsumowanie procesu i plan dalszego działania" },
      ],
    ],
    // Zdanie pod procesem w karcie 6 miesięcy (brief.pdf).
    sixNote: "W trakcie współpracy odbywają się 4 konsultacje online, rozmieszczone w kluczowych momentach procesu.",
    // „Dlaczego 6 miesięcy?” 1:1 z brief.pdf (bold „co wydarzy się później” jak w briefie).
    whyLonger: {
      title: "Dlaczego 6 miesięcy?",
      lead: "W przypadku większych zmian czas jest jednym z najważniejszych elementów.",
      paragraphs: [
        ["Nie chodzi o to, żeby przez pół roku być „na diecie”."],
        ["Chodzi o to, żeby przejść przez różne sytuacje, problemy i etapy, stopniowo zwiększając elastyczność oraz samodzielność."],
        ["Szczególnie przy redukcji masy ciała zależy mi nie tylko na tym, ile kilogramów uda się stracić podczas współpracy."],
        ["Równie ważne jest to, ", { bold: "co wydarzy się później" }, "."],
        ["Dlatego pracujemy nad sposobem odżywiania, który może funkcjonować również przy pracy, wyjazdach, restauracjach, gorszym tygodniu i normalnym życiu."],
      ],
      closing: "Redukcja ma być etapem, a nie kolejną dietą, po której trzeba zaczynać wszystko od początku.",
    },
    // „Co po zakończeniu?” 1:1 z brief.pdf (w briefie nagłówek z literówką „O PO ZAKOŃCZENIU?”).
    afterEnding: {
      title: "Co po zakończeniu?",
      lead: "Nie zakładam, że współpraca powinna trwać bez końca.",
      checksIntro: "Pod koniec procesu wspólnie oceniamy:",
      checks: ["co udało się osiągnąć,", "które problemy zostały rozwiązane,", "nad czym nadal warto pracować,", "czy dalsze prowadzenie rzeczywiście wniesie dodatkową wartość."],
      self: "Jeżeli jesteś gotowy działać samodzielnie, właśnie do tego dążymy.",
      next: ["Jeżeli potrzebny jest kolejny etap, ", { bold: "możliwość i forma przedłużenia współpracy ustalana jest indywidualnie po zakończeniu aktualnego procesu." }],
    },
    // Tabela „3 CZY 6 MIESIĘCY?” 1:1 z brief.pdf. true = ptaszek, false = brak (w PDF puste komórki; ptaszki jak
    // w packages.comparisonRows), tekst = wartość z tabeli.
    comparison: {
      title: "3 czy 6 miesięcy?",
      // Odpowiedź opisowa zamiast tabeli na Ofercie (komentarz 2026-10-30: tabela powtarzała cennik). Tylko fakty z tabeli
      // wyżej, z packages.tiers i z FAQ „Kiedy wybrać 6 miesięcy?” — bez cen.
      answer: {
        common: "Oba warianty obejmują to samo: analizę, indywidualny plan działania, jadłospis lub inne dopasowane narzędzie, cotygodniowe raporty, bieżący kontakt oraz aktualizacje planu. Różnią się czasem, liczbą konsultacji i liczbą etapów, przez które możemy przejść.",
        variants: [
          {
            name: "3 miesiące",
            text: "12 tygodni i 2 konsultacje online. Wystarczą, żeby przejść pełny cykl: analiza, wdrożenie, ocena i korekta. Sprawdzą się przy większości problemów, które wymagają prowadzenia w czasie.",
          },
          {
            name: "6 miesięcy",
            text: "24 tygodnie i 4 konsultacje online. Więcej czasu na kilka etapów, większe zmiany planu, utrwalenie nowych zachowań i pracę nad samodzielnością. Dla bardziej złożonych problemów i długoterminowych celów, np. większej redukcji masy ciała.",
          },
        ],
      },
      columns: ["3 miesiące", "6 miesięcy"],
      rows: [
        ["Czas współpracy", "12 tygodni", "24 tygodnie"],
        ["Konsultacje online", "2", "4"],
        ["Cotygodniowe raporty", true, true],
        ["Bieżący kontakt", true, true],
        ["Indywidualny plan działania", true, true],
        ["Jadłospis lub inne dopasowane narzędzie", true, true],
        ["Aktualizacje planu", true, true],
        ["Aktualizacje jadłospisu", true, true],
        ["Analiza nowych wyników", true, true],
        ["Możliwość pracy wieloetapowej", false, "rozszerzona"],
        ["Praca nad samodzielnością", false, "rozszerzona"],
        ["Cena", "1400 zł", "2500 zł"],
        ["Najlepiej sprawdzi się", "większość problemów wymagających prowadzenia", "bardziej złożone i długoterminowe cele"],
      ],
    },
    // Sekcja z podstrony „O mnie” w brief.pdf 1:1 — na O mnie zamiast osobnej podstrony Media (mail klienta 2026-10-21).
    speaking: {
      title: "Wystąpienia i działalność edukacyjna",
      text: [
        "Poza indywidualną pracą z pacjentami występuję publicznie na konferencjach, w telewizji i w internecie. Biorę udział w programach, podcastach i innych formatach edukacyjnych, w których mówię o zdrowiu i odżywianiu bez mitów, w oparciu o merytorykę i naukę.",
        "Zależy mi jednak, żeby wiedza była zrozumiała i użyteczna. Suche dane są ważne, ale dopiero odpowiednia interpretacja pokazuje, co z nich wynika dla konkretnego człowieka.",
      ],
      cta: "Kontakt w sprawie wystąpień",
    },
    whyLimited: {
      title: "Dlaczego liczba miejsc jest ograniczona?",
      text: [
        "Każdego pacjenta prowadzę osobiście. Analizuję cotygodniowe raporty, odpowiadam na wiadomości i na bieżąco modyfikuję plan. Dlatego liczba osób, z którymi mogę jednocześnie pracować, jest ograniczona.",
        "Jeżeli aktualnie nie mam wolnego miejsca, możesz dołączyć do listy oczekujących. Skontaktuję się z Tobą, gdy pojawi się możliwość rozpoczęcia współpracy.",
      ],
    },
  },

  // Podstrona „O mnie” 1:1 z brief.pdf (strony 13–16) — w „feedback v2” (Main75). Jedyna zmiana: literówka
  // „współpracuje” → „współpracuję” (Doświadczenie kliniczne). Sekcja wystąpień: offerPage.speaking.
  // Przemiany pacjentów — od Sebastiana (mail 2026-11-26): „autentyczne, zmienione imiona”. Teksty 1:1 z maila;
  // w „effect” fragmenty pogrubione w mailu oznaczone jako { b: "…" }.
  patientCases: [
    {
      name: "Lucyna",
      problem: "Lucyna zmagała się z anemią i pogarszającym się samopoczuciem, mimo aktywnego stylu życia. Przyjmowanie żelaza powodowało wzdęcia, a dotychczasowe działania nie rozwiązywały problemu. W tle były mięśniaki macicy i planowana operacja jej usunięcia.",
      goal: "Priorytetem było przygotowanie żywieniowe do operacji, uzupełnianie niedoborów i wsparcie rekonwalescencji. Dopasowaliśmy jedzenie oraz suplementację do wyników i tolerancji przewodu pokarmowego. Pracę nad sylwetką podporządkowaliśmy aktualnym potrzebom zdrowotnym.",
      change: "Uporządkowaliśmy odżywianie i przygotowanie do zabiegu, uwzględniając żywieniowe elementy protokołu ERAS. Po operacji dostosowaliśmy plan do regeneracji i stopniowego powrotu do codzienności. Gdy stan zdrowia się poprawił, mogliśmy skupić się na sylwetce, budowaniu mięśni i sprawności.",
      effect: ["Dziesięć tygodni po operacji hemoglobina wynosiła ", { b: "13,5 g/dl" }, ", a ferrytyna ", { b: "46,7 ng/ml" }, ". Lucyna zgłaszała lepsze samopoczucie, kondycję oraz mocniejsze włosy i paznokcie. Leczenie operacyjne i wsparcie żywieniowe pozwoliły jej przejść do kolejnego etapu dbania o zdrowie."],
    },
    {
      name: "Monika",
      problem: "Pani Monika od około dziesięciu lat zmagała się z bólami brzucha, wzdęciami i obawą przed jedzeniem. Jadła głównie wegetariańsko, miała niską ferrytynę, wypadające włosy i słabe paznokcie. Chciała schudnąć, ale większe porcje budziły lęk przed przybieraniem na wadze.",
      goal: "Chcieliśmy przywrócić komfort po posiłkach, poprawić odżywienie i przeprowadzić redukcję dopasowaną do jej życia. Uwzględniliśmy pracę, aktywność oraz ograniczenia związane z łuszczycowym zapaleniem stawów. Ważnym celem było odzyskanie swobody jedzenia, również podczas wyjazdów i spotkań ze znajomymi.",
      change: "Wprowadziliśmy pełniejsze, sycące posiłki i stopniowo przeszliśmy od jadłospisu do samodzielnych wyborów. Zadbaliśmy o białko i uzupełnianie żelaza, istotnie podnosząc ferrytynę przy zachowaniu diety głównie wegetariańskiej. Monika nauczyła się oceniać postępy również przez siłę, sprawność i samopoczucie, bez uzależniania satysfakcji od liczby na wadze.",
      effect: ["Monika zgłosiła ", { b: "9 cm mniej w obwodzie brzucha" }, ", ustąpienie dolegliwości jelitowych, więcej energii oraz poprawę kondycji włosów i paznokci. Jak napisała: ", { b: "„Po latach znowu cieszę się jedzeniem i się go nie boję!”" }],
    },
    {
      name: "Paweł",
      problem: "Pan Paweł chciał poprawić zdrowie i sylwetkę, ale obawiał się większej ilości jedzenia i produktów uznawanych za „niezdrowe”. Zmagał się z zaburzeniami lękowymi i depresyjnymi, zmęczeniem oraz dolegliwościami trawiennymi. Kolejne konsultacje, diagnostyka spadków glukozy i zaburzeń gospodarki wapniowej oraz operacja pęcherzyka żółciowego dodatkowo utrudniały codzienne funkcjonowanie.",
      goal: "Celem było stworzenie sposobu odżywiania, który wspiera zdrowie i daje się utrzymać również w trudniejszych okresach. Pracowaliśmy nad poprawą wyników, energii i relacji z jedzeniem, uwzględniając leczenie oraz aktualne możliwości. Zależało nam, żeby dbanie o siebie przestało oznaczać nieustanną kontrolę i presję.",
      change: "Stopniowo zwiększyliśmy podaż energii i różnorodność posiłków, oswajając obawy związane z jedzeniem. W epizodach depresyjnych upraszczaliśmy plan i korzystaliśmy z gotowych produktów, stawiając zdrowie psychiczne na pierwszym miejscu. Gdy wróciły siły i przyjemność z ruchu, dopasowaliśmy odżywianie do coraz większej aktywności, aż po bieganie dystansu półmaratonu.",
      effect: ["Paweł obserwował poprawę lipidogramu, snu, komfortu trawiennego i wydolności, a wypracowane nawyki pozwalały mu funkcjonować bez ciągłego liczenia kalorii. Podsumował to słowami: ", { b: "„Mam poczucie, że wszystko jest wreszcie na swoim miejscu i odzyskałem swoje życie.”" }],
    },
  ],

  aboutPage: {
    title: "Dietetyk kliniczny. Nauka, praktyka i zdrowy rozsądek.",
    lead: "Jestem dyplomowanym dietetykiem klinicznym, absolwentem Pomorskiego Uniwersytetu Medycznego w Szczecinie.",
    threeIntro: "W swojej pracy staram się łączyć trzy rzeczy, które moim zdaniem nie powinny być od siebie oddzielane:",
    three: ["aktualną wiedzę naukową", "doświadczenie kliniczne", "realne życie człowieka"],
    threeClosing: "Bo nawet najlepiej uzasadnione zalecenie nie będzie skuteczne, jeśli nie da się go wprowadzić w codziennym życiu.",
    whyTitle: "Dlaczego pracuję właśnie w ten sposób?",
    why: [
      {
        title: "Teoria połączona z praktyką",
        text: [
          "Studia dały mi solidne podstawy z zakresu dietetyki, ale wiedza medyczna i żywieniowa nie stoi w miejscu.",
          "Regularnie analizuję nowe publikacje, przeglądy i zalecenia, żeby aktualizować sposób pracy i nie opierać prowadzenia pacjentów na przekonaniach sprzed kilku lat.",
          "Jednocześnie samo przeczytanie badań nie wystarcza. Trzeba jeszcze odpowiedzieć na pytanie:",
        ],
        highlight: "co z tego rzeczywiście ma znaczenie dla konkretnego człowieka?",
      },
      {
        title: "Własne doświadczenia",
        text: [
          "Wiem, że zmiana sposobu odżywiania nie jest wyłącznie kwestią wiedzy, silnej woli ani znajomości kalorii.",
          "Wiem również, jak łatwo dieta może zacząć zajmować zdecydowanie zbyt dużą część życia.",
          "Dlatego nie zależy mi na tym, żeby pacjent przez lata był „na diecie”.",
        ],
        highlight: "Chcę, żeby sposób odżywiania z czasem stał się normalną częścią życia.",
      },
      {
        title: "Doświadczenie kliniczne",
        text: [
          "Praca z pacjentami nauczyła mnie, że podobne objawy mogą mieć bardzo różne przyczyny.",
          "Dlatego staram się nie upraszczać problemów bardziej, niż pozwalają na to dostępne informacje.",
        ],
        list: ["Nie każdy objaw wynika z niedoboru.", "Nie każdy wynik wymaga suplementacji.", "Nie każdy problem da się rozwiązać dietą."],
        after:
          "I czasami niezbędną decyzją dietetyka jest powiedzenie pacjentowi, że kolejny krok powinien wykonać lekarz i w wielu procesach równolegle współpracuję z różnymi specjalistami, aby kompleksowo zająć się problemami pacjenta.",
      },
      {
        title: "Doświadczenie edukatora",
        text: [
          "Duża część mojej pracy odbywa się również poza indywidualnymi konsultacjami.",
          "Tworzę materiały edukacyjne, występuję publicznie i regularnie tłumaczę tematy związane ze zdrowiem i żywieniem.",
          "To zmusza mnie do ciągłego aktualizowania wiedzy i krytycznego patrzenia również na własne przekonania.",
        ],
      },
    ],
    principlesTitle: "Jak myślę o dietetyce",
    principles: [
      "Nie każda dolegliwość wymaga suplementu.",
      "Nie każdy nieprawidłowy wynik da się poprawić dietą.",
      "Nie każda dieta musi być idealna, żeby była zdrowa.",
      "Nie eliminuję produktów bez konkretnego powodu.",
      "Nie zmieniamy dziesięciu rzeczy naraz, jeśli wystarczą trzy najważniejsze.",
      "Jeżeli coś wymaga diagnostyki lekarskiej, mówię o tym wprost.",
    ],
    principlesClosing: ["Celem nie jest perfekcyjny jadłospis.", "Celem jest poprawa zdrowia i sposób odżywiania, który można utrzymać."],
    science: {
      title: "Nauka połączona z praktyką",
      text: [
        "Studia dały mi podstawy z zakresu dietetyki klinicznej, ale równie ważne jest dla mnie ciągłe aktualizowanie wiedzy.",
        "Regularnie analizuję nowe publikacje i staram się przekładać je na rozwiązania, które można rzeczywiście zastosować.",
        "Nie interesuje mnie tworzenie zaleceń, które wyglądają świetnie na papierze, ale rozpadają się przy pierwszym bardziej intensywnym tygodniu.",
      ],
      highlight: "Najlepsze rozwiązania to te, które można realizować również wtedy, gdy życie nie przebiega idealnie.",
    },
    outside: {
      title: "Poza gabinetem",
      text: [
        "Lubię dobrze zjeść.",
        "Lubię restauracje, podróże, aktywność fizyczną i sytuacje, w których jedzenie jest po prostu przyjemnością.",
        "Nie uważam, że kalorie są najważniejszą rzeczą w życiu ani że zdrowie wymaga ciągłego kontrolowania każdego posiłku.",
        "I właśnie dlatego w swojej pracy nie próbuję tworzyć świata, w którym wszystko kręci się wokół diety.",
      ],
      highlight: "Chcę raczej pomóc Ci zbudować sposób jedzenia, który pozostawia miejsce również na normalne życie.",
    },
    brand: {
      lines: ["Najlepszy plan nie jest tym najbardziej idealnym.", "Jest tym, który potrafisz realizować również wtedy, gdy życie nie przebiega idealnie."],
      text: [
        "Dlatego nie chcę dawać Ci tylko kolejnej diety.",
        "Chcę pomóc Ci zrozumieć, co naprawdę warto zmienić, dlaczego to robimy i jak przełożyć te zmiany na normalne życie.",
      ],
    },
  },

  footer: {
    name: "Sebastian Dzuła",
    title: "mgr dietetyki, dietetyk kliniczny",
    tagline: "Współpraca online | Edukacja zdrowotna | Wystąpienia i media",
    links: ["Instagram", "Kontakt", "Regulamin", "Polityka prywatności"],
  },
};
