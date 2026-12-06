// Swedish content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'I flodavrinningsområden och kuststäder i Europa driver mer frekvent extremnederbörd och stigande havsnivåer översvämningsrisken bortom historiska normer. Dessa anpassningsfall täcker de viktigaste anpassningsvägarna: att skydda människor och tillgångar, förbereda samhällen att agera, återställa naturliga buffertar och modernisera de avvattningssystem som städer är beroende av.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Minska befolkningens exponering för översvämningar',
        goal: 'Minska antalet människor och tillgångar som exponeras för översvämningsrisk.',
        tags: ['Exponering', 'Markanvändning'],
      },
      'improve-flood-preparedness': {
        title: 'Förbättra beredskapen för översvämningar',
        goal: 'Förbättra tidig varning och krisberedskap.',
        tags: ['Beredskap', 'Tidig varning'],
      },
      'nature-based-flood-protection': {
        title: 'Stärka naturbaserat översvämningsskydd',
        goal: 'Använda ekosystemåterställning för att minska översvämningars konsekvenser.',
        tags: ['Anpassning', 'Naturbaserade lösningar'],
      },
      'improve-urban-drainage': {
        title: 'Förbättra stadens avvattning',
        goal: 'Minska konsekvenserna av skyfallsöversvämningar i staden.',
        tags: ['Infrastruktur', 'Urban'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Värmeböljor blir längre och intensivare i södra och centrala Europa, vilket sätter press på folkhälsosystem och stadsinfrastruktur som är utformad för ett svalare klimat. Dessa anpassningsfall hanterar exponering i staden, skydd av utsatta invånare och byggnaders termiska prestanda.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Minska värmeexponering i staden',
        goal: 'Sänka omgivnings- och yttemperaturer i tätbebyggda stadsområden.',
        tags: ['Exponering', 'Stadsgrönska'],
      },
      'protect-vulnerable-heat': {
        title: 'Skydda utsatta grupper från värmeböljor',
        goal: 'Förbättra tidig varning och krisrespons för invånare i riskzonen.',
        tags: ['Beredskap', 'Folkhälsa'],
      },
      'building-thermal-resilience': {
        title: 'Förbättra byggnaders termiska motståndskraft',
        goal: 'Minska inomhusvärmeexponering genom renoveringar och designstandarder.',
        tags: ['Anpassning', 'Byggnader'],
      },
    },
  },
  drought: {
    intro:
      'Minskad nederbörd och ökat bevattningsbehov sätter press på Medelhavsområdets vattenresurser. Dessa anpassningsfall täcker minskning av vattenbehovet, skydd av jordbruksproduktionen under torra år och utveckling av okonventionella vattenkällor.',
    recipes: {
      'water-use-efficiency': {
        title: 'Förbättra effektiviteten i vattenanvändningen',
        goal: 'Minska icke-jordbruksrelaterat vattenbehov och nätförluster.',
        tags: ['Anpassning', 'Vattenförsörjning'],
      },
      'agricultural-drought-resilience': {
        title: 'Stärka jordbrukets motståndskraft mot torka',
        goal: 'Upprätthålla jordbruksproduktionen under torra år.',
        tags: ['Anpassning', 'Jordbruk'],
      },
      'increase-water-reuse': {
        title: 'Utöka vattenåteranvändning',
        goal: 'Utveckla okonventionella vattenkällor för att minska beroendet av regn.',
        tags: ['Anpassning', 'Vattenförsörjning'],
      },
    },
  },
  agriculture: {
    intro:
      'Förändrade nederbördsmönster, värmestress och nya skadedjurstryck förändrar vad jordbrukare kan odla och hur. Dessa anpassningsfall täcker diversifiering av grödor, gemensam mark- och vattenförvaltning samt stärkande av de skyddsnät som hjälper gårdar att klara en dålig säsong.',
    recipes: {
      'diversify-crops': {
        title: 'Diversifiera grödor för klimattålighet',
        goal: 'Minska klimatrisken av att förlita sig på en enda gröda genom diversifiering.',
        tags: ['Anpassning', 'Grödplanering'],
      },
      'soil-water-management': {
        title: 'Förbättra mark- och vattenförvaltning',
        goal: 'Stärka markens motståndskraft för att dämpa både torka och kraftiga regn.',
        tags: ['Anpassning', 'Markhälsa'],
      },
      'farmer-early-warning-insurance': {
        title: 'Stärka tidig varning och försäkring för jordbrukare',
        goal: 'Hjälpa gårdar att förutse och ekonomiskt hantera en dålig säsong.',
        tags: ['Beredskap', 'Risköverföring'],
      },
    },
  },
  wildfire: {
    intro:
      'Längre torrperioder och ökad bränsleansamling utökar risken för skogsbränder i södra Europa långt bortom den traditionella sommartoppen. Dessa anpassningsfall hanterar minskning av bränslemängden, förbättrad upptäckt och respons, samt beredskap hos samhällen vid gränsen mellan bebyggelse och vildmark.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Minska bränslemängden vid skogsbränder',
        goal: 'Minska volymen och kontinuiteten av brännbar vegetation i högriskområden.',
        tags: ['Riskreducering', 'Markförvaltning'],
      },
      'wildfire-detection-response': {
        title: 'Förbättra tidig upptäckt och respons vid skogsbränder',
        goal: 'Minska brandspridning genom snabbare upptäckt och första insats.',
        tags: ['Beredskap', 'Tidig varning'],
      },
      'community-wildfire-preparedness': {
        title: 'Stärka samhällens beredskap mot skogsbränder',
        goal: 'Stärka utsatta samhällens förmåga att förbereda sig för och överleva bränder.',
        tags: ['Beredskap', 'Samhälle'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Stigande havsnivåer, stormfloder och kusterosion möts vid Europas låglänta kuster. Dessa anpassningsfall täcker minskning av erosionsexponering, stärkande av kustskydd och planering av områden där reträtt är det mest motståndskraftiga alternativet på lång sikt.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Minska exponering för kusterosion',
        goal: 'Begränsa utveckling och exponering av tillgångar i aktivt eroderande kustområden.',
        tags: ['Exponering', 'Markanvändning'],
      },
      'strengthen-coastal-defences': {
        title: 'Stärka kustskyddet',
        goal: 'Kombinera tekniska och naturbaserade åtgärder för att minska stormfloders konsekvenser.',
        tags: ['Anpassning', 'Kustskydd'],
      },
      'managed-retreat-planning': {
        title: 'Stödja planering av styrd reträtt och omlokalisering',
        goal: 'Planera och stödja omlokalisering av de mest riskutsatta kustområdena.',
        tags: ['Anpassning', 'Planering'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Städer koncentrerar exponeringen för nästan alla klimatrisker samtidigt: värme, översvämningar och belastning på infrastruktur som inte är utformad för dagens extremer. Dessa anpassningsfall använder ett tvärsektoriellt angreppssätt: göra stadsstrukturen grönare, stärka kritisk infrastruktur och styra risken mellan förvaltningar som alltför ofta arbetar isolerat.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Utöka urban grön infrastruktur',
        goal: 'Utöka grön infrastruktur för att samtidigt ge kylning, avvattning och livskvalitet.',
        tags: ['Anpassning', 'Stadsgrönska'],
      },
      'critical-infrastructure-resilience': {
        title: 'Stärka motståndskraften hos kritisk infrastruktur',
        goal: 'Stärka el-, vatten- och transportnät mot kombinerad klimatstress.',
        tags: ['Anpassning', 'Infrastruktur'],
      },
      'integrated-urban-risk-governance': {
        title: 'Förbättra integrerad urban riskstyrning',
        goal: 'Samordna klimatriskhantering mellan stadens förvaltningar och myndigheter.',
        tags: ['Styrning', 'Beredskap'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Människor i högriskområden för översvämning',
    baselineNote: 'Ebrodeltats avrinningsområde, 2024',
    intro:
      'Översvämningsexponeringen i Ebrodeltats avrinningsområde har ökat under det senaste decenniet, eftersom bebyggelse har trängt in på översvämningsslätten snabbare än skyddsåtgärder byggts ut. Ungefär var sjätte invånare bor nu i ett område med minst 1 % årlig sannolikhet för översvämning.',
    ingredients: {
      hazard: [
        { name: 'Extrem nederbörd', why: 'Avgör hur ofta regn överstiger avvattnings- och flodkapaciteten.' },
        { name: 'Översvämningsfrekvens', why: 'Följer hur ofta hundraårsgränsen nu överskrids.' },
      ],
      exposure: [
        { name: 'Exponerad befolkning', why: 'Räknar invånare inom de modellerade översvämningsområdena.' },
        { name: 'Exponerade tillgångar', why: 'Värderar byggnader och infrastruktur inom samma områden.' },
      ],
      vulnerability: [
        { name: 'Sårbar befolkning', why: 'Markerar invånare med lägre förmåga att evakuera eller återhämta sig.' },
        { name: 'Socioekonomiska faktorer', why: 'Förklarar varför samma översvämning drabbar vissa hushåll hårdare.' },
      ],
      adaptation: [
        { name: 'Skyddad befolkning', why: 'Räknar invånare bakom fungerande översvämningsskydd.' },
        { name: 'Täckning av översvämningsskydd', why: 'Andel av det exponerade området med en teknisk eller naturbaserad buffert.' },
      ],
    },
    actions: [
      { name: 'Reform av zonindelningen för översvämningsslätten', type: 'Offentlig politik' },
      { name: 'Uppköp av 340 högriskfastigheter', type: 'Markanvändning' },
      { name: 'Återställande av översvämningsslätt, nedre Ebro', type: 'Naturbaserad lösning' },
      { name: 'Incitamentsprogram för omlokalisering', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Exponerad befolkning' },
      { label: 'Exponerade tillgångar (relativt)' },
      { label: 'Skyddad befolkning' },
    ],
    insight: {
      text: 'Exponeringen minskade snabbast i de två kommuner som kombinerade zonreform med uppköp, i stället för att enbart förlita sig på omlokaliseringsincitament. Återställningsprojektet vid nedre Ebro förklarar cirka en tredjedel av minskningen.',
      uncertainty:
        'Exponeringsuppskattningarna bygger på en uppdatering av byggnadsregistret från 2024; siffror från före 2021 är modellerade utifrån äldre fastighetsdata och har större osäkerhet.',
    },
    related: [
      { action: 'Uppköp och återanslutning av översvämningsslätt', outcomeLabel: 'Exponerad befolkning' },
      { action: 'Endast zonreform', outcomeLabel: 'Exponerad befolkning' },
      { action: 'Uppköp och tillbakadragning av vall', outcomeLabel: 'Exponerade tillgångar' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Befolkning som täcks av översvämningsvarningar',
    baselineNote: 'Loires avrinningsområde, 2024',
    intro:
      'Varningstiderna i Loires avrinningsområde har historiskt varit för korta för hushåll utan egen evakueringsplan. En regional modernisering av tidig varning håller på att rullas ut i ett avrinningsområde där skyfallsöversvämningar kan bildas på mindre än sex timmar.',
    ingredients: {
      hazard: [
        { name: 'Frekvens av skyfallsöversvämningar', why: 'Just för dessa plötsliga händelser måste tidig varning vinna tid.' },
        { name: 'Stigningshastighet för flodnivån', why: 'Den fysiska signal som utlöser en varning innan översvämningens topp.' },
      ],
      exposure: [
        { name: 'Befolkning i varningsområdet', why: 'Avgör hur många invånare en snabbare varning skulle kunna nå.' },
        { name: 'Hushåll utan egen översvämningsplan', why: 'En varning är bara till nytta om den följs av redan inövat agerande.' },
      ],
      vulnerability: [
        { name: 'Invånare ej anmälda till mobila varningar', why: 'Den huvudsakliga kanal som nu används för att leverera en varning i tid.' },
        { name: 'Hushåll med nedsatt rörlighet', why: 'Evakuering tar längre tid, så dessa hushåll måste varnas först.' },
      ],
      adaptation: [
        { name: 'Befolkning som täcks av översvämningsvarningar', why: 'Följer räckvidden för själva det tidiga varningssystemet.' },
        { name: 'Hushåll med en inövad översvämningsplan', why: 'Mäter om täckningen verkligen omsätts i beredskap.' },
      ],
    },
    actions: [
      { name: 'Modernisering av mätstationsnätverket', type: 'Övervakning' },
      { name: 'Kampanj för anmälan till mobila varningar', type: 'Tidig varning' },
      { name: 'Information till hushåll om översvämningsplan', type: 'Beredskap' },
    ],
    results: [
      { label: 'Befolkning täckt av varningar' },
      { label: 'Hushåll med en översvämningsplan' },
      { label: 'Genomsnittlig varningstid' },
    ],
    insight: {
      text: 'Hushåll anmälda till mobila varningar var ungefär tre gånger mer benägna att också ta fram en översvämningsplan; de två åtgärderna förstärkte varandra i stället för att antas oberoende av varandra.',
      uncertainty:
        'Varningstiderna kommer från loggar från mät-varningssystemet; hushållens faktiska reaktionstid har inte testats oberoende i fält.',
    },
    related: [
      { action: 'Mätstationsnätverk + mobila varningar', outcomeLabel: 'Täckning av varningar' },
      { action: 'Endast information till hushåll', outcomeLabel: 'Hushåll med en plan' },
      { action: 'Stationer + information kombinerat', outcomeLabel: 'Varningstid' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Översvämningsslätt under aktiv återställning',
    baselineNote: 'Venetos lågland, 2024',
    intro:
      'Decennier av vallbyggande har skurit av stora delar av Venetos lågland från dess historiska översvämningsslätt, och tagit bort en naturlig vattenlagring som tidigare dämpade flödestoppar innan de nådde stadsområden nedströms.',
    ingredients: {
      hazard: [
        { name: 'Flodens toppflöde', why: 'Det flöde som vallar och översvämningsslätter tillsammans måste kunna absorbera.' },
        { name: 'Översvämningsfrekvens', why: 'Mer frekventa toppar minskar tiden mellan återställning och nytta.' },
      ],
      exposure: [
        { name: 'Exponerad befolkning nedströms', why: 'Den befolkning som återställningen uppströms i slutänden ska skydda.' },
        { name: 'Avskuren historisk översvämningsslätt', why: 'Avgör hur mycket lagringskapacitet som fortfarande kan återställas.' },
      ],
      vulnerability: [
        { name: 'Vallarnas ålder och skick', why: 'Äldre, försämrade vallar är mindre pålitliga vid en extrem händelse.' },
        { name: 'Förlust av buffertvåtmarker', why: 'Förklarar varför flödestoppar nu når nedströms snabbare än tidigare.' },
      ],
      adaptation: [
        { name: 'Återansluten översvämningsslätt', why: 'Direkt mått på återställd naturlig lagringskapacitet.' },
        { name: 'Dämpning av toppflöde', why: 'Det resultat som återställningen verkligen ska producera nedströms.' },
      ],
    },
    actions: [
      { name: 'Tillbakadragning av vall, biflod till övre Adige', type: 'Naturbaserad lösning' },
      { name: 'Pilotprojekt för återanslutning av våtmarker', type: 'Naturbaserad lösning' },
      { name: 'Markförvärv i översvämningsslätten', type: 'Markanvändning' },
    ],
    results: [
      { label: 'Återansluten översvämningsslätt' },
      { label: 'Dämpning av toppflöde' },
      { label: 'Översvämningsskador nedströms (relativt)' },
    ],
    insight: {
      text: 'Dämpningen av toppflödet blev mätbar först efter att den andra återställningsplatsen togs i drift; en enda återansluten sträcka räckte inte för att ge en synlig effekt nedströms.',
      uncertainty:
        'Dämpningen är modellerad utifrån en hydraulisk simulering som validerats med två uppmätta händelser; den har ännu inte testats mot en mycket extrem översvämning.',
    },
    related: [
      { action: 'Återställande av översvämningsslätt', outcomeLabel: 'Exponerad befolkning' },
      { action: 'Återanslutning av våtmarker', outcomeLabel: 'Dämpning av toppflöde' },
      { action: 'Styrt uppköp av översvämningsslätt', outcomeLabel: 'Återansluten översvämningsslätt' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Avvattningsnät över designkapacitet',
    baselineNote: 'Valloniens stadskärnor, 2024',
    intro:
      'Dagvattennäten i Valloniens äldre stadskärnor konstruerades för en regnintensitet som korta, intensiva sommaråskväder nu regelbundet överstiger, vilket orsakar skyfallsöversvämningar även där flodnivåerna förblir långt under strandkanterna.',
    ingredients: {
      hazard: [
        { name: 'Intensitet för kortvarig nederbörd', why: 'Exakt den fara som stadens avvattningskapacitet är dimensionerad för.' },
        { name: 'Frekvens av bräddning från kombinerat avloppssystem', why: 'Ett direkt tecken på att nätets nuvarande kapacitet överskrids.' },
      ],
      exposure: [
        { name: 'Befolkning i skyfallsöversvämningsområde', why: 'Invånare med risk även där flodöversvämningskartor inte visar exponering.' },
        { name: 'Exponerad underjordisk infrastruktur', why: 'Transport- och försörjningstillgångar som är särskilt sårbara för skyfallsöversvämningar.' },
      ],
      vulnerability: [
        { name: 'Nätsträckor över kapacitet', why: 'Identifierar exakt var uppgraderingar är mest brådskande.' },
        { name: 'Andel hårdgjorda ytor', why: 'Avgör hur mycket regn som faktiskt når avvattningsnätet.' },
      ],
      adaptation: [
        { name: 'Längd av moderniserat nät', why: 'Följer den direkta utökningen av avvattningsnätets kapacitet.' },
        { name: 'Täckning av naturbaserad dagvattenhantering', why: 'Mäter den kompletterande, naturbaserade vägen till samma resultat.' },
      ],
    },
    actions: [
      { name: 'Kapacitetsutökning av avloppsnätet', type: 'Infrastruktur' },
      { name: 'Renovering med naturbaserad dagvattenhantering', type: 'Naturbaserad lösning' },
      { name: 'Realtidsövervakning av nätet', type: 'Övervakning' },
    ],
    results: [
      { label: 'Nät över designkapacitet' },
      { label: 'Täckning av naturbaserad hantering' },
      { label: 'Skyfallsöversvämningshändelser per år' },
    ],
    insight: {
      text: 'Minskningen av händelser var störst i de avrinningsområden som kombinerade kapacitetsutökning med naturbaserade renoveringar; enbart kapacitetsutökning saktade ner ökningen av händelser utan att ännu vända den.',
      uncertainty: 'Antalet händelser kommer från kommunala rapporter, som sannolikt underskattar mindre, orapporterade skyfallsöversvämningar.',
    },
    related: [
      { action: 'Program för naturbaserad renovering', outcomeLabel: 'Skyfallsöversvämningshändelser' },
      { action: 'Kapacitetsutökning av nätet', outcomeLabel: 'Nät över kapacitet' },
      { action: 'Kombinerad utökning', outcomeLabel: 'Skyfallsöversvämningshändelser' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dagar över 35°C per år',
    baselineNote: 'Storstadsområdet Aten, genomsnitt 2015-2024',
    intro:
      'Antalet sommardagar med värme över 35°C har nästan fördubblats i Attikabäckenet sedan 1990-talet, koncentrerat till stadsdelar med minst trädtäckning och mest betongytor.',
    ingredients: {
      hazard: [
        { name: 'Frekvens av värmeböljor', why: 'Räknar sammanhängande värmeepisoder över den lokala tröskeln.' },
        { name: 'Avvikelse i maxtemperatur', why: 'Mäter hur mycket värmeextremer nu avviker från den historiska referensen.' },
      ],
      exposure: [
        { name: 'Befolkning i urban värmeö', why: 'Identifierar invånare i de varmaste bebyggda stadsdelarna.' },
        { name: 'Exponerade utomhusarbetare', why: 'Markerar yrkesmässig värmeexponering som en separat risk.' },
      ],
      vulnerability: [
        { name: 'Andel äldre befolkning', why: 'Ålder är den starkaste prediktorn för värmerelaterad dödlighetsrisk.' },
        { name: 'Grönområden per invånare', why: 'Låg trädtäckning och få parker tar bort en stadsdels viktigaste passiva kylning.' },
      ],
      adaptation: [
        { name: 'Trädkronetäckning', why: 'Följer den mest effektiva urbana kylningsåtgärden.' },
        { name: 'Täckning med kalla tak/beläggningar', why: 'Mäter antagandet av renoveringar med reflekterande ytor.' },
      ],
    },
    actions: [
      { name: 'Program för stadsträdplantering', type: 'Naturbaserad lösning' },
      { name: 'Pilotprojekt för kalla beläggningar, 6 stadsdelar', type: 'Infrastruktur' },
      { name: 'Bidragsprogram för gröna tak', type: 'Offentlig politik' },
      { name: 'Nätverk av fickparker', type: 'Naturbaserad lösning' },
    ],
    results: [
      { label: 'Yttemperatur, varmaste stadsdelar' },
      { label: 'Trädkronetäckning' },
      { label: 'Befolkning i allvarlig värmeö' },
    ],
    insight: {
      text: 'Stadsdelar som kombinerade trädplantering med kalla beläggningar såg ungefär dubbelt så stor minskning av yttemperatur jämfört med enbart trädplantering. Vinsterna koncentreras när trädkronan når en mognadströskel, vanligtvis efter den andra sommaren.',
      uncertainty:
        'Yttemperaturen härleds från termiska satellitbilder med 100 m upplösning; stadsdelsgenomsnitt kan dölja variationer från kvarter till kvarter.',
    },
    related: [
      { action: 'Pilotprojekt för kalla beläggningar', outcomeLabel: 'Yttemperatur' },
      { action: 'Endast trädplantering', outcomeLabel: 'Trädkronetäckning' },
      { action: 'Gröna tak och fickparker', outcomeLabel: 'Befolkning i värmeö' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Värmerelaterade nödsamtal per värmebölja',
    baselineNote: 'Regionen Apulien, genomsnitt 2022-2024',
    intro:
      'Värmerelaterade sjukhusinläggningar i Apulien ökar kraftigt under flerdagars värmeböljor, koncentrerade bland ensamboende invånare över 75 år.',
    ingredients: {
      hazard: [
        { name: 'Varaktighet av värmebölja', why: 'Hälsorisken ökar för varje ytterligare sammanhängande värmedag.' },
        { name: 'Lägsta nattemperatur', why: 'Brist på nattlig avkylning är en starkare dödlighetsfaktor än dagstoppar.' },
      ],
      exposure: [
        { name: 'Befolkning utan luftkonditionering hemma', why: 'Hushåll utan luftkonditionering upplever en värmebölja fullt ut inomhus.' },
        { name: 'Ensamboende invånare, 75 år och äldre', why: 'Isolering fördröjer upptäckten av värmerelaterade medicinska nödsituationer.' },
      ],
      vulnerability: [
        { name: 'Förekomst av kroniska sjukdomar', why: 'Hjärt-kärl- och luftvägssjukdomar ökar värmerelaterad dödlighetsrisk kraftigt.' },
        { name: 'Tillgång till kylcentra', why: 'Avståndet som måste tillryggaläggas avgör om invånare i riskzonen kan nå en plats för avlastning.' },
      ],
      adaptation: [
        { name: 'Befolkning täckt av värmebölje-varningar', why: 'Mäter räckvidden för det tidiga varningssystemet.' },
        { name: 'Registrerade sårbara invånare', why: 'Följer anmälan till uppföljningsregistret som utlöser kontrollbesök.' },
      ],
    },
    actions: [
      { name: 'Regionalt värme-hälsovarningssystem', type: 'Tidig varning' },
      { name: 'Register över sårbara invånare och besök', type: 'Socialtjänst' },
      { name: 'Utökning av nätverket av kylcentra', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Värmerelaterade nödsamtal' },
      { label: 'Registrerade sårbara invånare' },
      { label: 'Besökssiffror för kylcentra' },
    ],
    insight: {
      text: 'Nödsamtal minskade mest i stadsdelar där besöksregistret startades innan det första kylcentret öppnade; personlig uppföljning verkar räknas lika mycket som den fysiska infrastrukturen.',
      uncertainty: 'Data om nödsamtal är en indirekt indikator på värmerelaterad sjuklighet; de underskattar invånare som inte söker hjälp.',
    },
    related: [
      { action: 'Register och kontrollbesök', outcomeLabel: 'Nödsamtal' },
      { action: 'Utökning av kylcentra', outcomeLabel: 'Besökssiffror' },
      { action: 'Endast varningssystem', outcomeLabel: 'Täckning av varningar' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Bostäder över 30°C inomhus under toppdagar',
    baselineNote: 'Bostadsbestånd från före 1990, Andalusien',
    intro:
      'En stor del av det andalusiska bostadsbeståndet är äldre än de termiska byggnormerna. Under mycket varma dagar överstiger inomhustemperaturerna i äldre byggnader regelbundet de nivåer som anses säkra för äldre invånare.',
    ingredients: {
      hazard: [
        { name: 'Högsta inomhustemperatur', why: 'Den exponering som verkligen drabbar invånarna, skild från utomhusmätningar.' },
        { name: 'Frekvens av värmeböljor', why: 'Mer frekventa händelser ger mindre tid för renoveringsåtgärder att löna sig.' },
      ],
      exposure: [
        { name: 'Bostäder från före 1990', why: 'Identifierar beståndet byggt innan termiska normer fanns.' },
        { name: 'Hushåll utan isolering', why: 'Direkt indikator på renoveringsbehov.' },
      ],
      vulnerability: [
        { name: 'Andel låginkomstägare', why: 'Renoveringskostnad är det största hindret för de mest exponerade hushållen.' },
        { name: 'Bostäder på översta våningen eller dåligt ventilerade', why: 'Positionen i byggnaden förvärrar värmerisken oavsett inkomst.' },
      ],
      adaptation: [
        { name: 'Renoverade bostäder', why: 'Följer antagandet av isolerings-, skuggnings- och ventilationsåtgärder.' },
        { name: 'Byggnader som uppfyller den nya termiska normen', why: 'Mäter efterlevnad av den reviderade regionala byggnormen.' },
      ],
    },
    actions: [
      { name: 'Regionalt renoveringsbidrag', type: 'Offentlig politik' },
      { name: 'Ny termisk byggnorm', type: 'Reglering' },
      { name: 'Pilotprojekt för renovering med utomhusskuggning', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Bostäder över 30°C inomhus' },
      { label: 'Renoverade bostäder' },
      { label: 'Byggnader som uppfyller den nya normen' },
    ],
    insight: {
      text: 'Användningen av bidraget koncentrerades bland ägare som redan låg nära inkomsttröskeln; de fattigaste hushållen, ofta hyresgäster, har hittills fått minst nytta.',
      uncertainty:
        'Data om inomhustemperatur kommer från en panel på 1 200 bostäder med sensorer, inte hela beståndet, och kan inte nödvändigtvis generaliseras till bostäder på landsbygden.',
    },
    related: [
      { action: 'Renoveringsbidrag', outcomeLabel: 'Renoverade bostäder' },
      { action: 'Pilotprojekt för skuggning', outcomeLabel: 'Högsta inomhustemperatur' },
      { action: 'Ny byggnorm', outcomeLabel: 'Byggnader som uppfyller normen' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Förlusttakt i vattennätet',
    baselineNote: 'Regionalt vattenbolag i Thessalien, 2023',
    intro:
      'Nästan en tredjedel av det behandlade vattnet i Thessaliens distributionsnät går förlorat innan det når användarna, precis när efterfrågan ökar kraftigt under torra år när reservoarnivåerna sjunker.',
    ingredients: {
      hazard: [
        { name: 'Standardiserat nederbördsindex', why: 'Standardmått för nederbördens avvikelse från det normala.' },
        { name: 'Lagringsnivå i reservoarer', why: 'Direkt indikator på återstående marginal innan användningsbegränsningar.' },
      ],
      exposure: [
        { name: 'Befolkning under användningsbegränsning', why: 'Räknar invånare som omfattas av aktiva begränsningar.' },
        { name: 'Kommunal efterfrågan', why: 'Definierar den bas som effektivitetsåtgärder ska minska.' },
      ],
      vulnerability: [
        { name: 'Kommuner med en enda källa', why: 'Kommuner utan reservkälla har ingen marginal om huvudkällan sviktar.' },
        { name: 'Nätets ålder', why: 'Äldre ledningsnät förlorar mer vatten genom läckage.' },
      ],
      adaptation: [
        { name: 'Förlusttakt i nätet', why: 'Följer ofakturerat vatten som går förlorat genom läckage innan det når en kran.' },
        { name: 'Täckning av smarta mätare', why: 'Möjliggör läckagedetektering och efterfrågestyrd taxesättning.' },
      ],
    },
    actions: [
      { name: 'Läckagedetektering och ledningsbyte', type: 'Infrastruktur' },
      { name: 'Utrullning av smarta mätare', type: 'Infrastruktur' },
      { name: 'Progressiv taxesättning vid torka', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Förlusttakt i nätet' },
      { label: 'Täckning av smarta mätare' },
      { label: 'Säsongsbetonad toppefterfrågan' },
    ],
    insight: {
      text: 'Minskningen av förluster föregick minskningen av efterfrågan; ledningsbyte gav snabbare resultat än taxereformen, som fortfarande är i sin första hela säsong.',
      uncertainty: 'Efterfrågesiffrorna är inte väderjusterade; en del av minskningen kan spegla ett mildare 2023 snarare än enbart taxereformen.',
    },
    related: [
      { action: 'Utrullning av smarta mätare', outcomeLabel: 'Förlusttakt i nätet' },
      { action: 'Endast ledningsbyte', outcomeLabel: 'Förlusttakt i nätet' },
      { action: 'Progressiv taxesättning vid torka', outcomeLabel: 'Säsongsbetonad toppefterfrågan' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Bevattnad areal med bevattningsunderskott',
    baselineNote: 'Alentejo, odlingssäsong 2024',
    intro:
      'Gårdar i Alentejo är starkt beroende av bevattning från reservoarer som fallit under 40 % av kapaciteten under tre av de senaste fem åren, vilket tvingar fram bevattningsunderskott på en växande andel av den odlade marken.',
    ingredients: {
      hazard: [
        { name: 'Sammanhängande torra månader', why: 'Jordbrukets vattenstress ökar med varaktigheten, inte bara med nederbördsunderskottet.' },
        { name: 'Markfuktighetsunderskott', why: 'Mer direkt kopplat till grödstress än enbart nederbördsunderskottet.' },
      ],
      exposure: [
        { name: 'Bevattnad markareal', why: 'Definierar den areal som är i riskzonen om vattentilldelningen begränsas.' },
        { name: 'Gårdar beroende av en enda källa', why: 'Koncentrerar risken när den källan begränsas.' },
      ],
      vulnerability: [
        { name: 'Andel småbruk', why: 'Småbruk har mindre kapital att investera i effektivitetsåtgärder.' },
        { name: 'Andel vattenkrävande grödor', why: 'Grödsammansättningen avgör produktionens exponering för tilldelningsminskningar.' },
      ],
      adaptation: [
        { name: 'Täckning med droppbevattning', why: 'Det viktigaste verktyget för att minska jordbrukets vattenbehov utan att minska avkastningen.' },
        { name: 'Införande av torktåliga sorter', why: 'Minskar direkt avkastningens känslighet för vattenstress.' },
      ],
    },
    actions: [
      { name: 'Bidrag för omställning till droppbevattning', type: 'Offentlig politik' },
      { name: 'Försök med torktåliga sorter', type: 'Jordbruk' },
      { name: 'Nätverk av markfuktighetssensorer', type: 'Övervakning' },
    ],
    results: [
      { label: 'Vattenförbrukning per hektar' },
      { label: 'Täckning med droppbevattning' },
      { label: 'Avkastningsvariabilitet under torkår' },
    ],
    insight: {
      text: 'Gårdar som gick över till droppbevattning innan de införde torktåliga sorter visade den största kombinerade vattenbesparingen; de två åtgärderna verkar förstärka varandra snarare än att ersätta varandra.',
      uncertainty: 'Avkastningsvariabiliteten uppskattas utifrån ett urval på 280 gårdar registrerade i bidragsprogrammet, vilket kanske inte representerar icke-deltagande gårdar.',
    },
    related: [
      { action: 'Omställning till droppbevattning', outcomeLabel: 'Vattenförbrukning per hektar' },
      { action: 'Torktåliga sorter', outcomeLabel: 'Avkastningsvariabilitet' },
      { action: 'Övervakning av markfuktighet', outcomeLabel: 'Vattenförbrukning per hektar' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Återanvänt renat avloppsvatten',
    baselineNote: 'Regionen Murcia, 2024, huvudsakligen för bevattning',
    intro:
      'Murcia återanvänder redan mer renat avloppsvatten än större delen av Europa, men återanvändningskapaciteten har nått en platå eftersom efterfrågan växer snabbare än reningsverk kan byggas ut.',
    ingredients: {
      hazard: [
        { name: 'Flerårigt nederbördsunderskott', why: 'Avgör trycket på okonventionella källor.' },
        { name: 'Trend i reservoarinflöden', why: 'En fallande trend signalerar att återanvändning kommer att behöva täcka en växande andel av efterfrågan.' },
      ],
      exposure: [
        { name: 'Efterfrågan täckt med återanvänt vatten', why: 'Visar hur mycket den nuvarande försörjningen redan är beroende av återanvändning.' },
        { name: 'Jordbruksanvändare av återanvänt vatten', why: 'Koncentration av beroende bland bevattningsanvändare.' },
      ],
      vulnerability: [
        { name: 'Kapacitetsmarginal i reningsverk', why: 'En knapp marginal innebär att återanvändningskapaciteten inte kan absorbera ytterligare efterfrågeökning.' },
        { name: 'Exponering för avsaltningskostnad', why: 'Den huvudsakliga reservkällan är också den dyraste och mest energikrävande.' },
      ],
      adaptation: [
        { name: 'Återanvänt renat avloppsvatten', why: 'Direkt mått på den okonventionella försörjning som ersätter behovet av sötvatten.' },
        { name: 'Kapacitet i återanvändningsinfrastrukturen', why: 'Följer om reningskapaciteten håller jämna steg med efterfrågan.' },
      ],
    },
    actions: [
      { name: 'Utbyggnad av tertiärt reningsverk', type: 'Infrastruktur' },
      { name: 'Distributionsnät för återanvänt vatten', type: 'Infrastruktur' },
      { name: 'Incitament för jordbruksåteranvändning', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Återanvänt renat avloppsvatten' },
      { label: 'Kompenserad efterfrågan på sötvatten' },
      { label: 'Kapacitetsmarginal för rening' },
    ],
    insight: {
      text: 'De återanvända volymerna fortsätter att öka, men den krympande kapacitetsmarginalen är vad som bör bevakas; utan ytterligare utbyggnad av verk förväntas tillväxten i återanvändning stagnera inom två till tre säsonger.',
      uncertainty: 'Kapacitetsmarginalen är modellerad utifrån operatörsrapporterade siffror och har inte granskats oberoende sedan 2023.',
    },
    related: [
      { action: 'Utbyggnad av återanvändningsnätet', outcomeLabel: 'Återanvänt avloppsvatten' },
      { action: 'Utbyggnad av reningsverket', outcomeLabel: 'Kapacitetsmarginal' },
      { action: 'Incitament för jordbruksåteranvändning', outcomeLabel: 'Kompenserad efterfrågan på sötvatten' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Odlad mark i kontinuerlig monokultur',
    baselineNote: 'Venetos lågland, 2024',
    intro:
      'Nästan hälften av den odlade marken i Venetos lågland förblir i kontinuerlig majsodling, ett system som allt mer utsätts för både värmestress och sommarens vattenstress samma år.',
    ingredients: {
      hazard: [
        { name: 'Värmestressdagar under odlingssäsongen', why: 'Orsakar direkt avkastningsförluster för värmekänsliga grödor.' },
        { name: 'Nederbördsunderskott på sommaren', why: 'Förvärrar värmestressen under samma kritiska tillväxtfönster.' },
      ],
      exposure: [
        { name: 'Areal i monokulturodling', why: 'Ett koncentrerat grödval koncentrerar klimatrisken.' },
        { name: 'Jordbruksinkomst beroende av en enda gröda', why: 'Den finansiella exponeringen speglar den agronomiska exponeringen.' },
      ],
      vulnerability: [
        { name: 'Andel småbruk', why: 'Småbruk har mindre kapacitet att bära kostnaden för att övergå till diversifiering.' },
        { name: 'Tillgång till avsättningsmarknader för andra grödor', why: 'Diversifiering lönar sig bara om det finns en köpare för den nya grödan.' },
      ],
      adaptation: [
        { name: 'Areal i diversifierad växtföljd', why: 'Följer antagandet av den centrala anpassningspraxisen.' },
        { name: 'Gårdar med en sekundär inkomstgröda', why: 'Mer direkt mått på uppnådd riskminskning än enbart areal.' },
      ],
    },
    actions: [
      { name: 'Rådgivningstjänst för diversifiering', type: 'Rådgivning' },
      { name: 'Marknadsutveckling för andra grödor', type: 'Marknad' },
      { name: 'Övergångsbidrag för diversifiering', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Areal i diversifierad växtföljd' },
      { label: 'Gårdar med en sekundär inkomstgröda' },
      { label: 'Avkastningsförlust under år med värmestress' },
    ],
    insight: {
      text: 'Diversifierade gårdar med rådgivning fick ungefär dubbelt så stor vinst i avkastningsstabilitet jämfört med gårdar som endast fick bidrag; tillgång till agronomisk rådgivning verkar räknas mer än bidragets storlek.',
      uncertainty: 'Siffrorna för avkastningsförlust jämför en liten panel av diversifierade gårdar med regionala genomsnitt, utan matchad kontrollgrupp.',
    },
    related: [
      { action: 'Endast rådgivningstjänst', outcomeLabel: 'Areal i diversifierad växtföljd' },
      { action: 'Marknadsutveckling', outcomeLabel: 'Sekundär inkomstgröda' },
      { action: 'Övergångsbidrag', outcomeLabel: 'Avkastningsförlust under år med värmestress' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Odlad mark med marktäckande grödor',
    baselineNote: 'Vallonien, 2024',
    intro:
      'Markens organiska innehåll har minskat på stora delar av Valloniens jordbruksmark de senaste decennierna, vilket har minskat markens förmåga att hålla kvar vatten både under torrperioder och under kraftiga regn.',
    ingredients: {
      hazard: [
        { name: 'Nederbördsintensitetsindex', why: 'Avgör hur mycket vatten marken måste absorbera inom ett kort tidsfönster.' },
        { name: 'Sammanhängande torra dagar', why: 'Definierar torkkomponenten i utmaningen med markens vattenhållning.' },
      ],
      exposure: [
        { name: 'Odlad mark med försämrad markstruktur', why: 'Identifierar den mark som är minst kapabel att dämpa endera extremen.' },
        { name: 'Odlade sluttningar som är utsatta för erosion', why: 'Förvärrar förlusten av vattenhållning genom förlust av matjord.' },
      ],
      vulnerability: [
        { name: 'Markens organiska innehåll, mest sårbara gårdar', why: 'Gårdar som utgår från de fattigaste jordarna bygger upp risk snabbast.' },
        { name: 'Andel kontinuerlig jordbearbetning', why: 'Plöjning är den huvudsakliga drivkraften bakom fortsatt markförsämring.' },
      ],
      adaptation: [
        { name: 'Täckning med marktäckande grödor', why: 'Följer den praxis som mest direkt är kopplad till att återställa markens vattenhållningsförmåga.' },
        { name: 'Areal med reducerad eller ingen jordbearbetning', why: 'Mäter antagandet av den kompletterande markförvaltningspraxisen.' },
      ],
    },
    actions: [
      { name: 'Bidrag för marktäckande grödor', type: 'Offentlig politik' },
      { name: 'Stöd till omställning till plöjningsfri odling', type: 'Offentlig politik' },
      { name: 'Nätverk för markövervakning', type: 'Övervakning' },
    ],
    results: [
      { label: 'Odlad mark med marktäckande grödor' },
      { label: 'Markens organiska innehåll, övervakade gårdar' },
      { label: 'Ytavrinning efter kraftiga regn' },
    ],
    insight: {
      text: 'Minskningen av ytavrinning blev mätbar först under den tredje säsongen efter införandet av marktäckande grödor, när det organiska innehållet synligt hade återställts; nyttan följer praxisförändringen med cirka två års fördröjning.',
      uncertainty: 'Markens organiska innehåll provtas årligen på ett övervakningsurval av 400 gårdar; regionala genomsnitt extrapoleras från detta urval.',
    },
    related: [
      { action: 'Bidrag för marktäckande grödor', outcomeLabel: 'Täckning med marktäckande grödor' },
      { action: 'Omställning till plöjningsfri odling', outcomeLabel: 'Ytavrinning efter kraftiga regn' },
      { action: 'Nätverk för markövervakning', outcomeLabel: 'Markens organiska innehåll' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Gårdar täckta av klimatindexerad försäkring',
    baselineNote: 'Apulien, 2024',
    intro:
      'Anslutningsgraden för klimatindexerad skördeförsäkring i Apulien förblir låg i förhållande till den växande exponeringen för både torka och sen frost, vilket lämnar många gårdar finansiellt sårbara för en enda dålig säsong.',
    ingredients: {
      hazard: [
        { name: 'Tillförlitlighet i säsongsprognoser', why: 'Avgör den ledtid som tidig varning verkligen kan erbjuda.' },
        { name: 'Frekvens av kombinerade värme-torka-episoder', why: 'Precis den riskkombination som försäkringsprodukter prissätts för.' },
      ],
      exposure: [
        { name: 'Oförsäkrad odlad areal', why: 'Direkt mått på den finansiella exponeringen för en dålig säsong.' },
        { name: 'Gårdar utan prognosabonnemang', why: 'Identifierar gårdar utanför informationskretsen för tidig varning.' },
      ],
      vulnerability: [
        { name: 'Skuld-inkomstkvot för gårdar', why: 'Avgör hur mycket en enda dålig säsong kan hota gårdens livskraft.' },
        { name: 'Andel småbruk', why: 'Småbruk är generellt minst kapabla att självförsäkra genom sparande.' },
      ],
      adaptation: [
        { name: 'Försäkringsanslutning', why: 'Följer antagandet av det huvudsakliga verktyget för finansiell motståndskraft.' },
        { name: 'Abonnenter på säsongsprognoser', why: 'Mäter räckvidden för rådgivningstjänsten för tidig varning.' },
      ],
    },
    actions: [
      { name: 'Bidrag för klimatindexerad försäkring', type: 'Offentlig politik' },
      { name: 'Rådgivningstjänst för säsongsprognoser', type: 'Tidig varning' },
      { name: 'Informationsprogram för kooperativ', type: 'Rådgivning' },
    ],
    results: [
      { label: 'Försäkringsanslutning' },
      { label: 'Abonnenter på prognoser' },
      { label: 'Oförsäkrad odlad areal' },
    ],
    insight: {
      text: 'Anslutningen ökade snabbare genom information via kooperativ än genom bidraget ensamt; jordbrukare var mer benägna att teckna försäkring efter att ha hört om en granne som fått ersättning.',
      uncertainty: 'Anslutningssiffrorna är självrapporterade av försäkringsbolagen; jämförelser mellan regioner bör ses som vägledande, inte exakta.',
    },
    related: [
      { action: 'Rådgivningstjänst för prognoser', outcomeLabel: 'Abonnenter på prognoser' },
      { action: 'Information via kooperativ', outcomeLabel: 'Försäkringsanslutning' },
      { action: 'Endast försäkringsbidrag', outcomeLabel: 'Försäkringsanslutning' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Skogsareal med hög bränslemängd',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'Decennier av minskad betesdrift och skogsförvaltning har lämnat stora skogsområden i Provence med tät, sammanhängande bränslemängd, vilket gör att bränder kan sprida sig snabbare och brinna intensivare.',
    ingredients: {
      hazard: [
        { name: 'Meteorologiskt brandriskindex', why: 'Kombinerar temperatur, luftfuktighet och vind till ett dagligt standardmått på brandfara.' },
        { name: 'Bränslets fuktinnehåll', why: 'Den direkta fysiska faktorn för hur lätt vegetation antänds och sprider eld.' },
      ],
      exposure: [
        { name: 'Skogsareal vid gränsen mellan bebyggelse och vildmark', why: 'Där bränsle och bebyggelse överlappar är konsekvenserna av en brandhärd störst.' },
        { name: 'Obehandlad areal med hög bränslemängd', why: 'Definierar omfattningen av den återstående uppgiften att minska bränsle.' },
      ],
      vulnerability: [
        { name: 'Andel övergiven mark', why: 'Övergiven jordbruksmark är en viktig drivkraft för bränsleansamling.' },
        { name: 'Samhällen med endast en tillfartsväg', why: 'Begränsade evakueringsvägar förvärrar konsekvenserna av en snabb brand.' },
      ],
      adaptation: [
        { name: 'Längd på brandgatunätverket', why: 'Följer den huvudsakliga fysiska åtgärden för att sakta ner brandspridning.' },
        { name: 'Areal med kontrollerad bränning/betesdrift', why: 'Mäter aktiv bränsleminskning utöver passiva brandgator.' },
      ],
    },
    actions: [
      { name: 'Utbyggnad av brandgatunätverket', type: 'Markförvaltning' },
      { name: 'Program för styrd betesdrift', type: 'Markförvaltning' },
      { name: 'Pilotprojekt för kontrollerad bränning', type: 'Markförvaltning' },
    ],
    results: [
      { label: 'Skogsareal med hög bränslemängd' },
      { label: 'Längd på brandgatunätverket' },
      { label: 'Areal med styrd betesdrift' },
    ],
    insight: {
      text: 'Brandgator kombinerade med styrd betesdrift minskade bränslemängden cirka 40 % snabbare än enbart brandgator, även om tillväxten av betad areal har saktat ner eftersom den mest tillgängliga marken redan är i bruk.',
      uncertainty: 'Bränslemängden uppskattas genom periodiska LiDAR-mätningar, ungefär vartannat år; den årliga utvecklingen interpoleras mellan mätdatum.',
    },
    related: [
      { action: 'Program för kontrollerad bränning', outcomeLabel: 'Areal med hög bränslemängd' },
      { action: 'Utbyggnad av brandgator', outcomeLabel: 'Längd på brandgatunätverket' },
      { action: 'Styrd betesdrift', outcomeLabel: 'Areal med styrd betesdrift' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Genomsnittlig tid till första insats',
    baselineNote: 'Högriskområden, Andalusien, 2024',
    intro:
      'Den genomsnittliga insatstiden i högriskområden har minskat kraftigt sedan ett detektionsnätverk med satellit och kameror togs i drift, även om täckningsluckor kvarstår i de mest avlägsna skogsområdena.',
    ingredients: {
      hazard: [
        { name: 'Meteorologiskt brandriskindex', why: 'Dagar med hög fara är de dagar då snabb detektion betyder mest.' },
        { name: 'Historisk täthet av brandhärdar', why: 'Identifierar var investering i detektion har bäst förväntad avkastning.' },
      ],
      exposure: [
        { name: 'Skogsareal utan kameratäckning', why: 'Detektionsluckor omsätts direkt i långsammare insats.' },
        { name: 'Samhällen med över 20 minuters insatstid', why: 'Definierar den befolkning som är mest utsatt för långsam första insats.' },
      ],
      vulnerability: [
        { name: 'Områden med endast en tillfartsväg', why: 'Fördröjer både detektionsteamens ankomst och evakueringen.' },
        { name: 'Insatsområden beroende av volontärer', why: 'Insatskapaciteten är lägre där professionella team är längre bort.' },
      ],
      adaptation: [
        { name: 'Täckning av detektionsnätverket', why: 'Följer andelen högriskskog under aktiv övervakning.' },
        { name: 'Genomsnittlig tid till första insats', why: 'Det resultat som investeringen i detektion ska förbättra.' },
      ],
    },
    actions: [
      { name: 'Detektionsnätverk med satellit och kameror', type: 'Övervakning' },
      { name: 'Extra helikopterbas för snabb insats', type: 'Insats' },
      { name: 'Utökning av utbildning för volontärteam', type: 'Beredskap' },
    ],
    results: [
      { label: 'Genomsnittlig tid till första insats' },
      { label: 'Täckning av detektionsnätverket' },
      { label: 'Bränd areal per brandhärd' },
    ],
    insight: {
      text: 'Bränd areal per brandhärd minskade mest i områden som fick både kameratäckning och en helikopterbas närmare; enbart detektion, utan snabbare insatsmedel i närheten, visade en mindre effekt.',
      uncertainty: 'Bränd areal per brandhärd är känslig för årlig väderrelaterad variation; flerårig utjämning minskar detta brus utan att ta bort det.',
    },
    related: [
      { action: 'Detektionsnätverk med kameror', outcomeLabel: 'Detektionstäckning' },
      { action: 'Tillägg av en helikopterbas', outcomeLabel: 'Tid till första insats' },
      { action: 'Utbildning av volontärteam', outcomeLabel: 'Bränd areal per brandhärd' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Bostäder med röjd försvarbar zon',
    baselineNote: 'Gränsen mellan bebyggelse och vildmark, Attika',
    intro:
      'De flesta bostäder vid gränsen mellan bebyggelse och vildmark i Attika saknar fortfarande en röjd försvarbar zon, och många samhällen har aldrig övat en evakueringsväg.',
    ingredients: {
      hazard: [
        { name: 'Meteorologiskt brandriskindex', why: 'Definierar hur ofta förhållanden uppstår som samhällen måste vara förberedda på.' },
        { name: 'Gnistspridningsavstånd', why: 'Avgör hur långt från brandfronten en bostad fortfarande är i riskzonen.' },
      ],
      exposure: [
        { name: 'Bostäder vid gränsen mellan bebyggelse och vildmark', why: 'Den befolkning som detta anpassningsfall är specifikt avsett att skydda.' },
        { name: 'Samhällen med endast en evakueringsväg', why: 'Koncentrerar konsekvenserna om den vägen blockeras.' },
      ],
      vulnerability: [
        { name: 'Hushåll utan brandplan', why: 'Avsaknad av plan är den starkaste prediktorn för fördröjd evakuering.' },
        { name: 'Äldre eller mindre rörliga invånare', why: 'Långsammare evakuering förvärrar konsekvenserna av en snabb brand.' },
      ],
      adaptation: [
        { name: 'Efterlevnad av den försvarbara zonen', why: 'Den huvudsakliga åtgärden på bostadsnivå som minskar risken för antändning av gnistor.' },
        { name: 'Hushåll med en inövad evakueringsplan', why: 'Följer beredskapen på samhällsnivå, inte bara den fysiska zonen.' },
      ],
    },
    actions: [
      { name: 'Bidrags- och inspektionsprogram för försvarbar zon', type: 'Offentlig politik' },
      { name: 'Evakueringsövningar i samhället', type: 'Beredskap' },
      { name: 'Nätverk av brandkontaktpersoner i stadsdelen', type: 'Samhälle' },
    ],
    results: [
      { label: 'Efterlevnad av den försvarbara zonen' },
      { label: 'Hushåll med en evakueringsplan' },
      { label: 'Förlorade byggnader per händelse' },
    ],
    insight: {
      text: 'Stadsdelar med en aktiv brandkontaktperson hade efterlevnadsgrader cirka 50 % högre än de som endast förlitade sig på bidragsprogrammet; en pålitlig lokal kontakt verkar räknas mer än inspektionskravet.',
      uncertainty:
        'Siffrorna för förlorade byggnader kommer från ett litet antal händelser under tre säsonger och är känsliga för den exakta platsen där dessa bränder inträffade.',
    },
    related: [
      { action: 'Nätverk av brandkontaktpersoner', outcomeLabel: 'Efterlevnad av den försvarbara zonen' },
      { action: 'Evakueringsövningar', outcomeLabel: 'Hushåll med en plan' },
      { action: 'Bidrags- och inspektionsprogram', outcomeLabel: 'Förlorade byggnader per händelse' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Kustlinje som drar sig tillbaka mer än en meter per år',
    baselineNote: 'Zeelands kust, 2024',
    intro:
      'Nästan en tredjedel av Zeelands öppna kust drar sig nu tillbaka mer än en meter per år, vilket placerar en växande andel av kustinfrastrukturen inom den erosionsbuffertzon som fastställdes för decennier sedan.',
    ingredients: {
      hazard: [
        { name: 'Hastighet av kustlinjetillbakadragning', why: 'Direkt fysiskt mått på erosionsfaran.' },
        { name: 'Frekvens av stormfloder', why: 'Stormar förvandlar gradvis erosion till plötslig förlust.' },
      ],
      exposure: [
        { name: 'Tillgångar i erosionsbuffertzonen', why: 'Tillgångar och infrastruktur i riskzonen inom det förutspådda tillbakadragningsområdet.' },
        { name: 'Befolkning i låglänta kustområden', why: 'Invånare som samtidigt är exponerade för erosion och havsöversvämning.' },
      ],
      vulnerability: [
        { name: 'Beroende av en enda tillfartsväg', why: 'Kustsamhällen har ofta begränsade evakuerings- och försörjningsvägar.' },
        { name: 'Lokal ekonomi beroende av turism', why: 'Erosion hotar den strandattraktion som den lokala ekonomin är beroende av.' },
      ],
      adaptation: [
        { name: 'Volym av sandpåfyllning', why: 'Den huvudsakliga åtgärden som används för att kompensera för erosion på denna kust.' },
        { name: 'Kustlinje under styrd buffertzon', why: 'Följer andelen kustlinje med en formell erosionsförvaltningsplan.' },
      ],
    },
    actions: [
      { name: 'Program för sandpåfyllning', type: 'Naturbaserad lösning' },
      { name: 'Förstärkning av dyner', type: 'Infrastruktur' },
      { name: 'Uppdatering av kustbuffertzonindelning', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Kustlinje som drar sig tillbaka mer än 1 m/år' },
      { label: 'Kustlinje under styrd buffertzon' },
      { label: 'Tillgångar i erosionsbuffertzonen' },
    ],
    insight: {
      text: 'Sträckor som gynnats av både sandpåfyllning och dynförstärkning visar stabilisering av erosionen, medan sträckor med endast påfyllning fortsätter att dra sig tillbaka, om än långsammare.',
      uncertainty: 'Tillbakadragningshastigheterna mäts genom årlig flygfotografering; en storms påverkan kan tillfälligt förvränga ett enskilt års avläsning.',
    },
    related: [
      { action: 'Förstärkning av dyner', outcomeLabel: 'Hastighet av kustlinjetillbakadragning' },
      { action: 'Uppdatering av buffertzonindelning', outcomeLabel: 'Kustlinje under styrd buffertzon' },
      { action: 'Sandpåfyllning', outcomeLabel: 'Tillgångar i erosionsbuffertzonen' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Kustlinje med tillräckligt skydd mot havsöversvämning',
    baselineNote: 'Apuliens kust, 2024',
    intro:
      'Något mer än hälften av Apuliens bebyggda kustlinje uppfyller för närvarande den uppdaterade regionala normen för skydd mot havsöversvämning, efter en rad skadliga kustöversvämningshändelser under det senaste decenniet.',
    ingredients: {
      hazard: [
        { name: 'Översvämningshöjd, referenshändelse', why: 'Definierar den fysiska tröskel som kustskydd är dimensionerat för.' },
        { name: 'Trend i havsnivåhöjning', why: 'Höjer regelbundet den referensnivå som skydden måste överstiga.' },
      ],
      exposure: [
        { name: 'Tillgångar bakom icke-överensstämmande skydd', why: 'Tillgångar som fortfarande är exponerade trots befintligt men otillräckligt skydd.' },
        { name: 'Kritisk infrastruktur i havsöversvämningszon', why: 'Hamnar samt el- och vattennät ger konsekvenser bortom direkt skada.' },
      ],
      vulnerability: [
        { name: 'Åldrande tekniska skyddsverk', why: 'Äldre vallar utformades ofta enligt en lägre historisk norm.' },
        { name: 'Liten kvarvarande naturlig buffert', why: 'Där dyner eller våtmarker har försvunnit bär tekniska skyddsverk hela lasten ensamma.' },
      ],
      adaptation: [
        { name: 'Kustlinje som uppfyller skyddsnormen', why: 'Det centrala resultatet som detta anpassningsfall är byggt kring.' },
        { name: 'Längd av hybridskydd', why: 'Följer antagandet av den kombinerade tekniska och naturbaserade metoden, som presterar bäst vid extrema händelser.' },
      ],
    },
    actions: [
      { name: 'Vallförstärkning', type: 'Infrastruktur' },
      { name: 'Återställande av levande kust och våtmark', type: 'Naturbaserad lösning' },
      { name: 'Uppgradering av havsöversvämningsskyddskonstruktion', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Kustlinje som uppfyller havsöversvämningsnormen' },
      { label: 'Längd av hybridskydd' },
      { label: 'Tillgångar bakom icke-överensstämmande skydd' },
    ],
    insight: {
      text: 'Hybridsträckor klarade sig bättre under havsöversvämningshändelsen 2023 än rent tekniska sträckor med jämförbar exponering, vilket stärker argumentet för att kombinera våtmarksåterställning och hård infrastruktur i stället för att välja endera.',
      uncertainty: 'Prestandajämförelsen baseras på en enda stormhändelse; fler händelser behövs innan den hybrida fördelen kan anses statistiskt robust.',
    },
    related: [
      { action: 'Uppgradering av skyddskonstruktion', outcomeLabel: 'Kustlinje som uppfyller normen' },
      { action: 'Våtmarksåterställning', outcomeLabel: 'Längd av hybridskydd' },
      { action: 'Vallförstärkning', outcomeLabel: 'Tillgångar bakom icke-överensstämmande skydd' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Hushåll i mycket högrisk-reträttzon',
    baselineNote: 'Ebrodeltats kustremsa, 2024',
    intro:
      'En avgränsad sträcka av Ebrodeltats kust förutspås nu ligga under nivån för normalt tidvatten inom 30 år enligt det havsnivåscenario som regionen antagit, vilket utlöser den första formella, planerade styrda reträttprocessen av sitt slag i landet.',
    ingredients: {
      hazard: [
        { name: 'Förutspådd havsnivåhöjning över 30 år', why: 'Definierar planeringshorisonten och den geografiska omfattningen av reträtten.' },
        { name: 'Frekvens av besvärande översvämningar', why: 'Ett tidigt, konkret tecken på det skiftande referensläget i reträttzonen.' },
      ],
      exposure: [
        { name: 'Hushåll i förutspådd reträttzon', why: 'Den befolkning som denna planeringsprocess är avsedd att följa.' },
        { name: 'Offentlig infrastruktur i reträttzon', why: 'Vägar, nät och skolor som också måste flyttas eller avvecklas.' },
      ],
      vulnerability: [
        { name: 'Ägare utan besparingar för omlokalisering', why: 'Finansiell kapacitet avgör om reträtten är frivillig eller tvingad.' },
        { name: 'Flergenerationsboende', why: 'De mest förankrade hushållen möter ofta en högre icke-finansiell kostnad för omlokalisering.' },
      ],
      adaptation: [
        { name: 'Hushåll registrerade i omlokaliseringsprogrammet', why: 'Följer det frivilliga antagandet av det huvudsakliga policyverktyget.' },
        { name: 'Antagen markanvändningsplan för frigjord kustmark', why: 'Avgör om reträtten följs av en tydlig, planerad framtid för den marken.' },
      ],
    },
    actions: [
      { name: 'Start av planeringsprocessen för styrd reträtt', type: 'Offentlig politik' },
      { name: 'Frivilligt kompensationsprogram för omlokalisering', type: 'Offentlig politik' },
      { name: 'Plan för renaturering av frigjord mark', type: 'Naturbaserad lösning' },
    ],
    results: [
      { label: 'Registrerade hushåll' },
      { label: 'Frekvens av besvärande översvämningar' },
      { label: 'Frigjord mark under renatureringsplan' },
    ],
    insight: {
      text: 'Registreringen går stadigt framåt men ligger fortfarande långt under andelen hushåll som prognosen identifierar som mest riskutsatta; planerare noterar att kompensationsnivån, mer än riskmedvetenhet, nu är det huvudsakliga hindret för snabbare antagande.',
      uncertainty:
        'Detta är det första styrda reträttprogrammet av sitt slag i landet; jämförbara data om långsiktiga resultat för omlokaliserade hushåll förblir begränsade.',
    },
    related: [
      { action: 'Kustbuffertzonindelning', outcomeLabel: 'Registrerade hushåll' },
      { action: 'Renaturering av frigjord mark', outcomeLabel: 'Mark under renatureringsplan' },
      { action: 'Kompensationsprogram för omlokalisering', outcomeLabel: 'Registrerade hushåll' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Täckning med hårdgjorda ytor',
    baselineNote: 'Storstadskärnan i München, 2024',
    intro:
      'Münchens stadskärna förblir kraftigt hårdgjord, vilket begränsar både naturlig avvattning och passiv kylning, just när sommarens värmeböljor och kraftiga regn båda blir vanligare.',
    ingredients: {
      hazard: [
        { name: 'Frekvens av kombinerade värme- och kraftig regn-episoder', why: 'Städer möter nu båda farorna under samma säsong, ibland samma vecka.' },
        { name: 'Toppflöde av dagvatten', why: 'Definierar den avvattningsbelastning som grön infrastruktur måste absorbera.' },
      ],
      exposure: [
        { name: 'Täckning med hårdgjorda ytor', why: 'Direkt faktor för både ytavrinning och värmelagring.' },
        { name: 'Befolkning i stadsdelar med lite grönska', why: 'Identifierar invånare utan de kombinerade fördelarna av kylning och avvattning.' },
      ],
      vulnerability: [
        { name: 'Stadsdelar under grönskatröskeln', why: 'Signalerar var skillnaden i livskvalitet och motståndskraft är störst.' },
        { name: 'Zoner med risk för bräddning från kombinerat avloppssystem', why: 'Äldre avvattningsnät förvärrar exponeringen för avrinning.' },
      ],
      adaptation: [
        { name: 'Areal med grön infrastruktur', why: 'Följer den kombinerade arealen av parker, gröna tak och gröna diken.' },
        { name: 'Omvandling till genomsläppliga ytor', why: 'Mäter den direkta minskningen av den hårdgjorda ytan som orsakar båda farorna.' },
      ],
    },
    actions: [
      { name: 'Krav på grönt tak för nybyggnation', type: 'Reglering' },
      { name: 'Program för gröna diken', type: 'Naturbaserad lösning' },
      { name: 'Renovering med genomsläpplig beläggning', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Täckning med hårdgjorda ytor' },
      { label: 'Areal med grön infrastruktur' },
      { label: 'Toppflöde av dagvatten' },
    ],
    insight: {
      text: 'Minskningen av ytavrinning koncentrerades till stadsdelar som kombinerade gröna diken med genomsläpplig beläggning; enbart gröna tak visade en mindre avvattningseffekt, trots nytta för kylning.',
      uncertainty: 'Avrinningssiffrorna är modellerade utifrån en hydrologisk simulering kalibrerad på ett urval av övervakade utloppspunkter, inte uppmätt i hela staden.',
    },
    related: [
      { action: 'Program för gröna diken', outcomeLabel: 'Toppflöde av dagvatten' },
      { action: 'Renovering med genomsläpplig beläggning', outcomeLabel: 'Täckning med hårdgjorda ytor' },
      { action: 'Krav på grönt tak', outcomeLabel: 'Areal med grön infrastruktur' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Transformatorstationer i översvämningsriskområde',
    baselineNote: 'Storstadsnätet i Thessaloniki, 2024',
    intro:
      'En betydande del av Thessalonikis transformatorstationer och pumpstationer ligger i kartlagda översvämningsriskområden, vilket skapar en kombinerad felväg där en översvämning kan slå ut både el och vatten samtidigt.',
    ingredients: {
      hazard: [
        { name: 'Sammanträffande av kombinerade faror', why: 'Den specifika risken är samtidigt fel i två system, inte det ena eller det andra separat.' },
        { name: 'Frekvens av extrem vind och översvämningar', why: 'De två typerna av fara som är mest sannolika att störa infrastruktur samtidigt.' },
      ],
      exposure: [
        { name: 'Kritiska anläggningar i faroområde', why: 'Transformatorstationer, pumpstationer och depåer belägna i de kartlagda riskområdena.' },
        { name: 'Befolkning som betjänas av tillgångar med en enda felpunkt', why: 'Visar hur många invånare som är beroende av infrastruktur utan redundans.' },
      ],
      vulnerability: [
        { name: 'Anläggningar utan reservkraft', why: 'Avgör om ett enskilt fel utvecklas till ett bredare tjänstebortfall.' },
        { name: 'Andel föråldrad infrastruktur', why: 'Äldre tillgångar är generellt mindre motståndskraftiga under kombinerad stress.' },
      ],
      adaptation: [
        { name: 'Förstärkta eller omlokaliserade kritiska anläggningar', why: 'Direkt mått på minskad exponering för tillgångar med störst konsekvenser.' },
        { name: 'Anläggningar med reservkraft eller redundans', why: 'Följer den åtgärd som begränsar omfattningen av ett kaskadfel.' },
      ],
    },
    actions: [
      { name: 'Program för översvämningsskydd av transformatorstationer', type: 'Infrastruktur' },
      { name: 'Reservkraft, pumpstationer', type: 'Infrastruktur' },
      { name: 'Omlokalisering av kritiska tillgångar, 2 anläggningar', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Transformatorstationer i översvämningsriskområde' },
      { label: 'Anläggningar med reservkraft' },
      { label: 'Kombinerade felhändelser per år' },
    ],
    insight: {
      text: 'Installationen av reservkraft gav den snabbaste minskningen av kombinerade felhändelser; översvämningsskyddet för enskilda transformatorstationer tar längre tid och genomförs över ett flerårigt program.',
      uncertainty: 'Antalet kombinerade felhändelser baseras på operatörernas incidentloggar, som kan underskatta korta, självlösande avbrott.',
    },
    related: [
      { action: 'Översvämningsskydd av transformatorstationer', outcomeLabel: 'Transformatorstationer i riskområde' },
      { action: 'Installation av reservkraft', outcomeLabel: 'Anläggningar med reservkraft' },
      { action: 'Omlokalisering av kritiska tillgångar', outcomeLabel: 'Kombinerade felhändelser' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Förvaltningar med ett delat klimatriskregister',
    baselineNote: 'Storstadsregionen Lyon, 2024',
    intro:
      'Information om klimatrisk i storstadsregionen Lyon har historiskt förvarats separat hos förvaltningarna för transport, vatten, hälsa och stadsplanering, vilket har fördröjt den samordnade responsen på kombinerade händelser.',
    ingredients: {
      hazard: [
        { name: 'Frekvens av händelser med flera faror', why: 'Styrningsluckor betyder mest när flera förvaltningar måste reagera samtidigt.' },
        { name: 'Tvärförvaltningsmässig responstid, testad vid övning', why: 'Direkt mått på den verkliga samordningskvaliteten hos den nuvarande styrningsstrukturen.' },
      ],
      exposure: [
        { name: 'Befolkning som betjänas av osamordnade responsområden', why: 'Där administrativa gränser inte sammanfaller med geografin för en kombinerad händelse.' },
        { name: 'Förvaltningar utan delade riskdata', why: 'Definierar omfattningen av det samordningsgap som detta anpassningsfall adresserar.' },
      ],
      vulnerability: [
        { name: 'Överlappande farozoner mellan förvaltningsgränser', why: 'Förklarar varför planering från en enskild förvaltning missar den kombinerade risken.' },
        { name: 'Avsaknad av gemensamt kommandoprotokoll för operationer', why: 'Ett precist och åtgärdbart styrningsgap, inte ett allmänt kapacitetsproblem.' },
      ],
      adaptation: [
        { name: 'Förvaltningar med ett delat klimatriskregister', why: 'Den centrala strukturella åtgärden i integrerad styrning.' },
        { name: 'Genomförda gemensamma övningar för respons på flera faror', why: 'Följer om delade data omsätts i verkligt inövad samordning.' },
      ],
    },
    actions: [
      { name: 'Delad plattform för klimatriskdata', type: 'Styrning' },
      { name: 'Antagande av det gemensamma kommandoprotokollet för operationer', type: 'Styrning' },
      { name: 'Tvärförvaltningsmässiga responsövningar', type: 'Beredskap' },
    ],
    results: [
      { label: 'Förvaltningar med delat riskregister' },
      { label: 'Tvärförvaltningsmässig responstid, övning' },
      { label: 'Genomförda gemensamma övningar per år' },
    ],
    insight: {
      text: 'Responstider testade vid övning förbättrades mest efter antagandet av det gemensamma kommandoprotokollet, inte enbart genom datadelning; verkligt inövad samordning räknades mer än delade instrumentpaneler ensamma.',
      uncertainty: 'Responstidssiffrorna kommer från planerade övningar, som kanske inte fullt ut speglar samordningen under trycket av en verklig händelse.',
    },
    related: [
      { action: 'Delad plattform för riskdata', outcomeLabel: 'Förvaltningar med delat register' },
      { action: 'Gemensamma responsövningar', outcomeLabel: 'Responstid, övning' },
      { action: 'Kommandoprotokoll för operationer', outcomeLabel: 'Responstid, övning' },
    ],
  },
}
