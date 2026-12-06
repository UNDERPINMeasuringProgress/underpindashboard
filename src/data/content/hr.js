// Croatian content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'U riječnim slivovima i obalnim gradovima Europe sve češće ekstremne oborine i porast razine mora guraju rizik od poplava izvan povijesnih normi. Ovi slučajevi prilagodbe obuhvaćaju glavne putove prilagodbe: zaštitu ljudi i imovine, pripremu zajednica za odgovor, obnovu prirodnih zaštitnih pojaseva i modernizaciju sustava odvodnje o kojima ovise gradovi.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Smanjenje izloženosti stanovništva poplavama',
        goal: 'Smanjiti broj ljudi i imovine izložene riziku od poplava.',
        tags: ['Izloženost', 'Korištenje zemljišta'],
      },
      'improve-flood-preparedness': {
        title: 'Poboljšanje pripravnosti na poplave',
        goal: 'Poboljšati rano upozoravanje i pripravnost na izvanredne situacije.',
        tags: ['Pripravnost', 'Rano upozoravanje'],
      },
      'nature-based-flood-protection': {
        title: 'Jačanje zaštite od poplava temeljene na prirodi',
        goal: 'Koristiti obnovu ekosustava za ublažavanje utjecaja poplava.',
        tags: ['Prilagodba', 'Rješenja temeljena na prirodi'],
      },
      'improve-urban-drainage': {
        title: 'Poboljšanje gradske odvodnje',
        goal: 'Smanjiti utjecaj naglih poplava u gradu.',
        tags: ['Infrastruktura', 'Gradski okoliš'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Toplinski valovi postaju sve dulji i intenzivniji u južnoj i središnjoj Europi, opterećujući sustave javnog zdravstva i gradsku infrastrukturu projektiranu za hladniju klimu. Ovi slučajevi prilagodbe se bave izloženošću u gradovima, zaštitom ranjivog stanovništva i toplinskim učinkom zgrada.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Smanjenje izloženosti toplini u gradu',
        goal: 'Smanjiti temperaturu zraka i površina u gusto naseljenim gradskim područjima.',
        tags: ['Izloženost', 'Gradsko zelenilo'],
      },
      'protect-vulnerable-heat': {
        title: 'Zaštita ranjivih skupina tijekom toplinskih valova',
        goal: 'Poboljšati rano upozoravanje i hitni odgovor za ugrožene stanovnike.',
        tags: ['Pripravnost', 'Javno zdravstvo'],
      },
      'building-thermal-resilience': {
        title: 'Poboljšanje toplinske otpornosti zgrada',
        goal: 'Smanjiti izloženost unutarnjoj toplini kroz obnove i standarde projektiranja.',
        tags: ['Prilagodba', 'Zgrade'],
      },
    },
  },
  drought: {
    intro:
      'Smanjenje oborina i sve veća potreba za navodnjavanjem opterećuju vodne resurse mediteranske regije. Ovi slučajevi prilagodbe obuhvaćaju smanjenje potrošnje vode, zaštitu poljoprivredne proizvodnje u sušnim godinama i razvoj nekonvencionalnih izvora vode.',
    recipes: {
      'water-use-efficiency': {
        title: 'Poboljšanje učinkovitosti korištenja vode',
        goal: 'Smanjiti nepoljoprivrednu potrošnju vode i gubitke u mreži.',
        tags: ['Prilagodba', 'Opskrba vodom'],
      },
      'agricultural-drought-resilience': {
        title: 'Jačanje otpornosti poljoprivrede na sušu',
        goal: 'Održati poljoprivrednu proizvodnju u sušnim godinama.',
        tags: ['Prilagodba', 'Poljoprivreda'],
      },
      'increase-water-reuse': {
        title: 'Povećanje ponovne uporabe vode',
        goal: 'Razviti nekonvencionalne izvore vode za smanjenje ovisnosti o kiši.',
        tags: ['Prilagodba', 'Opskrba vodom'],
      },
    },
  },
  agriculture: {
    intro:
      'Promjenjivi obrasci oborina, toplinski stres i novi pritisci štetnika mijenjaju što i kako poljoprivrednici mogu uzgajati. Ovi slučajevi prilagodbe obuhvaćaju diverzifikaciju usjeva, zajedničko upravljanje tlom i vodom te jačanje sigurnosnih mreža koje pomažu gospodarstvima da prebrode lošu sezonu.',
    recipes: {
      'diversify-crops': {
        title: 'Diverzifikacija usjeva radi klimatske otpornosti',
        goal: 'Smanjiti klimatski rizik ovisnosti o jednom usjevu diverzifikacijom.',
        tags: ['Prilagodba', 'Planiranje uzgoja'],
      },
      'soil-water-management': {
        title: 'Poboljšanje upravljanja tlom i vodom',
        goal: 'Ojačati otpornost tla kako bi ublažilo i sušu i obilne kiše.',
        tags: ['Prilagodba', 'Zdravlje tla'],
      },
      'farmer-early-warning-insurance': {
        title: 'Jačanje ranog upozoravanja i osiguranja za poljoprivrednike',
        goal: 'Pomoći gospodarstvima da predvide i financijski upravljaju lošom sezonom.',
        tags: ['Pripravnost', 'Prijenos rizika'],
      },
    },
  },
  wildfire: {
    intro:
      'Duža sušna razdoblja i veće nakupljanje zapaljivog materijala produžuju rizik od šumskih požara u južnoj Europi daleko izvan tradicionalnog ljetnog vrhunca. Ovi slučajevi prilagodbe se bave smanjenjem goriva, poboljšanjem otkrivanja i odgovora te pripravnošću zajednica koje žive na granici između izgrađenih i divljih područja.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Smanjenje goriva za šumske požare',
        goal: 'Smanjiti količinu i kontinuitet zapaljive vegetacije u područjima visokog rizika.',
        tags: ['Smanjenje rizika', 'Upravljanje zemljištem'],
      },
      'wildfire-detection-response': {
        title: 'Poboljšanje ranog otkrivanja i odgovora na šumske požare',
        goal: 'Smanjiti širenje požara bržim otkrivanjem i početnom intervencijom.',
        tags: ['Pripravnost', 'Rano upozoravanje'],
      },
      'community-wildfire-preparedness': {
        title: 'Jačanje pripravnosti zajednica na šumske požare',
        goal: 'Ojačati sposobnost ugroženih zajednica da se pripreme i prežive požare.',
        tags: ['Pripravnost', 'Zajednica'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Porast razine mora, olujni valovi i obalna erozija susreću se na niskim obalama Europe. Ovi slučajevi prilagodbe obuhvaćaju smanjenje izloženosti eroziji, jačanje obalne obrane i planiranje područja u kojima je povlačenje najotpornije dugoročno rješenje.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Smanjenje izloženosti obalnoj eroziji',
        goal: 'Ograničiti gradnju i izloženost imovine u aktivno erodirajućim obalnim područjima.',
        tags: ['Izloženost', 'Korištenje zemljišta'],
      },
      'strengthen-coastal-defences': {
        title: 'Jačanje obalne obrane',
        goal: 'Kombinirati inženjerske i prirodne mjere za smanjenje utjecaja olujnih valova.',
        tags: ['Prilagodba', 'Obalna obrana'],
      },
      'managed-retreat-planning': {
        title: 'Podrška planiranju upravljanog povlačenja i preseljenja',
        goal: 'Planirati i podržati preseljenje najugroženijih obalnih područja.',
        tags: ['Prilagodba', 'Planiranje'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Gradovi koncentriraju izloženost gotovo svim klimatskim prijetnjama odjednom: toplini, poplavama i pritisku na infrastrukturu koja nije projektirana za današnje ekstreme. Ovi slučajevi prilagodbe primjenjuju međusektorski pristup: ozeleniti gradsku strukturu, ojačati kritičnu infrastrukturu i upravljati rizikom među odjelima koji prečesto rade izolirano.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Proširenje gradske zelene infrastrukture',
        goal: 'Proširiti zelenu infrastrukturu kako bi istovremeno osigurala hlađenje, odvodnju i kvalitetu života.',
        tags: ['Prilagodba', 'Gradsko zelenilo'],
      },
      'critical-infrastructure-resilience': {
        title: 'Jačanje otpornosti kritične infrastrukture',
        goal: 'Ojačati električnu, vodovodnu i prometnu mrežu protiv kombiniranog klimatskog stresa.',
        tags: ['Prilagodba', 'Infrastruktura'],
      },
      'integrated-urban-risk-governance': {
        title: 'Poboljšanje integriranog upravljanja gradskim rizikom',
        goal: 'Koordinirati upravljanje klimatskim rizikom između gradskih odjela i vlasti.',
        tags: ['Upravljanje', 'Pripravnost'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Ljudi u visokorizičnim poplavnim područjima',
    baselineNote: 'Sliv delte Ebra, 2024',
    intro:
      'Izloženost poplavama u slivu delte Ebra povećala se u posljednjem desetljeću jer je izgradnja napredovala u poplavna područja brže od zaštitnih mjera. Otprilike svaki šesti stanovnik sada živi u području s najmanje 1% godišnje vjerojatnosti poplave.',
    ingredients: {
      hazard: [
        { name: 'Ekstremne oborine', why: 'Određuje koliko često kiša premašuje kapacitet odvodnje i rijeke.' },
        { name: 'Učestalost poplava', why: 'Prati koliko se često sada premašuje stogodišnji prag.' },
      ],
      exposure: [
        { name: 'Izloženo stanovništvo', why: 'Broji stanovnike unutar modeliranih poplavnih zona.' },
        { name: 'Izložena imovina', why: 'Procjenjuje zgrade i infrastrukturu u istim područjima.' },
      ],
      vulnerability: [
        { name: 'Ranjivo stanovništvo', why: 'Označava stanovnike s manjim kapacitetom evakuacije ili oporavka.' },
        { name: 'Socioekonomski čimbenici', why: 'Objašnjava zašto ista poplava snažnije pogađa određena kućanstva.' },
      ],
      adaptation: [
        { name: 'Zaštićeno stanovništvo', why: 'Broji stanovnike iza funkcionalne zaštite od poplava.' },
        { name: 'Pokrivenost zaštitom od poplava', why: 'Udio izloženog područja s inženjerskim ili prirodnim zaštitnim pojasom.' },
      ],
    },
    actions: [
      { name: 'Reforma zoniranja poplavnih područja', type: 'Javna politika' },
      { name: 'Otkup 340 visokorizičnih nekretnina', type: 'Korištenje zemljišta' },
      { name: 'Obnova poplavnog područja, donji Ebro', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Program poticaja za preseljenje', type: 'Javna politika' },
    ],
    results: [
      { label: 'Izloženo stanovništvo' },
      { label: 'Izložena imovina (relativno)' },
      { label: 'Zaštićeno stanovništvo' },
    ],
    insight: {
      text: 'Izloženost je najbrže pala u dvije općine koje su kombinirale reformu zoniranja s otkupima, umjesto da se oslanjaju samo na poticaje za preseljenje. Projekt obnove donjeg Ebra objašnjava otprilike trećinu pada.',
      uncertainty:
        'Procjene izloženosti temelje se na ažuriranju registra zgrada iz 2024.; podaci prije 2021. modelirani su iz starijih katastarskih podataka i nose veću nesigurnost.',
    },
    related: [
      { action: 'Otkup i ponovno spajanje poplavnog područja', outcomeLabel: 'Izloženo stanovništvo' },
      { action: 'Samo reforma zoniranja', outcomeLabel: 'Izloženo stanovništvo' },
      { action: 'Otkup i povlačenje nasipa', outcomeLabel: 'Izložena imovina' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Stanovništvo pokriveno upozorenjima o poplavama',
    baselineNote: 'Sliv Loire, 2024',
    intro:
      'Vrijeme upozoravanja u slivu Loire povijesno je bilo prekratko za kućanstva bez vlastitog plana evakuacije. U slivu gdje se bujične poplave mogu formirati za manje od šest sati, provodi se regionalna modernizacija ranog upozoravanja.',
    ingredients: {
      hazard: [
        { name: 'Učestalost bujičnih poplava', why: 'Upravo za ove nagle događaje rano upozoravanje mora dobiti na vremenu.' },
        { name: 'Brzina porasta razine rijeke', why: 'Fizički signal koji pokreće upozorenje prije vrhunca poplave.' },
      ],
      exposure: [
        { name: 'Stanovništvo u slivu upozoravanja', why: 'Određuje koliko bi stanovnika moglo biti obuhvaćeno bržim upozorenjem.' },
        { name: 'Kućanstva bez vlastitog plana za poplave', why: 'Upozorenje je korisno samo ako slijedi već uvježbana radnja.' },
      ],
      vulnerability: [
        { name: 'Stanovnici koji nisu registrirani za mobilna upozorenja', why: 'Glavni kanal koji se sada koristi za dostavu ranog upozorenja.' },
        { name: 'Kućanstva s ograničenom pokretljivošću', why: 'Evakuacija traje dulje, stoga ta kućanstva treba upozoriti prva.' },
      ],
      adaptation: [
        { name: 'Stanovništvo pokriveno upozorenjima o poplavama', why: 'Prati doseg samog sustava ranog upozoravanja.' },
        { name: 'Kućanstva s uvježbanim planom za poplave', why: 'Mjeri pretvara li se pokrivenost stvarno u pripravnost.' },
      ],
    },
    actions: [
      { name: 'Modernizacija mreže mjernih postaja', type: 'Praćenje' },
      { name: 'Kampanja registracije za mobilna upozorenja', type: 'Rano upozoravanje' },
      { name: 'Informiranje kućanstava o planu za poplave', type: 'Pripravnost' },
    ],
    results: [
      { label: 'Stanovništvo pokriveno upozorenjima' },
      { label: 'Kućanstva s planom za poplave' },
      { label: 'Prosječno vrijeme upozorenja' },
    ],
    insight: {
      text: 'Kućanstva registrirana za mobilna upozorenja imala su otprilike tri puta veću vjerojatnost izrade i plana za poplave; ove dvije mjere su se međusobno pojačavale, umjesto da su usvajane neovisno.',
      uncertainty:
        'Vremena upozorenja potječu iz zapisa sustava mjerenja-upozoravanja; stvarno vrijeme reakcije kućanstava nije neovisno testirano na terenu.',
    },
    related: [
      { action: 'Mreža mjernih postaja + mobilno upozorenje', outcomeLabel: 'Pokrivenost upozorenjima' },
      { action: 'Samo informiranje kućanstava', outcomeLabel: 'Kućanstva s planom' },
      { action: 'Postaje + informiranje kombinirano', outcomeLabel: 'Vrijeme upozorenja' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Poplavno područje u aktivnoj obnovi',
    baselineNote: 'Venecijanska nizina, 2024',
    intro:
      'Desetljeća izgradnje nasipa odsjekla su velik dio venecijanske nizine od njezinog povijesnog poplavnog područja, uklanjajući prirodno zadržavanje vode koje je prije ublažavalo vrhunce poplava prije nego što bi dosegnuli gradska područja nizvodno.',
    ingredients: {
      hazard: [
        { name: 'Vršni protok rijeke', why: 'Protok koji nasipi i poplavna područja moraju zajedno prihvatiti.' },
        { name: 'Učestalost poplava', why: 'Češći vrhunci skraćuju vrijeme između obnove i koristi.' },
      ],
      exposure: [
        { name: 'Izloženo stanovništvo nizvodno', why: 'Stanovništvo koje obnova uzvodno na kraju treba zaštititi.' },
        { name: 'Odsječeno povijesno poplavno područje', why: 'Određuje koliko se kapaciteta zadržavanja još može obnoviti.' },
      ],
      vulnerability: [
        { name: 'Dob i stanje nasipa', why: 'Stariji, propali nasipi manje su pouzdani tijekom ekstremnog događaja.' },
        { name: 'Gubitak zaštitnih vlažnih područja', why: 'Objašnjava zašto vrhunci poplava sada nizvodno stižu brže nego prije.' },
      ],
      adaptation: [
        { name: 'Ponovno spojeno poplavno područje', why: 'Izravna mjera obnovljenog prirodnog kapaciteta zadržavanja.' },
        { name: 'Ublažavanje vršnog protoka', why: 'Rezultat koji obnova treba stvarno postići nizvodno.' },
      ],
    },
    actions: [
      { name: 'Povlačenje nasipa, pritok gornje Adige', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Pilot-projekt ponovnog spajanja vlažnih područja', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Kupnja zemljišta u poplavnom području', type: 'Korištenje zemljišta' },
    ],
    results: [
      { label: 'Ponovno spojeno poplavno područje' },
      { label: 'Ublažavanje vršnog protoka' },
      { label: 'Šteta od poplava nizvodno (relativno)' },
    ],
    insight: {
      text: 'Ublažavanje vršnog protoka postalo je mjerljivo tek nakon puštanja u rad drugog lokaliteta obnove; jedan ponovno spojen segment nije bio dovoljan da proizvede vidljiv učinak nizvodno.',
      uncertainty:
        'Ublažavanje je modelirano na temelju hidrauličke simulacije potvrđene na dva izmjerena događaja; još nije testirano protiv vrlo ekstremne poplave.',
    },
    related: [
      { action: 'Obnova poplavnog područja', outcomeLabel: 'Izloženo stanovništvo' },
      { action: 'Ponovno spajanje vlažnih područja', outcomeLabel: 'Ublažavanje vršnog protoka' },
      { action: 'Upravljani otkup poplavnog područja', outcomeLabel: 'Ponovno spojeno poplavno područje' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Mreža odvodnje iznad projektiranog kapaciteta',
    baselineNote: 'Gradski centri Valonije, 2024',
    intro:
      'Kišne mreže starijih gradskih centara Valonije bile su projektirane za intenzitet kiše koji sada redovito premašuju kratke, intenzivne ljetne oluje, uzrokujući nagle poplave čak i tamo gdje razine rijeka ostaju duboko ispod obala.',
    ingredients: {
      hazard: [
        { name: 'Kratkotrajni intenzitet oborina', why: 'Upravo ta opasnost za koju je projektiran kapacitet gradske odvodnje.' },
        { name: 'Učestalost prelijevanja jedinstvene kanalizacije', why: 'Izravan signal da je trenutni kapacitet mreže premašen.' },
      ],
      exposure: [
        { name: 'Stanovništvo u zoni naglih poplava', why: 'Stanovnici u riziku čak i tamo gdje karte riječnih poplava ne pokazuju izloženost.' },
        { name: 'Izložena podzemna infrastruktura', why: 'Prometne i komunalne mreže koje su posebno ranjive na nagle poplave.' },
      ],
      vulnerability: [
        { name: 'Dionice mreže iznad kapaciteta', why: 'Precizno identificira gdje su modernizacije najhitnije.' },
        { name: 'Udio nepropusnih površina', why: 'Određuje koliko kiše zapravo dosegne mrežu odvodnje.' },
      ],
      adaptation: [
        { name: 'Duljina modernizirane mreže', why: 'Prati izravno proširenje kapaciteta mreže odvodnje.' },
        { name: 'Pokrivenost prirodnim upravljanjem oborinskim vodama', why: 'Mjeri komplementaran, prirodni put do istog rezultata.' },
      ],
    },
    actions: [
      { name: 'Proširenje kapaciteta kanalizacijske mreže', type: 'Infrastruktura' },
      { name: 'Obnova s prirodnim upravljanjem oborinskim vodama', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Praćenje mreže u stvarnom vremenu', type: 'Praćenje' },
    ],
    results: [
      { label: 'Mreža iznad projektiranog kapaciteta' },
      { label: 'Pokrivenost prirodnim upravljanjem' },
      { label: 'Slučajevi naglih poplava godišnje' },
    ],
    insight: {
      text: 'Smanjenje broja slučajeva bilo je najveće u slivovima koji su kombinirali proširenje kapaciteta s prirodnim obnovama; samo proširenje kapaciteta usporilo je porast slučajeva, ali ga još nije preokrenulo.',
      uncertainty: 'Broj slučajeva potječe iz općinskih izvješća, koja vjerojatno podcjenjuju manje, neprijavljene nagle poplave.',
    },
    related: [
      { action: 'Program prirodne obnove', outcomeLabel: 'Slučajevi naglih poplava' },
      { action: 'Proširenje kapaciteta mreže', outcomeLabel: 'Mreža iznad kapaciteta' },
      { action: 'Kombinirano proširenje', outcomeLabel: 'Slučajevi naglih poplava' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dana iznad 35°C godišnje',
    baselineNote: 'Metropolitansko područje Atene, prosjek 2015.-2024.',
    intro:
      'Broj ljetnih dana s temperaturom iznad 35°C u atenskoj kotlini gotovo se udvostručio od 90-ih godina, koncentrirajući se u četvrtima s najmanjom pokrivenošću krošnjama i najviše betonskih površina.',
    ingredients: {
      hazard: [
        { name: 'Učestalost toplinskih valova', why: 'Broji uzastopne epizode vrućine iznad lokalnog praga.' },
        { name: 'Anomalija maksimalne temperature', why: 'Mjeri koliko se sada temperaturni ekstremi razlikuju od povijesne referentne vrijednosti.' },
      ],
      exposure: [
        { name: 'Stanovništvo u gradskom toplinskom otoku', why: 'Identificira stanovnike najtoplijih izgrađenih četvrti.' },
        { name: 'Izloženi radnici na otvorenom', why: 'Označava profesionalnu izloženost toplini kao zaseban rizik.' },
      ],
      vulnerability: [
        { name: 'Udio starijeg stanovništva', why: 'Dob je najjači prediktor rizika smrtnosti povezanog s toplinom.' },
        { name: 'Zelene površine po stanovniku', why: 'Niska pokrivenost krošnjama i malo parkova uklanjaju glavno pasivno hlađenje četvrti.' },
      ],
      adaptation: [
        { name: 'Pokrivenost krošnjama drveća', why: 'Prati najučinkovitiju intervenciju za gradsko hlađenje.' },
        { name: 'Pokrivenost hladnim krovovima/površinama', why: 'Mjeri usvajanje obnova s reflektirajućim površinama.' },
      ],
    },
    actions: [
      { name: 'Program sadnje gradskog drveća', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Pilot-projekt hladnih površina, 6 četvrti', type: 'Infrastruktura' },
      { name: 'Program subvencioniranja zelenih krovova', type: 'Javna politika' },
      { name: 'Mreža malih džepnih parkova', type: 'Rješenje temeljeno na prirodi' },
    ],
    results: [
      { label: 'Površinska temperatura, najtoplije četvrti' },
      { label: 'Pokrivenost krošnjama drveća' },
      { label: 'Stanovništvo u snažnom toplinskom otoku' },
    ],
    insight: {
      text: 'Četvrti koje su kombinirale sadnju drveća s hladnim površinama zabilježile su otprilike dvostruko smanjenje površinske temperature u odnosu na samu sadnju drveća. Koristi se koncentriraju kada krošnja dosegne prag zrelosti, obično nakon drugog ljeta.',
      uncertainty:
        'Površinska temperatura izvedena je iz termalnih satelitskih snimaka s rezolucijom od 100 m; prosjeci po četvrti mogu sakriti varijacije između pojedinačnih blokova.',
    },
    related: [
      { action: 'Pilot-projekt hladnih površina', outcomeLabel: 'Površinska temperatura' },
      { action: 'Samo sadnja drveća', outcomeLabel: 'Pokrivenost krošnjama' },
      { action: 'Zeleni krovovi i džepni parkovi', outcomeLabel: 'Stanovništvo u toplinskom otoku' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Hitni pozivi povezani s toplinom po toplinskom valu',
    baselineNote: 'Regija Apulija, prosjek 2022.-2024.',
    intro:
      'Hospitalizacije povezane s toplinom u Apuliji naglo rastu tijekom višednevnih toplinskih valova, koncentrirajući se među stanovnicima od 75 godina i starijima koji žive sami.',
    ingredients: {
      hazard: [
        { name: 'Trajanje toplinskog vala', why: 'Zdravstveni rizik se nakuplja sa svakim sljedećim uzastopnim vrućim danom.' },
        { name: 'Minimalna noćna temperatura', why: 'Odsutnost noćnog hlađenja jači je čimbenik smrtnosti od dnevnih vrhunaca.' },
      ],
      exposure: [
        { name: 'Stanovništvo bez klimatizacije kod kuće', why: 'Kućanstva bez klimatizacije u potpunosti doživljavaju toplinski val u zatvorenom prostoru.' },
        { name: 'Stanovnici koji žive sami, 75 godina i stariji', why: 'Izolacija odgađa otkrivanje hitnih slučajeva povezanih s toplinom.' },
      ],
      vulnerability: [
        { name: 'Prevalencija kroničnih bolesti', why: 'Kardiovaskularne i respiratorne bolesti znatno povećavaju rizik smrtnosti povezan s toplinom.' },
        { name: 'Pristup rashladnim centrima', why: 'Udaljenost koju treba prijeći određuje hoće li ugroženi stanovnici doći do mjesta olakšanja.' },
      ],
      adaptation: [
        { name: 'Stanovništvo pokriveno upozorenjima o toplinskom valu', why: 'Mjeri doseg sustava ranog upozoravanja.' },
        { name: 'Registrirani ranjivi stanovnici', why: 'Prati registraciju u registar praćenja koji pokreće kontrolne posjete.' },
      ],
    },
    actions: [
      { name: 'Regionalni sustav zdravstvenog upozoravanja na toplinu', type: 'Rano upozoravanje' },
      { name: 'Registar ranjivih stanovnika i posjeti', type: 'Socijalna usluga' },
      { name: 'Proširenje mreže rashladnih centara', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Hitni pozivi povezani s toplinom' },
      { label: 'Registrirani ranjivi stanovnici' },
      { label: 'Posjećenost rashladnih centara' },
    ],
    insight: {
      text: 'Hitni pozivi su najviše pali u četvrtima gdje je registar posjeta pokrenut prije otvaranja prvog rashladnog centra; osobno praćenje čini se jednako važnim kao fizička infrastruktura.',
      uncertainty: 'Podaci o hitnim pozivima neizravan su pokazatelj morbiditeta povezanog s toplinom; podcjenjuju stanovnike koji ne traže pomoć.',
    },
    related: [
      { action: 'Registar i kontrolni posjeti', outcomeLabel: 'Hitni pozivi' },
      { action: 'Proširenje rashladnih centara', outcomeLabel: 'Posjećenost' },
      { action: 'Samo sustav upozoravanja', outcomeLabel: 'Pokrivenost upozorenjima' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Stanovi s unutarnjom temperaturom iznad 30°C na dane vrhunca',
    baselineNote: 'Stambeni fond prije 1990., Andaluzija',
    intro:
      'Velik dio stambenog fonda Andaluzije datira iz razdoblja prije toplinskih građevinskih standarda. U vrlo vrućim danima unutarnje temperature starijih zgrada redovito premašuju razine koje se smatraju sigurnima za starije stanovnike.',
    ingredients: {
      hazard: [
        { name: 'Vršna unutarnja temperatura', why: 'Izloženost koja stvarno pogađa stanovnike, odvojeno od vanjskih mjerenja.' },
        { name: 'Učestalost toplinskih valova', why: 'Češći događaji ostavljaju manje vremena za isplativost mjera obnove.' },
      ],
      exposure: [
        { name: 'Stanovi prije 1990.', why: 'Identificira fond izgrađen prije postojanja toplinskih standarda.' },
        { name: 'Kućanstva bez izolacije', why: 'Izravan pokazatelj potrebe za obnovom.' },
      ],
      vulnerability: [
        { name: 'Udio vlasnika s niskim prihodima', why: 'Trošak obnove najveća je prepreka za najranjivija kućanstva.' },
        { name: 'Stanovi na najvišem katu ili slabo prozračeni', why: 'Položaj u zgradi pogoršava toplinski rizik bez obzira na prihod.' },
      ],
      adaptation: [
        { name: 'Obnovljeni stanovi', why: 'Prati usvajanje izolacije, zasjenjivanja i poboljšanja ventilacije.' },
        { name: 'Zgrade usklađene s novim toplinskim standardom', why: 'Mjeri sukladnost s revidiranim regionalnim građevinskim standardom.' },
      ],
    },
    actions: [
      { name: 'Regionalna subvencija za obnovu', type: 'Javna politika' },
      { name: 'Novi toplinski građevinski standard', type: 'Regulacija' },
      { name: 'Pilot-projekt obnove s vanjskim zasjenjivanjem', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Stanovi iznad 30°C unutra' },
      { label: 'Obnovljeni stanovi' },
      { label: 'Zgrade usklađene s novim standardom' },
    ],
    insight: {
      text: 'Korištenje subvencije koncentriralo se među vlasnicima koji su već bili blizu praga prihoda; najsiromašnija kućanstva, često najmoprimci, dosad su najmanje profitirala od nje.',
      uncertainty:
        'Podaci o unutarnjoj temperaturi potječu iz panela od 1.200 stanova opremljenih senzorima, a ne cijelog fonda, i mogu ne vrijediti općenito za stanovanje na selu.',
    },
    related: [
      { action: 'Subvencija za obnovu', outcomeLabel: 'Obnovljeni stanovi' },
      { action: 'Pilot-projekt zasjenjivanja', outcomeLabel: 'Vršna unutarnja temperatura' },
      { action: 'Novi građevinski standard', outcomeLabel: 'Zgrade usklađene sa standardom' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Stopa gubitaka u vodoopskrbnoj mreži',
    baselineNote: 'Regionalna vodoopskrbna tvrtka Tesalija, 2023.',
    intro:
      'Gotovo trećina pročišćene vode u distribucijskoj mreži Tesalije gubi se prije nego što dosegne korisnike, upravo kada potražnja naglo raste u sušnim godinama, a razine akumulacija padaju.',
    ingredients: {
      hazard: [
        { name: 'Standardizirani indeks oborina', why: 'Standardna mjera odstupanja oborina od normale.' },
        { name: 'Razina zaliha u akumulaciji', why: 'Izravan pokazatelj preostale rezerve prije ograničavanja potrošnje.' },
      ],
      exposure: [
        { name: 'Stanovništvo pod ograničenjem potrošnje', why: 'Broji stanovnike podložne aktivnim ograničenjima.' },
        { name: 'Gradska potražnja', why: 'Definira osnovu koju mjere učinkovitosti moraju smanjiti.' },
      ],
      vulnerability: [
        { name: 'Općine s jedinim izvorom', why: 'Općine bez rezervnog izvora nemaju zaštitu ako glavni izvor zakaže.' },
        { name: 'Starost mreže', why: 'Starije cjevovodne mreže gube više vode kroz curenja.' },
      ],
      adaptation: [
        { name: 'Stopa gubitaka u mreži', why: 'Prati nefakturiranu vodu izgubljenu curenjem prije nego što dosegne slavinu.' },
        { name: 'Pokrivenost pametnim brojilima', why: 'Omogućuje otkrivanje curenja i cijene temeljene na potražnji.' },
      ],
    },
    actions: [
      { name: 'Otkrivanje curenja i zamjena cjevovoda', type: 'Infrastruktura' },
      { name: 'Uvođenje pametnih brojila', type: 'Infrastruktura' },
      { name: 'Progresivno određivanje cijena tijekom suše', type: 'Javna politika' },
    ],
    results: [
      { label: 'Stopa gubitaka u mreži' },
      { label: 'Pokrivenost pametnim brojilima' },
      { label: 'Sezonska vršna potražnja' },
    ],
    insight: {
      text: 'Smanjenje gubitaka prethodilo je smanjenju potražnje; zamjena cjevovoda donijela je brže rezultate od tarifne reforme, koja je sada u svojoj prvoj punoj sezoni.',
      uncertainty: 'Podaci o potražnji nisu prilagođeni vremenskim uvjetima; dio pada može odražavati blažu 2023. godinu, a ne samu tarifnu reformu.',
    },
    related: [
      { action: 'Uvođenje pametnih brojila', outcomeLabel: 'Stopa gubitaka u mreži' },
      { action: 'Samo zamjena cjevovoda', outcomeLabel: 'Stopa gubitaka u mreži' },
      { action: 'Progresivno određivanje cijena tijekom suše', outcomeLabel: 'Sezonska vršna potražnja' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Navodnjavana površina s deficitarnim navodnjavanjem',
    baselineNote: 'Alentejo, sezona uzgoja 2024.',
    intro:
      'Gospodarstva u Alentejou uvelike ovise o navodnjavanju iz akumulacija, koje su pale ispod 40% kapaciteta u tri od posljednjih pet godina, prisiljavajući deficitarno navodnjavanje na sve veći udio obrađenog zemljišta.',
    ingredients: {
      hazard: [
        { name: 'Uzastopni sušni mjeseci', why: 'Poljoprivredni vodni stres nakuplja se s trajanjem, ne samo s manjkom oborina.' },
        { name: 'Deficit vlage u tlu', why: 'Izravnija poveznica sa stresom usjeva od samog manjka oborina.' },
      ],
      exposure: [
        { name: 'Navodnjavana poljoprivredna površina', why: 'Definira površinu izloženu riziku kada je raspodjela vode ograničena.' },
        { name: 'Gospodarstva ovisna o jednom izvoru', why: 'Koncentrira rizik ako je taj izvor ograničen.' },
      ],
      vulnerability: [
        { name: 'Udio malih gospodarstava', why: 'Mala gospodarstva imaju manje kapitala za ulaganje u mjere učinkovitosti.' },
        { name: 'Udio usjeva koji zahtijevaju puno vode', why: 'Sastav usjeva određuje izloženost proizvodnje ograničenjima raspodjele.' },
      ],
      adaptation: [
        { name: 'Pokrivenost kapaljičnim navodnjavanjem', why: 'Glavna poluga za smanjenje poljoprivredne potražnje za vodom bez smanjenja prinosa.' },
        { name: 'Usvajanje sorti otpornih na sušu', why: 'Izravno smanjuje osjetljivost prinosa na vodni stres.' },
      ],
    },
    actions: [
      { name: 'Subvencija za prelazak na kapaljično navodnjavanje', type: 'Javna politika' },
      { name: 'Ispitivanja sorti otpornih na sušu', type: 'Poljoprivreda' },
      { name: 'Mreža senzora vlage tla', type: 'Praćenje' },
    ],
    results: [
      { label: 'Potrošnja vode po hektaru' },
      { label: 'Pokrivenost kapaljičnim navodnjavanjem' },
      { label: 'Varijabilnost prinosa u sušnim godinama' },
    ],
    insight: {
      text: 'Gospodarstva koja su prešla na kapaljično navodnjavanje prije usvajanja sorti otpornih na sušu postigla su najveću kombiniranu uštedu vode; čini se da se dvije mjere međusobno pojačavaju, a ne zamjenjuju.',
      uncertainty: 'Varijabilnost prinosa procjenjuje se na uzorku od 280 gospodarstava registriranih u programu subvencioniranja, koji možda nije reprezentativan za gospodarstva koja ne sudjeluju.',
    },
    related: [
      { action: 'Prelazak na kapaljično navodnjavanje', outcomeLabel: 'Potrošnja vode po hektaru' },
      { action: 'Sorte otporne na sušu', outcomeLabel: 'Varijabilnost prinosa' },
      { action: 'Praćenje vlage tla', outcomeLabel: 'Potrošnja vode po hektaru' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Ponovno korištena pročišćena otpadna voda',
    baselineNote: 'Regija Murcia, 2024., pretežno za navodnjavanje',
    intro:
      'Murcia već ponovno koristi više pročišćene otpadne vode nego većina Europe, ali kapacitet ponovne uporabe dosegao je plato jer potražnja raste brže nego što se postrojenja za pročišćavanje mogu proširiti.',
    ingredients: {
      hazard: [
        { name: 'Višegodišnji deficit oborina', why: 'Određuje pritisak na nekonvencionalne izvore.' },
        { name: 'Trend priljeva u akumulaciju', why: 'Trend opadanja signalizira da će ponovna uporaba morati pokriti sve veći udio potražnje.' },
      ],
      exposure: [
        { name: 'Potražnja pokrivena ponovno korištenom vodom', why: 'Pokazuje koliko je trenutna opskrba već ovisna o ponovnoj uporabi.' },
        { name: 'Poljoprivredni korisnici ponovno korištene vode', why: 'Koncentracija ovisnosti među korisnicima navodnjavanja.' },
      ],
      vulnerability: [
        { name: 'Rezerva kapaciteta postrojenja za pročišćavanje', why: 'Mala rezerva znači da kapacitet ponovne uporabe ne može apsorbirati dodatni porast potražnje.' },
        { name: 'Izloženost troškovima desalinizacije', why: 'Glavni rezervni izvor ujedno je i najskuplji i energetski najzahtjevniji.' },
      ],
      adaptation: [
        { name: 'Ponovno korištena pročišćena otpadna voda', why: 'Izravna mjera nekonvencionalne opskrbe koja zamjenjuje potražnju za slatkom vodom.' },
        { name: 'Kapacitet infrastrukture za ponovnu uporabu', why: 'Prati drži li kapacitet pročišćavanja korak s potražnjom.' },
      ],
    },
    actions: [
      { name: 'Proširenje postrojenja za tercijarno pročišćavanje', type: 'Infrastruktura' },
      { name: 'Distribucijska mreža ponovno korištene vode', type: 'Infrastruktura' },
      { name: 'Poticaj za poljoprivrednu ponovnu uporabu', type: 'Javna politika' },
    ],
    results: [
      { label: 'Ponovno korištena pročišćena otpadna voda' },
      { label: 'Kompenzirana potražnja za slatkom vodom' },
      { label: 'Rezerva kapaciteta pročišćavanja' },
    ],
    insight: {
      text: 'Ponovno korišteni obujmi nastavljaju rasti, ali opadajuća rezerva kapaciteta ono je što treba pratiti; bez daljnjeg proširenja postrojenja za pročišćavanje, rast ponovne uporabe trebao bi se zaustaviti unutar dvije do tri sezone.',
      uncertainty: 'Rezerva kapaciteta modelirana je na temelju podataka koje prijavljuju operateri i nije bila neovisno revidirana od 2023.',
    },
    related: [
      { action: 'Proširenje mreže ponovne uporabe', outcomeLabel: 'Ponovno korištena otpadna voda' },
      { action: 'Proširenje postrojenja za pročišćavanje', outcomeLabel: 'Rezerva kapaciteta' },
      { action: 'Poticaj za poljoprivrednu ponovnu uporabu', outcomeLabel: 'Kompenzirana potražnja za slatkom vodom' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Obrađeno zemljište u kontinuiranoj monokulturi',
    baselineNote: 'Venecijanska nizina, 2024.',
    intro:
      'Gotovo polovica obrađenog zemljišta u venecijanskoj nizini ostaje u kontinuiranom plodoredu kukuruza, sustavu sve više izloženom i toplinskom i ljetnom vodnom stresu u istoj godini.',
    ingredients: {
      hazard: [
        { name: 'Dani toplinskog stresa u sezoni uzgoja', why: 'Izravno uzrokuje gubitke prinosa kod usjeva osjetljivih na toplinu.' },
        { name: 'Ljetni deficit oborina', why: 'Pogoršava toplinski stres u istom kritičnom razdoblju rasta.' },
      ],
      exposure: [
        { name: 'Površina u monokulturnom plodoredu', why: 'Koncentrirani izbor usjeva koncentrira klimatski rizik.' },
        { name: 'Poljoprivredni prihod ovisan o jednom usjevu', why: 'Financijska izloženost odražava agronomsku izloženost.' },
      ],
      vulnerability: [
        { name: 'Udio malih gospodarstava', why: 'Mala gospodarstva imaju manji kapacitet podnijeti troškove prelaska na diverzifikaciju.' },
        { name: 'Pristup tržištima za druge usjeve', why: 'Diverzifikacija ima smisla samo ako postoji kupac za novi usjev.' },
      ],
      adaptation: [
        { name: 'Površina u diverzificiranom plodoredu', why: 'Prati usvajanje ključne prakse prilagodbe.' },
        { name: 'Gospodarstva s drugim prihodovnim usjevom', why: 'Izravnija mjera postignutog smanjenja rizika od same površine.' },
      ],
    },
    actions: [
      { name: 'Savjetodavna usluga za diverzifikaciju', type: 'Savjetovanje' },
      { name: 'Razvoj tržišta za druge usjeve', type: 'Tržište' },
      { name: 'Prijelazne subvencije za diverzifikaciju', type: 'Javna politika' },
    ],
    results: [
      { label: 'Površina u diverzificiranom plodoredu' },
      { label: 'Gospodarstva s drugim prihodovnim usjevom' },
      { label: 'Gubitak prinosa u godinama toplinskog stresa' },
    ],
    insight: {
      text: 'Diverzificirana gospodarstva sa savjetovanjem postigla su otprilike dvostruko poboljšanje stabilnosti prinosa u odnosu na gospodarstva koja su primala samo subvencije; pristup agronomskom savjetovanju čini se važnijim od iznosa subvencije.',
      uncertainty: 'Podaci o gubitku prinosa uspoređuju mali panel diverzificiranih gospodarstava s regionalnim prosjecima, bez odgovarajuće kontrolne skupine.',
    },
    related: [
      { action: 'Samo savjetodavna usluga', outcomeLabel: 'Površina u diverzificiranom plodoredu' },
      { action: 'Razvoj tržišta', outcomeLabel: 'Drugi prihodovni usjev' },
      { action: 'Prijelazne subvencije', outcomeLabel: 'Gubitak prinosa u godinama toplinskog stresa' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Obrađeno zemljište s pokrovnim usjevima',
    baselineNote: 'Valonija, 2024.',
    intro:
      'Sadržaj organske tvari u tlu opao je u posljednjim desetljećima na velikom dijelu poljoprivrednog zemljišta Valonije, smanjujući sposobnost tla da zadržava vodu i tijekom sušnih razdoblja i tijekom obilnih kiša.',
    ingredients: {
      hazard: [
        { name: 'Indeks intenziteta oborina', why: 'Određuje koliko vode tlo mora upiti u kratkom vremenskom razdoblju.' },
        { name: 'Uzastopni sušni dani', why: 'Definira sušnu komponentu izazova zadržavanja vode u tlu.' },
      ],
      exposure: [
        { name: 'Obrađeno zemljište s narušenom strukturom tla', why: 'Identificira tlo koje je najmanje sposobno ublažiti oba ekstrema.' },
        { name: 'Obrađene padine sklone eroziji', why: 'Pogoršava gubitak zadržavanja vode gubitkom plodnog tla.' },
      ],
      vulnerability: [
        { name: 'Organska tvar tla, najranjivija gospodarstva', why: 'Gospodarstva koja polaze od najsiromašnijih tla najbrže nakupljaju rizik.' },
        { name: 'Udio kontinuiranog oranja', why: 'Oranje je glavni pokretač trajne degradacije tla.' },
      ],
      adaptation: [
        { name: 'Pokrivenost pokrovnim usjevima', why: 'Prati praksu najizravnije povezanu s obnovom sposobnosti tla da zadržava vodu.' },
        { name: 'Površina sa smanjenom ili bez obrade tla', why: 'Mjeri usvajanje komplementarne prakse upravljanja tlom.' },
      ],
    },
    actions: [
      { name: 'Subvencija za pokrovne usjeve', type: 'Javna politika' },
      { name: 'Potpora prelasku na poljoprivredu bez oranja', type: 'Javna politika' },
      { name: 'Mreža za praćenje tla', type: 'Praćenje' },
    ],
    results: [
      { label: 'Obrađeno zemljište s pokrovnim usjevima' },
      { label: 'Organska tvar tla, praćena gospodarstva' },
      { label: 'Površinski otjecaj nakon obilnih kiša' },
    ],
    insight: {
      text: 'Smanjenje površinskog otjecaja postalo je mjerljivo tek u trećoj sezoni nakon uvođenja pokrovnih usjeva, kada se organska tvar vidljivo obnovila; korist slijedi promjenu prakse s kašnjenjem od otprilike dvije godine.',
      uncertainty: 'Organska tvar tla uzorkuje se godišnje na uzorku za praćenje od 400 gospodarstava; regionalni prosjeci ekstrapolirani su iz ovog uzorka.',
    },
    related: [
      { action: 'Subvencija za pokrovne usjeve', outcomeLabel: 'Pokrivenost pokrovnim usjevima' },
      { action: 'Prelazak na poljoprivredu bez oranja', outcomeLabel: 'Površinski otjecaj nakon obilnih kiša' },
      { action: 'Mreža za praćenje tla', outcomeLabel: 'Organska tvar tla' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Gospodarstva pokrivena klimatski indeksiranim osiguranjem',
    baselineNote: 'Apulija, 2024.',
    intro:
      'Stopa ugovaranja klimatski indeksiranog osiguranja usjeva u Apuliji ostaje niska unatoč rastućoj izloženosti i suši i kasnim mrazevima, ostavljajući mnoga gospodarstva financijski izloženima jednoj lošoj sezoni.',
    ingredients: {
      hazard: [
        { name: 'Pouzdanost sezonskih prognoza', why: 'Određuje koliko vremena unaprijed rano upozoravanje stvarno može ponuditi.' },
        { name: 'Učestalost kombiniranih epizoda topline i suše', why: 'Upravo ta kombinacija rizika za koju se osiguravajući proizvodi cijene.' },
      ],
      exposure: [
        { name: 'Neosigurana obrađena površina', why: 'Izravna mjera financijske izloženosti lošoj sezoni.' },
        { name: 'Gospodarstva bez pretplate na prognoze', why: 'Identificira gospodarstva izvan informacijskog kruga ranog upozoravanja.' },
      ],
      vulnerability: [
        { name: 'Omjer duga i prihoda gospodarstava', why: 'Određuje koliko jedna loša sezona može ugroziti održivost gospodarstva.' },
        { name: 'Udio malih gospodarstava', why: 'Mala gospodarstva općenito su najmanje sposobna samostalno se osigurati putem ušteđevine.' },
      ],
      adaptation: [
        { name: 'Stopa ugovaranja osiguranja', why: 'Prati usvajanje glavnog instrumenta financijske otpornosti.' },
        { name: 'Pretplatnici na sezonske prognoze', why: 'Mjeri doseg savjetodavne usluge ranog upozoravanja.' },
      ],
    },
    actions: [
      { name: 'Subvencija za klimatski indeksirano osiguranje', type: 'Javna politika' },
      { name: 'Savjetodavna usluga za sezonske prognoze', type: 'Rano upozoravanje' },
      { name: 'Program osvještavanja putem zadruga', type: 'Savjetovanje' },
    ],
    results: [
      { label: 'Stopa ugovaranja osiguranja' },
      { label: 'Pretplatnici na prognoze' },
      { label: 'Neosigurana obrađena površina' },
    ],
    insight: {
      text: 'Ugovaranje je raslo brže putem osvještavanja preko zadruga nego putem same subvencije; poljoprivrednici su bili spremniji ugovoriti osiguranje nakon što bi čuli za susjeda koji je primio naknadu.',
      uncertainty: 'Podatke o ugovaranju samostalno prijavljuju osiguravatelji; usporedbe između regija treba smatrati indikativnima, a ne preciznima.',
    },
    related: [
      { action: 'Savjetodavna usluga za prognoze', outcomeLabel: 'Pretplatnici na prognoze' },
      { action: 'Osvještavanje putem zadruga', outcomeLabel: 'Stopa ugovaranja osiguranja' },
      { action: 'Samo subvencija za osiguranje', outcomeLabel: 'Stopa ugovaranja osiguranja' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Šumska površina s visokom količinom goriva',
    baselineNote: "Provansa-Alpe-Azurna obala, 2024.",
    intro:
      'Desetljeća opadanja ispaše i šumskog gospodarenja ostavila su opsežna šumska područja u Provansi s gustom, kontinuiranom količinom goriva, omogućujući požarima da se brže šire i intenzivnije gore.',
    ingredients: {
      hazard: [
        { name: 'Meteorološki indeks rizika od požara', why: 'Kombinira temperaturu, vlažnost i vjetar u dnevnu standardnu mjeru opasnosti od požara.' },
        { name: 'Sadržaj vlage u gorivu', why: 'Izravan fizički čimbenik koliko se lako vegetacija zapali i vatra širi.' },
      ],
      exposure: [
        { name: 'Šumska površina na granici izgrađenih i divljih područja', why: 'Tamo gdje se gorivo i izgradnja preklapaju, posljedice izbijanja požara najveće su.' },
        { name: 'Neobrađena površina s visokom količinom goriva', why: 'Definira opseg preostalog zadatka smanjenja goriva.' },
      ],
      vulnerability: [
        { name: 'Stopa napuštanja zemljišta', why: 'Napušteno poljoprivredno zemljište glavni je pokretač nakupljanja goriva.' },
        { name: 'Zajednice s jednim putem pristupa', why: 'Ograničene rute za bijeg pogoršavaju posljedice brzog požara.' },
      ],
      adaptation: [
        { name: 'Duljina mreže protupožarnih pojaseva', why: 'Prati glavnu fizičku mjeru za usporavanje širenja požara.' },
        { name: 'Površina kontroliranog spaljivanja/ispaše', why: 'Mjeri aktivno smanjenje goriva izvan pasivnih pojaseva.' },
      ],
    },
    actions: [
      { name: 'Proširenje mreže protupožarnih pojaseva', type: 'Upravljanje zemljištem' },
      { name: 'Program kontrolirane ispaše', type: 'Upravljanje zemljištem' },
      { name: 'Pilot-projekt kontroliranog spaljivanja', type: 'Upravljanje zemljištem' },
    ],
    results: [
      { label: 'Šumska površina s visokom količinom goriva' },
      { label: 'Duljina mreže protupožarnih pojaseva' },
      { label: 'Površina kontrolirane ispaše' },
    ],
    insight: {
      text: 'Protupožarni pojasevi kombinirani s kontroliranom ispašom smanjili su količinu goriva otprilike 40% brže nego sami pojasevi, iako je rast površine ispaše usporio jer je najpristupačnije zemljište već uključeno.',
      uncertainty: 'Količina goriva procjenjuje se periodičnim LiDAR mjerenjima, otprilike svake dvije godine; godišnji razvoj interpolira se između datuma mjerenja.',
    },
    related: [
      { action: 'Program kontroliranog spaljivanja', outcomeLabel: 'Površina s visokom količinom goriva' },
      { action: 'Proširenje protupožarnih pojaseva', outcomeLabel: 'Duljina mreže pojaseva' },
      { action: 'Kontrolirana ispaša', outcomeLabel: 'Površina kontrolirane ispaše' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Prosječno vrijeme do prve intervencije',
    baselineNote: 'Visokorizična područja, Andaluzija, 2024.',
    intro:
      'Prosječno vrijeme odgovora u visokorizičnim područjima znatno je palo od puštanja u rad mreže za otkrivanje putem satelita i kamera, iako u najudaljenijim šumskim područjima i dalje postoje praznine u pokrivenosti.',
    ingredients: {
      hazard: [
        { name: 'Meteorološki indeks rizika od požara', why: 'Dani visoke opasnosti oni su u kojima je brzo otkrivanje najvažnije.' },
        { name: 'Povijesna gustoća žarišta požara', why: 'Identificira gdje ulaganje u otkrivanje ima najbolji očekivani povrat.' },
      ],
      exposure: [
        { name: 'Šumska površina bez pokrivenosti kamerama', why: 'Praznine u otkrivanju izravno se pretvaraju u sporiji odgovor.' },
        { name: 'Zajednice s vremenom odgovora iznad 20 minuta', why: 'Definira stanovništvo najizloženije sporoj prvoj intervenciji.' },
      ],
      vulnerability: [
        { name: 'Područja s jednim putem pristupa', why: 'Usporava i dolazak timova za otkrivanje i evakuaciju.' },
        { name: 'Zone odgovora ovisne o volonterima', why: 'Kapacitet odgovora niži je tamo gdje su profesionalni timovi udaljeniji.' },
      ],
      adaptation: [
        { name: 'Pokrivenost mreže za otkrivanje', why: 'Prati udio visokorizične šume pod aktivnim nadzorom.' },
        { name: 'Prosječno vrijeme do prve intervencije', why: 'Rezultat koji ulaganje u otkrivanje treba poboljšati.' },
      ],
    },
    actions: [
      { name: 'Mreža za otkrivanje putem satelita i kamera', type: 'Praćenje' },
      { name: 'Dodatna baza helikoptera za brzu intervenciju', type: 'Intervencija' },
      { name: 'Proširenje obuke volonterskih timova', type: 'Pripravnost' },
    ],
    results: [
      { label: 'Prosječno vrijeme do prve intervencije' },
      { label: 'Pokrivenost mreže za otkrivanje' },
      { label: 'Izgorjela površina po žarištu' },
    ],
    insight: {
      text: 'Izgorjela površina po žarištu najviše je pala u područjima koja su dobila i pokrivenost kamerama i bližu bazu helikoptera; samo otkrivanje bez bržeg sredstva intervencije u blizini pokazalo je manji učinak.',
      uncertainty: 'Izgorjela površina po žarištu osjetljiva je na godišnju meteorološku varijabilnost; višegodišnje izglađivanje smanjuje ovaj šum bez potpunog uklanjanja.',
    },
    related: [
      { action: 'Mreža za otkrivanje s kamerama', outcomeLabel: 'Pokrivenost otkrivanjem' },
      { action: 'Dodavanje baze helikoptera', outcomeLabel: 'Vrijeme do prve intervencije' },
      { action: 'Obuka volonterskih timova', outcomeLabel: 'Izgorjela površina po žarištu' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Kuće s očišćenom obrambenom zonom',
    baselineNote: 'Granica izgrađenih i divljih područja, Atika',
    intro:
      'Većina kuća na granici izgrađenih i divljih područja u Atici još uvijek nema očišćenu obrambenu zonu, a mnoge zajednice nikada nisu uvježbale rutu evakuacije.',
    ingredients: {
      hazard: [
        { name: 'Meteorološki indeks rizika od požara', why: 'Definira koliko se često javljaju uvjeti za koje zajednice moraju biti pripravne.' },
        { name: 'Udaljenost širenja iskri', why: 'Određuje koliko daleko od fronte požara kuća ostaje izložena.' },
      ],
      exposure: [
        { name: 'Kuće na granici izgrađenih i divljih područja', why: 'Stanovništvo koje ovaj slučaj prilagodbe konkretno želi zaštititi.' },
        { name: 'Zajednice s jednom rutom evakuacije', why: 'Koncentrira posljedice ako je ta ruta blokirana.' },
      ],
      vulnerability: [
        { name: 'Kućanstva bez plana za požar', why: 'Odsutnost plana najjači je prediktor odgođene evakuacije.' },
        { name: 'Stariji ili manje pokretni stanovnici', why: 'Sporija evakuacija pogoršava posljedice brzog požara.' },
      ],
      adaptation: [
        { name: 'Usklađenost s obrambenom zonom', why: 'Glavna mjera na razini kuće koja smanjuje rizik od paljenja iskrama.' },
        { name: 'Kućanstva s uvježbanim planom evakuacije', why: 'Prati pripravnost na razini zajednice, ne samo fizičku zonu.' },
      ],
    },
    actions: [
      { name: 'Program subvencioniranja i inspekcije obrambene zone', type: 'Javna politika' },
      { name: 'Vježbe evakuacije zajednice', type: 'Pripravnost' },
      { name: 'Mreža kontakt-osoba za požare na razini četvrti', type: 'Zajednica' },
    ],
    results: [
      { label: 'Usklađenost s obrambenom zonom' },
      { label: 'Kućanstva s planom evakuacije' },
      { label: 'Uništene građevine po događaju' },
    ],
    insight: {
      text: 'Četvrti s aktivnom kontakt-osobom za požare postigle su stopu usklađenosti za otprilike 50% veću od onih koje su se oslanjale samo na program subvencioniranja; pouzdan lokalni kontakt čini se važnijim od obveze inspekcije.',
      uncertainty:
        'Podaci o uništenim građevinama potječu iz malog broja događaja tijekom tri sezone i osjetljivi su na točno mjesto gdje su se ti požari dogodili.',
    },
    related: [
      { action: 'Mreža kontakt-osoba za požare', outcomeLabel: 'Usklađenost s obrambenom zonom' },
      { action: 'Vježbe evakuacije', outcomeLabel: 'Kućanstva s planom' },
      { action: 'Program subvencioniranja i inspekcije', outcomeLabel: 'Uništene građevine po događaju' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Obalna linija koja se povlači više od metra godišnje',
    baselineNote: 'Obala Zelanda, 2024.',
    intro:
      'Gotovo trećina otvorene obale Zelanda sada se povlači više od metra godišnje, dovodeći sve veći udio obalne infrastrukture u zaštitnu zonu erozije razgraničenu prije desetljeća.',
    ingredients: {
      hazard: [
        { name: 'Stopa povlačenja obalne linije', why: 'Izravna fizička mjera opasnosti od erozije.' },
        { name: 'Učestalost olujnih valova', why: 'Oluje pretvaraju postupnu eroziju u nagli gubitak.' },
      ],
      exposure: [
        { name: 'Imovina u zaštitnoj zoni erozije', why: 'Imovina i infrastruktura izložene riziku u predviđenoj zoni povlačenja.' },
        { name: 'Stanovništvo u niskim obalnim područjima', why: 'Stanovnici izloženi i eroziji i morskom poplavljivanju.' },
      ],
      vulnerability: [
        { name: 'Ovisnost o jednom putu pristupa', why: 'Obalne zajednice često imaju ograničene rute evakuacije i opskrbe.' },
        { name: 'Lokalno gospodarstvo ovisno o turizmu', why: 'Erozija ugrožava privlačnost plaža o kojima ovisi lokalno gospodarstvo.' },
      ],
      adaptation: [
        { name: 'Obujam nasipanja pijeska', why: 'Glavna mjera korištena za suzbijanje erozije na ovoj obali.' },
        { name: 'Obalna linija pod upravljanom zaštitnom zonom', why: 'Prati udio obalne linije s formalnim planom upravljanja erozijom.' },
      ],
    },
    actions: [
      { name: 'Program nasipanja pijeska', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Jačanje dina', type: 'Infrastruktura' },
      { name: 'Ažuriranje zoniranja obalne zaštitne zone', type: 'Javna politika' },
    ],
    results: [
      { label: 'Obalna linija koja se povlači preko 1 m/godišnje' },
      { label: 'Obalna linija pod upravljanom zaštitnom zonom' },
      { label: 'Imovina u zaštitnoj zoni erozije' },
    ],
    insight: {
      text: 'Segmenti koji su imali koristi i od nasipanja pijeska i od jačanja dina pokazuju stabilizaciju erozije, dok segmenti koji su samo nasipani nastavljaju se povlačiti, iako sporije.',
      uncertainty: 'Stope povlačenja mjere se godišnjim zračnim snimanjem; utjecaj oluje može privremeno iskriviti podatak za jednu godinu.',
    },
    related: [
      { action: 'Jačanje dina', outcomeLabel: 'Stopa povlačenja obalne linije' },
      { action: 'Ažuriranje zoniranja zaštitne zone', outcomeLabel: 'Obalna linija pod upravljanom zaštitnom zonom' },
      { action: 'Nasipanje pijeska', outcomeLabel: 'Imovina u zaštitnoj zoni erozije' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Obalna linija s dovoljnom zaštitom od morskog poplavljivanja',
    baselineNote: 'Obala Apulije, 2024.',
    intro:
      'Nešto više od polovice izgrađene obale Apulije sada ispunjava ažurirani regionalni standard zaštite od morskog poplavljivanja, nakon niza štetnih događaja obalnog poplavljivanja u posljednjem desetljeću.',
    ingredients: {
      hazard: [
        { name: 'Visina poplave, referentni događaj', why: 'Definira fizički prag za koji je projektirana obalna obrana.' },
        { name: 'Trend porasta razine mora', why: 'Stalno podiže referentnu razinu koju obrana mora nadmašiti.' },
      ],
      exposure: [
        { name: 'Imovina iza neadekvatne zaštite', why: 'Imovina i dalje izložena riziku unatoč postojećoj, ali nedovoljnoj zaštiti.' },
        { name: 'Kritična infrastruktura u zoni morskog poplavljivanja', why: 'Luke te električna i vodovodna mreža stvaraju posljedice koje nadilaze izravnu štetu.' },
      ],
      vulnerability: [
        { name: 'Zastarjele inženjerske obrambene građevine', why: 'Stariji nasipi često su projektirani prema nižem povijesnom standardu.' },
        { name: 'Mala preostala prirodna zaštitna zona', why: 'Gdje su dine ili vlažna područja nestali, inženjerska obrana sama nosi cijeli teret.' },
      ],
      adaptation: [
        { name: 'Obalna linija usklađena sa standardom zaštite', why: 'Glavni rezultat oko kojeg je izgrađen ovaj slučaj prilagodbe.' },
        { name: 'Duljina hibridne zaštite', why: 'Prati usvajanje kombiniranog inženjerskog i prirodnog pristupa, koji najbolje djeluje tijekom ekstremnih događaja.' },
      ],
    },
    actions: [
      { name: 'Jačanje nasipa', type: 'Infrastruktura' },
      { name: 'Obnova žive obale i vlažnog područja', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Modernizacija građevine protiv morskog poplavljivanja', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Obalna linija usklađena sa standardom poplavljivanja' },
      { label: 'Duljina hibridne zaštite' },
      { label: 'Imovina iza neadekvatne zaštite' },
    ],
    insight: {
      text: 'Hibridni segmenti bolje su izdržali tijekom događaja morskog poplavljivanja 2023. u usporedbi s čisto inženjerskim segmentima usporedive izloženosti, potvrđujući argument za kombiniranje obnove vlažnih područja s tvrdom infrastrukturom umjesto biranja jednog ili drugog.',
      uncertainty: 'Usporedba učinka temelji se na jednom olujnom događaju; potrebno je više događaja prije nego se hibridna prednost može smatrati statistički pouzdanom.',
    },
    related: [
      { action: 'Modernizacija obrambene građevine', outcomeLabel: 'Obalna linija usklađena sa standardom' },
      { action: 'Obnova vlažnog područja', outcomeLabel: 'Duljina hibridne zaštite' },
      { action: 'Jačanje nasipa', outcomeLabel: 'Imovina iza neadekvatne zaštite' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Kućanstva u zoni povlačenja vrlo visokog rizika',
    baselineNote: 'Obalni pojas delte Ebra, 2024.',
    intro:
      'Razgraničen segment obale delte Ebra sada je, prema scenariju porasta razine mora koji je regija usvojila, predviđen da bude ispod razine uobičajenih plima za 30 godina, pokrećući prvi formalni planirani proces upravljanog povlačenja te vrste u zemlji.',
    ingredients: {
      hazard: [
        { name: 'Predviđeni porast razine mora za 30 godina', why: 'Definira planski horizont i geografski opseg povlačenja.' },
        { name: 'Učestalost neugodnih poplava', why: 'Rani, opipljiv signal pomaka referentne razine u zoni povlačenja.' },
      ],
      exposure: [
        { name: 'Kućanstva u predviđenoj zoni povlačenja', why: 'Stanovništvo koje ovaj planski proces treba pratiti.' },
        { name: 'Javna infrastruktura u zoni povlačenja', why: 'Ceste, komunalne usluge i škole koje će također trebati preseliti ili staviti izvan uporabe.' },
      ],
      vulnerability: [
        { name: 'Vlasnici bez ušteđevine za preseljenje', why: 'Financijski kapacitet određuje je li povlačenje dobrovoljno ili prisilno.' },
        { name: 'Višegeneracijsko stanovanje', why: 'Najukorijenjenija kućanstva često se suočavaju s višim nefinancijskim troškovima preseljenja.' },
      ],
      adaptation: [
        { name: 'Kućanstva registrirana u programu preseljenja', why: 'Prati dobrovoljno usvajanje glavnog instrumenta politike.' },
        { name: 'Usvojeni plan korištenja zemljišta za oslobođeno obalno zemljište', why: 'Određuje slijedi li povlačenje jasna, planirana budućnost za to zemljište.' },
      ],
    },
    actions: [
      { name: 'Pokretanje planskog procesa upravljanog povlačenja', type: 'Javna politika' },
      { name: 'Dobrovoljni kompenzacijski program za preseljenje', type: 'Javna politika' },
      { name: 'Plan renaturalizacije oslobođenog zemljišta', type: 'Rješenje temeljeno na prirodi' },
    ],
    results: [
      { label: 'Registrirana kućanstva' },
      { label: 'Učestalost neugodnih poplava' },
      { label: 'Oslobođeno zemljište pod planom renaturalizacije' },
    ],
    insight: {
      text: 'Registracija stalno napreduje, ali ostaje znatno ispod udjela kućanstava koje prognoza identificira kao najugroženija; planeri primjećuju da je razina kompenzacije, više nego svijest o riziku, sada glavna kočnica bržem usvajanju.',
      uncertainty:
        'Ovo je prvi program upravljanog povlačenja te vrste u zemlji; usporedivi podaci o dugoročnim ishodima za preseljena kućanstva ostaju ograničeni.',
    },
    related: [
      { action: 'Zoniranje obalne zaštitne zone', outcomeLabel: 'Registrirana kućanstva' },
      { action: 'Renaturalizacija oslobođenog zemljišta', outcomeLabel: 'Zemljište pod planom renaturalizacije' },
      { action: 'Kompenzacijski program za preseljenje', outcomeLabel: 'Registrirana kućanstva' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Pokrivenost nepropusnim površinama',
    baselineNote: 'Metropolitanska jezgra Münchena, 2024.',
    intro:
      'Gradska jezgra Münchena ostaje snažno popločana, što ograničava i prirodnu odvodnju i pasivno hlađenje, upravo kada ljetni toplinski valovi i obilne kiše postaju sve češći.',
    ingredients: {
      hazard: [
        { name: 'Učestalost kombiniranih epizoda topline i naglih poplava', why: 'Gradovi se sada suočavaju s obje opasnosti u istoj sezoni, ponekad u istom tjednu.' },
        { name: 'Vršni protok oborinske vode', why: 'Definira opterećenje odvodnje koje zelena infrastruktura mora prihvatiti.' },
      ],
      exposure: [
        { name: 'Pokrivenost nepropusnim površinama', why: 'Izravan čimbenik i površinskog otjecanja i zadržavanja topline.' },
        { name: 'Stanovništvo u četvrtima s niskim udjelom zelenila', why: 'Identificira stanovnike bez kombiniranih koristi hlađenja i odvodnje.' },
      ],
      vulnerability: [
        { name: 'Četvrti ispod praga zelenih površina', why: 'Signalizira gdje je jaz kvalitete života i otpornosti najveći.' },
        { name: 'Zone s rizikom prelijevanja jedinstvene kanalizacije', why: 'Starije mreže odvodnje pogoršavaju izloženost otjecanju.' },
      ],
      adaptation: [
        { name: 'Površina zelene infrastrukture', why: 'Prati kombiniranu površinu parkova, zelenih krovova i zelenih jaraka.' },
        { name: 'Pretvorba u propusne površine', why: 'Mjeri izravno smanjenje nepropusne površine koja uzrokuje obje opasnosti.' },
      ],
    },
    actions: [
      { name: 'Obveza zelenog krova za novu gradnju', type: 'Regulacija' },
      { name: 'Program zelenih jaraka', type: 'Rješenje temeljeno na prirodi' },
      { name: 'Obnova s propusnom površinom', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Pokrivenost nepropusnim površinama' },
      { label: 'Površina zelene infrastrukture' },
      { label: 'Vršni protok oborinske vode' },
    ],
    insight: {
      text: 'Smanjenje površinskog otjecanja koncentriralo se u četvrtima koje su kombinirale zelene jarke s propusnom površinom; sami zeleni krovovi, iako korisni za hlađenje, pokazali su manji učinak na odvodnju.',
      uncertainty: 'Podaci o otjecanju modelirani su na temelju hidrološke simulacije kalibrirane na podskupu praćenih točaka ispuštanja, a ne mjereni u cijelom gradu.',
    },
    related: [
      { action: 'Program zelenih jaraka', outcomeLabel: 'Vršni protok oborinske vode' },
      { action: 'Obnova s propusnom površinom', outcomeLabel: 'Pokrivenost nepropusnim površinama' },
      { action: 'Obveza zelenog krova', outcomeLabel: 'Površina zelene infrastrukture' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Transformatorske stanice u zoni rizika od poplava',
    baselineNote: 'Metropolitanska mreža Soluna, 2024.',
    intro:
      'Značajan dio transformatorskih stanica i crpnih postaja Soluna nalazi se u kartiranim zonama rizika od poplava, stvarajući kombinirani put kvara u kojem poplava može istovremeno prekinuti opskrbu strujom i vodom.',
    ingredients: {
      hazard: [
        { name: 'Podudaranje kombiniranih opasnosti', why: 'Specifičan rizik je istovremeni kvar dva sustava, a ne jednog ili drugog zasebno.' },
        { name: 'Učestalost ekstremnog vjetra i poplava', why: 'Dvije vrste opasnosti najvjerojatnije će istovremeno poremetiti infrastrukturu.' },
      ],
      exposure: [
        { name: 'Kritični objekti u zoni opasnosti', why: 'Transformatorske stanice, crpne postaje i skladišta smješteni u kartiranim rizičnim zonama.' },
        { name: 'Stanovništvo koje opslužuju objekti s jednom točkom kvara', why: 'Pokazuje koliko stanovnika ovisi o infrastrukturi bez redundancije.' },
      ],
      vulnerability: [
        { name: 'Objekti bez rezervnog napajanja', why: 'Određuje pretvara li se pojedinačni kvar u širi prekid usluge.' },
        { name: 'Udio zastarjele infrastrukture', why: 'Stariji objekti općenito su manje otporni na kombinirano opterećenje.' },
      ],
      adaptation: [
        { name: 'Ojačani ili premješteni kritični objekti', why: 'Izravna mjera smanjene izloženosti za objekte s najvećim posljedicama.' },
        { name: 'Objekti s rezervnim napajanjem ili redundancijom', why: 'Prati mjeru koja ograničava opseg kaskadnog kvara.' },
      ],
    },
    actions: [
      { name: 'Program zaštite od poplava za transformatorske stanice', type: 'Infrastruktura' },
      { name: 'Rezervno napajanje, crpne postaje', type: 'Infrastruktura' },
      { name: 'Premještanje kritičnih objekata, 2 objekta', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Transformatorske stanice u zoni rizika od poplava' },
      { label: 'Objekti s rezervnim napajanjem' },
      { label: 'Događaji kombiniranog kvara godišnje' },
    ],
    insight: {
      text: 'Instalacija rezervnog napajanja donijela je najbrže smanjenje događaja kombiniranog kvara; zaštita od poplava za pojedinačne transformatorske stanice traje dulje i provodi se kroz višegodišnji program.',
      uncertainty: 'Broj događaja kombiniranog kvara potječe iz evidencija incidenata operatera, koji mogu podcijeniti kratke, samostalno riješene prekide.',
    },
    related: [
      { action: 'Zaštita od poplava za transformatorske stanice', outcomeLabel: 'Transformatorske stanice u rizičnoj zoni' },
      { action: 'Instalacija rezervnog napajanja', outcomeLabel: 'Objekti s rezervnim napajanjem' },
      { action: 'Premještanje kritičnih objekata', outcomeLabel: 'Događaji kombiniranog kvara' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Odjeli sa zajedničkim registrom klimatskog rizika',
    baselineNote: 'Metropolitansko područje Lyona, 2024.',
    intro:
      'Informacije o klimatskom riziku u metropolitanskom području Lyona povijesno su se čuvale odvojeno u odjelima za promet, vodu, zdravstvo i urbanističko planiranje, što je usporavalo koordinirani odgovor na kombinirane događaje.',
    ingredients: {
      hazard: [
        { name: 'Učestalost događaja s višestrukim rizicima', why: 'Nedostaci u upravljanju najvažniji su kada nekoliko odjela mora istovremeno reagirati.' },
        { name: 'Međuodjelno vrijeme odgovora, testirano vježbom', why: 'Izravna mjera stvarne kvalitete koordinacije trenutne strukture upravljanja.' },
      ],
      exposure: [
        { name: 'Stanovništvo koje opslužuju nekoordinirane zone odgovora', why: 'Tamo gdje se administrativne granice ne poklapaju s geografijom kombiniranog događaja.' },
        { name: 'Odjeli bez zajedničkih podataka o riziku', why: 'Definira opseg jaza koordinacije koji ovaj slučaj prilagodbe rješava.' },
      ],
      vulnerability: [
        { name: 'Preklapajuće rizične zone između granica odjela', why: 'Objašnjava zašto planiranje jednog odjela ne obuhvaća kombinirani rizik.' },
        { name: 'Odsutnost zajedničkog protokola operativnog zapovijedanja', why: 'Precizan i popravljiv jaz u upravljanju, a ne opći problem kapaciteta.' },
      ],
      adaptation: [
        { name: 'Odjeli sa zajedničkim registrom klimatskog rizika', why: 'Središnja strukturna mjera integriranog upravljanja.' },
        { name: 'Provedene zajedničke vježbe odgovora na višestruke rizike', why: 'Prati pretvaraju li se zajednički podaci doista u uvježbanu koordinaciju.' },
      ],
    },
    actions: [
      { name: 'Zajednička platforma podataka o klimatskom riziku', type: 'Upravljanje' },
      { name: 'Usvajanje zajedničkog protokola operativnog zapovijedanja', type: 'Upravljanje' },
      { name: 'Međuodjelna vježba odgovora', type: 'Pripravnost' },
    ],
    results: [
      { label: 'Odjeli sa zajedničkim registrom rizika' },
      { label: 'Međuodjelno vrijeme odgovora, vježbe' },
      { label: 'Provedene zajedničke vježbe godišnje' },
    ],
    insight: {
      text: 'Vremena odgovora testirana vježbama najviše su se poboljšala nakon usvajanja zajedničkog protokola zapovijedanja, ne samo dijeljenjem podataka; doista uvježbana koordinacija bila je važnija od samih zajedničkih pregleda.',
      uncertainty: 'Podaci o vremenu odgovora potječu iz planiranih vježbi, koje možda ne odražavaju u potpunosti koordinaciju pod pritiskom stvarnog događaja.',
    },
    related: [
      { action: 'Zajednička platforma rizičnih podataka', outcomeLabel: 'Odjeli sa zajedničkim registrom' },
      { action: 'Zajedničke vježbe odgovora', outcomeLabel: 'Vrijeme odgovora, vježbe' },
      { action: 'Protokol operativnog zapovijedanja', outcomeLabel: 'Vrijeme odgovora, vježbe' },
    ],
  },
}
