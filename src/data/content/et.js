// Estonian content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'Euroopa jõgikondades ja rannikulinnades suruvad üha sagedasemad äärmuslikud sademed ja tõusev merevesi üleujutusriski ajaloolistest normidest kaugemale. Need kohanemisjuhtumid hõlmavad peamisi kohanemisteid: inimeste ja vara kaitsmine, kogukondade valmisoleku parandamine reageerimiseks, looduslike puhvrite taastamine ja linnade toimimiseks vajalike drenaažisüsteemide moderniseerimine.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Elanikkonna üleujutusriski vähendamine',
        goal: 'Vähendada üleujutusriskile avatud inimeste ja vara arvu.',
        tags: ['Ohustatus', 'Maakasutus'],
      },
      'improve-flood-preparedness': {
        title: 'Üleujutusteks valmisoleku parandamine',
        goal: 'Parandada varajast hoiatamist ja hädaolukorra valmisolekut.',
        tags: ['Valmisolek', 'Varajane hoiatamine'],
      },
      'nature-based-flood-protection': {
        title: 'Loodusliku üleujutuskaitse tugevdamine',
        goal: 'Kasutada ökosüsteemide taastamist üleujutuste mõju leevendamiseks.',
        tags: ['Kohanemine', 'Loodusel põhinevad lahendused'],
      },
      'improve-urban-drainage': {
        title: 'Linna drenaaži parandamine',
        goal: 'Vähendada äkkuleujutuste mõju linnas.',
        tags: ['Taristu', 'Linnakeskkond'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Kuumalained muutuvad Lõuna- ja Kesk-Euroopas üha pikemaks ja intensiivsemaks, koormates nii rahvatervisesüsteeme kui ka jahedama kliima jaoks kavandatud linnataristut. Need kohanemisjuhtumid käsitlevad linnaohustatust, haavatavate elanike kaitset ja hoonete soojustoimivust.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Kuumaohustatuse vähendamine linnas',
        goal: 'Vähendada õhu- ja pinnatemperatuuri tiheda linnastumisega piirkondades.',
        tags: ['Ohustatus', 'Linnaroheline'],
      },
      'protect-vulnerable-heat': {
        title: 'Haavatavate rühmade kaitse kuumalainete ajal',
        goal: 'Parandada varajast hoiatamist ja hädaolukorra reageerimist ohustatud elanikele.',
        tags: ['Valmisolek', 'Rahvatervis'],
      },
      'building-thermal-resilience': {
        title: 'Hoonete soojuskindluse parandamine',
        goal: 'Vähendada sisekliima kuumaohustatust renoveerimise ja projekteerimisstandardite kaudu.',
        tags: ['Kohanemine', 'Hooned'],
      },
    },
  },
  drought: {
    intro:
      'Vähenevad sademed ja kasvav niisutusvajadus koormavad Vahemere piirkonna veevarusid. Need kohanemisjuhtumid hõlmavad veetarbimise vähendamist, põllumajandustoodangu kaitsmist põuastel aastatel ja mittetraditsiooniliste veeallikate arendamist.',
    recipes: {
      'water-use-efficiency': {
        title: 'Vee kasutamise tõhususe parandamine',
        goal: 'Vähendada mittepõllumajanduslikku veetarbimist ja võrgukadusid.',
        tags: ['Kohanemine', 'Veevarustus'],
      },
      'agricultural-drought-resilience': {
        title: 'Põllumajanduse põuakindluse tugevdamine',
        goal: 'Säilitada põllumajandustoodang põuastel aastatel.',
        tags: ['Kohanemine', 'Põllumajandus'],
      },
      'increase-water-reuse': {
        title: 'Vee taaskasutuse suurendamine',
        goal: 'Arendada mittetraditsioonilisi veeallikaid vihmast sõltuvuse vähendamiseks.',
        tags: ['Kohanemine', 'Veevarustus'],
      },
    },
  },
  agriculture: {
    intro:
      'Muutuvad sademete mustrid, kuumastress ja uued kahjuritega seotud survetegurid muudavad, mida ja kuidas põllumehed saavad kasvatada. Need kohanemisjuhtumid hõlmavad kultuuride mitmekesistamist, mulla ja vee ühist majandamist ning turvavõrkude tugevdamist, mis aitavad taludel halva hooaja üle elada.',
    recipes: {
      'diversify-crops': {
        title: 'Kultuuride mitmekesistamine kliimakindluse jaoks',
        goal: 'Vähendada ühest kultuurist sõltumise kliimariski mitmekesistamise kaudu.',
        tags: ['Kohanemine', 'Kasvatusplaneerimine'],
      },
      'soil-water-management': {
        title: 'Mulla ja vee majandamise parandamine',
        goal: 'Tugevdada mulla vastupidavust nii põua kui ka tugevate vihmasadude leevendamiseks.',
        tags: ['Kohanemine', 'Mulla tervis'],
      },
      'farmer-early-warning-insurance': {
        title: 'Varajase hoiatamise ja kindlustuse tugevdamine põllumeestele',
        goal: 'Aidata taludel ennetada ja finantsiliselt hallata halba hooaega.',
        tags: ['Valmisolek', 'Riski ülekandmine'],
      },
    },
  },
  wildfire: {
    intro:
      'Pikemad põuaperioodid ja suurem kütteainese kogunemine pikendavad metsatulekahjude riski Lõuna-Euroopas kaugele üle traditsioonilise suvise tipptaseme. Need kohanemisjuhtumid käsitlevad kütteaine koormuse vähendamist, avastamise ja reageerimise parandamist ning ehitatud ja looduslike alade piiril elavate kogukondade valmisolekut.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Metsatulekahjude kütteainese koormuse vähendamine',
        goal: 'Vähendada kõrge riskiga aladel süttiva taimestiku mahtu ja pidevust.',
        tags: ['Riski vähendamine', 'Maa majandamine'],
      },
      'wildfire-detection-response': {
        title: 'Metsatulekahjude varajase avastamise ja reageerimise parandamine',
        goal: 'Vähendada tulekahju levikut kiirema avastamise ja esmase sekkumisega.',
        tags: ['Valmisolek', 'Varajane hoiatamine'],
      },
      'community-wildfire-preparedness': {
        title: 'Kogukondade metsatulekahjuvalmisoleku tugevdamine',
        goal: 'Tugevdada ohustatud kogukondade suutlikkust tulekahjudeks valmistuda ja neid üle elada.',
        tags: ['Valmisolek', 'Kogukond'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Tõusev merevesi, tormilained ja rannikuerosioon kohtuvad Euroopa madalatel rannikutel. Need kohanemisjuhtumid hõlmavad erosiooniohustatuse vähendamist, rannikukaitse tugevdamist ja piirkondade planeerimist, kus taandumine on kõige vastupidavam pikaajaline lahendus.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Rannikuerosiooni ohustatuse vähendamine',
        goal: 'Piirata ehitustegevust ja vara ohustatust aktiivselt erodeeruvatel rannikualadel.',
        tags: ['Ohustatus', 'Maakasutus'],
      },
      'strengthen-coastal-defences': {
        title: 'Rannikukaitse tugevdamine',
        goal: 'Kombineerida inseneri- ja looduspõhiseid meetmeid tormilainete mõju vähendamiseks.',
        tags: ['Kohanemine', 'Rannikukaitse'],
      },
      'managed-retreat-planning': {
        title: 'Juhitud taandumise ja ümberasustamise planeerimise toetamine',
        goal: 'Planeerida ja toetada kõige ohustatumate rannikualade ümberasustamist.',
        tags: ['Kohanemine', 'Planeerimine'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Linnad koondavad korraga peaaegu kõik kliimaohud: kuumuse, üleujutused ja surve taristule, mis pole tänapäevaste äärmuste jaoks kavandatud. Need kohanemisjuhtumid järgivad valdkondadeülest lähenemist: linnastruktuuri haljastamine, kriitilise taristu tugevdamine ja riskihaldus osakondade vahel, mis töötavad liiga sageli isoleeritult.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Linna rohetaristu laiendamine',
        goal: 'Laiendada rohetaristut, et see tagaks samaaegselt jahutuse, drenaaži ja elukvaliteedi.',
        tags: ['Kohanemine', 'Linnaroheline'],
      },
      'critical-infrastructure-resilience': {
        title: 'Kriitilise taristu vastupidavuse tugevdamine',
        goal: 'Tugevdada elektri-, vee- ja transpordivõrke kombineeritud kliimastressi vastu.',
        tags: ['Kohanemine', 'Taristu'],
      },
      'integrated-urban-risk-governance': {
        title: 'Integreeritud linnariski juhtimise parandamine',
        goal: 'Koordineerida kliimariski juhtimist linnaosakondade ja ametiasutuste vahel.',
        tags: ['Juhtimine', 'Valmisolek'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Inimesed kõrge üleujutusriskiga aladel',
    baselineNote: 'Ebro delta valgala, 2024',
    intro:
      'Üleujutusohustatus Ebro delta valgalas on viimasel aastakümnel suurenenud, kuna ehitustegevus on levinud üleujutusaladele kiiremini kui kaitsemeetmed. Ligikaudu iga kuues elanik elab nüüd piirkonnas, kus üleujutuse aastane tõenäosus on vähemalt 1%.',
    ingredients: {
      hazard: [
        { name: 'Äärmuslikud sademed', why: 'Määrab, kui sageli vihm ületab drenaaži- ja jõevõimsuse.' },
        { name: 'Üleujutuste sagedus', why: 'Jälgib, kui sageli ületatakse nüüd kord sajandis toimuvat lävendit.' },
      ],
      exposure: [
        { name: 'Ohustatud elanikkond', why: 'Loeb kokku modelleeritud üleujutusaladel elavad elanikud.' },
        { name: 'Ohustatud vara', why: 'Hindab hooneid ja taristut samadel aladel.' },
      ],
      vulnerability: [
        { name: 'Haavatav elanikkond', why: 'Tähistab elanikke, kellel on väiksem evakuatsiooni- või taastumissuutlikkus.' },
        { name: 'Sotsiaalmajanduslikud tegurid', why: 'Selgitab, miks sama üleujutus mõjutab mõnda leibkonda tugevamalt.' },
      ],
      adaptation: [
        { name: 'Kaitstud elanikkond', why: 'Loeb kokku toimiva üleujutuskaitse taga olevad elanikud.' },
        { name: 'Üleujutuskaitse kate', why: 'Ohustatud ala osa, mida katab inseneri- või loodusliku puhver.' },
      ],
    },
    actions: [
      { name: 'Üleujutusalade tsoneerimise reform', type: 'Avalik poliitika' },
      { name: '340 kõrge riskiga kinnisvara väljaost', type: 'Maakasutus' },
      { name: 'Üleujutusala taastamine, Ebro alamjooks', type: 'Loodusel põhinev lahendus' },
      { name: 'Ümberasustamise stiimulite programm', type: 'Avalik poliitika' },
    ],
    results: [
      { label: 'Ohustatud elanikkond' },
      { label: 'Ohustatud vara (suhteliselt)' },
      { label: 'Kaitstud elanikkond' },
    ],
    insight: {
      text: 'Ohustatus vähenes kõige kiiremini kahes omavalitsuses, kus tsoneerimisreform kombineeriti väljaostudega, mitte ei toetutud ainult ümberasustamise stiimulitele. Ebro alamjooksu taastamisprojekt selgitab ligikaudu kolmandiku vähenemisest.',
      uncertainty:
        'Ohustatuse hinnangud põhinevad 2024. aasta hooneregistri uuendusel; andmed enne 2021. aastat on modelleeritud vanemate katastriandmete põhjal ja neil on suurem ebakindlus.',
    },
    related: [
      { action: 'Väljaost ja üleujutusala taasühendamine', outcomeLabel: 'Ohustatud elanikkond' },
      { action: 'Ainult tsoneerimisreform', outcomeLabel: 'Ohustatud elanikkond' },
      { action: 'Väljaost ja tammi taandamine', outcomeLabel: 'Ohustatud vara' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Üleujutushoiatustega kaetud elanikkond',
    baselineNote: 'Loire\'i valgala, 2024',
    intro:
      'Hoiatusaeg Loire\'i valgalas on ajalooliselt olnud liiga lühike leibkondadele, kellel puudub oma evakuatsiooniplaan. Valgalas, kus välkuleujutused võivad tekkida vähem kui kuue tunniga, on käimas piirkondlik varajase hoiatuse moderniseerimine.',
    ingredients: {
      hazard: [
        { name: 'Välkuleujutuste sagedus', why: 'Just nende äkkjuhtumite jaoks peab varajane hoiatus aega võitma.' },
        { name: 'Jõe veetaseme tõusu kiirus', why: 'Füüsiline signaal, mis käivitab hoiatuse enne üleujutuse tippu.' },
      ],
      exposure: [
        { name: 'Elanikkond hoiatusalas', why: 'Määrab, kui palju elanikke võiks kiirem hoiatus mõjutada.' },
        { name: 'Leibkonnad ilma oma üleujutusplaanita', why: 'Hoiatus on kasulik ainult siis, kui sellele järgneb juba harjutatud tegevus.' },
      ],
      vulnerability: [
        { name: 'Mobiilihoiatustega registreerimata elanikud', why: 'Peamine kanal, mida praegu kasutatakse varajase hoiatuse edastamiseks.' },
        { name: 'Piiratud liikuvusega leibkonnad', why: 'Evakuatsioon võtab kauem aega, seega tuleb neid leibkondi hoiatada esimesena.' },
      ],
      adaptation: [
        { name: 'Üleujutushoiatustega kaetud elanikkond', why: 'Jälgib varajase hoiatuse süsteemi enda ulatust.' },
        { name: 'Harjutatud üleujutusplaaniga leibkonnad', why: 'Mõõdab, kas kate tõlkub tegelikult valmisolekuks.' },
      ],
    },
    actions: [
      { name: 'Mõõtejaamade võrgu moderniseerimine', type: 'Seire' },
      { name: 'Mobiilihoiatuste registreerimise kampaania', type: 'Varajane hoiatamine' },
      { name: 'Leibkondade teavitamine üleujutusplaanist', type: 'Valmisolek' },
    ],
    results: [
      { label: 'Hoiatustega kaetud elanikkond' },
      { label: 'Üleujutusplaaniga leibkonnad' },
      { label: 'Keskmine hoiatusaeg' },
    ],
    insight: {
      text: 'Mobiilihoiatustele registreeritud leibkondadel oli ligikaudu kolm korda suurem tõenäosus koostada ka üleujutusplaan; need kaks meedet tugevdasid üksteist, selle asemel et neid sõltumatult rakendataks.',
      uncertainty:
        'Hoiatusajad pärinevad mõõtmis-hoiatussüsteemi logidest; leibkondade tegelikku reageerimisaega ei ole väljas sõltumatult testitud.',
    },
    related: [
      { action: 'Mõõtejaamade võrk + mobiilihoiatus', outcomeLabel: 'Hoiatuste kate' },
      { action: 'Ainult leibkondade teavitamine', outcomeLabel: 'Plaaniga leibkonnad' },
      { action: 'Jaamad + teavitamine koos', outcomeLabel: 'Hoiatusaeg' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Aktiivselt taastatav üleujutusala',
    baselineNote: 'Veneetsia madalik, 2024',
    intro:
      'Aastakümneid kestnud tammiehitus on lõiganud suure osa Veneetsia madalikust ära selle ajaloolisest üleujutusalast, kaotades loodusliku veehoiu, mis varem leevendas üleujutuste tippe enne, kui need jõudsid allavoolu asuvatesse linnapiirkondadesse.',
    ingredients: {
      hazard: [
        { name: 'Jõe tippvool', why: 'Vool, mida tammid ja üleujutusalad peavad koos vastu võtma.' },
        { name: 'Üleujutuste sagedus', why: 'Sagedasemad tipud lühendavad taastamise ja kasu vahelist aega.' },
      ],
      exposure: [
        { name: 'Ohustatud elanikkond allavoolu', why: 'Elanikkond, mida ülesvoolu tehtav taastamine peaks lõpuks kaitsma.' },
        { name: 'Äralõigatud ajalooline üleujutusala', why: 'Määrab, kui palju hoiumahtu on veel võimalik taastada.' },
      ],
      vulnerability: [
        { name: 'Tammide vanus ja seisukord', why: 'Vanemad, halvenenud tammid on äärmusliku sündmuse ajal vähem usaldusväärsed.' },
        { name: 'Puhver-märgalade kadu', why: 'Selgitab, miks üleujutuste tipud jõuavad nüüd allavoolu kiiremini kui varem.' },
      ],
      adaptation: [
        { name: 'Taasühendatud üleujutusala', why: 'Otsene mõõdik taastatud loodusliku hoiumahu kohta.' },
        { name: 'Tippvoolu leevendamine', why: 'Tulemus, mille taastamine peaks tegelikult allavoolu andma.' },
      ],
    },
    actions: [
      { name: 'Tammi taandamine, Adige ülemjooksu lisajõgi', type: 'Loodusel põhinev lahendus' },
      { name: 'Märgalade taasühendamise katseprojekt', type: 'Loodusel põhinev lahendus' },
      { name: 'Maa ostmine üleujutusalal', type: 'Maakasutus' },
    ],
    results: [
      { label: 'Taasühendatud üleujutusala' },
      { label: 'Tippvoolu leevendamine' },
      { label: 'Üleujutuskahjud allavoolu (suhteliselt)' },
    ],
    insight: {
      text: 'Tippvoolu leevendamine muutus mõõdetavaks alles pärast teise taastamiskoha kasutuselevõttu; üks taasühendatud lõik ei olnud piisav, et anda nähtav mõju allavoolu.',
      uncertainty:
        'Leevendus on modelleeritud kahel mõõdetud sündmusel valideeritud hüdraulilise simulatsiooni põhjal; seda pole veel testitud väga äärmusliku üleujutuse vastu.',
    },
    related: [
      { action: 'Üleujutusala taastamine', outcomeLabel: 'Ohustatud elanikkond' },
      { action: 'Märgalade taasühendamine', outcomeLabel: 'Tippvoolu leevendamine' },
      { action: 'Juhitud üleujutusala väljaost', outcomeLabel: 'Taasühendatud üleujutusala' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Projekteeritud võimsust ületav drenaaživõrk',
    baselineNote: 'Valloonia linnakeskused, 2024',
    intro:
      'Valloonia vanemate linnakeskuste sademeveevõrgud olid kavandatud vihmaintensiivsuse jaoks, mida ületavad nüüd regulaarselt lühikesed, intensiivsed suvised tormid, põhjustades äkkuleujutusi isegi seal, kus jõgede tase jääb sügavalt allapoole kaldaid.',
    ingredients: {
      hazard: [
        { name: 'Lühiajaline sademeintensiivsus', why: 'Just see oht, mille jaoks on linna drenaaživõimsus kavandatud.' },
        { name: 'Ühiskanalisatsiooni ülevoolu sagedus', why: 'Otsene signaal, et võrgu praegune võimsus on ületatud.' },
      ],
      exposure: [
        { name: 'Elanikkond äkkuleujutuse tsoonis', why: 'Elanikud on riskis isegi seal, kus jõe üleujutuste kaardid ei näita ohustatust.' },
        { name: 'Ohustatud maa-alune taristu', why: 'Transpordi- ja kommunaalvõrgud, mis on äkkuleujutuste suhtes eriti haavatavad.' },
      ],
      vulnerability: [
        { name: 'Võimsust ületavad võrgulõigud', why: 'Tuvastab täpselt, kus moderniseerimine on kõige kiireloomulisem.' },
        { name: 'Läbimatute pindade osakaal', why: 'Määrab, kui palju vihma tegelikult drenaaživõrku jõuab.' },
      ],
      adaptation: [
        { name: 'Moderniseeritud võrgu pikkus', why: 'Jälgib drenaaživõrgu võimsuse otsest laiendamist.' },
        { name: 'Loodusliku sademevee majandamise kate', why: 'Mõõdab täiendavat, loodusel põhinevat teed sama tulemuse saavutamiseks.' },
      ],
    },
    actions: [
      { name: 'Kanalisatsioonivõrgu võimsuse laiendamine', type: 'Taristu' },
      { name: 'Renoveerimine loodusliku sademevee majandamisega', type: 'Loodusel põhinev lahendus' },
      { name: 'Võrgu reaalajaline jälgimine', type: 'Seire' },
    ],
    results: [
      { label: 'Projekteeritud võimsust ületav võrk' },
      { label: 'Loodusliku majandamise kate' },
      { label: 'Äkkuleujutuste juhtumid aastas' },
    ],
    insight: {
      text: 'Juhtumite arvu vähenemine oli suurim valgalades, kus kombineeriti võimsuse laiendamine loodusliku renoveerimisega; ainult võimsuse laiendamine aeglustas juhtumite kasvu, kuid ei pöördunud seda veel.',
      uncertainty: 'Juhtumite arv pärineb omavalitsuste aruannetest, mis tõenäoliselt alahindavad väiksemaid, teatamata äkkuleujutusi.',
    },
    related: [
      { action: 'Loodusliku renoveerimise programm', outcomeLabel: 'Äkkuleujutuste juhtumid' },
      { action: 'Võrgu võimsuse laiendamine', outcomeLabel: 'Võimsust ületav võrk' },
      { action: 'Kombineeritud laiendamine', outcomeLabel: 'Äkkuleujutuste juhtumid' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Päevi üle 35°C aastas',
    baselineNote: 'Ateena suurlinnapiirkond, keskmine 2015-2024',
    intro:
      'Üle 35°C suvepäevade arv Ateena vesikonnas on 1990. aastatest peaaegu kahekordistunud, koondudes kõige väiksema puuvõraga ja kõige rohkem betoonpindadega linnaosadesse.',
    ingredients: {
      hazard: [
        { name: 'Kuumalainete sagedus', why: 'Loeb kokku järjestikused kuumaepisoodid üle kohaliku läve.' },
        { name: 'Maksimumtemperatuuri anomaalia', why: 'Mõõdab, kui palju erinevad temperatuuriäärmused nüüd ajaloolisest lähtetasemest.' },
      ],
      exposure: [
        { name: 'Elanikkond linna kuumasaarel', why: 'Tuvastab kõige kuumemate ehitatud linnaosade elanikud.' },
        { name: 'Ohustatud õuetöötajad', why: 'Tähistab tööalast kuumaohustatust eraldi riskina.' },
      ],
      vulnerability: [
        { name: 'Vanema elanikkonna osakaal', why: 'Vanus on kuumusega seotud suremusriski tugevaim ennustaja.' },
        { name: 'Rohealad elaniku kohta', why: 'Väike puuvõra kate ja vähe parke kaotavad linnaosa peamise passiivse jahutuse.' },
      ],
      adaptation: [
        { name: 'Puuvõra kate', why: 'Jälgib kõige tõhusamat sekkumist linna jahutamiseks.' },
        { name: 'Jahedate katuste/pindade kate', why: 'Mõõdab peegeldavate pindadega renoveerimiste kasutuselevõttu.' },
      ],
    },
    actions: [
      { name: 'Linna puude istutamise programm', type: 'Loodusel põhinev lahendus' },
      { name: 'Jahedate pindade katseprojekt, 6 linnaosa', type: 'Taristu' },
      { name: 'Rohekatuste toetusprogramm', type: 'Avalik poliitika' },
      { name: 'Taskuparkide võrgustik', type: 'Loodusel põhinev lahendus' },
    ],
    results: [
      { label: 'Pinnatemperatuur, kõige kuumemad linnaosad' },
      { label: 'Puuvõra kate' },
      { label: 'Elanikkond tugeval kuumasaarel' },
    ],
    insight: {
      text: 'Linnaosad, mis kombineerisid puude istutamise jahedate pindadega, näitasid pinnatemperatuuri ligikaudu kahekordset langust võrreldes ainult puude istutamisega. Kasud koonduvad, kui võra jõuab küpsuslävele, tavaliselt pärast teist suve.',
      uncertainty:
        'Pinnatemperatuur on tuletatud 100 m eraldusvõimega termosatelliidipiltidelt; linnaosade keskmised võivad varjata erinevusi üksikute kvartalite vahel.',
    },
    related: [
      { action: 'Jahedate pindade katseprojekt', outcomeLabel: 'Pinnatemperatuur' },
      { action: 'Ainult puude istutamine', outcomeLabel: 'Puuvõra kate' },
      { action: 'Rohekatused ja taskupargid', outcomeLabel: 'Elanikkond kuumasaarel' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Kuumusega seotud hädaabikõned kuumalaine kohta',
    baselineNote: 'Apulia piirkond, keskmine 2022-2024',
    intro:
      'Kuumusega seotud haiglaravi Apulias tõuseb järsult mitmepäevaste kuumalainete ajal, koondudes 75-aastaste ja vanemate üksielavate elanike hulka.',
    ingredients: {
      hazard: [
        { name: 'Kuumalaine kestus', why: 'Terviserisk koguneb iga järgneva järjestikuse kuuma päevaga.' },
        { name: 'Minimaalne öine temperatuur', why: 'Öise jahtumise puudumine on tugevam suremustegur kui päevased tipud.' },
      ],
      exposure: [
        { name: 'Elanikkond ilma kodus kliimaseadmeta', why: 'Kliimaseadmeta leibkonnad kogevad kuumalainet siseruumides täies ulatuses.' },
        { name: 'Üksielavad elanikud, 75-aastased ja vanemad', why: 'Isolatsioon lükkab edasi kuumusega seotud hädaolukordade avastamist.' },
      ],
      vulnerability: [
        { name: 'Krooniliste haiguste levimus', why: 'Südame-veresoonkonna ja hingamisteede haigused suurendavad märkimisväärselt kuumusega seotud suremusriski.' },
        { name: 'Juurdepääs jahutuskeskustele', why: 'Läbitav vahemaa määrab, kas riskirühma kuuluvad elanikud jõuavad leevenduskohta.' },
      ],
      adaptation: [
        { name: 'Kuumalainehoiatustega kaetud elanikkond', why: 'Mõõdab varajase hoiatuse süsteemi ulatust.' },
        { name: 'Registreeritud haavatavad elanikud', why: 'Jälgib registreerimist jälgimisregistris, mis käivitab kontrollkülastused.' },
      ],
    },
    actions: [
      { name: 'Piirkondlik tervise-kuumahoiatuse süsteem', type: 'Varajane hoiatamine' },
      { name: 'Haavatavate elanike register ja külastused', type: 'Sotsiaalteenus' },
      { name: 'Jahutuskeskuste võrgu laiendamine', type: 'Taristu' },
    ],
    results: [
      { label: 'Kuumusega seotud hädaabikõned' },
      { label: 'Registreeritud haavatavad elanikud' },
      { label: 'Jahutuskeskuste külastatavus' },
    ],
    insight: {
      text: 'Hädaabikõned vähenesid kõige rohkem linnaosades, kus külastusregister käivitati enne esimese jahutuskeskuse avamist; isiklik jälgimine näib olevat sama oluline kui füüsiline taristu.',
      uncertainty: 'Hädaabikõnede andmed on kuumusega seotud haigestumuse kaudne näitaja; need alahindavad elanikke, kes abi ei otsi.',
    },
    related: [
      { action: 'Register ja kontrollkülastused', outcomeLabel: 'Hädaabikõned' },
      { action: 'Jahutuskeskuste laiendamine', outcomeLabel: 'Külastatavus' },
      { action: 'Ainult hoiatussüsteem', outcomeLabel: 'Hoiatuste kate' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Eluruumid, kus sisetemperatuur ületab 30°C tippu jäävatel päevadel',
    baselineNote: 'Enne 1990. aastat ehitatud eluasemefond, Andaluusia',
    intro:
      'Suur osa Andaluusia eluasemefondist pärineb ajast enne soojuslikke ehitusstandardeid. Väga kuumadel päevadel ületavad vanemate hoonete sisetemperatuurid regulaarselt eakate elanike jaoks ohutuks peetavaid tasemeid.',
    ingredients: {
      hazard: [
        { name: 'Tippsisetemperatuur', why: 'Ohustatus, mis mõjutab tegelikult elanikke, eraldi väliskeskkonna mõõtmistest.' },
        { name: 'Kuumalainete sagedus', why: 'Sagedasemad juhtumid jätavad renoveerimismeetmetele vähem aega end ära tasuda.' },
      ],
      exposure: [
        { name: 'Enne 1990. aastat ehitatud eluruumid', why: 'Tuvastab fondi, mis on ehitatud enne soojusstandardite kehtestamist.' },
        { name: 'Leibkonnad ilma soojustuseta', why: 'Otsene renoveerimisvajaduse näitaja.' },
      ],
      vulnerability: [
        { name: 'Madala sissetulekuga omanike osakaal', why: 'Renoveerimiskulud on kõige haavatavamate leibkondade suurim takistus.' },
        { name: 'Ülemisel korrusel asuvad või halvasti ventileeritud eluruumid', why: 'Asukoht hoones süvendab kuumariski sõltumata sissetulekust.' },
      ],
      adaptation: [
        { name: 'Renoveeritud eluruumid', why: 'Jälgib soojustuse, varjutuse ja ventilatsiooniparanduste kasutuselevõttu.' },
        { name: 'Uuele soojusstandardile vastavad hooned', why: 'Mõõdab vastavust muudetud piirkondlikule ehitusstandardile.' },
      ],
    },
    actions: [
      { name: 'Piirkondlik renoveerimistoetus', type: 'Avalik poliitika' },
      { name: 'Uus soojuslik ehitusstandard', type: 'Regulatsioon' },
      { name: 'Välise varjutusega renoveerimise katseprojekt', type: 'Taristu' },
    ],
    results: [
      { label: 'Eluruumid üle 30°C siseruumides' },
      { label: 'Renoveeritud eluruumid' },
      { label: 'Uuele standardile vastavad hooned' },
    ],
    insight: {
      text: 'Toetuse kasutamine koondus omanike hulka, kes olid juba sissetulekulävele lähedal; kõige vaesemad leibkonnad, sageli üürnikud, on sellest seni kõige vähem kasu saanud.',
      uncertainty:
        'Sisetemperatuuri andmed pärinevad andurite paigaldusega 1200 eluruumi paneelist, mitte kogu fondist, ja ei pruugi kehtida üldiselt maapiirkonna elamute kohta.',
    },
    related: [
      { action: 'Renoveerimistoetus', outcomeLabel: 'Renoveeritud eluruumid' },
      { action: 'Varjutuse katseprojekt', outcomeLabel: 'Tippsisetemperatuur' },
      { action: 'Uus ehitusstandard', outcomeLabel: 'Standardile vastavad hooned' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Veevõrgu kadude määr',
    baselineNote: 'Tessaalia piirkondlik veeettevõte, 2023',
    intro:
      'Peaaegu kolmandik Tessaalia jaotusvõrgu töödeldud veest läheb kaduma enne tarbijateni jõudmist, just siis, kui nõudlus põuastel aastatel järsult kasvab ja veehoidlate tasemed langevad.',
    ingredients: {
      hazard: [
        { name: 'Standardiseeritud sademete indeks', why: 'Standardne mõõdik sademete kõrvalekaldest normist.' },
        { name: 'Veehoidla varude tase', why: 'Otsene näitaja ülejäänud reservile enne tarbimispiirangute kehtestamist.' },
      ],
      exposure: [
        { name: 'Tarbimispiirangute all olev elanikkond', why: 'Loeb kokku aktiivsete piirangute all olevad elanikud.' },
        { name: 'Omavalitsuse nõudlus', why: 'Määratleb baasi, mida tõhususmeetmed peavad vähendama.' },
      ],
      vulnerability: [
        { name: 'Ühe allikaga omavalitsused', why: 'Varuallikata omavalitsustel puudub puhver, kui peamine allikas ebaõnnestub.' },
        { name: 'Võrgu vanus', why: 'Vanemad torustikuvõrgud kaotavad rohkem vett lekete kaudu.' },
      ],
      adaptation: [
        { name: 'Võrgu kadude määr', why: 'Jälgib arveldamata vett, mis läheb kaduma lekete kaudu enne kraanini jõudmist.' },
        { name: 'Nutikate veearvestite kate', why: 'Võimaldab lekete tuvastamist ja nõudluspõhist hinnakujundust.' },
      ],
    },
    actions: [
      { name: 'Lekete tuvastamine ja torustiku vahetus', type: 'Taristu' },
      { name: 'Nutikate veearvestite kasutuselevõtt', type: 'Taristu' },
      { name: 'Progressiivne hinnakujundus põua ajal', type: 'Avalik poliitika' },
    ],
    results: [
      { label: 'Võrgu kadude määr' },
      { label: 'Nutikate veearvestite kate' },
      { label: 'Hooajaline tippnõudlus' },
    ],
    insight: {
      text: 'Kadude vähenemine eelnes nõudluse vähenemisele; torustiku vahetus andis kiiremaid tulemusi kui tariifireform, mis on nüüd oma esimeses täishooajas.',
      uncertainty: 'Nõudlusandmeid ei ole ilmastikuga kohandatud; osa langusest võib peegeldada leebemat 2023. aastat, mitte tariifireformi ennast.',
    },
    related: [
      { action: 'Nutikate veearvestite kasutuselevõtt', outcomeLabel: 'Võrgu kadude määr' },
      { action: 'Ainult torustiku vahetus', outcomeLabel: 'Võrgu kadude määr' },
      { action: 'Progressiivne hinnakujundus põua ajal', outcomeLabel: 'Hooajaline tippnõudlus' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Niisutatud pindala defitsiitse niisutusega',
    baselineNote: 'Alentejo, 2024. aasta kasvuhooaeg',
    intro:
      'Alentejo talud sõltuvad tugevalt veehoidlatest pärinevast niisutusest, mis on viimasel viiel aastal kolmel korral langenud alla 40% mahutavusest, sundides defitsiitset niisutust üha suuremale osale põllumaast.',
    ingredients: {
      hazard: [
        { name: 'Järjestikused kuivad kuud', why: 'Põllumajanduslik veestress koguneb kestusega, mitte ainult sademete defitsiidiga.' },
        { name: 'Mullaniiskuse defitsiit', why: 'Otsesem seos taimestressiga kui pelgalt sademete defitsiit.' },
      ],
      exposure: [
        { name: 'Niisutatav põllumajanduspindala', why: 'Määratleb vee jaotamise piiramisel riskile avatud pindala.' },
        { name: 'Ühest allikast sõltuvad talud', why: 'Koondab riski, kui see allikas piiratakse.' },
      ],
      vulnerability: [
        { name: 'Väiketalude osakaal', why: 'Väiketaludel on vähem kapitali tõhususmeetmetesse investeerimiseks.' },
        { name: 'Veenõudlike kultuuride osakaal', why: 'Kultuuride koosseis määrab tootmise ohustatuse jaotuspiirangute suhtes.' },
      ],
      adaptation: [
        { name: 'Tilkniisutuse kate', why: 'Peamine hoob põllumajandusliku veenõudluse vähendamiseks ilma saagikust vähendamata.' },
        { name: 'Põuakindlate sortide kasutuselevõtt', why: 'Vähendab otseselt saagikuse tundlikkust veestressi suhtes.' },
      ],
    },
    actions: [
      { name: 'Toetus üleminekuks tilkniisutusele', type: 'Avalik poliitika' },
      { name: 'Põuakindlate sortide katsetamine', type: 'Põllumajandus' },
      { name: 'Mullaniiskuse anduritevõrk', type: 'Seire' },
    ],
    results: [
      { label: 'Veetarbimine hektari kohta' },
      { label: 'Tilkniisutuse kate' },
      { label: 'Saagikuse varieeruvus põuaastatel' },
    ],
    insight: {
      text: 'Talud, kes läksid üle tilkniisutusele enne põuakindlate sortide kasutuselevõttu, saavutasid suurima kombineeritud veesäästu; need kaks meedet näivad üksteist tugevdavat, mitte asendavat.',
      uncertainty: 'Saagikuse varieeruvust hinnatakse toetusprogrammis registreeritud 280 talu valimi põhjal, mis ei pruugi olla mitteosalevate talude jaoks esinduslik.',
    },
    related: [
      { action: 'Üleminek tilkniisutusele', outcomeLabel: 'Veetarbimine hektari kohta' },
      { action: 'Põuakindlad sordid', outcomeLabel: 'Saagikuse varieeruvus' },
      { action: 'Mullaniiskuse jälgimine', outcomeLabel: 'Veetarbimine hektari kohta' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Taaskasutatud puhastatud reovesi',
    baselineNote: 'Murcia piirkond, 2024, valdavalt niisutamiseks',
    intro:
      'Murcia taaskasutab juba nüüd rohkem puhastatud reovett kui enamik Euroopat, kuid taaskasutuse maht on saavutanud platoo, kuna nõudlus kasvab kiiremini, kui puhastusrajatisi saab laiendada.',
    ingredients: {
      hazard: [
        { name: 'Mitmeaastane sademete defitsiit', why: 'Määrab surve mittetraditsioonilistele allikatele.' },
        { name: 'Veehoidla sissevoolu trend', why: 'Langev trend viitab sellele, et taaskasutus peab katma üha suurema osa nõudlusest.' },
      ],
      exposure: [
        { name: 'Taaskasutatud veega kaetud nõudlus', why: 'Näitab, kui sõltuv on praegune varustus juba taaskasutusest.' },
        { name: 'Taaskasutatud vee põllumajanduslikud kasutajad', why: 'Sõltuvuse koondumine niisutuse kasutajate seas.' },
      ],
      vulnerability: [
        { name: 'Puhastusrajatiste mahutavuse reserv', why: 'Väike reserv tähendab, et taaskasutusmaht ei saa täiendavat nõudluse kasvu neelata.' },
        { name: 'Magestamiskulude ohustatus', why: 'Peamine varuallikas on ühtlasi kõige kallim ja energiamahukam.' },
      ],
      adaptation: [
        { name: 'Taaskasutatud puhastatud reovesi', why: 'Otsene mõõdik mittetraditsioonilisest varustusest, mis asendab magevee nõudlust.' },
        { name: 'Taaskasutuse taristu mahutavus', why: 'Jälgib, kas puhastusmaht käib nõudlusega kaasas.' },
      ],
    },
    actions: [
      { name: 'Tertsiaarpuhastusjaama laiendamine', type: 'Taristu' },
      { name: 'Taaskasutatud vee jaotusvõrk', type: 'Taristu' },
      { name: 'Stiimul põllumajanduslikuks taaskasutuseks', type: 'Avalik poliitika' },
    ],
    results: [
      { label: 'Taaskasutatud puhastatud reovesi' },
      { label: 'Kompenseeritud magevee nõudlus' },
      { label: 'Puhastuse mahutavuse reserv' },
    ],
    insight: {
      text: 'Taaskasutatavad mahud jätkavad kasvamist, kuid vähenevat mahutavuse reservi tuleb jälgida; ilma täiendava puhastusjaama laiendamiseta peaks taaskasutuse kasv kahe kuni kolme hooaja jooksul peatuma.',
      uncertainty: 'Mahutavuse reserv on modelleeritud operaatorite esitatud andmete põhjal ja seda ei ole sõltumatult auditeeritud alates 2023. aastast.',
    },
    related: [
      { action: 'Taaskasutusvõrgu laiendamine', outcomeLabel: 'Taaskasutatud reovesi' },
      { action: 'Puhastusjaama laiendamine', outcomeLabel: 'Mahutavuse reserv' },
      { action: 'Stiimul põllumajanduslikuks taaskasutuseks', outcomeLabel: 'Kompenseeritud magevee nõudlus' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Pidevas monokultuuris olev põllumaa',
    baselineNote: 'Veneetsia madalik, 2024',
    intro:
      'Peaaegu pool Veneetsia madaliku põllumaast on pidevas maisi külvikorras, süsteemis, mis on samal aastal üha enam avatud nii kuuma- kui ka suvisele veestressile.',
    ingredients: {
      hazard: [
        { name: 'Kuumastressi päevad kasvuhooajal', why: 'Põhjustab otseselt saagikadu kuumatundlikel kultuuridel.' },
        { name: 'Suvine sademete defitsiit', why: 'Süvendab kuumastressi samal kriitilisel kasvuperioodil.' },
      ],
      exposure: [
        { name: 'Pindala monokultuurses külvikorras', why: 'Koondunud kultuurivalik koondab kliimariski.' },
        { name: 'Ühest kultuurist sõltuv põllumajandustulu', why: 'Rahaline ohustatus peegeldab agronoomilist ohustatust.' },
      ],
      vulnerability: [
        { name: 'Väiketalude osakaal', why: 'Väiketaludel on väiksem suutlikkus kanda mitmekesistamisele ülemineku kulusid.' },
        { name: 'Turulepääs teistele kultuuridele', why: 'Mitmekesistamine on mõttekas ainult siis, kui uuele kultuurile on ostja.' },
      ],
      adaptation: [
        { name: 'Pindala mitmekesises külvikorras', why: 'Jälgib peamise kohanemistava kasutuselevõttu.' },
        { name: 'Teise sissetulekukultuuriga talud', why: 'Otsesem mõõdik saavutatud riskivähenemisest kui pelgalt pindala.' },
      ],
    },
    actions: [
      { name: 'Nõustamisteenus mitmekesistamiseks', type: 'Nõustamine' },
      { name: 'Turgude arendamine teistele kultuuridele', type: 'Turg' },
      { name: 'Üleminekutoetused mitmekesistamiseks', type: 'Avalik poliitika' },
    ],
    results: [
      { label: 'Pindala mitmekesises külvikorras' },
      { label: 'Teise sissetulekukultuuriga talud' },
      { label: 'Saagikadu kuumastressi aastatel' },
    ],
    insight: {
      text: 'Nõustamisega mitmekesistatud talud saavutasid saagikuse stabiilsuses ligikaudu kahekordse paranemise võrreldes taludega, kes said ainult toetusi; juurdepääs agronoomilisele nõustamisele näib olevat olulisem kui toetuse suurus.',
      uncertainty: 'Saagikaotuse andmed võrdlevad väikest mitmekesistatud talude valimit piirkondlike keskmistega, ilma vastava kontrollrühmata.',
    },
    related: [
      { action: 'Ainult nõustamisteenus', outcomeLabel: 'Pindala mitmekesises külvikorras' },
      { action: 'Turgude arendamine', outcomeLabel: 'Teine sissetulekukultuur' },
      { action: 'Üleminekutoetused', outcomeLabel: 'Saagikadu kuumastressi aastatel' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Katvate kultuuridega põllumaa',
    baselineNote: 'Valloonia, 2024',
    intro:
      'Mulla orgaanilise aine sisaldus on viimastel aastakümnetel vähenenud suurel osal Valloonia põllumajandusmaast, vähendades mulla võimet vett kinni hoida nii põuaperioodidel kui ka tugevate vihmasadude ajal.',
    ingredients: {
      hazard: [
        { name: 'Sademete intensiivsuse indeks', why: 'Määrab, kui palju vett peab muld lühikese aja jooksul imama.' },
        { name: 'Järjestikused kuivad päevad', why: 'Määratleb mullaniiskuse säilitamise väljakutse kuiva komponendi.' },
      ],
      exposure: [
        { name: 'Kahjustatud mullastruktuuriga põllumaa', why: 'Tuvastab mulla, mis on kõige vähem võimeline mõlemat äärmust leevendama.' },
        { name: 'Erosiooniohtlikud haritavad nõlvad', why: 'Süvendab veehoiu kadu viljaka mulla kaotamise kaudu.' },
      ],
      vulnerability: [
        { name: 'Mulla orgaaniline aine, kõige haavatavamad talud', why: 'Kõige vaesemast mullast alustavad talud koguvad riski kõige kiiremini.' },
        { name: 'Pideva kündmise osakaal', why: 'Kündmine on püsiva mullaseisundi halvenemise peamine tegur.' },
      ],
      adaptation: [
        { name: 'Katvate kultuuride kate', why: 'Jälgib tava, mis on kõige otsesemalt seotud mulla veehoiuvõime taastamisega.' },
        { name: 'Vähendatud või mullaharimiseta pindala', why: 'Mõõdab täiendava mullamajandamistava kasutuselevõttu.' },
      ],
    },
    actions: [
      { name: 'Toetus katvatele kultuuridele', type: 'Avalik poliitika' },
      { name: 'Toetus üleminekuks mullaharimiseta põllumajandusele', type: 'Avalik poliitika' },
      { name: 'Mulla seirevõrgustik', type: 'Seire' },
    ],
    results: [
      { label: 'Katvate kultuuridega põllumaa' },
      { label: 'Mulla orgaaniline aine, jälgitavad talud' },
      { label: 'Pinnasevesi tugevate vihmasadude järel' },
    ],
    insight: {
      text: 'Pinnasevee vähenemine muutus mõõdetavaks alles kolmandal hooajal pärast katvate kultuuride kasutuselevõttu, kui orgaaniline aine oli märgatavalt taastunud; kasu järgneb tavamuutusele umbes kaheaastase viivitusega.',
      uncertainty: 'Mulla orgaanilist ainet proovitakse igal aastal 400 talu seirevalimis; piirkondlikud keskmised on ekstrapoleeritud sellest valimist.',
    },
    related: [
      { action: 'Toetus katvatele kultuuridele', outcomeLabel: 'Katvate kultuuride kate' },
      { action: 'Üleminek mullaharimiseta põllumajandusele', outcomeLabel: 'Pinnasevesi tugevate vihmasadude järel' },
      { action: 'Mulla seirevõrgustik', outcomeLabel: 'Mulla orgaaniline aine' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Kliimaindekseeritud kindlustusega kaetud talud',
    baselineNote: 'Apulia, 2024',
    intro:
      'Kliimaindekseeritud saagikindlustuse sõlmimise määr Apulias jääb madalaks vaatamata suurenevale ohustatusele nii põua kui ka hiliste öökülmade suhtes, jättes paljud talud finantsiliselt ohustatuks ühe halva hooaja ees.',
    ingredients: {
      hazard: [
        { name: 'Hooajaliste prognooside usaldusväärsus', why: 'Määrab, kui palju etteteatamisaega saab varajane hoiatamine tegelikult pakkuda.' },
        { name: 'Kuuma ja põua kombineeritud episoodide sagedus', why: 'Just see riskikombinatsioon, mille jaoks kindlustustooteid hinnastatakse.' },
      ],
      exposure: [
        { name: 'Kindlustamata põllumaa', why: 'Otsene mõõdik halva hooaja finantsohustatusest.' },
        { name: 'Talud ilma prognoositellimuseta', why: 'Tuvastab talud, mis jäävad varajase hoiatuse infoahelast välja.' },
      ],
      vulnerability: [
        { name: 'Talude võla ja tulu suhe', why: 'Määrab, kui palju võib üks halb hooaeg ohustada talu elujõulisust.' },
        { name: 'Väiketalude osakaal', why: 'Väiketalud on üldiselt kõige vähem võimelised end säästude kaudu ise kindlustama.' },
      ],
      adaptation: [
        { name: 'Kindlustuslepingute sõlmimise määr', why: 'Jälgib peamise finantsvastupidavuse instrumendi kasutuselevõttu.' },
        { name: 'Hooajaliste prognooside tellijad', why: 'Mõõdab varajase hoiatuse nõustamisteenuse ulatust.' },
      ],
    },
    actions: [
      { name: 'Toetus kliimaindekseeritud kindlustusele', type: 'Avalik poliitika' },
      { name: 'Hooajaliste prognooside nõustamisteenus', type: 'Varajane hoiatamine' },
      { name: 'Teadlikkuse tõstmise programm ühistute kaudu', type: 'Nõustamine' },
    ],
    results: [
      { label: 'Kindlustuslepingute sõlmimise määr' },
      { label: 'Prognooside tellijad' },
      { label: 'Kindlustamata põllumaa' },
    ],
    insight: {
      text: 'Lepingute sõlmimine kasvas kiiremini ühistute kaudu toimuva teadlikkuse tõstmise, mitte pelgalt toetuse kaudu; põllumehed olid valmimalt kindlustust sõlmima pärast seda, kui kuulsid naabrist, kes sai hüvitist.',
      uncertainty: 'Lepingute sõlmimise andmed on kindlustusandjate poolt sõltumatult teatatud; piirkondadevahelisi võrdlusi tuleks pidada suunavaks, mitte täpseks.',
    },
    related: [
      { action: 'Prognooside nõustamisteenus', outcomeLabel: 'Prognooside tellijad' },
      { action: 'Teadlikkuse tõstmine ühistute kaudu', outcomeLabel: 'Kindlustuslepingute sõlmimise määr' },
      { action: 'Ainult kindlustustoetus', outcomeLabel: 'Kindlustuslepingute sõlmimise määr' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Suure kütteainese koormusega metsaala',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'Aastakümneid kestnud karjatamise ja metsamajanduse vähenemine on jätnud Provence\'i ulatuslikud metsaalad tiheda, pideva kütteainese koormusega, mis võimaldab tulekahjudel kiiremini levida ja intensiivsemalt põleda.',
    ingredients: {
      hazard: [
        { name: 'Meteoroloogiline tuleohuindeks', why: 'Kombineerib temperatuuri, niiskuse ja tuule igapäevaseks standardseks tuleohumõõdikuks.' },
        { name: 'Kütteainese niiskusesisaldus', why: 'Otsene füüsikaline tegur, kui kergesti taimestik süttib ja tuli levib.' },
      ],
      exposure: [
        { name: 'Metsaala ehitatud ja looduslike alade piiril', why: 'Kus kütteaine ja ehitustegevus kattuvad, on tulekahju puhkemise tagajärjed kõige suuremad.' },
        { name: 'Töötlemata suure kütteainese koormusega ala', why: 'Määratleb kütteainese vähendamise ülejäänud ülesande ulatuse.' },
      ],
      vulnerability: [
        { name: 'Maa hülgamise määr', why: 'Hüljatud põllumajandusmaa on kütteainese kogunemise peamine tegur.' },
        { name: 'Ühe juurdepääsuteega kogukonnad', why: 'Piiratud põgenemisteed süvendavad kiire tulekahju tagajärgi.' },
      ],
      adaptation: [
        { name: 'Tulekaitsevööndite võrgu pikkus', why: 'Jälgib peamist füüsilist meedet tulekahju leviku aeglustamiseks.' },
        { name: 'Kontrollitud põletamise/karjatamise pindala', why: 'Mõõdab aktiivset kütteainese vähendamist lisaks passiivsetele vöönditele.' },
      ],
    },
    actions: [
      { name: 'Tulekaitsevööndite võrgu laiendamine', type: 'Maa majandamine' },
      { name: 'Kontrollitud karjatamise programm', type: 'Maa majandamine' },
      { name: 'Kontrollitud põletamise katseprojekt', type: 'Maa majandamine' },
    ],
    results: [
      { label: 'Suure kütteainese koormusega metsaala' },
      { label: 'Tulekaitsevööndite võrgu pikkus' },
      { label: 'Kontrollitud karjatamise pindala' },
    ],
    insight: {
      text: 'Kontrollitud karjatamisega kombineeritud tulekaitsevööndid vähendasid kütteainese koormust ligikaudu 40% kiiremini kui pelgalt vööndid, kuigi karjatamispindala kasv aeglustus, kuna kõige ligipääsetavam maa on juba kaasatud.',
      uncertainty: 'Kütteainese koormust hinnatakse perioodiliste LiDAR-mõõtmiste abil, umbes iga kahe aasta tagant; aastane areng interpoleeritakse mõõtmiskuupäevade vahel.',
    },
    related: [
      { action: 'Kontrollitud põletamise programm', outcomeLabel: 'Suure kütteainese koormusega ala' },
      { action: 'Tulekaitsevööndite laiendamine', outcomeLabel: 'Vööndite võrgu pikkus' },
      { action: 'Kontrollitud karjatamine', outcomeLabel: 'Kontrollitud karjatamise pindala' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Keskmine aeg esimese sekkumiseni',
    baselineNote: 'Kõrge riskiga alad, Andaluusia, 2024',
    intro:
      'Keskmine reageerimisaeg kõrge riskiga aladel on satelliit- ja kaamerapõhise avastamisvõrgu kasutuselevõtust märkimisväärselt vähenenud, kuigi kõige kaugemates metsaaladel püsivad katvuslüngad.',
    ingredients: {
      hazard: [
        { name: 'Meteoroloogiline tuleohuindeks', why: 'Kõrge ohuga päevad on need, mil kiire avastamine on kõige olulisem.' },
        { name: 'Ajalooline tulekollete tihedus', why: 'Tuvastab, kus avastamisinvesteeringul on parim eeldatav tootlus.' },
      ],
      exposure: [
        { name: 'Kaamerakatvuseta metsaala', why: 'Avastamislüngad tõlkuvad otseselt aeglasemaks reageerimiseks.' },
        { name: 'Üle 20-minutilise reageerimisajaga kogukonnad', why: 'Määratleb aeglase esmase sekkumise suhtes kõige ohustatuma elanikkonna.' },
      ],
      vulnerability: [
        { name: 'Ühe juurdepääsuteega alad', why: 'Aeglustab nii avastamismeeskondade saabumist kui ka evakuatsiooni.' },
        { name: 'Vabatahtlikest sõltuvad reageerimisalad', why: 'Reageerimisvõimekus on madalam seal, kus professionaalsed meeskonnad on kaugemal.' },
      ],
      adaptation: [
        { name: 'Avastamisvõrgu katvus', why: 'Jälgib aktiivse järelevalve all oleva kõrge riskiga metsa osakaalu.' },
        { name: 'Keskmine aeg esimese sekkumiseni', why: 'Tulemus, mida avastamisinvesteering peaks parandama.' },
      ],
    },
    actions: [
      { name: 'Satelliit- ja kaamerapõhine avastamisvõrk', type: 'Seire' },
      { name: 'Täiendav helikopteribaas kiireks sekkumiseks', type: 'Sekkumine' },
      { name: 'Vabatahtlike meeskondade koolituse laiendamine', type: 'Valmisolek' },
    ],
    results: [
      { label: 'Keskmine aeg esimese sekkumiseni' },
      { label: 'Avastamisvõrgu katvus' },
      { label: 'Põlenud pindala tulekolde kohta' },
    ],
    insight: {
      text: 'Põlenud pindala tulekolde kohta vähenes kõige rohkem aladel, mis said nii kaamerakatvuse kui ka lähema helikopteribaasi; ainult avastamine ilma lähedal kiirema sekkumisvahendita näitas väiksemat mõju.',
      uncertainty: 'Põlenud pindala tulekolde kohta on tundlik aastasele ilmastikuvariatsioonile; mitmeaastane silumine vähendab seda müra ilma seda täielikult kõrvaldamata.',
    },
    related: [
      { action: 'Kaamerapõhine avastamisvõrk', outcomeLabel: 'Avastamiskatvus' },
      { action: 'Helikopteribaasi lisamine', outcomeLabel: 'Aeg esimese sekkumiseni' },
      { action: 'Vabatahtlike meeskondade koolitus', outcomeLabel: 'Põlenud pindala tulekolde kohta' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Puhastatud kaitsetsooniga majad',
    baselineNote: 'Ehitatud ja looduslike alade piir, Atika',
    intro:
      'Enamikul Atika ehitatud ja looduslike alade piiril asuvatest majadest puudub endiselt puhastatud kaitsetsoon ning paljud kogukonnad pole kunagi harjutanud evakuatsiooniteed.',
    ingredients: {
      hazard: [
        { name: 'Meteoroloogiline tuleohuindeks', why: 'Määratleb, kui sageli esinevad tingimused, milleks kogukonnad peavad valmis olema.' },
        { name: 'Sädemete leviku vahemaa', why: 'Määrab, kui kaugele tulefrondist jääb maja ohustatuks.' },
      ],
      exposure: [
        { name: 'Majad ehitatud ja looduslike alade piiril', why: 'Elanikkond, mida see kohanemisjuhtum konkreetselt kaitsta soovib.' },
        { name: 'Ühe evakuatsiooniteega kogukonnad', why: 'Koondab tagajärjed, kui see tee blokeeritakse.' },
      ],
      vulnerability: [
        { name: 'Tuleplaanita leibkonnad', why: 'Plaani puudumine on hilinenud evakuatsiooni tugevaim ennustaja.' },
        { name: 'Eakad või vähem liikuvad elanikud', why: 'Aeglasem evakuatsioon süvendab kiire tulekahju tagajärgi.' },
      ],
      adaptation: [
        { name: 'Kaitsetsooni vastavus', why: 'Peamine majatasandi meede, mis vähendab sädemetest süttimise riski.' },
        { name: 'Harjutatud evakuatsiooniplaaniga leibkonnad', why: 'Jälgib kogukonnataseme valmisolekut, mitte ainult füüsilist tsooni.' },
      ],
    },
    actions: [
      { name: 'Kaitsetsooni toetus- ja kontrolliprogramm', type: 'Avalik poliitika' },
      { name: 'Kogukonna evakuatsiooniõppused', type: 'Valmisolek' },
      { name: 'Linnaosa tulekontaktisikute võrgustik', type: 'Kogukond' },
    ],
    results: [
      { label: 'Kaitsetsooni vastavus' },
      { label: 'Evakuatsiooniplaaniga leibkonnad' },
      { label: 'Hävinud ehitised sündmuse kohta' },
    ],
    insight: {
      text: 'Aktiivse tulekontaktisikuga linnaosad saavutasid ligikaudu 50% kõrgema vastavusmäära kui need, kes toetusid ainult toetusprogrammile; usaldusväärne kohalik kontakt näib olevat olulisem kui kontrollikohustus.',
      uncertainty:
        'Hävinud ehitiste andmed pärinevad väiksest arvust sündmustest kolme hooaja jooksul ja on tundlikud selle suhtes, kus täpselt need tulekahjud toimusid.',
    },
    related: [
      { action: 'Tulekontaktisikute võrgustik', outcomeLabel: 'Kaitsetsooni vastavus' },
      { action: 'Evakuatsiooniõppused', outcomeLabel: 'Plaaniga leibkonnad' },
      { action: 'Toetus- ja kontrolliprogramm', outcomeLabel: 'Hävinud ehitised sündmuse kohta' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Rannajoon, mis taandub üle meetri aastas',
    baselineNote: 'Zeelandi rannik, 2024',
    intro:
      'Peaaegu kolmandik Zeelandi avatud rannikust taandub nüüd üle meetri aastas, tuues üha suurema osa rannikutaristust aastakümneid tagasi määratletud erosioonipuhvertsooni.',
    ingredients: {
      hazard: [
        { name: 'Rannajoone taandumise määr', why: 'Otsene füüsikaline mõõdik erosiooniohu kohta.' },
        { name: 'Tormilainete sagedus', why: 'Tormid muudavad järkjärgulise erosiooni äkiliseks kaotuseks.' },
      ],
      exposure: [
        { name: 'Vara erosioonipuhvertsoonis', why: 'Prognoositavas taandumistsoonis riskile avatud vara ja taristu.' },
        { name: 'Elanikkond madalatel rannikualadel', why: 'Elanikud, kes on ohustatud nii erosiooni kui ka mereüleujutuse poolt.' },
      ],
      vulnerability: [
        { name: 'Sõltuvus ühest juurdepääsuteest', why: 'Rannikukogukondadel on sageli piiratud evakuatsiooni- ja varustusteed.' },
        { name: 'Turismist sõltuv kohalik majandus', why: 'Erosioon ohustab randade atraktiivsust, millest kohalik majandus sõltub.' },
      ],
      adaptation: [
        { name: 'Liiva täiendamise maht', why: 'Peamine meede, mida sellel rannikul erosiooni vastu kasutatakse.' },
        { name: 'Rannajoon juhitud puhvertsoonis', why: 'Jälgib ametliku erosioonihalduse kavaga rannajoone osakaalu.' },
      ],
    },
    actions: [
      { name: 'Liiva täiendamise programm', type: 'Loodusel põhinev lahendus' },
      { name: 'Luidete tugevdamine', type: 'Taristu' },
      { name: 'Rannikupuhvertsooni tsoneerimise ajakohastamine', type: 'Avalik poliitika' },
    ],
    results: [
      { label: 'Rannajoon, mis taandub üle 1 m/aasta' },
      { label: 'Rannajoon juhitud puhvertsoonis' },
      { label: 'Vara erosioonipuhvertsoonis' },
    ],
    insight: {
      text: 'Lõigud, mis said kasu nii liiva täiendamisest kui ka luidete tugevdamisest, näitavad erosiooni stabiliseerumist, samas kui ainult täiendatud lõigud jätkavad taandumist, kuigi aeglasemalt.',
      uncertainty: 'Taandumismäärasid mõõdetakse iga-aastase õhuvaatlusega; tormi mõju võib ajutiselt moonutada ühe aasta näitajat.',
    },
    related: [
      { action: 'Luidete tugevdamine', outcomeLabel: 'Rannajoone taandumise määr' },
      { action: 'Puhvertsooni tsoneerimise ajakohastamine', outcomeLabel: 'Rannajoon juhitud puhvertsoonis' },
      { action: 'Liiva täiendamine', outcomeLabel: 'Vara erosioonipuhvertsoonis' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Rannajoon piisava mereüleujutuse kaitsega',
    baselineNote: 'Apulia rannik, 2024',
    intro:
      'Veidi üle poole Apulia ehitatud rannikust vastab nüüd ajakohastatud piirkondlikule mereüleujutuse kaitsestandardile pärast viimasel aastakümnel toimunud kahjustavate rannikuüleujutuste sarja.',
    ingredients: {
      hazard: [
        { name: 'Üleujutuse kõrgus, võrdlussündmus', why: 'Määratleb füüsikalise läve, mille jaoks rannikukaitse on kavandatud.' },
        { name: 'Merevee taseme tõusu trend', why: 'Tõstab pidevalt võrdlustaset, mida kaitse peab ületama.' },
      ],
      exposure: [
        { name: 'Vara ebapiisava kaitse taga', why: 'Vara, mis jääb ohustatuks vaatamata olemasolevale, kuid ebapiisavale kaitsele.' },
        { name: 'Kriitiline taristu mereüleujutuse tsoonis', why: 'Sadamad ning elektri- ja veevõrgud tekitavad tagajärgi, mis ulatuvad otsesest kahjust kaugemale.' },
      ],
      vulnerability: [
        { name: 'Vananenud inseneriehituslikud kaitserajatised', why: 'Vanemad tammid olid sageli kavandatud madalama ajaloolise standardi järgi.' },
        { name: 'Väike allesjäänud loomulik puhvertsoon', why: 'Kus luited või märgalad on kadunud, kannab inseneripõhine kaitse kogu koormust üksi.' },
      ],
      adaptation: [
        { name: 'Kaitsestandardile vastav rannajoon', why: 'Peamine tulemus, mille ümber on see kohanemisjuhtum üles ehitatud.' },
        { name: 'Hübriidkaitse pikkus', why: 'Jälgib kombineeritud inseneri- ja loodusliku lähenemise kasutuselevõttu, mis toimib kõige paremini äärmuslike sündmuste ajal.' },
      ],
    },
    actions: [
      { name: 'Tammi tugevdamine', type: 'Taristu' },
      { name: 'Elava rannajoone ja märgala taastamine', type: 'Loodusel põhinev lahendus' },
      { name: 'Mereüleujutuse vastase rajatise moderniseerimine', type: 'Taristu' },
    ],
    results: [
      { label: 'Üleujutusstandardile vastav rannajoon' },
      { label: 'Hübriidkaitse pikkus' },
      { label: 'Vara ebapiisava kaitse taga' },
    ],
    insight: {
      text: 'Hübriidlõigud pidasid 2023. aasta mereüleujutuse sündmuse ajal paremini vastu kui puhtalt inseneripõhised lõigud võrreldava ohustatusega, tugevdades argumenti märgalade taastamise kombineerimiseks kõva taristuga, mitte ühe või teise valimiseks.',
      uncertainty: 'Toimivuse võrdlus põhineb ühel tormisündmusel; enne kui hübriideelist saab pidada statistiliselt usaldusväärseks, on vaja rohkem sündmusi.',
    },
    related: [
      { action: 'Kaitserajatise moderniseerimine', outcomeLabel: 'Standardile vastav rannajoon' },
      { action: 'Märgala taastamine', outcomeLabel: 'Hübriidkaitse pikkus' },
      { action: 'Tammi tugevdamine', outcomeLabel: 'Vara ebapiisava kaitse taga' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Leibkonnad väga kõrge riskiga taandumistsoonis',
    baselineNote: 'Ebro delta rannikuriba, 2024',
    intro:
      'Ebro delta rannikuosa on nüüd piirkonna vastu võetud merevee taseme tõusu stsenaariumi kohaselt prognoositud jääma 30 aasta pärast allapoole tavapärast tõusuvee taset, käivitades riigi esimese omalaadse ametliku juhitud taandumise planeerimisprotsessi.',
    ingredients: {
      hazard: [
        { name: 'Prognoositud merevee taseme tõus 30 aasta jooksul', why: 'Määratleb taandumise planeerimishorisondi ja geograafilise ulatuse.' },
        { name: 'Häirivate üleujutuste sagedus', why: 'Varajane, käegakatsutav signaal võrdlustaseme nihkumisest taandumistsoonis.' },
      ],
      exposure: [
        { name: 'Leibkonnad prognoositud taandumistsoonis', why: 'Elanikkond, keda see planeerimisprotsess peab saatma.' },
        { name: 'Avalik taristu taandumistsoonis', why: 'Teed, kommunaalteenused ja koolid, mis tuleb samuti ümber paigutada või kasutuselt kõrvaldada.' },
      ],
      vulnerability: [
        { name: 'Omanikud ilma ümberasumissäästudeta', why: 'Finantssuutlikkus määrab, kas taandumine on vabatahtlik või sunnitud.' },
        { name: 'Mitme põlvkonna eluase', why: 'Kõige juurdunumad leibkonnad seisavad sageli silmitsi kõrgemate mitterahaliste ümberasumiskuludega.' },
      ],
      adaptation: [
        { name: 'Ümberasumisprogrammis registreeritud leibkonnad', why: 'Jälgib peamise poliitikainstrumendi vabatahtlikku kasutuselevõttu.' },
        { name: 'Vabastatud rannikumaa jaoks vastuvõetud maakasutuskava', why: 'Määrab, kas taandumisele järgneb selle maa jaoks selge, planeeritud tulevik.' },
      ],
    },
    actions: [
      { name: 'Juhitud taandumise planeerimisprotsessi käivitamine', type: 'Avalik poliitika' },
      { name: 'Vabatahtlik hüvitisprogramm ümberasumiseks', type: 'Avalik poliitika' },
      { name: 'Vabastatud maa taasloodustamise kava', type: 'Loodusel põhinev lahendus' },
    ],
    results: [
      { label: 'Registreeritud leibkonnad' },
      { label: 'Häirivate üleujutuste sagedus' },
      { label: 'Vabastatud maa taasloodustamise kava all' },
    ],
    insight: {
      text: 'Registreerimine edeneb stabiilselt, kuid jääb märkimisväärselt alla prognoosi poolt kõige ohustatumaks määratletud leibkondade osakaalust; planeerijad märgivad, et hüvitise tase, rohkem kui riskiteadlikkus, on nüüd kiirema kasutuselevõtu peamine takistus.',
      uncertainty:
        'See on riigi esimene omalaadne juhitud taandumise programm; võrreldavad andmed ümberasustatud leibkondade pikaajaliste tulemuste kohta jäävad piiratuks.',
    },
    related: [
      { action: 'Rannikupuhvertsooni tsoneerimine', outcomeLabel: 'Registreeritud leibkonnad' },
      { action: 'Vabastatud maa taasloodustamine', outcomeLabel: 'Maa taasloodustamise kava all' },
      { action: 'Ümberasumise hüvitisprogramm', outcomeLabel: 'Registreeritud leibkonnad' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Läbimatute pindade kate',
    baselineNote: 'München\'i suurlinnasüda, 2024',
    intro:
      'Müncheni linnasüda on jätkuvalt tugevalt sillutatud, mis piirab nii loomulikku drenaaži kui ka passiivset jahutust, just siis, kui suvised kuumalained ja tugevad vihmasajud muutuvad üha sagedasemaks.',
    ingredients: {
      hazard: [
        { name: 'Kuuma ja äkkuleujutuse kombineeritud episoodide sagedus', why: 'Linnad seisavad nüüd silmitsi mõlema ohuga samal hooajal, mõnikord samal nädalal.' },
        { name: 'Sademevee tippvool', why: 'Määratleb drenaažikoormuse, mida rohetaristu peab vastu võtma.' },
      ],
      exposure: [
        { name: 'Läbimatute pindade kate', why: 'Otsene tegur nii pinnavee äravoolule kui ka soojuse kinnihoidmisele.' },
        { name: 'Elanikkond vähese rohelusega linnaosades', why: 'Tuvastab elanikud, kellel puuduvad jahutuse ja drenaaži kombineeritud eelised.' },
      ],
      vulnerability: [
        { name: 'Rohealade läve alla jäävad linnaosad', why: 'Signaliseerib, kus elukvaliteedi ja vastupidavuse lõhe on suurim.' },
        { name: 'Ühiskanalisatsiooni ülevoolu riskiga tsoonid', why: 'Vanemad drenaaživõrgud süvendavad äravoolu ohustatust.' },
      ],
      adaptation: [
        { name: 'Rohetaristu pindala', why: 'Jälgib parkide, rohekatuste ja rohekraavide kombineeritud pindala.' },
        { name: 'Üleminek läbilaskvatele pindadele', why: 'Mõõdab mõlemat ohtu põhjustava läbimatu pinna otsest vähendamist.' },
      ],
    },
    actions: [
      { name: 'Rohekatuse kohustus uute hoonete jaoks', type: 'Regulatsioon' },
      { name: 'Rohekraavide programm', type: 'Loodusel põhinev lahendus' },
      { name: 'Renoveerimine läbilaskva pinnaga', type: 'Taristu' },
    ],
    results: [
      { label: 'Läbimatute pindade kate' },
      { label: 'Rohetaristu pindala' },
      { label: 'Sademevee tippvool' },
    ],
    insight: {
      text: 'Pinnavee äravoolu vähenemine koondus linnaosadesse, mis kombineerisid rohekraave läbilaskva pinnaga; ainult rohekatused, kuigi jahutamiseks kasulikud, näitasid väiksemat drenaažimõju.',
      uncertainty: 'Äravooluandmed on modelleeritud jälgitavate väljavoolupunktide alamhulgale kalibreeritud hüdroloogilise simulatsiooni põhjal, mitte mõõdetud kogu linnas.',
    },
    related: [
      { action: 'Rohekraavide programm', outcomeLabel: 'Sademevee tippvool' },
      { action: 'Renoveerimine läbilaskva pinnaga', outcomeLabel: 'Läbimatute pindade kate' },
      { action: 'Rohekatuse kohustus', outcomeLabel: 'Rohetaristu pindala' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Alajaamad üleujutusriskiga tsoonis',
    baselineNote: 'Thessaloniki suurlinnavõrk, 2024',
    intro:
      'Märkimisväärne osa Thessaloniki alajaamadest ja pumbajaamadest asub kaardistatud üleujutusriski tsoonides, luues kombineeritud rikketee, kus üleujutus võib samaaegselt katkestada nii elektri- kui ka veevarustuse.',
    ingredients: {
      hazard: [
        { name: 'Kombineeritud ohtude kokkulangevus', why: 'Konkreetne risk on kahe süsteemi samaaegne rike, mitte ühe või teise eraldi.' },
        { name: 'Äärmusliku tuule ja üleujutuste sagedus', why: 'Kaks ohuliiki, mis kõige tõenäolisemalt häirivad taristut samaaegselt.' },
      ],
      exposure: [
        { name: 'Kriitilised rajatised ohutsoonis', why: 'Alajaamad, pumbajaamad ja laod, mis asuvad kaardistatud riskipiirkondades.' },
        { name: 'Elanikkond, keda teenindavad ühe rikkepunktiga rajatised', why: 'Näitab, kui palju elanikke sõltub ilma liiasuseta taristust.' },
      ],
      vulnerability: [
        { name: 'Rajatised ilma varutoiteta', why: 'Määrab, kas üksik rike muutub laiemaks teenusekatkestuseks.' },
        { name: 'Vananenud taristu osakaal', why: 'Vanemad rajatised on üldiselt vähem vastupidavad kombineeritud koormusele.' },
      ],
      adaptation: [
        { name: 'Tugevdatud või ümber paigutatud kriitilised rajatised', why: 'Otsene mõõdik suurimate tagajärgedega rajatiste vähendatud ohustatuse kohta.' },
        { name: 'Varutoite või liiasusega rajatised', why: 'Jälgib meedet, mis piirab kaskaadrikke ulatust.' },
      ],
    },
    actions: [
      { name: 'Alajaamade üleujutuskaitse programm', type: 'Taristu' },
      { name: 'Varutoide, pumbajaamad', type: 'Taristu' },
      { name: 'Kriitiliste rajatiste ümberpaigutamine, 2 rajatist', type: 'Taristu' },
    ],
    results: [
      { label: 'Alajaamad üleujutusriski tsoonis' },
      { label: 'Varutoitega rajatised' },
      { label: 'Kombineeritud rikkejuhtumid aastas' },
    ],
    insight: {
      text: 'Varutoite paigaldamine tõi kaasa kiireima vähenemise kombineeritud rikkejuhtumites; üksikute alajaamade üleujutuskaitse võtab kauem aega ja seda rakendatakse mitmeaastase programmi kaudu.',
      uncertainty: 'Kombineeritud rikkejuhtumite arv pärineb operaatorite intsidendilogidest, mis võivad alahinnata lühikesi, ise lahenenud katkestusi.',
    },
    related: [
      { action: 'Alajaamade üleujutuskaitse', outcomeLabel: 'Alajaamad riskitsoonis' },
      { action: 'Varutoite paigaldamine', outcomeLabel: 'Varutoitega rajatised' },
      { action: 'Kriitiliste rajatiste ümberpaigutamine', outcomeLabel: 'Kombineeritud rikkejuhtumid' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Osakonnad ühise kliimariskiregistriga',
    baselineNote: 'Lyoni suurlinnapiirkond, 2024',
    intro:
      'Kliimariski teave Lyoni suurlinnapiirkonnas hoiti ajalooliselt eraldi transpordi-, vee-, tervishoiu- ja linnaplaneerimisosakondades, mis aeglustas kombineeritud sündmustele koordineeritud reageerimist.',
    ingredients: {
      hazard: [
        { name: 'Mitme riski sündmuste sagedus', why: 'Juhtimislüngad on kõige olulisemad, kui mitu osakonda peab korraga reageerima.' },
        { name: 'Osakondadevaheline reageerimisaeg, õppusel testitud', why: 'Otsene mõõdik praeguse juhtimisstruktuuri tegeliku koordineerimiskvaliteedi kohta.' },
      ],
      exposure: [
        { name: 'Elanikkond, keda teenindavad koordineerimata reageerimisalad', why: 'Kus haldusala piirid ei lange kokku kombineeritud sündmuse geograafiaga.' },
        { name: 'Osakonnad ilma ühiste riskiandmeteta', why: 'Määratleb selle koordineerimislünga ulatuse, mida see kohanemisjuhtum käsitleb.' },
      ],
      vulnerability: [
        { name: 'Kattuvad riskitsoonid osakondade piiride vahel', why: 'Selgitab, miks ühe osakonna planeerimine ei kata kombineeritud riski.' },
        { name: 'Ühise operatiivjuhtimisprotokolli puudumine', why: 'Täpne ja parandatav juhtimislünk, mitte üldine suutlikkuse probleem.' },
      ],
      adaptation: [
        { name: 'Osakonnad ühise kliimariskiregistriga', why: 'Integreeritud juhtimise keskne struktuurne meede.' },
        { name: 'Läbiviidud ühised mitme riski reageerimisõppused', why: 'Jälgib, kas ühised andmed tõesti tõlkuvad harjutatud koordinatsiooniks.' },
      ],
    },
    actions: [
      { name: 'Ühine kliimariski andmeplatvorm', type: 'Juhtimine' },
      { name: 'Ühise operatiivjuhtimisprotokolli vastuvõtmine', type: 'Juhtimine' },
      { name: 'Osakondadevaheline reageerimisõppus', type: 'Valmisolek' },
    ],
    results: [
      { label: 'Osakonnad ühise riskiregistriga' },
      { label: 'Osakondadevaheline reageerimisaeg, õppused' },
      { label: 'Läbiviidud ühised õppused aastas' },
    ],
    insight: {
      text: 'Õppusel testitud reageerimisajad paranesid kõige rohkem pärast ühise juhtimisprotokolli vastuvõtmist, mitte ainult andmete jagamise kaudu; tõeliselt harjutatud koordineerimine oli olulisem kui pelgalt ühised ülevaated.',
      uncertainty: 'Reageerimisaja andmed pärinevad kavandatud õppustest, mis ei pruugi täielikult peegeldada koordineerimist tegeliku sündmuse surve all.',
    },
    related: [
      { action: 'Ühine riskiandmete platvorm', outcomeLabel: 'Osakonnad ühise registriga' },
      { action: 'Ühised reageerimisõppused', outcomeLabel: 'Reageerimisaeg, õppused' },
      { action: 'Operatiivjuhtimise protokoll', outcomeLabel: 'Reageerimisaeg, õppused' },
    ],
  },
}
