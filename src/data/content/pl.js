// Polish content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'W dorzeczach i miastach nadmorskich Europy coraz częstsze ekstremalne opady i podnoszący się poziom morza pchają ryzyko powodziowe poza historyczne normy. Te przypadki adaptacji obejmują główne ścieżki adaptacji: zabezpieczenie ludzi i mienia, przygotowanie społeczności do reagowania, odtwarzanie naturalnych buforów oraz modernizację systemów odwadniających, na których polegają miasta.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Zmniejszenie narażenia ludności na powodzie',
        goal: 'Zmniejszenie liczby ludzi i mienia narażonych na ryzyko powodziowe.',
        tags: ['Narażenie', 'Zagospodarowanie terenu'],
      },
      'improve-flood-preparedness': {
        title: 'Poprawa gotowości na powodzie',
        goal: 'Poprawa wczesnego ostrzegania i gotowości na sytuacje kryzysowe.',
        tags: ['Gotowość', 'Wczesne ostrzeganie'],
      },
      'nature-based-flood-protection': {
        title: 'Wzmocnienie ochrony przeciwpowodziowej opartej na przyrodzie',
        goal: 'Wykorzystanie odtwarzania ekosystemów do ograniczenia skutków powodzi.',
        tags: ['Adaptacja', 'Rozwiązania oparte na przyrodzie'],
      },
      'improve-urban-drainage': {
        title: 'Poprawa odwodnienia miejskiego',
        goal: 'Ograniczenie skutków podtopień miejskich.',
        tags: ['Infrastruktura', 'Miejskie'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Fale upałów stają się dłuższe i intensywniejsze w Europie Południowej i Środkowej, obciążając systemy zdrowia publicznego oraz infrastrukturę miejską zaprojektowaną dla chłodniejszego klimatu. Te przypadki adaptacji dotyczą narażenia w miastach, ochrony wrażliwych mieszkańców oraz właściwości termicznych budynków.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Zmniejszenie narażenia na upał w mieście',
        goal: 'Obniżenie temperatury otoczenia i powierzchni w gęsto zabudowanych obszarach miejskich.',
        tags: ['Narażenie', 'Zieleń miejska'],
      },
      'protect-vulnerable-heat': {
        title: 'Ochrona osób wrażliwych przed falami upałów',
        goal: 'Poprawa wczesnego ostrzegania i reagowania kryzysowego dla mieszkańców w grupie ryzyka.',
        tags: ['Gotowość', 'Zdrowie publiczne'],
      },
      'building-thermal-resilience': {
        title: 'Poprawa odporności termicznej budynków',
        goal: 'Ograniczenie narażenia na upał wewnątrz budynków dzięki remontom i normom projektowym.',
        tags: ['Adaptacja', 'Budynki'],
      },
    },
  },
  drought: {
    intro:
      'Spadek opadów i rosnące zapotrzebowanie na nawadnianie wywierają presję na zasoby wodne regionu śródziemnomorskiego. Te przypadki adaptacji obejmują ograniczenie zapotrzebowania na wodę, ochronę produkcji rolnej w suchych latach oraz rozwój niekonwencjonalnych źródeł wody.',
    recipes: {
      'water-use-efficiency': {
        title: 'Poprawa efektywności zużycia wody',
        goal: 'Ograniczenie pozarolniczego zapotrzebowania na wodę i strat w sieci.',
        tags: ['Adaptacja', 'Zaopatrzenie w wodę'],
      },
      'agricultural-drought-resilience': {
        title: 'Wzmocnienie odporności rolnictwa na suszę',
        goal: 'Utrzymanie produkcji rolnej w suchych latach.',
        tags: ['Adaptacja', 'Rolnictwo'],
      },
      'increase-water-reuse': {
        title: 'Zwiększenie ponownego wykorzystania wody',
        goal: 'Rozwój niekonwencjonalnych źródeł wody w celu zmniejszenia zależności od opadów.',
        tags: ['Adaptacja', 'Zaopatrzenie w wodę'],
      },
    },
  },
  agriculture: {
    intro:
      'Zmieniające się wzorce opadów, stres cieplny i nowa presja szkodników zmieniają to, co i jak mogą uprawiać rolnicy. Te przypadki adaptacji obejmują dywersyfikację upraw, wspólne zarządzanie glebą i wodą oraz wzmocnienie siatek bezpieczeństwa, które pomagają gospodarstwom przetrwać zły sezon.',
    recipes: {
      'diversify-crops': {
        title: 'Dywersyfikacja upraw dla odporności klimatycznej',
        goal: 'Ograniczenie ryzyka klimatycznego związanego z zależnością od jednej uprawy poprzez dywersyfikację.',
        tags: ['Adaptacja', 'Planowanie upraw'],
      },
      'soil-water-management': {
        title: 'Poprawa gospodarki glebą i wodą',
        goal: 'Wzmocnienie odporności gleby, aby amortyzowała zarówno suszę, jak i ulewne deszcze.',
        tags: ['Adaptacja', 'Zdrowie gleby'],
      },
      'farmer-early-warning-insurance': {
        title: 'Wzmocnienie wczesnego ostrzegania i ubezpieczeń dla rolników',
        goal: 'Pomoc gospodarstwom w przewidywaniu i finansowym przetrwaniu złego sezonu.',
        tags: ['Gotowość', 'Transfer ryzyka'],
      },
    },
  },
  wildfire: {
    intro:
      'Dłuższe suche okresy i większe nagromadzenie materiału palnego znacznie wydłużają ryzyko pożarów lasów w Europie Południowej poza tradycyjny letni szczyt. Te przypadki adaptacji dotyczą ograniczenia ilości materiału palnego, poprawy wykrywania i reagowania oraz gotowości społeczności żyjących na styku zabudowy i terenów dzikich.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Ograniczenie ilości materiału palnego w lasach',
        goal: 'Zmniejszenie ilości i ciągłości palnej roślinności na obszarach wysokiego ryzyka.',
        tags: ['Ograniczanie ryzyka', 'Zarządzanie gruntami'],
      },
      'wildfire-detection-response': {
        title: 'Poprawa wczesnego wykrywania i reagowania na pożary lasów',
        goal: 'Ograniczenie rozprzestrzeniania się ognia dzięki szybszemu wykrywaniu i pierwszej interwencji.',
        tags: ['Gotowość', 'Wczesne ostrzeganie'],
      },
      'community-wildfire-preparedness': {
        title: 'Wzmocnienie gotowości społeczności na pożary lasów',
        goal: 'Wzmocnienie zdolności zagrożonych społeczności do przygotowania się na pożary i przetrwania ich.',
        tags: ['Gotowość', 'Społeczność'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Podnoszący się poziom morza, sztormy przypływowe i erozja wybrzeża zbiegają się na nisko położonych wybrzeżach Europy. Te przypadki adaptacji obejmują ograniczenie narażenia na erozję, wzmocnienie ochrony wybrzeża oraz planowanie obszarów, na których wycofanie się jest najbardziej odpornym rozwiązaniem długoterminowym.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Zmniejszenie narażenia na erozję wybrzeża',
        goal: 'Ograniczenie zabudowy i narażenia mienia na aktywnie erodujących obszarach nadmorskich.',
        tags: ['Narażenie', 'Zagospodarowanie terenu'],
      },
      'strengthen-coastal-defences': {
        title: 'Wzmocnienie ochrony wybrzeża',
        goal: 'Połączenie środków inżynieryjnych i opartych na przyrodzie w celu ograniczenia skutków sztormów przypływowych.',
        tags: ['Adaptacja', 'Ochrona wybrzeża'],
      },
      'managed-retreat-planning': {
        title: 'Wsparcie planowania zarządzanego wycofania i przesiedlenia',
        goal: 'Planowanie i wspieranie przesiedlenia z najbardziej zagrożonych obszarów nadmorskich.',
        tags: ['Adaptacja', 'Planowanie'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Miasta koncentrują narażenie na niemal wszystkie zagrożenia klimatyczne jednocześnie: upał, powodzie i presję na infrastrukturę, która nie została zaprojektowana z myślą o dzisiejszych ekstremach. Te przypadki adaptacji przyjmują podejście wielosektorowe: zazielenienie tkanki miejskiej, wzmocnienie infrastruktury krytycznej oraz zarządzanie ryzykiem między działami, które zbyt często pracują w izolacji.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Rozbudowa miejskiej zielonej infrastruktury',
        goal: 'Rozbudowa zielonej infrastruktury, aby jednocześnie zapewniała chłodzenie, odwodnienie i jakość życia.',
        tags: ['Adaptacja', 'Zieleń miejska'],
      },
      'critical-infrastructure-resilience': {
        title: 'Wzmocnienie odporności infrastruktury krytycznej',
        goal: 'Wzmocnienie sieci energetycznych, wodociągowych i transportowych wobec połączonego stresu klimatycznego.',
        tags: ['Adaptacja', 'Infrastruktura'],
      },
      'integrated-urban-risk-governance': {
        title: 'Poprawa zintegrowanego zarządzania ryzykiem miejskim',
        goal: 'Koordynacja zarządzania ryzykiem klimatycznym między działami i agencjami miejskimi.',
        tags: ['Zarządzanie', 'Gotowość'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Ludzie na obszarach wysokiego ryzyka powodziowego',
    baselineNote: 'Zlewnia delty Ebro, 2024',
    intro:
      'Narażenie na powodzie w zlewni delty Ebro wzrosło w ciągu ostatniej dekady, ponieważ zabudowa rozprzestrzeniała się na tereny zalewowe szybciej niż budowano obiekty ochronne. Mniej więcej co szósty mieszkaniec żyje obecnie na obszarze o co najmniej 1 % rocznym prawdopodobieństwie powodzi.',
    ingredients: {
      hazard: [
        { name: 'Ekstremalne opady', why: 'Określa, jak często deszcz przekracza zdolność odwadniającą i przepustowość rzeki.' },
        { name: 'Częstotliwość powodzi', why: 'Śledzi, jak często przekraczany jest obecnie próg stuletni.' },
      ],
      exposure: [
        { name: 'Narażona ludność', why: 'Liczy mieszkańców w obrębie modelowanych obszarów zalewowych.' },
        { name: 'Narażone mienie', why: 'Wycenia budynki i infrastrukturę na tych samych obszarach.' },
      ],
      vulnerability: [
        { name: 'Ludność wrażliwa', why: 'Wskazuje mieszkańców o mniejszej zdolności do ewakuacji lub odbudowy.' },
        { name: 'Czynniki społeczno-ekonomiczne', why: 'Wyjaśnia, dlaczego ta sama powódź dotyka niektóre gospodarstwa domowe mocniej.' },
      ],
      adaptation: [
        { name: 'Chroniona ludność', why: 'Liczy mieszkańców za funkcjonującymi zabezpieczeniami przeciwpowodziowymi.' },
        { name: 'Zasięg ochrony przeciwpowodziowej', why: 'Odsetek narażonego obszaru z barierą techniczną lub opartą na przyrodzie.' },
      ],
    },
    actions: [
      { name: 'Reforma zagospodarowania terenów zalewowych', type: 'Polityka publiczna' },
      { name: 'Wykup 340 nieruchomości wysokiego ryzyka', type: 'Zagospodarowanie terenu' },
      { name: 'Odtworzenie terenów zalewowych, dolna Ebro', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Program zachęt do przesiedlenia', type: 'Polityka publiczna' },
    ],
    results: [
      { label: 'Narażona ludność' },
      { label: 'Narażone mienie (względne)' },
      { label: 'Chroniona ludność' },
    ],
    insight: {
      text: 'Narażenie spadło najszybciej w dwóch gminach, które połączyły reformę zagospodarowania z wykupami, zamiast polegać wyłącznie na zachętach do przesiedlenia. Projekt odtworzenia dolnej Ebro wyjaśnia około jedną trzecią spadku.',
      uncertainty:
        'Szacunki narażenia opierają się na aktualizacji rejestru budynków z 2024 roku; dane sprzed 2021 roku są modelowane na podstawie starszych danych katastralnych i obarczone większą niepewnością.',
    },
    related: [
      { action: 'Wykup i ponowne połączenie terenów zalewowych', outcomeLabel: 'Narażona ludność' },
      { action: 'Tylko reforma zagospodarowania', outcomeLabel: 'Narażona ludność' },
      { action: 'Wykup i cofnięcie wału', outcomeLabel: 'Narażone mienie' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Ludność objęta ostrzeżeniami powodziowymi',
    baselineNote: 'Zlewnia Loary, 2024',
    intro:
      'Czasy ostrzegania w zlewni Loary były historycznie zbyt krótkie dla gospodarstw domowych bez własnego planu ewakuacji. Regionalna modernizacja wczesnego ostrzegania jest wdrażana w zlewni, w której nagłe powodzie mogą powstać w mniej niż sześć godzin.',
    ingredients: {
      hazard: [
        { name: 'Częstotliwość nagłych powodzi', why: 'To właśnie na te nagłe zjawiska wczesne ostrzeganie musi zyskać czas.' },
        { name: 'Tempo wzrostu poziomu rzeki', why: 'Sygnał fizyczny, który uruchamia ostrzeżenie przed szczytem powodzi.' },
      ],
      exposure: [
        { name: 'Ludność w zlewni ostrzegania', why: 'Określa, ilu mieszkańców mogłoby dotrzeć szybsze ostrzeżenie.' },
        { name: 'Gospodarstwa domowe bez własnego planu powodziowego', why: 'Ostrzeżenie jest przydatne tylko wtedy, gdy towarzyszy mu już wyćwiczone działanie.' },
      ],
      vulnerability: [
        { name: 'Mieszkańcy niezarejestrowani do ostrzeżeń mobilnych', why: 'Główny kanał używany obecnie do dostarczania ostrzeżenia na czas.' },
        { name: 'Gospodarstwa domowe o ograniczonej mobilności', why: 'Ewakuacja trwa dłużej, więc te gospodarstwa muszą być ostrzeżone jako pierwsze.' },
      ],
      adaptation: [
        { name: 'Ludność objęta ostrzeżeniami powodziowymi', why: 'Śledzi zasięg samego systemu wczesnego ostrzegania.' },
        { name: 'Gospodarstwa domowe z wyćwiczonym planem powodziowym', why: 'Mierzy, czy zasięg rzeczywiście przekłada się na gotowość.' },
      ],
    },
    actions: [
      { name: 'Modernizacja sieci stacji pomiarowych', type: 'Monitoring' },
      { name: 'Kampania rejestracji do ostrzeżeń mobilnych', type: 'Wczesne ostrzeganie' },
      { name: 'Uświadamianie gospodarstw domowych o planie powodziowym', type: 'Gotowość' },
    ],
    results: [
      { label: 'Ludność objęta ostrzeżeniami' },
      { label: 'Gospodarstwa domowe z planem powodziowym' },
      { label: 'Średni czas ostrzegania' },
    ],
    insight: {
      text: 'Gospodarstwa domowe zarejestrowane do ostrzeżeń mobilnych miały około trzy razy większe prawdopodobieństwo opracowania również planu powodziowego; oba środki wzajemnie się wzmacniały, zamiast być przyjmowane niezależnie.',
      uncertainty:
        'Czasy ostrzegania pochodzą z dzienników systemu pomiarowo-ostrzegawczego; rzeczywisty czas reakcji gospodarstw domowych nie został niezależnie przetestowany w terenie.',
    },
    related: [
      { action: 'Sieć stacji + ostrzeżenia mobilne', outcomeLabel: 'Zasięg ostrzeżeń' },
      { action: 'Tylko uświadamianie gospodarstw domowych', outcomeLabel: 'Gospodarstwa domowe z planem' },
      { action: 'Stacje + uświadamianie połączone', outcomeLabel: 'Czas ostrzegania' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Tereny zalewowe w aktywnym odtwarzaniu',
    baselineNote: 'Niziny Wenecji Euganejskiej, 2024',
    intro:
      'Dziesięciolecia budowy wałów odcięły dużą część nizin Wenecji Euganejskiej od ich historycznych terenów zalewowych, eliminując naturalne magazynowanie wody, które wcześniej łagodziło szczyty powodziowe, zanim dotarły do obszarów miejskich w dole rzeki.',
    ingredients: {
      hazard: [
        { name: 'Szczytowy przepływ rzeki', why: 'Przepływ, który wały i tereny zalewowe muszą razem być w stanie pochłonąć.' },
        { name: 'Częstotliwość powodzi', why: 'Częstsze szczyty skracają czas między odtworzeniem a korzyścią.' },
      ],
      exposure: [
        { name: 'Narażona ludność w dole rzeki', why: 'Ludność, którą odtworzenie w górze rzeki ma ostatecznie chronić.' },
        { name: 'Odcięty historyczny obszar terenów zalewowych', why: 'Określa, ile pojemności retencyjnej można jeszcze odtworzyć.' },
      ],
      vulnerability: [
        { name: 'Wiek i stan wałów', why: 'Starsze, zdegradowane wały są mniej niezawodne w przypadku ekstremalnego zjawiska.' },
        { name: 'Utrata bagiennych stref buforowych', why: 'Wyjaśnia, dlaczego szczyty powodziowe docierają teraz w dół rzeki szybciej niż wcześniej.' },
      ],
      adaptation: [
        { name: 'Ponownie połączone tereny zalewowe', why: 'Bezpośrednia miara odtworzonej naturalnej pojemności retencyjnej.' },
        { name: 'Złagodzenie szczytowego przepływu', why: 'Wynik, który odtworzenie ma faktycznie wywołać w dole rzeki.' },
      ],
    },
    actions: [
      { name: 'Cofnięcie wału, dopływ górnej Adygi', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Projekt pilotażowy ponownego łączenia terenów podmokłych', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Nabywanie gruntów na terenach zalewowych', type: 'Zagospodarowanie terenu' },
    ],
    results: [
      { label: 'Ponownie połączone tereny zalewowe' },
      { label: 'Złagodzenie szczytowego przepływu' },
      { label: 'Szkody powodziowe w dole rzeki (względne)' },
    ],
    insight: {
      text: 'Złagodzenie szczytowego przepływu stało się mierzalne dopiero po uruchomieniu drugiego miejsca odtworzenia; jeden ponownie połączony odcinek nie wystarczył, aby wywołać widoczny efekt w dole rzeki.',
      uncertainty:
        'Złagodzenie jest modelowane na podstawie symulacji hydraulicznej zwalidowanej na dwóch zmierzonych zdarzeniach; nie zostało jeszcze przetestowane wobec bardzo ekstremalnej powodzi.',
    },
    related: [
      { action: 'Odtworzenie terenów zalewowych', outcomeLabel: 'Narażona ludność' },
      { action: 'Ponowne łączenie terenów podmokłych', outcomeLabel: 'Złagodzenie szczytowego przepływu' },
      { action: 'Zarządzany wykup terenów zalewowych', outcomeLabel: 'Ponownie połączone tereny zalewowe' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Sieć odwadniająca powyżej przepustowości projektowej',
    baselineNote: 'Centra miejskie Walonii, 2024',
    intro:
      'Sieci wód deszczowych w starszych centrach miejskich Walonii zostały zaprojektowane pod intensywność deszczu, którą krótkie, intensywne letnie burze przekraczają obecnie regularnie, powodując podtopienia nawet tam, gdzie poziomy rzek pozostają znacznie poniżej brzegów.',
    ingredients: {
      hazard: [
        { name: 'Intensywność krótkotrwałych opadów', why: 'Dokładnie to zagrożenie, na które zwymiarowana jest miejska zdolność odwadniająca.' },
        { name: 'Częstotliwość przelewów kanalizacji ogólnospławnej', why: 'Bezpośredni sygnał, że obecna przepustowość sieci jest przekraczana.' },
      ],
      exposure: [
        { name: 'Ludność na obszarze podtopień', why: 'Mieszkańcy w grupie ryzyka nawet tam, gdzie mapy powodziowe rzek nie wykazują narażenia.' },
        { name: 'Narażona infrastruktura podziemna', why: 'Zasoby transportowe i użyteczności publicznej szczególnie podatne na podtopienia.' },
      ],
      vulnerability: [
        { name: 'Odcinki sieci powyżej przepustowości', why: 'Precyzyjnie wskazuje, gdzie modernizacje są najpilniejsze.' },
        { name: 'Udział powierzchni nieprzepuszczalnych', why: 'Określa, ile deszczu faktycznie dociera do sieci odwadniającej.' },
      ],
      adaptation: [
        { name: 'Długość zmodernizowanej sieci', why: 'Śledzi bezpośrednią rozbudowę przepustowości sieci odwadniającej.' },
        { name: 'Zasięg naturalnej gospodarki wodami opadowymi', why: 'Mierzy uzupełniającą, opartą na przyrodzie ścieżkę do tego samego wyniku.' },
      ],
    },
    actions: [
      { name: 'Rozbudowa przepustowości sieci kanalizacyjnej', type: 'Infrastruktura' },
      { name: 'Modernizacja z naturalną gospodarką wodami opadowymi', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Monitorowanie sieci w czasie rzeczywistym', type: 'Monitoring' },
    ],
    results: [
      { label: 'Sieć powyżej przepustowości projektowej' },
      { label: 'Zasięg naturalnej gospodarki wodnej' },
      { label: 'Zdarzenia podtopień rocznie' },
    ],
    insight: {
      text: 'Spadek liczby zdarzeń był największy w zlewniach, które połączyły rozbudowę przepustowości z naturalnymi modernizacjami; sama rozbudowa przepustowości spowolniła wzrost zdarzeń, ale jeszcze go nie odwróciła.',
      uncertainty: 'Liczby zdarzeń pochodzą ze zgłoszeń miejskich, które prawdopodobnie zaniżają mniejsze, niezgłoszone podtopienia.',
    },
    related: [
      { action: 'Program naturalnej modernizacji', outcomeLabel: 'Zdarzenia podtopień' },
      { action: 'Rozbudowa przepustowości sieci', outcomeLabel: 'Sieć powyżej przepustowości' },
      { action: 'Połączona rozbudowa', outcomeLabel: 'Zdarzenia podtopień' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dni powyżej 35°C rocznie',
    baselineNote: 'Obszar metropolitalny Aten, średnia 2015-2024',
    intro:
      'Liczba letnich dni upalnych powyżej 35°C niemal podwoiła się w basenie Attyki od lat 90., koncentrując się w dzielnicach o najmniejszym zadrzewieniu i największej powierzchni betonowej.',
    ingredients: {
      hazard: [
        { name: 'Częstotliwość fal upałów', why: 'Liczy kolejne epizody upałów powyżej lokalnego progu.' },
        { name: 'Anomalia temperatury maksymalnej', why: 'Mierzy, jak bardzo ekstrema upałów odbiegają obecnie od historycznego punktu odniesienia.' },
      ],
      exposure: [
        { name: 'Ludność na miejskiej wyspie ciepła', why: 'Identyfikuje mieszkańców najgorętszych zabudowanych dzielnic.' },
        { name: 'Narażeni pracownicy zewnętrzni', why: 'Wskazuje zawodowe narażenie na upał jako odrębne ryzyko.' },
      ],
      vulnerability: [
        { name: 'Udział ludności starszej', why: 'Wiek jest najsilniejszym predyktorem ryzyka śmiertelności związanej z upałem.' },
        { name: 'Tereny zielone na mieszkańca', why: 'Niskie zadrzewienie i mało parków eliminują główne pasywne chłodzenie dzielnicy.' },
      ],
      adaptation: [
        { name: 'Pokrycie koron drzew', why: 'Śledzi najbardziej efektywną interwencję chłodzenia miejskiego.' },
        { name: 'Zasięg chłodnych dachów/nawierzchni', why: 'Mierzy wdrożenie modernizacji z powierzchniami odbijającymi.' },
      ],
    },
    actions: [
      { name: 'Program sadzenia drzew miejskich', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Projekt pilotażowy chłodnych nawierzchni, 6 dzielnic', type: 'Infrastruktura' },
      { name: 'Program dotacji na zielone dachy', type: 'Polityka publiczna' },
      { name: 'Sieć kieszonkowych parków', type: 'Rozwiązanie oparte na przyrodzie' },
    ],
    results: [
      { label: 'Temperatura powierzchni, najgorętsze dzielnice' },
      { label: 'Pokrycie koron drzew' },
      { label: 'Ludność w silnej wyspie ciepła' },
    ],
    insight: {
      text: 'Dzielnice łączące sadzenie drzew z chłodnymi nawierzchniami odnotowały około dwukrotnie większy spadek temperatury powierzchni niż samo sadzenie drzew. Korzyści koncentrują się, gdy korona drzew osiąga próg dojrzałości, zwykle po drugim lecie.',
      uncertainty:
        'Temperatura powierzchni pochodzi z obrazów termalnych satelitarnych o rozdzielczości 100 m; średnie dzielnicowe mogą ukrywać zmienność między poszczególnymi kwartałami.',
    },
    related: [
      { action: 'Projekt pilotażowy chłodnych nawierzchni', outcomeLabel: 'Temperatura powierzchni' },
      { action: 'Tylko sadzenie drzew', outcomeLabel: 'Pokrycie koron drzew' },
      { action: 'Zielone dachy i kieszonkowe parki', outcomeLabel: 'Ludność w wyspie ciepła' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Zgłoszenia alarmowe związane z upałem na falę',
    baselineNote: 'Region Apulia, średnia 2022-2024',
    intro:
      'Hospitalizacje związane z upałem w Apulii gwałtownie rosną podczas wielodniowych fal upałów, koncentrując się wśród mieszkańców powyżej 75. roku życia mieszkających samotnie.',
    ingredients: {
      hazard: [
        { name: 'Czas trwania fali upałów', why: 'Ryzyko zdrowotne kumuluje się z każdym kolejnym dniem upalnym.' },
        { name: 'Minimalna temperatura nocna', why: 'Brak nocnego ochłodzenia jest silniejszym czynnikiem śmiertelności niż szczyty dzienne.' },
      ],
      exposure: [
        { name: 'Ludność bez klimatyzacji w domu', why: 'Gospodarstwa domowe bez klimatyzacji odczuwają falę upałów w pełni wewnątrz.' },
        { name: 'Mieszkańcy mieszkający samotnie, 75 lat i więcej', why: 'Izolacja opóźnia wykrycie sytuacji zagrożenia zdrowia związanych z upałem.' },
      ],
      vulnerability: [
        { name: 'Występowanie chorób przewlekłych', why: 'Choroby sercowo-naczyniowe i oddechowe znacznie zwiększają ryzyko śmiertelności związanej z upałem.' },
        { name: 'Dostęp do centrów chłodzenia', why: 'Odległość do pokonania decyduje o tym, czy zagrożeni mieszkańcy mogą dotrzeć do miejsca ulgi.' },
      ],
      adaptation: [
        { name: 'Ludność objęta ostrzeżeniami o fali upałów', why: 'Mierzy zasięg systemu wczesnego ostrzegania.' },
        { name: 'Zarejestrowani mieszkańcy wrażliwi', why: 'Śledzi rejestrację w rejestrze monitorującym, który uruchamia wizyty kontrolne.' },
      ],
    },
    actions: [
      { name: 'Regionalny system ostrzegania zdrowotnego o upałach', type: 'Wczesne ostrzeganie' },
      { name: 'Rejestr mieszkańców wrażliwych i wizyty', type: 'Usługa społeczna' },
      { name: 'Rozbudowa sieci centrów chłodzenia', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Zgłoszenia alarmowe związane z upałem' },
      { label: 'Zarejestrowani mieszkańcy wrażliwi' },
      { label: 'Liczba odwiedzin centrów chłodzenia' },
    ],
    insight: {
      text: 'Zgłoszenia alarmowe spadły najbardziej w dzielnicach, gdzie rejestr wizyt uruchomiono przed otwarciem pierwszego centrum chłodzenia; osobiste wsparcie wydaje się liczyć tyle samo, co infrastruktura fizyczna.',
      uncertainty: 'Dane o zgłoszeniach alarmowych są pośrednim wskaźnikiem zachorowalności związanej z upałem; zaniżają liczbę mieszkańców, którzy nie wzywają pomocy.',
    },
    related: [
      { action: 'Rejestr i wizyty kontrolne', outcomeLabel: 'Zgłoszenia alarmowe' },
      { action: 'Rozbudowa centrów chłodzenia', outcomeLabel: 'Liczba odwiedzin' },
      { action: 'Tylko system ostrzegania', outcomeLabel: 'Zasięg ostrzeżeń' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Mieszkania z temperaturą powyżej 30°C wewnątrz w dni szczytowe',
    baselineNote: 'Zasób mieszkaniowy sprzed 1990 roku, Andaluzja',
    intro:
      'Duża część andaluzyjskiego zasobu mieszkaniowego pochodzi sprzed norm termicznych budownictwa. W dni bardzo upalne temperatury wewnętrzne starszych budynków regularnie przekraczają poziomy uznawane za bezpieczne dla starszych mieszkańców.',
    ingredients: {
      hazard: [
        { name: 'Szczytowa temperatura wewnętrzna', why: 'Narażenie, które faktycznie dotyka mieszkańców, w odróżnieniu od pomiarów zewnętrznych.' },
        { name: 'Częstotliwość fal upałów', why: 'Częstsze zjawiska pozostawiają mniej czasu, by środki remontowe się zwróciły.' },
      ],
      exposure: [
        { name: 'Mieszkania sprzed 1990 roku', why: 'Identyfikuje zasób zbudowany przed istnieniem norm termicznych.' },
        { name: 'Gospodarstwa domowe bez izolacji', why: 'Bezpośredni wskaźnik potrzeby remontu.' },
      ],
      vulnerability: [
        { name: 'Udział właścicieli o niskich dochodach', why: 'Koszt remontu jest największą barierą dla najbardziej narażonych gospodarstw domowych.' },
        { name: 'Mieszkania na ostatnim piętrze lub słabo wentylowane', why: 'Pozycja w budynku pogarsza ryzyko termiczne niezależnie od dochodu.' },
      ],
      adaptation: [
        { name: 'Wyremontowane mieszkania', why: 'Śledzi wdrożenie izolacji, zacieniania i ulepszeń wentylacji.' },
        { name: 'Budynki zgodne z nową normą termiczną', why: 'Mierzy zgodność ze zmienioną regionalną normą budowlaną.' },
      ],
    },
    actions: [
      { name: 'Regionalna dotacja na remont', type: 'Polityka publiczna' },
      { name: 'Nowa norma termiczna budownictwa', type: 'Regulacja' },
      { name: 'Projekt pilotażowy remontu z zacienieniem zewnętrznym', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Mieszkania powyżej 30°C wewnątrz' },
      { label: 'Wyremontowane mieszkania' },
      { label: 'Budynki zgodne z nową normą' },
    ],
    insight: {
      text: 'Korzystanie z dotacji koncentrowało się wśród właścicieli już blisko progu dochodowego; najbiedniejsze gospodarstwa domowe, często najemcy, skorzystały dotychczas najmniej.',
      uncertainty:
        'Dane o temperaturze wewnętrznej pochodzą z panelu 1200 mieszkań z czujnikami, a nie z całego zasobu, i mogą nie być reprezentatywne dla mieszkań wiejskich.',
    },
    related: [
      { action: 'Dotacja na remont', outcomeLabel: 'Wyremontowane mieszkania' },
      { action: 'Projekt pilotażowy zacieniania', outcomeLabel: 'Szczytowa temperatura wewnętrzna' },
      { action: 'Nowa norma budowlana', outcomeLabel: 'Budynki zgodne z normą' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Wskaźnik strat w sieci wodociągowej',
    baselineNote: 'Regionalne przedsiębiorstwo wodociągowe Tesalii, 2023',
    intro:
      'Prawie jedna trzecia uzdatnionej wody w sieci dystrybucyjnej Tesalii jest tracona, zanim dotrze do użytkowników, dokładnie wtedy, gdy zapotrzebowanie gwałtownie rośnie w suchych latach, a poziomy zbiorników spadają.',
    ingredients: {
      hazard: [
        { name: 'Standaryzowany wskaźnik opadów', why: 'Standardowa miara odchylenia opadów od normy.' },
        { name: 'Poziom retencji zbiorników', why: 'Bezpośredni wskaźnik pozostałego marginesu przed ograniczeniami użytkowania.' },
      ],
      exposure: [
        { name: 'Ludność objęta ograniczeniami użytkowania', why: 'Liczy mieszkańców podlegających aktywnym ograniczeniom.' },
        { name: 'Zapotrzebowanie komunalne', why: 'Określa bazę, którą środki na rzecz efektywności mają zmniejszyć.' },
      ],
      vulnerability: [
        { name: 'Gminy z jednym źródłem', why: 'Gminy bez źródła zapasowego nie mają marginesu, jeśli źródło główne zawiedzie.' },
        { name: 'Wiek sieci', why: 'Starsze sieci rurociągów tracą więcej wody przez wycieki.' },
      ],
      adaptation: [
        { name: 'Wskaźnik strat sieci', why: 'Śledzi niefakturowaną wodę traconą przez wycieki, zanim dotrze do kranu.' },
        { name: 'Zasięg inteligentnych liczników', why: 'Umożliwia wykrywanie wycieków i taryfikację zależną od popytu.' },
      ],
    },
    actions: [
      { name: 'Wykrywanie wycieków i wymiana rurociągów', type: 'Infrastruktura' },
      { name: 'Wdrożenie inteligentnych liczników', type: 'Infrastruktura' },
      { name: 'Progresywna taryfikacja w czasie suszy', type: 'Polityka publiczna' },
    ],
    results: [
      { label: 'Wskaźnik strat sieci' },
      { label: 'Zasięg inteligentnych liczników' },
      { label: 'Sezonowy szczyt zapotrzebowania' },
    ],
    insight: {
      text: 'Ograniczenie strat wyprzedziło ograniczenie zapotrzebowania; wymiana rurociągów przyniosła szybsze rezultaty niż reforma taryfowa, która jest wciąż w pierwszym pełnym sezonie.',
      uncertainty: 'Liczby zapotrzebowania nie są korygowane o zmienność pogodową; część spadku może odzwierciedlać łagodniejszy rok 2023, a nie samą reformę taryfową.',
    },
    related: [
      { action: 'Wdrożenie inteligentnych liczników', outcomeLabel: 'Wskaźnik strat sieci' },
      { action: 'Tylko wymiana rurociągów', outcomeLabel: 'Wskaźnik strat sieci' },
      { action: 'Progresywna taryfikacja w czasie suszy', outcomeLabel: 'Sezonowy szczyt zapotrzebowania' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Powierzchnia nawadniana z niedoborowym nawadnianiem',
    baselineNote: 'Alentejo, sezon uprawowy 2024',
    intro:
      'Gospodarstwa w Alentejo w dużym stopniu zależą od nawadniania ze zbiorników, które spadły poniżej 40 % pojemności w trzech z ostatnich pięciu lat, wymuszając niedoborowe nawadnianie na rosnącej części uprawianych gruntów.',
    ingredients: {
      hazard: [
        { name: 'Kolejne suche miesiące', why: 'Rolniczy stres wodny kumuluje się wraz z czasem trwania, nie tylko z deficytem opadów.' },
        { name: 'Deficyt wilgotności gleby', why: 'Bardziej bezpośrednio powiązany ze stresem upraw niż sam deficyt opadów.' },
      ],
      exposure: [
        { name: 'Powierzchnia gruntów nawadnianych', why: 'Określa powierzchnię zagrożoną w przypadku ograniczenia przydziału wody.' },
        { name: 'Gospodarstwa zależne od jednego źródła', why: 'Koncentruje ryzyko, gdy to źródło zostanie ograniczone.' },
      ],
      vulnerability: [
        { name: 'Udział małych gospodarstw', why: 'Małe gospodarstwa mają mniej kapitału do zainwestowania w środki efektywności.' },
        { name: 'Udział upraw wymagających dużo wody', why: 'Skład upraw określa narażenie produkcji na cięcia przydziałów.' },
      ],
      adaptation: [
        { name: 'Zasięg nawadniania kroplowego', why: 'Główna dźwignia do zmniejszenia zapotrzebowania rolniczego na wodę bez obniżania plonów.' },
        { name: 'Wprowadzenie odmian odpornych na suszę', why: 'Bezpośrednio zmniejsza wrażliwość plonów na stres wodny.' },
      ],
    },
    actions: [
      { name: 'Dotacje na przejście na nawadnianie kroplowe', type: 'Polityka publiczna' },
      { name: 'Próby odmian odpornych na suszę', type: 'Rolnictwo' },
      { name: 'Sieć czujników wilgotności gleby', type: 'Monitoring' },
    ],
    results: [
      { label: 'Zużycie wody na hektar' },
      { label: 'Zasięg nawadniania kroplowego' },
      { label: 'Zmienność plonów w latach suszy' },
    ],
    insight: {
      text: 'Gospodarstwa, które przeszły na nawadnianie kroplowe przed wprowadzeniem odmian odpornych na suszę, odnotowały największe łączne oszczędności wody; oba środki wydają się wzmacniać nawzajem, a nie zastępować.',
      uncertainty: 'Zmienność plonów jest szacowana na próbie 280 gospodarstw zarejestrowanych w programie dotacji, która może nie być reprezentatywna dla gospodarstw nieuczestniczących.',
    },
    related: [
      { action: 'Przejście na nawadnianie kroplowe', outcomeLabel: 'Zużycie wody na hektar' },
      { action: 'Odmiany odporne na suszę', outcomeLabel: 'Zmienność plonów' },
      { action: 'Monitorowanie wilgotności gleby', outcomeLabel: 'Zużycie wody na hektar' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Ponownie wykorzystane oczyszczone ścieki',
    baselineNote: 'Region Murcji, 2024, głównie do nawadniania',
    intro:
      'Murcja już teraz ponownie wykorzystuje więcej oczyszczonych ścieków niż większość Europy, ale pojemność ponownego wykorzystania osiągnęła plateau, ponieważ zapotrzebowanie rośnie szybciej, niż można rozbudowywać oczyszczalnie.',
    ingredients: {
      hazard: [
        { name: 'Wieloletni deficyt opadów', why: 'Określa presję na niekonwencjonalne źródła.' },
        { name: 'Trend dopływów do zbiorników', why: 'Trend spadkowy sygnalizuje, że ponowne wykorzystanie będzie musiało pokryć rosnącą część zapotrzebowania.' },
      ],
      exposure: [
        { name: 'Zapotrzebowanie pokrywane wodą ponownie wykorzystaną', why: 'Pokazuje, jak bardzo obecne zaopatrzenie już zależy od ponownego wykorzystania.' },
        { name: 'Użytkownicy rolniczy wody ponownie wykorzystanej', why: 'Koncentracja zależności wśród użytkowników nawadniania.' },
      ],
      vulnerability: [
        { name: 'Margines pojemności oczyszczalni', why: 'Wąski margines oznacza, że pojemność ponownego wykorzystania nie może wchłonąć dalszego wzrostu zapotrzebowania.' },
        { name: 'Narażenie na koszty odsalania', why: 'Główne źródło zapasowe jest również najdroższe i najbardziej energochłonne.' },
      ],
      adaptation: [
        { name: 'Ponownie wykorzystane oczyszczone ścieki', why: 'Bezpośrednia miara niekonwencjonalnego zaopatrzenia, które zastępuje zapotrzebowanie na wodę słodką.' },
        { name: 'Pojemność infrastruktury ponownego wykorzystania', why: 'Śledzi, czy pojemność oczyszczania nadąża za zapotrzebowaniem.' },
      ],
    },
    actions: [
      { name: 'Rozbudowa oczyszczalni trzeciego stopnia', type: 'Infrastruktura' },
      { name: 'Sieć dystrybucji wody ponownie wykorzystanej', type: 'Infrastruktura' },
      { name: 'Zachęta do rolniczego ponownego wykorzystania', type: 'Polityka publiczna' },
    ],
    results: [
      { label: 'Ponownie wykorzystane oczyszczone ścieki' },
      { label: 'Skompensowane zapotrzebowanie na wodę słodką' },
      { label: 'Margines pojemności oczyszczania' },
    ],
    insight: {
      text: 'Ponownie wykorzystywane ilości nadal rosną, ale kurczący się margines pojemności to punkt, który należy monitorować; bez dalszej rozbudowy oczyszczalni wzrost ponownego wykorzystania powinien ustabilizować się w ciągu dwóch do trzech sezonów.',
      uncertainty: 'Margines pojemności jest modelowany na podstawie liczb zgłaszanych przez operatorów i nie był niezależnie kontrolowany od 2023 roku.',
    },
    related: [
      { action: 'Rozbudowa sieci ponownego wykorzystania', outcomeLabel: 'Ponownie wykorzystane ścieki' },
      { action: 'Rozbudowa oczyszczalni', outcomeLabel: 'Margines pojemności' },
      { action: 'Zachęta do rolniczego ponownego wykorzystania', outcomeLabel: 'Skompensowane zapotrzebowanie na wodę słodką' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Grunty uprawiane w ciągłej monokulturze',
    baselineNote: 'Niziny Wenecji Euganejskiej, 2024',
    intro:
      'Prawie połowa uprawianych gruntów na nizinach Wenecji Euganejskiej pozostaje w ciągłej rotacji kukurydzy, systemie coraz bardziej narażonym zarówno na stres cieplny, jak i letni stres wodny w tym samym roku.',
    ingredients: {
      hazard: [
        { name: 'Dni stresu cieplnego w sezonie uprawowym', why: 'Bezpośrednio powoduje straty plonów w uprawach wrażliwych na ciepło.' },
        { name: 'Letni deficyt opadów', why: 'Pogarsza stres cieplny w tym samym krytycznym oknie wzrostu.' },
      ],
      exposure: [
        { name: 'Powierzchnia w rotacji monokulturowej', why: 'Skoncentrowany wybór upraw koncentruje ryzyko klimatyczne.' },
        { name: 'Dochód rolniczy zależny od jednej uprawy', why: 'Narażenie finansowe odzwierciedla narażenie agronomiczne.' },
      ],
      vulnerability: [
        { name: 'Udział małych gospodarstw', why: 'Małe gospodarstwa mają mniejszą zdolność do poniesienia kosztu przejścia na dywersyfikację.' },
        { name: 'Dostęp do rynków zbytu dla innych upraw', why: 'Dywersyfikacja opłaca się tylko wtedy, gdy istnieje nabywca na nową uprawę.' },
      ],
      adaptation: [
        { name: 'Powierzchnia w zróżnicowanej rotacji', why: 'Śledzi wdrożenie kluczowej praktyki adaptacyjnej.' },
        { name: 'Gospodarstwa z drugą uprawą dochodową', why: 'Bardziej bezpośrednia miara osiągniętego ograniczenia ryzyka niż sama powierzchnia.' },
      ],
    },
    actions: [
      { name: 'Usługa doradcza w zakresie dywersyfikacji', type: 'Doradztwo' },
      { name: 'Rozwój rynków dla innych upraw', type: 'Rynek' },
      { name: 'Dotacje przejściowe na dywersyfikację', type: 'Polityka publiczna' },
    ],
    results: [
      { label: 'Powierzchnia w zróżnicowanej rotacji' },
      { label: 'Gospodarstwa z drugą uprawą dochodową' },
      { label: 'Strata plonów w latach stresu cieplnego' },
    ],
    insight: {
      text: 'Zróżnicowane gospodarstwa z doradztwem uzyskały około dwukrotnie większy zysk w stabilności plonów niż gospodarstwa, które otrzymały tylko dotacje; dostęp do doradztwa agronomicznego wydaje się liczyć bardziej niż wysokość dotacji.',
      uncertainty: 'Liczby strat plonów porównują mały panel zróżnicowanych gospodarstw ze średnimi regionalnymi, bez dopasowanej grupy kontrolnej.',
    },
    related: [
      { action: 'Tylko usługa doradcza', outcomeLabel: 'Powierzchnia w zróżnicowanej rotacji' },
      { action: 'Rozwój rynków', outcomeLabel: 'Druga uprawa dochodowa' },
      { action: 'Dotacje przejściowe', outcomeLabel: 'Strata plonów w latach stresu cieplnego' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Grunty uprawiane z uprawami okrywowymi',
    baselineNote: 'Walonia, 2024',
    intro:
      'Zawartość materii organicznej w glebie spadła na dużej części gruntów rolnych Walonii w ostatnich dziesięcioleciach, zmniejszając zdolność gleby do zatrzymywania wody zarówno w okresach suchych, jak i podczas ulewnych deszczy.',
    ingredients: {
      hazard: [
        { name: 'Wskaźnik intensywności opadów', why: 'Określa, ile wody gleba musi wchłonąć w krótkim czasie.' },
        { name: 'Kolejne suche dni', why: 'Definiuje komponent suszy w wyzwaniu zatrzymywania wody przez glebę.' },
      ],
      exposure: [
        { name: 'Grunty uprawiane o zdegradowanej strukturze gleby', why: 'Identyfikuje grunty najmniej zdolne do amortyzacji obu skrajności.' },
        { name: 'Uprawiane zbocza podatne na erozję', why: 'Pogarsza utratę retencji wodnej przez utratę żyznej gleby.' },
      ],
      vulnerability: [
        { name: 'Materia organiczna gleby, najbardziej narażone gospodarstwa', why: 'Gospodarstwa rozpoczynające od najbiedniejszych gleb najszybciej gromadzą ryzyko.' },
        { name: 'Udział ciągłej uprawy roli', why: 'Orka jest głównym czynnikiem stałej degradacji gleby.' },
      ],
      adaptation: [
        { name: 'Zasięg upraw okrywowych', why: 'Śledzi praktykę najbardziej bezpośrednio związaną z przywracaniem zdolności retencji wody gleby.' },
        { name: 'Powierzchnia z ograniczoną lub zerową uprawą roli', why: 'Mierzy wdrożenie uzupełniającej praktyki gospodarki glebą.' },
      ],
    },
    actions: [
      { name: 'Dotacja na uprawy okrywowe', type: 'Polityka publiczna' },
      { name: 'Wsparcie przejścia na uprawę bezorkową', type: 'Polityka publiczna' },
      { name: 'Sieć monitorowania gleby', type: 'Monitoring' },
    ],
    results: [
      { label: 'Grunty uprawiane z uprawami okrywowymi' },
      { label: 'Materia organiczna gleby, monitorowane gospodarstwa' },
      { label: 'Spływ powierzchniowy po ulewnych deszczach' },
    ],
    insight: {
      text: 'Ograniczenie spływu powierzchniowego stało się mierzalne dopiero w trzecim sezonie po wprowadzeniu upraw okrywowych, gdy materia organiczna została widocznie odtworzona; korzyść następuje po zmianie praktyki z opóźnieniem około dwóch lat.',
      uncertainty: 'Materia organiczna gleby jest próbkowana corocznie na podpróbie monitorującej 400 gospodarstw; średnie regionalne są ekstrapolowane z tej próby.',
    },
    related: [
      { action: 'Dotacja na uprawy okrywowe', outcomeLabel: 'Zasięg upraw okrywowych' },
      { action: 'Przejście na uprawę bezorkową', outcomeLabel: 'Spływ powierzchniowy po ulewnych deszczach' },
      { action: 'Sieć monitorowania gleby', outcomeLabel: 'Materia organiczna gleby' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Gospodarstwa objęte ubezpieczeniem indeksowanym klimatycznie',
    baselineNote: 'Apulia, 2024',
    intro:
      'Wskaźnik wykupu ubezpieczenia upraw indeksowanego klimatycznie w Apulii pozostaje niski w stosunku do rosnącego narażenia zarówno na suszę, jak i późne przymrozki, pozostawiając wiele gospodarstw finansowo narażonych na jeden zły sezon.',
    ingredients: {
      hazard: [
        { name: 'Wiarygodność prognoz sezonowych', why: 'Określa wyprzedzenie, jakie wczesne ostrzeganie może faktycznie zaoferować.' },
        { name: 'Częstotliwość połączonych epizodów upału i suszy', why: 'Dokładnie ta kombinacja ryzyka, dla której wyceniane są produkty ubezpieczeniowe.' },
      ],
      exposure: [
        { name: 'Nieubezpieczona powierzchnia uprawna', why: 'Bezpośrednia miara narażenia finansowego na zły sezon.' },
        { name: 'Gospodarstwa bez subskrypcji prognoz', why: 'Identyfikuje gospodarstwa poza obiegiem informacji wczesnego ostrzegania.' },
      ],
      vulnerability: [
        { name: 'Wskaźnik zadłużenia do dochodu gospodarstw', why: 'Określa, jak bardzo jeden zły sezon może zagrozić rentowności gospodarstwa.' },
        { name: 'Udział małych gospodarstw', why: 'Małe gospodarstwa są zazwyczaj najmniej zdolne do samoubezpieczenia poprzez oszczędności.' },
      ],
      adaptation: [
        { name: 'Wykup ubezpieczenia', why: 'Śledzi wdrożenie głównego instrumentu odporności finansowej.' },
        { name: 'Subskrybenci prognoz sezonowych', why: 'Mierzy zasięg usługi doradczej wczesnego ostrzegania.' },
      ],
    },
    actions: [
      { name: 'Dotacja na ubezpieczenie indeksowane klimatycznie', type: 'Polityka publiczna' },
      { name: 'Usługa doradcza w zakresie prognoz sezonowych', type: 'Wczesne ostrzeganie' },
      { name: 'Program uświadamiający dla spółdzielni', type: 'Doradztwo' },
    ],
    results: [
      { label: 'Wykup ubezpieczenia' },
      { label: 'Subskrybenci prognoz' },
      { label: 'Nieubezpieczona powierzchnia uprawna' },
    ],
    insight: {
      text: 'Wykup ubezpieczeń rósł szybciej dzięki uświadamianiu poprzez spółdzielnie niż dzięki samej dotacji; rolnicy chętniej wykupowali ubezpieczenie po usłyszeniu o sąsiedzie, który otrzymał odszkodowanie.',
      uncertainty: 'Liczby wykupu są samodzielnie zgłaszane przez ubezpieczycieli; porównania między regionami należy traktować jako orientacyjne, a nie dokładne.',
    },
    related: [
      { action: 'Usługa doradcza w zakresie prognoz', outcomeLabel: 'Subskrybenci prognoz' },
      { action: 'Uświadamianie poprzez spółdzielnie', outcomeLabel: 'Wykup ubezpieczenia' },
      { action: 'Tylko dotacja na ubezpieczenie', outcomeLabel: 'Wykup ubezpieczenia' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Powierzchnia leśna o wysokim obciążeniu materiałem palnym',
    baselineNote: "Prowansja-Alpy-Lazurowe Wybrzeże, 2024",
    intro:
      'Dziesięciolecia spadku wypasu i gospodarki leśnej pozostawiły rozległe obszary leśne Prowansji z gęstym, ciągłym obciążeniem materiałem palnym, umożliwiając pożarom szybsze rozprzestrzenianie się i intensywniejsze spalanie.',
    ingredients: {
      hazard: [
        { name: 'Meteorologiczny wskaźnik ryzyka pożaru', why: 'Łączy temperaturę, wilgotność i wiatr w codzienną standardową miarę zagrożenia pożarowego.' },
        { name: 'Zawartość wilgoci w materiale palnym', why: 'Bezpośredni czynnik fizyczny łatwości zapłonu roślinności i rozprzestrzeniania się ognia.' },
      ],
      exposure: [
        { name: 'Powierzchnia leśna na styku zabudowy i terenów dzikich', why: 'Tam, gdzie materiał palny i zabudowa się nakładają, konsekwencje zaprószenia ognia są największe.' },
        { name: 'Nieprzetworzona powierzchnia o wysokim obciążeniu materiałem palnym', why: 'Określa zakres pozostałego zadania ograniczania materiału palnego.' },
      ],
      vulnerability: [
        { name: 'Wskaźnik porzucania gruntów', why: 'Porzucone grunty rolne są głównym czynnikiem gromadzenia się materiału palnego.' },
        { name: 'Społeczności z jedną drogą dojazdową', why: 'Ograniczone trasy ewakuacji pogarszają konsekwencje szybko rozprzestrzeniającego się pożaru.' },
      ],
      adaptation: [
        { name: 'Długość sieci pasów przeciwpożarowych', why: 'Śledzi główny środek fizyczny spowalniający rozprzestrzenianie się ognia.' },
        { name: 'Powierzchnia kontrolowanego wypalania/wypasu', why: 'Mierzy aktywne ograniczanie materiału palnego poza pasywnymi pasami.' },
      ],
    },
    actions: [
      { name: 'Rozbudowa sieci pasów przeciwpożarowych', type: 'Zarządzanie gruntami' },
      { name: 'Program kierowanego wypasu', type: 'Zarządzanie gruntami' },
      { name: 'Projekt pilotażowy kontrolowanego wypalania', type: 'Zarządzanie gruntami' },
    ],
    results: [
      { label: 'Powierzchnia leśna o wysokim obciążeniu materiałem palnym' },
      { label: 'Długość sieci pasów przeciwpożarowych' },
      { label: 'Powierzchnia kierowanego wypasu' },
    ],
    insight: {
      text: 'Pasy przeciwpożarowe połączone z kierowanym wypasem zmniejszyły obciążenie materiałem palnym około 40 % szybciej niż same pasy, chociaż wzrost wypasanej powierzchni spowolnił, ponieważ najbardziej dostępne grunty są już zaangażowane.',
      uncertainty: 'Obciążenie materiałem palnym jest szacowane za pomocą okresowych pomiarów LiDAR, mniej więcej co dwa lata; roczna ewolucja jest interpolowana między datami pomiarów.',
    },
    related: [
      { action: 'Program kontrolowanego wypalania', outcomeLabel: 'Powierzchnia o wysokim obciążeniu materiałem palnym' },
      { action: 'Rozbudowa pasów przeciwpożarowych', outcomeLabel: 'Długość sieci pasów' },
      { action: 'Kierowany wypas', outcomeLabel: 'Powierzchnia kierowanego wypasu' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Średni czas do pierwszej interwencji',
    baselineNote: 'Obszary wysokiego ryzyka, Andaluzja, 2024',
    intro:
      'Średni czas interwencji na obszarach wysokiego ryzyka znacznie się skrócił od momentu uruchomienia sieci wykrywania satelitarnego i kamer, choć w najbardziej odległych obszarach leśnych nadal występują luki w zasięgu.',
    ingredients: {
      hazard: [
        { name: 'Meteorologiczny wskaźnik ryzyka pożaru', why: 'Dni wysokiego zagrożenia to te, w których szybkie wykrywanie liczy się najbardziej.' },
        { name: 'Historyczna gęstość ognisk pożarów', why: 'Wskazuje, gdzie inwestycja w wykrywanie ma najlepszy oczekiwany zwrot.' },
      ],
      exposure: [
        { name: 'Powierzchnia leśna bez zasięgu kamer', why: 'Luki w wykrywaniu przekładają się bezpośrednio na wolniejszą interwencję.' },
        { name: 'Społeczności o czasie interwencji powyżej 20 minut', why: 'Określa ludność najbardziej narażoną na wolną pierwszą interwencję.' },
      ],
      vulnerability: [
        { name: 'Obszary z jedną drogą dojazdową', why: 'Opóźnia zarówno przyjazd zespołów wykrywających, jak i ewakuację.' },
        { name: 'Obszary reagowania zależne od wolontariuszy', why: 'Zdolność reagowania jest niższa tam, gdzie profesjonalne zespoły są dalej.' },
      ],
      adaptation: [
        { name: 'Zasięg sieci wykrywania', why: 'Śledzi odsetek lasu wysokiego ryzyka pod aktywnym nadzorem.' },
        { name: 'Średni czas do pierwszej interwencji', why: 'Wynik, który inwestycja w wykrywanie ma poprawić.' },
      ],
    },
    actions: [
      { name: 'Sieć wykrywania satelitarnego i kamer', type: 'Monitoring' },
      { name: 'Dodatkowa baza helikopterów szybkiego reagowania', type: 'Interwencja' },
      { name: 'Rozbudowa szkolenia zespołów wolontariuszy', type: 'Gotowość' },
    ],
    results: [
      { label: 'Średni czas do pierwszej interwencji' },
      { label: 'Zasięg sieci wykrywania' },
      { label: 'Powierzchnia spalona na ognisko pożaru' },
    ],
    insight: {
      text: 'Powierzchnia spalona na ognisko pożaru spadła najbardziej na obszarach, które zyskały zarówno zasięg kamer, jak i bliższą bazę helikopterów; samo wykrywanie, bez szybszego środka interwencji w pobliżu, wykazało mniejszy efekt.',
      uncertainty: 'Powierzchnia spalona na ognisko pożaru jest wrażliwa na roczną zmienność pogodową; wieloletnie wygładzanie zmniejsza ten szum, nie eliminując go.',
    },
    related: [
      { action: 'Sieć wykrywania kamerami', outcomeLabel: 'Zasięg wykrywania' },
      { action: 'Dodanie bazy helikopterów', outcomeLabel: 'Czas do pierwszej interwencji' },
      { action: 'Szkolenie zespołów wolontariuszy', outcomeLabel: 'Powierzchnia spalona na ognisko pożaru' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Domy z oczyszczoną strefą obronną',
    baselineNote: 'Styk zabudowy i terenów dzikich, Attyka',
    intro:
      'Większość domów na styku zabudowy i terenów dzikich w Attyce wciąż nie ma oczyszczonej strefy obronnej, a wiele społeczności nigdy nie przećwiczyło trasy ewakuacji.',
    ingredients: {
      hazard: [
        { name: 'Meteorologiczny wskaźnik ryzyka pożaru', why: 'Określa częstotliwość warunków, na które społeczności muszą być przygotowane.' },
        { name: 'Odległość przenoszenia iskier', why: 'Określa, jak daleko od frontu pożaru dom nadal jest zagrożony.' },
      ],
      exposure: [
        { name: 'Domy na styku zabudowy i terenów dzikich', why: 'Ludność, którą ten przypadek adaptacji ma szczególnie chronić.' },
        { name: 'Społeczności z jedną trasą ewakuacji', why: 'Koncentruje konsekwencje, jeśli ta trasa zostanie zablokowana.' },
      ],
      vulnerability: [
        { name: 'Gospodarstwa domowe bez planu przeciwpożarowego', why: 'Brak planu jest najsilniejszym predyktorem opóźnionej ewakuacji.' },
        { name: 'Starsi lub mniej mobilni mieszkańcy', why: 'Wolniejsza ewakuacja pogarsza konsekwencje szybko rozprzestrzeniającego się pożaru.' },
      ],
      adaptation: [
        { name: 'Zgodność strefy obronnej', why: 'Główny środek na poziomie domu, który zmniejsza ryzyko zapłonu od iskier.' },
        { name: 'Gospodarstwa domowe z wyćwiczonym planem ewakuacji', why: 'Śledzi gotowość na poziomie społeczności, nie tylko fizyczną strefę.' },
      ],
    },
    actions: [
      { name: 'Program dotacji i inspekcji strefy obronnej', type: 'Polityka publiczna' },
      { name: 'Ćwiczenia ewakuacyjne społeczności', type: 'Gotowość' },
      { name: 'Sieć osób kontaktowych ds. pożarów w dzielnicy', type: 'Społeczność' },
    ],
    results: [
      { label: 'Zgodność strefy obronnej' },
      { label: 'Gospodarstwa domowe z planem ewakuacji' },
      { label: 'Utracone budynki na zdarzenie' },
    ],
    insight: {
      text: 'Dzielnice z aktywną osobą kontaktową ds. pożarów odnotowały wskaźniki zgodności o około 50 % wyższe niż te, które polegały wyłącznie na programie dotacji; zaufany lokalny kontakt wydaje się liczyć bardziej niż obowiązek inspekcji.',
      uncertainty:
        'Liczby utraconych budynków pochodzą z niewielkiej liczby zdarzeń w ciągu trzech sezonów i są wrażliwe na dokładne miejsce, w którym te pożary wystąpiły.',
    },
    related: [
      { action: 'Sieć osób kontaktowych ds. pożarów', outcomeLabel: 'Zgodność strefy obronnej' },
      { action: 'Ćwiczenia ewakuacyjne', outcomeLabel: 'Gospodarstwa domowe z planem' },
      { action: 'Program dotacji i inspekcji', outcomeLabel: 'Utracone budynki na zdarzenie' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Linia brzegowa cofająca się o ponad metr rocznie',
    baselineNote: 'Wybrzeże Zelandii, 2024',
    intro:
      'Prawie jedna trzecia otwartego wybrzeża Zelandii cofa się obecnie o ponad metr rocznie, umieszczając rosnący odsetek infrastruktury nadmorskiej w strefie buforowej erozji wyznaczonej dziesiątki lat temu.',
    ingredients: {
      hazard: [
        { name: 'Tempo cofania się linii brzegowej', why: 'Bezpośrednia fizyczna miara zagrożenia erozją.' },
        { name: 'Częstotliwość sztormów przypływowych', why: 'Sztormy zamieniają stopniową erozję w nagłą utratę.' },
      ],
      exposure: [
        { name: 'Mienie w strefie buforowej erozji', why: 'Mienie i infrastruktura zagrożone w przewidywanej strefie cofania się.' },
        { name: 'Ludność na nisko położonych obszarach nadmorskich', why: 'Mieszkańcy narażeni jednocześnie na erozję i zalanie morskie.' },
      ],
      vulnerability: [
        { name: 'Zależność od jednej drogi dojazdowej', why: 'Społeczności nadmorskie często mają ograniczone trasy ewakuacji i zaopatrzenia.' },
        { name: 'Lokalna gospodarka zależna od turystyki', why: 'Erozja zagraża atrakcyjności plaż, od której zależy lokalna gospodarka.' },
      ],
      adaptation: [
        { name: 'Objętość zasilania piaskiem', why: 'Główny środek stosowany do kompensowania erozji na tym wybrzeżu.' },
        { name: 'Linia brzegowa pod zarządzaną strefą buforową', why: 'Śledzi odsetek linii brzegowej z formalnym planem zarządzania erozją.' },
      ],
    },
    actions: [
      { name: 'Program zasilania piaskiem', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Wzmocnienie wydm', type: 'Infrastruktura' },
      { name: 'Aktualizacja podziału stref buforowych wybrzeża', type: 'Polityka publiczna' },
    ],
    results: [
      { label: 'Linia brzegowa cofająca się ponad 1 m/rok' },
      { label: 'Linia brzegowa pod zarządzaną strefą buforową' },
      { label: 'Mienie w strefie buforowej erozji' },
    ],
    insight: {
      text: 'Odcinki, które skorzystały zarówno z zasilania, jak i wzmocnienia wydm, wykazują stabilizację erozji, podczas gdy odcinki tylko zasilane nadal się cofają, choć wolniej.',
      uncertainty: 'Tempo cofania się mierzone jest za pomocą corocznych zdjęć lotniczych; wpływ sztormu może tymczasowo zniekształcić odczyt pojedynczego roku.',
    },
    related: [
      { action: 'Wzmocnienie wydm', outcomeLabel: 'Tempo cofania się linii brzegowej' },
      { action: 'Aktualizacja podziału stref buforowych', outcomeLabel: 'Linia brzegowa pod zarządzaną strefą buforową' },
      { action: 'Zasilanie piaskiem', outcomeLabel: 'Mienie w strefie buforowej erozji' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Linia brzegowa z odpowiednią ochroną przed zalaniem morskim',
    baselineNote: 'Wybrzeże Apulii, 2024',
    intro:
      'Nieco ponad połowa zabudowanego wybrzeża Apulii spełnia obecnie zaktualizowaną normę regionalną ochrony przed zalaniem morskim, po serii szkodliwych zdarzeń zalania wybrzeża w ostatniej dekadzie.',
    ingredients: {
      hazard: [
        { name: 'Wysokość zalania, zdarzenie referencyjne', why: 'Określa fizyczny próg, dla którego zwymiarowana jest ochrona wybrzeża.' },
        { name: 'Trend podnoszenia się poziomu morza', why: 'Regularnie podnosi poziom referencyjny, który ochrona musi przekraczać.' },
      ],
      exposure: [
        { name: 'Mienie za niezgodną ochroną', why: 'Mienie nadal narażone pomimo istniejącej, ale niewystarczającej ochrony.' },
        { name: 'Infrastruktura krytyczna w strefie zalania morskiego', why: 'Porty oraz sieci energetyczne i wodociągowe generują konsekwencje wykraczające poza bezpośrednie szkody.' },
      ],
      vulnerability: [
        { name: 'Starzejące się techniczne obiekty ochronne', why: 'Starsze wały były często projektowane według niższej historycznej normy.' },
        { name: 'Niewielki pozostały naturalny bufor', why: 'Tam, gdzie zniknęły wydmy lub tereny podmokłe, techniczne obiekty ochronne same dźwigają cały ciężar.' },
      ],
      adaptation: [
        { name: 'Linia brzegowa zgodna z normą ochrony', why: 'Główny wynik, wokół którego zbudowany jest ten przypadek adaptacji.' },
        { name: 'Długość ochrony hybrydowej', why: 'Śledzi wdrożenie połączonego podejścia technicznego i opartego na przyrodzie, które sprawdza się najlepiej w zdarzeniach ekstremalnych.' },
      ],
    },
    actions: [
      { name: 'Wzmocnienie wału', type: 'Infrastruktura' },
      { name: 'Odtworzenie żywego wybrzeża i terenu podmokłego', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Modernizacja konstrukcji ochrony przed zalaniem morskim', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Linia brzegowa zgodna z normą zalania morskiego' },
      { label: 'Długość ochrony hybrydowej' },
      { label: 'Mienie za niezgodną ochroną' },
    ],
    insight: {
      text: 'Odcinki hybrydowe lepiej wytrzymały zdarzenie zalania morskiego w 2023 roku niż odcinki czysto techniczne o porównywalnym narażeniu, co wzmacnia argument za łączeniem odtwarzania terenów podmokłych z twardą infrastrukturą zamiast wyboru jednego z nich.',
      uncertainty: 'Porównanie skuteczności opiera się na jednym zdarzeniu sztormowym; potrzeba więcej zdarzeń, zanim korzyść hybrydowa zostanie uznana za statystycznie solidną.',
    },
    related: [
      { action: 'Modernizacja konstrukcji ochronnej', outcomeLabel: 'Linia brzegowa zgodna z normą' },
      { action: 'Odtworzenie terenu podmokłego', outcomeLabel: 'Długość ochrony hybrydowej' },
      { action: 'Wzmocnienie wału', outcomeLabel: 'Mienie za niezgodną ochroną' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Gospodarstwa domowe w strefie wycofania bardzo wysokiego ryzyka',
    baselineNote: 'Pas nadmorski delty Ebro, 2024',
    intro:
      'Wyznaczony odcinek wybrzeża delty Ebro jest obecnie przewidywany do znalezienia się poniżej poziomu zwykłych pływów w ciągu 30 lat zgodnie ze scenariuszem podnoszenia się poziomu morza przyjętym przez region, uruchamiając pierwszy formalny, zaplanowany proces zarządzanego wycofania tego rodzaju w kraju.',
    ingredients: {
      hazard: [
        { name: 'Przewidywane podniesienie się poziomu morza w ciągu 30 lat', why: 'Określa horyzont planowania i geograficzny zasięg wycofania.' },
        { name: 'Częstotliwość uciążliwych zalań', why: 'Wczesny, namacalny sygnał zmiany punktu odniesienia w strefie wycofania.' },
      ],
      exposure: [
        { name: 'Gospodarstwa domowe w przewidywanej strefie wycofania', why: 'Ludność, której ten proces planowania ma towarzyszyć.' },
        { name: 'Infrastruktura publiczna w strefie wycofania', why: 'Drogi, sieci i szkoły, które również będą musiały zostać przeniesione lub wycofane z użytku.' },
      ],
      vulnerability: [
        { name: 'Właściciele bez oszczędności na przesiedlenie', why: 'Zdolność finansowa decyduje o tym, czy wycofanie jest dobrowolne czy wymuszone.' },
        { name: 'Zamieszkiwanie wielopokoleniowe', why: 'Najbardziej zakorzenione gospodarstwa domowe często ponoszą wyższy niefinansowy koszt przesiedlenia.' },
      ],
      adaptation: [
        { name: 'Gospodarstwa domowe zarejestrowane w programie przesiedlenia', why: 'Śledzi dobrowolne przyjęcie głównego instrumentu polityki.' },
        { name: 'Przyjęty plan zagospodarowania terenu dla zwolnionych gruntów nadmorskich', why: 'Określa, czy po wycofaniu następuje jasna, zaplanowana przyszłość dla tych gruntów.' },
      ],
    },
    actions: [
      { name: 'Uruchomienie procesu planowania zarządzanego wycofania', type: 'Polityka publiczna' },
      { name: 'Dobrowolny program odszkodowań za przesiedlenie', type: 'Polityka publiczna' },
      { name: 'Plan renaturalizacji zwolnionych gruntów', type: 'Rozwiązanie oparte na przyrodzie' },
    ],
    results: [
      { label: 'Zarejestrowane gospodarstwa domowe' },
      { label: 'Częstotliwość uciążliwych zalań' },
      { label: 'Zwolnione grunty objęte planem renaturalizacji' },
    ],
    insight: {
      text: 'Rejestracja postępuje stabilnie, ale pozostaje znacznie poniżej odsetka gospodarstw domowych zidentyfikowanych jako najbardziej zagrożone przez prognozę; planiści zauważają, że poziom odszkodowania, bardziej niż świadomość ryzyka, jest obecnie głównym hamulcem szybszego przyjęcia.',
      uncertainty:
        'To pierwszy tego rodzaju program zarządzanego wycofania w kraju; porównywalne dane o długoterminowych wynikach dla przesiedlonych gospodarstw domowych pozostają ograniczone.',
    },
    related: [
      { action: 'Podział stref buforowych wybrzeża', outcomeLabel: 'Zarejestrowane gospodarstwa domowe' },
      { action: 'Renaturalizacja zwolnionych gruntów', outcomeLabel: 'Grunty objęte planem renaturalizacji' },
      { action: 'Program odszkodowań za przesiedlenie', outcomeLabel: 'Zarejestrowane gospodarstwa domowe' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Zasięg powierzchni nieprzepuszczalnych',
    baselineNote: 'Rdzeń metropolitalny Monachium, 2024',
    intro:
      'Rdzeń miejski Monachium pozostaje silnie uszczelniony, ograniczając zarówno naturalne odwodnienie, jak i pasywne chłodzenie, dokładnie wtedy, gdy letnie fale upałów i ulewne deszcze stają się coraz częstsze.',
    ingredients: {
      hazard: [
        { name: 'Częstotliwość połączonych epizodów upału i ulewnych deszczy', why: 'Miasta stają teraz w obliczu obu zagrożeń w tym samym sezonie, czasem w tym samym tygodniu.' },
        { name: 'Szczytowy przepływ wód opadowych', why: 'Określa obciążenie odwadniające, które musi wchłonąć zielona infrastruktura.' },
      ],
      exposure: [
        { name: 'Zasięg powierzchni nieprzepuszczalnych', why: 'Bezpośredni czynnik zarówno spływu powierzchniowego, jak i zatrzymywania ciepła.' },
        { name: 'Ludność w dzielnicach o niskim pokryciu roślinnością', why: 'Identyfikuje mieszkańców pozbawionych połączonych korzyści chłodzenia i odwodnienia.' },
      ],
      vulnerability: [
        { name: 'Dzielnice poniżej progu terenów zielonych', why: 'Wskazuje, gdzie luka w jakości życia i odporności jest największa.' },
        { name: 'Strefy zagrożone przelewami kanalizacji ogólnospławnej', why: 'Starsze sieci odwadniające pogarszają narażenie na spływ.' },
      ],
      adaptation: [
        { name: 'Powierzchnia zielonej infrastruktury', why: 'Śledzi łączną powierzchnię parków, zielonych dachów i zielonych rowów.' },
        { name: 'Zmiana na powierzchnie przepuszczalne', why: 'Mierzy bezpośrednie zmniejszenie powierzchni nieprzepuszczalnej powodującej oba zagrożenia.' },
      ],
    },
    actions: [
      { name: 'Obowiązek zielonego dachu dla nowej zabudowy', type: 'Regulacja' },
      { name: 'Program zielonych rowów', type: 'Rozwiązanie oparte na przyrodzie' },
      { name: 'Modernizacja z nawierzchnią przepuszczalną', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Zasięg powierzchni nieprzepuszczalnych' },
      { label: 'Powierzchnia zielonej infrastruktury' },
      { label: 'Szczytowy przepływ wód opadowych' },
    ],
    insight: {
      text: 'Ograniczenie spływu powierzchniowego koncentrowało się w dzielnicach łączących zielone rowy z nawierzchnią przepuszczalną; same zielone dachy, choć przydatne dla chłodzenia, wykazały mniejszy efekt odwadniający.',
      uncertainty: 'Liczby spływu są modelowane na podstawie symulacji hydrologicznej skalibrowanej na podzbiorze monitorowanych punktów odpływu, a nie mierzone w całym mieście.',
    },
    related: [
      { action: 'Program zielonych rowów', outcomeLabel: 'Szczytowy przepływ wód opadowych' },
      { action: 'Modernizacja z nawierzchnią przepuszczalną', outcomeLabel: 'Zasięg powierzchni nieprzepuszczalnych' },
      { action: 'Obowiązek zielonego dachu', outcomeLabel: 'Powierzchnia zielonej infrastruktury' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Stacje transformatorowe na obszarze ryzyka powodziowego',
    baselineNote: 'Sieć metropolitalna Salonik, 2024',
    intro:
      'Znaczna część stacji transformatorowych i pompowni Salonik znajduje się na skartowanych obszarach ryzyka powodziowego, tworząc połączoną ścieżkę awarii, w której powódź może wyłączyć jednocześnie prąd i wodę.',
    ingredients: {
      hazard: [
        { name: 'Zbieżność połączonych zagrożeń', why: 'Konkretne ryzyko to jednoczesna awaria dwóch systemów, a nie jednego lub drugiego osobno.' },
        { name: 'Częstotliwość ekstremalnych wiatrów i powodzi', why: 'Dwa rodzaje zagrożeń najbardziej narażające infrastrukturę na jednoczesne zakłócenia.' },
      ],
      exposure: [
        { name: 'Krytyczne instalacje na obszarze zagrożenia', why: 'Stacje transformatorowe, pompownie i magazyny znajdujące się na skartowanych obszarach ryzyka.' },
        { name: 'Ludność obsługiwana przez zasoby o pojedynczym punkcie awarii', why: 'Pokazuje, ilu mieszkańców zależy od infrastruktury bez redundancji.' },
      ],
      vulnerability: [
        { name: 'Instalacje bez zasilania awaryjnego', why: 'Określa, czy pojedyncza awaria przeradza się w szerszą przerwę w usługach.' },
        { name: 'Udział przestarzałej infrastruktury', why: 'Starsze zasoby są zazwyczaj mniej odporne pod połączonym obciążeniem.' },
      ],
      adaptation: [
        { name: 'Wzmocnione lub przeniesione krytyczne instalacje', why: 'Bezpośrednia miara zmniejszonego narażenia dla zasobów o największych konsekwencjach.' },
        { name: 'Instalacje z zasilaniem awaryjnym lub redundancją', why: 'Śledzi środek, który ogranicza zakres awarii kaskadowej.' },
      ],
    },
    actions: [
      { name: 'Program ochrony przeciwpowodziowej stacji transformatorowych', type: 'Infrastruktura' },
      { name: 'Zasilanie awaryjne, pompownie', type: 'Infrastruktura' },
      { name: 'Przeniesienie krytycznych zasobów, 2 instalacje', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Stacje transformatorowe na obszarze ryzyka powodziowego' },
      { label: 'Instalacje z zasilaniem awaryjnym' },
      { label: 'Zdarzenia połączonej awarii rocznie' },
    ],
    insight: {
      text: 'Instalacja zasilania awaryjnego przyniosła najszybsze ograniczenie zdarzeń połączonej awarii; ochrona przeciwpowodziowa poszczególnych stacji transformatorowych zajmuje więcej czasu i jest wdrażana w ramach wieloletniego programu.',
      uncertainty: 'Liczby zdarzeń połączonej awarii opierają się na dziennikach zdarzeń operatorów, które mogą zaniżać krótkie, samoistnie ustępujące przerwy.',
    },
    related: [
      { action: 'Ochrona przeciwpowodziowa stacji transformatorowych', outcomeLabel: 'Stacje transformatorowe na obszarze ryzyka' },
      { action: 'Instalacja zasilania awaryjnego', outcomeLabel: 'Instalacje z zasilaniem awaryjnym' },
      { action: 'Przeniesienie krytycznych zasobów', outcomeLabel: 'Zdarzenia połączonej awarii' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Działy z wspólnym rejestrem ryzyka klimatycznego',
    baselineNote: 'Obszar metropolitalny Lyonu, 2024',
    intro:
      'Informacje o ryzyku klimatycznym w obszarze metropolitalnym Lyonu były historycznie przechowywane oddzielnie przez działy transportu, wody, zdrowia i planowania przestrzennego, co spowalniało skoordynowaną reakcję na połączone zdarzenia.',
    ingredients: {
      hazard: [
        { name: 'Częstotliwość zdarzeń wielozagrożeniowych', why: 'Luki w zarządzaniu liczą się najbardziej, gdy kilka działów musi reagować jednocześnie.' },
        { name: 'Międzydziałowy czas reakcji, testowany na ćwiczeniach', why: 'Bezpośrednia miara rzeczywistej jakości koordynacji obecnej struktury zarządzania.' },
      ],
      exposure: [
        { name: 'Ludność obsługiwana przez nieskoordynowane obszary reagowania', why: 'Tam, gdzie granice administracyjne nie pokrywają się z geografią połączonego zdarzenia.' },
        { name: 'Działy bez wspólnych danych o ryzyku', why: 'Określa zakres luki koordynacyjnej, którą adresuje ten przypadek adaptacji.' },
      ],
      vulnerability: [
        { name: 'Nakładające się strefy zagrożenia między granicami działów', why: 'Wyjaśnia, dlaczego planowanie jednego działu pomija połączone ryzyko.' },
        { name: 'Brak wspólnego protokołu dowodzenia operacjami', why: 'Precyzyjna i możliwa do naprawienia luka w zarządzaniu, a nie ogólny problem zdolności.' },
      ],
      adaptation: [
        { name: 'Działy z wspólnym rejestrem ryzyka klimatycznego', why: 'Centralny środek strukturalny zintegrowanego zarządzania.' },
        { name: 'Przeprowadzone wspólne ćwiczenia reagowania na wiele zagrożeń', why: 'Śledzi, czy wspólne dane przekładają się na rzeczywiście przećwiczoną koordynację.' },
      ],
    },
    actions: [
      { name: 'Wspólna platforma danych o ryzyku klimatycznym', type: 'Zarządzanie' },
      { name: 'Przyjęcie wspólnego protokołu dowodzenia operacjami', type: 'Zarządzanie' },
      { name: 'Międzydziałowe ćwiczenia reagowania', type: 'Gotowość' },
    ],
    results: [
      { label: 'Działy z wspólnym rejestrem ryzyka' },
      { label: 'Międzydziałowy czas reakcji, ćwiczenie' },
      { label: 'Przeprowadzone wspólne ćwiczenia rocznie' },
    ],
    insight: {
      text: 'Czasy reakcji testowane na ćwiczeniach poprawiły się najbardziej po przyjęciu wspólnego protokołu dowodzenia, a nie tylko dzięki dzieleniu się danymi; rzeczywiście przećwiczona koordynacja liczyła się bardziej niż same wspólne panele.',
      uncertainty: 'Liczby czasu reakcji pochodzą z zaplanowanych ćwiczeń, które mogą nie w pełni odzwierciedlać koordynację pod presją rzeczywistego zdarzenia.',
    },
    related: [
      { action: 'Wspólna platforma danych o ryzyku', outcomeLabel: 'Działy z wspólnym rejestrem' },
      { action: 'Wspólne ćwiczenia reagowania', outcomeLabel: 'Czas reakcji, ćwiczenie' },
      { action: 'Protokół dowodzenia operacjami', outcomeLabel: 'Czas reakcji, ćwiczenie' },
    ],
  },
}
