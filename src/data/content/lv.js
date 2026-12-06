// Latvian content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'Eiropas upju baseinos un piekrastes pilsētās arvien biežāki ekstremāli nokrišņi un jūras līmeņa celšanās virza plūdu risku pāri vēsturiskajām normām. Šie pielāgošanās gadījumi aptver galvenos pielāgošanās ceļus: cilvēku un īpašuma aizsardzību, kopienu sagatavošanu reaģēšanai, dabisko buferzonu atjaunošanu un pilsētu izmantoto drenāžas sistēmu modernizāciju.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Iedzīvotāju pakļautības plūdiem samazināšana',
        goal: 'Samazināt plūdu riskam pakļauto cilvēku un īpašuma skaitu.',
        tags: ['Pakļautība', 'Zemes izmantošana'],
      },
      'improve-flood-preparedness': {
        title: 'Gatavības plūdiem uzlabošana',
        goal: 'Uzlabot agro brīdināšanu un ārkārtas situāciju gatavību.',
        tags: ['Gatavība', 'Agrā brīdināšana'],
      },
      'nature-based-flood-protection': {
        title: 'Uz dabu balstītas plūdu aizsardzības stiprināšana',
        goal: 'Izmantot ekosistēmu atjaunošanu plūdu ietekmes mazināšanai.',
        tags: ['Pielāgošanās', 'Uz dabu balstīti risinājumi'],
      },
      'improve-urban-drainage': {
        title: 'Pilsētas drenāžas uzlabošana',
        goal: 'Samazināt pēkšņu plūdu ietekmi pilsētā.',
        tags: ['Infrastruktūra', 'Pilsētvide'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Karstuma viļņi Dienvideiropā un Centrāleiropā kļūst arvien garāki un intensīvāki, noslogojot gan sabiedrības veselības sistēmas, gan pilsētu infrastruktūru, kas projektēta vēsākam klimatam. Šie pielāgošanās gadījumi risina pakļautību pilsētās, neaizsargāto iedzīvotāju aizsardzību un ēku termisko efektivitāti.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Karstuma pakļautības samazināšana pilsētā',
        goal: 'Samazināt gaisa un virsmu temperatūru blīvi apbūvētās pilsētas teritorijās.',
        tags: ['Pakļautība', 'Pilsētas zaļā infrastruktūra'],
      },
      'protect-vulnerable-heat': {
        title: 'Neaizsargāto grupu aizsardzība karstuma viļņu laikā',
        goal: 'Uzlabot agro brīdināšanu un ārkārtas reaģēšanu apdraudētajiem iedzīvotājiem.',
        tags: ['Gatavība', 'Sabiedrības veselība'],
      },
      'building-thermal-resilience': {
        title: 'Ēku termiskās noturības uzlabošana',
        goal: 'Samazināt iekštelpu karstuma pakļautību ar renovāciju un projektēšanas standartiem.',
        tags: ['Pielāgošanās', 'Ēkas'],
      },
    },
  },
  drought: {
    intro:
      'Samazināti nokrišņi un pieaugošas apūdeņošanas vajadzības noslogo Vidusjūras reģiona ūdens resursus. Šie pielāgošanās gadījumi aptver ūdens patēriņa samazināšanu, lauksaimniecības produkcijas aizsardzību sausos gados un nekonvencionālu ūdens avotu attīstību.',
    recipes: {
      'water-use-efficiency': {
        title: 'Ūdens izmantošanas efektivitātes uzlabošana',
        goal: 'Samazināt nelauksaimniecisko ūdens patēriņu un tīkla zudumus.',
        tags: ['Pielāgošanās', 'Ūdensapgāde'],
      },
      'agricultural-drought-resilience': {
        title: 'Lauksaimniecības sausuma noturības stiprināšana',
        goal: 'Saglabāt lauksaimniecības produkciju sausos gados.',
        tags: ['Pielāgošanās', 'Lauksaimniecība'],
      },
      'increase-water-reuse': {
        title: 'Ūdens atkārtotas izmantošanas palielināšana',
        goal: 'Attīstīt nekonvencionālus ūdens avotus, lai samazinātu atkarību no lietus.',
        tags: ['Pielāgošanās', 'Ūdensapgāde'],
      },
    },
  },
  agriculture: {
    intro:
      'Mainīgie nokrišņu modeļi, karstuma stress un jauni kaitēkļu spiedieni maina, ko un kā zemnieki var audzēt. Šie pielāgošanās gadījumi aptver kultūraugu dažādošanu, kopīgu augsnes un ūdens pārvaldību, kā arī drošības tīklu stiprināšanu, kas palīdz saimniecībām pārvarēt sliktu sezonu.',
    recipes: {
      'diversify-crops': {
        title: 'Kultūraugu dažādošana klimatiskās noturības dēļ',
        goal: 'Samazināt klimatisko risku, ka atkarība no viena kultūrauga tiek mazināta ar dažādošanu.',
        tags: ['Pielāgošanās', 'Audzēšanas plānošana'],
      },
      'soil-water-management': {
        title: 'Augsnes un ūdens pārvaldības uzlabošana',
        goal: 'Stiprināt augsnes noturību, lai mazinātu gan sausumu, gan spēcīgu lietu.',
        tags: ['Pielāgošanās', 'Augsnes veselība'],
      },
      'farmer-early-warning-insurance': {
        title: 'Agrās brīdināšanas un apdrošināšanas stiprināšana lauksaimniekiem',
        goal: 'Palīdzēt saimniecībām paredzēt un finansiāli pārvaldīt sliktu sezonu.',
        tags: ['Gatavība', 'Riska pārnese'],
      },
    },
  },
  wildfire: {
    intro:
      'Garāki sausuma periodi un lielāka degošā materiāla uzkrāšanās pagarina meža ugunsgrēku risku Dienvideiropā tālu pāri tradicionālajam vasaras maksimumam. Šie pielāgošanās gadījumi risina degvielas slodzes samazināšanu, atklāšanas un reaģēšanas uzlabošanu, kā arī to kopienu gatavību, kas dzīvo apbūvēto un savvaļas teritoriju robežzonā.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Meža ugunsgrēku degvielas slodzes samazināšana',
        goal: 'Samazināt degošas veģetācijas apjomu un nepārtrauktību augsta riska teritorijās.',
        tags: ['Riska samazināšana', 'Zemes apsaimniekošana'],
      },
      'wildfire-detection-response': {
        title: 'Agrās meža ugunsgrēku atklāšanas un reaģēšanas uzlabošana',
        goal: 'Samazināt ugunsgrēka izplatīšanos ar ātrāku atklāšanu un pirmo reaģēšanu.',
        tags: ['Gatavība', 'Agrā brīdināšana'],
      },
      'community-wildfire-preparedness': {
        title: 'Kopienu gatavības meža ugunsgrēkiem stiprināšana',
        goal: 'Stiprināt apdraudēto kopienu spēju sagatavoties ugunsgrēkiem un tos pārdzīvot.',
        tags: ['Gatavība', 'Kopiena'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Jūras līmeņa celšanās, vētras viļņi un piekrastes erozija satiekas Eiropas zemajos piekrastes apgabalos. Šie pielāgošanās gadījumi aptver erozijas pakļautības samazināšanu, piekrastes aizsardzības stiprināšanu un teritoriju plānošanu, kur atkāpšanās ir noturīgākais ilgtermiņa risinājums.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Piekrastes erozijas pakļautības samazināšana',
        goal: 'Ierobežot būvniecību un īpašuma pakļautību aktīvi erodējošos piekrastes apgabalos.',
        tags: ['Pakļautība', 'Zemes izmantošana'],
      },
      'strengthen-coastal-defences': {
        title: 'Piekrastes aizsardzības stiprināšana',
        goal: 'Apvienot inženiertehniskus un uz dabu balstītus pasākumus, lai samazinātu vētras viļņu ietekmi.',
        tags: ['Pielāgošanās', 'Piekrastes aizsardzība'],
      },
      'managed-retreat-planning': {
        title: 'Vadītas atkāpšanās un pārcelšanas plānošanas atbalstīšana',
        goal: 'Plānot un atbalstīt visvairāk apdraudēto piekrastes teritoriju pārcelšanu.',
        tags: ['Pielāgošanās', 'Plānošana'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Pilsētas koncentrē pakļautību gandrīz visiem klimata apdraudējumiem vienlaikus: karstumam, plūdiem un spiedienam uz infrastruktūru, kas nav projektēta mūsdienu galējībām. Šie pielāgošanās gadījumi izmanto starpnozaru pieeju: pilsētas struktūras apzaļumošanu, kritiskās infrastruktūras stiprināšanu un risku pārvaldību starp departamentiem, kas pārāk bieži darbojas izolēti.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Pilsētas zaļās infrastruktūras paplašināšana',
        goal: 'Paplašināt zaļo infrastruktūru, lai tā vienlaikus nodrošinātu dzesēšanu, drenāžu un dzīves kvalitāti.',
        tags: ['Pielāgošanās', 'Pilsētas zaļā infrastruktūra'],
      },
      'critical-infrastructure-resilience': {
        title: 'Kritiskās infrastruktūras noturības stiprināšana',
        goal: 'Stiprināt elektrības, ūdens un transporta tīklus pret kombinētu klimatisko stresu.',
        tags: ['Pielāgošanās', 'Infrastruktūra'],
      },
      'integrated-urban-risk-governance': {
        title: 'Integrētas pilsētas riska pārvaldības uzlabošana',
        goal: 'Koordinēt klimatiskā riska pārvaldību starp pilsētas departamentiem un iestādēm.',
        tags: ['Pārvaldība', 'Gatavība'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Cilvēki augsta plūdu riska teritorijās',
    baselineNote: 'Ebro deltas baseins, 2024',
    intro:
      'Pakļautība plūdiem Ebro deltas baseinā pēdējā desmitgadē ir pieaugusi, jo apbūve applūstošajās teritorijās virzījusies straujāk nekā aizsardzības pasākumi. Aptuveni katrs sestais iedzīvotājs tagad dzīvo teritorijā ar vismaz 1% gada plūdu iespējamību.',
    ingredients: {
      hazard: [
        { name: 'Ekstremāli nokrišņi', why: 'Nosaka, cik bieži lietus pārsniedz drenāžas un upes kapacitāti.' },
        { name: 'Plūdu biežums', why: 'Seko līdzi, cik bieži tagad tiek pārsniegta reizi simts gados sastopamā robeža.' },
      ],
      exposure: [
        { name: 'Pakļautie iedzīvotāji', why: 'Saskaita iedzīvotājus modelētajās plūdu zonās.' },
        { name: 'Pakļautais īpašums', why: 'Novērtē ēkas un infrastruktūru tajās pašās teritorijās.' },
      ],
      vulnerability: [
        { name: 'Neaizsargātie iedzīvotāji', why: 'Norāda iedzīvotājus ar zemāku evakuācijas vai atgūšanās spēju.' },
        { name: 'Sociālekonomiskie faktori', why: 'Izskaidro, kāpēc tie paši plūdi smagāk skar noteiktas mājsaimniecības.' },
      ],
      adaptation: [
        { name: 'Aizsargātie iedzīvotāji', why: 'Saskaita iedzīvotājus aiz funkcionējošas plūdu aizsardzības.' },
        { name: 'Plūdu aizsardzības pārklājums', why: 'Pakļautās teritorijas daļa ar inženiertehnisku vai uz dabu balstītu buferi.' },
      ],
    },
    actions: [
      { name: 'Applūstošo teritoriju zonējuma reforma', type: 'Publiskā politika' },
      { name: '340 augsta riska īpašumu izpirkšana', type: 'Zemes izmantošana' },
      { name: 'Applūstošās teritorijas atjaunošana, lejasEbro', type: 'Uz dabu balstīts risinājums' },
      { name: 'Pārcelšanas stimulu programma', type: 'Publiskā politika' },
    ],
    results: [
      { label: 'Pakļautie iedzīvotāji' },
      { label: 'Pakļautais īpašums (relatīvi)' },
      { label: 'Aizsargātie iedzīvotāji' },
    ],
    insight: {
      text: 'Pakļautība visstraujāk samazinājās divās pašvaldībās, kas zonējuma reformu apvienoja ar izpirkšanu, nevis paļāvās tikai uz pārcelšanas stimuliem. LejasEbro atjaunošanas projekts izskaidro aptuveni trešdaļu no samazinājuma.',
      uncertainty:
        'Pakļautības aplēses balstās uz 2024. gada ēku reģistra atjaunināšanu; dati pirms 2021. gada ir modelēti no vecākiem kadastra datiem un satur lielāku nenoteiktību.',
    },
    related: [
      { action: 'Izpirkšana un applūstošās teritorijas atkalsavienošana', outcomeLabel: 'Pakļautie iedzīvotāji' },
      { action: 'Tikai zonējuma reforma', outcomeLabel: 'Pakļautie iedzīvotāji' },
      { action: 'Izpirkšana un dambja atkāpšana', outcomeLabel: 'Pakļautais īpašums' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Iedzīvotāji, kurus aptver plūdu brīdinājumi',
    baselineNote: 'Luāras baseins, 2024',
    intro:
      'Brīdināšanas laiks Luāras baseinā vēsturiski bijis pārāk īss mājsaimniecībām bez sava evakuācijas plāna. Baseinā, kur zibens plūdi var izveidoties mazāk nekā sešās stundās, notiek reģionāla agrās brīdināšanas modernizācija.',
    ingredients: {
      hazard: [
        { name: 'Zibens plūdu biežums', why: 'Tieši šiem pēkšņajiem notikumiem agrajai brīdināšanai jāiegūst laiks.' },
        { name: 'Upes līmeņa celšanās ātrums', why: 'Fiziskais signāls, kas aktivizē brīdinājumu pirms plūdu kulminācijas.' },
      ],
      exposure: [
        { name: 'Iedzīvotāji brīdināšanas baseinā', why: 'Nosaka, cik daudz iedzīvotāju varētu ietekmēt ātrāks brīdinājums.' },
        { name: 'Mājsaimniecības bez sava plūdu plāna', why: 'Brīdinājums ir noderīgs tikai tad, ja tam seko jau apgūta rīcība.' },
      ],
      vulnerability: [
        { name: 'Iedzīvotāji, kas nav reģistrēti mobilajiem brīdinājumiem', why: 'Galvenais kanāls, ko tagad izmanto agrās brīdināšanas nogādāšanai.' },
        { name: 'Mājsaimniecības ar ierobežotu mobilitāti', why: 'Evakuācija aizņem vairāk laika, tāpēc šīs mājsaimniecības jābrīdina pirmās.' },
      ],
      adaptation: [
        { name: 'Iedzīvotāji, kurus aptver plūdu brīdinājumi', why: 'Seko līdzi pašas agrās brīdināšanas sistēmas pārklājumam.' },
        { name: 'Mājsaimniecības ar apgūtu plūdu plānu', why: 'Mēra, vai pārklājums patiešām pārvēršas gatavībā.' },
      ],
    },
    actions: [
      { name: 'Mērstaciju tīkla modernizācija', type: 'Uzraudzība' },
      { name: 'Mobilo brīdinājumu reģistrācijas kampaņa', type: 'Agrā brīdināšana' },
      { name: 'Mājsaimniecību informēšana par plūdu plānu', type: 'Gatavība' },
    ],
    results: [
      { label: 'Iedzīvotāji, kurus aptver brīdinājumi' },
      { label: 'Mājsaimniecības ar plūdu plānu' },
      { label: 'Vidējais brīdināšanas laiks' },
    ],
    insight: {
      text: 'Mājsaimniecībām, kas reģistrētas mobilajiem brīdinājumiem, bija aptuveni trīs reizes lielāka iespējamība izveidot arī plūdu plānu; abi pasākumi savstarpēji pastiprinājās, nevis tika pieņemti neatkarīgi.',
      uncertainty:
        'Brīdināšanas laiki iegūti no mērīšanas-brīdināšanas sistēmas žurnāliem; mājsaimniecību faktiskais reaģēšanas laiks nav neatkarīgi pārbaudīts laukā.',
    },
    related: [
      { action: 'Mērstaciju tīkls + mobilais brīdinājums', outcomeLabel: 'Brīdinājumu pārklājums' },
      { action: 'Tikai mājsaimniecību informēšana', outcomeLabel: 'Mājsaimniecības ar plānu' },
      { action: 'Stacijas + informēšana kombinēti', outcomeLabel: 'Brīdināšanas laiks' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Applūstošā teritorija aktīvā atjaunošanā',
    baselineNote: 'Venēcijas zemiene, 2024',
    intro:
      'Gadu desmitiem ilga dambju būvniecība atgriezusi lielu daļu Venēcijas zemienes no tās vēsturiskās applūstošās teritorijas, likvidējot dabisko ūdens aizturi, kas iepriekš mazināja plūdu kulminācijas, pirms tās sasniedza pilsētas teritorijas pakritenē.',
    ingredients: {
      hazard: [
        { name: 'Upes maksimālā caurplūde', why: 'Caurplūde, kas dambjiem un applūstošajām teritorijām jāuzņem kopā.' },
        { name: 'Plūdu biežums', why: 'Biežāki maksimumi saīsina laiku starp atjaunošanu un ieguvumu.' },
      ],
      exposure: [
        { name: 'Pakļautie iedzīvotāji pakritenē', why: 'Iedzīvotāji, kurus atjaunošana augšpus galu galā aizsargātu.' },
        { name: 'Atgrieztā vēsturiskā applūstošā teritorija', why: 'Nosaka, cik daudz aiztures kapacitātes vēl var atjaunot.' },
      ],
      vulnerability: [
        { name: 'Dambju vecums un stāvoklis', why: 'Vecāki, pasliktinājušies dambji ir mazāk uzticami ekstrēma notikuma laikā.' },
        { name: 'Bufera mitrāju zudums', why: 'Izskaidro, kāpēc plūdu kulminācijas tagad sasniedz pakriteni ātrāk nekā iepriekš.' },
      ],
      adaptation: [
        { name: 'Atkalsavienotā applūstošā teritorija', why: 'Tieša atjaunotās dabiskās aiztures kapacitātes mērvienība.' },
        { name: 'Maksimālās caurplūdes mazināšana', why: 'Rezultāts, kas atjaunošanai patiešām jāsasniedz pakritenē.' },
      ],
    },
    actions: [
      { name: 'Dambja atkāpšana, augšas Adiges pieteka', type: 'Uz dabu balstīts risinājums' },
      { name: 'Mitrāju atkalsavienošanas pilotprojekts', type: 'Uz dabu balstīts risinājums' },
      { name: 'Zemes iegāde applūstošajā teritorijā', type: 'Zemes izmantošana' },
    ],
    results: [
      { label: 'Atkalsavienotā applūstošā teritorija' },
      { label: 'Maksimālās caurplūdes mazināšana' },
      { label: 'Plūdu zaudējumi pakritenē (relatīvi)' },
    ],
    insight: {
      text: 'Maksimālās caurplūdes mazināšana kļuva izmērāma tikai pēc otrās atjaunošanas vietas nodošanas ekspluatācijā; viens atkalsavienots posms nebija pietiekams, lai radītu redzamu efektu pakritenē.',
      uncertainty:
        'Mazināšana ir modelēta, pamatojoties uz hidraulisko simulāciju, kas validēta uz diviem izmērītiem notikumiem; tā vēl nav pārbaudīta pret ļoti ekstrēmiem plūdiem.',
    },
    related: [
      { action: 'Applūstošās teritorijas atjaunošana', outcomeLabel: 'Pakļautie iedzīvotāji' },
      { action: 'Mitrāju atkalsavienošana', outcomeLabel: 'Maksimālās caurplūdes mazināšana' },
      { action: 'Vadīta applūstošās teritorijas izpirkšana', outcomeLabel: 'Atkalsavienotā applūstošā teritorija' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Drenāžas tīkls virs projektētās kapacitātes',
    baselineNote: 'Valonijas pilsētu centri, 2024',
    intro:
      'Valonijas vecāko pilsētu centru lietus ūdens tīkli tika projektēti nokrišņu intensitātei, ko tagad regulāri pārsniedz īsas, intensīvas vasaras vētras, izraisot pēkšņus plūdus pat tur, kur upju līmeņi paliek dziļi zem krastiem.',
    ingredients: {
      hazard: [
        { name: 'Īstermiņa nokrišņu intensitāte', why: 'Tieši šī bīstamība, kurai projektēta pilsētas drenāžas kapacitāte.' },
        { name: 'Vienotās kanalizācijas pārplūdes biežums', why: 'Tiešs signāls, ka pašreizējā tīkla kapacitāte ir pārsniegta.' },
      ],
      exposure: [
        { name: 'Iedzīvotāji pēkšņu plūdu zonā', why: 'Riskam pakļauti iedzīvotāji pat tur, kur upju plūdu kartes nerāda pakļautību.' },
        { name: 'Pakļautā pazemes infrastruktūra', why: 'Transporta un komunālo pakalpojumu tīkli, kas ir īpaši neaizsargāti pret pēkšņiem plūdiem.' },
      ],
      vulnerability: [
        { name: 'Tīkla posmi virs kapacitātes', why: 'Precīzi identificē, kur modernizācija ir visneatliekamākā.' },
        { name: 'Necaurlaidīgu virsmu īpatsvars', why: 'Nosaka, cik daudz lietus faktiski sasniedz drenāžas tīklu.' },
      ],
      adaptation: [
        { name: 'Modernizētā tīkla garums', why: 'Seko līdzi tiešam drenāžas tīkla kapacitātes paplašinājumam.' },
        { name: 'Uz dabu balstītas lietus ūdens apsaimniekošanas pārklājums', why: 'Mēra papildinošu, uz dabu balstītu ceļu uz to pašu rezultātu.' },
      ],
    },
    actions: [
      { name: 'Kanalizācijas tīkla kapacitātes paplašināšana', type: 'Infrastruktūra' },
      { name: 'Renovācija ar uz dabu balstītu lietus ūdens apsaimniekošanu', type: 'Uz dabu balstīts risinājums' },
      { name: 'Tīkla uzraudzība reāllaikā', type: 'Uzraudzība' },
    ],
    results: [
      { label: 'Tīkls virs projektētās kapacitātes' },
      { label: 'Uz dabu balstītas apsaimniekošanas pārklājums' },
      { label: 'Pēkšņu plūdu gadījumi gadā' },
    ],
    insight: {
      text: 'Gadījumu skaita samazinājums bija vislielākais baseinos, kas apvienoja kapacitātes paplašināšanu ar uz dabu balstītu renovāciju; pati par sevi kapacitātes paplašināšana palēnināja gadījumu pieaugumu, bet vēl to nav mainījusi.',
      uncertainty: 'Gadījumu skaits iegūts no pašvaldību ziņojumiem, kas, iespējams, nenovērtē mazākus, nepaziņotus pēkšņus plūdus.',
    },
    related: [
      { action: 'Uz dabu balstīta renovācijas programma', outcomeLabel: 'Pēkšņu plūdu gadījumi' },
      { action: 'Tīkla kapacitātes paplašināšana', outcomeLabel: 'Tīkls virs kapacitātes' },
      { action: 'Kombinēta paplašināšana', outcomeLabel: 'Pēkšņu plūdu gadījumi' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dienas virs 35°C gadā',
    baselineNote: 'Atēnu metropoles teritorija, vidēji 2015.-2024. gadā',
    intro:
      'Vasaras dienu skaits ar temperatūru virs 35°C Atēnu ieplakā kopš 90. gadiem ir gandrīz dubultojies, koncentrējoties rajonos ar vismazāko koku vainagu pārklājumu un visvairāk betona virsmu.',
    ingredients: {
      hazard: [
        { name: 'Karstuma viļņu biežums', why: 'Saskaita secīgus karstuma epizodes virs vietējā sliekšņa.' },
        { name: 'Maksimālās temperatūras anomālija', why: 'Mēra, cik ļoti temperatūras galējības tagad atšķiras no vēsturiskās atskaites vērtības.' },
      ],
      exposure: [
        { name: 'Iedzīvotāji pilsētas siltuma salā', why: 'Identificē visSiltāko apbūvēto rajonu iedzīvotājus.' },
        { name: 'Pakļautie āra darbinieki', why: 'Norāda profesionālo pakļautību karstumam kā atsevišķu risku.' },
      ],
      vulnerability: [
        { name: 'Vecāku iedzīvotāju īpatsvars', why: 'Vecums ir spēcīgākais ar karstumu saistītā mirstības riska prognozētājs.' },
        { name: 'Zaļās zonas uz iedzīvotāju', why: 'Zems koku vainagu pārklājums un maz parku likvidē rajona galveno pasīvo dzesēšanu.' },
      ],
      adaptation: [
        { name: 'Koku vainagu pārklājums', why: 'Seko līdzi visefektīvākajai iejaukšanai pilsētas dzesēšanai.' },
        { name: 'Vēso jumtu/virsmu pārklājums', why: 'Mēra atstarojošu virsmu renovāciju ieviešanu.' },
      ],
    },
    actions: [
      { name: 'Pilsētas koku stādīšanas programma', type: 'Uz dabu balstīts risinājums' },
      { name: 'Vēso virsmu pilotprojekts, 6 rajoni', type: 'Infrastruktūra' },
      { name: 'Zaļo jumtu subsīdiju programma', type: 'Publiskā politika' },
      { name: 'Kabatas parku tīkls', type: 'Uz dabu balstīts risinājums' },
    ],
    results: [
      { label: 'Virsmas temperatūra, siltākie rajoni' },
      { label: 'Koku vainagu pārklājums' },
      { label: 'Iedzīvotāji spēcīgā siltuma salā' },
    ],
    insight: {
      text: 'Rajonos, kas apvienoja koku stādīšanu ar vēsām virsmām, virsmas temperatūras samazinājums bija aptuveni divreiz lielāks nekā tikai koku stādīšanas gadījumā. Ieguvumi koncentrējas, kad vainags sasniedz brieduma slieksni, parasti pēc otrās vasaras.',
      uncertainty:
        'Virsmas temperatūra iegūta no termiskajiem satelītattēliem ar 100 m izšķirtspēju; rajonu vidējie rādītāji var slēpt atšķirības starp atsevišķiem kvartāliem.',
    },
    related: [
      { action: 'Vēso virsmu pilotprojekts', outcomeLabel: 'Virsmas temperatūra' },
      { action: 'Tikai koku stādīšana', outcomeLabel: 'Koku vainagu pārklājums' },
      { action: 'Zaļie jumti un kabatas parki', outcomeLabel: 'Iedzīvotāji siltuma salā' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Ar karstumu saistīti neatliekamās palīdzības izsaukumi uz karstuma vilni',
    baselineNote: 'Puljas reģions, vidēji 2022.-2024. gadā',
    intro:
      'Ar karstumu saistītas hospitalizācijas Puljā strauji pieaug daudzdienu karstuma viļņu laikā, koncentrējoties 75 gadus vecu un vecāku iedzīvotāju vidū, kas dzīvo vieni.',
    ingredients: {
      hazard: [
        { name: 'Karstuma viļņa ilgums', why: 'Veselības risks uzkrājas ar katru nākamo secīgo karsto dienu.' },
        { name: 'Minimālā nakts temperatūra', why: 'Nakts atdzišanas trūkums ir spēcīgāks mirstības faktors nekā dienas maksimumi.' },
      ],
      exposure: [
        { name: 'Iedzīvotāji bez gaisa kondicionēšanas mājās', why: 'Mājsaimniecības bez gaisa kondicionēšanas pilnībā izjūt karstuma vilni telpās.' },
        { name: 'Iedzīvotāji, kas dzīvo vieni, 75 gadi un vecāki', why: 'Izolācija aizkavē ar karstumu saistītu ārkārtas situāciju atklāšanu.' },
      ],
      vulnerability: [
        { name: 'Hronisku slimību izplatība', why: 'Sirds un asinsvadu, kā arī elpceļu slimības ievērojami palielina ar karstumu saistīto mirstības risku.' },
        { name: 'Pieejamība dzesēšanas centriem', why: 'Nobraucamais attālums nosaka, vai apdraudētie iedzīvotāji sasniedz atvieglojuma vietu.' },
      ],
      adaptation: [
        { name: 'Iedzīvotāji, kurus aptver karstuma viļņa brīdinājumi', why: 'Mēra agrās brīdināšanas sistēmas pārklājumu.' },
        { name: 'Reģistrētie neaizsargātie iedzīvotāji', why: 'Seko līdzi reģistrācijai uzraudzības reģistrā, kas aktivizē pārbaudes vizītes.' },
      ],
    },
    actions: [
      { name: 'Reģionāla veselības karstuma brīdināšanas sistēma', type: 'Agrā brīdināšana' },
      { name: 'Neaizsargāto iedzīvotāju reģistrs un vizītes', type: 'Sociālais pakalpojums' },
      { name: 'Dzesēšanas centru tīkla paplašināšana', type: 'Infrastruktūra' },
    ],
    results: [
      { label: 'Ar karstumu saistīti neatliekamās palīdzības izsaukumi' },
      { label: 'Reģistrētie neaizsargātie iedzīvotāji' },
      { label: 'Dzesēšanas centru apmeklētība' },
    ],
    insight: {
      text: 'Neatliekamās palīdzības izsaukumi visvairāk samazinājās rajonos, kur vizīšu reģistrs tika uzsākts pirms pirmā dzesēšanas centra atvēršanas; personiskā uzraudzība šķiet tikpat svarīga kā fiziskā infrastruktūra.',
      uncertainty: 'Neatliekamās palīdzības izsaukumu dati ir netiešs ar karstumu saistītas saslimstības rādītājs; tie nenovērtē iedzīvotājus, kas nemeklē palīdzību.',
    },
    related: [
      { action: 'Reģistrs un pārbaudes vizītes', outcomeLabel: 'Neatliekamās palīdzības izsaukumi' },
      { action: 'Dzesēšanas centru paplašināšana', outcomeLabel: 'Apmeklētība' },
      { action: 'Tikai brīdināšanas sistēma', outcomeLabel: 'Brīdinājumu pārklājums' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Mājokļi ar iekštelpu temperatūru virs 30°C maksimuma dienās',
    baselineNote: 'Mājokļu fonds pirms 1990. gada, Andalūzija',
    intro:
      'Liela daļa Andalūzijas mājokļu fonda datēta ar laiku pirms termiskajiem būvniecības standartiem. Ļoti karstās dienās vecāku ēku iekštelpu temperatūra regulāri pārsniedz līmeņus, kas tiek uzskatīti par drošiem gados vecākiem iedzīvotājiem.',
    ingredients: {
      hazard: [
        { name: 'Maksimālā iekštelpu temperatūra', why: 'Pakļautība, kas patiešām ietekmē iedzīvotājus, atsevišķi no āra mērījumiem.' },
        { name: 'Karstuma viļņu biežums', why: 'Biežāki notikumi atstāj mazāk laika, lai renovācijas pasākumi atmaksātos.' },
      ],
      exposure: [
        { name: 'Mājokļi pirms 1990. gada', why: 'Identificē fondu, kas uzbūvēts pirms termisko standartu pastāvēšanas.' },
        { name: 'Mājsaimniecības bez siltumizolācijas', why: 'Tiešs renovācijas nepieciešamības rādītājs.' },
      ],
      vulnerability: [
        { name: 'Mazu ienākumu īpašnieku īpatsvars', why: 'Renovācijas izmaksas ir lielākais šķērslis visneaizsargātākajām mājsaimniecībām.' },
        { name: 'Mājokļi augšstāvā vai slikti vēdināti', why: 'Atrašanās vieta ēkā pastiprina karstuma risku neatkarīgi no ienākumiem.' },
      ],
      adaptation: [
        { name: 'Renovētie mājokļi', why: 'Seko līdzi siltumizolācijas, ēnošanas un ventilācijas uzlabojumu ieviešanai.' },
        { name: 'Ēkas, kas atbilst jaunajam termiskajam standartam', why: 'Mēra atbilstību pārskatītajam reģionālajam būvniecības standartam.' },
      ],
    },
    actions: [
      { name: 'Reģionāla renovācijas subsīdija', type: 'Publiskā politika' },
      { name: 'Jauns termiskais būvniecības standarts', type: 'Regulējums' },
      { name: 'Renovācijas pilotprojekts ar ārējo ēnošanu', type: 'Infrastruktūra' },
    ],
    results: [
      { label: 'Mājokļi virs 30°C iekštelpās' },
      { label: 'Renovētie mājokļi' },
      { label: 'Ēkas, kas atbilst jaunajam standartam' },
    ],
    insight: {
      text: 'Subsīdijas izmantošana koncentrējās starp īpašniekiem, kuri jau bija tuvu ienākumu slieksnim; visnabadzīgākās mājsaimniecības, bieži īrnieki, līdz šim no tās guvušas vismazāko labumu.',
      uncertainty:
        'Iekštelpu temperatūras dati iegūti no 1200 mājokļu paneļa ar sensoriem, nevis no visa fonda, un var neattiekties vispārīgi uz lauku mājokļiem.',
    },
    related: [
      { action: 'Renovācijas subsīdija', outcomeLabel: 'Renovētie mājokļi' },
      { action: 'Ēnošanas pilotprojekts', outcomeLabel: 'Maksimālā iekštelpu temperatūra' },
      { action: 'Jauns būvniecības standarts', outcomeLabel: 'Ēkas, kas atbilst standartam' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Zudumu īpatsvars ūdensapgādes tīklā',
    baselineNote: 'Tesālijas reģionālais ūdensapgādes uzņēmums, 2023',
    intro:
      'Gandrīz trešdaļa apstrādātā ūdens Tesālijas sadales tīklā tiek zaudēta, pirms tas sasniedz lietotājus, tieši tad, kad pieprasījums sausos gados strauji pieaug un ūdenskrātuvju līmeņi krītas.',
    ingredients: {
      hazard: [
        { name: 'Standartizēts nokrišņu indekss', why: 'Standarta mērs nokrišņu novirzei no normas.' },
        { name: 'Ūdenskrātuves krājumu līmenis', why: 'Tiešs atlikušās rezerves rādītājs pirms patēriņa ierobežošanas.' },
      ],
      exposure: [
        { name: 'Iedzīvotāji patēriņa ierobežojumos', why: 'Saskaita iedzīvotājus, uz kuriem attiecas aktīvi ierobežojumi.' },
        { name: 'Pašvaldības pieprasījums', why: 'Nosaka bāzi, kas efektivitātes pasākumiem jāsamazina.' },
      ],
      vulnerability: [
        { name: 'Pašvaldības ar vienu avotu', why: 'Pašvaldībām bez rezerves avota nav buferi, ja galvenais avots neizdodas.' },
        { name: 'Tīkla vecums', why: 'Vecāki cauruļvadu tīkli zaudē vairāk ūdens noplūžu dēļ.' },
      ],
      adaptation: [
        { name: 'Zudumu īpatsvars tīklā', why: 'Seko līdzi nerēķinātam ūdenim, kas zaudēts noplūžu dēļ, pirms sasniedz krānu.' },
        { name: 'Viedo ūdens skaitītāju pārklājums', why: 'Ļauj atklāt noplūdes un noteikt uz pieprasījumu balstītas cenas.' },
      ],
    },
    actions: [
      { name: 'Noplūžu atklāšana un cauruļvadu nomaiņa', type: 'Infrastruktūra' },
      { name: 'Viedo ūdens skaitītāju ieviešana', type: 'Infrastruktūra' },
      { name: 'Progresīva cenu noteikšana sausuma laikā', type: 'Publiskā politika' },
    ],
    results: [
      { label: 'Zudumu īpatsvars tīklā' },
      { label: 'Viedo ūdens skaitītāju pārklājums' },
      { label: 'Sezonālais maksimālais pieprasījums' },
    ],
    insight: {
      text: 'Zudumu samazinājums notika pirms pieprasījuma samazinājuma; cauruļvadu nomaiņa deva ātrākus rezultātus nekā tarifu reforma, kas tagad ir tās pirmajā pilnajā sezonā.',
      uncertainty: 'Pieprasījuma dati nav koriģēti atbilstoši laikapstākļiem; daļa samazinājuma var atspoguļot maigāku 2023. gadu, nevis pašu tarifu reformu.',
    },
    related: [
      { action: 'Viedo ūdens skaitītāju ieviešana', outcomeLabel: 'Zudumu īpatsvars tīklā' },
      { action: 'Tikai cauruļvadu nomaiņa', outcomeLabel: 'Zudumu īpatsvars tīklā' },
      { action: 'Progresīva cenu noteikšana sausuma laikā', outcomeLabel: 'Sezonālais maksimālais pieprasījums' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Apūdeņotā platība ar deficīta apūdeņošanu',
    baselineNote: 'Alentežu, 2024. gada audzēšanas sezona',
    intro:
      'Alentežu saimniecības lielā mērā ir atkarīgas no apūdeņošanas no ūdenskrātuvēm, kas trīs no pēdējiem pieciem gadiem ir kritušās zem 40% kapacitātes, liekot piemērot deficīta apūdeņošanu arvien lielākai apstrādātas zemes daļai.',
    ingredients: {
      hazard: [
        { name: 'Secīgi sausi mēneši', why: 'Lauksaimniecības ūdens stress uzkrājas ar ilgumu, nevis tikai ar nokrišņu deficītu.' },
        { name: 'Augsnes mitruma deficīts', why: 'Tiešāks saistījums ar kultūraugu stresu nekā pats nokrišņu deficīts.' },
      ],
      exposure: [
        { name: 'Apūdeņotā lauksaimniecības platība', why: 'Nosaka platību, kas pakļauta riskam, ja tiek ierobežota ūdens sadale.' },
        { name: 'Saimniecības, kas atkarīgas no viena avota', why: 'Koncentrē risku, ja šis avots tiek ierobežots.' },
      ],
      vulnerability: [
        { name: 'Mazo saimniecību īpatsvars', why: 'Mazām saimniecībām ir mazāk kapitāla, lai investētu efektivitātes pasākumos.' },
        { name: 'Ūdeni prasošu kultūraugu īpatsvars', why: 'Kultūraugu sastāvs nosaka ražošanas pakļautību sadales ierobežojumiem.' },
      ],
      adaptation: [
        { name: 'Pilienveida apūdeņošanas pārklājums', why: 'Galvenais svira lauksaimniecības ūdens pieprasījuma samazināšanai bez ražas samazināšanas.' },
        { name: 'Sausumizturīgu šķirņu ieviešana', why: 'Tieši samazina ražas jutību pret ūdens stresu.' },
      ],
    },
    actions: [
      { name: 'Subsīdija pārejai uz pilienveida apūdeņošanu', type: 'Publiskā politika' },
      { name: 'Sausumizturīgu šķirņu izmēģinājumi', type: 'Lauksaimniecība' },
      { name: 'Augsnes mitruma sensoru tīkls', type: 'Uzraudzība' },
    ],
    results: [
      { label: 'Ūdens patēriņš uz hektāru' },
      { label: 'Pilienveida apūdeņošanas pārklājums' },
      { label: 'Ražas mainīgums sausos gados' },
    ],
    insight: {
      text: 'Saimniecības, kas pārgāja uz pilienveida apūdeņošanu pirms sausumizturīgu šķirņu ieviešanas, sasniedza vislielākos kombinētos ūdens ietaupījumus; šie divi pasākumi šķiet savstarpēji pastiprinoši, nevis aizvietojoši.',
      uncertainty: 'Ražas mainīgums tiek novērtēts, izmantojot 280 subsīdiju programmā reģistrētu saimniecību izlasi, kas var nebūt reprezentatīva nepiedalošamies saimniecībām.',
    },
    related: [
      { action: 'Pāreja uz pilienveida apūdeņošanu', outcomeLabel: 'Ūdens patēriņš uz hektāru' },
      { action: 'Sausumizturīgas šķirnes', outcomeLabel: 'Ražas mainīgums' },
      { action: 'Augsnes mitruma uzraudzība', outcomeLabel: 'Ūdens patēriņš uz hektāru' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Atkārtoti izmantots attīrīts notekūdens',
    baselineNote: 'Mursijas reģions, 2024, galvenokārt apūdeņošanai',
    intro:
      'Mursija jau tagad atkārtoti izmanto vairāk attīrīta notekūdens nekā lielākā daļa Eiropas, taču atkārtotas izmantošanas kapacitāte ir sasniegusi plato, jo pieprasījums pieaug straujāk, nekā var paplašināt attīrīšanas iekārtas.',
    ingredients: {
      hazard: [
        { name: 'Vairāku gadu nokrišņu deficīts', why: 'Nosaka spiedienu uz nekonvencionāliem avotiem.' },
        { name: 'Ūdenskrātuves pieplūduma tendence', why: 'Krītoša tendence liecina, ka atkārtotai izmantošanai būs jāsedz arvien lielāka pieprasījuma daļa.' },
      ],
      exposure: [
        { name: 'Pieprasījums, ko sedz atkārtoti izmantots ūdens', why: 'Parāda, cik ļoti pašreizējā apgāde jau ir atkarīga no atkārtotas izmantošanas.' },
        { name: 'Lauksaimniecības atkārtoti izmantota ūdens lietotāji', why: 'Atkarības koncentrācija starp apūdeņošanas lietotājiem.' },
      ],
      vulnerability: [
        { name: 'Attīrīšanas iekārtu kapacitātes rezerve', why: 'Neliela rezerve nozīmē, ka atkārtotas izmantošanas kapacitāte nevar absorbēt turpmāku pieprasījuma pieaugumu.' },
        { name: 'Atsāļošanas izmaksu pakļautība', why: 'Galvenais rezerves avots ir arī visdārgākais un visenerģietilpīgākais.' },
      ],
      adaptation: [
        { name: 'Atkārtoti izmantots attīrīts notekūdens', why: 'Tieša mērvienība nekonvencionālai apgādei, kas aizvieto saldūdens pieprasījumu.' },
        { name: 'Atkārtotas izmantošanas infrastruktūras kapacitāte', why: 'Seko līdzi, vai attīrīšanas kapacitāte tur soli ar pieprasījumu.' },
      ],
    },
    actions: [
      { name: 'Terciārās attīrīšanas iekārtas paplašināšana', type: 'Infrastruktūra' },
      { name: 'Atkārtoti izmantota ūdens sadales tīkls', type: 'Infrastruktūra' },
      { name: 'Stimuls lauksaimniecības atkārtotai izmantošanai', type: 'Publiskā politika' },
    ],
    results: [
      { label: 'Atkārtoti izmantots attīrīts notekūdens' },
      { label: 'Kompensēts saldūdens pieprasījums' },
      { label: 'Attīrīšanas kapacitātes rezerve' },
    ],
    insight: {
      text: 'Atkārtoti izmantotie apjomi turpina pieaugt, taču samazinošā kapacitātes rezerve ir tas, kas jāuzrauga; bez papildu attīrīšanas iekārtu paplašināšanas atkārtotas izmantošanas pieaugumam divu līdz trīs sezonu laikā vajadzētu apstāties.',
      uncertainty: 'Kapacitātes rezerve ir modelēta, pamatojoties uz operatoru ziņotajiem datiem, un nav neatkarīgi pārbaudīta kopš 2023. gada.',
    },
    related: [
      { action: 'Atkārtotas izmantošanas tīkla paplašināšana', outcomeLabel: 'Atkārtoti izmantots notekūdens' },
      { action: 'Attīrīšanas iekārtas paplašināšana', outcomeLabel: 'Kapacitātes rezerve' },
      { action: 'Stimuls lauksaimniecības atkārtotai izmantošanai', outcomeLabel: 'Kompensēts saldūdens pieprasījums' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Apstrādāta zeme nepārtrauktā monokultūrā',
    baselineNote: 'Venēcijas zemiene, 2024',
    intro:
      'Gandrīz puse Venēcijas zemienes apstrādātās zemes paliek nepārtrauktā kukurūzas augu maiņā, sistēmā, kas arvien vairāk ir pakļauta gan karstuma, gan vasaras ūdens stresam vienā un tajā pašā gadā.',
    ingredients: {
      hazard: [
        { name: 'Karstuma stresa dienas audzēšanas sezonā', why: 'Tieši izraisa ražas zudumus kultūraugiem, kas jutīgi pret karstumu.' },
        { name: 'Vasaras nokrišņu deficīts', why: 'Pastiprina karstuma stresu tajā pašā kritiskajā augšanas periodā.' },
      ],
      exposure: [
        { name: 'Platība monokultūras augu maiņā', why: 'Koncentrēta kultūraugu izvēle koncentrē klimatisko risku.' },
        { name: 'Lauksaimniecības ienākumi atkarīgi no viena kultūrauga', why: 'Finansiālā pakļautība atspoguļo agronomisko pakļautību.' },
      ],
      vulnerability: [
        { name: 'Mazo saimniecību īpatsvars', why: 'Mazām saimniecībām ir mazāka spēja segt pārejas uz dažādošanu izmaksas.' },
        { name: 'Piekļuve tirgiem citiem kultūraugiem', why: 'Dažādošanai ir jēga tikai tad, ja jaunam kultūraugam ir pircējs.' },
      ],
      adaptation: [
        { name: 'Platība dažādotā augu maiņā', why: 'Seko līdzi galvenās pielāgošanās prakses ieviešanai.' },
        { name: 'Saimniecības ar otro ienākumu kultūraugu', why: 'Tiešāks sasniegtā riska samazinājuma mērs nekā pati platība.' },
      ],
    },
    actions: [
      { name: 'Konsultāciju pakalpojums dažādošanai', type: 'Konsultēšana' },
      { name: 'Tirgu attīstība citiem kultūraugiem', type: 'Tirgus' },
      { name: 'Pārejas subsīdijas dažādošanai', type: 'Publiskā politika' },
    ],
    results: [
      { label: 'Platība dažādotā augu maiņā' },
      { label: 'Saimniecības ar otro ienākumu kultūraugu' },
      { label: 'Ražas zudumi karstuma stresa gados' },
    ],
    insight: {
      text: 'Dažādotas saimniecības ar konsultācijām sasniedza aptuveni divkāršu uzlabojumu ražas stabilitātē salīdzinājumā ar saimniecībām, kas saņēma tikai subsīdijas; piekļuve agronomiskām konsultācijām šķiet svarīgāka nekā subsīdijas apmērs.',
      uncertainty: 'Ražas zudumu dati salīdzina nelielu dažādotu saimniecību paneli ar reģionālajiem vidējiem rādītājiem bez atbilstošas kontroles grupas.',
    },
    related: [
      { action: 'Tikai konsultāciju pakalpojums', outcomeLabel: 'Platība dažādotā augu maiņā' },
      { action: 'Tirgu attīstība', outcomeLabel: 'Otrais ienākumu kultūraugs' },
      { action: 'Pārejas subsīdijas', outcomeLabel: 'Ražas zudumi karstuma stresa gados' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Apstrādāta zeme ar segkultūrām',
    baselineNote: 'Valonija, 2024',
    intro:
      'Augsnes organiskās vielas saturs pēdējās desmitgadēs ir samazinājies lielā daļā Valonijas lauksaimniecības zemes, samazinot augsnes spēju aizturēt ūdeni gan sausuma periodos, gan spēcīgas lietavas laikā.',
    ingredients: {
      hazard: [
        { name: 'Nokrišņu intensitātes indekss', why: 'Nosaka, cik daudz ūdens augsnei jāuzsūc īsā laika periodā.' },
        { name: 'Secīgas sausas dienas', why: 'Definē sauso komponentu augsnes ūdens aiztures izaicinājumā.' },
      ],
      exposure: [
        { name: 'Apstrādāta zeme ar traucētu augsnes struktūru', why: 'Identificē augsni, kas vismazāk spēj mazināt abas galējības.' },
        { name: 'Erozijai pakļautas apstrādātas nogāzes', why: 'Pastiprina ūdens aiztures zudumu ar auglīgās augsnes zudumu.' },
      ],
      vulnerability: [
        { name: 'Augsnes organiskā viela, visneaizsargātākās saimniecības', why: 'Saimniecības, kas sākas ar visnabadzīgākajām augsnēm, visātrāk uzkrāj risku.' },
        { name: 'Nepārtrauktas aršanas īpatsvars', why: 'Aršana ir galvenais pastāvīgas augsnes degradācijas dzinējspēks.' },
      ],
      adaptation: [
        { name: 'Segkultūru pārklājums', why: 'Seko līdzi praksei, kas visdirektāk saistīta ar augsnes ūdens aiztures spējas atjaunošanu.' },
        { name: 'Platība ar samazinātu vai nulles aršanu', why: 'Mēra papildinošas augsnes apsaimniekošanas prakses ieviešanu.' },
      ],
    },
    actions: [
      { name: 'Subsīdija segkultūrām', type: 'Publiskā politika' },
      { name: 'Atbalsts pārejai uz lauksaimniecību bez aršanas', type: 'Publiskā politika' },
      { name: 'Augsnes uzraudzības tīkls', type: 'Uzraudzība' },
    ],
    results: [
      { label: 'Apstrādāta zeme ar segkultūrām' },
      { label: 'Augsnes organiskā viela, uzraudzītās saimniecības' },
      { label: 'Virsmas noteces pēc spēcīgas lietavas' },
    ],
    insight: {
      text: 'Virsmas noteces samazinājums kļuva izmērāms tikai trešajā sezonā pēc segkultūru ieviešanas, kad organiskā viela bija manāmi atjaunojusies; ieguvums seko prakses maiņai ar aptuveni divu gadu nobīdi.',
      uncertainty: 'Augsnes organiskā viela tiek paraugota katru gadu 400 saimniecību uzraudzības izlasē; reģionālie vidējie rādītāji ir ekstrapolēti no šīs izlases.',
    },
    related: [
      { action: 'Subsīdija segkultūrām', outcomeLabel: 'Segkultūru pārklājums' },
      { action: 'Pāreja uz lauksaimniecību bez aršanas', outcomeLabel: 'Virsmas noteces pēc spēcīgas lietavas' },
      { action: 'Augsnes uzraudzības tīkls', outcomeLabel: 'Augsnes organiskā viela' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Saimniecības, kuras aptver klimatiski indeksēta apdrošināšana',
    baselineNote: 'Pulja, 2024',
    intro:
      'Klimatiski indeksētas ražas apdrošināšanas slēgšanas rādītājs Puljā paliek zems, neraugoties uz pieaugošu pakļautību gan sausumam, gan vēliem salnām, atstājot daudzas saimniecības finansiāli pakļautas vienai sliktai sezonai.',
    ingredients: {
      hazard: [
        { name: 'Sezonas prognožu ticamība', why: 'Nosaka, cik daudz iepriekšēja brīdinājuma laika agrā brīdināšana patiešām var piedāvāt.' },
        { name: 'Kombinētu karstuma un sausuma epizožu biežums', why: 'Tieši šī risku kombinācija, par kuru tiek noteiktas apdrošināšanas produktu cenas.' },
      ],
      exposure: [
        { name: 'Neapdrošinātā apstrādātā platība', why: 'Tiešs finansiālās pakļautības sliktai sezonai mērs.' },
        { name: 'Saimniecības bez prognožu abonementa', why: 'Identificē saimniecības ārpus agrās brīdināšanas informācijas apļa.' },
      ],
      vulnerability: [
        { name: 'Saimniecību parāda un ienākumu attiecība', why: 'Nosaka, cik ļoti viena slikta sezona var apdraudēt saimniecības dzīvotspēju.' },
        { name: 'Mazo saimniecību īpatsvars', why: 'Mazas saimniecības parasti vismazāk spēj sevi apdrošināt caur uzkrājumiem.' },
      ],
      adaptation: [
        { name: 'Apdrošināšanas slēgšanas rādītājs', why: 'Seko līdzi galvenā finansiālās noturības instrumenta ieviešanai.' },
        { name: 'Sezonas prognožu abonenti', why: 'Mēra agrās brīdināšanas konsultāciju pakalpojuma pārklājumu.' },
      ],
    },
    actions: [
      { name: 'Subsīdija klimatiski indeksētai apdrošināšanai', type: 'Publiskā politika' },
      { name: 'Sezonas prognožu konsultāciju pakalpojums', type: 'Agrā brīdināšana' },
      { name: 'Izpratnes veidošanas programma caur kooperatīviem', type: 'Konsultēšana' },
    ],
    results: [
      { label: 'Apdrošināšanas slēgšanas rādītājs' },
      { label: 'Prognožu abonenti' },
      { label: 'Neapdrošinātā apstrādātā platība' },
    ],
    insight: {
      text: 'Apdrošināšanas slēgšana pieauga straujāk, izmantojot izpratnes veidošanu caur kooperatīviem, nevis pašu subsīdiju; zemnieki bija vairāk gatavi slēgt apdrošināšanu pēc tam, kad dzirdēja par kaimiņu, kurš saņēma izmaksu.',
      uncertainty: 'Slēgšanas datus neatkarīgi ziņo apdrošinātāji; salīdzinājumi starp reģioniem jāuzskata par orientējošiem, nevis precīziem.',
    },
    related: [
      { action: 'Prognožu konsultāciju pakalpojums', outcomeLabel: 'Prognožu abonenti' },
      { action: 'Izpratnes veidošana caur kooperatīviem', outcomeLabel: 'Apdrošināšanas slēgšanas rādītājs' },
      { action: 'Tikai apdrošināšanas subsīdija', outcomeLabel: 'Apdrošināšanas slēgšanas rādītājs' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Meža platība ar augstu degvielas slodzi',
    baselineNote: "Provansa-Alpi-Azūra piekraste, 2024",
    intro:
      'Gadu desmitiem ilga ganīšanas un meža apsaimniekošanas samazināšanās Provansas plašajās meža teritorijās atstājusi biezu, nepārtrauktu degvielas slodzi, kas ļauj ugunsgrēkiem izplatīties ātrāk un degt intensīvāk.',
    ingredients: {
      hazard: [
        { name: 'Meteoroloģiskais ugunsgrēka riska indekss', why: 'Apvieno temperatūru, mitrumu un vēju ikdienas standarta ugunsgrēka bīstamības mērā.' },
        { name: 'Degvielas mitruma saturs', why: 'Tiešs fizikāls faktors tam, cik viegli veģetācija aizdegas un uguns izplatās.' },
      ],
      exposure: [
        { name: 'Meža platība apbūvēto un savvaļas teritoriju robežā', why: 'Tur, kur degviela un apbūve pārklājas, ugunsgrēka izcelšanās sekas ir vislielākās.' },
        { name: 'Neapstrādāta platība ar augstu degvielas slodzi', why: 'Definē atlikušā degvielas samazināšanas uzdevuma apjomu.' },
      ],
      vulnerability: [
        { name: 'Zemes pamešanas rādītājs', why: 'Pamestā lauksaimniecības zeme ir galvenais degvielas uzkrāšanās dzinējspēks.' },
        { name: 'Kopienas ar vienu piekļuves ceļu', why: 'Ierobežoti bēgšanas ceļi pastiprina ātra ugunsgrēka sekas.' },
      ],
      adaptation: [
        { name: 'Ugunsdrošības joslu tīkla garums', why: 'Seko līdzi galvenajam fiziskajam pasākumam ugunsgrēka izplatīšanās palēnināšanai.' },
        { name: 'Kontrolētas dedzināšanas/ganīšanas platība', why: 'Mēra aktīvu degvielas samazināšanu ārpus pasīvajām joslām.' },
      ],
    },
    actions: [
      { name: 'Ugunsdrošības joslu tīkla paplašināšana', type: 'Zemes apsaimniekošana' },
      { name: 'Kontrolētas ganīšanas programma', type: 'Zemes apsaimniekošana' },
      { name: 'Kontrolētas dedzināšanas pilotprojekts', type: 'Zemes apsaimniekošana' },
    ],
    results: [
      { label: 'Meža platība ar augstu degvielas slodzi' },
      { label: 'Ugunsdrošības joslu tīkla garums' },
      { label: 'Kontrolētas ganīšanas platība' },
    ],
    insight: {
      text: 'Ugunsdrošības joslas kombinācijā ar kontrolētu ganīšanu samazināja degvielas slodzi aptuveni par 40% ātrāk nekā pašas joslas vien, lai gan ganīšanas platības pieaugums palēninājās, jo visvieglāk pieejamā zeme jau ir iesaistīta.',
      uncertainty: 'Degvielas slodze tiek novērtēta ar periodiskiem LiDAR mērījumiem, aptuveni reizi divos gados; gada attīstība tiek interpolēta starp mērījumu datumiem.',
    },
    related: [
      { action: 'Kontrolētas dedzināšanas programma', outcomeLabel: 'Platība ar augstu degvielas slodzi' },
      { action: 'Ugunsdrošības joslu paplašināšana', outcomeLabel: 'Joslu tīkla garums' },
      { action: 'Kontrolēta ganīšana', outcomeLabel: 'Kontrolētas ganīšanas platība' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Vidējais laiks līdz pirmajai reaģēšanai',
    baselineNote: 'Augsta riska teritorijas, Andalūzija, 2024',
    intro:
      'Vidējais reaģēšanas laiks augsta riska teritorijās ir ievērojami samazinājies kopš satelītu un kameru atklāšanas tīkla nodošanas ekspluatācijā, lai gan attālākajās meža teritorijās joprojām pastāv pārklājuma nepilnības.',
    ingredients: {
      hazard: [
        { name: 'Meteoroloģiskais ugunsgrēka riska indekss', why: 'Augsta riska dienas ir tās, kad ātra atklāšana ir vissvarīgākā.' },
        { name: 'Vēsturiskais aizdegšanās vietu blīvums', why: 'Identificē, kur atklāšanas investīcijai ir vislabākā gaidāmā atdeve.' },
      ],
      exposure: [
        { name: 'Meža platība bez kameru pārklājuma', why: 'Atklāšanas nepilnības tieši pārvēršas lēnākā reaģēšanā.' },
        { name: 'Kopienas ar reaģēšanas laiku virs 20 minūtēm', why: 'Definē iedzīvotājus, kas visvairāk pakļauti lēnai pirmajai reaģēšanai.' },
      ],
      vulnerability: [
        { name: 'Teritorijas ar vienu piekļuves ceļu', why: 'Palēnina gan atklāšanas komandu ierašanos, gan evakuāciju.' },
        { name: 'No brīvprātīgajiem atkarīgas reaģēšanas zonas', why: 'Reaģēšanas kapacitāte ir zemāka tur, kur profesionālas komandas atrodas tālāk.' },
      ],
      adaptation: [
        { name: 'Atklāšanas tīkla pārklājums', why: 'Seko līdzi aktīvā uzraudzībā esošas augsta riska meža daļai.' },
        { name: 'Vidējais laiks līdz pirmajai reaģēšanai', why: 'Rezultāts, kas atklāšanas investīcijai jāuzlabo.' },
      ],
    },
    actions: [
      { name: 'Satelītu un kameru atklāšanas tīkls', type: 'Uzraudzība' },
      { name: 'Papildu helikopteru bāze ātrai reaģēšanai', type: 'Reaģēšana' },
      { name: 'Brīvprātīgo komandu apmācības paplašināšana', type: 'Gatavība' },
    ],
    results: [
      { label: 'Vidējais laiks līdz pirmajai reaģēšanai' },
      { label: 'Atklāšanas tīkla pārklājums' },
      { label: 'Izdegušā platība uz vienu aizdegšanās vietu' },
    ],
    insight: {
      text: 'Izdegušā platība uz vienu aizdegšanās vietu visvairāk samazinājās teritorijās, kas saņēma gan kameru pārklājumu, gan tuvāku helikopteru bāzi; pati atklāšana bez ātrāka reaģēšanas līdzekļa tuvumā uzrādīja mazāku efektu.',
      uncertainty: 'Izdegusī platība uz vienu aizdegšanās vietu ir jutīga pret gada meteoroloģisko mainīgumu; vairāku gadu izlīdzināšana samazina šo troksni, pilnībā to nenovēršot.',
    },
    related: [
      { action: 'Kameru atklāšanas tīkls', outcomeLabel: 'Atklāšanas pārklājums' },
      { action: 'Helikopteru bāzes pievienošana', outcomeLabel: 'Laiks līdz pirmajai reaģēšanai' },
      { action: 'Brīvprātīgo komandu apmācība', outcomeLabel: 'Izdegušā platība uz aizdegšanās vietu' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Mājas ar attīrītu aizsargzonu',
    baselineNote: 'Apbūvēto un savvaļas teritoriju robeža, Atika',
    intro:
      'Lielākajai daļai māju apbūvēto un savvaļas teritoriju robežā Atikā joprojām nav attīrītas aizsargzonas, un daudzas kopienas nekad nav apguvušas evakuācijas maršrutu.',
    ingredients: {
      hazard: [
        { name: 'Meteoroloģiskais ugunsgrēka riska indekss', why: 'Definē, cik bieži rodas apstākļi, kuriem kopienām jābūt sagatavotām.' },
        { name: 'Dzirksteļu izplatīšanās attālums', why: 'Nosaka, cik tālu no ugunsgrēka frontes māja paliek pakļauta.' },
      ],
      exposure: [
        { name: 'Mājas apbūvēto un savvaļas teritoriju robežā', why: 'Iedzīvotāji, kurus šis pielāgošanās gadījums konkrēti tiecas aizsargāt.' },
        { name: 'Kopienas ar vienu evakuācijas maršrutu', why: 'Koncentrē sekas, ja šis maršruts tiek bloķēts.' },
      ],
      vulnerability: [
        { name: 'Mājsaimniecības bez ugunsgrēka plāna', why: 'Plāna trūkums ir spēcīgākais kavētas evakuācijas prognozētājs.' },
        { name: 'Vecāki vai mazāk mobili iedzīvotāji', why: 'Lēnāka evakuācija pastiprina ātra ugunsgrēka sekas.' },
      ],
      adaptation: [
        { name: 'Aizsargzonas atbilstība', why: 'Galvenais mājas līmeņa pasākums, kas samazina aizdegšanās risku no dzirkstelēm.' },
        { name: 'Mājsaimniecības ar apgūtu evakuācijas plānu', why: 'Seko līdzi kopienas līmeņa gatavībai, nevis tikai fiziskajai zonai.' },
      ],
    },
    actions: [
      { name: 'Aizsargzonas subsīdiju un inspekcijas programma', type: 'Publiskā politika' },
      { name: 'Kopienas evakuācijas mācības', type: 'Gatavība' },
      { name: 'Rajona ugunsdrošības kontaktpersonu tīkls', type: 'Kopiena' },
    ],
    results: [
      { label: 'Aizsargzonas atbilstība' },
      { label: 'Mājsaimniecības ar evakuācijas plānu' },
      { label: 'Iznīcinātas struktūras uz notikumu' },
    ],
    insight: {
      text: 'Rajoni ar aktīvu ugunsdrošības kontaktpersonu sasniedza aptuveni par 50% augstāku atbilstības rādītāju nekā tie, kas paļāvās tikai uz subsīdiju programmu; uzticama vietējā kontaktpersona šķiet svarīgāka nekā inspekcijas pienākums.',
      uncertainty:
        'Iznīcināto struktūru dati iegūti no neliela notikumu skaita trīs sezonu laikā un ir jutīgi pret precīzu vietu, kur šie ugunsgrēki notika.',
    },
    related: [
      { action: 'Ugunsdrošības kontaktpersonu tīkls', outcomeLabel: 'Aizsargzonas atbilstība' },
      { action: 'Evakuācijas mācības', outcomeLabel: 'Mājsaimniecības ar plānu' },
      { action: 'Subsīdiju un inspekcijas programma', outcomeLabel: 'Iznīcinātas struktūras uz notikumu' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Krasta līnija, kas atkāpjas vairāk nekā vienu metru gadā',
    baselineNote: 'Zēlandes piekraste, 2024',
    intro:
      'Gandrīz trešdaļa Zēlandes atklātās piekrastes tagad atkāpjas vairāk nekā vienu metru gadā, ievedot arvien lielāku piekrastes infrastruktūras daļu erozijas buferzonā, kas noteikta pirms vairākām desmitgadēm.',
    ingredients: {
      hazard: [
        { name: 'Krasta līnijas atkāpšanās ātrums', why: 'Tieša fizikāla erozijas bīstamības mērvienība.' },
        { name: 'Vētras viļņu biežums', why: 'Vētras pārvērš pakāpenisku eroziju pēkšņā zudumā.' },
      ],
      exposure: [
        { name: 'Īpašums erozijas buferzonā', why: 'Īpašums un infrastruktūra, kas pakļauti riskam prognozētajā atkāpšanās zonā.' },
        { name: 'Iedzīvotāji zemajās piekrastes teritorijās', why: 'Iedzīvotāji, kas pakļauti gan erozijai, gan jūras applūšanai.' },
      ],
      vulnerability: [
        { name: 'Atkarība no viena piekļuves ceļa', why: 'Piekrastes kopienām bieži ir ierobežoti evakuācijas un apgādes maršruti.' },
        { name: 'No tūrisma atkarīga vietējā ekonomika', why: 'Erozija apdraud pludmaļu pievilcību, no kuras ir atkarīga vietējā ekonomika.' },
      ],
      adaptation: [
        { name: 'Smilšu papildināšanas apjoms', why: 'Galvenais pasākums, ko izmanto erozijas pretsvēršanai šajā piekrastē.' },
        { name: 'Krasta līnija zem vadītas buferzonas', why: 'Seko līdzi krasta līnijas daļai ar formālu erozijas pārvaldības plānu.' },
      ],
    },
    actions: [
      { name: 'Smilšu papildināšanas programma', type: 'Uz dabu balstīts risinājums' },
      { name: 'Kāpu stiprināšana', type: 'Infrastruktūra' },
      { name: 'Piekrastes buferzonas zonējuma atjaunināšana', type: 'Publiskā politika' },
    ],
    results: [
      { label: 'Krasta līnija, kas atkāpjas vairāk nekā 1 m/gadā' },
      { label: 'Krasta līnija zem vadītas buferzonas' },
      { label: 'Īpašums erozijas buferzonā' },
    ],
    insight: {
      text: 'Posmi, kas guva labumu gan no smilšu papildināšanas, gan no kāpu stiprināšanas, uzrāda erozijas stabilizāciju, savukārt tikai papildinātie posmi turpina atkāpties, lai gan lēnāk.',
      uncertainty: 'Atkāpšanās ātrumi tiek mērīti ar ikgadēju gaisa apsekojumu; vētras ietekme var uz laiku sagrozīt viena gada rādītāju.',
    },
    related: [
      { action: 'Kāpu stiprināšana', outcomeLabel: 'Krasta līnijas atkāpšanās ātrums' },
      { action: 'Buferzonas zonējuma atjaunināšana', outcomeLabel: 'Krasta līnija zem vadītas buferzonas' },
      { action: 'Smilšu papildināšana', outcomeLabel: 'Īpašums erozijas buferzonā' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Krasta līnija ar pietiekamu jūras applūšanas aizsardzību',
    baselineNote: 'Puljas piekraste, 2024',
    intro:
      'Nedaudz vairāk par pusi no Puljas apbūvētās piekrastes tagad atbilst atjauninātajam reģionālajam jūras applūšanas aizsardzības standartam pēc virknes kaitīgu piekrastes applūšanas notikumu pēdējā desmitgadē.',
    ingredients: {
      hazard: [
        { name: 'Applūšanas augstums, atsauces notikums', why: 'Definē fizikālo slieksni, kuram projektēta piekrastes aizsardzība.' },
        { name: 'Jūras līmeņa celšanās tendence', why: 'Pastāvīgi paceļ atsauces līmeni, kas aizsardzībai jāpārsniedz.' },
      ],
      exposure: [
        { name: 'Īpašums aiz nepietiekamas aizsardzības', why: 'Īpašums, kas joprojām pakļauts riskam, neraugoties uz esošo, bet nepietiekamu aizsardzību.' },
        { name: 'Kritiskā infrastruktūra jūras applūšanas zonā', why: 'Ostas, kā arī elektrības un ūdens tīkli rada sekas, kas pārsniedz tiešos zaudējumus.' },
      ],
      vulnerability: [
        { name: 'Novecojušas inženiertehniskās aizsardzības konstrukcijas', why: 'Vecāki dambji bieži tika projektēti pēc zemāka vēsturiskā standarta.' },
        { name: 'Maza atlikusī dabiskā buferzona', why: 'Kur kāpas vai mitrāji ir izzuduši, inženiertehniskā aizsardzība viena pati nes visu slodzi.' },
      ],
      adaptation: [
        { name: 'Krasta līnija, kas atbilst aizsardzības standartam', why: 'Galvenais rezultāts, ap kuru ir veidots šis pielāgošanās gadījums.' },
        { name: 'Hibrīda aizsardzības garums', why: 'Seko līdzi kombinētas inženiertehniskas un uz dabu balstītas pieejas ieviešanai, kas vislabāk darbojas ekstremālu notikumu laikā.' },
      ],
    },
    actions: [
      { name: 'Dambja stiprināšana', type: 'Infrastruktūra' },
      { name: 'Dzīvās piekrastes un mitrāja atjaunošana', type: 'Uz dabu balstīts risinājums' },
      { name: 'Jūras applūšanas konstrukcijas modernizācija', type: 'Infrastruktūra' },
    ],
    results: [
      { label: 'Krasta līnija, kas atbilst applūšanas standartam' },
      { label: 'Hibrīda aizsardzības garums' },
      { label: 'Īpašums aiz nepietiekamas aizsardzības' },
    ],
    insight: {
      text: 'Hibrīda posmi labāk izturēja 2023. gada jūras applūšanas notikumu salīdzinājumā ar tīri inženiertehniskiem posmiem ar salīdzināmu pakļautību, stiprinot argumentu par mitrāju atjaunošanas kombinēšanu ar cieto infrastruktūru, nevis viena vai otra izvēli.',
      uncertainty: 'Veiktspējas salīdzinājums balstīts uz vienu vētras notikumu; pirms hibrīda priekšrocību var uzskatīt par statistiski uzticamu, ir nepieciešami vairāk notikumu.',
    },
    related: [
      { action: 'Aizsardzības konstrukcijas modernizācija', outcomeLabel: 'Krasta līnija, kas atbilst standartam' },
      { action: 'Mitrāja atjaunošana', outcomeLabel: 'Hibrīda aizsardzības garums' },
      { action: 'Dambja stiprināšana', outcomeLabel: 'Īpašums aiz nepietiekamas aizsardzības' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Mājsaimniecības ļoti augsta riska atkāpšanās zonā',
    baselineNote: 'Ebro deltas piekrastes josla, 2024',
    intro:
      'Iezīmēts Ebro deltas piekrastes posms tagad, saskaņā ar reģiona pieņemto jūras līmeņa celšanās scenāriju, prognozēts 30 gadu laikā atrasties zem parasto plūdmaiņu līmeņa, uzsākot pirmo šāda veida oficiālo plānoto vadītas atkāpšanās procesu valstī.',
    ingredients: {
      hazard: [
        { name: 'Prognozētā jūras līmeņa celšanās 30 gados', why: 'Definē atkāpšanās plānošanas horizontu un ģeogrāfisko apjomu.' },
        { name: 'Traucējošu applūšanu biežums', why: 'Agrs, taustāms signāls par atsauces līmeņa nobīdi atkāpšanās zonā.' },
      ],
      exposure: [
        { name: 'Mājsaimniecības prognozētajā atkāpšanās zonā', why: 'Iedzīvotāji, kurus šim plānošanas procesam jāpavada.' },
        { name: 'Publiskā infrastruktūra atkāpšanās zonā', why: 'Ceļi, komunālie pakalpojumi un skolas, kas arī būs jāpārvieto vai jāizslēdz no ekspluatācijas.' },
      ],
      vulnerability: [
        { name: 'Īpašnieki bez uzkrājumiem pārcelšanai', why: 'Finansiālā kapacitāte nosaka, vai atkāpšanās ir brīvprātīga vai piespiedu.' },
        { name: 'Vairāku paaudžu mājoklis', why: 'Visvairāk iesakņojušās mājsaimniecības bieži saskaras ar lielākām nefinansiālām pārcelšanas izmaksām.' },
      ],
      adaptation: [
        { name: 'Mājsaimniecības, kas reģistrētas pārcelšanas programmā', why: 'Seko līdzi galvenā politikas instrumenta brīvprātīgai pieņemšanai.' },
        { name: 'Pieņemts zemes izmantošanas plāns atbrīvotajai piekrastes zemei', why: 'Nosaka, vai atkāpšanās tiek sekota ar skaidru, plānotu nākotni šai zemei.' },
      ],
    },
    actions: [
      { name: 'Vadītas atkāpšanās plānošanas procesa uzsākšana', type: 'Publiskā politika' },
      { name: 'Brīvprātīga kompensācijas programma pārcelšanai', type: 'Publiskā politika' },
      { name: 'Atbrīvotās zemes renaturalizācijas plāns', type: 'Uz dabu balstīts risinājums' },
    ],
    results: [
      { label: 'Reģistrētās mājsaimniecības' },
      { label: 'Traucējošu applūšanu biežums' },
      { label: 'Atbrīvotā zeme saskaņā ar renaturalizācijas plānu' },
    ],
    insight: {
      text: 'Reģistrācija turpinās stabili, bet paliek ievērojami zem to mājsaimniecību daļas, kuras prognoze identificē kā visvairāk apdraudētas; plānotāji atzīmē, ka kompensācijas līmenis, vairāk nekā riska apziņa, tagad ir galvenais šķērslis ātrākai pieņemšanai.',
      uncertainty:
        'Šī ir pirmā šāda veida vadītas atkāpšanās programma valstī; salīdzināmie dati par pārcelto mājsaimniecību ilgtermiņa rezultātiem paliek ierobežoti.',
    },
    related: [
      { action: 'Piekrastes buferzonas zonējums', outcomeLabel: 'Reģistrētās mājsaimniecības' },
      { action: 'Atbrīvotās zemes renaturalizācija', outcomeLabel: 'Zeme saskaņā ar renaturalizācijas plānu' },
      { action: 'Pārcelšanas kompensācijas programma', outcomeLabel: 'Reģistrētās mājsaimniecības' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Necaurlaidīgu virsmu pārklājums',
    baselineNote: 'Minhenes metropoles centrs, 2024',
    intro:
      'Minhenes pilsētas centrs joprojām ir stipri bruģēts, kas ierobežo gan dabisko drenāžu, gan pasīvo dzesēšanu, tieši tad, kad vasaras karstuma viļņi un spēcīgas lietavas kļūst arvien biežākas.',
    ingredients: {
      hazard: [
        { name: 'Kombinētu karstuma un pēkšņu plūdu epizožu biežums', why: 'Pilsētas tagad saskaras ar abām bīstamībām vienā un tajā pašā sezonā, dažreiz vienā un tajā pašā nedēļā.' },
        { name: 'Lietus ūdens maksimālā caurplūde', why: 'Definē drenāžas slodzi, kas zaļajai infrastruktūrai jāuzņem.' },
      ],
      exposure: [
        { name: 'Necaurlaidīgu virsmu pārklājums', why: 'Tiešs faktors gan virsmas notecei, gan siltuma aizturēšanai.' },
        { name: 'Iedzīvotāji rajonos ar zemu zaļo zonu īpatsvaru', why: 'Identificē iedzīvotājus bez kombinētajiem dzesēšanas un drenāžas ieguvumiem.' },
      ],
      vulnerability: [
        { name: 'Rajoni zem zaļo zonu sliekšņa', why: 'Signalizē, kur dzīves kvalitātes un noturības atšķirība ir vislielākā.' },
        { name: 'Zonas ar vienotās kanalizācijas pārplūdes risku', why: 'Vecāki drenāžas tīkli pastiprina notekas pakļautību.' },
      ],
      adaptation: [
        { name: 'Zaļās infrastruktūras platība', why: 'Seko līdzi parku, zaļo jumtu un zaļo grāvju kombinētajai platībai.' },
        { name: 'Pāreja uz caurlaidīgām virsmām', why: 'Mēra abu bīstamību izraisošas necaurlaidīgas platības tiešu samazinājumu.' },
      ],
    },
    actions: [
      { name: 'Zaļā jumta pienākums jaunbūvēm', type: 'Regulējums' },
      { name: 'Zaļo grāvju programma', type: 'Uz dabu balstīts risinājums' },
      { name: 'Renovācija ar caurlaidīgu virsmu', type: 'Infrastruktūra' },
    ],
    results: [
      { label: 'Necaurlaidīgu virsmu pārklājums' },
      { label: 'Zaļās infrastruktūras platība' },
      { label: 'Lietus ūdens maksimālā caurplūde' },
    ],
    insight: {
      text: 'Virsmas noteces samazinājums koncentrējās rajonos, kas apvienoja zaļos grāvjus ar caurlaidīgu virsmu; paši zaļie jumti, lai gan noderīgi dzesēšanai, uzrādīja mazāku drenāžas efektu.',
      uncertainty: 'Noteces dati ir modelēti, pamatojoties uz hidroloģisko simulāciju, kas kalibrēta uz uzraudzīto izplūdes punktu apakškopu, nevis izmērīti visā pilsētā.',
    },
    related: [
      { action: 'Zaļo grāvju programma', outcomeLabel: 'Lietus ūdens maksimālā caurplūde' },
      { action: 'Renovācija ar caurlaidīgu virsmu', outcomeLabel: 'Necaurlaidīgu virsmu pārklājums' },
      { action: 'Zaļā jumta pienākums', outcomeLabel: 'Zaļās infrastruktūras platība' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Apakšstacijas plūdu riska zonā',
    baselineNote: 'Saloniku metropoles tīkls, 2024',
    intro:
      'Ievērojama daļa Saloniku apakšstaciju un sūkņu staciju atrodas kartētās plūdu riska zonās, radot kombinētu atteices ceļu, kurā plūdi var vienlaikus pārtraukt gan elektrību, gan ūdeni.',
    ingredients: {
      hazard: [
        { name: 'Kombinēto bīstamību sakritība', why: 'Konkrētais risks ir divu sistēmu vienlaicīga atteice, nevis vienas vai otras atsevišķi.' },
        { name: 'Ekstrēma vēja un plūdu biežums', why: 'Divi bīstamības veidi, kas visticamāk vienlaikus traucēs infrastruktūru.' },
      ],
      exposure: [
        { name: 'Kritiskās iekārtas bīstamības zonā', why: 'Apakšstacijas, sūkņu stacijas un noliktavas, kas atrodas kartētās riska zonās.' },
        { name: 'Iedzīvotāji, kurus apkalpo vienpunkta atteices iekārtas', why: 'Parāda, cik daudz iedzīvotāju ir atkarīgi no infrastruktūras bez rezervēšanas.' },
      ],
      vulnerability: [
        { name: 'Iekārtas bez rezerves barošanas', why: 'Nosaka, vai atsevišķa atteice pārvēršas plašākā pakalpojuma pārtraukumā.' },
        { name: 'Novecojušas infrastruktūras īpatsvars', why: 'Vecākas iekārtas parasti ir mazāk noturīgas pret kombinēto slodzi.' },
      ],
      adaptation: [
        { name: 'Nostiprinātas vai pārvietotas kritiskās iekārtas', why: 'Tiešs samazinātas pakļautības mērs iekārtām ar vislielākajām sekām.' },
        { name: 'Iekārtas ar rezerves barošanu vai rezervēšanu', why: 'Seko līdzi pasākumam, kas ierobežo kaskādes atteices apjomu.' },
      ],
    },
    actions: [
      { name: 'Apakšstaciju plūdu aizsardzības programma', type: 'Infrastruktūra' },
      { name: 'Rezerves barošana, sūkņu stacijas', type: 'Infrastruktūra' },
      { name: 'Kritisko iekārtu pārvietošana, 2 iekārtas', type: 'Infrastruktūra' },
    ],
    results: [
      { label: 'Apakšstacijas plūdu riska zonā' },
      { label: 'Iekārtas ar rezerves barošanu' },
      { label: 'Kombinētas atteices notikumi gadā' },
    ],
    insight: {
      text: 'Rezerves barošanas uzstādīšana deva ātrāko samazinājumu kombinētas atteices notikumos; atsevišķu apakšstaciju plūdu aizsardzība aizņem vairāk laika un tiek ieviesta ar vairāku gadu programmu.',
      uncertainty: 'Kombinētas atteices notikumu skaits iegūts no operatoru incidentu žurnāliem, kas var nenovērtēt īsus, pašatrisinošos pārtraukumus.',
    },
    related: [
      { action: 'Apakšstaciju plūdu aizsardzība', outcomeLabel: 'Apakšstacijas riska zonā' },
      { action: 'Rezerves barošanas uzstādīšana', outcomeLabel: 'Iekārtas ar rezerves barošanu' },
      { action: 'Kritisko iekārtu pārvietošana', outcomeLabel: 'Kombinētas atteices notikumi' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Departamenti ar kopīgu klimatiskā riska reģistru',
    baselineNote: 'Lionas metropoles teritorija, 2024',
    intro:
      'Klimatiskā riska informācija Lionas metropoles teritorijā vēsturiski tika glabāta atsevišķi transporta, ūdens, veselības un pilsētplānošanas departamentos, kas palēnināja koordinētu reaģēšanu uz kombinētiem notikumiem.',
    ingredients: {
      hazard: [
        { name: 'Vairāku risku notikumu biežums', why: 'Pārvaldības nepilnības ir vissvarīgākās, kad vairākiem departamentiem jāreaģē vienlaikus.' },
        { name: 'Starpdepartamentu reaģēšanas laiks, pārbaudīts mācībās', why: 'Tiešs pašreizējās pārvaldības struktūras faktiskās koordinācijas kvalitātes mērs.' },
      ],
      exposure: [
        { name: 'Iedzīvotāji, kurus apkalpo nekoordinētas reaģēšanas zonas', why: 'Tur, kur administratīvās robežas nesakrīt ar kombinētā notikuma ģeogrāfiju.' },
        { name: 'Departamenti bez kopīgiem riska datiem', why: 'Definē koordinācijas nepilnības apjomu, ko risina šis pielāgošanās gadījums.' },
      ],
      vulnerability: [
        { name: 'Pārklājošās riska zonas starp departamentu robežām', why: 'Izskaidro, kāpēc viena departamenta plānošana neaptver kombinēto risku.' },
        { name: 'Kopēja operatīvās vadības protokola trūkums', why: 'Precīza un izlabojama pārvaldības nepilnība, nevis vispārēja kapacitātes problēma.' },
      ],
      adaptation: [
        { name: 'Departamenti ar kopīgu klimatiskā riska reģistru', why: 'Centrālais integrētās pārvaldības strukturālais pasākums.' },
        { name: 'Veiktas kopīgas vairāku risku reaģēšanas mācības', why: 'Seko līdzi, vai kopīgie dati patiešām pārvēršas apgūtā koordinācijā.' },
      ],
    },
    actions: [
      { name: 'Kopīga klimatiskā riska datu platforma', type: 'Pārvaldība' },
      { name: 'Kopēja operatīvās vadības protokola pieņemšana', type: 'Pārvaldība' },
      { name: 'Starpdepartamentu reaģēšanas mācības', type: 'Gatavība' },
    ],
    results: [
      { label: 'Departamenti ar kopīgu riska reģistru' },
      { label: 'Starpdepartamentu reaģēšanas laiks, mācības' },
      { label: 'Veiktas kopīgas mācības gadā' },
    ],
    insight: {
      text: 'Mācībās pārbaudītie reaģēšanas laiki visvairāk uzlabojās pēc kopējā vadības protokola pieņemšanas, nevis tikai datu koplietošanas dēļ; patiešām apgūta koordinācija bija svarīgāka nekā tikai kopīgi pārskati.',
      uncertainty: 'Reaģēšanas laika dati iegūti no plānotām mācībām, kas var pilnībā neatspoguļot koordināciju reāla notikuma spiediena apstākļos.',
    },
    related: [
      { action: 'Kopīga riska datu platforma', outcomeLabel: 'Departamenti ar kopīgu reģistru' },
      { action: 'Kopīgas reaģēšanas mācības', outcomeLabel: 'Reaģēšanas laiks, mācības' },
      { action: 'Operatīvās vadības protokols', outcomeLabel: 'Reaģēšanas laiks, mācības' },
    ],
  },
}
