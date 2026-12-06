// Czech content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'V říčních povodích a přímořských městech Evropy tlačí čím dál častější extrémní srážky a stoupající hladina moří povodňové riziko za historické normy. Tyto adaptační případy pokrývají hlavní cesty adaptace: ochranu lidí a majetku, přípravu komunit na reakci, obnovu přírodních nárazníků a modernizaci odvodňovacích systémů, na kterých města závisí.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Snížit ohrožení obyvatel povodněmi',
        goal: 'Snížit počet lidí a majetku vystaveného povodňovému riziku.',
        tags: ['Ohrožení', 'Využití území'],
      },
      'improve-flood-preparedness': {
        title: 'Zlepšit připravenost na povodně',
        goal: 'Zlepšit včasné varování a připravenost na mimořádné situace.',
        tags: ['Připravenost', 'Včasné varování'],
      },
      'nature-based-flood-protection': {
        title: 'Posílit protipovodňovou ochranu založenou na přírodě',
        goal: 'Využít obnovu ekosystémů ke zmírnění dopadů povodní.',
        tags: ['Adaptace', 'Přírodě blízká řešení'],
      },
      'improve-urban-drainage': {
        title: 'Zlepšit odvodnění měst',
        goal: 'Snížit dopady přívalových záplav ve městě.',
        tags: ['Infrastruktura', 'Městské prostředí'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Vlny veder se v jižní a střední Evropě prodlužují a zesilují a zatěžují systémy veřejného zdraví i městskou infrastrukturu navrženou pro chladnější klima. Tyto adaptační případy se zabývají ohrožením ve městech, ochranou zranitelných obyvatel a tepelnou výkonností budov.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Snížit vystavení teplu ve městě',
        goal: 'Snížit teplotu okolí a povrchů v hustě zastavěných městských oblastech.',
        tags: ['Ohrožení', 'Městská zeleň'],
      },
      'protect-vulnerable-heat': {
        title: 'Chránit zranitelné skupiny před vlnami veder',
        goal: 'Zlepšit včasné varování a pohotovostní reakci pro ohrožené obyvatele.',
        tags: ['Připravenost', 'Veřejné zdraví'],
      },
      'building-thermal-resilience': {
        title: 'Zlepšit tepelnou odolnost budov',
        goal: 'Snížit vystavení vnitřnímu teplu díky rekonstrukcím a normám navrhování.',
        tags: ['Adaptace', 'Budovy'],
      },
    },
  },
  drought: {
    intro:
      'Pokles srážek a rostoucí potřeba zavlažování zatěžují vodní zdroje středomořské oblasti. Tyto adaptační případy pokrývají snížení spotřeby vody, ochranu zemědělské produkce v suchých letech a rozvoj nekonvenčních zdrojů vody.',
    recipes: {
      'water-use-efficiency': {
        title: 'Zlepšit efektivitu využívání vody',
        goal: 'Snížit nezemědělskou spotřebu vody a ztráty v síti.',
        tags: ['Adaptace', 'Zásobování vodou'],
      },
      'agricultural-drought-resilience': {
        title: 'Posílit odolnost zemědělství vůči suchu',
        goal: 'Udržet zemědělskou produkci v suchých letech.',
        tags: ['Adaptace', 'Zemědělství'],
      },
      'increase-water-reuse': {
        title: 'Zvýšit opětovné využití vody',
        goal: 'Rozvíjet nekonvenční zdroje vody ke snížení závislosti na dešti.',
        tags: ['Adaptace', 'Zásobování vodou'],
      },
    },
  },
  agriculture: {
    intro:
      'Měnící se srážkové vzorce, tepelný stres a nové tlaky škůdců mění, co a jak mohou zemědělci pěstovat. Tyto adaptační případy pokrývají diverzifikaci plodin, společné hospodaření s půdou a vodou a posílení záchranných sítí, které pomáhají farmám zvládnout špatnou sezónu.',
    recipes: {
      'diversify-crops': {
        title: 'Diverzifikovat plodiny kvůli klimatické odolnosti',
        goal: 'Snížit klimatické riziko závislosti na jedné plodině diverzifikací.',
        tags: ['Adaptace', 'Plánování pěstování'],
      },
      'soil-water-management': {
        title: 'Zlepšit hospodaření s půdou a vodou',
        goal: 'Posílit odolnost půdy tak, aby tlumila jak sucho, tak přívalové deště.',
        tags: ['Adaptace', 'Zdraví půdy'],
      },
      'farmer-early-warning-insurance': {
        title: 'Posílit včasné varování a pojištění pro zemědělce',
        goal: 'Pomoci farmám předvídat a finančně zvládnout špatnou sezónu.',
        tags: ['Připravenost', 'Přenos rizika'],
      },
    },
  },
  wildfire: {
    intro:
      'Delší suchá období a větší hromadění hořlavého materiálu prodlužují riziko lesních požárů v jižní Evropě daleko za tradiční letní vrchol. Tyto adaptační případy se zabývají snížením palivové zátěže, zlepšením detekce a reakce a připraveností komunit žijících na rozhraní zástavby a divočiny.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Snížit palivovou zátěž lesních požárů',
        goal: 'Snížit objem a souvislost hořlavé vegetace ve vysoce rizikových oblastech.',
        tags: ['Snížení rizika', 'Správa území'],
      },
      'wildfire-detection-response': {
        title: 'Zlepšit včasnou detekci a reakci na lesní požáry',
        goal: 'Snížit šíření požáru rychlejší detekcí a prvním zásahem.',
        tags: ['Připravenost', 'Včasné varování'],
      },
      'community-wildfire-preparedness': {
        title: 'Posílit připravenost komunit na lesní požáry',
        goal: 'Posílit schopnost ohrožených komunit připravit se na požáry a přežít je.',
        tags: ['Připravenost', 'Komunita'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Stoupající hladina moří, bouřkové přílivy a pobřežní eroze se setkávají na nízko položených pobřežích Evropy. Tyto adaptační případy pokrývají snížení ohrožení erozí, posílení pobřežní ochrany a plánování oblastí, kde je ústup nejodolnějším dlouhodobým řešením.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Snížit ohrožení pobřežní erozí',
        goal: 'Omezit výstavbu a ohrožení majetku v aktivně erodujících pobřežních oblastech.',
        tags: ['Ohrožení', 'Využití území'],
      },
      'strengthen-coastal-defences': {
        title: 'Posílit pobřežní ochranu',
        goal: 'Kombinovat inženýrská a přírodě blízká opatření ke snížení dopadů bouřkových přílivů.',
        tags: ['Adaptace', 'Pobřežní ochrana'],
      },
      'managed-retreat-planning': {
        title: 'Podpořit plánování řízeného ústupu a přesídlení',
        goal: 'Plánovat a podporovat přesídlení nejohroženějších pobřežních oblastí.',
        tags: ['Adaptace', 'Plánování'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Města soustřeďují ohrožení téměř všemi klimatickými hrozbami najednou: teplem, povodněmi a tlakem na infrastrukturu, která není navržena pro dnešní extrémy. Tyto adaptační případy přijímají mezirezortní přístup: zezelenat městskou strukturu, posílit kritickou infrastrukturu a řídit riziko napříč odděleními, která příliš často pracují izolovaně.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Rozšířit městskou zelenou infrastrukturu',
        goal: 'Rozšířit zelenou infrastrukturu tak, aby zajišťovala chlazení, odvodnění a kvalitu života zároveň.',
        tags: ['Adaptace', 'Městská zeleň'],
      },
      'critical-infrastructure-resilience': {
        title: 'Posílit odolnost kritické infrastruktury',
        goal: 'Posílit elektrickou, vodní a dopravní síť proti kombinovanému klimatickému stresu.',
        tags: ['Adaptace', 'Infrastruktura'],
      },
      'integrated-urban-risk-governance': {
        title: 'Zlepšit integrované řízení městského rizika',
        goal: 'Koordinovat řízení klimatického rizika mezi městskými odděleními a úřady.',
        tags: ['Správa', 'Připravenost'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Lidé ve vysoce rizikových povodňových oblastech',
    baselineNote: 'Povodí delty Ebra, 2024',
    intro:
      'Ohrožení povodněmi v povodí delty Ebra se za poslední desetiletí zvýšilo, protože zástavba postupovala do záplavového území rychleji než ochranná opatření. Přibližně každý šestý obyvatel nyní žije v oblasti s alespoň 1% roční pravděpodobností povodně.',
    ingredients: {
      hazard: [
        { name: 'Extrémní srážky', why: 'Určuje, jak často déšť překračuje odvodňovací a říční kapacitu.' },
        { name: 'Četnost povodní', why: 'Sleduje, jak často je nyní překračována stoletá hranice.' },
      ],
      exposure: [
        { name: 'Ohrožené obyvatelstvo', why: 'Počítá obyvatele uvnitř modelovaných záplavových oblastí.' },
        { name: 'Ohrožený majetek', why: 'Oceňuje budovy a infrastrukturu ve stejných oblastech.' },
      ],
      vulnerability: [
        { name: 'Zranitelné obyvatelstvo', why: 'Označuje obyvatele s nižší schopností evakuace nebo obnovy.' },
        { name: 'Socioekonomické faktory', why: 'Vysvětluje, proč stejná povodeň postihuje některé domácnosti tvrději.' },
      ],
      adaptation: [
        { name: 'Chráněné obyvatelstvo', why: 'Počítá obyvatele za funkční protipovodňovou ochranou.' },
        { name: 'Pokrytí protipovodňové ochrany', why: 'Podíl ohrožené oblasti s technickým nebo přírodě blízkým nárazníkem.' },
      ],
    },
    actions: [
      { name: 'Reforma zonace záplavového území', type: 'Veřejná politika' },
      { name: 'Odkup 340 vysoce rizikových nemovitostí', type: 'Využití území' },
      { name: 'Obnova záplavového území, dolní Ebro', type: 'Přírodě blízké řešení' },
      { name: 'Program pobídek k přesídlení', type: 'Veřejná politika' },
    ],
    results: [
      { label: 'Ohrožené obyvatelstvo' },
      { label: 'Ohrožený majetek (relativně)' },
      { label: 'Chráněné obyvatelstvo' },
    ],
    insight: {
      text: 'Ohrožení kleslo nejrychleji ve dvou obcích, které kombinovaly reformu zonace s odkupy, namísto spoléhání se pouze na pobídky k přesídlení. Projekt obnovy dolního Ebra vysvětluje přibližně třetinu poklesu.',
      uncertainty:
        'Odhady ohrožení vycházejí z aktualizace registru budov z roku 2024; údaje před rokem 2021 jsou modelovány na základě starších katastrálních dat a nesou vyšší nejistotu.',
    },
    related: [
      { action: 'Odkup a znovupřipojení záplavového území', outcomeLabel: 'Ohrožené obyvatelstvo' },
      { action: 'Pouze reforma zonace', outcomeLabel: 'Ohrožené obyvatelstvo' },
      { action: 'Odkup a ústup hráze', outcomeLabel: 'Ohrožený majetek' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Obyvatelstvo pokryté povodňovými varováními',
    baselineNote: 'Povodí Loiry, 2024',
    intro:
      'Doba varování v povodí Loiry byla historicky příliš krátká pro domácnosti bez vlastního evakuačního plánu. V povodí, kde se bleskové povodně mohou vytvořit za méně než šest hodin, se zavádí regionální modernizace včasného varování.',
    ingredients: {
      hazard: [
        { name: 'Četnost bleskových povodní', why: 'Právě u těchto náhlých událostí musí včasné varování získat čas.' },
        { name: 'Rychlost vzestupu úrovně řeky', why: 'Fyzický signál, který spouští varování před vrcholem povodně.' },
      ],
      exposure: [
        { name: 'Obyvatelstvo ve varovném povodí', why: 'Určuje, kolik obyvatel by mohlo rychlejší varování zasáhnout.' },
        { name: 'Domácnosti bez vlastního povodňového plánu', why: 'Varování je užitečné pouze tehdy, následuje-li po něm již natrénovaná akce.' },
      ],
      vulnerability: [
        { name: 'Obyvatelé bez registrace k mobilním varováním', why: 'Hlavní kanál nyní používaný k doručení včasného varování.' },
        { name: 'Domácnosti s omezenou pohyblivostí', why: 'Evakuace trvá déle, proto musí být tyto domácnosti varovány jako první.' },
      ],
      adaptation: [
        { name: 'Obyvatelstvo pokryté povodňovými varováními', why: 'Sleduje dosah samotného systému včasného varování.' },
        { name: 'Domácnosti s natrénovaným povodňovým plánem', why: 'Měří, zda se pokrytí skutečně promítá do připravenosti.' },
      ],
    },
    actions: [
      { name: 'Modernizace sítě měřicích stanic', type: 'Monitoring' },
      { name: 'Kampaň na registraci k mobilním varováním', type: 'Včasné varování' },
      { name: 'Informování domácností o povodňovém plánu', type: 'Připravenost' },
    ],
    results: [
      { label: 'Obyvatelstvo pokryté varováními' },
      { label: 'Domácnosti s povodňovým plánem' },
      { label: 'Průměrná doba varování' },
    ],
    insight: {
      text: 'Domácnosti registrované k mobilním varováním měly asi třikrát vyšší pravděpodobnost, že si vytvoří i povodňový plán; obě opatření se vzájemně posilovala, místo aby byla přijímána nezávisle.',
      uncertainty:
        'Doby varování pocházejí z protokolů měřicího-varovného systému; skutečná reakční doba domácností nebyla nezávisle testována v terénu.',
    },
    related: [
      { action: 'Síť měřicích stanic + mobilní varování', outcomeLabel: 'Pokrytí varováními' },
      { action: 'Pouze informování domácností', outcomeLabel: 'Domácnosti s plánem' },
      { action: 'Stanice + informování kombinovaně', outcomeLabel: 'Doba varování' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Záplavové území v aktivní obnově',
    baselineNote: 'Nížina Benátska, 2024',
    intro:
      'Desetiletí výstavby hrází odřízla velkou část nížiny Benátska od jejího historického záplavového území, čímž zmizelo přirozené zadržování vody, které dříve tlumilo povodňové vrcholy dříve, než dosáhly městských oblastí po proudu.',
    ingredients: {
      hazard: [
        { name: 'Vrcholový průtok řeky', why: 'Průtok, který musí hráze a záplavová území společně pojmout.' },
        { name: 'Četnost povodní', why: 'Častější vrcholy zkracují dobu mezi obnovou a přínosem.' },
      ],
      exposure: [
        { name: 'Ohrožené obyvatelstvo po proudu', why: 'Obyvatelstvo, které má obnova proti proudu nakonec chránit.' },
        { name: 'Odříznuté historické záplavové území', why: 'Určuje, kolik retenční kapacity lze ještě obnovit.' },
      ],
      vulnerability: [
        { name: 'Stáří a stav hrází', why: 'Starší, zchátralé hráze jsou při extrémní události méně spolehlivé.' },
        { name: 'Ztráta nárazníkových mokřadů', why: 'Vysvětluje, proč povodňové vrcholy nyní dosahují po proudu rychleji než dříve.' },
      ],
      adaptation: [
        { name: 'Znovupřipojené záplavové území', why: 'Přímé měřítko obnovené přirozené retenční kapacity.' },
        { name: 'Zmírnění vrcholového průtoku', why: 'Výsledek, který má obnova skutečně přinést po proudu.' },
      ],
    },
    actions: [
      { name: 'Ústup hráze, přítok horní Adiže', type: 'Přírodě blízké řešení' },
      { name: 'Pilotní projekt znovupřipojení mokřadů', type: 'Přírodě blízké řešení' },
      { name: 'Nákup pozemků v záplavovém území', type: 'Využití území' },
    ],
    results: [
      { label: 'Znovupřipojené záplavové území' },
      { label: 'Zmírnění vrcholového průtoku' },
      { label: 'Povodňové škody po proudu (relativně)' },
    ],
    insight: {
      text: 'Zmírnění vrcholového průtoku se stalo měřitelným až po uvedení druhého místa obnovy do provozu; jediný znovupřipojený úsek nestačil k vytvoření viditelného účinku po proudu.',
      uncertainty:
        'Zmírnění je modelováno na základě hydraulické simulace ověřené na dvou naměřených událostech; dosud nebylo testováno proti velmi extrémní povodni.',
    },
    related: [
      { action: 'Obnova záplavového území', outcomeLabel: 'Ohrožené obyvatelstvo' },
      { action: 'Znovupřipojení mokřadů', outcomeLabel: 'Zmírnění vrcholového průtoku' },
      { action: 'Řízený odkup záplavového území', outcomeLabel: 'Znovupřipojené záplavové území' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Odvodňovací síť nad projektovanou kapacitou',
    baselineNote: 'Městská centra Valonska, 2024',
    intro:
      'Dešťové sítě starších městských center Valonska byly navrženy pro intenzitu deště, kterou nyní pravidelně překračují krátké, intenzivní letní bouřky, což způsobuje přívalové záplavy i tam, kde úrovně řek zůstávají hluboko pod břehy.',
    ingredients: {
      hazard: [
        { name: 'Intenzita krátkodobých srážek', why: 'Přesně to nebezpečí, pro které je navržena kapacita městského odvodnění.' },
        { name: 'Četnost přepadů jednotné kanalizace', why: 'Přímý signál, že současná kapacita sítě je překročena.' },
      ],
      exposure: [
        { name: 'Obyvatelstvo v oblasti přívalových záplav', why: 'Obyvatelé v riziku i tam, kde mapy říčních povodní nevykazují ohrožení.' },
        { name: 'Ohrožená podzemní infrastruktura', why: 'Dopravní a inženýrské sítě, které jsou specificky zranitelné vůči přívalovým záplavám.' },
      ],
      vulnerability: [
        { name: 'Úseky sítě nad kapacitou', why: 'Přesně identifikuje, kde jsou modernizace nejnaléhavější.' },
        { name: 'Podíl nepropustných povrchů', why: 'Určuje, kolik deště skutečně dosáhne odvodňovací sítě.' },
      ],
      adaptation: [
        { name: 'Délka modernizované sítě', why: 'Sleduje přímé rozšíření kapacity odvodňovací sítě.' },
        { name: 'Pokrytí přírodě blízkého hospodaření s dešťovou vodou', why: 'Měří doplňkovou, přírodě blízkou cestu ke stejnému výsledku.' },
      ],
    },
    actions: [
      { name: 'Rozšíření kapacity kanalizační sítě', type: 'Infrastruktura' },
      { name: 'Rekonstrukce s přírodě blízkým hospodařením s dešťovou vodou', type: 'Přírodě blízké řešení' },
      { name: 'Monitorování sítě v reálném čase', type: 'Monitoring' },
    ],
    results: [
      { label: 'Síť nad projektovanou kapacitou' },
      { label: 'Pokrytí přírodě blízkého hospodaření' },
      { label: 'Případy přívalových záplav za rok' },
    ],
    insight: {
      text: 'Snížení počtu případů bylo největší v povodích, která kombinovala rozšíření kapacity s přírodě blízkými rekonstrukcemi; samotné rozšíření kapacity zpomalilo nárůst případů, ale zatím jej neobrátilo.',
      uncertainty: 'Počty případů pocházejí z obecních hlášení, která pravděpodobně podhodnocují menší, nehlášené přívalové záplavy.',
    },
    related: [
      { action: 'Program přírodě blízké rekonstrukce', outcomeLabel: 'Případy přívalových záplav' },
      { action: 'Rozšíření kapacity sítě', outcomeLabel: 'Síť nad kapacitou' },
      { action: 'Kombinované rozšíření', outcomeLabel: 'Případy přívalových záplav' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dny nad 35°C ročně',
    baselineNote: 'Metropolitní oblast Atén, průměr 2015-2024',
    intro:
      'Počet letních dnů s teplotou nad 35°C se v aténské pánvi od 90. let téměř zdvojnásobil, přičemž se soustřeďuje ve čtvrtích s nejmenším stromovým pokryvem a nejvíce betonovými plochami.',
    ingredients: {
      hazard: [
        { name: 'Četnost vln veder', why: 'Počítá po sobě jdoucí epizody veder nad místní prahovou hodnotou.' },
        { name: 'Odchylka maximální teploty', why: 'Měří, jak moc se teplotní extrémy nyní liší od historické referenční hodnoty.' },
      ],
      exposure: [
        { name: 'Obyvatelstvo v městském tepelném ostrově', why: 'Identifikuje obyvatele nejteplejších zastavěných čtvrtí.' },
        { name: 'Ohrožení venkovní pracovníci', why: 'Označuje profesní ohrožení teplem jako samostatné riziko.' },
      ],
      vulnerability: [
        { name: 'Podíl starší populace', why: 'Věk je nejsilnějším prediktorem rizika úmrtnosti souvisejícího s teplem.' },
        { name: 'Zelené plochy na obyvatele', why: 'Malý stromový pokryv a málo parků odstraňuje hlavní pasivní chlazení čtvrti.' },
      ],
      adaptation: [
        { name: 'Pokrytí korunami stromů', why: 'Sleduje nejúčinnější zásah pro městské chlazení.' },
        { name: 'Pokrytí chladnými střechami/povrchy', why: 'Měří zavádění rekonstrukcí s reflexními povrchy.' },
      ],
    },
    actions: [
      { name: 'Program výsadby městských stromů', type: 'Přírodě blízké řešení' },
      { name: 'Pilotní projekt chladných povrchů, 6 čtvrtí', type: 'Infrastruktura' },
      { name: 'Dotační program na zelené střechy', type: 'Veřejná politika' },
      { name: 'Síť kapesních parků', type: 'Přírodě blízké řešení' },
    ],
    results: [
      { label: 'Povrchová teplota, nejteplejší čtvrti' },
      { label: 'Pokrytí korunami stromů' },
      { label: 'Obyvatelstvo v silném tepelném ostrově' },
    ],
    insight: {
      text: 'Čtvrti, které kombinovaly výsadbu stromů s chladnými povrchy, zaznamenaly přibližně dvojnásobný pokles povrchové teploty oproti pouhé výsadbě stromů. Přínosy se soustřeďují, jakmile korunový polog dosáhne prahu zralosti, obvykle po druhém létě.',
      uncertainty:
        'Povrchová teplota je odvozena z termálních satelitních snímků s rozlišením 100 m; průměry za čtvrť mohou skrývat rozdíly mezi jednotlivými bloky.',
    },
    related: [
      { action: 'Pilotní projekt chladných povrchů', outcomeLabel: 'Povrchová teplota' },
      { action: 'Pouze výsadba stromů', outcomeLabel: 'Pokrytí korunami stromů' },
      { action: 'Zelené střechy a kapesní parky', outcomeLabel: 'Obyvatelstvo v tepelném ostrově' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Tísňová volání související s teplem na vlnu veder',
    baselineNote: 'Region Apulie, průměr 2022-2024',
    intro:
      'Hospitalizace související s teplem v Apulii prudce rostou během několikadenních vln veder, přičemž se soustřeďují mezi obyvateli staršími 75 let, kteří žijí sami.',
    ingredients: {
      hazard: [
        { name: 'Délka trvání vlny veder', why: 'Zdravotní riziko se hromadí s každým dalším po sobě jdoucím horkým dnem.' },
        { name: 'Minimální noční teplota', why: 'Absence nočního ochlazení je silnějším faktorem úmrtnosti než denní vrcholy.' },
      ],
      exposure: [
        { name: 'Obyvatelstvo bez klimatizace doma', why: 'Domácnosti bez klimatizace zažívají vlnu veder naplno uvnitř.' },
        { name: 'Obyvatelé žijící sami, 75 let a starší', why: 'Izolace zpožďuje odhalení zdravotních pohotovostí souvisejících s teplem.' },
      ],
      vulnerability: [
        { name: 'Výskyt chronických onemocnění', why: 'Kardiovaskulární a respirační onemocnění výrazně zvyšují riziko úmrtnosti spojené s teplem.' },
        { name: 'Přístup k chladicím centrům', why: 'Vzdálenost, kterou je třeba překonat, určuje, zda se ohrožení obyvatelé dostanou na místo úlevy.' },
      ],
      adaptation: [
        { name: 'Obyvatelstvo pokryté varováními před vlnou veder', why: 'Měří dosah systému včasného varování.' },
        { name: 'Registrovaní zranitelní obyvatelé', why: 'Sleduje registraci do sledovacího registru, který spouští kontrolní návštěvy.' },
      ],
    },
    actions: [
      { name: 'Regionální systém zdravotního varování před teplem', type: 'Včasné varování' },
      { name: 'Registr zranitelných obyvatel a návštěvy', type: 'Sociální služba' },
      { name: 'Rozšíření sítě chladicích center', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Tísňová volání související s teplem' },
      { label: 'Registrovaní zranitelní obyvatelé' },
      { label: 'Návštěvnost chladicích center' },
    ],
    insight: {
      text: 'Tísňová volání klesla nejvíce ve čtvrtích, kde byl registr návštěv spuštěn před otevřením prvního chladicího centra; osobní sledování se zdá být stejně důležité jako fyzická infrastruktura.',
      uncertainty: 'Údaje o tísňových voláních jsou nepřímým ukazatelem nemocnosti spojené s teplem; podhodnocují obyvatele, kteří o pomoc nepožádají.',
    },
    related: [
      { action: 'Registr a kontrolní návštěvy', outcomeLabel: 'Tísňová volání' },
      { action: 'Rozšíření chladicích center', outcomeLabel: 'Návštěvnost' },
      { action: 'Pouze systém varování', outcomeLabel: 'Pokrytí varováními' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Byty s vnitřní teplotou nad 30°C ve dnech s vrcholem',
    baselineNote: 'Bytový fond před rokem 1990, Andalusie',
    intro:
      'Velká část andaluského bytového fondu pochází z doby před tepelnými stavebními normami. Ve velmi horkých dnech vnitřní teploty starších budov pravidelně překračují úrovně považované za bezpečné pro starší obyvatele.',
    ingredients: {
      hazard: [
        { name: 'Vrcholová vnitřní teplota', why: 'Ohrožení, které skutečně zasahuje obyvatele, odděleně od venkovních měření.' },
        { name: 'Četnost vln veder', why: 'Častější události ponechávají méně času na to, aby se rekonstrukční opatření vyplatila.' },
      ],
      exposure: [
        { name: 'Byty před rokem 1990', why: 'Identifikuje fond postavený před existencí tepelných norem.' },
        { name: 'Domácnosti bez izolace', why: 'Přímý ukazatel potřeby rekonstrukce.' },
      ],
      vulnerability: [
        { name: 'Podíl vlastníků s nízkými příjmy', why: 'Náklady na rekonstrukci jsou největší překážkou pro nejohroženější domácnosti.' },
        { name: 'Byty v nejvyšším patře nebo špatně větrané', why: 'Poloha v budově zhoršuje teplotní riziko bez ohledu na příjem.' },
      ],
      adaptation: [
        { name: 'Rekonstruované byty', why: 'Sleduje zavádění izolace, stínění a vylepšení ventilace.' },
        { name: 'Budovy splňující novou tepelnou normu', why: 'Měří shodu s revidovanou regionální stavební normou.' },
      ],
    },
    actions: [
      { name: 'Regionální dotace na rekonstrukci', type: 'Veřejná politika' },
      { name: 'Nová tepelná stavební norma', type: 'Regulace' },
      { name: 'Pilotní projekt rekonstrukce s vnějším stíněním', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Byty nad 30°C uvnitř' },
      { label: 'Rekonstruované byty' },
      { label: 'Budovy splňující novou normu' },
    ],
    insight: {
      text: 'Využívání dotace se soustředilo mezi vlastníky, kteří již byli blízko příjmové hranice; nejchudší domácnosti, často nájemníci, z ní zatím profitovaly nejméně.',
      uncertainty:
        'Údaje o vnitřní teplotě pocházejí z panelu 1 200 bytů se senzory, nikoli z celého fondu, a nemusí platit obecně pro venkovské bydlení.',
    },
    related: [
      { action: 'Dotace na rekonstrukci', outcomeLabel: 'Rekonstruované byty' },
      { action: 'Pilotní projekt stínění', outcomeLabel: 'Vrcholová vnitřní teplota' },
      { action: 'Nová stavební norma', outcomeLabel: 'Budovy splňující normu' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Míra ztrát ve vodovodní síti',
    baselineNote: 'Regionální vodárenská společnost Thesálie, 2023',
    intro:
      'Téměř třetina upravené vody v distribuční síti Thesálie se ztrácí dříve, než dosáhne uživatelů, právě když poptávka v suchých letech prudce roste a úrovně nádrží klesají.',
    ingredients: {
      hazard: [
        { name: 'Standardizovaný index srážek', why: 'Standardní míra odchylky srážek od normálu.' },
        { name: 'Úroveň zásob v nádržích', why: 'Přímý ukazatel zbývající rezervy před omezením spotřeby.' },
      ],
      exposure: [
        { name: 'Obyvatelstvo pod omezením spotřeby', why: 'Počítá obyvatele podléhající aktivním omezením.' },
        { name: 'Obecní poptávka', why: 'Definuje základ, který mají opatření pro efektivitu snížit.' },
      ],
      vulnerability: [
        { name: 'Obce s jediným zdrojem', why: 'Obce bez záložního zdroje nemají rezervu, pokud hlavní zdroj selže.' },
        { name: 'Stáří sítě', why: 'Starší potrubní sítě ztrácejí více vody úniky.' },
      ],
      adaptation: [
        { name: 'Míra ztrát v síti', why: 'Sleduje nefakturovanou vodu ztracenou úniky před dosažením kohoutku.' },
        { name: 'Pokrytí chytrými vodoměry', why: 'Umožňuje detekci úniků a poptávkově orientovanou tarifikaci.' },
      ],
    },
    actions: [
      { name: 'Detekce úniků a výměna potrubí', type: 'Infrastruktura' },
      { name: 'Nasazení chytrých vodoměrů', type: 'Infrastruktura' },
      { name: 'Progresivní tarifikace během sucha', type: 'Veřejná politika' },
    ],
    results: [
      { label: 'Míra ztrát v síti' },
      { label: 'Pokrytí chytrými vodoměry' },
      { label: 'Sezónní vrcholová poptávka' },
    ],
    insight: {
      text: 'Snížení ztrát předcházelo snížení poptávky; výměna potrubí přinesla rychlejší výsledky než tarifní reforma, která je teprve ve své první úplné sezóně.',
      uncertainty: 'Údaje o poptávce nejsou upraveny o povětrnostní vlivy; část poklesu může odrážet mírnější rok 2023 spíše než samotnou tarifní reformu.',
    },
    related: [
      { action: 'Nasazení chytrých vodoměrů', outcomeLabel: 'Míra ztrát v síti' },
      { action: 'Pouze výměna potrubí', outcomeLabel: 'Míra ztrát v síti' },
      { action: 'Progresivní tarifikace během sucha', outcomeLabel: 'Sezónní vrcholová poptávka' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Zavlažovaná plocha s deficitním zavlažováním',
    baselineNote: 'Alentejo, pěstební sezóna 2024',
    intro:
      'Farmy v Alentejo silně závisí na zavlažování z nádrží, které klesly pod 40 % kapacity ve třech z posledních pěti let, což vynucuje deficitní zavlažování na rostoucím podílu obdělávané půdy.',
    ingredients: {
      hazard: [
        { name: 'Po sobě jdoucí suché měsíce', why: 'Zemědělský vodní stres se hromadí s dobou trvání, nejen s nedostatkem srážek.' },
        { name: 'Deficit vlhkosti půdy', why: 'Přímější souvislost se stresem plodin než pouhý nedostatek srážek.' },
      ],
      exposure: [
        { name: 'Plocha zavlažované půdy', why: 'Definuje plochu ohroženou při omezení přidělování vody.' },
        { name: 'Farmy závislé na jediném zdroji', why: 'Soustřeďuje riziko, pokud je tento zdroj omezen.' },
      ],
      vulnerability: [
        { name: 'Podíl malých farem', why: 'Malé farmy mají méně kapitálu na investice do opatření pro efektivitu.' },
        { name: 'Podíl plodin náročných na vodu', why: 'Skladba plodin určuje ohrožení produkce omezením přídělů.' },
      ],
      adaptation: [
        { name: 'Pokrytí kapkovou závlahou', why: 'Hlavní páka pro snížení zemědělské poptávky po vodě bez snížení výnosu.' },
        { name: 'Zavádění odrůd odolných vůči suchu', why: 'Přímo snižuje citlivost výnosu na vodní stres.' },
      ],
    },
    actions: [
      { name: 'Dotace na přechod na kapkovou závlahu', type: 'Veřejná politika' },
      { name: 'Zkoušky odrůd odolných vůči suchu', type: 'Zemědělství' },
      { name: 'Síť senzorů vlhkosti půdy', type: 'Monitoring' },
    ],
    results: [
      { label: 'Spotřeba vody na hektar' },
      { label: 'Pokrytí kapkovou závlahou' },
      { label: 'Variabilita výnosu v suchých letech' },
    ],
    insight: {
      text: 'Farmy, které přešly na kapkovou závlahu před zavedením odrůd odolných vůči suchu, dosáhly největších kombinovaných úspor vody; obě opatření se zdají navzájem posilovat, nikoli nahrazovat.',
      uncertainty: 'Variabilita výnosu je odhadována na vzorku 280 farem registrovaných v dotačním programu, který nemusí být reprezentativní pro nezúčastněné farmy.',
    },
    related: [
      { action: 'Přechod na kapkovou závlahu', outcomeLabel: 'Spotřeba vody na hektar' },
      { action: 'Odrůdy odolné vůči suchu', outcomeLabel: 'Variabilita výnosu' },
      { action: 'Sledování vlhkosti půdy', outcomeLabel: 'Spotřeba vody na hektar' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Opětovně využitá čištěná odpadní voda',
    baselineNote: 'Region Murcia, 2024, převážně pro zavlažování',
    intro:
      'Murcia již nyní opětovně využívá více čištěné odpadní vody než většina Evropy, ale kapacita opětovného využití dosáhla plató, protože poptávka roste rychleji, než mohou být čistírny rozšiřovány.',
    ingredients: {
      hazard: [
        { name: 'Víceletý deficit srážek', why: 'Určuje tlak na nekonvenční zdroje.' },
        { name: 'Trend přítoků do nádrží', why: 'Klesající trend signalizuje, že opětovné využití bude muset pokrýt rostoucí podíl poptávky.' },
      ],
      exposure: [
        { name: 'Poptávka pokrytá opětovně využitou vodou', why: 'Ukazuje, jak moc je současné zásobování již závislé na opětovném využití.' },
        { name: 'Zemědělští uživatelé opětovně využité vody', why: 'Soustředění závislosti mezi uživateli zavlažování.' },
      ],
      vulnerability: [
        { name: 'Kapacitní rezerva čistíren', why: 'Malá rezerva znamená, že kapacita opětovného využití nemůže pojmout další nárůst poptávky.' },
        { name: 'Ohrožení náklady na odsolování', why: 'Hlavní záložní zdroj je zároveň nejdražší a energeticky nejnáročnější.' },
      ],
      adaptation: [
        { name: 'Opětovně využitá čištěná odpadní voda', why: 'Přímé měřítko nekonvenčního zásobování, které nahrazuje poptávku po sladké vodě.' },
        { name: 'Kapacita infrastruktury opětovného využití', why: 'Sleduje, zda kapacita čištění drží krok s poptávkou.' },
      ],
    },
    actions: [
      { name: 'Rozšíření terciární čistírny', type: 'Infrastruktura' },
      { name: 'Distribuční síť opětovně využité vody', type: 'Infrastruktura' },
      { name: 'Pobídka pro zemědělské opětovné využití', type: 'Veřejná politika' },
    ],
    results: [
      { label: 'Opětovně využitá čištěná odpadní voda' },
      { label: 'Kompenzovaná poptávka po sladké vodě' },
      { label: 'Kapacitní rezerva čištění' },
    ],
    insight: {
      text: 'Opětovně využívané objemy nadále rostou, ale klesající kapacitní rezerva je to, co je třeba sledovat; bez dalšího rozšíření čistíren by se růst opětovného využití měl v horizontu dvou až tří sezón zastavit.',
      uncertainty: 'Kapacitní rezerva je modelována na základě údajů hlášených provozovateli a nebyla nezávisle auditována od roku 2023.',
    },
    related: [
      { action: 'Rozšíření sítě opětovného využití', outcomeLabel: 'Opětovně využitá odpadní voda' },
      { action: 'Rozšíření čistírny', outcomeLabel: 'Kapacitní rezerva' },
      { action: 'Pobídka pro zemědělské opětovné využití', outcomeLabel: 'Kompenzovaná poptávka po sladké vodě' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Obdělávaná půda v nepřetržité monokultuře',
    baselineNote: 'Nížina Benátska, 2024',
    intro:
      'Téměř polovina obdělávané půdy v nížině Benátska zůstává v nepřetržitém osevním sledu kukuřice, systému stále více vystavenému jak tepelnému, tak letnímu vodnímu stresu ve stejném roce.',
    ingredients: {
      hazard: [
        { name: 'Dny tepelného stresu v pěstební sezóně', why: 'Přímo způsobuje ztráty výnosu u plodin citlivých na teplo.' },
        { name: 'Letní deficit srážek', why: 'Zhoršuje tepelný stres ve stejném kritickém růstovém období.' },
      ],
      exposure: [
        { name: 'Plocha v monokulturním osevním sledu', why: 'Soustředěný výběr plodin soustřeďuje klimatické riziko.' },
        { name: 'Zemědělský příjem závislý na jediné plodině', why: 'Finanční ohrožení odráží agronomické ohrožení.' },
      ],
      vulnerability: [
        { name: 'Podíl malých farem', why: 'Malé farmy mají menší kapacitu unést náklady na přechod k diverzifikaci.' },
        { name: 'Přístup na trhy pro jiné plodiny', why: 'Diverzifikace se vyplatí pouze tehdy, existuje-li kupec pro novou plodinu.' },
      ],
      adaptation: [
        { name: 'Plocha v diverzifikovaném osevním sledu', why: 'Sleduje zavádění klíčové adaptační praxe.' },
        { name: 'Farmy s druhou příjmovou plodinou', why: 'Přímější měřítko dosaženého snížení rizika než pouhá plocha.' },
      ],
    },
    actions: [
      { name: 'Poradenská služba pro diverzifikaci', type: 'Poradenství' },
      { name: 'Rozvoj trhů pro jiné plodiny', type: 'Trh' },
      { name: 'Přechodné dotace na diverzifikaci', type: 'Veřejná politika' },
    ],
    results: [
      { label: 'Plocha v diverzifikovaném osevním sledu' },
      { label: 'Farmy s druhou příjmovou plodinou' },
      { label: 'Ztráta výnosu v letech tepelného stresu' },
    ],
    insight: {
      text: 'Diverzifikované farmy s poradenstvím dosáhly přibližně dvojnásobného zisku ve stabilitě výnosu oproti farmám, které dostávaly pouze dotace; přístup k agronomickému poradenství se zdá být důležitější než výše dotace.',
      uncertainty: 'Údaje o ztrátě výnosu porovnávají malý panel diverzifikovaných farem s regionálními průměry, bez odpovídající kontrolní skupiny.',
    },
    related: [
      { action: 'Pouze poradenská služba', outcomeLabel: 'Plocha v diverzifikovaném osevním sledu' },
      { action: 'Rozvoj trhů', outcomeLabel: 'Druhá příjmová plodina' },
      { action: 'Přechodné dotace', outcomeLabel: 'Ztráta výnosu v letech tepelného stresu' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Obdělávaná půda s meziplodinami',
    baselineNote: 'Valonsko, 2024',
    intro:
      'Obsah organické hmoty v půdě v posledních desetiletích klesl na velké části zemědělské půdy Valonska, čímž se snížila schopnost půdy zadržovat vodu jak během suchých období, tak během přívalových dešťů.',
    ingredients: {
      hazard: [
        { name: 'Index intenzity srážek', why: 'Určuje, kolik vody musí půda pojmout v krátkém časovém okně.' },
        { name: 'Po sobě jdoucí suché dny', why: 'Definuje suchou složku výzvy zadržování vody v půdě.' },
      ],
      exposure: [
        { name: 'Obdělávaná půda s narušenou půdní strukturou', why: 'Identifikuje půdu nejméně schopnou tlumit oba extrémy.' },
        { name: 'Obdělávané svahy náchylné k erozi', why: 'Zhoršuje ztrátu zadržování vody ztrátou úrodné půdy.' },
      ],
      vulnerability: [
        { name: 'Organická hmota půdy, nejohroženější farmy', why: 'Farmy vycházející z nejchudších půd hromadí riziko nejrychleji.' },
        { name: 'Podíl nepřetržité obdělávání půdy', why: 'Orba je hlavní hnací silou trvalé degradace půdy.' },
      ],
      adaptation: [
        { name: 'Pokrytí meziplodinami', why: 'Sleduje praxi nejpřímoji spojenou s obnovou schopnosti půdy zadržovat vodu.' },
        { name: 'Plocha se sníženým nebo žádným obděláváním půdy', why: 'Měří zavádění doplňkové praxe hospodaření s půdou.' },
      ],
    },
    actions: [
      { name: 'Dotace na meziplodiny', type: 'Veřejná politika' },
      { name: 'Podpora přechodu na bezorebné hospodaření', type: 'Veřejná politika' },
      { name: 'Síť pro monitorování půdy', type: 'Monitoring' },
    ],
    results: [
      { label: 'Obdělávaná půda s meziplodinami' },
      { label: 'Organická hmota půdy, sledované farmy' },
      { label: 'Povrchový odtok po přívalových deštích' },
    ],
    insight: {
      text: 'Snížení povrchového odtoku se stalo měřitelným až ve třetí sezóně po zavedení meziplodin, jakmile se organická hmota viditelně obnovila; přínos následuje po změně praxe se zpožděním přibližně dvou let.',
      uncertainty: 'Organická hmota půdy je odebírána každoročně na monitorovacím vzorku 400 farem; regionální průměry jsou extrapolovány z tohoto vzorku.',
    },
    related: [
      { action: 'Dotace na meziplodiny', outcomeLabel: 'Pokrytí meziplodinami' },
      { action: 'Přechod na bezorebné hospodaření', outcomeLabel: 'Povrchový odtok po přívalových deštích' },
      { action: 'Síť pro monitorování půdy', outcomeLabel: 'Organická hmota půdy' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Farmy kryté klimaticky indexovaným pojištěním',
    baselineNote: 'Apulie, 2024',
    intro:
      'Míra sjednání klimaticky indexovaného pojištění úrody v Apulii zůstává nízká vzhledem k rostoucímu ohrožení jak suchem, tak pozdními mrazy, což ponechává mnoho farem finančně vystavených jedné špatné sezóně.',
    ingredients: {
      hazard: [
        { name: 'Spolehlivost sezónních předpovědí', why: 'Určuje předstih, který může včasné varování skutečně nabídnout.' },
        { name: 'Četnost kombinovaných epizod tepla a sucha', why: 'Přesně ta kombinace rizik, pro kterou jsou pojistné produkty oceňovány.' },
      ],
      exposure: [
        { name: 'Nepojištěná obdělávaná plocha', why: 'Přímé měřítko finančního ohrožení špatnou sezónou.' },
        { name: 'Farmy bez předplatného předpovědí', why: 'Identifikuje farmy mimo informační okruh včasného varování.' },
      ],
      vulnerability: [
        { name: 'Poměr dluhu k příjmu farem', why: 'Určuje, jak moc může jedna špatná sezóna ohrozit životaschopnost farmy.' },
        { name: 'Podíl malých farem', why: 'Malé farmy jsou obecně nejméně schopné se samopojistit prostřednictvím úspor.' },
      ],
      adaptation: [
        { name: 'Sjednání pojištění', why: 'Sleduje zavádění hlavního nástroje finanční odolnosti.' },
        { name: 'Odběratelé sezónních předpovědí', why: 'Měří dosah poradenské služby včasného varování.' },
      ],
    },
    actions: [
      { name: 'Dotace na klimaticky indexované pojištění', type: 'Veřejná politika' },
      { name: 'Poradenská služba pro sezónní předpovědi', type: 'Včasné varování' },
      { name: 'Osvětový program pro družstva', type: 'Poradenství' },
    ],
    results: [
      { label: 'Sjednání pojištění' },
      { label: 'Odběratelé předpovědí' },
      { label: 'Nepojištěná obdělávaná plocha' },
    ],
    insight: {
      text: 'Sjednávání rostlo rychleji díky osvětě prostřednictvím družstev než díky samotné dotaci; zemědělci byli ochotnější sjednat pojištění poté, co slyšeli o sousedovi, který obdržel plnění.',
      uncertainty: 'Údaje o sjednání jsou samostatně hlášeny pojišťovnami; srovnání mezi regiony by mělo být považováno za orientační, nikoli přesné.',
    },
    related: [
      { action: 'Poradenská služba pro předpovědi', outcomeLabel: 'Odběratelé předpovědí' },
      { action: 'Osvěta prostřednictvím družstev', outcomeLabel: 'Sjednání pojištění' },
      { action: 'Pouze dotace na pojištění', outcomeLabel: 'Sjednání pojištění' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Lesní plocha s vysokou palivovou zátěží',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'Desetiletí ústupu pastvy a lesního hospodářství zanechala rozsáhlé lesní oblasti Provence s hustou, souvislou palivovou zátěží, což umožňuje požárům šířit se rychleji a hořet intenzivněji.',
    ingredients: {
      hazard: [
        { name: 'Meteorologický index rizika požáru', why: 'Kombinuje teplotu, vlhkost a vítr do denní standardní míry nebezpečí požáru.' },
        { name: 'Obsah vlhkosti paliva', why: 'Přímý fyzický faktor toho, jak snadno se vegetace vznítí a šíří oheň.' },
      ],
      exposure: [
        { name: 'Lesní plocha na rozhraní zástavby a divočiny', why: 'Tam, kde se palivo a zástavba překrývají, jsou důsledky vzniku požáru největší.' },
        { name: 'Neošetřená plocha s vysokou palivovou zátěží', why: 'Definuje rozsah zbývajícího úkolu snížení paliva.' },
      ],
      vulnerability: [
        { name: 'Míra opouštění půdy', why: 'Opuštěná zemědělská půda je hlavní hnací silou hromadění paliva.' },
        { name: 'Komunity s jedinou přístupovou cestou', why: 'Omezené únikové cesty zhoršují důsledky rychlého požáru.' },
      ],
      adaptation: [
        { name: 'Délka sítě protipožárních pásů', why: 'Sleduje hlavní fyzické opatření pro zpomalení šíření požáru.' },
        { name: 'Plocha řízeného vypalování/pastvy', why: 'Měří aktivní snížení paliva nad rámec pasivních pásů.' },
      ],
    },
    actions: [
      { name: 'Rozšíření sítě protipožárních pásů', type: 'Správa území' },
      { name: 'Program řízené pastvy', type: 'Správa území' },
      { name: 'Pilotní projekt řízeného vypalování', type: 'Správa území' },
    ],
    results: [
      { label: 'Lesní plocha s vysokou palivovou zátěží' },
      { label: 'Délka sítě protipožárních pásů' },
      { label: 'Plocha řízené pastvy' },
    ],
    insight: {
      text: 'Protipožární pásy kombinované s řízenou pastvou snížily palivovou zátěž přibližně o 40 % rychleji než samotné pásy, ačkoli růst plochy pastvy se zpomalil, protože nejdostupnější půda je již zapojena.',
      uncertainty: 'Palivová zátěž je odhadována pomocí periodických měření LiDAR, přibližně každé dva roky; roční vývoj je interpolován mezi daty měření.',
    },
    related: [
      { action: 'Program řízeného vypalování', outcomeLabel: 'Plocha s vysokou palivovou zátěží' },
      { action: 'Rozšíření protipožárních pásů', outcomeLabel: 'Délka sítě pásů' },
      { action: 'Řízená pastva', outcomeLabel: 'Plocha řízené pastvy' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Průměrná doba do prvního zásahu',
    baselineNote: 'Vysoce rizikové oblasti, Andalusie, 2024',
    intro:
      'Průměrná doba zásahu ve vysoce rizikových oblastech výrazně klesla od uvedení sítě detekce pomocí satelitů a kamer do provozu, ačkoli v nejodlehlejších lesních oblastech přetrvávají mezery v pokrytí.',
    ingredients: {
      hazard: [
        { name: 'Meteorologický index rizika požáru', why: 'Dny s vysokým nebezpečím jsou ty, kdy na rychlé detekci záleží nejvíce.' },
        { name: 'Historická hustota ohnisek požárů', why: 'Identifikuje, kde má investice do detekce nejlepší očekávanou návratnost.' },
      ],
      exposure: [
        { name: 'Lesní plocha bez pokrytí kamerami', why: 'Mezery v detekci se přímo promítají do pomalejšího zásahu.' },
        { name: 'Komunity s dobou zásahu nad 20 minut', why: 'Definuje obyvatelstvo nejvíce ohrožené pomalým prvním zásahem.' },
      ],
      vulnerability: [
        { name: 'Oblasti s jedinou přístupovou cestou', why: 'Zpomaluje jak příjezd detekčních týmů, tak evakuaci.' },
        { name: 'Zásahové oblasti závislé na dobrovolnících', why: 'Zásahová kapacita je nižší tam, kde jsou profesionální týmy dále.' },
      ],
      adaptation: [
        { name: 'Pokrytí detekční sítě', why: 'Sleduje podíl vysoce rizikového lesa pod aktivním dohledem.' },
        { name: 'Průměrná doba do prvního zásahu', why: 'Výsledek, který má investice do detekce zlepšit.' },
      ],
    },
    actions: [
      { name: 'Síť detekce pomocí satelitů a kamer', type: 'Monitoring' },
      { name: 'Další základna vrtulníků pro rychlý zásah', type: 'Zásah' },
      { name: 'Rozšíření školení dobrovolnických týmů', type: 'Připravenost' },
    ],
    results: [
      { label: 'Průměrná doba do prvního zásahu' },
      { label: 'Pokrytí detekční sítě' },
      { label: 'Vyhořelá plocha na ohnisko požáru' },
    ],
    insight: {
      text: 'Vyhořelá plocha na ohnisko požáru klesla nejvíce v oblastech, které získaly jak pokrytí kamerami, tak bližší základnu vrtulníků; samotná detekce bez rychlejšího zásahového prostředku v blízkosti vykázala menší účinek.',
      uncertainty: 'Vyhořelá plocha na ohnisko požáru je citlivá na roční povětrnostní variabilitu; víceleté vyhlazení snižuje tento šum, aniž by jej zcela odstranilo.',
    },
    related: [
      { action: 'Detekční síť s kamerami', outcomeLabel: 'Pokrytí detekcí' },
      { action: 'Přidání základny vrtulníků', outcomeLabel: 'Doba do prvního zásahu' },
      { action: 'Školení dobrovolnických týmů', outcomeLabel: 'Vyhořelá plocha na ohnisko požáru' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Domy s vyčištěnou obrannou zónou',
    baselineNote: 'Rozhraní zástavby a divočiny, Attika',
    intro:
      'Většina domů na rozhraní zástavby a divočiny v Attice stále nemá vyčištěnou obrannou zónu a mnoho komunit nikdy nenacvičilo evakuační trasu.',
    ingredients: {
      hazard: [
        { name: 'Meteorologický index rizika požáru', why: 'Definuje, jak často nastávají podmínky, na které musí být komunity připraveny.' },
        { name: 'Vzdálenost šíření jisker', why: 'Určuje, jak daleko od požární fronty zůstává dům ohrožen.' },
      ],
      exposure: [
        { name: 'Domy na rozhraní zástavby a divočiny', why: 'Obyvatelstvo, které má tento adaptační případ konkrétně chránit.' },
        { name: 'Komunity s jedinou evakuační trasou', why: 'Soustřeďuje důsledky, pokud je tato trasa zablokována.' },
      ],
      vulnerability: [
        { name: 'Domácnosti bez požárního plánu', why: 'Absence plánu je nejsilnějším prediktorem opožděné evakuace.' },
        { name: 'Starší nebo méně mobilní obyvatelé', why: 'Pomalejší evakuace zhoršuje důsledky rychlého požáru.' },
      ],
      adaptation: [
        { name: 'Dodržování obranné zóny', why: 'Hlavní opatření na úrovni domu, které snižuje riziko vznícení jiskrami.' },
        { name: 'Domácnosti s natrénovaným evakuačním plánem', why: 'Sleduje připravenost na úrovni komunity, nejen fyzickou zónu.' },
      ],
    },
    actions: [
      { name: 'Dotační a inspekční program obranné zóny', type: 'Veřejná politika' },
      { name: 'Komunitní evakuační cvičení', type: 'Připravenost' },
      { name: 'Síť požárních kontaktních osob ve čtvrti', type: 'Komunita' },
    ],
    results: [
      { label: 'Dodržování obranné zóny' },
      { label: 'Domácnosti s evakuačním plánem' },
      { label: 'Zničené stavby na jednu událost' },
    ],
    insight: {
      text: 'Čtvrti s aktivní požární kontaktní osobou dosáhly míry dodržování o přibližně 50 % vyšší než ty, které se spoléhaly pouze na dotační program; důvěryhodný místní kontakt se zdá být důležitější než povinnost inspekce.',
      uncertainty:
        'Údaje o zničených stavbách pocházejí z malého počtu událostí za tři sezóny a jsou citlivé na přesné místo, kde tyto požáry nastaly.',
    },
    related: [
      { action: 'Síť požárních kontaktních osob', outcomeLabel: 'Dodržování obranné zóny' },
      { action: 'Evakuační cvičení', outcomeLabel: 'Domácnosti s plánem' },
      { action: 'Dotační a inspekční program', outcomeLabel: 'Zničené stavby na jednu událost' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Pobřežní linie ustupující o více než metr ročně',
    baselineNote: 'Pobřeží Zélandu, 2024',
    intro:
      'Téměř třetina otevřeného pobřeží Zélandu nyní ustupuje o více než metr ročně, čímž se rostoucí podíl pobřežní infrastruktury dostává do nárazníkové zóny eroze vymezené před desetiletími.',
    ingredients: {
      hazard: [
        { name: 'Rychlost ústupu pobřežní linie', why: 'Přímé fyzické měřítko nebezpečí eroze.' },
        { name: 'Četnost bouřkových přílivů', why: 'Bouře mění postupnou erozi na náhlou ztrátu.' },
      ],
      exposure: [
        { name: 'Majetek v nárazníkové zóně eroze', why: 'Majetek a infrastruktura ohrožené v předpokládané ústupové zóně.' },
        { name: 'Obyvatelstvo v nízko položených pobřežních oblastech', why: 'Obyvatelé vystavení současně erozi i mořskému zaplavení.' },
      ],
      vulnerability: [
        { name: 'Závislost na jediné přístupové cestě', why: 'Pobřežní komunity mají často omezené evakuační a zásobovací trasy.' },
        { name: 'Místní ekonomika závislá na turistice', why: 'Eroze ohrožuje přitažlivost pláží, na níž místní ekonomika závisí.' },
      ],
      adaptation: [
        { name: 'Objem doplňování písku', why: 'Hlavní opatření používané k vyrovnání eroze na tomto pobřeží.' },
        { name: 'Pobřežní linie pod řízenou nárazníkovou zónou', why: 'Sleduje podíl pobřežní linie s formálním plánem řízení eroze.' },
      ],
    },
    actions: [
      { name: 'Program doplňování písku', type: 'Přírodě blízké řešení' },
      { name: 'Posílení dun', type: 'Infrastruktura' },
      { name: 'Aktualizace zonace pobřežní nárazníkové zóny', type: 'Veřejná politika' },
    ],
    results: [
      { label: 'Pobřežní linie ustupující o více než 1 m/rok' },
      { label: 'Pobřežní linie pod řízenou nárazníkovou zónou' },
      { label: 'Majetek v nárazníkové zóně eroze' },
    ],
    insight: {
      text: 'Úseky, které těžily jak z doplňování písku, tak z posílení dun, vykazují stabilizaci eroze, zatímco pouze doplňované úseky nadále ustupují, i když pomaleji.',
      uncertainty: 'Míry ústupu jsou měřeny každoročním leteckým průzkumem; dopad bouře může dočasně zkreslit údaj za jeden rok.',
    },
    related: [
      { action: 'Posílení dun', outcomeLabel: 'Rychlost ústupu pobřežní linie' },
      { action: 'Aktualizace zonace nárazníkové zóny', outcomeLabel: 'Pobřežní linie pod řízenou nárazníkovou zónou' },
      { action: 'Doplňování písku', outcomeLabel: 'Majetek v nárazníkové zóně eroze' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Pobřežní linie s dostatečnou ochranou proti mořskému zaplavení',
    baselineNote: 'Pobřeží Apulie, 2024',
    intro:
      'Něco málo přes polovinu zastavěného pobřeží Apulie nyní splňuje aktualizovanou regionální normu ochrany proti mořskému zaplavení po sérii škodlivých pobřežních záplavových událostí v posledním desetiletí.',
    ingredients: {
      hazard: [
        { name: 'Výška zaplavení, referenční událost', why: 'Definuje fyzický práh, pro který je navržena pobřežní ochrana.' },
        { name: 'Trend zvyšování hladiny moří', why: 'Pravidelně zvyšuje referenční úroveň, kterou musí ochrana překonat.' },
      ],
      exposure: [
        { name: 'Majetek za nevyhovující ochranou', why: 'Majetek stále ohrožený navzdory existující, ale nedostatečné ochraně.' },
        { name: 'Kritická infrastruktura v zóně mořského zaplavení', why: 'Přístavy a elektrické a vodní sítě vytvářejí důsledky přesahující přímou škodu.' },
      ],
      vulnerability: [
        { name: 'Zastarávající technické ochranné konstrukce', why: 'Starší hráze byly často navrženy podle nižší historické normy.' },
        { name: 'Malý zbývající přírodní nárazník', why: 'Tam, kde zmizely duny nebo mokřady, nese technická ochrana veškerou zátěž sama.' },
      ],
      adaptation: [
        { name: 'Pobřežní linie splňující normu ochrany', why: 'Hlavní výsledek, kolem kterého je tento adaptační případ postaven.' },
        { name: 'Délka hybridní ochrany', why: 'Sleduje zavádění kombinovaného technického a přírodě blízkého přístupu, který funguje nejlépe při extrémních událostech.' },
      ],
    },
    actions: [
      { name: 'Posílení hráze', type: 'Infrastruktura' },
      { name: 'Obnova živého pobřeží a mokřadu', type: 'Přírodě blízké řešení' },
      { name: 'Modernizace stavby proti mořskému zaplavení', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Pobřežní linie splňující normu zaplavení' },
      { label: 'Délka hybridní ochrany' },
      { label: 'Majetek za nevyhovující ochranou' },
    ],
    insight: {
      text: 'Hybridní úseky odolaly lépe během události mořského zaplavení v roce 2023 než čistě technické úseky se srovnatelným ohrožením, což posiluje argument pro kombinaci obnovy mokřadů a tvrdé infrastruktury místo volby jednoho nebo druhého.',
      uncertainty: 'Srovnání výkonu je založeno na jedné bouřkové události; je potřeba více událostí, než lze hybridní výhodu považovat za staticky spolehlivou.',
    },
    related: [
      { action: 'Modernizace ochranné stavby', outcomeLabel: 'Pobřežní linie splňující normu' },
      { action: 'Obnova mokřadu', outcomeLabel: 'Délka hybridní ochrany' },
      { action: 'Posílení hráze', outcomeLabel: 'Majetek za nevyhovující ochranou' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Domácnosti v ústupové zóně velmi vysokého rizika',
    baselineNote: 'Pobřežní pás delty Ebra, 2024',
    intro:
      'Vymezený úsek pobřeží delty Ebra se nyní podle scénáře zvyšování hladiny moří přijatého regionem předpokládá do 30 let pod úrovní běžných přílivů, čímž se spouští první formální plánovaný proces řízeného ústupu tohoto druhu v zemi.',
    ingredients: {
      hazard: [
        { name: 'Předpokládané zvýšení hladiny moří za 30 let', why: 'Definuje plánovací horizont a geografický rozsah ústupu.' },
        { name: 'Četnost obtěžujících záplav', why: 'Raný, hmatatelný signál posunu referenční úrovně v ústupové zóně.' },
      ],
      exposure: [
        { name: 'Domácnosti v předpokládané ústupové zóně', why: 'Obyvatelstvo, které má tento plánovací proces doprovázet.' },
        { name: 'Veřejná infrastruktura v ústupové zóně', why: 'Silnice, sítě a školy, které také bude nutné přemístit nebo vyřadit z provozu.' },
      ],
      vulnerability: [
        { name: 'Vlastníci bez úspor na přesídlení', why: 'Finanční kapacita určuje, zda je ústup dobrovolný nebo vynucený.' },
        { name: 'Vícegenerační bydlení', why: 'Nejzakořeněnější domácnosti čelí často vyšším nefinančním nákladům na přesídlení.' },
      ],
      adaptation: [
        { name: 'Domácnosti registrované v programu přesídlení', why: 'Sleduje dobrovolné přijetí hlavního politického nástroje.' },
        { name: 'Přijatý plán využití území pro uvolněnou pobřežní půdu', why: 'Určuje, zda po ústupu následuje jasná, plánovaná budoucnost pro tuto půdu.' },
      ],
    },
    actions: [
      { name: 'Zahájení plánovacího procesu řízeného ústupu', type: 'Veřejná politika' },
      { name: 'Dobrovolný kompenzační program pro přesídlení', type: 'Veřejná politika' },
      { name: 'Plán renaturalizace uvolněné půdy', type: 'Přírodě blízké řešení' },
    ],
    results: [
      { label: 'Registrované domácnosti' },
      { label: 'Četnost obtěžujících záplav' },
      { label: 'Uvolněná půda pod plánem renaturalizace' },
    ],
    insight: {
      text: 'Registrace postupuje stabilně, ale zůstává výrazně pod podílem domácností označených prognózou za nejohroženější; plánovači poznamenávají, že úroveň kompenzace, více než povědomí o riziku, je nyní hlavní brzdou rychlejšího přijetí.',
      uncertainty:
        'Toto je první program řízeného ústupu tohoto druhu v zemi; srovnatelné údaje o dlouhodobých výsledcích pro přesídlené domácnosti zůstávají omezené.',
    },
    related: [
      { action: 'Zonace pobřežní nárazníkové zóny', outcomeLabel: 'Registrované domácnosti' },
      { action: 'Renaturalizace uvolněné půdy', outcomeLabel: 'Půda pod plánem renaturalizace' },
      { action: 'Kompenzační program pro přesídlení', outcomeLabel: 'Registrované domácnosti' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Pokrytí nepropustnými povrchy',
    baselineNote: 'Metropolitní jádro Mnichova, 2024',
    intro:
      'Městské jádro Mnichova zůstává silně zpevněné, což omezuje jak přirozené odvodnění, tak pasivní chlazení, právě když jsou letní vlny veder a přívalové deště čím dál častější.',
    ingredients: {
      hazard: [
        { name: 'Četnost kombinovaných epizod tepla a přívalových dešťů', why: 'Města nyní čelí oběma nebezpečím ve stejné sezóně, někdy ve stejném týdnu.' },
        { name: 'Vrcholový průtok dešťové vody', why: 'Definuje odvodňovací zátěž, kterou musí zelená infrastruktura pojmout.' },
      ],
      exposure: [
        { name: 'Pokrytí nepropustnými povrchy', why: 'Přímý faktor jak povrchového odtoku, tak zadržování tepla.' },
        { name: 'Obyvatelstvo ve čtvrtích s nízkým podílem zeleně', why: 'Identifikuje obyvatele bez kombinovaných výhod chlazení a odvodnění.' },
      ],
      vulnerability: [
        { name: 'Čtvrti pod prahem zelených ploch', why: 'Signalizuje, kde je rozdíl v kvalitě života a odolnosti největší.' },
        { name: 'Zóny s rizikem přepadu jednotné kanalizace', why: 'Starší odvodňovací sítě zhoršují ohrožení odtokem.' },
      ],
      adaptation: [
        { name: 'Plocha zelené infrastruktury', why: 'Sleduje kombinovanou plochu parků, zelených střech a zelených příkopů.' },
        { name: 'Přeměna na propustné povrchy', why: 'Měří přímé snížení nepropustné plochy, která způsobuje obě nebezpečí.' },
      ],
    },
    actions: [
      { name: 'Povinnost zelené střechy pro novou výstavbu', type: 'Regulace' },
      { name: 'Program zelených příkopů', type: 'Přírodě blízké řešení' },
      { name: 'Rekonstrukce s propustným povrchem', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Pokrytí nepropustnými povrchy' },
      { label: 'Plocha zelené infrastruktury' },
      { label: 'Vrcholový průtok dešťové vody' },
    ],
    insight: {
      text: 'Snížení povrchového odtoku se soustředilo ve čtvrtích, které kombinovaly zelené příkopy s propustným povrchem; samotné zelené střechy, ačkoli užitečné pro chlazení, vykázaly menší odvodňovací účinek.',
      uncertainty: 'Údaje o odtoku jsou modelovány na základě hydrologické simulace kalibrované na podmnožině sledovaných výtokových bodů, nikoli měřené v celém městě.',
    },
    related: [
      { action: 'Program zelených příkopů', outcomeLabel: 'Vrcholový průtok dešťové vody' },
      { action: 'Rekonstrukce s propustným povrchem', outcomeLabel: 'Pokrytí nepropustnými povrchy' },
      { action: 'Povinnost zelené střechy', outcomeLabel: 'Plocha zelené infrastruktury' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Transformovny v oblasti povodňového rizika',
    baselineNote: 'Metropolitní síť Soluně, 2024',
    intro:
      'Významná část transformoven a čerpacích stanic Soluně se nachází v mapovaných oblastech povodňového rizika, což vytváří kombinovanou cestu selhání, kdy povodeň může přerušit elektřinu i vodu zároveň.',
    ingredients: {
      hazard: [
        { name: 'Souběh kombinovaných nebezpečí', why: 'Specifickým rizikem je současné selhání dvou systémů, nikoli jednoho nebo druhého samostatně.' },
        { name: 'Četnost extrémního větru a povodní', why: 'Dva typy nebezpečí nejpravděpodobněji narušující infrastrukturu současně.' },
      ],
      exposure: [
        { name: 'Kritická zařízení v oblasti nebezpečí', why: 'Transformovny, čerpací stanice a sklady umístěné v mapovaných rizikových oblastech.' },
        { name: 'Obyvatelstvo obsluhované zařízeními s jedním bodem selhání', why: 'Ukazuje, kolik obyvatel závisí na infrastruktuře bez redundance.' },
      ],
      vulnerability: [
        { name: 'Zařízení bez záložního napájení', why: 'Určuje, zda se jednotlivé selhání promění v širší výpadek služby.' },
        { name: 'Podíl zastaralé infrastruktury', why: 'Starší zařízení jsou obecně méně odolná při kombinované zátěži.' },
      ],
      adaptation: [
        { name: 'Posílená nebo přemístěná kritická zařízení', why: 'Přímé měřítko sníženého ohrožení pro zařízení s největšími důsledky.' },
        { name: 'Zařízení se záložním napájením nebo redundancí', why: 'Sleduje opatření, které omezuje rozsah kaskádového selhání.' },
      ],
    },
    actions: [
      { name: 'Program protipovodňové ochrany transformoven', type: 'Infrastruktura' },
      { name: 'Záložní napájení, čerpací stanice', type: 'Infrastruktura' },
      { name: 'Přemístění kritických zařízení, 2 zařízení', type: 'Infrastruktura' },
    ],
    results: [
      { label: 'Transformovny v oblasti povodňového rizika' },
      { label: 'Zařízení se záložním napájením' },
      { label: 'Události kombinovaného selhání za rok' },
    ],
    insight: {
      text: 'Instalace záložního napájení přinesla nejrychlejší snížení událostí kombinovaného selhání; protipovodňová ochrana jednotlivých transformoven trvá déle a je zaváděna v rámci víceletého programu.',
      uncertainty: 'Počty událostí kombinovaného selhání vycházejí z protokolů incidentů provozovatelů, které mohou podhodnocovat krátké, samovolně vyřešené výpadky.',
    },
    related: [
      { action: 'Protipovodňová ochrana transformoven', outcomeLabel: 'Transformovny v rizikové oblasti' },
      { action: 'Instalace záložního napájení', outcomeLabel: 'Zařízení se záložním napájením' },
      { action: 'Přemístění kritických zařízení', outcomeLabel: 'Události kombinovaného selhání' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Oddělení se sdíleným registrem klimatického rizika',
    baselineNote: 'Metropolitní oblast Lyonu, 2024',
    intro:
      'Informace o klimatickém riziku v metropolitní oblasti Lyonu byly historicky drženy odděleně odděleními dopravy, vody, zdraví a územního plánování, což zpomalovalo koordinovanou reakci na kombinované události.',
    ingredients: {
      hazard: [
        { name: 'Četnost víceriziko událostí', why: 'Nedostatky ve správě mají největší význam, když musí reagovat více oddělení najednou.' },
        { name: 'Meziodělní reakční doba, testovaná při cvičení', why: 'Přímé měřítko skutečné kvality koordinace současné struktury správy.' },
      ],
      exposure: [
        { name: 'Obyvatelstvo obsluhované nekoordinovanými reakčními oblastmi', why: 'Tam, kde se administrativní hranice neshodují s geografií kombinované události.' },
        { name: 'Oddělení bez sdílených rizikových dat', why: 'Definuje rozsah koordinační mezery, kterou tento adaptační případ řeší.' },
      ],
      vulnerability: [
        { name: 'Překrývající se rizikové zóny mezi hranicemi oddělení', why: 'Vysvětluje, proč plánování jediného oddělení nepostihuje kombinované riziko.' },
        { name: 'Chybějící společný protokol velení operacím', why: 'Přesná a napravitelná mezera ve správě, nikoli obecný problém kapacity.' },
      ],
      adaptation: [
        { name: 'Oddělení se sdíleným registrem klimatického rizika', why: 'Ústřední strukturální opatření integrované správy.' },
        { name: 'Provedená společná cvičení reakce na více rizik', why: 'Sleduje, zda se sdílená data skutečně promítají do procvičené koordinace.' },
      ],
    },
    actions: [
      { name: 'Sdílená platforma dat o klimatickém riziku', type: 'Správa' },
      { name: 'Přijetí společného protokolu velení operacím', type: 'Správa' },
      { name: 'Meziodělní cvičení reakce', type: 'Připravenost' },
    ],
    results: [
      { label: 'Oddělení se sdíleným registrem rizika' },
      { label: 'Meziodělní reakční doba, cvičení' },
      { label: 'Provedená společná cvičení za rok' },
    ],
    insight: {
      text: 'Reakční doby testované při cvičení se nejvíce zlepšily po přijetí společného protokolu velení, nikoli pouze díky sdílení dat; skutečně procvičená koordinace znamenala víc než samotné sdílené přehledy.',
      uncertainty: 'Údaje o reakční době pocházejí z plánovaných cvičení, která nemusí plně odrážet koordinaci pod tlakem skutečné události.',
    },
    related: [
      { action: 'Sdílená platforma rizikových dat', outcomeLabel: 'Oddělení se sdíleným registrem' },
      { action: 'Společná cvičení reakce', outcomeLabel: 'Reakční doba, cvičení' },
      { action: 'Protokol velení operacím', outcomeLabel: 'Reakční doba, cvičení' },
    ],
  },
}
