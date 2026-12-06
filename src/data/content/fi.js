// Finnish content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'Euroopan jokivaluma-alueilla ja rannikkokaupungeissa yhä yleisemmät äärimmäiset sateet ja nouseva merenpinta työntävät tulvariskin historiallisten normien ulkopuolelle. Nämä sopeutumistapaukset kattavat tärkeimmät sopeutumiskeinot: ihmisten ja omaisuuden suojaaminen, yhteisöjen valmistaminen toimimaan, luonnollisten puskurien palauttaminen ja kaupunkien varassa olevien viemäröintijärjestelmien nykyaikaistaminen.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Vähennä väestön altistumista tulville',
        goal: 'Vähennä tulvariskille altistuvien ihmisten ja omaisuuden määrää.',
        tags: ['Altistuminen', 'Maankäyttö'],
      },
      'improve-flood-preparedness': {
        title: 'Paranna tulvavarautumista',
        goal: 'Paranna varhaisvaroitusta ja hätävalmiutta.',
        tags: ['Varautuminen', 'Varhaisvaroitus'],
      },
      'nature-based-flood-protection': {
        title: 'Vahvista luontopohjaista tulvasuojelua',
        goal: 'Käytä ekosysteemien ennallistamista tulvien vaikutusten vähentämiseksi.',
        tags: ['Sopeutuminen', 'Luontopohjaiset ratkaisut'],
      },
      'improve-urban-drainage': {
        title: 'Paranna kaupungin viemäröintiä',
        goal: 'Vähennä hulevesitulvien vaikutuksia kaupungissa.',
        tags: ['Infrastruktuuri', 'Kaupunki'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Helleaallot pitenevät ja voimistuvat Etelä- ja Keski-Euroopassa, mikä kuormittaa kansanterveysjärjestelmiä ja viileämpään ilmastoon suunniteltua kaupunki-infrastruktuuria. Nämä sopeutumistapaukset käsittelevät kaupunkialtistumista, haavoittuvien asukkaiden suojelua ja rakennusten lämpöominaisuuksia.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Vähennä lämpöaltistumista kaupungissa',
        goal: 'Alenna ympäristön ja pintojen lämpötiloja tiheästi rakennetuilla kaupunkialueilla.',
        tags: ['Altistuminen', 'Kaupunkivihreä'],
      },
      'protect-vulnerable-heat': {
        title: 'Suojaa haavoittuvia ryhmiä helleaalloilta',
        goal: 'Paranna varhaisvaroitusta ja hätäapua riskiryhmien asukkaille.',
        tags: ['Varautuminen', 'Kansanterveys'],
      },
      'building-thermal-resilience': {
        title: 'Paranna rakennusten lämpökestävyyttä',
        goal: 'Vähennä sisälämpöaltistumista peruskorjausten ja suunnittelustandardien avulla.',
        tags: ['Sopeutuminen', 'Rakennukset'],
      },
    },
  },
  drought: {
    intro:
      'Vähenevät sateet ja kasvava kastelutarve kuormittavat Välimeren alueen vesivaroja. Nämä sopeutumistapaukset kattavat vedenkulutuksen vähentämisen, maataloustuotannon suojelun kuivina vuosina sekä epätavanomaisten vesilähteiden kehittämisen.',
    recipes: {
      'water-use-efficiency': {
        title: 'Paranna vedenkäytön tehokkuutta',
        goal: 'Vähennä muun kuin maatalouden vedenkulutusta ja verkoston vuotohäviöitä.',
        tags: ['Sopeutuminen', 'Vesihuolto'],
      },
      'agricultural-drought-resilience': {
        title: 'Vahvista maatalouden kuivuudenkestävyyttä',
        goal: 'Ylläpidä maataloustuotantoa kuivina vuosina.',
        tags: ['Sopeutuminen', 'Maatalous'],
      },
      'increase-water-reuse': {
        title: 'Lisää veden uudelleenkäyttöä',
        goal: 'Kehitä epätavanomaisia vesilähteitä sadevesiriippuvuuden vähentämiseksi.',
        tags: ['Sopeutuminen', 'Vesihuolto'],
      },
    },
  },
  agriculture: {
    intro:
      'Muuttuvat sademallit, lämpöstressi ja uudet tuholaispaineet muuttavat sitä, mitä viljelijät voivat kasvattaa ja miten. Nämä sopeutumistapaukset kattavat viljelykasvien monipuolistamisen, maaperän ja veden yhteisen hallinnan sekä turvaverkkojen vahvistamisen, jotka auttavat tiloja selviämään huonosta kasvukaudesta.',
    recipes: {
      'diversify-crops': {
        title: 'Monipuolista viljelykasveja ilmastokestävyyden vuoksi',
        goal: 'Vähennä yhden viljelykasvin varaan rakentuvaa ilmastoriskiä monipuolistamalla.',
        tags: ['Sopeutuminen', 'Viljelysuunnittelu'],
      },
      'soil-water-management': {
        title: 'Paranna maaperän ja veden hallintaa',
        goal: 'Vahvista maaperän kestävyyttä sekä kuivuuden että rankkasateiden varalta.',
        tags: ['Sopeutuminen', 'Maaperän terveys'],
      },
      'farmer-early-warning-insurance': {
        title: 'Vahvista viljelijöiden varhaisvaroitusta ja vakuutusta',
        goal: 'Auta tiloja ennakoimaan ja kestämään taloudellisesti huono kasvukausi.',
        tags: ['Varautuminen', 'Riskinsiirto'],
      },
    },
  },
  wildfire: {
    intro:
      'Pidemmät kuivat kaudet ja lisääntynyt palokuorman kertyminen laajentavat maastopalojen riskiä Etelä-Euroopassa kauas perinteisen kesähuipun ulkopuolelle. Nämä sopeutumistapaukset käsittelevät palokuorman vähentämistä, havaitsemisen ja torjunnan parantamista sekä asutuksen ja erämaan rajapinnassa asuvien yhteisöjen varautumista.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Vähennä maastopalojen palokuormaa',
        goal: 'Vähennä palavan kasvillisuuden määrää ja yhtenäisyyttä suuren riskin alueilla.',
        tags: ['Riskin vähentäminen', 'Maankäytön hallinta'],
      },
      'wildfire-detection-response': {
        title: 'Paranna maastopalojen varhaista havaitsemista ja torjuntaa',
        goal: 'Vähennä tulipalon leviämistä nopeamman havaitsemisen ja ensitoimien avulla.',
        tags: ['Varautuminen', 'Varhaisvaroitus'],
      },
      'community-wildfire-preparedness': {
        title: 'Vahvista yhteisöjen varautumista maastopaloihin',
        goal: 'Vahvista riskialueiden yhteisöjen kykyä valmistautua paloihin ja selviytyä niistä.',
        tags: ['Varautuminen', 'Yhteisö'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Nouseva merenpinta, myrskytulvat ja rannikkoeroosio kohtaavat Euroopan matalilla rannikoilla. Nämä sopeutumistapaukset kattavat eroosioaltistumisen vähentämisen, rannikkosuojelun vahvistamisen ja sellaisten alueiden suunnittelun, joilla vetäytyminen on pitkällä aikavälillä kestävin ratkaisu.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Vähennä altistumista rannikkoeroosiolle',
        goal: 'Rajoita rakentamista ja omaisuuden altistumista aktiivisesti eroosiolle alttiilla rannikkoalueilla.',
        tags: ['Altistuminen', 'Maankäyttö'],
      },
      'strengthen-coastal-defences': {
        title: 'Vahvista rannikkosuojaa',
        goal: 'Yhdistä teknisiä ja luontopohjaisia toimia myrskytulvien vaikutusten vähentämiseksi.',
        tags: ['Sopeutuminen', 'Rannikkosuoja'],
      },
      'managed-retreat-planning': {
        title: 'Tue hallitun vetäytymisen ja siirtymisen suunnittelua',
        goal: 'Suunnittele ja tue riskialttiimpien rannikkoalueiden asukkaiden siirtymistä.',
        tags: ['Sopeutuminen', 'Suunnittelu'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Kaupungit keskittävät altistumisen lähes kaikille ilmastouhkille yhtä aikaa: kuumuudelle, tulville ja paineelle infrastruktuuriin, jota ei ole suunniteltu nykyisiä ääri-ilmiöitä varten. Nämä sopeutumistapaukset noudattavat poikkihallinnollista lähestymistapaa: kaupunkirakenteen vihertäminen, kriittisen infrastruktuurin vahvistaminen ja riskien hallinta osastojen välillä, jotka toimivat liian usein eristyksissä toisistaan.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Laajenna kaupungin vihreää infrastruktuuria',
        goal: 'Laajenna vihreää infrastruktuuria tarjoamaan samalla viilennystä, viemäröintiä ja viihtyisyyttä.',
        tags: ['Sopeutuminen', 'Kaupunkivihreä'],
      },
      'critical-infrastructure-resilience': {
        title: 'Vahvista kriittisen infrastruktuurin kestävyyttä',
        goal: 'Vahvista sähkö-, vesi- ja liikenneverkkoja yhdistettyä ilmastorasitusta vastaan.',
        tags: ['Sopeutuminen', 'Infrastruktuuri'],
      },
      'integrated-urban-risk-governance': {
        title: 'Paranna kaupungin yhtenäistä riskienhallintaa',
        goal: 'Koordinoi ilmastoriskien hallintaa kaupungin osastojen ja virastojen välillä.',
        tags: ['Hallinto', 'Varautuminen'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Ihmisiä tulvariskin suuralueilla',
    baselineNote: 'Ebron suistoalueen valuma-alue, 2024',
    intro:
      'Tulva-altistuminen Ebron suistoalueen valuma-alueella on kasvanut viimeisen vuosikymmenen aikana, kun rakentaminen on edennyt tulvatasangolle nopeammin kuin suojarakenteita on kyetty rakentamaan. Suunnilleen joka kuudes asukas asuu nyt alueella, jolla tulvan vuotuinen todennäköisyys on vähintään 1 %.',
    ingredients: {
      hazard: [
        { name: 'Äärimmäiset sateet', why: 'Määrittää, kuinka usein sade ylittää viemäröinti- ja jokikapasiteetin.' },
        { name: 'Tulvien esiintymistiheys', why: 'Seuraa, kuinka usein sadan vuoden raja nyt ylittyy.' },
      ],
      exposure: [
        { name: 'Altistunut väestö', why: 'Laskee mallinnettujen tulva-alueiden sisällä asuvat asukkaat.' },
        { name: 'Altistunut omaisuus', why: 'Arvioi näiden samojen alueiden rakennukset ja infrastruktuurin.' },
      ],
      vulnerability: [
        { name: 'Haavoittuva väestö', why: 'Merkitsee asukkaat, joilla on heikompi kyky evakuoitua tai toipua.' },
        { name: 'Sosioekonomiset tekijät', why: 'Selittää, miksi sama tulva kohtelee joitakin kotitalouksia ankarammin.' },
      ],
      adaptation: [
        { name: 'Suojattu väestö', why: 'Laskee toimivien tulvasuojausten takana olevat asukkaat.' },
        { name: 'Tulvasuojan kattavuus', why: 'Osuus altistuneesta alueesta, jolla on tekninen tai luontopohjainen puskuri.' },
      ],
    },
    actions: [
      { name: 'Tulvatasangon kaavoituksen uudistus', type: 'Julkinen politiikka' },
      { name: '340 suuren riskin kiinteistön lunastus', type: 'Maankäyttö' },
      { name: 'Tulvatasangon ennallistaminen, alempi Ebro', type: 'Luontopohjainen ratkaisu' },
      { name: 'Siirtymän kannustinohjelma', type: 'Julkinen politiikka' },
    ],
    results: [
      { label: 'Altistunut väestö' },
      { label: 'Altistunut omaisuus (suhteellinen)' },
      { label: 'Suojattu väestö' },
    ],
    insight: {
      text: 'Altistuminen väheni nopeimmin niissä kahdessa kunnassa, jotka yhdistivät kaavoitusuudistuksen lunastuksiin sen sijaan, että olisivat luottaneet pelkästään siirtymän kannustimiin. Alemman Ebron ennallistamishanke selittää noin kolmasosan vähenemästä.',
      uncertainty:
        'Altistumisarviot perustuvat rakennusrekisterin vuoden 2024 päivitykseen; vuotta 2021 edeltävät luvut on mallinnettu vanhemman kiinteistörekisteriaineiston perusteella ja niihin liittyy suurempi epävarmuus.',
    },
    related: [
      { action: 'Tulvatasangon lunastus ja uudelleenyhdistäminen', outcomeLabel: 'Altistunut väestö' },
      { action: 'Vain kaavoitusuudistus', outcomeLabel: 'Altistunut väestö' },
      { action: 'Lunastus ja penkereen siirto', outcomeLabel: 'Altistunut omaisuus' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Tulvavaroitusten kattama väestö',
    baselineNote: 'Loiren valuma-alue, 2024',
    intro:
      'Loiren valuma-alueen varoitusajat ovat historiallisesti olleet liian lyhyitä kotitalouksille, joilla ei ole omaa evakuointisuunnitelmaa. Alueellista varhaisvaroitusjärjestelmän nykyaikaistamista otetaan käyttöön valuma-alueella, jolla äkilliset tulvat voivat muodostua alle kuudessa tunnissa.',
    ingredients: {
      hazard: [
        { name: 'Äkillisten tulvien esiintymistiheys', why: 'Juuri näitä äkillisiä tapahtumia varten varhaisvaroituksen on voitettava aikaa.' },
        { name: 'Jokitason nousunopeus', why: 'Fyysinen signaali, joka laukaisee varoituksen ennen tulvan huippua.' },
      ],
      exposure: [
        { name: 'Väestö varoitusalueella', why: 'Määrittää, kuinka monta asukasta nopeampi varoitus voisi tavoittaa.' },
        { name: 'Kotitaloudet ilman omaa tulvasuunnitelmaa', why: 'Varoituksesta on hyötyä vain, jos sitä seuraa jo harjoiteltu toiminta.' },
      ],
      vulnerability: [
        { name: 'Asukkaat, jotka eivät ole rekisteröityneet mobiilivaroituksiin', why: 'Pääasiallinen kanava, jota nyt käytetään oikea-aikaisen varoituksen toimittamiseen.' },
        { name: 'Kotitaloudet, joilla on rajoittunut liikkuvuus', why: 'Evakuointi kestää kauemmin, joten näitä kotitalouksia on varoitettava ensin.' },
      ],
      adaptation: [
        { name: 'Tulvavaroitusten kattama väestö', why: 'Seuraa itse varhaisvaroitusjärjestelmän kattavuutta.' },
        { name: 'Kotitaloudet, joilla on harjoiteltu tulvasuunnitelma', why: 'Mittaa, muuttuuko kattavuus todella varautumiseksi.' },
      ],
    },
    actions: [
      { name: 'Mittausasemaverkon nykyaikaistaminen', type: 'Seuranta' },
      { name: 'Mobiilivaroituksiin rekisteröitymiskampanja', type: 'Varhaisvaroitus' },
      { name: 'Kotitalouksien tiedottaminen tulvasuunnitelmasta', type: 'Varautuminen' },
    ],
    results: [
      { label: 'Varoitusten kattama väestö' },
      { label: 'Kotitaloudet, joilla on tulvasuunnitelma' },
      { label: 'Keskimääräinen varoitusaika' },
    ],
    insight: {
      text: 'Mobiilivaroituksiin rekisteröityneet kotitaloudet laativat noin kolme kertaa todennäköisemmin myös tulvasuunnitelman; molemmat toimet vahvistivat toisiaan sen sijaan, että ne olisi otettu käyttöön toisistaan riippumatta.',
      uncertainty:
        'Varoitusajat perustuvat mittaus-varoitusjärjestelmän lokeihin; kotitalouksien todellista reaktioaikaa ei ole testattu riippumattomasti maastossa.',
    },
    related: [
      { action: 'Mittausasemaverkko + mobiilivaroitukset', outcomeLabel: 'Varoitusten kattavuus' },
      { action: 'Vain kotitalouksien tiedottaminen', outcomeLabel: 'Kotitaloudet, joilla on suunnitelma' },
      { action: 'Asemat + tiedottaminen yhdistettynä', outcomeLabel: 'Varoitusaika' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Aktiivisesti ennallistettava tulvatasanko',
    baselineNote: 'Veneton alanko, 2024',
    intro:
      'Vuosikymmenten penkereiden rakentaminen on katkaissut suuren osan Veneton alangosta sen historiallisesta tulvatasangosta, poistaen luonnollisen vedenvarastoinnin, joka aiemmin vaimensi tulvahuippuja ennen kuin ne saavuttivat kaupunkialueet alavirrassa.',
    ingredients: {
      hazard: [
        { name: 'Joen huippuvirtaama', why: 'Virtaama, jonka penkereiden ja tulvatasankojen on yhdessä pystyttävä vastaanottamaan.' },
        { name: 'Tulvien esiintymistiheys', why: 'Useammat huiput lyhentävät ennallistamisen ja hyödyn välistä aikaa.' },
      ],
      exposure: [
        { name: 'Altistunut väestö alavirrassa', why: 'Väestö, jota ennallistaminen yläjuoksulla lopulta suojaa.' },
        { name: 'Katkaistu historiallinen tulvatasanko', why: 'Määrittää, kuinka paljon varastointikapasiteettia voidaan vielä palauttaa.' },
      ],
      vulnerability: [
        { name: 'Penkereiden ikä ja kunto', why: 'Vanhemmat, huonokuntoiset penkereet ovat vähemmän luotettavia äärimmäisessä tapahtumassa.' },
        { name: 'Puskurikosteikkojen katoaminen', why: 'Selittää, miksi tulvahuiput saavuttavat alavirran nyt nopeammin kuin ennen.' },
      ],
      adaptation: [
        { name: 'Uudelleenyhdistetty tulvatasanko', why: 'Suora mittari palautetusta luonnollisesta varastointikapasiteetista.' },
        { name: 'Huippuvirtaaman vaimennus', why: 'Tulos, jonka ennallistamisen pitäisi todella tuottaa alavirrassa.' },
      ],
    },
    actions: [
      { name: 'Penkereen siirto, Ylä-Adigen sivujoki', type: 'Luontopohjainen ratkaisu' },
      { name: 'Kosteikkojen uudelleenyhdistämisen pilottihanke', type: 'Luontopohjainen ratkaisu' },
      { name: 'Maanhankinta tulvatasangolla', type: 'Maankäyttö' },
    ],
    results: [
      { label: 'Uudelleenyhdistetty tulvatasanko' },
      { label: 'Huippuvirtaaman vaimennus' },
      { label: 'Tulvavahingot alavirrassa (suhteellinen)' },
    ],
    insight: {
      text: 'Huippuvirtaaman vaimennuksesta tuli mitattavissa vasta toisen ennallistamiskohteen käyttöönoton jälkeen; yksi yhdistetty osuus ei riittänyt tuottamaan näkyvää vaikutusta alavirrassa.',
      uncertainty:
        'Vaimennus on mallinnettu hydraulisen simulaation avulla, joka on validoitu kahdella mitatulla tapahtumalla; sitä ei ole vielä testattu erittäin äärimmäistä tulvaa vastaan.',
    },
    related: [
      { action: 'Tulvatasangon ennallistaminen', outcomeLabel: 'Altistunut väestö' },
      { action: 'Kosteikkojen uudelleenyhdistäminen', outcomeLabel: 'Huippuvirtaaman vaimennus' },
      { action: 'Hallittu tulvatasangon lunastus', outcomeLabel: 'Uudelleenyhdistetty tulvatasanko' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Viemäröintiverkko yli mitoituskapasiteetin',
    baselineNote: 'Vallonian kaupunkikeskukset, 2024',
    intro:
      'Vallonian vanhempien kaupunkikeskusten hulevesiverkot suunniteltiin sadeintensiteetille, jonka lyhyet, voimakkaat kesäukkoskuurot nyt ylittävät säännöllisesti, mikä aiheuttaa hulevesitulvia jopa siellä, missä jokitasot pysyvät selvästi rantojen alapuolella.',
    ingredients: {
      hazard: [
        { name: 'Lyhytkestoisen sateen intensiteetti', why: 'Juuri se uhka, jolle kaupungin viemäröintikapasiteetti on mitoitettu.' },
        { name: 'Yhdistelmäviemärin ylivuotojen esiintymistiheys', why: 'Suora merkki siitä, että verkon nykyinen kapasiteetti ylittyy.' },
      ],
      exposure: [
        { name: 'Väestö hulevesitulva-alueella', why: 'Asukkaat riskissä jopa siellä, missä jokitulvakartat eivät osoita altistumista.' },
        { name: 'Altistunut maanalainen infrastruktuuri', why: 'Liikenne- ja huoltoverkon omaisuus, joka on erityisen haavoittuvaa hulevesitulville.' },
      ],
      vulnerability: [
        { name: 'Kapasiteetin ylittävät verkko-osuudet', why: 'Tunnistaa tarkasti, missä parannukset ovat kiireellisimpiä.' },
        { name: 'Vettä läpäisemättömien pintojen osuus', why: 'Määrittää, kuinka paljon sadetta todella saavuttaa viemäröintiverkon.' },
      ],
      adaptation: [
        { name: 'Nykyaikaistetun verkon pituus', why: 'Seuraa viemäröintiverkon kapasiteetin suoraa laajennusta.' },
        { name: 'Luontopohjaisen hulevesienhallinnan kattavuus', why: 'Mittaa täydentävää, luontopohjaista reittiä samaan lopputulokseen.' },
      ],
    },
    actions: [
      { name: 'Viemäriverkon kapasiteetin laajennus', type: 'Infrastruktuuri' },
      { name: 'Kunnostus luontopohjaisella hulevesienhallinnalla', type: 'Luontopohjainen ratkaisu' },
      { name: 'Verkon reaaliaikainen seuranta', type: 'Seuranta' },
    ],
    results: [
      { label: 'Verkko yli mitoituskapasiteetin' },
      { label: 'Luontopohjaisen hallinnan kattavuus' },
      { label: 'Hulevesitulvatapaukset vuodessa' },
    ],
    insight: {
      text: 'Tapausten väheneminen oli suurinta valuma-alueilla, jotka yhdistivät kapasiteetin laajentamisen luontopohjaisiin kunnostuksiin; pelkkä kapasiteetin laajennus hidasti tapausten kasvua kääntämättä sitä vielä.',
      uncertainty: 'Tapausmäärät perustuvat kunnallisiin ilmoituksiin, jotka todennäköisesti aliarvioivat pienempiä, ilmoittamattomia hulevesitulvia.',
    },
    related: [
      { action: 'Luontopohjainen kunnostusohjelma', outcomeLabel: 'Hulevesitulvatapaukset' },
      { action: 'Verkon kapasiteetin laajennus', outcomeLabel: 'Verkko yli kapasiteetin' },
      { action: 'Yhdistetty laajennus', outcomeLabel: 'Hulevesitulvatapaukset' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Yli 35°C päiviä vuodessa',
    baselineNote: 'Ateenan metropolialue, keskiarvo 2015-2024',
    intro:
      'Yli 35°C kesäkuumuuspäivien määrä on lähes kaksinkertaistunut Attikan altaalla 1990-luvulta lähtien, keskittyen kortteleihin, joissa on vähiten puustoa ja eniten betonipintoja.',
    ingredients: {
      hazard: [
        { name: 'Helleaaltojen esiintymistiheys', why: 'Laskee peräkkäiset kuumuusjaksot paikallisen kynnysarvon yläpuolella.' },
        { name: 'Maksimilämpötilan poikkeama', why: 'Mittaa, kuinka paljon kuumuuden ääri-ilmiöt nyt poikkeavat historiallisesta vertailuarvosta.' },
      ],
      exposure: [
        { name: 'Väestö kaupungin lämpösaarekkeessa', why: 'Tunnistaa kuumimpien rakennettujen kortteleiden asukkaat.' },
        { name: 'Altistuneet ulkotyöntekijät', why: 'Merkitsee ammatillisen kuumuusaltistumisen erillisenä riskinä.' },
      ],
      vulnerability: [
        { name: 'Ikääntyneen väestön osuus', why: 'Ikä on vahvin ennustaja kuumuuteen liittyvälle kuolinriskille.' },
        { name: 'Viheralueet asukasta kohti', why: 'Vähäinen puusto ja harvat puistot poistavat korttelin tärkeimmän passiivisen viilennyksen.' },
      ],
      adaptation: [
        { name: 'Puulatvuston peittävyys', why: 'Seuraa tehokkainta kaupunkiviilennystoimenpidettä.' },
        { name: 'Viileiden kattojen/päällysteiden kattavuus', why: 'Mittaa heijastavia pintoja käyttävien kunnostusten käyttöönottoa.' },
      ],
    },
    actions: [
      { name: 'Kaupungin puuistutusohjelma', type: 'Luontopohjainen ratkaisu' },
      { name: 'Viileiden päällysteiden pilottihanke, 6 korttelia', type: 'Infrastruktuuri' },
      { name: 'Viherkattojen tukiohjelma', type: 'Julkinen politiikka' },
      { name: 'Taskupuistojen verkosto', type: 'Luontopohjainen ratkaisu' },
    ],
    results: [
      { label: 'Pintalämpötila, kuumimmat korttelit' },
      { label: 'Puulatvuston peittävyys' },
      { label: 'Väestö vakavassa lämpösaarekkeessa' },
    ],
    insight: {
      text: 'Korttelit, jotka yhdistivät puiden istutuksen viileisiin päällysteisiin, kokivat noin kaksinkertaisen pintalämpötilan laskun verrattuna pelkkään puiden istutukseen. Hyödyt keskittyvät, kun latvusto saavuttaa kypsyyskynnyksen, tyypillisesti toisen kesän jälkeen.',
      uncertainty:
        'Pintalämpötila on johdettu termisistä satelliittikuvista 100 m:n resoluutiolla; korttelikohtaiset keskiarvot voivat peittää korttelikohtaisia vaihteluita.',
    },
    related: [
      { action: 'Viileiden päällysteiden pilottihanke', outcomeLabel: 'Pintalämpötila' },
      { action: 'Vain puiden istutus', outcomeLabel: 'Puulatvuston peittävyys' },
      { action: 'Viherkatot ja taskupuistot', outcomeLabel: 'Väestö lämpösaarekkeessa' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Kuumuuteen liittyvät hätäpuhelut helleaaltoa kohden',
    baselineNote: 'Apulian alue, keskiarvo 2022-2024',
    intro:
      'Kuumuuteen liittyvät sairaalahoitojaksot Apuliassa lisääntyvät jyrkästi monipäiväisten helleaaltojen aikana, keskittyen yksin asuviin yli 75-vuotiaisiin asukkaisiin.',
    ingredients: {
      hazard: [
        { name: 'Helleaallon kesto', why: 'Terveysriski kasvaa jokaisen ylimääräisen peräkkäisen kuumuuspäivän myötä.' },
        { name: 'Alin yölämpötila', why: 'Yöllisen viilenemisen puute on voimakkaampi kuolleisuustekijä kuin päivän huiput.' },
      ],
      exposure: [
        { name: 'Väestö ilman ilmastointia kotona', why: 'Kotitaloudet ilman ilmastointia kokevat helleaallon täysimääräisenä sisätiloissa.' },
        { name: 'Yksin asuvat asukkaat, 75-vuotiaat ja vanhemmat', why: 'Eristäytyneisyys viivästyttää kuumuuteen liittyvien hätätilanteiden havaitsemista.' },
      ],
      vulnerability: [
        { name: 'Kroonisten sairauksien esiintyvyys', why: 'Sydän- ja verisuonisairaudet sekä hengityselinsairaudet lisäävät merkittävästi kuumuuteen liittyvää kuolinriskiä.' },
        { name: 'Pääsy viilennyskeskuksiin', why: 'Kuljettava matka määrittää, pääsevätkö riskiryhmän asukkaat helpotuspaikkaan.' },
      ],
      adaptation: [
        { name: 'Helleaaltovaroitusten kattama väestö', why: 'Mittaa varhaisvaroitusjärjestelmän kattavuutta.' },
        { name: 'Rekisteröidyt haavoittuvat asukkaat', why: 'Seuraa seurantarekisteriin ilmoittautumista, joka käynnistää tarkastuskäynnit.' },
      ],
    },
    actions: [
      { name: 'Alueellinen kuumuus-terveysvaroitusjärjestelmä', type: 'Varhaisvaroitus' },
      { name: 'Haavoittuvien asukkaiden rekisteri ja käynnit', type: 'Sosiaalipalvelu' },
      { name: 'Viilennyskeskusten verkoston laajentaminen', type: 'Infrastruktuuri' },
    ],
    results: [
      { label: 'Kuumuuteen liittyvät hätäpuhelut' },
      { label: 'Rekisteröidyt haavoittuvat asukkaat' },
      { label: 'Viilennyskeskusten kävijämäärät' },
    ],
    insight: {
      text: 'Hätäpuhelut vähenivät eniten kortteleissa, joissa käyntirekisteri käynnistettiin ennen ensimmäisen viilennyskeskuksen avaamista; henkilökohtainen seuranta näyttää olevan yhtä tärkeää kuin fyysinen infrastruktuuri.',
      uncertainty: 'Hätäpuhelutiedot ovat epäsuora indikaattori kuumuuteen liittyvästä sairastavuudesta; ne aliarvioivat asukkaita, jotka eivät hae apua.',
    },
    related: [
      { action: 'Rekisteri ja tarkastuskäynnit', outcomeLabel: 'Hätäpuhelut' },
      { action: 'Viilennyskeskusten laajentaminen', outcomeLabel: 'Kävijämäärät' },
      { action: 'Vain varoitusjärjestelmä', outcomeLabel: 'Varoitusten kattavuus' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Asunnot, joissa sisälämpötila ylittää 30°C huippupäivinä',
    baselineNote: 'Ennen vuotta 1990 rakennettu asuntokanta, Andalusia',
    intro:
      'Suuri osa Andalusian asuntokannasta on vanhempaa kuin lämpöä koskevat rakennusstandardit. Erittäin kuumina päivinä vanhempien rakennusten sisälämpötilat ylittävät säännöllisesti tasot, joita pidetään turvallisina ikääntyneille asukkaille.',
    ingredients: {
      hazard: [
        { name: 'Sisälämpötilan huippu', why: 'Altistuminen, joka todella koskettaa asukkaita, erillään ulkomittauksista.' },
        { name: 'Helleaaltojen esiintymistiheys', why: 'Useammat tapahtumat jättävät vähemmän aikaa peruskorjaustoimenpiteiden maksamiseen itsensä takaisin.' },
      ],
      exposure: [
        { name: 'Ennen vuotta 1990 rakennetut asunnot', why: 'Tunnistaa kannan, joka on rakennettu ennen lämpöstandardien olemassaoloa.' },
        { name: 'Kotitaloudet ilman eristystä', why: 'Suora peruskorjaustarpeen indikaattori.' },
      ],
      vulnerability: [
        { name: 'Pienituloisten omistajien osuus', why: 'Peruskorjauskustannukset ovat suurin este eniten altistuneille kotitalouksille.' },
        { name: 'Ylimmän kerroksen tai huonosti tuuletetut asunnot', why: 'Sijainti rakennuksessa pahentaa lämpöriskiä tuloista riippumatta.' },
      ],
      adaptation: [
        { name: 'Peruskorjatut asunnot', why: 'Seuraa eristyksen, varjostuksen ja tuuletuksen parannusten käyttöönottoa.' },
        { name: 'Uuden lämpöstandardin mukaiset rakennukset', why: 'Mittaa tarkistetun alueellisen rakennusstandardin noudattamista.' },
      ],
    },
    actions: [
      { name: 'Alueellinen peruskorjaustuki', type: 'Julkinen politiikka' },
      { name: 'Uusi lämpörakennusstandardi', type: 'Sääntely' },
      { name: 'Ulkoisen varjostuksen peruskorjauksen pilottihanke', type: 'Infrastruktuuri' },
    ],
    results: [
      { label: 'Asunnot, joissa sisälämpötila yli 30°C' },
      { label: 'Peruskorjatut asunnot' },
      { label: 'Uuden standardin mukaiset rakennukset' },
    ],
    insight: {
      text: 'Tuen käyttö keskittyi omistajiin, jotka olivat jo lähellä tulorajaa; köyhimmät kotitaloudet, usein vuokralla asuvat, ovat hyötyneet toistaiseksi vähiten.',
      uncertainty:
        'Sisälämpötilatiedot perustuvat 1 200 asunnon anturipaneeliin, ei koko kantaan, eivätkä ne välttämättä yleisty maaseudun asuntoihin.',
    },
    related: [
      { action: 'Peruskorjaustuki', outcomeLabel: 'Peruskorjatut asunnot' },
      { action: 'Varjostuksen pilottihanke', outcomeLabel: 'Sisälämpötilan huippu' },
      { action: 'Uusi rakennusstandardi', outcomeLabel: 'Standardin mukaiset rakennukset' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Vesiverkon hävikkiaste',
    baselineNote: 'Thessalian alueellinen vesilaitos, 2023',
    intro:
      'Lähes kolmasosa Thessalian jakeluverkossa käsitellystä vedestä menetetään ennen kuin se saavuttaa käyttäjät, juuri kun kysyntä kasvaa voimakkaasti kuivina vuosina ja säiliötasot laskevat.',
    ingredients: {
      hazard: [
        { name: 'Standardoitu sademääräindeksi', why: 'Standardimittari sateen poikkeamasta normaalista.' },
        { name: 'Säiliöiden varastointitaso', why: 'Suora indikaattori jäljellä olevasta marginaalista ennen käyttörajoituksia.' },
      ],
      exposure: [
        { name: 'Väestö käyttörajoitusten alaisena', why: 'Laskee aktiivisten rajoitusten alaiset asukkaat.' },
        { name: 'Kunnallinen kysyntä', why: 'Määrittää perustan, jota tehokkuustoimenpiteiden on tarkoitus pienentää.' },
      ],
      vulnerability: [
        { name: 'Kunnat, joilla on vain yksi lähde', why: 'Kunnilla, joilla ei ole varalähdettä, ei ole liikkumavaraa, jos päälähde pettää.' },
        { name: 'Verkon ikä', why: 'Vanhemmat putkiverkot menettävät enemmän vettä vuotojen kautta.' },
      ],
      adaptation: [
        { name: 'Verkon hävikkiaste', why: 'Seuraa laskuttamatonta vettä, joka menetetään vuotojen kautta ennen kuin se saavuttaa hanan.' },
        { name: 'Älymittareiden kattavuus', why: 'Mahdollistaa vuodon havaitsemisen ja kysyntään perustuvan hinnoittelun.' },
      ],
    },
    actions: [
      { name: 'Vuodon havaitseminen ja putkien vaihto', type: 'Infrastruktuuri' },
      { name: 'Älymittareiden käyttöönotto', type: 'Infrastruktuuri' },
      { name: 'Progressiivinen hinnoittelu kuivuuden aikana', type: 'Julkinen politiikka' },
    ],
    results: [
      { label: 'Verkon hävikkiaste' },
      { label: 'Älymittareiden kattavuus' },
      { label: 'Kausiluonteinen huippukysyntä' },
    ],
    insight: {
      text: 'Hävikin väheneminen edelsi kysynnän vähenemistä; putkien vaihto tuotti nopeampia tuloksia kuin hinnoittelu-uudistus, joka on vasta ensimmäisessä täydessä kaudessaan.',
      uncertainty: 'Kysyntäluvut eivät ole säätilan mukaan oikaistuja; osa laskusta saattaa heijastaa lempeämpää vuotta 2023 pelkän hinnoittelu-uudistuksen sijaan.',
    },
    related: [
      { action: 'Älymittareiden käyttöönotto', outcomeLabel: 'Verkon hävikkiaste' },
      { action: 'Vain putkien vaihto', outcomeLabel: 'Verkon hävikkiaste' },
      { action: 'Progressiivinen hinnoittelu kuivuuden aikana', outcomeLabel: 'Kausiluonteinen huippukysyntä' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Kastelupinta-ala vajaakastelussa',
    baselineNote: 'Alentejo, kasvukausi 2024',
    intro:
      'Alentejon tilat ovat vahvasti riippuvaisia kastelusta säiliöistä, jotka ovat pudonneet alle 40 %:iin kapasiteetistaan kolmena viimeisestä viidestä vuodesta, mikä pakottaa vajaakastelun kasvavalle osuudelle viljellystä maasta.',
    ingredients: {
      hazard: [
        { name: 'Peräkkäiset kuivat kuukaudet', why: 'Maatalouden vesistressi kasautuu keston, ei vain sadepuutteen mukaan.' },
        { name: 'Maaperän kosteusvaje', why: 'Suoremmin yhteydessä kasvien stressiin kuin pelkkä sadepuute.' },
      ],
      exposure: [
        { name: 'Kastellun maan pinta-ala', why: 'Määrittää alueen, joka on riskissä, jos veden jakoa rajoitetaan.' },
        { name: 'Yhdestä lähteestä riippuvaiset tilat', why: 'Keskittää riskin, kun kyseistä lähdettä rajoitetaan.' },
      ],
      vulnerability: [
        { name: 'Pienten tilojen osuus', why: 'Pienillä tiloilla on vähemmän pääomaa investoida tehokkuustoimenpiteisiin.' },
        { name: 'Vettä vaativien viljelykasvien osuus', why: 'Viljelykasvivalikoima määrittää tuotannon altistumisen jakorajoituksille.' },
      ],
      adaptation: [
        { name: 'Tippukastelun kattavuus', why: 'Tärkein keino vähentää maatalouden vedentarvetta vähentämättä satoa.' },
        { name: 'Kuivuudenkestävien lajikkeiden käyttöönotto', why: 'Vähentää suoraan sadon herkkyyttä vesistressille.' },
      ],
    },
    actions: [
      { name: 'Tuet tippukasteluun siirtymiseen', type: 'Julkinen politiikka' },
      { name: 'Kuivuudenkestävien lajikkeiden kokeet', type: 'Maatalous' },
      { name: 'Maaperän kosteusanturiverkosto', type: 'Seuranta' },
    ],
    results: [
      { label: 'Vedenkulutus hehtaaria kohden' },
      { label: 'Tippukastelun kattavuus' },
      { label: 'Satovaihtelu kuivina vuosina' },
    ],
    insight: {
      text: 'Tilat, jotka siirtyivät tippukasteluun ennen kuivuudenkestävien lajikkeiden käyttöönottoa, saavuttivat suurimmat yhdistetyt vesisäästöt; molemmat toimenpiteet näyttävät vahvistavan toisiaan sen sijaan, että ne korvaisivat toisensa.',
      uncertainty: 'Satovaihtelu on arvioitu 280 tuen piirissä olevan tilan otoksesta, joka ei välttämättä edusta osallistumattomia tiloja.',
    },
    related: [
      { action: 'Siirtyminen tippukasteluun', outcomeLabel: 'Vedenkulutus hehtaaria kohden' },
      { action: 'Kuivuudenkestävät lajikkeet', outcomeLabel: 'Satovaihtelu' },
      { action: 'Maaperän kosteuden seuranta', outcomeLabel: 'Vedenkulutus hehtaaria kohden' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Uudelleenkäytetty käsitelty jätevesi',
    baselineNote: 'Murcian alue, 2024, pääasiassa kasteluun',
    intro:
      'Murcia käyttää jo nyt uudelleen enemmän käsiteltyä jätevettä kuin suurin osa Euroopasta, mutta uudelleenkäyttökapasiteetti on saavuttanut tasannepisteen, koska kysyntä kasvaa nopeammin kuin puhdistamoja voidaan laajentaa.',
    ingredients: {
      hazard: [
        { name: 'Monivuotinen sademäärävaje', why: 'Määrittää epätavanomaisiin lähteisiin kohdistuvan paineen.' },
        { name: 'Säiliöiden tulovirtaaman trendi', why: 'Laskeva trendi viestii, että uudelleenkäytön on katettava kasvava osuus kysynnästä.' },
      ],
      exposure: [
        { name: 'Uudelleenkäytetyllä vedellä katettu kysyntä', why: 'Osoittaa, kuinka paljon nykyinen vedenjakelu on jo riippuvainen uudelleenkäytöstä.' },
        { name: 'Maatalouden käyttäjät uudelleenkäytetyllä vedellä', why: 'Riippuvuuden keskittyminen kasteluveden käyttäjiin.' },
      ],
      vulnerability: [
        { name: 'Puhdistamoiden kapasiteettimarginaali', why: 'Pieni marginaali tarkoittaa, ettei uudelleenkäyttökapasiteetti voi absorboida lisää kysynnän kasvua.' },
        { name: 'Suolanpoiston kustannusaltistuminen', why: 'Tärkein varalähde on myös kallein ja energiaintensiivisin.' },
      ],
      adaptation: [
        { name: 'Uudelleenkäytetty käsitelty jätevesi', why: 'Suora mittari epätavanomaisesta vedenjakelusta, joka korvaa makean veden tarvetta.' },
        { name: 'Uudelleenkäyttöinfrastruktuurin kapasiteetti', why: 'Seuraa, pysyykö puhdistuskapasiteetti kysynnän tahdissa.' },
      ],
    },
    actions: [
      { name: 'Tertiääripuhdistamon laajennus', type: 'Infrastruktuuri' },
      { name: 'Uudelleenkäytetyn veden jakeluverkko', type: 'Infrastruktuuri' },
      { name: 'Kannustin maatalouden uudelleenkäyttöön', type: 'Julkinen politiikka' },
    ],
    results: [
      { label: 'Uudelleenkäytetty käsitelty jätevesi' },
      { label: 'Kompensoitu makean veden kysyntä' },
      { label: 'Puhdistuskapasiteetin marginaali' },
    ],
    insight: {
      text: 'Uudelleenkäytetyt määrät kasvavat edelleen, mutta kutistuva kapasiteettimarginaali on se, mitä on seurattava; ilman lisälaajennuksia uudelleenkäytön kasvun odotetaan pysähtyvän kahden tai kolmen kauden kuluessa.',
      uncertainty: 'Kapasiteettimarginaali on mallinnettu toiminnanharjoittajien ilmoittamien lukujen perusteella, eikä sitä ole tarkastettu riippumattomasti vuoden 2023 jälkeen.',
    },
    related: [
      { action: 'Uudelleenkäyttöverkon laajennus', outcomeLabel: 'Uudelleenkäytetty jätevesi' },
      { action: 'Puhdistamon laajennus', outcomeLabel: 'Kapasiteettimarginaali' },
      { action: 'Kannustin maatalouden uudelleenkäyttöön', outcomeLabel: 'Kompensoitu makean veden kysyntä' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Viljelymaa jatkuvassa yksipuolisessa viljelyssä',
    baselineNote: 'Veneton alanko, 2024',
    intro:
      'Lähes puolet Veneton alangon viljelymaasta pysyy jatkuvassa maissikierrossa, mikä altistaa järjestelmän yhä enemmän sekä lämpöstressille että kesäiselle vesistressille samana vuonna.',
    ingredients: {
      hazard: [
        { name: 'Lämpöstressipäivät kasvukaudella', why: 'Aiheuttaa suoraan satotappioita lämpöherkille viljelykasveille.' },
        { name: 'Kesäinen sademäärävaje', why: 'Pahentaa lämpöstressiä samana kriittisenä kasvuikkunana.' },
      ],
      exposure: [
        { name: 'Yksipuolisen viljelyn pinta-ala', why: 'Keskitetty viljelykasvivalinta keskittää ilmastoriskin.' },
        { name: 'Yhdestä viljelykasvista riippuvainen maataloustulo', why: 'Taloudellinen altistuminen heijastaa agronomista altistumista.' },
      ],
      vulnerability: [
        { name: 'Pienten tilojen osuus', why: 'Pienillä tiloilla on vähemmän kapasiteettia kantaa monipuolistamiseen siirtymisen kustannukset.' },
        { name: 'Pääsy muiden viljelykasvien markkinoille', why: 'Monipuolistaminen kannattaa vain, jos uudelle viljelykasville on ostaja.' },
      ],
      adaptation: [
        { name: 'Monipuolisen viljelykierron pinta-ala', why: 'Seuraa keskeisen sopeutumiskäytännön käyttöönottoa.' },
        { name: 'Tilat, joilla on toissijainen tulokasvi', why: 'Suorempi mittari saavutetusta riskin vähenemisestä kuin pelkkä pinta-ala.' },
      ],
    },
    actions: [
      { name: 'Neuvontapalvelu monipuolistamiseen', type: 'Neuvonta' },
      { name: 'Markkinoiden kehittäminen muille viljelykasveille', type: 'Markkina' },
      { name: 'Siirtymätuet monipuolistamiseen', type: 'Julkinen politiikka' },
    ],
    results: [
      { label: 'Monipuolisen viljelykierron pinta-ala' },
      { label: 'Tilat, joilla on toissijainen tulokasvi' },
      { label: 'Satotappio lämpöstressivuosina' },
    ],
    insight: {
      text: 'Monipuolistetut tilat, joilla oli neuvontaa, saivat noin kaksinkertaisen hyödyn satovakaudessa verrattuna tiloihin, jotka saivat vain tukea; pääsy agronomiseen neuvontaan näyttää merkitsevän enemmän kuin tuen suuruus.',
      uncertainty: 'Satotappioluvut vertaavat pientä monipuolistettujen tilojen paneelia alueellisiin keskiarvoihin ilman kohdennettua vertailuryhmää.',
    },
    related: [
      { action: 'Vain neuvontapalvelu', outcomeLabel: 'Monipuolisen viljelykierron pinta-ala' },
      { action: 'Markkinoiden kehittäminen', outcomeLabel: 'Toissijainen tulokasvi' },
      { action: 'Siirtymätuet', outcomeLabel: 'Satotappio lämpöstressivuosina' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Viljelymaa kerääjäkasveilla',
    baselineNote: 'Vallonia, 2024',
    intro:
      'Maaperän orgaaninen aines on vähentynyt suurella osalla Vallonian viljelymaata viime vuosikymmeninä, mikä on heikentänyt maaperän kykyä pidättää vettä sekä kuivina kausina että rankkasateiden aikana.',
    ingredients: {
      hazard: [
        { name: 'Sademäärän intensiteetti-indeksi', why: 'Määrittää, kuinka paljon vettä maaperän on imettävä lyhyessä ajassa.' },
        { name: 'Peräkkäiset kuivat päivät', why: 'Määrittää maaperän vedenpidätyshaasteen kuivuuskomponentin.' },
      ],
      exposure: [
        { name: 'Viljelymaa, jolla on heikentynyt maaperärakenne', why: 'Tunnistaa maan, joka kykenee vähiten vaimentamaan kumpaakin ääripäätä.' },
        { name: 'Eroosiolle alttiit viljellyt rinteet', why: 'Pahentaa vedenpidätyksen menetystä hedelmällisen maan menetyksen kautta.' },
      ],
      vulnerability: [
        { name: 'Maaperän orgaaninen aines, haavoittuvimmat tilat', why: 'Köyhimmästä maaperästä lähtevät tilat kasvattavat riskiä nopeimmin.' },
        { name: 'Jatkuvan muokkauksen osuus', why: 'Kyntäminen on tärkein jatkuvan maaperän heikkenemisen ajuri.' },
      ],
      adaptation: [
        { name: 'Kerääjäkasvien kattavuus', why: 'Seuraa käytäntöä, joka on suorimmin yhteydessä maaperän vedenpidätyskyvyn palauttamiseen.' },
        { name: 'Vähennetyn tai muokkaamattoman maan pinta-ala', why: 'Mittaa täydentävän maaperänhallintakäytännön käyttöönottoa.' },
      ],
    },
    actions: [
      { name: 'Tuki kerääjäkasveille', type: 'Julkinen politiikka' },
      { name: 'Tuki siirtymiselle suorakylvöön', type: 'Julkinen politiikka' },
      { name: 'Maaperän seurantaverkosto', type: 'Seuranta' },
    ],
    results: [
      { label: 'Viljelymaa kerääjäkasveilla' },
      { label: 'Maaperän orgaaninen aines, seuratut tilat' },
      { label: 'Pintavalunta rankkasateiden jälkeen' },
    ],
    insight: {
      text: 'Pintavalunnan väheneminen tuli mitattavissa vasta kolmantena kautena kerääjäkasvien käyttöönoton jälkeen, kun orgaaninen aines oli näkyvästi palautunut; hyöty seuraa käytännön muutosta noin kahden vuoden viiveellä.',
      uncertainty: 'Maaperän orgaaninen aines otetaan vuosittain 400 tilan seurantaotoksesta; alueelliset keskiarvot ekstrapoloidaan tästä otoksesta.',
    },
    related: [
      { action: 'Tuki kerääjäkasveille', outcomeLabel: 'Kerääjäkasvien kattavuus' },
      { action: 'Siirtyminen suorakylvöön', outcomeLabel: 'Pintavalunta rankkasateiden jälkeen' },
      { action: 'Maaperän seurantaverkosto', outcomeLabel: 'Maaperän orgaaninen aines' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Tilat ilmastoindeksoidun vakuutuksen piirissä',
    baselineNote: 'Apulia, 2024',
    intro:
      'Ilmastoindeksoidun satovakuutuksen kattavuus Apuliassa pysyy alhaisena suhteessa kasvavaan altistumiseen sekä kuivuudelle että myöhäisille halloille, mikä jättää monet tilat taloudellisesti alttiiksi yhdelle huonolle kasvukaudelle.',
    ingredients: {
      hazard: [
        { name: 'Kausiennusteiden luotettavuus', why: 'Määrittää, kuinka paljon varoitusaikaa varhaisvaroitus voi todella tarjota.' },
        { name: 'Yhdistettyjen kuumuus-kuivuus-jaksojen esiintymistiheys', why: 'Juuri se riskiyhdistelmä, jolle vakuutustuotteet hinnoitellaan.' },
      ],
      exposure: [
        { name: 'Vakuuttamaton viljelypinta-ala', why: 'Suora mittari taloudellisesta altistumisesta huonolle kasvukaudelle.' },
        { name: 'Tilat ilman ennustetilausta', why: 'Tunnistaa tilat varhaisvaroituksen tietoympäristön ulkopuolella.' },
      ],
      vulnerability: [
        { name: 'Tilojen velka-tulosuhde', why: 'Määrittää, kuinka paljon yksi huono kasvukausi voi uhata tilan elinkelpoisuutta.' },
        { name: 'Pienten tilojen osuus', why: 'Pienet tilat kykenevät yleensä vähiten vakuuttamaan itsensä säästöjen avulla.' },
      ],
      adaptation: [
        { name: 'Vakuutuskattavuus', why: 'Seuraa tärkeimmän taloudellisen kestävyyden välineen käyttöönottoa.' },
        { name: 'Kausiennusteiden tilaajat', why: 'Mittaa varhaisvaroituksen neuvontapalvelun kattavuutta.' },
      ],
    },
    actions: [
      { name: 'Tuki ilmastoindeksoidulle vakuutukselle', type: 'Julkinen politiikka' },
      { name: 'Neuvontapalvelu kausiennusteille', type: 'Varhaisvaroitus' },
      { name: 'Osuuskuntien tiedotusohjelma', type: 'Neuvonta' },
    ],
    results: [
      { label: 'Vakuutuskattavuus' },
      { label: 'Ennusteiden tilaajat' },
      { label: 'Vakuuttamaton viljelypinta-ala' },
    ],
    insight: {
      text: 'Vakuutuskattavuus kasvoi nopeammin osuuskuntien tiedotuksen ansiosta kuin pelkän tuen avulla; viljelijät ottivat vakuutuksen todennäköisemmin kuultuaan naapurista, joka oli saanut korvauksen.',
      uncertainty: 'Kattavuusluvut ovat vakuutusyhtiöiden itse ilmoittamia; alueiden väliset vertailut tulisi nähdä suuntaa-antavina, ei tarkkoina.',
    },
    related: [
      { action: 'Neuvontapalvelu ennusteille', outcomeLabel: 'Ennusteiden tilaajat' },
      { action: 'Osuuskuntien tiedotus', outcomeLabel: 'Vakuutuskattavuus' },
      { action: 'Vain vakuutustuki', outcomeLabel: 'Vakuutuskattavuus' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Metsäalue, jolla on suuri palokuorma',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'Vuosikymmenten laiduntamisen ja metsänhoidon väheneminen on jättänyt Provencen laajat metsäalueet tiheän, yhtenäisen palokuorman valtaan, mikä antaa tulipalojen levitä nopeammin ja palaa voimakkaammin.',
    ingredients: {
      hazard: [
        { name: 'Meteorologinen paloriski-indeksi', why: 'Yhdistää lämpötilan, kosteuden ja tuulen päivittäiseksi standardimittariksi palovaarasta.' },
        { name: 'Polttoaineen kosteuspitoisuus', why: 'Suora fyysinen tekijä sille, kuinka helposti kasvillisuus syttyy ja levittää tulta.' },
      ],
      exposure: [
        { name: 'Metsäalue asutuksen ja erämaan rajapinnassa', why: 'Missä polttoaine ja asutus limittyvät, syttymisen seuraukset ovat suurimmat.' },
        { name: 'Käsittelemätön alue, jolla suuri palokuorma', why: 'Määrittää jäljellä olevan palokuorman vähentämistehtävän laajuuden.' },
      ],
      vulnerability: [
        { name: 'Maan hylkäämisaste', why: 'Hylätty maatalousmaa on merkittävä palokuorman kertymisen ajuri.' },
        { name: 'Yhteisöt, joissa on vain yksi kulkuväylä', why: 'Rajoitetut pakoreitit pahentavat nopean tulipalon seurauksia.' },
      ],
      adaptation: [
        { name: 'Palokujaverkoston pituus', why: 'Seuraa ensisijaista fyysistä toimenpidettä tulen leviämisen hidastamiseksi.' },
        { name: 'Hallitun polton/laiduntamisen pinta-ala', why: 'Mittaa aktiivista palokuorman vähentämistä pelkkien passiivisten kujien lisäksi.' },
      ],
    },
    actions: [
      { name: 'Palokujaverkoston laajennus', type: 'Maankäytön hallinta' },
      { name: 'Ohjatun laiduntamisen ohjelma', type: 'Maankäytön hallinta' },
      { name: 'Hallitun polton pilottihanke', type: 'Maankäytön hallinta' },
    ],
    results: [
      { label: 'Metsäalue, jolla suuri palokuorma' },
      { label: 'Palokujaverkoston pituus' },
      { label: 'Ohjatun laiduntamisen pinta-ala' },
    ],
    insight: {
      text: 'Palokujat yhdistettynä ohjattuun laiduntamiseen vähensivät palokuormaa noin 40 % nopeammin kuin pelkät kujat, vaikka laidunnetun alan kasvu on hidastunut, kun helpoiten saavutettava maa on jo otettu käyttöön.',
      uncertainty: 'Palokuorma arvioidaan säännöllisillä LiDAR-mittauksilla, noin kahden vuoden välein; vuosittainen kehitys interpoloidaan mittausajankohtien välillä.',
    },
    related: [
      { action: 'Hallitun polton ohjelma', outcomeLabel: 'Alue, jolla suuri palokuorma' },
      { action: 'Palokujien laajennus', outcomeLabel: 'Palokujaverkoston pituus' },
      { action: 'Ohjattu laiduntaminen', outcomeLabel: 'Ohjatun laiduntamisen pinta-ala' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Keskimääräinen aika ensitoimiin',
    baselineNote: 'Suuren riskin alueet, Andalusia, 2024',
    intro:
      'Suuren riskin alueiden keskimääräinen toiminta-aika on laskenut jyrkästi satelliitti- ja kamerapohjaisen havaintoverkon käyttöönoton jälkeen, vaikka kattavuusaukkoja on edelleen syrjäisimmillä metsäalueilla.',
    ingredients: {
      hazard: [
        { name: 'Meteorologinen paloriski-indeksi', why: 'Suuren vaaran päivät ovat niitä, jolloin nopealla havaitsemisella on eniten merkitystä.' },
        { name: 'Historiallinen syttymistiheys', why: 'Tunnistaa, missä havaitsemisinvestoinnilla on paras odotettu tuotto.' },
      ],
      exposure: [
        { name: 'Metsäalue ilman kamerakattavuutta', why: 'Havaitsemisaukot muuttuvat suoraan hitaammaksi toiminnaksi.' },
        { name: 'Yhteisöt, joilla yli 20 minuutin toiminta-aika', why: 'Määrittää väestön, joka on eniten alttiina hitaalle ensitoimelle.' },
      ],
      vulnerability: [
        { name: 'Alueet, joissa vain yksi kulkuväylä', why: 'Hidastaa sekä havaitsemistiimien saapumista että evakuointia.' },
        { name: 'Vapaaehtoisista riippuvaiset toiminta-alueet', why: 'Toimintakapasiteetti on pienempi siellä, missä ammattitiimit ovat kauempana.' },
      ],
      adaptation: [
        { name: 'Havaintoverkon kattavuus', why: 'Seuraa suuren riskin metsän osuutta aktiivisen valvonnan alla.' },
        { name: 'Keskimääräinen aika ensitoimiin', why: 'Tulos, jota havaitsemisinvestoinnin on tarkoitus parantaa.' },
      ],
    },
    actions: [
      { name: 'Satelliitti- ja kamerapohjainen havaintoverkko', type: 'Seuranta' },
      { name: 'Ylimääräinen nopean toiminnan helikopteritukikohta', type: 'Toiminta' },
      { name: 'Vapaaehtoistiimien koulutuksen laajennus', type: 'Varautuminen' },
    ],
    results: [
      { label: 'Keskimääräinen aika ensitoimiin' },
      { label: 'Havaintoverkon kattavuus' },
      { label: 'Palanut ala syttymistä kohden' },
    ],
    insight: {
      text: 'Palanut ala syttymistä kohden laski eniten alueilla, jotka saivat sekä kamerakattavuuden että lähempänä olevan helikopteritukikohdan; pelkkä havaitseminen ilman nopeampaa toimintakeinoa lähellä osoitti pienemmän vaikutuksen.',
      uncertainty: 'Palanut ala syttymistä kohden on herkkä vuosittaiselle sääsvaihtelulle; monivuotinen tasoitus vähentää tätä kohinaa poistamatta sitä.',
    },
    related: [
      { action: 'Kamerapohjainen havaintoverkko', outcomeLabel: 'Havaitsemiskattavuus' },
      { action: 'Helikopteritukikohdan lisääminen', outcomeLabel: 'Aika ensitoimiin' },
      { action: 'Vapaaehtoistiimien koulutus', outcomeLabel: 'Palanut ala syttymistä kohden' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Asunnot, joilla raivattu suoja-alue',
    baselineNote: 'Asutuksen ja erämaan rajapinta, Attika',
    intro:
      'Useimmilla Attikan asutuksen ja erämaan rajapinnan asunnoilla ei vielä ole raivattua suoja-aluetta, eivätkä monet yhteisöt ole koskaan harjoitelleet evakuointireittiä.',
    ingredients: {
      hazard: [
        { name: 'Meteorologinen paloriski-indeksi', why: 'Määrittää, kuinka usein olosuhteet toistuvat, joihin yhteisöjen on oltava valmistautuneita.' },
        { name: 'Kipinöiden leviämisetäisyys', why: 'Määrittää, kuinka kaukana palorintamasta asunto on edelleen riskissä.' },
      ],
      exposure: [
        { name: 'Asunnot asutuksen ja erämaan rajapinnassa', why: 'Väestö, jota tämä sopeutumistapaus on erityisesti tarkoitettu suojaamaan.' },
        { name: 'Yhteisöt, joilla on vain yksi evakuointireitti', why: 'Keskittää seuraukset, jos kyseinen reitti tukkeutuu.' },
      ],
      vulnerability: [
        { name: 'Kotitaloudet ilman palosuunnitelmaa', why: 'Suunnitelman puuttuminen on vahvin ennustaja viivästyneelle evakuoinnille.' },
        { name: 'Ikääntyneet tai vähemmän liikkuvat asukkaat', why: 'Hitaampi evakuointi pahentaa nopean tulipalon seurauksia.' },
      ],
      adaptation: [
        { name: 'Suoja-alueen noudattaminen', why: 'Tärkein asuntokohtainen toimenpide, joka vähentää kipinöiden aiheuttamaa syttymisriskiä.' },
        { name: 'Kotitaloudet, joilla on harjoiteltu evakuointisuunnitelma', why: 'Seuraa varautumista yhteisön tasolla, ei pelkkää fyysistä aluetta.' },
      ],
    },
    actions: [
      { name: 'Suoja-alueen tuki- ja tarkastusohjelma', type: 'Julkinen politiikka' },
      { name: 'Yhteisölliset evakuointiharjoitukset', type: 'Varautuminen' },
      { name: 'Korttelin palokontaktihenkilöiden verkosto', type: 'Yhteisö' },
    ],
    results: [
      { label: 'Suoja-alueen noudattaminen' },
      { label: 'Kotitaloudet, joilla on evakuointisuunnitelma' },
      { label: 'Menetetyt rakennukset tapahtumaa kohden' },
    ],
    insight: {
      text: 'Korttelit, joilla oli aktiivinen palokontaktihenkilö, saivat noin 50 % korkeammat noudattamisasteet kuin ne, jotka luottivat vain tukiohjelmaan; luotettava paikallinen yhteyshenkilö näyttää merkitsevän enemmän kuin tarkastusvelvoite.',
      uncertainty:
        'Menetettyjen rakennusten luvut perustuvat pieneen määrään tapahtumia kolmen kauden aikana ja ovat herkkiä sille, missä nämä tulipalot tarkalleen tapahtuivat.',
    },
    related: [
      { action: 'Palokontaktihenkilöiden verkosto', outcomeLabel: 'Suoja-alueen noudattaminen' },
      { action: 'Evakuointiharjoitukset', outcomeLabel: 'Kotitaloudet, joilla on suunnitelma' },
      { action: 'Tuki- ja tarkastusohjelma', outcomeLabel: 'Menetetyt rakennukset tapahtumaa kohden' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Rannikkoviiva, joka vetäytyy yli metrin vuodessa',
    baselineNote: 'Zeelannin rannikko, 2024',
    intro:
      'Lähes kolmasosa Zeelannin avoimesta rannikosta vetäytyy nyt yli metrin vuodessa, mikä sijoittaa kasvavan osuuden rannikkoinfrastruktuurista vuosikymmeniä sitten määritellyn eroosion puskurivyöhykkeen sisään.',
    ingredients: {
      hazard: [
        { name: 'Rantaviivan vetäytymisnopeus', why: 'Suora fyysinen mittari eroosiovaarasta.' },
        { name: 'Myrskytulvien esiintymistiheys', why: 'Myrskyt muuttavat asteittaisen eroosion äkilliseksi menetykseksi.' },
      ],
      exposure: [
        { name: 'Omaisuus eroosion puskurivyöhykkeellä', why: 'Ennustetulla vetäytymisalueella riskissä oleva omaisuus ja infrastruktuuri.' },
        { name: 'Väestö matalilla rannikkoalueilla', why: 'Asukkaat, jotka altistuvat samanaikaisesti eroosiolle ja merestä tulevalle tulvimiselle.' },
      ],
      vulnerability: [
        { name: 'Riippuvuus yhdestä kulkuväylästä', why: 'Rannikkoyhteisöillä on usein rajalliset evakuointi- ja huoltoreitit.' },
        { name: 'Matkailusta riippuvainen paikallistalous', why: 'Eroosio uhkaa rantavetovoimaa, josta paikallistalous on riippuvainen.' },
      ],
      adaptation: [
        { name: 'Hiekan täyttömäärä', why: 'Ensisijainen toimenpide, jolla korvataan eroosiota tällä rannikolla.' },
        { name: 'Rannikkoviiva hallitun puskurivyöhykkeen alla', why: 'Seuraa rannikkoviivan osuutta, jolla on virallinen eroosionhallintasuunnitelma.' },
      ],
    },
    actions: [
      { name: 'Hiekan täyttöohjelma', type: 'Luontopohjainen ratkaisu' },
      { name: 'Dyynien vahvistaminen', type: 'Infrastruktuuri' },
      { name: 'Rannikon puskurivyöhykkeen kaavoituksen päivitys', type: 'Julkinen politiikka' },
    ],
    results: [
      { label: 'Rannikkoviiva, joka vetäytyy yli 1 m/vuosi' },
      { label: 'Rannikkoviiva hallitun puskurivyöhykkeen alla' },
      { label: 'Omaisuus eroosion puskurivyöhykkeellä' },
    ],
    insight: {
      text: 'Osuudet, jotka ovat hyötyneet sekä täytöstä että dyynien vahvistamisesta, osoittavat eroosion vakautumista, kun taas pelkän täytön osuudet jatkavat vetäytymistä, joskin hitaammin.',
      uncertainty: 'Vetäytymisnopeudet mitataan vuosittaisella ilmakuvauksella; myrskyn vaikutus voi vääristää tilapäisesti yksittäisen vuoden lukemaa.',
    },
    related: [
      { action: 'Dyynien vahvistaminen', outcomeLabel: 'Rantaviivan vetäytymisnopeus' },
      { action: 'Puskurivyöhykkeen kaavoituksen päivitys', outcomeLabel: 'Rannikkoviiva hallitun puskurivyöhykkeen alla' },
      { action: 'Hiekan täyttö', outcomeLabel: 'Omaisuus eroosion puskurivyöhykkeellä' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Rannikkoviiva, jolla riittävä suoja merestä tulevaa tulvimista vastaan',
    baselineNote: 'Apulian rannikko, 2024',
    intro:
      'Hieman yli puolet Apulian rakennetusta rannikosta täyttää tällä hetkellä päivitetyn alueellisen standardin merestä tulevan tulvimisen suojaamiseksi, sarjan vahingollisia rannikkotulvatapahtumia jälkeen viime vuosikymmenellä.',
    ingredients: {
      hazard: [
        { name: 'Tulvimiskorkeus, vertailutapahtuma', why: 'Määrittää fyysisen kynnyksen, jolle rannikkosuoja on mitoitettu.' },
        { name: 'Merenpinnan nousun trendi', why: 'Nostaa säännöllisesti vertailutasoa, jonka suojan on ylitettävä.' },
      ],
      exposure: [
        { name: 'Omaisuus vaatimustenvastaisen suojan takana', why: 'Omaisuus, joka on edelleen alttiina olemassa olevasta mutta riittämättömästä suojasta huolimatta.' },
        { name: 'Kriittinen infrastruktuuri merestä tulevan tulvimisen vyöhykkeellä', why: 'Satamat sekä sähkö- ja vesiverkot aiheuttavat seurauksia suoran vahingon lisäksi.' },
      ],
      vulnerability: [
        { name: 'Vanhenevat tekniset suojarakenteet', why: 'Vanhemmat penkereet on usein suunniteltu alemman historiallisen standardin mukaan.' },
        { name: 'Vähän jäljellä olevaa luonnollista puskuria', why: 'Missä dyynit tai kosteikot ovat kadonneet, tekniset suojarakenteet kantavat koko kuorman yksin.' },
      ],
      adaptation: [
        { name: 'Rannikkoviiva, joka täyttää suojastandardin', why: 'Keskeinen tulos, jonka ympärille tämä sopeutumistapaus on rakennettu.' },
        { name: 'Hybridisuojan pituus', why: 'Seuraa yhdistetyn teknisen ja luontopohjaisen lähestymistavan käyttöönottoa, joka toimii parhaiten äärimmäisissä tapahtumissa.' },
      ],
    },
    actions: [
      { name: 'Penkereen vahvistaminen', type: 'Infrastruktuuri' },
      { name: 'Elävän rannikon ja kosteikon ennallistaminen', type: 'Luontopohjainen ratkaisu' },
      { name: 'Tulvasuojarakenteen päivitys', type: 'Infrastruktuuri' },
    ],
    results: [
      { label: 'Rannikkoviiva, joka täyttää tulvimisstandardin' },
      { label: 'Hybridisuojan pituus' },
      { label: 'Omaisuus vaatimustenvastaisen suojan takana' },
    ],
    insight: {
      text: 'Hybridiosuudet kestivät paremmin vuoden 2023 merestä tulevan tulvimistapahtuman aikana kuin puhtaasti tekniset osuudet, joilla oli vastaava altistuminen, mikä vahvistaa perustetta yhdistää kosteikon ennallistaminen ja kova infrastruktuuri sen sijaan, että valittaisiin jompikumpi.',
      uncertainty: 'Suorituskykyvertailu perustuu yhteen myrskytapahtumaan; lisää tapahtumia tarvitaan ennen kuin hybridietua voidaan pitää tilastollisesti vahvana.',
    },
    related: [
      { action: 'Tulvasuojarakenteen päivitys', outcomeLabel: 'Rannikkoviiva, joka täyttää standardin' },
      { action: 'Kosteikon ennallistaminen', outcomeLabel: 'Hybridisuojan pituus' },
      { action: 'Penkereen vahvistaminen', outcomeLabel: 'Omaisuus vaatimustenvastaisen suojan takana' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Kotitaloudet erittäin suuren riskin vetäytymisvyöhykkeellä',
    baselineNote: 'Ebron suistoalueen rannikkokaista, 2024',
    intro:
      'Ebron suistoalueen rannikon määritelty osuus ennustetaan nyt jäävän tavanomaisen vuorovesitason alapuolelle 30 vuoden kuluessa alueen hyväksymän merenpinnan nousun skenaarion mukaan, mikä käynnistää maan ensimmäisen tämäntyyppisen virallisen, suunnitellun hallitun vetäytymisprosessin.',
    ingredients: {
      hazard: [
        { name: 'Ennustettu merenpinnan nousu 30 vuoden aikana', why: 'Määrittää vetäytymisen suunnitteluhorisontin ja maantieteellisen laajuuden.' },
        { name: 'Häiritsevien tulvien esiintymistiheys', why: 'Varhainen, konkreettinen merkki vetäytymisvyöhykkeen vertailutason muutoksesta.' },
      ],
      exposure: [
        { name: 'Kotitaloudet ennustetulla vetäytymisvyöhykkeellä', why: 'Väestö, jota tämä suunnitteluprosessi on tarkoitus tukea.' },
        { name: 'Julkinen infrastruktuuri vetäytymisvyöhykkeellä', why: 'Tiet, verkot ja koulut, jotka on myös siirrettävä tai poistettava käytöstä.' },
      ],
      vulnerability: [
        { name: 'Omistajat ilman siirtymissäästöjä', why: 'Taloudellinen kapasiteetti määrittää, onko vetäytyminen vapaaehtoista vai pakotettua.' },
        { name: 'Monen sukupolven asuminen', why: 'Juurtuneimmat kotitaloudet kohtaavat usein suuremman ei-taloudellisen kustannuksen siirtymisestä.' },
      ],
      adaptation: [
        { name: 'Siirtymäohjelmaan rekisteröityneet kotitaloudet', why: 'Seuraa ensisijaisen politiikkavälineen vapaaehtoista käyttöönottoa.' },
        { name: 'Hyväksytty maankäyttösuunnitelma vapautetulle rannikkomaalle', why: 'Määrittää, seuraako vetäytymistä selkeä, suunniteltu tulevaisuus tälle maalle.' },
      ],
    },
    actions: [
      { name: 'Hallitun vetäytymisen suunnitteluprosessin käynnistys', type: 'Julkinen politiikka' },
      { name: 'Vapaaehtoinen korvausohjelma siirtymälle', type: 'Julkinen politiikka' },
      { name: 'Vapautetun maan ennallistamissuunnitelma', type: 'Luontopohjainen ratkaisu' },
    ],
    results: [
      { label: 'Rekisteröityneet kotitaloudet' },
      { label: 'Häiritsevien tulvien esiintymistiheys' },
      { label: 'Vapautettu maa ennallistamissuunnitelman alla' },
    ],
    insight: {
      text: 'Rekisteröityminen etenee tasaisesti, mutta pysyy selvästi alle ennusteen mukaan riskialttiimmiksi tunnistettujen kotitalouksien osuuden; suunnittelijat huomauttavat, että korvaustaso, enemmän kuin riskitietoisuus, on nyt tärkein este nopeammalle käyttöönotolle.',
      uncertainty:
        'Tämä on maan ensimmäinen tämäntyyppinen hallittu vetäytymisohjelma; vertailukelpoiset tiedot siirtyneiden kotitalouksien pitkän aikavälin tuloksista ovat edelleen rajallisia.',
    },
    related: [
      { action: 'Rannikon puskurivyöhykkeen kaavoitus', outcomeLabel: 'Rekisteröityneet kotitaloudet' },
      { action: 'Vapautetun maan ennallistaminen', outcomeLabel: 'Maa ennallistamissuunnitelman alla' },
      { action: 'Siirtymän korvausohjelma', outcomeLabel: 'Rekisteröityneet kotitaloudet' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Vettä läpäisemättömien pintojen kattavuus',
    baselineNote: 'Münchenin metropoliydin, 2024',
    intro:
      'Münchenin kaupunkiydin on edelleen voimakkaasti päällystetty, mikä rajoittaa sekä luonnollista viemäröintiä että passiivista viilennystä juuri, kun kesäiset helleaallot ja rankkasateet yleistyvät molemmat.',
    ingredients: {
      hazard: [
        { name: 'Yhdistettyjen kuumuus- ja rankkasadejaksojen esiintymistiheys', why: 'Kaupungit kohtaavat nyt molemmat vaarat samana kautena, joskus samalla viikolla.' },
        { name: 'Hulevesien huippuvirtaama', why: 'Määrittää viemäröintikuorman, jonka vihreän infrastruktuurin on absorboitava.' },
      ],
      exposure: [
        { name: 'Vettä läpäisemättömien pintojen kattavuus', why: 'Suora tekijä sekä pintavalunnalle että lämmön varastoitumiselle.' },
        { name: 'Väestö korttelilla, joissa vähän kasvillisuutta', why: 'Tunnistaa asukkaat ilman viilennyksen ja viemäröinnin yhdistettyjä hyötyjä.' },
      ],
      vulnerability: [
        { name: 'Korttelit viherkynnyksen alapuolella', why: 'Ilmaisee, missä elämänlaadun ja kestävyyden ero on suurin.' },
        { name: 'Vyöhykkeet, joilla riski yhdistelmäviemärin ylivuodosta', why: 'Vanhemmat viemäröintiverkot pahentavat altistumista valunnalle.' },
      ],
      adaptation: [
        { name: 'Vihreän infrastruktuurin pinta-ala', why: 'Seuraa puistojen, viherkattojen ja vihreiden kourujen yhdistettyä pinta-alaa.' },
        { name: 'Muuntaminen läpäiseviksi pinnoiksi', why: 'Mittaa molempien vaarojen aiheuttajana toimivan vettä läpäisemättömän pinnan suoraa vähentymistä.' },
      ],
    },
    actions: [
      { name: 'Viherkattovelvoite uudisrakentamiselle', type: 'Sääntely' },
      { name: 'Vihreiden kourujen ohjelma', type: 'Luontopohjainen ratkaisu' },
      { name: 'Kunnostus läpäisevällä päällysteellä', type: 'Infrastruktuuri' },
    ],
    results: [
      { label: 'Vettä läpäisemättömien pintojen kattavuus' },
      { label: 'Vihreän infrastruktuurin pinta-ala' },
      { label: 'Hulevesien huippuvirtaama' },
    ],
    insight: {
      text: 'Pintavalunnan väheneminen keskittyi kortteleihin, jotka yhdistivät vihreät kourut läpäisevään päällysteeseen; pelkät viherkatot osoittivat pienemmän viemäröintivaikutuksen huolimatta viilennyshyödystä.',
      uncertainty: 'Valuntatiedot on mallinnettu hydrologisella simulaatiolla, joka on kalibroitu seuratuille purkupisteille eikä mitattu koko kaupungin laajuisesti.',
    },
    related: [
      { action: 'Vihreiden kourujen ohjelma', outcomeLabel: 'Hulevesien huippuvirtaama' },
      { action: 'Kunnostus läpäisevällä päällysteellä', outcomeLabel: 'Vettä läpäisemättömien pintojen kattavuus' },
      { action: 'Viherkattovelvoite', outcomeLabel: 'Vihreän infrastruktuurin pinta-ala' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Muuntoasemat tulvariskialueella',
    baselineNote: 'Thessalonikin metropoliverkko, 2024',
    intro:
      'Merkittävä osa Thessalonikin muuntoasemista ja pumppuasemista sijaitsee kartoitetuilla tulvariskialueilla, mikä luo yhdistetyn vikaantumisreitin, jossa tulva voi katkaista sekä sähkön että veden yhtä aikaa.',
    ingredients: {
      hazard: [
        { name: 'Yhdistettyjen vaarojen samanaikaisuus', why: 'Erityinen riski on kahden järjestelmän samanaikainen vikaantuminen, ei kumpikaan erikseen.' },
        { name: 'Äärimmäisten tuulien ja tulvien esiintymistiheys', why: 'Kaksi vaaratyyppiä, jotka todennäköisimmin häiritsevät infrastruktuuria samanaikaisesti.' },
      ],
      exposure: [
        { name: 'Kriittiset laitokset vaara-alueella', why: 'Muuntoasemat, pumppuasemat ja varastot kartoitetuilla riskialueilla.' },
        { name: 'Väestö, jota palvelevat yhden vikapisteen omaavat laitokset', why: 'Osoittaa, kuinka moni asukas on riippuvainen infrastruktuurista ilman varmistusta.' },
      ],
      vulnerability: [
        { name: 'Laitokset ilman varavirtaa', why: 'Määrittää, kehittyykö yksittäisestä viasta laajempi palvelukatkos.' },
        { name: 'Vanhentuneen infrastruktuurin osuus', why: 'Vanhemmat laitteet ovat yleensä vähemmän kestäviä yhdistetyssä rasituksessa.' },
      ],
      adaptation: [
        { name: 'Vahvistetut tai siirretyt kriittiset laitokset', why: 'Suora mittari vähentyneestä altistumisesta laitoksille, joilla on suurimmat seuraukset.' },
        { name: 'Laitokset, joilla varavirta tai varmistus', why: 'Seuraa toimenpidettä, joka rajoittaa kaskadivian laajuutta.' },
      ],
    },
    actions: [
      { name: 'Muuntoasemien tulvasuojausohjelma', type: 'Infrastruktuuri' },
      { name: 'Varavirta, pumppuasemat', type: 'Infrastruktuuri' },
      { name: 'Kriittisten laitosten siirto, 2 laitosta', type: 'Infrastruktuuri' },
    ],
    results: [
      { label: 'Muuntoasemat tulvariskialueella' },
      { label: 'Laitokset, joilla varavirta' },
      { label: 'Yhdistetyt vikatapahtumat vuodessa' },
    ],
    insight: {
      text: 'Varavirran asennus tuotti nopeimman vähenemän yhdistetyissä vikatapahtumissa; yksittäisten muuntoasemien tulvasuojaus kestää kauemmin ja toteutetaan monivuotisen ohjelman kautta.',
      uncertainty: 'Yhdistettyjen vikatapahtumien lukumäärät perustuvat operaattoreiden vikalokeihin, jotka voivat aliarvioida lyhyitä, itsestään ratkeavia katkoksia.',
    },
    related: [
      { action: 'Muuntoasemien tulvasuojaus', outcomeLabel: 'Muuntoasemat riskialueella' },
      { action: 'Varavirran asennus', outcomeLabel: 'Laitokset, joilla varavirta' },
      { action: 'Kriittisten laitosten siirto', outcomeLabel: 'Yhdistetyt vikatapahtumat' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Osastot, joilla yhteinen ilmastoriskirekisteri',
    baselineNote: 'Lyonin metropolialue, 2024',
    intro:
      'Tieto ilmastoriskeistä Lyonin metropolialueella on historiallisesti ollut erillään liikenne-, vesi-, terveys- ja kaupunkisuunnitteluosastoilla, mikä on hidastanut koordinoitua vastausta yhdistettyihin tapahtumiin.',
    ingredients: {
      hazard: [
        { name: 'Monivaaratapahtumien esiintymistiheys', why: 'Hallintopuutteet merkitsevät eniten, kun useiden osastojen on vastattava samanaikaisesti.' },
        { name: 'Osastojen välinen vasteaika, testattu harjoituksessa', why: 'Suora mittari nykyisen hallintorakenteen todellisesta koordinaatiolaadusta.' },
      ],
      exposure: [
        { name: 'Väestö, jota palvelevat koordinoimattomat vastealueet', why: 'Missä hallinnolliset rajat eivät vastaa yhdistetyn tapahtuman maantiedettä.' },
        { name: 'Osastot ilman jaettuja riskitietoja', why: 'Määrittää tämän sopeutumistapauksen käsittelemän koordinaatioaukon laajuuden.' },
      ],
      vulnerability: [
        { name: 'Päällekkäiset vaaravyöhykkeet osastorajojen välillä', why: 'Selittää, miksi yksittäisen osaston suunnittelu ei havaitse yhdistettyä riskiä.' },
        { name: 'Yhteisen operaatioiden komentoprotokollan puuttuminen', why: 'Tarkka ja korjattavissa oleva hallintopuute, ei yleinen kapasiteettiongelma.' },
      ],
      adaptation: [
        { name: 'Osastot, joilla yhteinen ilmastoriskirekisteri', why: 'Integroidun hallinnon keskeinen rakenteellinen toimenpide.' },
        { name: 'Pidetyt yhteiset monivaaravastausharjoitukset', why: 'Seuraa, muuttuvatko jaetut tiedot todella harjoitelluksi koordinaatioksi.' },
      ],
    },
    actions: [
      { name: 'Jaettu ilmastoriskitietoalusta', type: 'Hallinto' },
      { name: 'Yhteisen operaatioiden komentoprotokollan käyttöönotto', type: 'Hallinto' },
      { name: 'Osastojen väliset vasteharjoitukset', type: 'Varautuminen' },
    ],
    results: [
      { label: 'Osastot, joilla jaettu riskirekisteri' },
      { label: 'Osastojen välinen vasteaika, harjoitus' },
      { label: 'Pidetyt yhteiset harjoitukset vuodessa' },
    ],
    insight: {
      text: 'Harjoituksissa testatut vasteajat paranivat eniten yhteisen komentoprotokollan käyttöönoton jälkeen, ei pelkästään tietojen jakamisen ansiosta; todella harjoiteltu koordinaatio merkitsi enemmän kuin jaetut mittaristot yksinään.',
      uncertainty: 'Vasteaikaluvut perustuvat suunniteltuihin harjoituksiin, jotka eivät välttämättä täysin heijasta koordinaatiota todellisen tapahtuman paineessa.',
    },
    related: [
      { action: 'Jaettu riskitietoalusta', outcomeLabel: 'Osastot, joilla jaettu rekisteri' },
      { action: 'Yhteiset vasteharjoitukset', outcomeLabel: 'Vasteaika, harjoitus' },
      { action: 'Operaatioiden komentoprotokolla', outcomeLabel: 'Vasteaika, harjoitus' },
    ],
  },
}
