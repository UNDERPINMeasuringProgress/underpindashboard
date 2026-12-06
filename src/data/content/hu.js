// Hungarian content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'Európa folyóvölgyeiben és tengerparti városaiban az egyre gyakoribb szélsőséges csapadék és az emelkedő tengerszint a történelmi normák fölé tolja az árvízkockázatot. Ezek az alkalmazkodási esetek az alkalmazkodás fő útjait fedik le: az emberek és a vagyon védelme, a közösségek felkészítése a reagálásra, a természetes puffer helyreállítása, valamint a városok által használt elvezető rendszerek korszerűsítése.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Az árvízveszélynek kitett lakosság csökkentése',
        goal: 'Csökkenteni az árvízkockázatnak kitett emberek és vagyontárgyak számát.',
        tags: ['Kitettség', 'Területhasználat'],
      },
      'improve-flood-preparedness': {
        title: 'Az árvízi felkészültség javítása',
        goal: 'Javítani a korai előrejelzést és a vészhelyzeti felkészültséget.',
        tags: ['Felkészültség', 'Korai előrejelzés'],
      },
      'nature-based-flood-protection': {
        title: 'Természet-alapú árvízvédelem megerősítése',
        goal: 'Ökoszisztéma-helyreállítás alkalmazása az árvízi hatások enyhítésére.',
        tags: ['Alkalmazkodás', 'Természet-alapú megoldások'],
      },
      'improve-urban-drainage': {
        title: 'A városi vízelvezetés javítása',
        goal: 'Csökkenteni a villámárvizek városi hatásait.',
        tags: ['Infrastruktúra', 'Városi környezet'],
      },
    },
  },
  extremeHeat: {
    intro:
      'A hőhullámok egyre hosszabbak és intenzívebbek Dél- és Közép-Európában, ami megterheli mind a közegészségügyi rendszereket, mind a hidegebb éghajlatra tervezett városi infrastruktúrát. Ezek az alkalmazkodási esetek a városi kitettséggel, a sérülékeny lakosság védelmével és az épületek hőteljesítményével foglalkoznak.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'A városi hőkitettség csökkentése',
        goal: 'Csökkenteni a levegő- és felszíni hőmérsékletet a sűrű városi területeken.',
        tags: ['Kitettség', 'Városi zöldfelület'],
      },
      'protect-vulnerable-heat': {
        title: 'A sérülékeny csoportok védelme a hőhullámok idején',
        goal: 'Javítani a korai előrejelzést és a vészhelyzeti reagálást a veszélyeztetett lakosok számára.',
        tags: ['Felkészültség', 'Közegészségügy'],
      },
      'building-thermal-resilience': {
        title: 'Az épületek hőállóságának javítása',
        goal: 'Csökkenteni a beltéri hőkitettséget felújítások és tervezési szabványok révén.',
        tags: ['Alkalmazkodás', 'Épületek'],
      },
    },
  },
  drought: {
    intro:
      'A csökkenő csapadék és a növekvő öntözési igény megterheli a mediterrán térség vízkészleteit. Ezek az alkalmazkodási esetek a vízfogyasztás csökkentését, a mezőgazdasági termelés védelmét a száraz években, valamint a nem hagyományos vízforrások fejlesztését ölelik fel.',
    recipes: {
      'water-use-efficiency': {
        title: 'A vízfelhasználás hatékonyságának javítása',
        goal: 'Csökkenteni a nem mezőgazdasági vízfogyasztást és a hálózati veszteségeket.',
        tags: ['Alkalmazkodás', 'Vízellátás'],
      },
      'agricultural-drought-resilience': {
        title: 'A mezőgazdaság aszályállóságának megerősítése',
        goal: 'Fenntartani a mezőgazdasági termelést a száraz években.',
        tags: ['Alkalmazkodás', 'Mezőgazdaság'],
      },
      'increase-water-reuse': {
        title: 'A víz-újrafelhasználás növelése',
        goal: 'Nem hagyományos vízforrások fejlesztése az esőtől való függés csökkentésére.',
        tags: ['Alkalmazkodás', 'Vízellátás'],
      },
    },
  },
  agriculture: {
    intro:
      'A változó csapadékmintázatok, a hőstressz és az új kártevőnyomás megváltoztatja, hogy a gazdálkodók mit és hogyan termeszthetnek. Ezek az alkalmazkodási esetek a terménydiverzifikációt, a talaj- és vízgazdálkodás összehangolását, valamint azon biztonsági hálók erősítését ölelik fel, amelyek segítik a gazdaságokat egy rossz szezon átvészelésében.',
    recipes: {
      'diversify-crops': {
        title: 'A termények diverzifikálása az éghajlati ellenálló képesség érdekében',
        goal: 'Csökkenteni az egyetlen terménytől való függés éghajlati kockázatát diverzifikációval.',
        tags: ['Alkalmazkodás', 'Termesztéstervezés'],
      },
      'soil-water-management': {
        title: 'A talaj- és vízgazdálkodás javítása',
        goal: 'Erősíteni a talaj ellenálló képességét, hogy az aszályt és a heves esőzéseket egyaránt tompítsa.',
        tags: ['Alkalmazkodás', 'Talajegészség'],
      },
      'farmer-early-warning-insurance': {
        title: 'Korai előrejelzés és biztosítás megerősítése a gazdálkodók számára',
        goal: 'Segíteni a gazdaságokat a rossz szezon előrejelzésében és pénzügyi kezelésében.',
        tags: ['Felkészültség', 'Kockázatáthárítás'],
      },
    },
  },
  wildfire: {
    intro:
      'A hosszabb száraz időszakok és a nagyobb éghető anyag-felhalmozódás a hagyományos nyári csúcson jóval túlra nyújtja az erdőtűz-kockázatot Dél-Európában. Ezek az alkalmazkodási esetek a tüzelőanyag-terhelés csökkentésével, az észlelés és a reagálás javításával, valamint az erdő-település határon élő közösségek felkészültségével foglalkoznak.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Az erdőtüzek tüzelőanyag-terhelésének csökkentése',
        goal: 'Csökkenteni az éghető növényzet mennyiségét és összefüggőségét a magas kockázatú területeken.',
        tags: ['Kockázatcsökkentés', 'Terület-gazdálkodás'],
      },
      'wildfire-detection-response': {
        title: 'A korai erdőtűz-észlelés és -reagálás javítása',
        goal: 'Csökkenteni a tűz terjedését a gyorsabb észlelés és az első beavatkozás révén.',
        tags: ['Felkészültség', 'Korai előrejelzés'],
      },
      'community-wildfire-preparedness': {
        title: 'A közösségek erdőtűz-felkészültségének megerősítése',
        goal: 'Erősíteni a veszélyeztetett közösségek képességét a tüzekre való felkészülésre és túlélésre.',
        tags: ['Felkészültség', 'Közösség'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Az emelkedő tengerszint, a viharhullámok és a partmenti erózió Európa alacsonyan fekvő partvidékein találkozik. Ezek az alkalmazkodási esetek az eróziós kitettség csökkentését, a partvédelem megerősítését, valamint azon területek tervezését ölelik fel, ahol a visszahúzódás a legellenállóbb hosszú távú megoldás.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'A partmenti eróziós kitettség csökkentése',
        goal: 'Korlátozni az építkezést és a vagyontárgyak kitettségét az aktívan erodálódó parti területeken.',
        tags: ['Kitettség', 'Területhasználat'],
      },
      'strengthen-coastal-defences': {
        title: 'A partvédelem megerősítése',
        goal: 'Mérnöki és természet-alapú intézkedések kombinálása a viharhullám-hatások csökkentésére.',
        tags: ['Alkalmazkodás', 'Partvédelem'],
      },
      'managed-retreat-planning': {
        title: 'Irányított visszahúzódás és áttelepítés tervezésének támogatása',
        goal: 'A legveszélyeztetettebb parti területek áttelepítésének tervezése és támogatása.',
        tags: ['Alkalmazkodás', 'Tervezés'],
      },
    },
  },
  urbanResilience: {
    intro:
      'A városok szinte minden éghajlati veszélyt egyszerre koncentrálnak: hőséget, árvizeket és nyomást a mai szélsőségekre nem tervezett infrastruktúrán. Ezek az alkalmazkodási esetek ágazatközi megközelítést alkalmaznak: zöldíteni a városi szövetet, megerősíteni a kritikus infrastruktúrát, és a kockázatot olyan osztályok között kezelni, amelyek túl gyakran elszigetelten dolgoznak.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'A városi zöldinfrastruktúra bővítése',
        goal: 'Bővíteni a zöldinfrastruktúrát, hogy egyszerre biztosítson hűtést, vízelvezetést és életminőséget.',
        tags: ['Alkalmazkodás', 'Városi zöldfelület'],
      },
      'critical-infrastructure-resilience': {
        title: 'A kritikus infrastruktúra ellenálló képességének megerősítése',
        goal: 'Megerősíteni az elektromos, vízi és közlekedési hálózatokat a kombinált éghajlati stresszel szemben.',
        tags: ['Alkalmazkodás', 'Infrastruktúra'],
      },
      'integrated-urban-risk-governance': {
        title: 'Az integrált városi kockázatirányítás javítása',
        goal: 'Összehangolni az éghajlati kockázatkezelést a városi osztályok és hatóságok között.',
        tags: ['Irányítás', 'Felkészültség'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Emberek magas árvízkockázatú területeken',
    baselineNote: 'Ebro-delta vízgyűjtő, 2024',
    intro:
      'Az árvízkockázatnak kitett lakosság az elmúlt évtizedben nőtt az Ebro-delta vízgyűjtőjén, mivel a beépítés gyorsabban terjedt az árterekre, mint a védelmi intézkedések. Ma már körülbelül minden hatodik lakos olyan területen él, ahol az éves árvízvalószínűség legalább 1%.',
    ingredients: {
      hazard: [
        { name: 'Szélsőséges csapadék', why: 'Meghatározza, milyen gyakran haladja meg az eső a vízelvezetési és folyami kapacitást.' },
        { name: 'Árvízgyakoriság', why: 'Nyomon követi, milyen gyakran lépik túl ma a századéves küszöböt.' },
      ],
      exposure: [
        { name: 'Kitett lakosság', why: 'Megszámolja a modellezett árvízi zónákon belüli lakosokat.' },
        { name: 'Kitett vagyon', why: 'Felméri az épületeket és infrastruktúrát ugyanezeken a területeken.' },
      ],
      vulnerability: [
        { name: 'Sérülékeny lakosság', why: 'Jelöli az alacsonyabb evakuációs vagy helyreállítási képességgel rendelkező lakosokat.' },
        { name: 'Társadalmi-gazdasági tényezők', why: 'Megmagyarázza, miért sújtja ugyanaz az árvíz egyes háztartásokat súlyosabban.' },
      ],
      adaptation: [
        { name: 'Védett lakosság', why: 'Megszámolja a működő árvízvédelem mögötti lakosokat.' },
        { name: 'Árvízvédelmi lefedettség', why: 'A kitett terület azon aránya, amelyet mérnöki vagy természet-alapú puffer véd.' },
      ],
    },
    actions: [
      { name: 'Ártéri övezetesítési reform', type: 'Közpolitika' },
      { name: '340 magas kockázatú ingatlan felvásárlása', type: 'Területhasználat' },
      { name: 'Ártér-helyreállítás, alsó Ebro', type: 'Természet-alapú megoldás' },
      { name: 'Áttelepítési ösztönző program', type: 'Közpolitika' },
    ],
    results: [
      { label: 'Kitett lakosság' },
      { label: 'Kitett vagyon (relatív)' },
      { label: 'Védett lakosság' },
    ],
    insight: {
      text: 'A kitettség leggyorsabban abban a két településben csökkent, ahol az övezetesítési reformot felvásárlásokkal kombinálták, ahelyett hogy kizárólag az áttelepítési ösztönzőkre támaszkodtak volna. Az alsó-Ebro helyreállítási projekt a csökkenés körülbelül egyharmadát magyarázza.',
      uncertainty:
        'A kitettségi becslések a 2024-es épületnyilvántartás-frissítésen alapulnak; a 2021 előtti adatok régebbi kataszteri adatokból modellezettek, és nagyobb bizonytalansággal járnak.',
    },
    related: [
      { action: 'Felvásárlás és ártér-összekapcsolás', outcomeLabel: 'Kitett lakosság' },
      { action: 'Csak övezetesítési reform', outcomeLabel: 'Kitett lakosság' },
      { action: 'Felvásárlás és gátvisszahúzás', outcomeLabel: 'Kitett vagyon' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Árvízi riasztásokkal lefedett lakosság',
    baselineNote: 'Loire vízgyűjtő, 2024',
    intro:
      'A Loire vízgyűjtőjén a figyelmeztetési idő történelmileg túl rövid volt azoknak a háztartásoknak, amelyeknek nem volt saját evakuációs tervük. Egy olyan vízgyűjtőn, ahol villámárvizek hat óránál rövidebb idő alatt kialakulhatnak, regionális korai előrejelzési korszerűsítés van folyamatban.',
    ingredients: {
      hazard: [
        { name: 'Villámárvíz-gyakoriság', why: 'Pontosan ezeknél a hirtelen eseményeknél kell a korai előrejelzésnek időt nyernie.' },
        { name: 'Folyószint-emelkedési sebesség', why: 'A fizikai jel, amely a riasztást kiváltja az árvízcsúcs előtt.' },
      ],
      exposure: [
        { name: 'Lakosság a riasztási vízgyűjtőben', why: 'Meghatározza, hány lakost érinthetne a gyorsabb riasztás.' },
        { name: 'Háztartások saját árvízi terv nélkül', why: 'A riasztás csak akkor hasznos, ha már begyakorolt cselekvés követi.' },
      ],
      vulnerability: [
        { name: 'Mobilriasztásra nem regisztrált lakosok', why: 'A korai riasztás kézbesítésének ma használt fő csatornája.' },
        { name: 'Korlátozott mobilitású háztartások', why: 'Az evakuáció tovább tart, ezért ezeket a háztartásokat kell először riasztani.' },
      ],
      adaptation: [
        { name: 'Árvízi riasztásokkal lefedett lakosság', why: 'Nyomon követi magának a korai előrejelzési rendszernek a lefedettségét.' },
        { name: 'Begyakorolt árvízi tervvel rendelkező háztartások', why: 'Méri, hogy a lefedettség valóban felkészültséggé válik-e.' },
      ],
    },
    actions: [
      { name: 'Vízmércehálózat korszerűsítése', type: 'Monitoring' },
      { name: 'Mobilriasztás-regisztrációs kampány', type: 'Korai előrejelzés' },
      { name: 'Árvízi tervről szóló háztartási tájékoztatás', type: 'Felkészültség' },
    ],
    results: [
      { label: 'Riasztásokkal lefedett lakosság' },
      { label: 'Árvízi tervvel rendelkező háztartások' },
      { label: 'Átlagos figyelmeztetési idő' },
    ],
    insight: {
      text: 'A mobilriasztásra regisztrált háztartásoknál körülbelül háromszor nagyobb volt a valószínűsége, hogy árvízi tervet is készítettek; a két intézkedés inkább egymást erősítette, mint hogy külön-külön valósult volna meg.',
      uncertainty:
        'A figyelmeztetési idők a vízmérce-riasztási rendszer naplóiból származnak; a háztartások tényleges reakcióidejét nem tesztelték függetlenül terepen.',
    },
    related: [
      { action: 'Vízmércehálózat + mobilriasztás', outcomeLabel: 'Riasztási lefedettség' },
      { action: 'Csak háztartási tájékoztatás', outcomeLabel: 'Tervvel rendelkező háztartások' },
      { action: 'Mércék + tájékoztatás kombinálva', outcomeLabel: 'Figyelmeztetési idő' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Aktív helyreállítás alatt álló ártér',
    baselineNote: 'Velencei-alföld, 2024',
    intro:
      'Évtizedes gátépítés vágta el a Velencei-alföld nagy részét történelmi ártereitől, megszüntetve azt a természetes visszatartást, amely korábban tompította az árvízcsúcsokat, mielőtt azok elérték a lejjebb fekvő városi területeket.',
    ingredients: {
      hazard: [
        { name: 'Folyó csúcsvízhozama', why: 'Az a vízhozam, amelyet a gátaknak és az ártereknek együtt kell befogadniuk.' },
        { name: 'Árvízgyakoriság', why: 'A gyakoribb csúcsok lerövidítik a helyreállítás és a haszon közötti időt.' },
      ],
      exposure: [
        { name: 'Kitett lakosság lejjebb', why: 'Az a lakosság, amelyet a feljebb végzett helyreállítás végül védeni hivatott.' },
        { name: 'Elvágott történelmi ártér', why: 'Meghatározza, mennyi visszatartó kapacitás állítható még helyre.' },
      ],
      vulnerability: [
        { name: 'Gátak kora és állapota', why: 'A régebbi, romló állapotú gátak kevésbé megbízhatók egy szélsőséges esemény idején.' },
        { name: 'Puffervizes élőhelyek elvesztése', why: 'Megmagyarázza, miért érik el az árvízcsúcsok ma gyorsabban a lejjebb fekvő területeket, mint korábban.' },
      ],
      adaptation: [
        { name: 'Újra összekapcsolt ártér', why: 'Közvetlen mérőszáma a helyreállított természetes visszatartó kapacitásnak.' },
        { name: 'Csúcsvízhozam-csökkentés', why: 'Az az eredmény, amelyet a helyreállításnak ténylegesen el kell érnie lejjebb.' },
      ],
    },
    actions: [
      { name: 'Gátvisszahúzás, felső Adige mellékfolyó', type: 'Természet-alapú megoldás' },
      { name: 'Vizes élőhely-összekapcsolási kísérleti projekt', type: 'Természet-alapú megoldás' },
      { name: 'Ártéri földterület-vásárlás', type: 'Területhasználat' },
    ],
    results: [
      { label: 'Újra összekapcsolt ártér' },
      { label: 'Csúcsvízhozam-csökkentés' },
      { label: 'Árvízkár lejjebb (relatív)' },
    ],
    insight: {
      text: 'A csúcsvízhozam-csökkentés csak a második helyreállítási helyszín üzembe helyezése után vált mérhetővé; egyetlen újra összekapcsolt szakasz nem volt elegendő ahhoz, hogy lejjebb látható hatást fejtsen ki.',
      uncertainty:
        'A csökkenés két mért esemény alapján validált hidraulikai szimuláción alapul; nagyon szélsőséges árvíz esetén még nem tesztelték.',
    },
    related: [
      { action: 'Ártér-helyreállítás', outcomeLabel: 'Kitett lakosság' },
      { action: 'Vizes élőhely-összekapcsolás', outcomeLabel: 'Csúcsvízhozam-csökkentés' },
      { action: 'Irányított ártér-felvásárlás', outcomeLabel: 'Újra összekapcsolt ártér' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Tervezett kapacitás felett üzemelő elvezetőhálózat',
    baselineNote: 'Vallon városközpontok, 2024',
    intro:
      'A Vallon régió régebbi városközpontjainak csapadékvíz-hálózatait olyan csapadékintenzitásra tervezték, amelyet ma rendszeresen meghaladnak a rövid, intenzív nyári viharok, ami villámárvizeket okoz még ott is, ahol a folyószintek mélyen a partok alatt maradnak.',
    ingredients: {
      hazard: [
        { name: 'Rövid távú csapadékintenzitás', why: 'Pontosan az a veszély, amelyre a városi elvezető kapacitást tervezték.' },
        { name: 'Egyesített csatornatúlfolyás-gyakoriság', why: 'Közvetlen jel arra, hogy a jelenlegi hálózati kapacitást túllépték.' },
      ],
      exposure: [
        { name: 'Lakosság villámárvíz-zónában', why: 'Kockázatnak kitett lakosok még ott is, ahol a folyami árvíztérképek nem mutatnak kitettséget.' },
        { name: 'Kitett földalatti infrastruktúra', why: 'Közlekedési és közművi hálózatok, amelyek különösen sérülékenyek a villámárvizekkel szemben.' },
      ],
      vulnerability: [
        { name: 'Kapacitás felett üzemelő hálózati szakaszok', why: 'Pontosan azonosítja, hol a legsürgetőbbek a korszerűsítések.' },
        { name: 'Vízzáró felületek aránya', why: 'Meghatározza, mennyi csapadék éri el ténylegesen az elvezetőhálózatot.' },
      ],
      adaptation: [
        { name: 'Korszerűsített hálózat hossza', why: 'Nyomon követi az elvezetőhálózat közvetlen kapacitásbővítését.' },
        { name: 'Természet-alapú csapadékvíz-gazdálkodás lefedettsége', why: 'Méri a kiegészítő, természet-alapú utat ugyanahhoz az eredményhez.' },
      ],
    },
    actions: [
      { name: 'Csatornahálózat kapacitásbővítése', type: 'Infrastruktúra' },
      { name: 'Felújítás természet-alapú csapadékvíz-gazdálkodással', type: 'Természet-alapú megoldás' },
      { name: 'Valós idejű hálózatmonitorozás', type: 'Monitoring' },
    ],
    results: [
      { label: 'Tervezett kapacitás felett üzemelő hálózat' },
      { label: 'Természet-alapú gazdálkodás lefedettsége' },
      { label: 'Villámárvíz-esetek évente' },
    ],
    insight: {
      text: 'Az esetszám csökkenése volt a legnagyobb azokban a vízgyűjtőkben, amelyek a kapacitásbővítést természet-alapú felújításokkal kombinálták; önmagában a kapacitásbővítés lassította az esetek növekedését, de eddig nem fordította meg.',
      uncertainty: 'Az esetszámok önkormányzati jelentésekből származnak, amelyek valószínűleg alábecsülik a kisebb, nem jelentett villámárvizeket.',
    },
    related: [
      { action: 'Természet-alapú felújítási program', outcomeLabel: 'Villámárvíz-esetek' },
      { action: 'Hálózati kapacitásbővítés', outcomeLabel: 'Kapacitás felett üzemelő hálózat' },
      { action: 'Kombinált kapacitásbővítés', outcomeLabel: 'Villámárvíz-esetek' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: '35°C fölötti napok száma évente',
    baselineNote: 'Athéni nagyvárosi térség, 2015-2024 átlag',
    intro:
      'A 35°C fölötti nyári napok száma az athéni medencében szinte megkétszereződött a 90-es évek óta, a legkevesebb lombkoronaborítással és legtöbb betonfelülettel rendelkező városrészekben koncentrálódva.',
    ingredients: {
      hazard: [
        { name: 'Hőhullám-gyakoriság', why: 'Megszámolja a helyi küszöb feletti egymást követő hőségepizódokat.' },
        { name: 'Maximumhőmérséklet-anomália', why: 'Méri, mennyivel térnek el ma a hőmérsékleti szélsőségek a történelmi referenciaértéktől.' },
      ],
      exposure: [
        { name: 'Lakosság a városi hősziget területén', why: 'Azonosítja a legmelegebb beépített városrészek lakosait.' },
        { name: 'Kitett kültéri munkavállalók', why: 'A foglalkozási hőkitettséget külön kockázatként jelöli.' },
      ],
      vulnerability: [
        { name: 'Idősebb lakosság aránya', why: 'Az életkor a hővel összefüggő halálozási kockázat legerősebb előrejelzője.' },
        { name: 'Zöldterület lakosonként', why: 'Az alacsony lombkoronaborítás és a kevés park megszünteti a városrész fő passzív hűtését.' },
      ],
      adaptation: [
        { name: 'Lombkoronaborítás lefedettsége', why: 'Nyomon követi a leghatékonyabb városi hűtési beavatkozást.' },
        { name: 'Hűvös tetők/felületek lefedettsége', why: 'Méri a reflektív felületű felújítások elterjedését.' },
      ],
    },
    actions: [
      { name: 'Városi fatelepítési program', type: 'Természet-alapú megoldás' },
      { name: 'Hűvös felület kísérleti projekt, 6 városrész', type: 'Infrastruktúra' },
      { name: 'Zöldtető-támogatási program', type: 'Közpolitika' },
      { name: 'Zsebparkhálózat', type: 'Természet-alapú megoldás' },
    ],
    results: [
      { label: 'Felszíni hőmérséklet, legmelegebb városrészek' },
      { label: 'Lombkoronaborítás lefedettsége' },
      { label: 'Lakosság erős városi hőszigetben' },
    ],
    insight: {
      text: 'A fatelepítést hűvös felületekkel kombináló városrészek a felszíni hőmérséklet nagyjából kétszeres csökkenését mutatták a csak fatelepítéshez képest. Az előnyök akkor koncentrálódnak, amikor a lombkorona eléri az érettségi küszöböt, jellemzően a második nyár után.',
      uncertainty:
        'A felszíni hőmérséklet 100 m-es felbontású hőműholdas képekből származik; a városrész-átlagok elrejthetik a blokkok közötti eltéréseket.',
    },
    related: [
      { action: 'Hűvös felület kísérleti projekt', outcomeLabel: 'Felszíni hőmérséklet' },
      { action: 'Csak fatelepítés', outcomeLabel: 'Lombkoronaborítás' },
      { action: 'Zöldtetők és zsebparkok', outcomeLabel: 'Lakosság hősziget területén' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Hőséggel összefüggő sürgősségi hívások hőhullámonként',
    baselineNote: 'Puglia régió, 2022-2024 átlag',
    intro:
      'A Pugliában a hőséggel összefüggő kórházi felvételek meredeken emelkednek a többnapos hőhullámok alatt, koncentrálódva a 75 év feletti, egyedül élő lakosok körében.',
    ingredients: {
      hazard: [
        { name: 'Hőhullám időtartama', why: 'Az egészségügyi kockázat minden újabb egymást követő forró nappal halmozódik.' },
        { name: 'Minimum éjszakai hőmérséklet', why: 'Az éjszakai lehűlés hiánya erősebb halálozási tényező, mint a nappali csúcsok.' },
      ],
      exposure: [
        { name: 'Otthoni légkondicionálás nélküli lakosság', why: 'A légkondicionálás nélküli háztartások teljes egészében átélik a hőhullámot beltérben is.' },
        { name: 'Egyedül élő, 75 éves és idősebb lakosok', why: 'Az izoláció késlelteti a hőséggel összefüggő vészhelyzetek felfedezését.' },
      ],
      vulnerability: [
        { name: 'Krónikus betegségek előfordulása', why: 'A szív- és érrendszeri, valamint légúti betegségek jelentősen növelik a hőséggel összefüggő halálozási kockázatot.' },
        { name: 'Hűtőközpontokhoz való hozzáférés', why: 'A megteendő távolság határozza meg, hogy a veszélyeztetett lakosok elérik-e az enyhülés helyszínét.' },
      ],
      adaptation: [
        { name: 'Hőhullám-riasztásokkal lefedett lakosság', why: 'Méri a korai előrejelzési rendszer elérését.' },
        { name: 'Regisztrált sérülékeny lakosok', why: 'Nyomon követi az ellenőrző látogatásokat kiváltó nyilvántartásba vételi regisztert.' },
      ],
    },
    actions: [
      { name: 'Regionális hőségügyi egészségügyi riasztórendszer', type: 'Korai előrejelzés' },
      { name: 'Sérülékeny lakosok nyilvántartása és látogatások', type: 'Szociális szolgáltatás' },
      { name: 'Hűtőközpont-hálózat bővítése', type: 'Infrastruktúra' },
    ],
    results: [
      { label: 'Hőséggel összefüggő sürgősségi hívások' },
      { label: 'Regisztrált sérülékeny lakosok' },
      { label: 'Hűtőközpont-látogatottság' },
    ],
    insight: {
      text: 'A sürgősségi hívások leginkább azokban a városrészekben csökkentek, ahol a látogatói nyilvántartás az első hűtőközpont megnyitása előtt indult el; a személyes nyomon követés ugyanolyan fontosnak tűnik, mint a fizikai infrastruktúra.',
      uncertainty: 'A sürgősségi hívási adatok a hőséggel összefüggő megbetegedések közvetett mutatói; alábecsülik azokat a lakosokat, akik nem kérnek segítséget.',
    },
    related: [
      { action: 'Nyilvántartás és ellenőrző látogatások', outcomeLabel: 'Sürgősségi hívások' },
      { action: 'Hűtőközpont-bővítés', outcomeLabel: 'Látogatottság' },
      { action: 'Csak riasztórendszer', outcomeLabel: 'Riasztási lefedettség' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Lakások 30°C feletti beltéri hőmérséklettel csúcsnapokon',
    baselineNote: '1990 előtti lakásállomány, Andalúzia',
    intro:
      'Andalúzia lakásállományának nagy része a hőtechnikai építési szabványok előtti időszakból származik. Nagyon meleg napokon a régebbi épületek beltéri hőmérséklete rendszeresen meghaladja az idős lakosok számára biztonságosnak tartott szintet.',
    ingredients: {
      hazard: [
        { name: 'Csúcs beltéri hőmérséklet', why: 'A lakosokat ténylegesen érő kitettség, a kültéri méréstől függetlenül.' },
        { name: 'Hőhullám-gyakoriság', why: 'A gyakoribb események kevesebb időt hagynak a felújítási intézkedések megtérülésére.' },
      ],
      exposure: [
        { name: '1990 előtti lakások', why: 'Azonosítja a hőtechnikai szabványok létezése előtt épült állományt.' },
        { name: 'Szigetelés nélküli háztartások', why: 'Közvetlen mutatója a felújítási igénynek.' },
      ],
      vulnerability: [
        { name: 'Alacsony jövedelmű tulajdonosok aránya', why: 'A felújítási költség a legnagyobb akadály a legsérülékenyebb háztartások számára.' },
        { name: 'Legfelső emeleti vagy rosszul szellőző lakások', why: 'Az épületen belüli elhelyezkedés a jövedelemtől függetlenül súlyosbítja a hőkockázatot.' },
      ],
      adaptation: [
        { name: 'Felújított lakások', why: 'Nyomon követi a szigetelés, az árnyékolás és a szellőzési fejlesztések elterjedését.' },
        { name: 'Az új hőtechnikai szabványnak megfelelő épületek', why: 'Méri a felülvizsgált regionális építési szabványnak való megfelelést.' },
      ],
    },
    actions: [
      { name: 'Regionális felújítási támogatás', type: 'Közpolitika' },
      { name: 'Új hőtechnikai építési szabvány', type: 'Szabályozás' },
      { name: 'Külső árnyékolású felújítási kísérleti projekt', type: 'Infrastruktúra' },
    ],
    results: [
      { label: 'Lakások 30°C felett beltérben' },
      { label: 'Felújított lakások' },
      { label: 'Az új szabványnak megfelelő épületek' },
    ],
    insight: {
      text: 'A támogatás igénybevétele azok között koncentrálódott, akik már közel voltak a jövedelmi küszöbhöz; a legszegényebb háztartások, gyakran bérlők, eddig a legkevésbé profitáltak belőle.',
      uncertainty:
        'A beltéri hőmérsékleti adatok 1200 szenzorral felszerelt lakás mintájából származnak, nem a teljes állományból, és nem feltétlenül érvényesek általánosan a vidéki lakhatásra.',
    },
    related: [
      { action: 'Felújítási támogatás', outcomeLabel: 'Felújított lakások' },
      { action: 'Árnyékolási kísérleti projekt', outcomeLabel: 'Csúcs beltéri hőmérséklet' },
      { action: 'Új építési szabvány', outcomeLabel: 'Az új szabványnak megfelelő épületek' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Vízhálózati veszteségi arány',
    baselineNote: 'Thesszáliai regionális vízszolgáltató, 2023',
    intro:
      'A thesszáliai elosztóhálózatban a kezelt víz csaknem egyharmada elvész, mielőtt elérné a felhasználókat, éppen amikor a kereslet meredeken nő a száraz években, és a víztározó szintjei csökkennek.',
    ingredients: {
      hazard: [
        { name: 'Szabványosított csapadékindex', why: 'A csapadék normálistól való eltérésének standard mértéke.' },
        { name: 'Víztározó-készletszint', why: 'Közvetlen mutató a fogyasztáskorlátozás előtti fennmaradó tartalékra.' },
      ],
      exposure: [
        { name: 'Fogyasztáskorlátozás alatt álló lakosság', why: 'Megszámolja az aktív korlátozásnak alávetett lakosokat.' },
        { name: 'Önkormányzati kereslet', why: 'Meghatározza azt az alapot, amelyet a hatékonysági intézkedéseknek csökkenteniük kell.' },
      ],
      vulnerability: [
        { name: 'Egyetlen forrástól függő önkormányzatok', why: 'A tartalékforrás nélküli önkormányzatoknak nincs tartaléka, ha a fő forrás cserben hagyja őket.' },
        { name: 'Hálózat kora', why: 'A régebbi csővezeték-hálózatok több vizet veszítenek szivárgás révén.' },
      ],
      adaptation: [
        { name: 'Hálózati veszteségi arány', why: 'Nyomon követi a csapon való megérkezés előtt szivárgás révén elveszett, nem számlázott vizet.' },
        { name: 'Okos vízmérő lefedettség', why: 'Lehetővé teszi a szivárgásészlelést és a keresletalapú árazást.' },
      ],
    },
    actions: [
      { name: 'Szivárgásészlelés és csővezeték-csere', type: 'Infrastruktúra' },
      { name: 'Okos vízmérők telepítése', type: 'Infrastruktúra' },
      { name: 'Progresszív árazás aszály idején', type: 'Közpolitika' },
    ],
    results: [
      { label: 'Hálózati veszteségi arány' },
      { label: 'Okos vízmérő lefedettség' },
      { label: 'Szezonális csúcskereslet' },
    ],
    insight: {
      text: 'A veszteségcsökkenés megelőzte a keresletcsökkenést; a csővezeték-csere gyorsabb eredményeket hozott, mint az árreform, amely most van az első teljes szezonjában.',
      uncertainty: 'A keresleti adatok nincsenek időjárás szerint kiigazítva; a csökkenés egy része tükrözheti a 2023-as enyhébb évet, nem magát az árreformot.',
    },
    related: [
      { action: 'Okos vízmérők telepítése', outcomeLabel: 'Hálózati veszteségi arány' },
      { action: 'Csak csővezeték-csere', outcomeLabel: 'Hálózati veszteségi arány' },
      { action: 'Progresszív árazás aszály idején', outcomeLabel: 'Szezonális csúcskereslet' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Öntözött terület deficites öntözéssel',
    baselineNote: 'Alentejo, 2024-es termesztési szezon',
    intro:
      'Az alentejói gazdaságok erősen függnek a víztározókból történő öntözéstől, amelyek az elmúlt öt évből háromban a kapacitás 40%-a alá csökkentek, ami a megművelt terület egyre nagyobb hányadán kényszerítve ki deficites öntözést.',
    ingredients: {
      hazard: [
        { name: 'Egymást követő száraz hónapok', why: 'A mezőgazdasági vízstressz az időtartammal halmozódik, nemcsak a csapadékhiánnyal.' },
        { name: 'Talajnedvesség-hiány', why: 'Közvetlenebb kapcsolat a terménystresszel, mint önmagában a csapadékhiány.' },
      ],
      exposure: [
        { name: 'Öntözött terület', why: 'Meghatározza az adagolás korlátozása esetén kockázatnak kitett területet.' },
        { name: 'Egyetlen forrástól függő gazdaságok', why: 'Koncentrálja a kockázatot, ha ez a forrás korlátozásra kerül.' },
      ],
      vulnerability: [
        { name: 'Kisgazdaságok aránya', why: 'A kisgazdaságoknak kevesebb tőkéjük van hatékonysági intézkedésekbe fektetni.' },
        { name: 'Vízigényes termények aránya', why: 'A terményösszetétel határozza meg a termelés kitettségét az adagolási korlátozásoknak.' },
      ],
      adaptation: [
        { name: 'Csepegtető öntözés lefedettsége', why: 'A mezőgazdasági vízigény csökkentésének fő eszköze a hozamcsökkenés nélkül.' },
        { name: 'Aszálytűrő fajták bevezetése', why: 'Közvetlenül csökkenti a hozam érzékenységét a vízstresszre.' },
      ],
    },
    actions: [
      { name: 'Csepegtető öntözésre való áttérés támogatása', type: 'Közpolitika' },
      { name: 'Aszálytűrő fajták kísérletei', type: 'Mezőgazdaság' },
      { name: 'Talajnedvesség-érzékelő hálózat', type: 'Monitoring' },
    ],
    results: [
      { label: 'Vízfogyasztás hektáronként' },
      { label: 'Csepegtető öntözés lefedettsége' },
      { label: 'Hozamváltozékonyság száraz években' },
    ],
    insight: {
      text: 'Azok a gazdaságok, amelyek az aszálytűrő fajták bevezetése előtt tértek át csepegtető öntözésre, érték el a legnagyobb kombinált vízmegtakarítást; a két intézkedés inkább erősíteni látszik egymást, mint helyettesíteni.',
      uncertainty: 'A hozamváltozékonyságot a támogatási programban regisztrált 280 gazdaság mintájából becslik, amely nem feltétlenül reprezentatív a nem résztvevő gazdaságokra.',
    },
    related: [
      { action: 'Áttérés csepegtető öntözésre', outcomeLabel: 'Vízfogyasztás hektáronként' },
      { action: 'Aszálytűrő fajták', outcomeLabel: 'Hozamváltozékonyság' },
      { action: 'Talajnedvesség-monitorozás', outcomeLabel: 'Vízfogyasztás hektáronként' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Újrahasznosított tisztított szennyvíz',
    baselineNote: 'Murcia régió, 2024, túlnyomórészt öntözésre',
    intro:
      'Murcia már most is több tisztított szennyvizet hasznosít újra, mint Európa nagy része, de az újrahasznosítási kapacitás elérte a plafont, mivel a kereslet gyorsabban nő, mint ahogy a tisztítóüzemek bővíthetők.',
    ingredients: {
      hazard: [
        { name: 'Többéves csapadékhiány', why: 'Meghatározza a nem hagyományos forrásokra nehezedő nyomást.' },
        { name: 'Víztározó-beáramlási trend', why: 'A csökkenő trend jelzi, hogy az újrahasznosításnak a kereslet egyre nagyobb részét kell fedeznie.' },
      ],
      exposure: [
        { name: 'Újrahasznosított vízzel fedezett kereslet', why: 'Megmutatja, mennyire függ már a jelenlegi ellátás az újrahasznosítástól.' },
        { name: 'Újrahasznosított vizet használó mezőgazdasági felhasználók', why: 'A függőség koncentrálódása az öntözési felhasználók körében.' },
      ],
      vulnerability: [
        { name: 'Tisztítóüzemi kapacitástartalék', why: 'A kis tartalék azt jelenti, hogy az újrahasznosítási kapacitás nem tudja befogadni a kereslet további növekedését.' },
        { name: 'Sótalanítási költségkitettség', why: 'A fő tartalékforrás egyben a legdrágább és legenergiaigényesebb is.' },
      ],
      adaptation: [
        { name: 'Újrahasznosított tisztított szennyvíz', why: 'Közvetlen mérőszáma az édesvízigényt helyettesítő nem hagyományos ellátásnak.' },
        { name: 'Újrahasznosítási infrastruktúra kapacitása', why: 'Nyomon követi, hogy a tisztítási kapacitás lépést tart-e a kereslettel.' },
      ],
    },
    actions: [
      { name: 'Harmadlagos tisztítóüzem bővítése', type: 'Infrastruktúra' },
      { name: 'Újrahasznosított víz elosztóhálózata', type: 'Infrastruktúra' },
      { name: 'Mezőgazdasági újrahasznosítási ösztönző', type: 'Közpolitika' },
    ],
    results: [
      { label: 'Újrahasznosított tisztított szennyvíz' },
      { label: 'Kompenzált édesvízigény' },
      { label: 'Tisztítási kapacitástartalék' },
    ],
    insight: {
      text: 'Az újrahasznosított mennyiségek tovább nőnek, de a csökkenő kapacitástartalék az, amit figyelni kell; további tisztítóüzem-bővítés nélkül az újrahasznosítás növekedésének két-három szezonon belül meg kellene állnia.',
      uncertainty: 'A kapacitástartalékot az üzemeltetők által jelentett adatok alapján modellezik, és 2023 óta nem volt függetlenül auditálva.',
    },
    related: [
      { action: 'Újrahasznosítási hálózat bővítése', outcomeLabel: 'Újrahasznosított szennyvíz' },
      { action: 'Tisztítóüzem-bővítés', outcomeLabel: 'Kapacitástartalék' },
      { action: 'Mezőgazdasági újrahasznosítási ösztönző', outcomeLabel: 'Kompenzált édesvízigény' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Folyamatos monokultúrában lévő megművelt terület',
    baselineNote: 'Velencei-alföld, 2024',
    intro:
      'A Velencei-alföld megművelt területének csaknem fele folyamatos kukoricavetésforgóban marad, olyan rendszerben, amely egyre inkább ki van téve mind a hőstressznek, mind a nyári vízstressznek ugyanabban az évben.',
    ingredients: {
      hazard: [
        { name: 'Hőstresszes napok a termesztési szezonban', why: 'Közvetlenül hozamveszteséget okoz a hőérzékeny terményeknél.' },
        { name: 'Nyári csapadékhiány', why: 'Súlyosbítja a hőstresszt ugyanabban a kritikus növekedési időszakban.' },
      ],
      exposure: [
        { name: 'Terület monokultúrás vetésforgóban', why: 'A koncentrált terményválasztás koncentrálja az éghajlati kockázatot.' },
        { name: 'Egyetlen terménytől függő mezőgazdasági jövedelem', why: 'A pénzügyi kitettség tükrözi az agronómiai kitettséget.' },
      ],
      vulnerability: [
        { name: 'Kisgazdaságok aránya', why: 'A kisgazdaságoknak kisebb kapacitásuk van a diverzifikációs átállás költségeinek viselésére.' },
        { name: 'Piaci hozzáférés más terményekhez', why: 'A diverzifikáció csak akkor éri meg, ha van vevő az új terményre.' },
      ],
      adaptation: [
        { name: 'Terület diverzifikált vetésforgóban', why: 'Nyomon követi a kulcsfontosságú alkalmazkodási gyakorlat elterjedését.' },
        { name: 'Gazdaságok második jövedelmi terménnyel', why: 'Közvetlenebb mérőszáma az elért kockázatcsökkenésnek, mint önmagában a terület.' },
      ],
    },
    actions: [
      { name: 'Diverzifikációs tanácsadási szolgáltatás', type: 'Tanácsadás' },
      { name: 'Piacfejlesztés más terményekhez', type: 'Piac' },
      { name: 'Átmeneti diverzifikációs támogatások', type: 'Közpolitika' },
    ],
    results: [
      { label: 'Terület diverzifikált vetésforgóban' },
      { label: 'Gazdaságok második jövedelmi terménnyel' },
      { label: 'Hozamveszteség hőstresszes években' },
    ],
    insight: {
      text: 'A tanácsadással diverzifikált gazdaságok a hozamstabilitásban körülbelül kétszeres javulást értek el a csak támogatást kapó gazdaságokhoz képest; az agronómiai tanácsadáshoz való hozzáférés fontosabbnak tűnik, mint a támogatás összege.',
      uncertainty: 'A hozamveszteség-adatok egy kis, diverzifikált gazdaságokból álló mintát hasonlítanak össze regionális átlagokkal, megfelelő kontrollcsoport nélkül.',
    },
    related: [
      { action: 'Csak tanácsadási szolgáltatás', outcomeLabel: 'Terület diverzifikált vetésforgóban' },
      { action: 'Piacfejlesztés', outcomeLabel: 'Második jövedelmi termény' },
      { action: 'Átmeneti támogatások', outcomeLabel: 'Hozamveszteség hőstresszes években' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Takarónövényekkel megművelt terület',
    baselineNote: 'Vallónia, 2024',
    intro:
      'A talaj szervesanyag-tartalma az elmúlt évtizedekben csökkent a vallon mezőgazdasági terület nagy részén, csökkentve a talaj vízvisszatartó képességét mind a száraz időszakokban, mind a heves esőzések alatt.',
    ingredients: {
      hazard: [
        { name: 'Csapadékintenzitás-index', why: 'Meghatározza, mennyi vizet kell a talajnak rövid időablakban befogadnia.' },
        { name: 'Egymást követő száraz napok', why: 'Meghatározza a talaj vízvisszatartási kihívásának száraz összetevőjét.' },
      ],
      exposure: [
        { name: 'Károsodott talajszerkezetű megművelt terület', why: 'Azonosítja a mindkét szélsőséget legkevésbé tompítani képes talajt.' },
        { name: 'Erózióra hajlamos megművelt lejtők', why: 'Súlyosbítja a vízvisszatartás elvesztését a termőtalaj elvesztésével.' },
      ],
      vulnerability: [
        { name: 'Talaj szervesanyag-tartalma, legsérülékenyebb gazdaságok', why: 'A legszegényebb talajból induló gazdaságok halmozzák a kockázatot leggyorsabban.' },
        { name: 'Folyamatos szántás aránya', why: 'A szántás a tartós talajdegradáció fő hajtóereje.' },
      ],
      adaptation: [
        { name: 'Takarónövény-lefedettség', why: 'Nyomon követi a talaj vízvisszatartó képességének helyreállításához legközvetlenebbül kapcsolódó gyakorlatot.' },
        { name: 'Csökkentett vagy nulla szántású terület', why: 'Méri a kiegészítő talajgazdálkodási gyakorlat elterjedését.' },
      ],
    },
    actions: [
      { name: 'Takarónövény-támogatás', type: 'Közpolitika' },
      { name: 'Támogatás a szántás nélküli gazdálkodásra való áttéréshez', type: 'Közpolitika' },
      { name: 'Talajmonitorozó hálózat', type: 'Monitoring' },
    ],
    results: [
      { label: 'Takarónövényekkel megművelt terület' },
      { label: 'Talaj szervesanyag-tartalma, monitorozott gazdaságok' },
      { label: 'Felszíni lefolyás heves esőzések után' },
    ],
    insight: {
      text: 'A felszíni lefolyás csökkenése csak a takarónövény bevezetése utáni harmadik szezonban vált mérhetővé, amikor a szervesanyag láthatóan helyreállt; az előny körülbelül kétéves késéssel követi a gyakorlatváltást.',
      uncertainty: 'A talaj szervesanyag-tartalmát évente mintavételezik egy 400 gazdaságból álló monitoring mintán; a regionális átlagokat ebből a mintából extrapolálják.',
    },
    related: [
      { action: 'Takarónövény-támogatás', outcomeLabel: 'Takarónövény-lefedettség' },
      { action: 'Áttérés szántás nélküli gazdálkodásra', outcomeLabel: 'Felszíni lefolyás heves esőzések után' },
      { action: 'Talajmonitorozó hálózat', outcomeLabel: 'Talaj szervesanyag-tartalma' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Éghajlat-indexált biztosítással fedezett gazdaságok',
    baselineNote: 'Puglia, 2024',
    intro:
      'Az éghajlat-indexált terménybiztosítás kötési aránya Pugliában alacsony marad, annak ellenére, hogy nő a kitettség mind az aszálynak, mind a késői fagyoknak, ami sok gazdaságot pénzügyileg kiszolgáltatottá tesz egyetlen rossz szezonnak.',
    ingredients: {
      hazard: [
        { name: 'Szezonális előrejelzések megbízhatósága', why: 'Meghatározza, mennyi előjelzési időt tud ténylegesen nyújtani a korai előrejelzés.' },
        { name: 'Kombinált hő- és aszályepizódok gyakorisága', why: 'Pontosan az a kockázatkombináció, amelyre a biztosítási termékeket árazzák.' },
      ],
      exposure: [
        { name: 'Biztosítás nélküli megművelt terület', why: 'Közvetlen mérőszáma a rossz szezonnak való pénzügyi kitettségnek.' },
        { name: 'Előrejelzési előfizetés nélküli gazdaságok', why: 'Azonosítja a korai előrejelzési információs körön kívül eső gazdaságokat.' },
      ],
      vulnerability: [
        { name: 'Gazdaságok adósság-jövedelem aránya', why: 'Meghatározza, mennyire veszélyeztetheti egyetlen rossz szezon a gazdaság életképességét.' },
        { name: 'Kisgazdaságok aránya', why: 'A kisgazdaságok általában a legkevésbé képesek megtakarításokon keresztül önbiztosítani magukat.' },
      ],
      adaptation: [
        { name: 'Biztosítási kötési arány', why: 'Nyomon követi a fő pénzügyi ellenálló képességi eszköz elterjedését.' },
        { name: 'Szezonális előrejelzések előfizetői', why: 'Méri a korai előrejelzési tanácsadási szolgáltatás elérését.' },
      ],
    },
    actions: [
      { name: 'Éghajlat-indexált biztosítás támogatása', type: 'Közpolitika' },
      { name: 'Szezonális előrejelzési tanácsadási szolgáltatás', type: 'Korai előrejelzés' },
      { name: 'Szövetkezeti tájékoztató program', type: 'Tanácsadás' },
    ],
    results: [
      { label: 'Biztosítási kötési arány' },
      { label: 'Előrejelzési előfizetők' },
      { label: 'Biztosítás nélküli megművelt terület' },
    ],
    insight: {
      text: 'A kötési arány gyorsabban nőtt a szövetkezeteken keresztüli tájékoztatás révén, mint magától a támogatástól; a gazdálkodók hajlamosabbak voltak biztosítást kötni, miután hallottak egy kártérítést kapott szomszédról.',
      uncertainty: 'A kötési adatokat a biztosítók önállóan jelentik; a régiók közötti összehasonlításokat tájékoztató jellegűnek, nem pontosnak kell tekinteni.',
    },
    related: [
      { action: 'Előrejelzési tanácsadási szolgáltatás', outcomeLabel: 'Előrejelzési előfizetők' },
      { action: 'Tájékoztatás szövetkezeteken keresztül', outcomeLabel: 'Biztosítási kötési arány' },
      { action: 'Csak biztosítási támogatás', outcomeLabel: 'Biztosítási kötési arány' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Magas tüzelőanyag-terhelésű erdőterület',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'A legeltetés és az erdőgazdálkodás évtizedes visszaszorulása sűrű, összefüggő tüzelőanyag-terhelést hagyott hátra Provence kiterjedt erdőterületein, ami lehetővé teszi, hogy a tüzek gyorsabban terjedjenek és intenzívebben égjenek.',
    ingredients: {
      hazard: [
        { name: 'Meteorológiai tűzveszély-index', why: 'A hőmérsékletet, a páratartalmat és a szelet napi szabványos tűzveszély-mértékké egyesíti.' },
        { name: 'Tüzelőanyag-nedvességtartalom', why: 'Közvetlen fizikai tényezője annak, milyen könnyen gyullad be és terjed a tűz a növényzetben.' },
      ],
      exposure: [
        { name: 'Erdőterület az erdő-település határon', why: 'Ott, ahol a tüzelőanyag és a beépítés átfedi egymást, a tűz keletkezésének következményei a legnagyobbak.' },
        { name: 'Kezeletlen, magas tüzelőanyag-terhelésű terület', why: 'Meghatározza a fennmaradó tüzelőanyag-csökkentési feladat mértékét.' },
      ],
      vulnerability: [
        { name: 'Földelhagyási arány', why: 'Az elhagyott mezőgazdasági terület a tüzelőanyag-felhalmozódás fő hajtóereje.' },
        { name: 'Egyetlen megközelítési úttal rendelkező közösségek', why: 'A korlátozott menekülési útvonalak súlyosbítják a gyors tűz következményeit.' },
      ],
      adaptation: [
        { name: 'Tűzvédelmi sávhálózat hossza', why: 'Nyomon követi a tűzterjedés lassítására szolgáló fő fizikai intézkedést.' },
        { name: 'Irányított égetés/legeltetés területe', why: 'Méri az aktív tüzelőanyag-csökkentést a passzív sávokon túl.' },
      ],
    },
    actions: [
      { name: 'Tűzvédelmi sávhálózat bővítése', type: 'Terület-gazdálkodás' },
      { name: 'Irányított legeltetési program', type: 'Terület-gazdálkodás' },
      { name: 'Irányított égetési kísérleti projekt', type: 'Terület-gazdálkodás' },
    ],
    results: [
      { label: 'Magas tüzelőanyag-terhelésű erdőterület' },
      { label: 'Tűzvédelmi sávhálózat hossza' },
      { label: 'Irányított legeltetés területe' },
    ],
    insight: {
      text: 'Az irányított legeltetéssel kombinált tűzvédelmi sávok körülbelül 40%-kal gyorsabban csökkentették a tüzelőanyag-terhelést, mint önmagában a sávok, bár a legeltetési terület növekedése lassult, mivel a legelérhetőbb földterület már bevonásra került.',
      uncertainty: 'A tüzelőanyag-terhelést periodikus, körülbelül kétévente végzett LiDAR-méréssel becsülik; az éves alakulást a mérési dátumok között interpolálják.',
    },
    related: [
      { action: 'Irányított égetési program', outcomeLabel: 'Magas tüzelőanyag-terhelésű terület' },
      { action: 'Tűzvédelmi sávok bővítése', outcomeLabel: 'Sávhálózat hossza' },
      { action: 'Irányított legeltetés', outcomeLabel: 'Irányított legeltetés területe' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Átlagos idő az első beavatkozásig',
    baselineNote: 'Magas kockázatú területek, Andalúzia, 2024',
    intro:
      'Az átlagos beavatkozási idő a magas kockázatú területeken jelentősen csökkent a műholdas és kamerás észlelőhálózat üzembe helyezése óta, bár a legtávolabbi erdőterületeken továbbra is fennmaradnak lefedettségi hiányok.',
    ingredients: {
      hazard: [
        { name: 'Meteorológiai tűzveszély-index', why: 'A magas veszélyű napok azok, amikor a gyors észlelés a legfontosabb.' },
        { name: 'Történelmi tűzgyújtási sűrűség', why: 'Azonosítja, hol van a legjobb várható megtérülése az észlelési befektetésnek.' },
      ],
      exposure: [
        { name: 'Kamerás lefedettség nélküli erdőterület', why: 'Az észlelési hiányosságok közvetlenül lassabb beavatkozásba torkollanak.' },
        { name: '20 percnél hosszabb beavatkozási idejű közösségek', why: 'Meghatározza a lassú első beavatkozásnak leginkább kitett lakosságot.' },
      ],
      vulnerability: [
        { name: 'Egyetlen megközelítési úttal rendelkező területek', why: 'Lassítja mind az észlelő csapatok érkezését, mind az evakuációt.' },
        { name: 'Önkéntesektől függő beavatkozási területek', why: 'A beavatkozási kapacitás alacsonyabb ott, ahol a szakmai csapatok távolabb vannak.' },
      ],
      adaptation: [
        { name: 'Észlelőhálózat lefedettsége', why: 'Nyomon követi az aktív felügyelet alatt álló magas kockázatú erdő arányát.' },
        { name: 'Átlagos idő az első beavatkozásig', why: 'Az az eredmény, amelyet az észlelési befektetésnek javítania kell.' },
      ],
    },
    actions: [
      { name: 'Műholdas és kamerás észlelőhálózat', type: 'Monitoring' },
      { name: 'További helikopterbázis gyors beavatkozáshoz', type: 'Beavatkozás' },
      { name: 'Önkéntes csapatok képzésének bővítése', type: 'Felkészültség' },
    ],
    results: [
      { label: 'Átlagos idő az első beavatkozásig' },
      { label: 'Észlelőhálózat lefedettsége' },
      { label: 'Kiégett terület tűzgyújtásonként' },
    ],
    insight: {
      text: 'A kiégett terület tűzgyújtásonként a legnagyobb mértékben azokon a területeken csökkent, ahol mind kamerás lefedettséget, mind közelebbi helikopterbázist kaptak; az önmagában álló észlelés gyorsabb közeli beavatkozási eszköz nélkül kisebb hatást mutatott.',
      uncertainty: 'A tűzgyújtásonkénti kiégett terület érzékeny az éves időjárási változékonyságra; a többéves simítás csökkenti, de nem szünteti meg ezt a zajt.',
    },
    related: [
      { action: 'Kamerás észlelőhálózat', outcomeLabel: 'Észlelési lefedettség' },
      { action: 'Helikopterbázis hozzáadása', outcomeLabel: 'Első beavatkozási idő' },
      { action: 'Önkéntes csapatok képzése', outcomeLabel: 'Kiégett terület tűzgyújtásonként' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Tisztított védőzónával rendelkező házak',
    baselineNote: 'Erdő-település határ, Attika',
    intro:
      'Az attikai erdő-település határon lévő házak többsége még mindig nem rendelkezik tisztított védőzónával, és sok közösség sosem gyakorolt be evakuációs útvonalat.',
    ingredients: {
      hazard: [
        { name: 'Meteorológiai tűzveszély-index', why: 'Meghatározza, milyen gyakran fordulnak elő azok a körülmények, amelyekre a közösségeknek fel kell készülniük.' },
        { name: 'Szikraterjedési távolság', why: 'Meghatározza, milyen messze marad kitéve egy ház a tűzfronttól.' },
      ],
      exposure: [
        { name: 'Házak az erdő-település határon', why: 'Az a lakosság, amelyet ez az alkalmazkodási eset konkrétan védeni hivatott.' },
        { name: 'Egyetlen evakuációs útvonallal rendelkező közösségek', why: 'Koncentrálja a következményeket, ha ez az útvonal blokkolódik.' },
      ],
      vulnerability: [
        { name: 'Tűzvédelmi terv nélküli háztartások', why: 'A terv hiánya a késleltetett evakuáció legerősebb előrejelzője.' },
        { name: 'Idősebb vagy kevésbé mozgékony lakosok', why: 'A lassabb evakuáció súlyosbítja a gyors tűz következményeit.' },
      ],
      adaptation: [
        { name: 'Védőzóna-megfelelőség', why: 'A fő ház-szintű intézkedés, amely csökkenti a szikra általi begyulladás kockázatát.' },
        { name: 'Begyakorolt evakuációs tervvel rendelkező háztartások', why: 'Nyomon követi a közösségi szintű felkészültséget, nem csak a fizikai zónát.' },
      ],
    },
    actions: [
      { name: 'Védőzóna-támogatási és -ellenőrzési program', type: 'Közpolitika' },
      { name: 'Közösségi evakuációs gyakorlatok', type: 'Felkészültség' },
      { name: 'Városrészi tűzügyi kapcsolattartói hálózat', type: 'Közösség' },
    ],
    results: [
      { label: 'Védőzóna-megfelelőség' },
      { label: 'Evakuációs tervvel rendelkező háztartások' },
      { label: 'Megsemmisült épületek eseményenként' },
    ],
    insight: {
      text: 'Az aktív tűzügyi kapcsolattartóval rendelkező városrészek körülbelül 50%-kal magasabb megfelelőségi arányt értek el, mint azok, amelyek csak a támogatási programra támaszkodtak; a megbízható helyi kapcsolat fontosabbnak tűnik, mint az ellenőrzési kötelezettség.',
      uncertainty:
        'A megsemmisült épületekre vonatkozó adatok kis számú, három szezon alatt bekövetkezett eseményből származnak, és érzékenyek arra, hogy ezek a tüzek pontosan hol keletkeztek.',
    },
    related: [
      { action: 'Tűzügyi kapcsolattartói hálózat', outcomeLabel: 'Védőzóna-megfelelőség' },
      { action: 'Evakuációs gyakorlatok', outcomeLabel: 'Tervvel rendelkező háztartások' },
      { action: 'Támogatási és ellenőrzési program', outcomeLabel: 'Megsemmisült épületek eseményenként' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Évi több mint egy méterrel visszahúzódó partvonal',
    baselineNote: 'Zélandi partvidék, 2024',
    intro:
      'Zéland nyílt partvidékének csaknem egyharmada évente egy méternél többet húzódik vissza, ami a partmenti infrastruktúra egyre nagyobb részét helyezi az évtizedekkel ezelőtt kijelölt eróziós pufferzónába.',
    ingredients: {
      hazard: [
        { name: 'Partvonal-visszahúzódási sebesség', why: 'Az eróziós veszély közvetlen fizikai mértéke.' },
        { name: 'Viharhullám-gyakoriság', why: 'A viharok a fokozatos eróziót hirtelen veszteséggé alakítják.' },
      ],
      exposure: [
        { name: 'Vagyon az eróziós pufferzónában', why: 'Az előrejelzett visszahúzódási zónában kockázatnak kitett vagyontárgyak és infrastruktúra.' },
        { name: 'Lakosság alacsonyan fekvő partmenti területeken', why: 'Az eróziónak és a tengeri elöntésnek egyaránt kitett lakosok.' },
      ],
      vulnerability: [
        { name: 'Egyetlen megközelítési úttól való függés', why: 'A partmenti közösségeknek gyakran korlátozott evakuációs és ellátási útvonalaik vannak.' },
        { name: 'Turizmustól függő helyi gazdaság', why: 'Az erózió veszélyezteti a strandok vonzerejét, amelytől a helyi gazdaság függ.' },
      ],
      adaptation: [
        { name: 'Homokpótlás mennyisége', why: 'A fő intézkedés, amelyet ezen a partvidéken az erózió ellensúlyozására használnak.' },
        { name: 'Irányított pufferzóna alatt álló partvonal', why: 'Nyomon követi a formális eróziókezelési tervvel rendelkező partvonal arányát.' },
      ],
    },
    actions: [
      { name: 'Homokpótlási program', type: 'Természet-alapú megoldás' },
      { name: 'Dünamegerősítés', type: 'Infrastruktúra' },
      { name: 'Partmenti pufferzóna-övezetesítés frissítése', type: 'Közpolitika' },
    ],
    results: [
      { label: 'Évi 1 m-nél többet visszahúzódó partvonal' },
      { label: 'Irányított pufferzóna alatt álló partvonal' },
      { label: 'Vagyon az eróziós pufferzónában' },
    ],
    insight: {
      text: 'A homokpótlásból és a dünamegerősítésből egyaránt profitáló szakaszok az erózió stabilizálódását mutatják, míg a csak pótolt szakaszok továbbra is visszahúzódnak, bár lassabban.',
      uncertainty: 'A visszahúzódási sebességeket éves légi felméréssel mérik; egy vihar hatása átmenetileg torzíthatja egy adott év adatát.',
    },
    related: [
      { action: 'Dünamegerősítés', outcomeLabel: 'Partvonal-visszahúzódási sebesség' },
      { action: 'Pufferzóna-övezetesítés frissítése', outcomeLabel: 'Irányított pufferzóna alatt álló partvonal' },
      { action: 'Homokpótlás', outcomeLabel: 'Vagyon az eróziós pufferzónában' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'A tengeri elöntés elleni elegendő védelemmel rendelkező partvonal',
    baselineNote: 'Puglia partvidéke, 2024',
    intro:
      'A Puglia beépített partvidékének valamivel több mint fele felel meg ma a frissített regionális tengeri elöntés elleni védelmi szabványnak, a károkozó parti elöntési események sorozata után az elmúlt évtizedben.',
    ingredients: {
      hazard: [
        { name: 'Elöntési magasság, referenciaesemény', why: 'Meghatározza azt a fizikai küszöböt, amelyre a partvédelmet tervezték.' },
        { name: 'Tengerszint-emelkedési trend', why: 'Folyamatosan emeli azt a referenciaszintet, amelyet a védelemnek túl kell szárnyalnia.' },
      ],
      exposure: [
        { name: 'Vagyon nem megfelelő védelem mögött', why: 'Vagyontárgyak, amelyek a meglévő, de nem elégséges védelem ellenére továbbra is kockázatnak vannak kitéve.' },
        { name: 'Kritikus infrastruktúra a tengeri elöntési zónában', why: 'A kikötők, valamint az elektromos és vízhálózatok a közvetlen kárt meghaladó következményeket teremtenek.' },
      ],
      vulnerability: [
        { name: 'Elavuló mérnöki védelmi szerkezetek', why: 'A régebbi gátakat gyakran alacsonyabb történelmi szabvány szerint tervezték.' },
        { name: 'Kevés megmaradt természetes puffer', why: 'Ahol a dűnék vagy vizes élőhelyek eltűntek, a mérnöki védelemnek egyedül kell viselnie a terhet.' },
      ],
      adaptation: [
        { name: 'A védelmi szabványnak megfelelő partvonal', why: 'A fő eredmény, amelyre ez az alkalmazkodási eset épül.' },
        { name: 'Hibrid védelem hossza', why: 'Nyomon követi a kombinált mérnöki és természet-alapú megközelítés elterjedését, amely szélsőséges eseményeknél a legjobban teljesít.' },
      ],
    },
    actions: [
      { name: 'Gátmegerősítés', type: 'Infrastruktúra' },
      { name: 'Élő partvonal és vizes élőhely helyreállítása', type: 'Természet-alapú megoldás' },
      { name: 'Tengeri elöntés elleni szerkezet korszerűsítése', type: 'Infrastruktúra' },
    ],
    results: [
      { label: 'Elöntési szabványnak megfelelő partvonal' },
      { label: 'Hibrid védelem hossza' },
      { label: 'Vagyon nem megfelelő védelem mögött' },
    ],
    insight: {
      text: 'A hibrid szakaszok jobban ellenálltak a 2023-as tengeri elöntési esemény során, mint a hasonló kitettségű, tisztán mérnöki szakaszok, ami megerősíti a vizes élőhely-helyreállítás és a kemény infrastruktúra kombinálása melletti érvet ahelyett, hogy csak az egyiket vagy a másikat választanák.',
      uncertainty: 'A teljesítmény-összehasonlítás egyetlen viharesemény alapján történt; több eseményre van szükség, mielőtt a hibrid előny statisztikailag megbízhatónak tekinthető.',
    },
    related: [
      { action: 'Védelmi szerkezet korszerűsítése', outcomeLabel: 'Szabványnak megfelelő partvonal' },
      { action: 'Vizes élőhely helyreállítása', outcomeLabel: 'Hibrid védelem hossza' },
      { action: 'Gátmegerősítés', outcomeLabel: 'Vagyon nem megfelelő védelem mögött' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Háztartások a nagyon magas kockázatú visszahúzódási zónában',
    baselineNote: 'Ebro-delta parti sáv, 2024',
    intro:
      'Az Ebro-delta partvidékének kijelölt szakasza a régió által elfogadott tengerszint-emelkedési forgatókönyv szerint most 30 éven belül a rendes dagály szintje alá kerülhet, ami elindítja az ország első ilyen jellegű formális, tervezett irányított visszahúzódási folyamatát.',
    ingredients: {
      hazard: [
        { name: 'Előrejelzett tengerszint-emelkedés 30 éven belül', why: 'Meghatározza a tervezési horizontot és a visszahúzódás földrajzi kiterjedését.' },
        { name: 'Kellemetlenség-jellegű elöntések gyakorisága', why: 'Korai, kézzelfogható jele a referenciaszint eltolódásának a visszahúzódási zónában.' },
      ],
      exposure: [
        { name: 'Háztartások az előrejelzett visszahúzódási zónában', why: 'Az a lakosság, amelyet ennek a tervezési folyamatnak kísérnie kell.' },
        { name: 'Közinfrastruktúra a visszahúzódási zónában', why: 'Utak, közművek és iskolák, amelyeket szintén áthelyezni vagy leszerelni kell.' },
      ],
      vulnerability: [
        { name: 'Áttelepülésre tartalék nélküli tulajdonosok', why: 'A pénzügyi kapacitás határozza meg, hogy a visszahúzódás önkéntes vagy kikényszerített-e.' },
        { name: 'Több generációs lakhatás', why: 'A leginkább meggyökeresedett háztartások gyakran magasabb nem pénzügyi költségekkel szembesülnek az áttelepülés során.' },
      ],
      adaptation: [
        { name: 'Áttelepülési programban regisztrált háztartások', why: 'Nyomon követi a fő szakpolitikai eszköz önkéntes elfogadását.' },
        { name: 'Elfogadott területhasználati terv a felszabaduló parti területre', why: 'Meghatározza, hogy a visszahúzódást egyértelmű, tervezett jövő követi-e a terület számára.' },
      ],
    },
    actions: [
      { name: 'Irányított visszahúzódási tervezési folyamat elindítása', type: 'Közpolitika' },
      { name: 'Önkéntes áttelepülési kompenzációs program', type: 'Közpolitika' },
      { name: 'Felszabaduló terület renaturalizációs terve', type: 'Természet-alapú megoldás' },
    ],
    results: [
      { label: 'Regisztrált háztartások' },
      { label: 'Kellemetlenség-jellegű elöntések gyakorisága' },
      { label: 'Renaturalizációs terv alatt álló felszabaduló terület' },
    ],
    insight: {
      text: 'A regisztráció stabilan halad, de jelentősen elmarad a prognózis szerint legveszélyeztetettebbnek jelölt háztartások arányától; a tervezők megjegyzik, hogy inkább a kompenzáció szintje, mint a kockázattudatosság a gyorsabb elfogadás fő fékje most.',
      uncertainty:
        'Ez az ország első ilyen jellegű irányított visszahúzódási programja; az áttelepített háztartások hosszú távú eredményeire vonatkozó összehasonlítható adatok korlátozottak maradnak.',
    },
    related: [
      { action: 'Partmenti pufferzóna-övezetesítés', outcomeLabel: 'Regisztrált háztartások' },
      { action: 'Felszabaduló terület renaturalizációja', outcomeLabel: 'Terület renaturalizációs terv alatt' },
      { action: 'Áttelepülési kompenzációs program', outcomeLabel: 'Regisztrált háztartások' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Vízzáró felület-lefedettség',
    baselineNote: 'Müncheni nagyvárosi mag, 2024',
    intro:
      'München városi magja továbbra is erősen burkolt, ami korlátozza mind a természetes vízelvezetést, mind a passzív hűtést, éppen amikor a nyári hőhullámok és a heves esőzések egyre gyakoribbá válnak.',
    ingredients: {
      hazard: [
        { name: 'Kombinált hő- és villámárvíz-epizódok gyakorisága', why: 'A városok most mindkét veszéllyel egyszerre szembesülnek, ugyanabban a szezonban, néha ugyanazon a héten.' },
        { name: 'Csúcs csapadékvíz-áramlás', why: 'Meghatározza a zöldinfrastruktúrának befogadandó elvezetési terhelést.' },
      ],
      exposure: [
        { name: 'Vízzáró felület-lefedettség', why: 'Közvetlen tényezője mind a felszíni lefolyásnak, mind a hővisszatartásnak.' },
        { name: 'Lakosság alacsony zöldterület-aránnyal rendelkező városrészekben', why: 'Azonosítja a kombinált hűtési és vízelvezetési előnyök nélküli lakosokat.' },
      ],
      vulnerability: [
        { name: 'Zöldterület-küszöb alatti városrészek', why: 'Jelzi, hol a legnagyobb az életminőségi és ellenálló képességi szakadék.' },
        { name: 'Egyesített csatorna-túlfolyás kockázatú zónák', why: 'A régebbi elvezetőhálózatok súlyosbítják a lefolyási kitettséget.' },
      ],
      adaptation: [
        { name: 'Zöldinfrastruktúra területe', why: 'Nyomon követi a parkok, zöldtetők és zöldárkok kombinált területét.' },
        { name: 'Áttérés vízáteresztő felületre', why: 'Méri a mindkét veszélyt okozó vízzáró terület közvetlen csökkentését.' },
      ],
    },
    actions: [
      { name: 'Zöldtető-kötelezettség új építkezésekre', type: 'Szabályozás' },
      { name: 'Zöldárok-program', type: 'Természet-alapú megoldás' },
      { name: 'Vízáteresztő felületű felújítás', type: 'Infrastruktúra' },
    ],
    results: [
      { label: 'Vízzáró felület-lefedettség' },
      { label: 'Zöldinfrastruktúra területe' },
      { label: 'Csúcs csapadékvíz-áramlás' },
    ],
    insight: {
      text: 'A felszíni lefolyás csökkenése azokban a városrészekben koncentrálódott, amelyek zöldárkokat kombináltak vízáteresztő felülettel; önmagában a zöldtetők, bár hasznosak a hűtéshez, kisebb vízelvezetési hatást mutattak.',
      uncertainty: 'A lefolyási adatokat egy hidrológiai szimuláció modellezi, amelyet a monitorozott kifolyási pontok egy részhalmazára kalibráltak, nem az egész városban mérve.',
    },
    related: [
      { action: 'Zöldárok-program', outcomeLabel: 'Csúcs csapadékvíz-áramlás' },
      { action: 'Vízáteresztő felületű felújítás', outcomeLabel: 'Vízzáró felület-lefedettség' },
      { action: 'Zöldtető-kötelezettség', outcomeLabel: 'Zöldinfrastruktúra területe' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Transzformátorállomások árvízkockázatú területen',
    baselineNote: 'Thesszaloniki nagyvárosi hálózat, 2024',
    intro:
      'Thesszaloniki transzformátorállomásainak és szivattyútelepeinek jelentős része térképezett árvízkockázatú területeken található, ami olyan kombinált meghibásodási útvonalat teremt, amelyben egy árvíz egyszerre szakíthatja meg az áram- és a vízellátást.',
    ingredients: {
      hazard: [
        { name: 'Kombinált veszélyek egyidejű előfordulása', why: 'A sajátos kockázat két rendszer egyidejű meghibásodása, nem az egyik vagy a másik önmagában.' },
        { name: 'Szélsőséges szél és árvíz gyakorisága', why: 'A két veszélytípus, amely legvalószínűbben egyszerre zavarja meg az infrastruktúrát.' },
      ],
      exposure: [
        { name: 'Kritikus létesítmények veszélyzónában', why: 'Transzformátorállomások, szivattyútelepek és raktárak térképezett kockázatos területeken.' },
        { name: 'Egypontos meghibásodású létesítmények által kiszolgált lakosság', why: 'Megmutatja, hány lakos függ redundancia nélküli infrastruktúrától.' },
      ],
      vulnerability: [
        { name: 'Tartalék tápellátás nélküli létesítmények', why: 'Meghatározza, hogy egy egyedi meghibásodás szélesebb szolgáltatáskimaradássá válik-e.' },
        { name: 'Elavult infrastruktúra aránya', why: 'A régebbi létesítmények általában kevésbé ellenállóak kombinált terhelés esetén.' },
      ],
      adaptation: [
        { name: 'Megerősített vagy áthelyezett kritikus létesítmények', why: 'Közvetlen mérőszáma a legnagyobb következményekkel járó létesítmények csökkentett kitettségének.' },
        { name: 'Tartalék tápellátással vagy redundanciával rendelkező létesítmények', why: 'Nyomon követi a lépcsőzetes meghibásodás mértékét korlátozó intézkedést.' },
      ],
    },
    actions: [
      { name: 'Transzformátorállomások árvízvédelmi programja', type: 'Infrastruktúra' },
      { name: 'Tartalék tápellátás, szivattyútelepek', type: 'Infrastruktúra' },
      { name: 'Kritikus létesítmények áthelyezése, 2 létesítmény', type: 'Infrastruktúra' },
    ],
    results: [
      { label: 'Transzformátorállomások árvízkockázatú területen' },
      { label: 'Tartalék tápellátással rendelkező létesítmények' },
      { label: 'Kombinált meghibásodási események évente' },
    ],
    insight: {
      text: 'A tartalék tápellátás telepítése hozta a leggyorsabb csökkenést a kombinált meghibásodási eseményekben; az egyedi transzformátorállomások árvízvédelme tovább tart, és egy többéves program keretében valósul meg.',
      uncertainty: 'A kombinált meghibásodási események számai az üzemeltetők incidensnaplóiból származnak, amelyek alábecsülhetik a rövid, magától megoldódó kimaradásokat.',
    },
    related: [
      { action: 'Transzformátorállomások árvízvédelme', outcomeLabel: 'Transzformátorállomások kockázatos területen' },
      { action: 'Tartalék tápellátás telepítése', outcomeLabel: 'Tartalék tápellátással rendelkező létesítmények' },
      { action: 'Kritikus létesítmények áthelyezése', outcomeLabel: 'Kombinált meghibásodási események' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Megosztott éghajlati kockázati nyilvántartással rendelkező osztályok',
    baselineNote: 'Lyoni nagyvárosi térség, 2024',
    intro:
      'Az éghajlati kockázatokra vonatkozó információkat a lyoni nagyvárosi térségben történelmileg elkülönítve tartották a közlekedési, vízügyi, egészségügyi és területrendezési osztályok, ami lassította a kombinált eseményekre adott összehangolt reagálást.',
    ingredients: {
      hazard: [
        { name: 'Több veszélyt érintő események gyakorisága', why: 'Az irányítási hiányosságok akkor a legfontosabbak, amikor egyszerre több osztálynak kell reagálnia.' },
        { name: 'Osztályok közötti reakcióidő, gyakorlaton tesztelve', why: 'Közvetlen mérőszáma a jelenlegi irányítási struktúra tényleges koordinációs minőségének.' },
      ],
      exposure: [
        { name: 'Nem koordinált reagálási területekkel kiszolgált lakosság', why: 'Ott, ahol az adminisztratív határok nem esnek egybe a kombinált esemény földrajzával.' },
        { name: 'Megosztott kockázati adatok nélküli osztályok', why: 'Meghatározza a koordinációs hiányosság mértékét, amellyel ez az alkalmazkodási eset foglalkozik.' },
      ],
      vulnerability: [
        { name: 'Átfedő kockázati zónák az osztályhatárok között', why: 'Megmagyarázza, miért nem éri el egyetlen osztály tervezése a kombinált kockázatot.' },
        { name: 'Közös műveleti parancsnoki protokoll hiánya', why: 'Pontos és orvosolható irányítási hiányosság, nem általános kapacitásprobléma.' },
      ],
      adaptation: [
        { name: 'Megosztott éghajlati kockázati nyilvántartással rendelkező osztályok', why: 'Az integrált irányítás központi strukturális intézkedése.' },
        { name: 'Elvégzett közös többveszélyes reagálási gyakorlatok', why: 'Nyomon követi, hogy a megosztott adatok valóban begyakorolt koordinációvá válnak-e.' },
      ],
    },
    actions: [
      { name: 'Megosztott éghajlati kockázati adatplatform', type: 'Irányítás' },
      { name: 'Közös műveleti parancsnoki protokoll elfogadása', type: 'Irányítás' },
      { name: 'Osztályok közötti reagálási gyakorlat', type: 'Felkészültség' },
    ],
    results: [
      { label: 'Megosztott kockázati nyilvántartással rendelkező osztályok' },
      { label: 'Osztályok közötti reakcióidő, gyakorlatok' },
      { label: 'Elvégzett közös gyakorlatok évente' },
    ],
    insight: {
      text: 'A gyakorlaton tesztelt reakcióidők leginkább a közös parancsnoki protokoll elfogadása után javultak, nem csupán az adatmegosztás révén; a valóban begyakorolt koordináció többet jelentett, mint önmagában a megosztott áttekintések.',
      uncertainty: 'A reakcióidő-adatok tervezett gyakorlatokból származnak, amelyek nem feltétlenül tükrözik teljes mértékben a koordinációt egy valós esemény nyomása alatt.',
    },
    related: [
      { action: 'Megosztott kockázati adatplatform', outcomeLabel: 'Megosztott nyilvántartással rendelkező osztályok' },
      { action: 'Közös reagálási gyakorlatok', outcomeLabel: 'Reakcióidő, gyakorlatok' },
      { action: 'Műveleti parancsnoki protokoll', outcomeLabel: 'Reakcióidő, gyakorlatok' },
    ],
  },
}
