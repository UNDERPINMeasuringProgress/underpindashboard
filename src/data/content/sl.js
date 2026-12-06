// Slovenian content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'V rečnih porečjih in obalnih mestih Evrope vse pogostejše ekstremne padavine in dvigovanje morske gladine potiskajo poplavno tveganje onkraj zgodovinskih norm. Ti primeri prilagajanja pokrivajo glavne poti prilagajanja: zaščito ljudi in premoženja, pripravo skupnosti na odzivanje, obnovo naravnih blažilnikov in posodobitev odvodnih sistemov, na katere se zanašajo mesta.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Zmanjšanje izpostavljenosti prebivalstva poplavam',
        goal: 'Zmanjšati število ljudi in premoženja, izpostavljenega poplavnemu tveganju.',
        tags: ['Izpostavljenost', 'Raba zemljišč'],
      },
      'improve-flood-preparedness': {
        title: 'Izboljšanje pripravljenosti na poplave',
        goal: 'Izboljšati zgodnje opozarjanje in pripravljenost na izredne razmere.',
        tags: ['Pripravljenost', 'Zgodnje opozarjanje'],
      },
      'nature-based-flood-protection': {
        title: 'Krepitev naravi prijazne poplavne zaščite',
        goal: 'Uporabiti obnovo ekosistemov za blažitev vplivov poplav.',
        tags: ['Prilagajanje', 'Naravi prijazne rešitve'],
      },
      'improve-urban-drainage': {
        title: 'Izboljšanje mestne odvodnje',
        goal: 'Zmanjšati vplive naglih poplav v mestu.',
        tags: ['Infrastruktura', 'Mestno okolje'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Vročinski valovi postajajo vse daljši in intenzivnejši v južni in srednji Evropi, kar obremenjuje tako sisteme javnega zdravja kot mestno infrastrukturo, zasnovano za hladnejše podnebje. Ti primeri prilagajanja obravnavajo izpostavljenost v mestih, zaščito ranljivih prebivalcev in toplotno učinkovitost stavb.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Zmanjšanje izpostavljenosti vročini v mestu',
        goal: 'Zmanjšati temperaturo zraka in površin na gosto poseljenih mestnih območjih.',
        tags: ['Izpostavljenost', 'Mestno zelenje'],
      },
      'protect-vulnerable-heat': {
        title: 'Zaščita ranljivih skupin med vročinskimi valovi',
        goal: 'Izboljšati zgodnje opozarjanje in nujni odziv za ogrožene prebivalce.',
        tags: ['Pripravljenost', 'Javno zdravje'],
      },
      'building-thermal-resilience': {
        title: 'Izboljšanje toplotne odpornosti stavb',
        goal: 'Zmanjšati izpostavljenost notranji vročini z obnovami in standardi projektiranja.',
        tags: ['Prilagajanje', 'Stavbe'],
      },
    },
  },
  drought: {
    intro:
      'Zmanjšane padavine in vse večje potrebe po namakanju obremenjujejo vodne vire sredozemske regije. Ti primeri prilagajanja pokrivajo zmanjšanje porabe vode, zaščito kmetijske pridelave v sušnih letih in razvoj nekonvencionalnih virov vode.',
    recipes: {
      'water-use-efficiency': {
        title: 'Izboljšanje učinkovitosti rabe vode',
        goal: 'Zmanjšati nekmetijsko porabo vode in izgube v omrežju.',
        tags: ['Prilagajanje', 'Oskrba z vodo'],
      },
      'agricultural-drought-resilience': {
        title: 'Krepitev odpornosti kmetijstva na sušo',
        goal: 'Ohraniti kmetijsko pridelavo v sušnih letih.',
        tags: ['Prilagajanje', 'Kmetijstvo'],
      },
      'increase-water-reuse': {
        title: 'Povečanje ponovne uporabe vode',
        goal: 'Razviti nekonvencionalne vire vode za zmanjšanje odvisnosti od dežja.',
        tags: ['Prilagajanje', 'Oskrba z vodo'],
      },
    },
  },
  agriculture: {
    intro:
      'Spreminjajoči se padavinski vzorci, toplotni stres in novi pritiski škodljivcev spreminjajo, kaj in kako lahko kmetje pridelujejo. Ti primeri prilagajanja pokrivajo diverzifikacijo pridelkov, skupno upravljanje tal in vode ter krepitev varnostnih mrež, ki kmetijam pomagajo preživeti slabo sezono.',
    recipes: {
      'diversify-crops': {
        title: 'Diverzifikacija pridelkov zaradi podnebne odpornosti',
        goal: 'Zmanjšati podnebno tveganje odvisnosti od enega pridelka z diverzifikacijo.',
        tags: ['Prilagajanje', 'Načrtovanje pridelave'],
      },
      'soil-water-management': {
        title: 'Izboljšanje upravljanja tal in vode',
        goal: 'Okrepiti odpornost tal, da blažijo tako sušo kot obilne padavine.',
        tags: ['Prilagajanje', 'Zdravje tal'],
      },
      'farmer-early-warning-insurance': {
        title: 'Krepitev zgodnjega opozarjanja in zavarovanja za kmete',
        goal: 'Pomagati kmetijam predvideti in finančno obvladati slabo sezono.',
        tags: ['Pripravljenost', 'Prenos tveganja'],
      },
    },
  },
  wildfire: {
    intro:
      'Daljša sušna obdobja in večje kopičenje gorljivega materiala podaljšujejo tveganje gozdnih požarov v južni Evropi daleč onkraj tradicionalnega poletnega vrhunca. Ti primeri prilagajanja obravnavajo zmanjšanje goriva, izboljšanje odkrivanja in odzivanja ter pripravljenost skupnosti, ki živijo na meji med pozidanimi in divjimi območji.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Zmanjšanje gorivne obremenitve za gozdne požare',
        goal: 'Zmanjšati količino in kontinuiteto gorljive vegetacije na območjih visokega tveganja.',
        tags: ['Zmanjšanje tveganja', 'Upravljanje zemljišč'],
      },
      'wildfire-detection-response': {
        title: 'Izboljšanje zgodnjega odkrivanja in odzivanja na gozdne požare',
        goal: 'Zmanjšati širjenje požara s hitrejšim odkrivanjem in začetnim posredovanjem.',
        tags: ['Pripravljenost', 'Zgodnje opozarjanje'],
      },
      'community-wildfire-preparedness': {
        title: 'Krepitev pripravljenosti skupnosti na gozdne požare',
        goal: 'Okrepiti sposobnost ogroženih skupnosti, da se pripravijo na požare in jih preživijo.',
        tags: ['Pripravljenost', 'Skupnost'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Dvigovanje morske gladine, nevihtni valovi in obalna erozija se srečujejo na nizkih obalah Evrope. Ti primeri prilagajanja pokrivajo zmanjšanje izpostavljenosti eroziji, krepitev obalne obrambe in načrtovanje območij, kjer je umik najbolj odporna dolgoročna rešitev.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Zmanjšanje izpostavljenosti obalni eroziji',
        goal: 'Omejiti gradnjo in izpostavljenost premoženja na aktivno erodirajočih obalnih območjih.',
        tags: ['Izpostavljenost', 'Raba zemljišč'],
      },
      'strengthen-coastal-defences': {
        title: 'Krepitev obalne obrambe',
        goal: 'Kombinirati inženirske in naravi prijazne ukrepe za zmanjšanje vplivov nevihtnih valov.',
        tags: ['Prilagajanje', 'Obalna obramba'],
      },
      'managed-retreat-planning': {
        title: 'Podpora načrtovanju upravljanega umika in preselitve',
        goal: 'Načrtovati in podpirati preselitev najbolj ogroženih obalnih območij.',
        tags: ['Prilagajanje', 'Načrtovanje'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Mesta koncentrirajo izpostavljenost skoraj vsem podnebnim grožnjam hkrati: vročini, poplavam in pritisku na infrastrukturo, ki ni zasnovana za današnje ekstreme. Ti primeri prilagajanja uporabljajo medsektorski pristop: ozeleniti mestno tkivo, okrepiti kritično infrastrukturo in upravljati tveganje med oddelki, ki prepogosto delujejo izolirano.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Razširitev mestne zelene infrastrukture',
        goal: 'Razširiti zeleno infrastrukturo, da hkrati zagotavlja hlajenje, odvodnjo in kakovost življenja.',
        tags: ['Prilagajanje', 'Mestno zelenje'],
      },
      'critical-infrastructure-resilience': {
        title: 'Krepitev odpornosti kritične infrastrukture',
        goal: 'Okrepiti električno, vodovodno in prometno omrežje pred kombiniranim podnebnim stresom.',
        tags: ['Prilagajanje', 'Infrastruktura'],
      },
      'integrated-urban-risk-governance': {
        title: 'Izboljšanje celostnega upravljanja mestnega tveganja',
        goal: 'Uskladiti upravljanje podnebnega tveganja med mestnimi oddelki in organi.',
        tags: ['Upravljanje', 'Pripravljenost'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Ljudje na visokorizičnih poplavnih območjih',
    baselineNote: 'Porečje delte Ebra, 2024',
    intro:
      'Izpostavljenost poplavam v porečju delte Ebra se je v zadnjem desetletju povečala, saj je gradnja napredovala na poplavna območja hitreje kot zaščitni ukrepi. Približno vsak šesti prebivalec zdaj živi na območju z vsaj 1-odstotno letno verjetnostjo poplave.',
    ingredients: {
      hazard: [
        { name: 'Ekstremne padavine', why: 'Določa, kako pogosto dež presega zmogljivost odvodnje in reke.' },
        { name: 'Pogostost poplav', why: 'Spremlja, kako pogosto je zdaj presežen stoletni prag.' },
      ],
      exposure: [
        { name: 'Izpostavljeno prebivalstvo', why: 'Šteje prebivalce znotraj modeliranih poplavnih območij.' },
        { name: 'Izpostavljeno premoženje', why: 'Ocenjuje stavbe in infrastrukturo na istih območjih.' },
      ],
      vulnerability: [
        { name: 'Ranljivo prebivalstvo', why: 'Označuje prebivalce z manjšo zmožnostjo evakuacije ali okrevanja.' },
        { name: 'Družbeno-ekonomski dejavniki', why: 'Pojasnjuje, zakaj ista poplava nekatera gospodinjstva prizadene huje.' },
      ],
      adaptation: [
        { name: 'Zaščiteno prebivalstvo', why: 'Šteje prebivalce za delujočo poplavno zaščito.' },
        { name: 'Pokritost s poplavno zaščito', why: 'Delež izpostavljenega območja z inženirskim ali naravi prijaznim blažilnikom.' },
      ],
    },
    actions: [
      { name: 'Reforma coniranja poplavnih območij', type: 'Javna politika' },
      { name: 'Odkup 340 visokorizičnih nepremičnin', type: 'Raba zemljišč' },
      { name: 'Obnova poplavnega območja, spodnji Ebro', type: 'Naravi prijazna rešitev' },
      { name: 'Program spodbud za preselitev', type: 'Javna politika' },
    ],
    results: [
      { label: 'Izpostavljeno prebivalstvo' },
      { label: 'Izpostavljeno premoženje (relativno)' },
      { label: 'Zaščiteno prebivalstvo' },
    ],
    insight: {
      text: 'Izpostavljenost je najhitreje upadla v dveh občinah, ki sta reformo coniranja kombinirali z odkupi, namesto da bi se zanašali le na spodbude za preselitev. Projekt obnove spodnjega Ebra pojasnjuje približno tretjino upada.',
      uncertainty:
        'Ocene izpostavljenosti temeljijo na posodobitvi registra stavb iz leta 2024; podatki pred letom 2021 so modelirani iz starejših katastrskih podatkov in nosijo večjo negotovost.',
    },
    related: [
      { action: 'Odkup in ponovna povezava poplavnega območja', outcomeLabel: 'Izpostavljeno prebivalstvo' },
      { action: 'Samo reforma coniranja', outcomeLabel: 'Izpostavljeno prebivalstvo' },
      { action: 'Odkup in umik nasipa', outcomeLabel: 'Izpostavljeno premoženje' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Prebivalstvo, pokrito s poplavnimi opozorili',
    baselineNote: 'Porečje Loare, 2024',
    intro:
      'Čas opozarjanja v porečju Loare je bil zgodovinsko prekratek za gospodinjstva brez lastnega evakuacijskega načrta. V porečju, kjer se lahko naglo poplave oblikujejo v manj kot šestih urah, poteka regionalna posodobitev zgodnjega opozarjanja.',
    ingredients: {
      hazard: [
        { name: 'Pogostost naglih poplav', why: 'Prav pri teh nenadnih dogodkih mora zgodnje opozarjanje pridobiti čas.' },
        { name: 'Hitrost dviga vodostaja reke', why: 'Fizični signal, ki sproži opozorilo pred vrhuncem poplave.' },
      ],
      exposure: [
        { name: 'Prebivalstvo v porečju opozarjanja', why: 'Določa, koliko prebivalcev bi lahko doseglo hitrejše opozorilo.' },
        { name: 'Gospodinjstva brez lastnega poplavnega načrta', why: 'Opozorilo je koristno le, če mu sledi že vadeno dejanje.' },
      ],
      vulnerability: [
        { name: 'Prebivalci, neregistrirani za mobilna opozorila', why: 'Glavni kanal, ki se zdaj uporablja za dostavo zgodnjega opozorila.' },
        { name: 'Gospodinjstva z omejeno mobilnostjo', why: 'Evakuacija traja dlje, zato je treba ta gospodinjstva opozoriti najprej.' },
      ],
      adaptation: [
        { name: 'Prebivalstvo, pokrito s poplavnimi opozorili', why: 'Spremlja doseg samega sistema zgodnjega opozarjanja.' },
        { name: 'Gospodinjstva z vadenim poplavnim načrtom', why: 'Meri, ali se pokritost dejansko pretvori v pripravljenost.' },
      ],
    },
    actions: [
      { name: 'Posodobitev mreže merilnih postaj', type: 'Spremljanje' },
      { name: 'Kampanja za registracijo mobilnih opozoril', type: 'Zgodnje opozarjanje' },
      { name: 'Obveščanje gospodinjstev o poplavnem načrtu', type: 'Pripravljenost' },
    ],
    results: [
      { label: 'Prebivalstvo, pokrito z opozorili' },
      { label: 'Gospodinjstva s poplavnim načrtom' },
      { label: 'Povprečni čas opozarjanja' },
    ],
    insight: {
      text: 'Gospodinjstva, registrirana za mobilna opozorila, so imela približno trikrat večjo verjetnost, da ustvarijo tudi poplavni načrt; ta dva ukrepa sta se medsebojno krepila, namesto da bi bila sprejeta neodvisno.',
      uncertainty:
        'Časi opozarjanja izhajajo iz dnevnikov sistema merjenja-opozarjanja; dejanski odzivni čas gospodinjstev ni bil neodvisno preizkušen na terenu.',
    },
    related: [
      { action: 'Mreža merilnih postaj + mobilno opozorilo', outcomeLabel: 'Pokritost z opozorili' },
      { action: 'Samo obveščanje gospodinjstev', outcomeLabel: 'Gospodinjstva z načrtom' },
      { action: 'Postaje + obveščanje kombinirano', outcomeLabel: 'Čas opozarjanja' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Poplavno območje v aktivni obnovi',
    baselineNote: 'Beneška nižina, 2024',
    intro:
      'Desetletja gradnje nasipov so odrezala velik del beneške nižine od njenega zgodovinskega poplavnega območja, s čimer je izginilo naravno zadrževanje vode, ki je prej blažilo poplavne vrhove, preden so dosegli mestna območja nižje ob toku.',
    ingredients: {
      hazard: [
        { name: 'Vršni pretok reke', why: 'Pretok, ki ga morajo nasipi in poplavna območja skupaj sprejeti.' },
        { name: 'Pogostost poplav', why: 'Pogostejši vrhunci skrajšajo čas med obnovo in koristjo.' },
      ],
      exposure: [
        { name: 'Izpostavljeno prebivalstvo nižje ob toku', why: 'Prebivalstvo, ki naj bi ga obnova višje ob toku sčasoma zaščitila.' },
        { name: 'Odrezano zgodovinsko poplavno območje', why: 'Določa, koliko zadrževalne zmogljivosti je še mogoče obnoviti.' },
      ],
      vulnerability: [
        { name: 'Starost in stanje nasipov', why: 'Starejši, propadli nasipi so med ekstremnim dogodkom manj zanesljivi.' },
        { name: 'Izguba blažilnih mokrišč', why: 'Pojasnjuje, zakaj poplavni vrhovi zdaj hitreje dosežejo nižje ob toku kot prej.' },
      ],
      adaptation: [
        { name: 'Ponovno povezano poplavno območje', why: 'Neposredna mera obnovljene naravne zadrževalne zmogljivosti.' },
        { name: 'Blažitev vršnega pretoka', why: 'Rezultat, ki ga mora obnova dejansko doseči nižje ob toku.' },
      ],
    },
    actions: [
      { name: 'Umik nasipa, pritok zgornje Adiže', type: 'Naravi prijazna rešitev' },
      { name: 'Pilotni projekt ponovne povezave mokrišč', type: 'Naravi prijazna rešitev' },
      { name: 'Nakup zemljišč na poplavnem območju', type: 'Raba zemljišč' },
    ],
    results: [
      { label: 'Ponovno povezano poplavno območje' },
      { label: 'Blažitev vršnega pretoka' },
      { label: 'Poplavna škoda nižje ob toku (relativno)' },
    ],
    insight: {
      text: 'Blažitev vršnega pretoka je postala merljiva šele po zagonu drugega mesta obnove; en sam ponovno povezan odsek ni zadostoval za viden učinek nižje ob toku.',
      uncertainty:
        'Blažitev je modelirana na podlagi hidravlične simulacije, potrjene na dveh izmerjenih dogodkih; še ni bila preizkušena proti zelo ekstremni poplavi.',
    },
    related: [
      { action: 'Obnova poplavnega območja', outcomeLabel: 'Izpostavljeno prebivalstvo' },
      { action: 'Ponovna povezava mokrišč', outcomeLabel: 'Blažitev vršnega pretoka' },
      { action: 'Upravljan odkup poplavnega območja', outcomeLabel: 'Ponovno povezano poplavno območje' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Odvodno omrežje nad projektirano zmogljivostjo',
    baselineNote: 'Mestna središča Valonije, 2024',
    intro:
      'Padavinska omrežja starejših mestnih središč Valonije so bila zasnovana za intenzivnost dežja, ki jo zdaj redno presegajo kratke, intenzivne poletne nevihte, kar povzroča nagle poplave tudi tam, kjer vodostaji rek ostajajo globoko pod bregovi.',
    ingredients: {
      hazard: [
        { name: 'Kratkoročna intenzivnost padavin', why: 'Prav ta nevarnost, za katero je zasnovana zmogljivost mestne odvodnje.' },
        { name: 'Pogostost prelivanja enotne kanalizacije', why: 'Neposreden signal, da je trenutna zmogljivost omrežja presežena.' },
      ],
      exposure: [
        { name: 'Prebivalstvo na območju naglih poplav', why: 'Prebivalci v tveganju tudi tam, kjer karte rečnih poplav ne kažejo izpostavljenosti.' },
        { name: 'Izpostavljena podzemna infrastruktura', why: 'Prometna in komunalna omrežja, ki so še posebej ranljiva za nagle poplave.' },
      ],
      vulnerability: [
        { name: 'Odseki omrežja nad zmogljivostjo', why: 'Natančno opredeli, kje so posodobitve najbolj nujne.' },
        { name: 'Delež neprepustnih površin', why: 'Določa, koliko dežja dejansko doseže odvodno omrežje.' },
      ],
      adaptation: [
        { name: 'Dolžina posodobljenega omrežja', why: 'Spremlja neposredno razširitev zmogljivosti odvodnega omrežja.' },
        { name: 'Pokritost z naravi prijaznim upravljanjem padavinske vode', why: 'Meri dopolnilno, naravi prijazno pot do istega rezultata.' },
      ],
    },
    actions: [
      { name: 'Razširitev zmogljivosti kanalizacijskega omrežja', type: 'Infrastruktura' },
      { name: 'Obnova z naravi prijaznim upravljanjem padavinske vode', type: 'Naravi prijazna rešitev' },
      { name: 'Spremljanje omrežja v realnem času', type: 'Spremljanje' },
    ],
    results: [
      { label: 'Omrežje nad projektirano zmogljivostjo' },
      { label: 'Pokritost z naravi prijaznim upravljanjem' },
      { label: 'Primeri naglih poplav na leto' },
    ],
    insight: {
      text: 'Zmanjšanje števila primerov je bilo največje v porečjih, ki so razširitev zmogljivosti kombinirala z naravi prijaznimi obnovami; samo razširitev zmogljivosti je upočasnila naraščanje primerov, a ga še ni obrnila.',
      uncertainty: 'Število primerov izhaja iz občinskih poročil, ki verjetno podcenjujejo manjše, neprijavljene nagle poplave.',
    },
    related: [
      { action: 'Program naravi prijazne obnove', outcomeLabel: 'Primeri naglih poplav' },
      { action: 'Razširitev zmogljivosti omrežja', outcomeLabel: 'Omrežje nad zmogljivostjo' },
      { action: 'Kombinirana razširitev', outcomeLabel: 'Primeri naglih poplav' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dnevi nad 35°C letno',
    baselineNote: 'Metropolitansko območje Aten, povprečje 2015-2024',
    intro:
      'Število poletnih dni s temperaturo nad 35°C v atenski kotlini se je od 90. let skoraj podvojilo, koncentrirano v četrtih z najmanj krošenj dreves in največ betonskih površin.',
    ingredients: {
      hazard: [
        { name: 'Pogostost vročinskih valov', why: 'Šteje zaporedne epizode vročine nad lokalnim pragom.' },
        { name: 'Anomalija najvišje temperature', why: 'Meri, kako zelo se temperaturni ekstremi zdaj razlikujejo od zgodovinske referenčne vrednosti.' },
      ],
      exposure: [
        { name: 'Prebivalstvo v mestnem toplotnem otoku', why: 'Opredeli prebivalce najbolj vročih pozidanih četrti.' },
        { name: 'Izpostavljeni delavci na prostem', why: 'Označuje poklicno izpostavljenost vročini kot ločeno tveganje.' },
      ],
      vulnerability: [
        { name: 'Delež starejšega prebivalstva', why: 'Starost je najmočnejši napovedovalec tveganja umrljivosti, povezanega z vročino.' },
        { name: 'Zelene površine na prebivalca', why: 'Nizka pokritost s krošnjami in malo parkov odpravlja glavno pasivno hlajenje četrti.' },
      ],
      adaptation: [
        { name: 'Pokritost s krošnjami dreves', why: 'Spremlja najučinkovitejši poseg za mestno hlajenje.' },
        { name: 'Pokritost s hladnimi strehami/površinami', why: 'Meri sprejemanje obnov z odsevnimi površinami.' },
      ],
    },
    actions: [
      { name: 'Program mestnega zasajanja dreves', type: 'Naravi prijazna rešitev' },
      { name: 'Pilotni projekt hladnih površin, 6 četrti', type: 'Infrastruktura' },
      { name: 'Program subvencioniranja zelenih streh', type: 'Javna politika' },
      { name: 'Mreža žepnih parkov', type: 'Naravi prijazna rešitev' },
    ],
    results: [
      { label: 'Površinska temperatura, najbolj vroče četrti' },
      { label: 'Pokritost s krošnjami dreves' },
      { label: 'Prebivalstvo v močnem toplotnem otoku' },
    ],
    insight: {
      text: 'Četrti, ki so zasajanje dreves kombinirale s hladnimi površinami, so zabeležile približno dvakrat večje znižanje površinske temperature v primerjavi s samim zasajanjem dreves. Koristi se koncentrirajo, ko krošnja doseže prag zrelosti, običajno po drugem poletju.',
      uncertainty:
        'Površinska temperatura je pridobljena iz termalnih satelitskih posnetkov z ločljivostjo 100 m; povprečja po četrtih lahko skrijejo razlike med posameznimi bloki.',
    },
    related: [
      { action: 'Pilotni projekt hladnih površin', outcomeLabel: 'Površinska temperatura' },
      { action: 'Samo zasajanje dreves', outcomeLabel: 'Pokritost s krošnjami' },
      { action: 'Zelene strehe in žepni parki', outcomeLabel: 'Prebivalstvo v toplotnem otoku' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Nujni klici, povezani z vročino, na vročinski val',
    baselineNote: 'Regija Apulija, povprečje 2022-2024',
    intro:
      'Hospitalizacije, povezane z vročino, v Apuliji strmo naraščajo med večdnevnimi vročinskimi valovi, koncentrirane med prebivalci, starimi 75 let in več, ki živijo sami.',
    ingredients: {
      hazard: [
        { name: 'Trajanje vročinskega vala', why: 'Zdravstveno tveganje se kopiči z vsakim naslednjim zaporednim vročim dnem.' },
        { name: 'Najnižja nočna temperatura', why: 'Odsotnost nočnega ohlajanja je močnejši dejavnik umrljivosti kot dnevni vrhovi.' },
      ],
      exposure: [
        { name: 'Prebivalstvo brez klimatske naprave doma', why: 'Gospodinjstva brez klimatske naprave v celoti doživljajo vročinski val v notranjih prostorih.' },
        { name: 'Prebivalci, ki živijo sami, stari 75 let in več', why: 'Osamljenost zavlačuje odkrivanje nujnih primerov, povezanih z vročino.' },
      ],
      vulnerability: [
        { name: 'Razširjenost kroničnih bolezni', why: 'Srčno-žilne in dihalne bolezni znatno povečajo tveganje umrljivosti, povezano z vročino.' },
        { name: 'Dostop do hladilnih centrov', why: 'Razdalja, ki jo je treba premagati, določa, ali ogroženi prebivalci dosežejo mesto olajšanja.' },
      ],
      adaptation: [
        { name: 'Prebivalstvo, pokrito z opozorili o vročinskem valu', why: 'Meri doseg sistema zgodnjega opozarjanja.' },
        { name: 'Registrirani ranljivi prebivalci', why: 'Spremlja registracijo v register spremljanja, ki sproži preverjanje na domu.' },
      ],
    },
    actions: [
      { name: 'Regionalni sistem zdravstvenega opozarjanja na vročino', type: 'Zgodnje opozarjanje' },
      { name: 'Register ranljivih prebivalcev in obiski', type: 'Socialna storitev' },
      { name: 'Razširitev mreže hladilnih centrov', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Nujni klici, povezani z vročino' },
      { label: 'Registrirani ranljivi prebivalci' },
      { label: 'Obisk hladilnih centrov' },
    ],
    insight: {
      text: 'Nujni klici so se najbolj zmanjšali v četrtih, kjer je bil register obiskov zagnan pred odprtjem prvega hladilnega centra; osebno spremljanje se zdi enako pomembno kot fizična infrastruktura.',
      uncertainty: 'Podatki o nujnih klicih so posreden kazalnik obolevnosti, povezane z vročino; podcenjujejo prebivalce, ki ne iščejo pomoči.',
    },
    related: [
      { action: 'Register in preverjanje na domu', outcomeLabel: 'Nujni klici' },
      { action: 'Razširitev hladilnih centrov', outcomeLabel: 'Obisk' },
      { action: 'Samo sistem opozarjanja', outcomeLabel: 'Pokritost z opozorili' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Stanovanja z notranjo temperaturo nad 30°C ob vrhunskih dneh',
    baselineNote: 'Stanovanjski fond pred letom 1990, Andaluzija',
    intro:
      'Velik del andaluzijskega stanovanjskega fonda izvira iz obdobja pred toplotnimi gradbenimi standardi. Ob zelo vročih dneh notranje temperature starejših stavb redno presegajo ravni, ki veljajo za varne za starejše prebivalce.',
    ingredients: {
      hazard: [
        { name: 'Vršna notranja temperatura', why: 'Izpostavljenost, ki dejansko prizadene prebivalce, ločeno od zunanjih meritev.' },
        { name: 'Pogostost vročinskih valov', why: 'Pogostejši dogodki puščajo manj časa, da se ukrepi obnove izplačajo.' },
      ],
      exposure: [
        { name: 'Stanovanja pred letom 1990', why: 'Opredeli fond, zgrajen pred obstojem toplotnih standardov.' },
        { name: 'Gospodinjstva brez izolacije', why: 'Neposreden kazalnik potrebe po obnovi.' },
      ],
      vulnerability: [
        { name: 'Delež lastnikov z nizkimi dohodki', why: 'Stroški obnove so največja ovira za najranljivejša gospodinjstva.' },
        { name: 'Stanovanja v vrhnjem nadstropju ali slabo prezračevana', why: 'Položaj v stavbi poslabšuje toplotno tveganje ne glede na dohodek.' },
      ],
      adaptation: [
        { name: 'Obnovljena stanovanja', why: 'Spremlja sprejemanje izolacije, senčenja in izboljšav prezračevanja.' },
        { name: 'Stavbe, skladne z novim toplotnim standardom', why: 'Meri skladnost s spremenjenim regionalnim gradbenim standardom.' },
      ],
    },
    actions: [
      { name: 'Regionalna subvencija za obnovo', type: 'Javna politika' },
      { name: 'Nov toplotni gradbeni standard', type: 'Regulacija' },
      { name: 'Pilotni projekt obnove z zunanjim senčenjem', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Stanovanja nad 30°C v notranjosti' },
      { label: 'Obnovljena stanovanja' },
      { label: 'Stavbe, skladne z novim standardom' },
    ],
    insight: {
      text: 'Uporaba subvencije se je koncentrirala med lastniki, ki so bili že blizu dohodkovnega praga; najrevnejša gospodinjstva, pogosto najemniki, so od nje doslej imela najmanj koristi.',
      uncertainty:
        'Podatki o notranji temperaturi izhajajo iz panela 1.200 stanovanj s senzorji, ne iz celotnega fonda, in morda ne veljajo splošno za podeželsko stanovanje.',
    },
    related: [
      { action: 'Subvencija za obnovo', outcomeLabel: 'Obnovljena stanovanja' },
      { action: 'Pilotni projekt senčenja', outcomeLabel: 'Vršna notranja temperatura' },
      { action: 'Nov gradbeni standard', outcomeLabel: 'Stavbe, skladne s standardom' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Stopnja izgub v vodovodnem omrežju',
    baselineNote: 'Regionalno vodovodno podjetje Tesalija, 2023',
    intro:
      'Skoraj tretjina prečiščene vode v distribucijskem omrežju Tesalije se izgubi, preden doseže uporabnike, prav ko povpraševanje v sušnih letih strmo narašča, ravni zajezitev pa upadajo.',
    ingredients: {
      hazard: [
        { name: 'Standardizirani indeks padavin', why: 'Standardna mera odstopanja padavin od normale.' },
        { name: 'Raven zalog v zajezitvi', why: 'Neposreden kazalnik preostale rezerve pred omejitvijo porabe.' },
      ],
      exposure: [
        { name: 'Prebivalstvo pod omejitvijo porabe', why: 'Šteje prebivalce, za katere veljajo aktivne omejitve.' },
        { name: 'Občinsko povpraševanje', why: 'Opredeli osnovo, ki jo morajo ukrepi učinkovitosti zmanjšati.' },
      ],
      vulnerability: [
        { name: 'Občine z enim samim virom', why: 'Občine brez rezervnega vira nimajo blažilnika, če glavni vir odpove.' },
        { name: 'Starost omrežja', why: 'Starejša cevovodna omrežja izgubljajo več vode zaradi puščanja.' },
      ],
      adaptation: [
        { name: 'Stopnja izgub v omrežju', why: 'Spremlja neobračunano vodo, izgubljeno zaradi puščanja, preden doseže pipo.' },
        { name: 'Pokritost s pametnimi vodomeri', why: 'Omogoča odkrivanje puščanja in cene, temelječe na povpraševanju.' },
      ],
    },
    actions: [
      { name: 'Odkrivanje puščanja in zamenjava cevovodov', type: 'Infrastruktura' },
      { name: 'Uvedba pametnih vodomerov', type: 'Infrastruktura' },
      { name: 'Progresivno oblikovanje cen med sušo', type: 'Javna politika' },
    ],
    results: [
      { label: 'Stopnja izgub v omrežju' },
      { label: 'Pokritost s pametnimi vodomeri' },
      { label: 'Sezonsko vršno povpraševanje' },
    ],
    insight: {
      text: 'Zmanjšanje izgub je predhodilo zmanjšanju povpraševanja; zamenjava cevovodov je prinesla hitrejše rezultate kot tarifna reforma, ki je zdaj v svoji prvi polni sezoni.',
      uncertainty: 'Podatki o povpraševanju niso prilagojeni vremenu; del upada lahko odraža blažje leto 2023, ne pa samo tarifne reforme.',
    },
    related: [
      { action: 'Uvedba pametnih vodomerov', outcomeLabel: 'Stopnja izgub v omrežju' },
      { action: 'Samo zamenjava cevovodov', outcomeLabel: 'Stopnja izgub v omrežju' },
      { action: 'Progresivno oblikovanje cen med sušo', outcomeLabel: 'Sezonsko vršno povpraševanje' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Namakane površine z deficitarnim namakanjem',
    baselineNote: 'Alentejo, rastna sezona 2024',
    intro:
      'Kmetije v Alenteju so močno odvisne od namakanja iz zajezitev, ki so v treh od zadnjih petih let padle pod 40 % zmogljivosti, kar sili deficitarno namakanje na vse večji delež obdelovalne zemlje.',
    ingredients: {
      hazard: [
        { name: 'Zaporedni sušni meseci', why: 'Kmetijski vodni stres se kopiči s trajanjem, ne le s primanjkljajem padavin.' },
        { name: 'Primanjkljaj vlage v tleh', why: 'Bolj neposredna povezava s stresom pridelkov kot sam primanjkljaj padavin.' },
      ],
      exposure: [
        { name: 'Namakana kmetijska površina', why: 'Opredeli površino, izpostavljeno tveganju ob omejitvi razdeljevanja vode.' },
        { name: 'Kmetije, odvisne od enega vira', why: 'Koncentrira tveganje, če je ta vir omejen.' },
      ],
      vulnerability: [
        { name: 'Delež malih kmetij', why: 'Male kmetije imajo manj kapitala za vlaganje v ukrepe učinkovitosti.' },
        { name: 'Delež vodo zahtevnih pridelkov', why: 'Sestava pridelkov določa izpostavljenost proizvodnje omejitvam dodeljevanja.' },
      ],
      adaptation: [
        { name: 'Pokritost s kapljičnim namakanjem', why: 'Glavni vzvod za zmanjšanje kmetijskega povpraševanja po vodi brez zmanjšanja pridelka.' },
        { name: 'Uvajanje sušno odpornih sort', why: 'Neposredno zmanjšuje občutljivost pridelka na vodni stres.' },
      ],
    },
    actions: [
      { name: 'Subvencija za prehod na kapljično namakanje', type: 'Javna politika' },
      { name: 'Preizkušanje sušno odpornih sort', type: 'Kmetijstvo' },
      { name: 'Mreža senzorjev vlage tal', type: 'Spremljanje' },
    ],
    results: [
      { label: 'Poraba vode na hektar' },
      { label: 'Pokritost s kapljičnim namakanjem' },
      { label: 'Spremenljivost pridelka v sušnih letih' },
    ],
    insight: {
      text: 'Kmetije, ki so prešle na kapljično namakanje pred uvedbo sušno odpornih sort, so dosegle največji kombinirani prihranek vode; zdi se, da se ukrepa medsebojno krepita, ne pa nadomeščata.',
      uncertainty: 'Spremenljivost pridelka je ocenjena na vzorcu 280 kmetij, registriranih v subvencijskem programu, ki morda ni reprezentativen za nesodelujoče kmetije.',
    },
    related: [
      { action: 'Prehod na kapljično namakanje', outcomeLabel: 'Poraba vode na hektar' },
      { action: 'Sušno odporne sorte', outcomeLabel: 'Spremenljivost pridelka' },
      { action: 'Spremljanje vlage tal', outcomeLabel: 'Poraba vode na hektar' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Ponovno uporabljena prečiščena odpadna voda',
    baselineNote: 'Regija Murcia, 2024, večinoma za namakanje',
    intro:
      'Murcia že zdaj ponovno uporabi več prečiščene odpadne vode kot večina Evrope, vendar je zmogljivost ponovne uporabe dosegla plato, saj povpraševanje narašča hitreje, kot je mogoče razširiti čistilne naprave.',
    ingredients: {
      hazard: [
        { name: 'Večletni primanjkljaj padavin', why: 'Določa pritisk na nekonvencionalne vire.' },
        { name: 'Trend pritoka v zajezitev', why: 'Upadajoči trend nakazuje, da bo morala ponovna uporaba pokriti vse večji delež povpraševanja.' },
      ],
      exposure: [
        { name: 'Povpraševanje, pokrito s ponovno uporabljeno vodo', why: 'Pokaže, kako odvisna je že zdaj trenutna oskrba od ponovne uporabe.' },
        { name: 'Kmetijski uporabniki ponovno uporabljene vode', why: 'Koncentracija odvisnosti med uporabniki namakanja.' },
      ],
      vulnerability: [
        { name: 'Rezerva zmogljivosti čistilnih naprav', why: 'Majhna rezerva pomeni, da zmogljivost ponovne uporabe ne more absorbirati dodatnega povečanja povpraševanja.' },
        { name: 'Izpostavljenost stroškom razsoljevanja', why: 'Glavni rezervni vir je hkrati najdražji in energetsko najzahtevnejši.' },
      ],
      adaptation: [
        { name: 'Ponovno uporabljena prečiščena odpadna voda', why: 'Neposredna mera nekonvencionalne oskrbe, ki nadomešča povpraševanje po sladki vodi.' },
        { name: 'Zmogljivost infrastrukture za ponovno uporabo', why: 'Spremlja, ali zmogljivost čiščenja sledi povpraševanju.' },
      ],
    },
    actions: [
      { name: 'Razširitev čistilne naprave za terciarno čiščenje', type: 'Infrastruktura' },
      { name: 'Distribucijsko omrežje ponovno uporabljene vode', type: 'Infrastruktura' },
      { name: 'Spodbuda za kmetijsko ponovno uporabo', type: 'Javna politika' },
    ],
    results: [
      { label: 'Ponovno uporabljena prečiščena odpadna voda' },
      { label: 'Nadomeščeno povpraševanje po sladki vodi' },
      { label: 'Rezerva zmogljivosti čiščenja' },
    ],
    insight: {
      text: 'Ponovno uporabljene količine še naprej naraščajo, vendar je treba spremljati upadajočo rezervo zmogljivosti; brez nadaljnje razširitve čistilne naprave bi se rast ponovne uporabe morala ustaviti v dveh do treh sezonah.',
      uncertainty: 'Rezerva zmogljivosti je modelirana na podlagi podatkov, ki jih sporočajo upravljavci, in ni bila neodvisno revidirana od leta 2023.',
    },
    related: [
      { action: 'Razširitev omrežja ponovne uporabe', outcomeLabel: 'Ponovno uporabljena odpadna voda' },
      { action: 'Razširitev čistilne naprave', outcomeLabel: 'Rezerva zmogljivosti' },
      { action: 'Spodbuda za kmetijsko ponovno uporabo', outcomeLabel: 'Nadomeščeno povpraševanje po sladki vodi' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Obdelovalna zemlja v neprekinjeni monokulturi',
    baselineNote: 'Beneška nižina, 2024',
    intro:
      'Skoraj polovica obdelovalne zemlje v beneški nižini ostaja v neprekinjenem kolobarju koruze, sistemu, ki je vse bolj izpostavljen tako toplotnemu kot poletnemu vodnemu stresu v istem letu.',
    ingredients: {
      hazard: [
        { name: 'Dnevi toplotnega stresa v rastni sezoni', why: 'Neposredno povzroči izgube pridelka pri pridelkih, občutljivih na vročino.' },
        { name: 'Poletni primanjkljaj padavin', why: 'Poslabša toplotni stres v istem kritičnem obdobju rasti.' },
      ],
      exposure: [
        { name: 'Površina v monokulturnem kolobarju', why: 'Koncentrirana izbira pridelkov koncentrira podnebno tveganje.' },
        { name: 'Kmetijski dohodek, odvisen od enega pridelka', why: 'Finančna izpostavljenost odraža agronomsko izpostavljenost.' },
      ],
      vulnerability: [
        { name: 'Delež malih kmetij', why: 'Male kmetije imajo manjšo zmožnost nositi stroške prehoda na diverzifikacijo.' },
        { name: 'Dostop do trgov za druge pridelke', why: 'Diverzifikacija ima smisel le, če obstaja kupec za nov pridelek.' },
      ],
      adaptation: [
        { name: 'Površina v diverzificiranem kolobarju', why: 'Spremlja sprejemanje ključne prilagoditvene prakse.' },
        { name: 'Kmetije z drugim dohodkovnim pridelkom', why: 'Bolj neposredna mera doseženega zmanjšanja tveganja kot sama površina.' },
      ],
    },
    actions: [
      { name: 'Svetovalna storitev za diverzifikacijo', type: 'Svetovanje' },
      { name: 'Razvoj trgov za druge pridelke', type: 'Trg' },
      { name: 'Prehodne subvencije za diverzifikacijo', type: 'Javna politika' },
    ],
    results: [
      { label: 'Površina v diverzificiranem kolobarju' },
      { label: 'Kmetije z drugim dohodkovnim pridelkom' },
      { label: 'Izguba pridelka v letih toplotnega stresa' },
    ],
    insight: {
      text: 'Diverzificirane kmetije s svetovanjem so dosegle približno dvakrat večjo izboljšanje stabilnosti pridelka v primerjavi s kmetijami, ki so prejemale le subvencije; dostop do agronomskega svetovanja se zdi pomembnejši od zneska subvencije.',
      uncertainty: 'Podatki o izgubi pridelka primerjajo majhen panel diverzificiranih kmetij z regionalnimi povprečji, brez ustrezne kontrolne skupine.',
    },
    related: [
      { action: 'Samo svetovalna storitev', outcomeLabel: 'Površina v diverzificiranem kolobarju' },
      { action: 'Razvoj trgov', outcomeLabel: 'Drugi dohodkovni pridelek' },
      { action: 'Prehodne subvencije', outcomeLabel: 'Izguba pridelka v letih toplotnega stresa' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Obdelovalna zemlja s podornimi pridelki',
    baselineNote: 'Valonija, 2024',
    intro:
      'Vsebnost organske snovi v tleh se je v zadnjih desetletjih zmanjšala na velikem delu kmetijske zemlje Valonije, kar je zmanjšalo sposobnost tal za zadrževanje vode tako med sušnimi obdobji kot med obilnimi padavinami.',
    ingredients: {
      hazard: [
        { name: 'Indeks intenzivnosti padavin', why: 'Določa, koliko vode morajo tla vpiti v kratkem časovnem oknu.' },
        { name: 'Zaporedni sušni dnevi', why: 'Opredeli sušno komponento izziva zadrževanja vode v tleh.' },
      ],
      exposure: [
        { name: 'Obdelovalna zemlja s poškodovano strukturo tal', why: 'Opredeli tla, ki so najmanj sposobna blažiti oba ekstrema.' },
        { name: 'Obdelovalna pobočja, nagnjena k eroziji', why: 'Poslabša izgubo zadrževanja vode z izgubo rodovitnih tal.' },
      ],
      vulnerability: [
        { name: 'Organska snov v tleh, najranljivejše kmetije', why: 'Kmetije, ki izhajajo iz najrevnejših tal, najhitreje kopičijo tveganje.' },
        { name: 'Delež neprekinjenega oranja', why: 'Oranje je glavni gonilnik trajne degradacije tal.' },
      ],
      adaptation: [
        { name: 'Pokritost s podornimi pridelki', why: 'Spremlja prakso, najbolj neposredno povezano z obnovo sposobnosti tal za zadrževanje vode.' },
        { name: 'Površina z zmanjšano ali brez obdelave tal', why: 'Meri sprejemanje dopolnilne prakse upravljanja tal.' },
      ],
    },
    actions: [
      { name: 'Subvencija za podorne pridelke', type: 'Javna politika' },
      { name: 'Podpora prehodu na kmetijstvo brez oranja', type: 'Javna politika' },
      { name: 'Mreža za spremljanje tal', type: 'Spremljanje' },
    ],
    results: [
      { label: 'Obdelovalna zemlja s podornimi pridelki' },
      { label: 'Organska snov v tleh, spremljane kmetije' },
      { label: 'Površinski odtok po obilnih padavinah' },
    ],
    insight: {
      text: 'Zmanjšanje površinskega odtoka je postalo merljivo šele v tretji sezoni po uvedbi podornih pridelkov, ko se je organska snov vidno obnovila; korist sledi spremembi prakse z zamikom približno dveh let.',
      uncertainty: 'Organska snov v tleh se vzorči vsako leto na spremljevalnem vzorcu 400 kmetij; regionalna povprečja so ekstrapolirana iz tega vzorca.',
    },
    related: [
      { action: 'Subvencija za podorne pridelke', outcomeLabel: 'Pokritost s podornimi pridelki' },
      { action: 'Prehod na kmetijstvo brez oranja', outcomeLabel: 'Površinski odtok po obilnih padavinah' },
      { action: 'Mreža za spremljanje tal', outcomeLabel: 'Organska snov v tleh' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Kmetije, pokrite s podnebno indeksiranim zavarovanjem',
    baselineNote: 'Apulija, 2024',
    intro:
      'Stopnja sklepanja podnebno indeksiranega zavarovanja pridelkov v Apuliji ostaja nizka kljub naraščajoči izpostavljenosti tako suši kot poznim pozebam, kar pušča mnoge kmetije finančno izpostavljene eni slabi sezoni.',
    ingredients: {
      hazard: [
        { name: 'Zanesljivost sezonskih napovedi', why: 'Določa, koliko predčasnega časa lahko zgodnje opozarjanje dejansko ponudi.' },
        { name: 'Pogostost kombiniranih epizod vročine in suše', why: 'Prav ta kombinacija tveganj, za katero se oblikujejo cene zavarovalniških izdelkov.' },
      ],
      exposure: [
        { name: 'Nezavarovana obdelovalna površina', why: 'Neposredna mera finančne izpostavljenosti slabi sezoni.' },
        { name: 'Kmetije brez naročnine na napovedi', why: 'Opredeli kmetije zunaj informacijskega kroga zgodnjega opozarjanja.' },
      ],
      vulnerability: [
        { name: 'Razmerje dolg-dohodek kmetij', why: 'Določa, koliko lahko ena slaba sezona ogrozi sposobnost preživetja kmetije.' },
        { name: 'Delež malih kmetij', why: 'Male kmetije so na splošno najmanj sposobne samozavarovanja s prihranki.' },
      ],
      adaptation: [
        { name: 'Stopnja sklepanja zavarovanj', why: 'Spremlja sprejemanje glavnega instrumenta finančne odpornosti.' },
        { name: 'Naročniki sezonskih napovedi', why: 'Meri doseg svetovalne storitve zgodnjega opozarjanja.' },
      ],
    },
    actions: [
      { name: 'Subvencija za podnebno indeksirano zavarovanje', type: 'Javna politika' },
      { name: 'Svetovalna storitev za sezonske napovedi', type: 'Zgodnje opozarjanje' },
      { name: 'Program ozaveščanja prek zadrug', type: 'Svetovanje' },
    ],
    results: [
      { label: 'Stopnja sklepanja zavarovanj' },
      { label: 'Naročniki napovedi' },
      { label: 'Nezavarovana obdelovalna površina' },
    ],
    insight: {
      text: 'Sklepanje je hitreje naraščalo z ozaveščanjem prek zadrug kot s samo subvencijo; kmetje so bili bolj pripravljeni skleniti zavarovanje, potem ko so slišali za soseda, ki je prejel odškodnino.',
      uncertainty: 'Podatke o sklepanju samostojno sporočajo zavarovalnice; primerjave med regijami je treba obravnavati kot okvirne, ne natančne.',
    },
    related: [
      { action: 'Svetovalna storitev za napovedi', outcomeLabel: 'Naročniki napovedi' },
      { action: 'Ozaveščanje prek zadrug', outcomeLabel: 'Stopnja sklepanja zavarovanj' },
      { action: 'Samo subvencija za zavarovanje', outcomeLabel: 'Stopnja sklepanja zavarovanj' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Gozdna površina z visoko gorivno obremenitvijo',
    baselineNote: "Provansa-Alpe-Azurna obala, 2024",
    intro:
      'Desetletja upadanja paše in gozdnega gospodarjenja so v obsežnih gozdnih območjih Provanse pustila gosto, neprekinjeno gorivno obremenitev, kar požarom omogoča hitrejše širjenje in intenzivnejše gorenje.',
    ingredients: {
      hazard: [
        { name: 'Meteorološki indeks tveganja požara', why: 'Kombinira temperaturo, vlažnost in veter v dnevno standardno mero nevarnosti požara.' },
        { name: 'Vsebnost vlage v gorivu', why: 'Neposreden fizikalni dejavnik, kako lahko se vegetacija vžge in ogenj širi.' },
      ],
      exposure: [
        { name: 'Gozdna površina na meji med pozidanimi in divjimi območji', why: 'Kjer se gorivo in pozidanost prekrivata, so posledice izbruha požara največje.' },
        { name: 'Neobdelana površina z visoko gorivno obremenitvijo', why: 'Opredeli obseg preostale naloge zmanjšanja goriva.' },
      ],
      vulnerability: [
        { name: 'Stopnja opuščanja zemljišč', why: 'Opuščena kmetijska zemlja je glavni gonilnik kopičenja goriva.' },
        { name: 'Skupnosti z eno samo dostopno potjo', why: 'Omejene poti za beg poslabšajo posledice hitrega požara.' },
      ],
      adaptation: [
        { name: 'Dolžina mreže protipožarnih pasov', why: 'Spremlja glavni fizični ukrep za upočasnitev širjenja požara.' },
        { name: 'Površina nadzorovanega požiganja/paše', why: 'Meri aktivno zmanjšanje goriva onkraj pasivnih pasov.' },
      ],
    },
    actions: [
      { name: 'Razširitev mreže protipožarnih pasov', type: 'Upravljanje zemljišč' },
      { name: 'Program nadzorovane paše', type: 'Upravljanje zemljišč' },
      { name: 'Pilotni projekt nadzorovanega požiganja', type: 'Upravljanje zemljišč' },
    ],
    results: [
      { label: 'Gozdna površina z visoko gorivno obremenitvijo' },
      { label: 'Dolžina mreže protipožarnih pasov' },
      { label: 'Površina nadzorovane paše' },
    ],
    insight: {
      text: 'Protipožarni pasovi, kombinirani z nadzorovano pašo, so gorivno obremenitev zmanjšali približno 40 % hitreje kot sami pasovi, čeprav se je rast površine paše upočasnila, ker je najbolj dostopna zemlja že vključena.',
      uncertainty: 'Gorivna obremenitev se ocenjuje s periodičnimi meritvami LiDAR, približno vsaki dve leti; letni razvoj je interpoliran med datumi meritev.',
    },
    related: [
      { action: 'Program nadzorovanega požiganja', outcomeLabel: 'Površina z visoko gorivno obremenitvijo' },
      { action: 'Razširitev protipožarnih pasov', outcomeLabel: 'Dolžina mreže pasov' },
      { action: 'Nadzorovana paša', outcomeLabel: 'Površina nadzorovane paše' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Povprečni čas do prvega posredovanja',
    baselineNote: 'Visokorizična območja, Andaluzija, 2024',
    intro:
      'Povprečni odzivni čas na visokorizičnih območjih se je znatno zmanjšal od zagona mreže za odkrivanje s sateliti in kamerami, čeprav na najbolj oddaljenih gozdnih območjih vztrajajo vrzeli v pokritosti.',
    ingredients: {
      hazard: [
        { name: 'Meteorološki indeks tveganja požara', why: 'Dnevi z visoko nevarnostjo so tisti, ko je hitro odkrivanje najpomembnejše.' },
        { name: 'Zgodovinska gostota žarišč požarov', why: 'Opredeli, kje ima naložba v odkrivanje najboljši pričakovani donos.' },
      ],
      exposure: [
        { name: 'Gozdna površina brez pokritosti s kamerami', why: 'Vrzeli v odkrivanju se neposredno pretvorijo v počasnejši odziv.' },
        { name: 'Skupnosti z odzivnim časom nad 20 minut', why: 'Opredeli prebivalstvo, najbolj izpostavljeno počasnemu prvemu posredovanju.' },
      ],
      vulnerability: [
        { name: 'Območja z eno samo dostopno potjo', why: 'Upočasni tako prihod ekip za odkrivanje kot evakuacijo.' },
        { name: 'Odzivna območja, odvisna od prostovoljcev', why: 'Odzivna zmogljivost je nižja tam, kjer so poklicne ekipe dlje.' },
      ],
      adaptation: [
        { name: 'Pokritost mreže za odkrivanje', why: 'Spremlja delež visokorizičnega gozda pod aktivnim nadzorom.' },
        { name: 'Povprečni čas do prvega posredovanja', why: 'Rezultat, ki ga mora naložba v odkrivanje izboljšati.' },
      ],
    },
    actions: [
      { name: 'Mreža za odkrivanje s sateliti in kamerami', type: 'Spremljanje' },
      { name: 'Dodatna helikopterska baza za hitro posredovanje', type: 'Posredovanje' },
      { name: 'Razširitev usposabljanja prostovoljnih ekip', type: 'Pripravljenost' },
    ],
    results: [
      { label: 'Povprečni čas do prvega posredovanja' },
      { label: 'Pokritost mreže za odkrivanje' },
      { label: 'Pogorela površina na žarišče' },
    ],
    insight: {
      text: 'Pogorela površina na žarišče se je najbolj zmanjšala na območjih, ki so dobila tako pokritost s kamerami kot bližjo helikoptersko bazo; samo odkrivanje brez hitrejšega sredstva posredovanja v bližini je pokazalo manjši učinek.',
      uncertainty: 'Pogorela površina na žarišče je občutljiva na letno meteorološko spremenljivost; večletno glajenje zmanjša ta šum, vendar ga ne odpravi popolnoma.',
    },
    related: [
      { action: 'Mreža za odkrivanje s kamerami', outcomeLabel: 'Pokritost z odkrivanjem' },
      { action: 'Dodajanje helikopterske baze', outcomeLabel: 'Čas do prvega posredovanja' },
      { action: 'Usposabljanje prostovoljnih ekip', outcomeLabel: 'Pogorela površina na žarišče' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Hiše z očiščeno obrambno cono',
    baselineNote: 'Meja med pozidanimi in divjimi območji, Atika',
    intro:
      'Večina hiš na meji med pozidanimi in divjimi območji v Atiki še vedno nima očiščene obrambne cone, mnoge skupnosti pa nikoli niso vadile evakuacijske poti.',
    ingredients: {
      hazard: [
        { name: 'Meteorološki indeks tveganja požara', why: 'Opredeli, kako pogosto se pojavijo razmere, na katere morajo biti skupnosti pripravljene.' },
        { name: 'Razdalja širjenja isker', why: 'Določa, kako daleč od fronte požara ostane hiša izpostavljena.' },
      ],
      exposure: [
        { name: 'Hiše na meji med pozidanimi in divjimi območji', why: 'Prebivalstvo, ki ga ta primer prilagajanja konkretno želi zaščititi.' },
        { name: 'Skupnosti z eno samo evakuacijsko potjo', why: 'Koncentrira posledice, če je ta pot blokirana.' },
      ],
      vulnerability: [
        { name: 'Gospodinjstva brez požarnega načrta', why: 'Odsotnost načrta je najmočnejši napovedovalec zamujene evakuacije.' },
        { name: 'Starejši ali manj gibljivi prebivalci', why: 'Počasnejša evakuacija poslabša posledice hitrega požara.' },
      ],
      adaptation: [
        { name: 'Skladnost z obrambno cono', why: 'Glavni ukrep na ravni hiše, ki zmanjša tveganje vžiga zaradi isker.' },
        { name: 'Gospodinjstva z vadenim evakuacijskim načrtom', why: 'Spremlja pripravljenost na ravni skupnosti, ne le fizično cono.' },
      ],
    },
    actions: [
      { name: 'Program subvencioniranja in inšpekcije obrambne cone', type: 'Javna politika' },
      { name: 'Skupnostne evakuacijske vaje', type: 'Pripravljenost' },
      { name: 'Mreža kontaktnih oseb za požare na ravni četrti', type: 'Skupnost' },
    ],
    results: [
      { label: 'Skladnost z obrambno cono' },
      { label: 'Gospodinjstva z evakuacijskim načrtom' },
      { label: 'Uničene zgradbe na dogodek' },
    ],
    insight: {
      text: 'Četrti z aktivno kontaktno osebo za požare so dosegle stopnjo skladnosti, ki je za približno 50 % višja od tistih, ki so se zanašale le na subvencijski program; zanesljiv lokalni stik se zdi pomembnejši od inšpekcijske obveznosti.',
      uncertainty:
        'Podatki o uničenih zgradbah izhajajo iz majhnega števila dogodkov v treh sezonah in so občutljivi na natančno lokacijo, kjer so se ti požari zgodili.',
    },
    related: [
      { action: 'Mreža kontaktnih oseb za požare', outcomeLabel: 'Skladnost z obrambno cono' },
      { action: 'Evakuacijske vaje', outcomeLabel: 'Gospodinjstva z načrtom' },
      { action: 'Program subvencioniranja in inšpekcije', outcomeLabel: 'Uničene zgradbe na dogodek' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Obalna črta, ki se umika več kot meter letno',
    baselineNote: 'Obala Zelandije, 2024',
    intro:
      'Skoraj tretjina odprte obale Zelandije se zdaj umika več kot meter letno, kar vse večji delež obalne infrastrukture pripelje v erozijsko blažilno cono, opredeljeno pred desetletji.',
    ingredients: {
      hazard: [
        { name: 'Stopnja umika obalne črte', why: 'Neposredna fizikalna mera nevarnosti erozije.' },
        { name: 'Pogostost nevihtnih valov', why: 'Nevihte spremenijo postopno erozijo v nenaden izgub.' },
      ],
      exposure: [
        { name: 'Premoženje v erozijski blažilni coni', why: 'Premoženje in infrastruktura, izpostavljena tveganju v predvideni coni umika.' },
        { name: 'Prebivalstvo na nizkih obalnih območjih', why: 'Prebivalci, izpostavljeni tako eroziji kot morskemu poplavljanju.' },
      ],
      vulnerability: [
        { name: 'Odvisnost od ene same dostopne poti', why: 'Obalne skupnosti imajo pogosto omejene poti za evakuacijo in oskrbo.' },
        { name: 'Lokalno gospodarstvo, odvisno od turizma', why: 'Erozija ogroža privlačnost plaž, od katerih je odvisno lokalno gospodarstvo.' },
      ],
      adaptation: [
        { name: 'Obseg nasipanja peska', why: 'Glavni ukrep, uporabljen za zajezitev erozije na tej obali.' },
        { name: 'Obalna črta pod upravljano blažilno cono', why: 'Spremlja delež obalne črte s formalnim načrtom upravljanja erozije.' },
      ],
    },
    actions: [
      { name: 'Program nasipanja peska', type: 'Naravi prijazna rešitev' },
      { name: 'Krepitev sipin', type: 'Infrastruktura' },
      { name: 'Posodobitev coniranja obalne blažilne cone', type: 'Javna politika' },
    ],
    results: [
      { label: 'Obalna črta, ki se umika več kot 1 m/leto' },
      { label: 'Obalna črta pod upravljano blažilno cono' },
      { label: 'Premoženje v erozijski blažilni coni' },
    ],
    insight: {
      text: 'Odseki, ki so imeli koristi tako od nasipanja peska kot od krepitve sipin, kažejo stabilizacijo erozije, medtem ko se samo nasipani odseki še naprej umikajo, čeprav počasneje.',
      uncertainty: 'Stopnje umika se merijo z letnim zračnim snemanjem; vpliv nevihte lahko začasno izkrivi podatek za eno leto.',
    },
    related: [
      { action: 'Krepitev sipin', outcomeLabel: 'Stopnja umika obalne črte' },
      { action: 'Posodobitev coniranja blažilne cone', outcomeLabel: 'Obalna črta pod upravljano blažilno cono' },
      { action: 'Nasipanje peska', outcomeLabel: 'Premoženje v erozijski blažilni coni' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Obalna črta z zadostno zaščito pred morskim poplavljanjem',
    baselineNote: 'Obala Apulije, 2024',
    intro:
      'Nekoliko več kot polovica pozidane obale Apulije zdaj izpolnjuje posodobljen regionalni standard zaščite pred morskim poplavljanjem, po vrsti škodljivih dogodkov obalnega poplavljanja v zadnjem desetletju.',
    ingredients: {
      hazard: [
        { name: 'Višina poplave, referenčni dogodek', why: 'Opredeli fizikalni prag, za katerega je zasnovana obalna obramba.' },
        { name: 'Trend dvigovanja morske gladine', why: 'Nenehno dviguje referenčno raven, ki jo mora obramba preseči.' },
      ],
      exposure: [
        { name: 'Premoženje za neustrezno zaščito', why: 'Premoženje, ki kljub obstoječi, a nezadostni zaščiti, ostaja izpostavljeno tveganju.' },
        { name: 'Kritična infrastruktura v coni morskega poplavljanja', why: 'Pristanišča ter električna in vodovodna omrežja ustvarjajo posledice onkraj neposredne škode.' },
      ],
      vulnerability: [
        { name: 'Zastarele inženirske obrambne strukture', why: 'Starejši nasipi so bili pogosto zasnovani po nižjem zgodovinskem standardu.' },
        { name: 'Majhna preostala naravna blažilna cona', why: 'Kjer so sipine ali mokrišča izginili, inženirska obramba sama nosi vse breme.' },
      ],
      adaptation: [
        { name: 'Obalna črta, skladna s standardom zaščite', why: 'Glavni rezultat, okoli katerega je zgrajen ta primer prilagajanja.' },
        { name: 'Dolžina hibridne zaščite', why: 'Spremlja sprejemanje kombiniranega inženirskega in naravi prijaznega pristopa, ki najbolje deluje med ekstremnimi dogodki.' },
      ],
    },
    actions: [
      { name: 'Krepitev nasipa', type: 'Infrastruktura' },
      { name: 'Obnova žive obale in mokrišča', type: 'Naravi prijazna rešitev' },
      { name: 'Posodobitev strukture proti morskemu poplavljanju', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Obalna črta, skladna s standardom poplavljanja' },
      { label: 'Dolžina hibridne zaščite' },
      { label: 'Premoženje za neustrezno zaščito' },
    ],
    insight: {
      text: 'Hibridni odseki so bolje prestali dogodek morskega poplavljanja leta 2023 v primerjavi s čisto inženirskimi odseki s primerljivo izpostavljenostjo, kar krepi argument za kombiniranje obnove mokrišč s trdo infrastrukturo, namesto izbire enega ali drugega.',
      uncertainty: 'Primerjava učinkovitosti temelji na enem nevihtnem dogodku; potrebnih je več dogodkov, preden je mogoče hibridno prednost šteti za statistično zanesljivo.',
    },
    related: [
      { action: 'Posodobitev obrambne strukture', outcomeLabel: 'Obalna črta, skladna s standardom' },
      { action: 'Obnova mokrišča', outcomeLabel: 'Dolžina hibridne zaščite' },
      { action: 'Krepitev nasipa', outcomeLabel: 'Premoženje za neustrezno zaščito' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Gospodinjstva v coni umika z zelo visokim tveganjem',
    baselineNote: 'Obalni pas delte Ebra, 2024',
    intro:
      'Opredeljen odsek obale delte Ebra je zdaj, glede na scenarij dvigovanja morske gladine, ki ga je sprejela regija, predviden, da bo v 30 letih pod ravnjo običajnih plim, kar sproži prvi formalni načrtovan proces upravljanega umika te vrste v državi.',
    ingredients: {
      hazard: [
        { name: 'Predvideni dvig morske gladine v 30 letih', why: 'Opredeli časovni okvir načrtovanja in geografski obseg umika.' },
        { name: 'Pogostost nadležnih poplav', why: 'Zgodnji, otipljiv signal premika referenčne ravni v coni umika.' },
      ],
      exposure: [
        { name: 'Gospodinjstva v predvideni coni umika', why: 'Prebivalstvo, ki mora ta proces načrtovanja spremljati.' },
        { name: 'Javna infrastruktura v coni umika', why: 'Ceste, komunalne storitve in šole, ki jih bo prav tako treba preseliti ali izločiti iz uporabe.' },
      ],
      vulnerability: [
        { name: 'Lastniki brez prihrankov za preselitev', why: 'Finančna zmogljivost določa, ali je umik prostovoljen ali prisiljen.' },
        { name: 'Večgeneracijsko bivanje', why: 'Najbolj ukoreninjena gospodinjstva se pogosto soočajo z večjimi nefinančnimi stroški preselitve.' },
      ],
      adaptation: [
        { name: 'Gospodinjstva, registrirana v programu preselitve', why: 'Spremlja prostovoljno sprejemanje glavnega političnega instrumenta.' },
        { name: 'Sprejet načrt rabe zemljišč za sproščeno obalno zemljo', why: 'Določa, ali umiku sledi jasna, načrtovana prihodnost za to zemljo.' },
      ],
    },
    actions: [
      { name: 'Zagon procesa načrtovanja upravljanega umika', type: 'Javna politika' },
      { name: 'Prostovoljni odškodninski program za preselitev', type: 'Javna politika' },
      { name: 'Načrt renaturalizacije sproščene zemlje', type: 'Naravi prijazna rešitev' },
    ],
    results: [
      { label: 'Registrirana gospodinjstva' },
      { label: 'Pogostost nadležnih poplav' },
      { label: 'Sproščena zemlja pod načrtom renaturalizacije' },
    ],
    insight: {
      text: 'Registracija napreduje stabilno, vendar ostaja znatno pod deležem gospodinjstev, ki jih napoved opredeljuje kot najbolj ogrožena; načrtovalci ugotavljajo, da je zdaj raven odškodnine, bolj kot ozaveščenost o tveganju, glavna zavora hitrejšega sprejemanja.',
      uncertainty:
        'To je prvi program upravljanega umika te vrste v državi; primerljivi podatki o dolgoročnih izidih za preseljena gospodinjstva ostajajo omejeni.',
    },
    related: [
      { action: 'Coniranje obalne blažilne cone', outcomeLabel: 'Registrirana gospodinjstva' },
      { action: 'Renaturalizacija sproščene zemlje', outcomeLabel: 'Zemlja pod načrtom renaturalizacije' },
      { action: 'Odškodninski program za preselitev', outcomeLabel: 'Registrirana gospodinjstva' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Pokritost z neprepustnimi površinami',
    baselineNote: 'Metropolitansko jedro Münchna, 2024',
    intro:
      'Mestno jedro Münchna ostaja močno tlakovano, kar omejuje tako naravno odvodnjo kot pasivno hlajenje, prav ko poletni vročinski valovi in obilne padavine postajajo vse pogostejši.',
    ingredients: {
      hazard: [
        { name: 'Pogostost kombiniranih epizod vročine in naglih poplav', why: 'Mesta se zdaj soočajo z obema nevarnostma v isti sezoni, včasih v istem tednu.' },
        { name: 'Vršni pretok padavinske vode', why: 'Opredeli obremenitev odvodnje, ki jo mora zelena infrastruktura sprejeti.' },
      ],
      exposure: [
        { name: 'Pokritost z neprepustnimi površinami', why: 'Neposreden dejavnik tako površinskega odtoka kot zadrževanja toplote.' },
        { name: 'Prebivalstvo v četrtih z nizkim deležem zelenja', why: 'Opredeli prebivalce brez kombiniranih koristi hlajenja in odvodnje.' },
      ],
      vulnerability: [
        { name: 'Četrti pod pragom zelenih površin', why: 'Nakazuje, kje je razkorak v kakovosti življenja in odpornosti največji.' },
        { name: 'Cone s tveganjem prelivanja enotne kanalizacije', why: 'Starejša odvodna omrežja poslabšajo izpostavljenost odtoku.' },
      ],
      adaptation: [
        { name: 'Površina zelene infrastrukture', why: 'Spremlja kombinirano površino parkov, zelenih streh in zelenih jarkov.' },
        { name: 'Pretvorba v prepustne površine', why: 'Meri neposredno zmanjšanje neprepustne površine, ki povzroča obe nevarnosti.' },
      ],
    },
    actions: [
      { name: 'Obveznost zelene strehe za novogradnjo', type: 'Regulacija' },
      { name: 'Program zelenih jarkov', type: 'Naravi prijazna rešitev' },
      { name: 'Obnova s prepustno površino', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Pokritost z neprepustnimi površinami' },
      { label: 'Površina zelene infrastrukture' },
      { label: 'Vršni pretok padavinske vode' },
    ],
    insight: {
      text: 'Zmanjšanje površinskega odtoka se je koncentriralo v četrtih, ki so zelene jarke kombinirale s prepustno površino; same zelene strehe, čeprav koristne za hlajenje, so pokazale manjši učinek na odvodnjo.',
      uncertainty: 'Podatki o odtoku so modelirani na podlagi hidrološke simulacije, umerjene na podnaboru spremljanih iztočnih točk, ne pa izmerjeni v celotnem mestu.',
    },
    related: [
      { action: 'Program zelenih jarkov', outcomeLabel: 'Vršni pretok padavinske vode' },
      { action: 'Obnova s prepustno površino', outcomeLabel: 'Pokritost z neprepustnimi površinami' },
      { action: 'Obveznost zelene strehe', outcomeLabel: 'Površina zelene infrastrukture' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Transformatorske postaje v coni tveganja poplav',
    baselineNote: 'Metropolitansko omrežje Soluna, 2024',
    intro:
      'Pomemben delež transformatorskih postaj in črpalnih postaj Soluna se nahaja na kartiranih conah tveganja poplav, kar ustvarja kombinirano pot odpovedi, pri kateri lahko poplava hkrati prekine oskrbo z elektriko in vodo.',
    ingredients: {
      hazard: [
        { name: 'Sočasnost kombiniranih nevarnosti', why: 'Posebno tveganje je sočasna odpoved dveh sistemov, ne pa enega ali drugega posebej.' },
        { name: 'Pogostost ekstremnega vetra in poplav', why: 'Dve vrsti nevarnosti, ki najverjetneje sočasno motita infrastrukturo.' },
      ],
      exposure: [
        { name: 'Kritični objekti v coni nevarnosti', why: 'Transformatorske postaje, črpalne postaje in skladišča, ki se nahajajo na kartiranih rizičnih območjih.' },
        { name: 'Prebivalstvo, ki ga oskrbujejo objekti z eno samo točko odpovedi', why: 'Pokaže, koliko prebivalcev je odvisnih od infrastrukture brez redundance.' },
      ],
      vulnerability: [
        { name: 'Objekti brez rezervnega napajanja', why: 'Določa, ali se posamezna odpoved spremeni v širšo prekinitev storitve.' },
        { name: 'Delež zastarele infrastrukture', why: 'Starejši objekti so na splošno manj odporni na kombinirano obremenitev.' },
      ],
      adaptation: [
        { name: 'Okrepljeni ali preseljeni kritični objekti', why: 'Neposredna mera zmanjšane izpostavljenosti za objekte z največjimi posledicami.' },
        { name: 'Objekti z rezervnim napajanjem ali redundanco', why: 'Spremlja ukrep, ki omejuje obseg kaskadne odpovedi.' },
      ],
    },
    actions: [
      { name: 'Program zaščite pred poplavami za transformatorske postaje', type: 'Infrastruktura' },
      { name: 'Rezervno napajanje, črpalne postaje', type: 'Infrastruktura' },
      { name: 'Preselitev kritičnih objektov, 2 objekta', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Transformatorske postaje v coni tveganja poplav' },
      { label: 'Objekti z rezervnim napajanjem' },
      { label: 'Dogodki kombinirane odpovedi na leto' },
    ],
    insight: {
      text: 'Namestitev rezervnega napajanja je prinesla najhitrejše zmanjšanje dogodkov kombinirane odpovedi; zaščita pred poplavami za posamezne transformatorske postaje traja dlje in se izvaja skozi večletni program.',
      uncertainty: 'Število dogodkov kombinirane odpovedi izhaja iz evidenc incidentov upravljavcev, ki lahko podcenjujejo kratke, samostojno rešene prekinitve.',
    },
    related: [
      { action: 'Zaščita pred poplavami za transformatorske postaje', outcomeLabel: 'Transformatorske postaje v rizični coni' },
      { action: 'Namestitev rezervnega napajanja', outcomeLabel: 'Objekti z rezervnim napajanjem' },
      { action: 'Preselitev kritičnih objektov', outcomeLabel: 'Dogodki kombinirane odpovedi' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Oddelki s skupnim registrom podnebnega tveganja',
    baselineNote: 'Metropolitansko območje Lyona, 2024',
    intro:
      'Informacije o podnebnem tveganju v metropolitanskem območju Lyona so bile zgodovinsko ločeno hranjene v oddelkih za promet, vodo, zdravje in urbanistično načrtovanje, kar je upočasnilo usklajen odziv na kombinirane dogodke.',
    ingredients: {
      hazard: [
        { name: 'Pogostost dogodkov z več tveganji', why: 'Vrzeli v upravljanju so najpomembnejše, ko mora hkrati odgovoriti več oddelkov.' },
        { name: 'Medoddelčni odzivni čas, preizkušen z vajo', why: 'Neposredna mera dejanske kakovosti usklajevanja trenutne strukture upravljanja.' },
      ],
      exposure: [
        { name: 'Prebivalstvo, ki ga oskrbujejo neusklajena odzivna območja', why: 'Kjer se upravne meje ne ujemajo z geografijo kombiniranega dogodka.' },
        { name: 'Oddelki brez skupnih podatkov o tveganju', why: 'Opredeli obseg vrzeli v usklajevanju, ki jo ta primer prilagajanja obravnava.' },
      ],
      vulnerability: [
        { name: 'Prekrivajoče se rizične cone med mejami oddelkov', why: 'Pojasnjuje, zakaj načrtovanje enega oddelka ne zajema kombiniranega tveganja.' },
        { name: 'Odsotnost skupnega protokola operativnega poveljevanja', why: 'Natančna in popravljiva vrzel v upravljanju, ne pa splošen problem zmogljivosti.' },
      ],
      adaptation: [
        { name: 'Oddelki s skupnim registrom podnebnega tveganja', why: 'Osrednji strukturni ukrep celostnega upravljanja.' },
        { name: 'Izvedene skupne vaje odzivanja na več tveganj', why: 'Spremlja, ali se skupni podatki dejansko pretvorijo v vadeno usklajevanje.' },
      ],
    },
    actions: [
      { name: 'Skupna platforma podatkov o podnebnem tveganju', type: 'Upravljanje' },
      { name: 'Sprejetje skupnega protokola operativnega poveljevanja', type: 'Upravljanje' },
      { name: 'Medoddelčna vaja odzivanja', type: 'Pripravljenost' },
    ],
    results: [
      { label: 'Oddelki s skupnim registrom tveganja' },
      { label: 'Medoddelčni odzivni čas, vaje' },
      { label: 'Izvedene skupne vaje na leto' },
    ],
    insight: {
      text: 'Odzivni časi, preizkušeni z vajami, so se najbolj izboljšali po sprejetju skupnega protokola poveljevanja, ne le z izmenjavo podatkov; dejansko vadeno usklajevanje je bilo pomembnejše kot samo skupni pregledi.',
      uncertainty: 'Podatki o odzivnem času izhajajo iz načrtovanih vaj, ki morda ne odražajo v celoti usklajevanja pod pritiskom resničnega dogodka.',
    },
    related: [
      { action: 'Skupna platforma podatkov o tveganju', outcomeLabel: 'Oddelki s skupnim registrom' },
      { action: 'Skupne vaje odzivanja', outcomeLabel: 'Odzivni čas, vaje' },
      { action: 'Protokol operativnega poveljevanja', outcomeLabel: 'Odzivni čas, vaje' },
    ],
  },
}
