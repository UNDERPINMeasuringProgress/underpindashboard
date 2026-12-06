// Danish content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'I flodoplande og kystbyer i Europa presser hyppigere ekstremnedbør og stigende havniveau oversvømmelsesrisikoen ud over historiske normer. Disse tilpasningscases dækker de vigtigste tilpasningsveje: at beskytte mennesker og aktiver, forberede lokalsamfund på at reagere, genoprette naturlige buffere og modernisere de afvandingssystemer, byer er afhængige af.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Reducere befolkningens eksponering for oversvømmelser',
        goal: 'Reducere antallet af mennesker og aktiver, der er eksponeret for oversvømmelsesrisiko.',
        tags: ['Eksponering', 'Arealanvendelse'],
      },
      'improve-flood-preparedness': {
        title: 'Forbedre beredskabet mod oversvømmelser',
        goal: 'Forbedre tidlig varsling og nødberedskab.',
        tags: ['Beredskab', 'Tidlig varsling'],
      },
      'nature-based-flood-protection': {
        title: 'Styrke naturbaseret oversvømmelsesbeskyttelse',
        goal: 'Bruge genopretning af økosystemer til at reducere oversvømmelsers konsekvenser.',
        tags: ['Tilpasning', 'Naturbaserede løsninger'],
      },
      'improve-urban-drainage': {
        title: 'Forbedre byens afvanding',
        goal: 'Reducere konsekvenserne af skybrudsoversvømmelser i byen.',
        tags: ['Infrastruktur', 'Byområde'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Hedebølger bliver længere og mere intense i Syd- og Centraleuropa og lægger pres på sundhedssystemer og byinfrastruktur, der er designet til et køligere klima. Disse tilpasningscases håndterer eksponering i byen, beskyttelse af sårbare beboere og bygningers termiske ydeevne.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Reducere varmeeksponering i byen',
        goal: 'Sænke omgivelses- og overfladetemperaturer i tætte byområder.',
        tags: ['Eksponering', 'Byens grønne områder'],
      },
      'protect-vulnerable-heat': {
        title: 'Beskytte sårbare grupper mod hedebølger',
        goal: 'Forbedre tidlig varsling og nødrespons for udsatte beboere.',
        tags: ['Beredskab', 'Folkesundhed'],
      },
      'building-thermal-resilience': {
        title: 'Forbedre bygningers termiske modstandsdygtighed',
        goal: 'Reducere indendørs varmeeksponering gennem renoveringer og designstandarder.',
        tags: ['Tilpasning', 'Bygninger'],
      },
    },
  },
  drought: {
    intro:
      'Faldende nedbør og stigende vandingsbehov lægger pres på vandressourcerne i Middelhavsområdet. Disse tilpasningscases dækker reduktion af vandforbrug, beskyttelse af landbrugsproduktionen i tørre år og udvikling af ukonventionelle vandkilder.',
    recipes: {
      'water-use-efficiency': {
        title: 'Forbedre effektiviteten af vandforbrug',
        goal: 'Reducere ikke-landbrugsmæssigt vandforbrug og tab i ledningsnettet.',
        tags: ['Tilpasning', 'Vandforsyning'],
      },
      'agricultural-drought-resilience': {
        title: 'Styrke landbrugets modstandsdygtighed mod tørke',
        goal: 'Opretholde landbrugsproduktionen i tørre år.',
        tags: ['Tilpasning', 'Landbrug'],
      },
      'increase-water-reuse': {
        title: 'Øge genbrug af vand',
        goal: 'Udvikle ukonventionelle vandkilder for at mindske afhængigheden af regn.',
        tags: ['Tilpasning', 'Vandforsyning'],
      },
    },
  },
  agriculture: {
    intro:
      'Skiftende nedbørsmønstre, varmestress og nyt skadedyrspres ændrer, hvad landmænd kan dyrke, og hvordan. Disse tilpasningscases dækker afgrødediversificering, fælles jord- og vandforvaltning samt styrkelse af de sikkerhedsnet, der hjælper bedrifter med at klare en dårlig sæson.',
    recipes: {
      'diversify-crops': {
        title: 'Diversificere afgrøder for klimarobusthed',
        goal: 'Reducere klimarisikoen ved afhængighed af én afgrøde gennem diversificering.',
        tags: ['Tilpasning', 'Afgrødeplanlægning'],
      },
      'soil-water-management': {
        title: 'Forbedre jord- og vandforvaltning',
        goal: 'Styrke jordens modstandsdygtighed til at dæmpe både tørke og kraftig regn.',
        tags: ['Tilpasning', 'Jordsundhed'],
      },
      'farmer-early-warning-insurance': {
        title: 'Styrke tidlig varsling og forsikring for landmænd',
        goal: 'Hjælpe bedrifter med at forudse og finansielt klare en dårlig sæson.',
        tags: ['Beredskab', 'Risikooverførsel'],
      },
    },
  },
  wildfire: {
    intro:
      'Længere tørkeperioder og øget brændselsophobning udvider risikoen for naturbrande i Sydeuropa langt ud over den traditionelle sommertop. Disse tilpasningscases håndterer reduktion af brændselsmængden, forbedret detektion og respons samt beredskab i lokalsamfund ved grænsen mellem bebyggelse og vildmark.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Reducere brændselsmængden ved naturbrande',
        goal: 'Reducere mængden og sammenhængen af brændbar vegetation i højrisikoområder.',
        tags: ['Risikoreduktion', 'Arealforvaltning'],
      },
      'wildfire-detection-response': {
        title: 'Forbedre tidlig detektion og respons ved naturbrande',
        goal: 'Reducere brandspredning gennem hurtigere detektion og førsteindsats.',
        tags: ['Beredskab', 'Tidlig varsling'],
      },
      'community-wildfire-preparedness': {
        title: 'Styrke lokalsamfunds beredskab mod naturbrande',
        goal: 'Styrke udsatte lokalsamfunds evne til at forberede sig på og overleve brande.',
        tags: ['Beredskab', 'Lokalsamfund'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Stigende havniveau, stormfloder og kysterosion mødes ved Europas lavtliggende kyster. Disse tilpasningscases dækker reduktion af eksponering for erosion, styrkelse af kystbeskyttelse og planlægning af områder, hvor tilbagetrækning er den mest robuste løsning på lang sigt.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Reducere eksponering for kysterosion',
        goal: 'Begrænse udvikling og eksponering af aktiver i aktivt eroderende kystområder.',
        tags: ['Eksponering', 'Arealanvendelse'],
      },
      'strengthen-coastal-defences': {
        title: 'Styrke kystbeskyttelsen',
        goal: 'Kombinere tekniske og naturbaserede tiltag for at reducere stormfloders konsekvenser.',
        tags: ['Tilpasning', 'Kystbeskyttelse'],
      },
      'managed-retreat-planning': {
        title: 'Understøtte planlægning af styret tilbagetrækning og flytning',
        goal: 'Planlægge og understøtte flytning fra de mest risikofyldte kystområder.',
        tags: ['Tilpasning', 'Planlægning'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Byer koncentrerer eksponeringen for næsten alle klimafarer på én gang: varme, oversvømmelser og pres på infrastruktur, der ikke er designet til nutidens ekstremer. Disse tilpasningscases anlægger en tværgående tilgang: gøre bystrukturen grønnere, styrke kritisk infrastruktur og koordinere risikostyring på tværs af forvaltninger, der alt for ofte arbejder isoleret.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Udvide grøn infrastruktur i byen',
        goal: 'Udvide grøn infrastruktur for at levere afkøling, afvanding og livskvalitet samtidig.',
        tags: ['Tilpasning', 'Byens grønne områder'],
      },
      'critical-infrastructure-resilience': {
        title: 'Styrke modstandsdygtigheden i kritisk infrastruktur',
        goal: 'Styrke el-, vand- og transportnet mod kombineret klimastress.',
        tags: ['Tilpasning', 'Infrastruktur'],
      },
      'integrated-urban-risk-governance': {
        title: 'Forbedre integreret byrisikostyring',
        goal: 'Koordinere klimarisikostyring på tværs af byens forvaltninger og myndigheder.',
        tags: ['Forvaltning', 'Beredskab'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Mennesker i højrisikoområder for oversvømmelse',
    baselineNote: 'Ebro-deltaets afvandingsområde, 2024',
    intro:
      'Oversvømmelseseksponeringen i Ebro-deltaets afvandingsområde er steget det seneste årti, da bebyggelse har bredt sig ind i den oversvømmelsestruede slette hurtigere end beskyttelsesværker er blevet udbygget. Omtrent hver sjette beboer bor nu i et område med mindst 1 % årlig sandsynlighed for oversvømmelse.',
    ingredients: {
      hazard: [
        { name: 'Ekstremnedbør', why: 'Afgør, hvor ofte regn overstiger afvandings- og flodkapaciteten.' },
        { name: 'Oversvømmelseshyppighed', why: 'Følger, hvor ofte den 100-årige grænse nu overskrides.' },
      ],
      exposure: [
        { name: 'Eksponeret befolkning', why: 'Tæller beboere inden for de modellerede oversvømmelsesområder.' },
        { name: 'Eksponerede aktiver', why: 'Værdisætter bygninger og infrastruktur inden for de samme områder.' },
      ],
      vulnerability: [
        { name: 'Sårbar befolkning', why: 'Markerer beboere med lavere evne til at evakuere eller komme sig.' },
        { name: 'Socioøkonomiske faktorer', why: 'Forklarer, hvorfor samme oversvømmelse rammer nogle husstande hårdere.' },
      ],
      adaptation: [
        { name: 'Beskyttet befolkning', why: 'Tæller beboere bag fungerende oversvømmelsessikring.' },
        { name: 'Dækning af oversvømmelsesbeskyttelse', why: 'Andel af det eksponerede areal med en teknisk eller naturbaseret buffer.' },
      ],
    },
    actions: [
      { name: 'Reform af zoneinddelingen for oversvømmelsesslette', type: 'Offentlig politik' },
      { name: 'Opkøb af 340 højrisikoejendomme', type: 'Arealanvendelse' },
      { name: 'Genopretning af oversvømmelsesslette, nedre Ebro', type: 'Naturbaseret løsning' },
      { name: 'Tilskyndelsesprogram til flytning', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Eksponeret befolkning' },
      { label: 'Eksponerede aktiver (relativt)' },
      { label: 'Beskyttet befolkning' },
    ],
    insight: {
      text: 'Eksponeringen faldt hurtigst i de to kommuner, der kombinerede zonereform med opkøb, frem for udelukkende at basere sig på flyttetilskyndelser. Genopretningsprojektet ved nedre Ebro står for omkring en tredjedel af faldet.',
      uncertainty:
        'Eksponeringsestimaterne bygger på en opdatering af bygningsregistret fra 2024; tal fra før 2021 er modelleret ud fra ældre matrikeldata og er behæftet med større usikkerhed.',
    },
    related: [
      { action: 'Opkøb og genforbindelse af oversvømmelsesslette', outcomeLabel: 'Eksponeret befolkning' },
      { action: 'Kun zonereform', outcomeLabel: 'Eksponeret befolkning' },
      { action: 'Opkøb og digetilbagetrækning', outcomeLabel: 'Eksponerede aktiver' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Befolkning dækket af oversvømmelsesvarsler',
    baselineNote: 'Loire-afvandingsområdet, 2024',
    intro:
      'Varslingstiderne i Loire-afvandingsområdet har historisk været for korte for husstande uden egen evakueringsplan. En regional modernisering af tidlig varsling er ved at blive udrullet i et afvandingsområde, hvor skybrudsoversvømmelser kan opstå på under seks timer.',
    ingredients: {
      hazard: [
        { name: 'Hyppighed af skybrudsoversvømmelser', why: 'Netop for disse pludselige hændelser skal tidlig varsling vinde tid.' },
        { name: 'Hastighed af stigende flodniveau', why: 'Det fysiske signal, der udløser en varsel før oversvømmelsens højdepunkt.' },
      ],
      exposure: [
        { name: 'Befolkning i varslingsområdet', why: 'Afgør, hvor mange beboere en hurtigere varsel kunne nå.' },
        { name: 'Husstande uden egen oversvømmelsesplan', why: 'En varsel nytter kun, hvis den følges af en allerede indøvet handling.' },
      ],
      vulnerability: [
        { name: 'Beboere uden tilmelding til mobilvarsler', why: 'Den primære kanal, der nu bruges til at levere en rettidig varsel.' },
        { name: 'Husstande med nedsat mobilitet', why: 'Evakuering tager længere tid, så disse husstande skal varsles først.' },
      ],
      adaptation: [
        { name: 'Befolkning dækket af oversvømmelsesvarsler', why: 'Følger rækkevidden af selve det tidlige varslingssystem.' },
        { name: 'Husstande med en indøvet oversvømmelsesplan', why: 'Måler, om dækning reelt omsættes til beredskab.' },
      ],
    },
    actions: [
      { name: 'Modernisering af målestationsnetværk', type: 'Overvågning' },
      { name: 'Kampagne for tilmelding til mobilvarsler', type: 'Tidlig varsling' },
      { name: 'Oplysning af husstande om oversvømmelsesplan', type: 'Beredskab' },
    ],
    results: [
      { label: 'Befolkning dækket af varsler' },
      { label: 'Husstande med en oversvømmelsesplan' },
      { label: 'Gennemsnitlig varslingstid' },
    ],
    insight: {
      text: 'Husstande tilmeldt mobilvarsler var omkring tre gange så tilbøjelige til også at udarbejde en oversvømmelsesplan; de to tiltag forstærkede hinanden i stedet for at blive taget i brug uafhængigt.',
      uncertainty:
        'Varslingstiderne stammer fra logs fra måle-varslingssystemet; husstandenes faktiske reaktionstid er ikke testet uafhængigt i felten.',
    },
    related: [
      { action: 'Målestationsnetværk + mobilvarsler', outcomeLabel: 'Dækning af varsler' },
      { action: 'Kun oplysning af husstande', outcomeLabel: 'Husstande med en plan' },
      { action: 'Stationer + oplysning kombineret', outcomeLabel: 'Varslingstid' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Oversvømmelsesslette under aktiv genopretning',
    baselineNote: 'Venetos lavland, 2024',
    intro:
      'Årtiers digebygning har afskåret store dele af Venetos lavland fra dets historiske oversvømmelsesslette og fjernet en naturlig vandopbevaring, der tidligere dæmpede oversvømmelsestoppe, før de nåede byområder nedstrøms.',
    ingredients: {
      hazard: [
        { name: 'Flodens spidsvandføring', why: 'Den vandføring, diger og oversvømmelsessletter tilsammen skal kunne absorbere.' },
        { name: 'Oversvømmelseshyppighed', why: 'Hyppigere toppe reducerer tiden mellem genopretning og gevinst.' },
      ],
      exposure: [
        { name: 'Eksponeret befolkning nedstrøms', why: 'Den befolkning, som genopretningen opstrøms i sidste ende skal beskytte.' },
        { name: 'Afskåret historisk oversvømmelsesslette', why: 'Afgør, hvor meget opbevaringskapacitet der stadig kan genoprettes.' },
      ],
      vulnerability: [
        { name: 'Digernes alder og tilstand', why: 'Ældre, forfaldne diger er mindre pålidelige ved en ekstrem hændelse.' },
        { name: 'Tab af bufferzoner med vådområder', why: 'Forklarer, hvorfor oversvømmelsestoppe nu når nedstrøms hurtigere end tidligere.' },
      ],
      adaptation: [
        { name: 'Genforbundet oversvømmelsesslette', why: 'Direkte mål for genoprettet naturlig opbevaringskapacitet.' },
        { name: 'Dæmpning af spidsvandføring', why: 'Det resultat, genopretningen reelt skal give nedstrøms.' },
      ],
    },
    actions: [
      { name: 'Digetilbagetrækning, biflod til Øvre Adige', type: 'Naturbaseret løsning' },
      { name: 'Pilotprojekt for genforbindelse af vådområder', type: 'Naturbaseret løsning' },
      { name: 'Jorderhvervelse i oversvømmelsesslette', type: 'Arealanvendelse' },
    ],
    results: [
      { label: 'Genforbundet oversvømmelsesslette' },
      { label: 'Dæmpning af spidsvandføring' },
      { label: 'Oversvømmelsesskader nedstrøms (relativt)' },
    ],
    insight: {
      text: 'Dæmpningen af spidsvandføringen blev først målbar, efter det andet genopretningssted var i drift; en enkelt genforbundet strækning var ikke nok til at give en synlig effekt nedstrøms.',
      uncertainty:
        'Dæmpningen er modelleret ud fra en hydraulisk simulering valideret med to målte hændelser; den er endnu ikke testet mod en meget ekstrem oversvømmelse.',
    },
    related: [
      { action: 'Genopretning af oversvømmelsesslette', outcomeLabel: 'Eksponeret befolkning' },
      { action: 'Genforbindelse af vådområder', outcomeLabel: 'Dæmpning af spidsvandføring' },
      { action: 'Styret opkøb af oversvømmelsesslette', outcomeLabel: 'Genforbundet oversvømmelsesslette' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Afvandingsnet over designkapacitet',
    baselineNote: 'Vallonske bycentre, 2024',
    intro:
      'Regnvandsnettene i de ældre bycentre i Vallonien blev designet til en regnintensitet, som korte, intense sommertordenvejr nu regelmæssigt overstiger, hvilket forårsager skybrudsoversvømmelser selv, hvor flodniveauerne forbliver langt under brinken.',
    ingredients: {
      hazard: [
        { name: 'Intensitet af kortvarig nedbør', why: 'Præcis den fare, byens afvandingskapacitet er dimensioneret til.' },
        { name: 'Hyppighed af overløb fra fælleskloak', why: 'Et direkte tegn på, at nettets nuværende kapacitet er overskredet.' },
      ],
      exposure: [
        { name: 'Befolkning i skybrudsoversvømmelsesområde', why: 'Beboere i risiko, selv hvor flodoversvømmelseskort ikke viser eksponering.' },
        { name: 'Eksponeret underjordisk infrastruktur', why: 'Transport- og forsyningsaktiver, der specifikt er sårbare over for skybrudsoversvømmelser.' },
      ],
      vulnerability: [
        { name: 'Nettstrækninger over kapacitet', why: 'Identificerer præcis, hvor opgraderinger haster mest.' },
        { name: 'Andel befæstede overflader', why: 'Afgør, hvor meget regn der reelt når afvandingsnettet.' },
      ],
      adaptation: [
        { name: 'Længde af moderniseret net', why: 'Følger den direkte udvidelse af afvandingsnettets kapacitet.' },
        { name: 'Dækning af naturbaseret regnvandshåndtering', why: 'Måler den supplerende, naturbaserede vej til samme resultat.' },
      ],
    },
    actions: [
      { name: 'Kapacitetsudvidelse af kloaknettet', type: 'Infrastruktur' },
      { name: 'Renovering med naturbaseret regnvandshåndtering', type: 'Naturbaseret løsning' },
      { name: 'Realtidsovervågning af nettet', type: 'Overvågning' },
    ],
    results: [
      { label: 'Net over designkapacitet' },
      { label: 'Dækning af naturbaseret håndtering' },
      { label: 'Skybrudsoversvømmelseshændelser om året' },
    ],
    insight: {
      text: 'Faldet i hændelser var størst i de afvandingsområder, der kombinerede kapacitetsudvidelse med naturbaserede renoveringer; kapacitetsudvidelse alene bremsede stigningen i hændelser uden endnu at vende den.',
      uncertainty: 'Hændelsestallene stammer fra kommunale anmeldelser, som sandsynligvis undervurderer mindre, uanmeldte skybrudsoversvømmelser.',
    },
    related: [
      { action: 'Program for naturbaseret renovering', outcomeLabel: 'Skybrudsoversvømmelseshændelser' },
      { action: 'Kapacitetsudvidelse af nettet', outcomeLabel: 'Net over kapacitet' },
      { action: 'Kombineret opgradering', outcomeLabel: 'Skybrudsoversvømmelseshændelser' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dage over 35°C om året',
    baselineNote: 'Athen-området, gennemsnit 2015-2024',
    intro:
      'Antallet af sommerdage med varme over 35°C er næsten fordoblet i Attika-bassinet siden 1990’erne, koncentreret i kvarterer med mindst trædække og flest betonoverflader.',
    ingredients: {
      hazard: [
        { name: 'Hyppighed af hedebølger', why: 'Tæller sammenhængende varmeepisoder over den lokale tærskel.' },
        { name: 'Afvigelse i maksimumtemperatur', why: 'Måler, hvor meget varmeekstremer nu afviger fra den historiske referenceværdi.' },
      ],
      exposure: [
        { name: 'Befolkning i byens varmeø', why: 'Identificerer beboere i de varmeste bebyggede kvarterer.' },
        { name: 'Eksponerede udendørs arbejdere', why: 'Markerer erhvervsmæssig varmeeksponering som en særskilt risiko.' },
      ],
      vulnerability: [
        { name: 'Andel ældre befolkning', why: 'Alder er den stærkeste prædiktor for varmerelateret dødsrisiko.' },
        { name: 'Grønne arealer pr. indbygger', why: 'Lidt trædække og få parker fjerner et kvarters vigtigste passive afkøling.' },
      ],
      adaptation: [
        { name: 'Trækronedækning', why: 'Følger den mest effektive byafkølingsindsats.' },
        { name: 'Dækning med kølige tage/belægninger', why: 'Måler udbredelsen af renoveringer med reflekterende overflader.' },
      ],
    },
    actions: [
      { name: 'Program for byplantning af træer', type: 'Naturbaseret løsning' },
      { name: 'Pilotprojekt med kølige belægninger, 6 kvarterer', type: 'Infrastruktur' },
      { name: 'Tilskudsordning til grønne tage', type: 'Offentlig politik' },
      { name: 'Netværk af lommeparker', type: 'Naturbaseret løsning' },
    ],
    results: [
      { label: 'Overfladetemperatur, varmeste kvarterer' },
      { label: 'Trækronedækning' },
      { label: 'Befolkning i alvorlig varmeø' },
    ],
    insight: {
      text: 'Kvarterer, der kombinerede træplantning med kølige belægninger, oplevede omkring dobbelt så stort fald i overfladetemperatur sammenlignet med kun træplantning. Gevinsterne koncentreres, når trækronen når en modenhedstærskel, typisk efter anden sommer.',
      uncertainty:
        'Overfladetemperaturen stammer fra termiske satellitbilleder med 100 m opløsning; kvartersgennemsnit kan skjule variationer fra karré til karré.',
    },
    related: [
      { action: 'Pilotprojekt med kølige belægninger', outcomeLabel: 'Overfladetemperatur' },
      { action: 'Kun træplantning', outcomeLabel: 'Trækronedækning' },
      { action: 'Grønne tage og lommeparker', outcomeLabel: 'Befolkning i varmeø' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Varmerelaterede nødopkald pr. hedebølge',
    baselineNote: 'Regionen Puglia, gennemsnit 2022-2024',
    intro:
      'Varmerelaterede hospitalsindlæggelser i Puglia stiger kraftigt under flerdags-hedebølger, koncentreret blandt alene boende beboere over 75 år.',
    ingredients: {
      hazard: [
        { name: 'Hedebølgens varighed', why: 'Sundhedsrisikoen ophobes for hver ekstra sammenhængende varmedag.' },
        { name: 'Mindste nattemperatur', why: 'Manglende natlig afkøling er en stærkere dødelighedsfaktor end dagtemperaturtoppe.' },
      ],
      exposure: [
        { name: 'Befolkning uden aircondition i hjemmet', why: 'Husstande uden aircondition oplever en hedebølge fuldt ud indendørs.' },
        { name: 'Alene boende beboere, 75 år og derover', why: 'Isolation forsinker opdagelsen af varmerelaterede nødsituationer.' },
      ],
      vulnerability: [
        { name: 'Forekomst af kroniske sygdomme', why: 'Hjerte-kar- og luftvejssygdomme øger den varmerelaterede dødsrisiko betydeligt.' },
        { name: 'Adgang til kølecentre', why: 'Afstanden, der skal tilbagelægges, afgør, om udsatte beboere kan nå et sted at søge ly.' },
      ],
      adaptation: [
        { name: 'Befolkning dækket af hedebølgevarsler', why: 'Måler rækkevidden af det tidlige varslingssystem.' },
        { name: 'Registrerede sårbare beboere', why: 'Følger tilmeldingen til opfølgningsregistret, der udløser kontrolbesøg.' },
      ],
    },
    actions: [
      { name: 'Regionalt varme-sundhedsvarslingssystem', type: 'Tidlig varsling' },
      { name: 'Register over sårbare beboere og besøg', type: 'Socialtjeneste' },
      { name: 'Udvidelse af netværket af kølecentre', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Varmerelaterede nødopkald' },
      { label: 'Registrerede sårbare beboere' },
      { label: 'Besøgstal i kølecentre' },
    ],
    insight: {
      text: 'Nødopkald faldt mest i kvarterer, hvor besøgsregistret blev iværksat, før det første kølecenter åbnede; personlig opfølgning ser ud til at tælle lige så meget som den fysiske infrastruktur.',
      uncertainty: 'Data om nødopkald er en indirekte indikator for varmerelateret sygelighed; de undervurderer beboere, der ikke tilkalder hjælp.',
    },
    related: [
      { action: 'Register og kontrolbesøg', outcomeLabel: 'Nødopkald' },
      { action: 'Udvidelse af kølecentre', outcomeLabel: 'Besøgstal' },
      { action: 'Kun varslingssystem', outcomeLabel: 'Dækning af varsler' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Boliger over 30°C indendørs på spidsdage',
    baselineNote: 'Boligmasse fra før 1990, Andalusien',
    intro:
      'Store dele af den andalusiske boligmasse er ældre end de termiske byggestandarder. På meget varme dage overstiger indendørstemperaturerne i ældre bygninger regelmæssigt de niveauer, der anses for sikre for ældre beboere.',
    ingredients: {
      hazard: [
        { name: 'Højeste indendørstemperatur', why: 'Den eksponering, der reelt rammer beboerne, adskilt fra udendørs målinger.' },
        { name: 'Hyppighed af hedebølger', why: 'Hyppigere hændelser giver mindre tid til, at renoveringstiltag betaler sig.' },
      ],
      exposure: [
        { name: 'Boliger fra før 1990', why: 'Identificerer boligmassen bygget, før termiske standarder eksisterede.' },
        { name: 'Husstande uden isolering', why: 'Direkte indikator for renoveringsbehov.' },
      ],
      vulnerability: [
        { name: 'Andel lavindkomstejere', why: 'Renoveringsomkostninger er den største barriere for de mest eksponerede husstande.' },
        { name: 'Boliger på øverste etage eller med dårlig ventilation', why: 'Placeringen i bygningen forværrer varmerisikoen uafhængigt af indkomst.' },
      ],
      adaptation: [
        { name: 'Renoverede boliger', why: 'Følger udbredelsen af isolering, afskærmning og ventilationsforbedringer.' },
        { name: 'Bygninger, der opfylder den nye termiske standard', why: 'Måler overholdelse af den reviderede regionale byggestandard.' },
      ],
    },
    actions: [
      { name: 'Regionalt renoveringstilskud', type: 'Offentlig politik' },
      { name: 'Ny termisk byggestandard', type: 'Regulering' },
      { name: 'Pilotprojekt for renovering med udvendig afskærmning', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Boliger over 30°C indendørs' },
      { label: 'Renoverede boliger' },
      { label: 'Bygninger, der opfylder den nye standard' },
    ],
    insight: {
      text: 'Brugen af tilskuddet koncentrerede sig blandt ejere, der allerede lå tæt på indkomstgrænsen; de fattigste husstande, ofte lejere, har hidtil haft mindst gavn af det.',
      uncertainty:
        'Data om indendørstemperatur stammer fra et panel af 1.200 boliger med sensorer, ikke hele boligmassen, og gælder muligvis ikke for boliger på landet.',
    },
    related: [
      { action: 'Renoveringstilskud', outcomeLabel: 'Renoverede boliger' },
      { action: 'Pilotprojekt med afskærmning', outcomeLabel: 'Højeste indendørstemperatur' },
      { action: 'Ny byggestandard', outcomeLabel: 'Bygninger, der opfylder standarden' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Tabsrate i vandnettet',
    baselineNote: 'Regionalt forsyningsselskab i Thessalien, 2023',
    intro:
      'Næsten en tredjedel af det behandlede vand i Thessaliens distributionsnet går tabt, før det når brugerne, netop når efterspørgslen stiger kraftigt i tørre år, mens reservoirniveauerne falder.',
    ingredients: {
      hazard: [
        { name: 'Standardiseret nedbørindeks', why: 'Standardmål for nedbørens afvigelse fra det normale.' },
        { name: 'Reservoirernes opbevaringsniveau', why: 'Direkte indikator for den resterende margin, før brugsbegrænsninger indføres.' },
      ],
      exposure: [
        { name: 'Befolkning under brugsbegrænsning', why: 'Tæller beboere underlagt aktive begrænsninger.' },
        { name: 'Kommunal efterspørgsel', why: 'Definerer det grundlag, effektivitetstiltag skal reducere.' },
      ],
      vulnerability: [
        { name: 'Kommuner med kun én kilde', why: 'Kommuner uden reservekilde har ingen margin, hvis hovedkilden svigter.' },
        { name: 'Nettets alder', why: 'Ældre rørnet mister mere vand gennem lækager.' },
      ],
      adaptation: [
        { name: 'Tabsrate i nettet', why: 'Følger ufaktureret vand, der går tabt gennem lækager, før det når en hane.' },
        { name: 'Dækning med smarte målere', why: 'Muliggør lækagedetektion og efterspørgselsbaseret takstsætning.' },
      ],
    },
    actions: [
      { name: 'Lækagedetektion og udskiftning af rør', type: 'Infrastruktur' },
      { name: 'Udrulning af smarte målere', type: 'Infrastruktur' },
      { name: 'Progressiv takstsætning under tørke', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Tabsrate i nettet' },
      { label: 'Dækning med smarte målere' },
      { label: 'Sæsonbestemt spidsefterspørgsel' },
    ],
    insight: {
      text: 'Reduktionen af tab gik forud for reduktionen af efterspørgslen; udskiftning af rør gav hurtigere resultater end takstreformen, som stadig er i sin første fulde sæson.',
      uncertainty: 'Efterspørgselstallene er ikke vejrjusterede; en del af faldet kan afspejle et mildere 2023 snarere end alene takstreformen.',
    },
    related: [
      { action: 'Udrulning af smarte målere', outcomeLabel: 'Tabsrate i nettet' },
      { action: 'Kun udskiftning af rør', outcomeLabel: 'Tabsrate i nettet' },
      { action: 'Progressiv takstsætning under tørke', outcomeLabel: 'Sæsonbestemt spidsefterspørgsel' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Vandet areal med underskudsvanding',
    baselineNote: 'Alentejo, dyrkningssæson 2024',
    intro:
      'Bedrifter i Alentejo er stærkt afhængige af vanding fra reservoirer, der er faldet under 40 % af kapaciteten i tre af de seneste fem år, hvilket tvinger en voksende andel af det dyrkede areal til underskudsvanding.',
    ingredients: {
      hazard: [
        { name: 'Sammenhængende tørre måneder', why: 'Landbrugets vandstress ophobes med varigheden, ikke kun med nedbørsunderskuddet.' },
        { name: 'Jordfugtighedsunderskud', why: 'Mere direkte knyttet til afgrødestress end det rene nedbørsunderskud.' },
      ],
      exposure: [
        { name: 'Vandet areal', why: 'Definerer det areal, der er i risiko, hvis vandtildelingen begrænses.' },
        { name: 'Bedrifter afhængige af én kilde', why: 'Koncentrerer risikoen, når den kilde begrænses.' },
      ],
      vulnerability: [
        { name: 'Andel af små bedrifter', why: 'Små bedrifter har mindre kapital at investere i effektivitetstiltag.' },
        { name: 'Andel af vandkrævende afgrøder', why: 'Afgrødesammensætningen afgør produktionens eksponering for tildelingsnedskæringer.' },
      ],
      adaptation: [
        { name: 'Dækning med drypvanding', why: 'Det vigtigste greb til at reducere landbrugets vandbehov uden at reducere udbyttet.' },
        { name: 'Udbredelse af tørkeresistente sorter', why: 'Reducerer direkte udbyttets følsomhed over for vandstress.' },
      ],
    },
    actions: [
      { name: 'Tilskud til omlægning til drypvanding', type: 'Offentlig politik' },
      { name: 'Forsøg med tørkeresistente sorter', type: 'Landbrug' },
      { name: 'Netværk af jordfugtighedssensorer', type: 'Overvågning' },
    ],
    results: [
      { label: 'Vandforbrug pr. hektar' },
      { label: 'Dækning med drypvanding' },
      { label: 'Udbyttevariabilitet i tørkeår' },
    ],
    insight: {
      text: 'Bedrifter, der skiftede til drypvanding, før de indførte tørkeresistente sorter, opnåede de største kombinerede vandbesparelser; de to tiltag ser ud til at forstærke hinanden snarere end at erstatte hinanden.',
      uncertainty: 'Udbyttevariabiliteten er estimeret ud fra en stikprøve på 280 bedrifter tilmeldt tilskudsordningen, som muligvis ikke er repræsentativ for ikke-deltagende bedrifter.',
    },
    related: [
      { action: 'Omlægning til drypvanding', outcomeLabel: 'Vandforbrug pr. hektar' },
      { action: 'Tørkeresistente sorter', outcomeLabel: 'Udbyttevariabilitet' },
      { action: 'Overvågning af jordfugtighed', outcomeLabel: 'Vandforbrug pr. hektar' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Genbrugt renset spildevand',
    baselineNote: 'Region Murcia, 2024, primært til vanding',
    intro:
      'Murcia genbruger allerede mere renset spildevand end det meste af Europa, men genbrugskapaciteten har nået et plateau, da efterspørgslen vokser hurtigere, end renseanlæg kan udvides.',
    ingredients: {
      hazard: [
        { name: 'Flerårigt nedbørsunderskud', why: 'Afgør presset på ukonventionelle kilder.' },
        { name: 'Tendens i reservoirtilstrømning', why: 'En faldende tendens signalerer, at genbrug vil skulle dække en voksende andel af efterspørgslen.' },
      ],
      exposure: [
        { name: 'Efterspørgsel dækket med genbrugt vand', why: 'Viser, hvor meget den nuværende forsyning allerede afhænger af genbrug.' },
        { name: 'Landbrugsbrugere af genbrugt vand', why: 'Koncentration af afhængighed blandt vandingsbrugere.' },
      ],
      vulnerability: [
        { name: 'Kapacitetsmargin i renseanlæg', why: 'En lille margin betyder, at genbrugskapaciteten ikke kan absorbere yderligere efterspørgselsstigning.' },
        { name: 'Eksponering for afsaltningsomkostninger', why: 'Den vigtigste reservekilde er også den dyreste og mest energikrævende.' },
      ],
      adaptation: [
        { name: 'Genbrugt renset spildevand', why: 'Direkte mål for den ukonventionelle forsyning, der erstatter ferskvandsbehov.' },
        { name: 'Kapacitet i genbrugsinfrastrukturen', why: 'Følger, om renseanlægskapaciteten holder trit med efterspørgslen.' },
      ],
    },
    actions: [
      { name: 'Udvidelse af tertiært renseanlæg', type: 'Infrastruktur' },
      { name: 'Distributionsnet for genbrugt vand', type: 'Infrastruktur' },
      { name: 'Incitament til landbrugsgenbrug', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Genbrugt renset spildevand' },
      { label: 'Kompenseret ferskvandsbehov' },
      { label: 'Kapacitetsmargin i rensning' },
    ],
    insight: {
      text: 'De genbrugte mængder fortsætter med at stige, men den svindende kapacitetsmargin er det, man skal holde øje med; uden yderligere anlægsudvidelse forventes væksten i genbrug at stagnere inden for to til tre sæsoner.',
      uncertainty: 'Kapacitetsmarginen er modelleret ud fra operatørrapporterede tal og er ikke blevet uafhængigt revideret siden 2023.',
    },
    related: [
      { action: 'Udvidelse af genbrugsnettet', outcomeLabel: 'Genbrugt spildevand' },
      { action: 'Udvidelse af renseanlægget', outcomeLabel: 'Kapacitetsmargin' },
      { action: 'Incitament til landbrugsgenbrug', outcomeLabel: 'Kompenseret ferskvandsbehov' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Dyrket areal i kontinuerlig monokultur',
    baselineNote: 'Venetos lavland, 2024',
    intro:
      'Næsten halvdelen af det dyrkede areal i Venetos lavland forbliver i kontinuerlig majsdyrkning, et system der i stigende grad er udsat for både varmestress og sommerlig vandstress i samme år.',
    ingredients: {
      hazard: [
        { name: 'Varmestressdage i dyrkningssæsonen', why: 'Forårsager direkte udbyttetab i varmefølsomme afgrøder.' },
        { name: 'Sommerligt nedbørsunderskud', why: 'Forværrer varmestress i det samme kritiske vækstvindue.' },
      ],
      exposure: [
        { name: 'Areal i monokultur', why: 'Et koncentreret afgrødevalg koncentrerer klimarisikoen.' },
        { name: 'Landbrugsindkomst afhængig af én afgrøde', why: 'Den finansielle eksponering afspejler den agronomiske eksponering.' },
      ],
      vulnerability: [
        { name: 'Andel af små bedrifter', why: 'Små bedrifter har mindre kapacitet til at bære omkostningen ved omstilling til diversificering.' },
        { name: 'Adgang til afsætningsmuligheder for andre afgrøder', why: 'Diversificering betaler sig kun, hvis der er en køber til den nye afgrøde.' },
      ],
      adaptation: [
        { name: 'Areal i diversificeret sædskifte', why: 'Følger udbredelsen af den centrale tilpasningspraksis.' },
        { name: 'Bedrifter med en sekundær indtægtsafgrøde', why: 'Et mere direkte mål for opnået risikoreduktion end blot arealet.' },
      ],
    },
    actions: [
      { name: 'Rådgivningstjeneste for diversificering', type: 'Rådgivning' },
      { name: 'Markedsudvikling for andre afgrøder', type: 'Marked' },
      { name: 'Overgangstilskud til diversificering', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Areal i diversificeret sædskifte' },
      { label: 'Bedrifter med en sekundær indtægtsafgrøde' },
      { label: 'Udbyttetab i varmestressår' },
    ],
    insight: {
      text: 'Diversificerede bedrifter med rådgivning opnåede omkring dobbelt så stor gevinst i udbyttestabilitet som bedrifter, der kun modtog tilskud; adgang til agronomisk rådgivning ser ud til at betyde mere end tilskuddets størrelse.',
      uncertainty: 'Tallene for udbyttetab sammenligner et lille panel af diversificerede bedrifter med regionale gennemsnit uden en matchet kontrolgruppe.',
    },
    related: [
      { action: 'Kun rådgivningstjeneste', outcomeLabel: 'Areal i diversificeret sædskifte' },
      { action: 'Markedsudvikling', outcomeLabel: 'Sekundær indtægtsafgrøde' },
      { action: 'Overgangstilskud', outcomeLabel: 'Udbyttetab i varmestressår' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Dyrket areal med dæksædter',
    baselineNote: 'Vallonien, 2024',
    intro:
      'Jordens organiske indhold er faldet på store dele af Valloniens landbrugsjord de seneste årtier, hvilket har reduceret jordens evne til at tilbageholde vand både i tørre perioder og under kraftig regn.',
    ingredients: {
      hazard: [
        { name: 'Nedbørsintensitetsindeks', why: 'Afgør, hvor meget vand jorden skal absorbere inden for et kort tidsrum.' },
        { name: 'Sammenhængende tørre dage', why: 'Definerer tørkedelen af udfordringen med jordens vandtilbageholdelse.' },
      ],
      exposure: [
        { name: 'Dyrket areal med forringet jordstruktur', why: 'Identificerer det areal, der er mindst i stand til at dæmpe begge yderpunkter.' },
        { name: 'Dyrkede skråninger udsat for erosion', why: 'Forværrer tabet af vandtilbageholdelse gennem tab af muldjord.' },
      ],
      vulnerability: [
        { name: 'Jordens organiske indhold, mest sårbare bedrifter', why: 'Bedrifter, der starter med de fattigste jorde, opbygger risiko hurtigst.' },
        { name: 'Andel af kontinuerlig jordbearbejdning', why: 'Pløjning er den vigtigste drivkraft bag fortsat jordforringelse.' },
      ],
      adaptation: [
        { name: 'Dækning med dæksædter', why: 'Følger den praksis, der mest direkte er knyttet til genopretning af jordens vandtilbageholdelseskapacitet.' },
        { name: 'Areal med reduceret eller ingen jordbearbejdning', why: 'Måler udbredelsen af den supplerende jordforvaltningspraksis.' },
      ],
    },
    actions: [
      { name: 'Tilskud til dæksædter', type: 'Offentlig politik' },
      { name: 'Støtte til omstilling til pløjefri dyrkning', type: 'Offentlig politik' },
      { name: 'Netværk til jordovervågning', type: 'Overvågning' },
    ],
    results: [
      { label: 'Dyrket areal med dæksædter' },
      { label: 'Jordens organiske indhold, overvågede bedrifter' },
      { label: 'Overfladeafstrømning efter kraftig regn' },
    ],
    insight: {
      text: 'Reduktionen af overfladeafstrømning blev først målbar i den tredje sæson efter indførelsen af dæksædter, da det organiske indhold var synligt genoprettet; fordelen følger praksisændringen med omkring to års forsinkelse.',
      uncertainty: 'Jordens organiske indhold udtages årligt fra en overvågningsstikprøve på 400 bedrifter; regionale gennemsnit ekstrapoleres fra denne stikprøve.',
    },
    related: [
      { action: 'Tilskud til dæksædter', outcomeLabel: 'Dækning med dæksædter' },
      { action: 'Omstilling til pløjefri dyrkning', outcomeLabel: 'Overfladeafstrømning efter kraftig regn' },
      { action: 'Netværk til jordovervågning', outcomeLabel: 'Jordens organiske indhold' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Bedrifter dækket af klimaindekseret forsikring',
    baselineNote: 'Puglia, 2024',
    intro:
      'Tilslutningen til klimaindekseret høstforsikring i Puglia forbliver lav i forhold til den voksende eksponering for både tørke og senfrost, hvilket efterlader mange bedrifter finansielt sårbare over for en enkelt dårlig sæson.',
    ingredients: {
      hazard: [
        { name: 'Pålidelighed af sæsonprognoser', why: 'Afgør, hvor meget forvarsel tidlig varsling reelt kan give.' },
        { name: 'Hyppighed af kombinerede varme-tørke-episoder', why: 'Netop den risikokombination, forsikringsprodukter prissættes efter.' },
      ],
      exposure: [
        { name: 'Uforsikret dyrket areal', why: 'Direkte mål for den finansielle eksponering over for en dårlig sæson.' },
        { name: 'Bedrifter uden abonnement på prognoser', why: 'Identificerer bedrifter uden for det tidlige varslingssystems informationskredsløb.' },
      ],
      vulnerability: [
        { name: 'Gælds-indkomstforhold for bedrifter', why: 'Afgør, hvor meget en enkelt dårlig sæson kan true bedriftens levedygtighed.' },
        { name: 'Andel af små bedrifter', why: 'Små bedrifter er generelt mindst i stand til at selvforsikre gennem opsparing.' },
      ],
      adaptation: [
        { name: 'Forsikringstilslutning', why: 'Følger udbredelsen af det vigtigste redskab til finansiel modstandsdygtighed.' },
        { name: 'Abonnenter på sæsonprognoser', why: 'Måler rækkevidden af den tidlige varslings rådgivningstjeneste.' },
      ],
    },
    actions: [
      { name: 'Tilskud til klimaindekseret forsikring', type: 'Offentlig politik' },
      { name: 'Rådgivningstjeneste for sæsonprognoser', type: 'Tidlig varsling' },
      { name: 'Oplysningsprogram for kooperativer', type: 'Rådgivning' },
    ],
    results: [
      { label: 'Forsikringstilslutning' },
      { label: 'Abonnenter på prognoser' },
      { label: 'Uforsikret dyrket areal' },
    ],
    insight: {
      text: 'Tilslutningen voksede hurtigere gennem oplysning via kooperativer end gennem tilskud alene; landmænd var mere tilbøjelige til at tegne forsikring, efter de havde hørt om en nabo, der havde fået udbetaling.',
      uncertainty: 'Tilslutningstallene er selvrapporteret af forsikringsselskaberne; sammenligninger på tværs af regioner bør ses som vejledende, ikke præcise.',
    },
    related: [
      { action: 'Rådgivningstjeneste for prognoser', outcomeLabel: 'Abonnenter på prognoser' },
      { action: 'Oplysning via kooperativer', outcomeLabel: 'Forsikringstilslutning' },
      { action: 'Kun forsikringstilskud', outcomeLabel: 'Forsikringstilslutning' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Skovareal med høj brændselsmængde',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'Årtiers tilbagegang i græsning og skovforvaltning har efterladt store skovområder i Provence med tætte, sammenhængende brændselsmængder, hvilket giver brande mulighed for at sprede sig hurtigere og brænde mere intenst.',
    ingredients: {
      hazard: [
        { name: 'Meteorologisk brandrisikoindeks', why: 'Kombinerer temperatur, luftfugtighed og vind i et dagligt standardmål for brandfare.' },
        { name: 'Brændslets fugtindhold', why: 'Den direkte fysiske faktor for, hvor let vegetation antændes og spreder ild.' },
      ],
      exposure: [
        { name: 'Skovareal ved grænsen mellem bebyggelse og vildmark', why: 'Hvor brændsel og bebyggelse overlapper, er konsekvenserne af en brandkilde størst.' },
        { name: 'Ubehandlet areal med høj brændselsmængde', why: 'Definerer omfanget af den resterende opgave med brændselsreduktion.' },
      ],
      vulnerability: [
        { name: 'Rate for jordopgivelse', why: 'Opgivet landbrugsjord er en vigtig drivkraft for brændselsophobning.' },
        { name: 'Lokalsamfund med kun én adgangsvej', why: 'Begrænsede flugtveje forværrer konsekvenserne af en hurtig brand.' },
      ],
      adaptation: [
        { name: 'Længde af brandbælte-netværk', why: 'Følger den primære fysiske foranstaltning til at bremse brandspredning.' },
        { name: 'Areal med kontrolleret afbrænding/græsning', why: 'Måler aktiv brændselsreduktion ud over passive brandbælter.' },
      ],
    },
    actions: [
      { name: 'Udvidelse af brandbælte-netværket', type: 'Arealforvaltning' },
      { name: 'Program for styret græsning', type: 'Arealforvaltning' },
      { name: 'Pilotprojekt for kontrolleret afbrænding', type: 'Arealforvaltning' },
    ],
    results: [
      { label: 'Skovareal med høj brændselsmængde' },
      { label: 'Længde af brandbælte-netværk' },
      { label: 'Areal med styret græsning' },
    ],
    insight: {
      text: 'Brandbælter kombineret med styret græsning reducerede brændselsmængden omkring 40 % hurtigere end brandbælter alene, selvom væksten i det afgræssede areal er aftaget, efterhånden som det mest tilgængelige land allerede er inddraget.',
      uncertainty: 'Brændselsmængden estimeres via periodiske LiDAR-opmålinger, cirka hvert andet år; den årlige udvikling interpoleres mellem opmålingsdatoer.',
    },
    related: [
      { action: 'Program for kontrolleret afbrænding', outcomeLabel: 'Areal med høj brændselsmængde' },
      { action: 'Udvidelse af brandbælter', outcomeLabel: 'Længde af brandbælte-netværk' },
      { action: 'Styret græsning', outcomeLabel: 'Areal med styret græsning' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Gennemsnitlig tid til første indsats',
    baselineNote: 'Højrisikoområder, Andalusien, 2024',
    intro:
      'Den gennemsnitlige indsatstid i højrisikoområder er faldet kraftigt siden idriftsættelsen af et detektionsnetværk med satellit og kameraer, selvom der stadig er dækningshuller i de mest afsidesliggende skovområder.',
    ingredients: {
      hazard: [
        { name: 'Meteorologisk brandrisikoindeks', why: 'Dage med høj fare er de dage, hvor hurtig detektion betyder mest.' },
        { name: 'Historisk tæthed af brandkilder', why: 'Identificerer, hvor investering i detektion har det bedste forventede afkast.' },
      ],
      exposure: [
        { name: 'Skovareal uden kameradækning', why: 'Detektionshuller omsættes direkte til langsommere indsats.' },
        { name: 'Lokalsamfund med over 20 minutters indsatstid', why: 'Definerer den befolkning, der er mest udsat for langsom første indsats.' },
      ],
      vulnerability: [
        { name: 'Områder med kun én adgangsvej', why: 'Forsinker både detektionsholdenes ankomst og evakueringen.' },
        { name: 'Indsatsområder afhængige af frivillige', why: 'Indsatskapaciteten er lavere, hvor professionelle hold er længere væk.' },
      ],
      adaptation: [
        { name: 'Dækning af detektionsnetværket', why: 'Følger andelen af højrisikoskov under aktiv overvågning.' },
        { name: 'Gennemsnitlig tid til første indsats', why: 'Det resultat, investeringen i detektion skal forbedre.' },
      ],
    },
    actions: [
      { name: 'Detektionsnetværk med satellit og kameraer', type: 'Overvågning' },
      { name: 'Ekstra helikopterbase til hurtig indsats', type: 'Indsats' },
      { name: 'Udvidelse af uddannelse af frivillige hold', type: 'Beredskab' },
    ],
    results: [
      { label: 'Gennemsnitlig tid til første indsats' },
      { label: 'Dækning af detektionsnetværket' },
      { label: 'Brændt areal pr. brandkilde' },
    ],
    insight: {
      text: 'Brændt areal pr. brandkilde faldt mest i områder, der fik både kameradækning og en nærmere helikopterbase; detektion alene, uden hurtigere indsatsmiddel i nærheden, viste en mindre effekt.',
      uncertainty: 'Brændt areal pr. brandkilde er følsomt over for årlig vejrvariation; flerårig udjævning reducerer denne støj uden at fjerne den.',
    },
    related: [
      { action: 'Detektionsnetværk med kameraer', outcomeLabel: 'Detektionsdækning' },
      { action: 'Tilføjelse af en helikopterbase', outcomeLabel: 'Tid til første indsats' },
      { action: 'Uddannelse af frivillige hold', outcomeLabel: 'Brændt areal pr. brandkilde' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Boliger med ryddet forsvarszone',
    baselineNote: 'Grænsen mellem bebyggelse og vildmark, Attika',
    intro:
      'De fleste boliger ved grænsen mellem bebyggelse og vildmark i Attika har stadig ikke en ryddet forsvarszone, og mange lokalsamfund har aldrig indøvet en evakueringsrute.',
    ingredients: {
      hazard: [
        { name: 'Meteorologisk brandrisikoindeks', why: 'Definerer, hvor ofte forhold opstår, som lokalsamfund skal være forberedt på.' },
        { name: 'Gnistspredningsafstand', why: 'Afgør, hvor langt fra brandfronten en bolig stadig er i risiko.' },
      ],
      exposure: [
        { name: 'Boliger ved grænsen mellem bebyggelse og vildmark', why: 'Den befolkning, denne tilpasningscase specifikt er tænkt til at beskytte.' },
        { name: 'Lokalsamfund med kun én evakueringsrute', why: 'Koncentrerer konsekvenserne, hvis den rute blokeres.' },
      ],
      vulnerability: [
        { name: 'Husstande uden brandplan', why: 'Manglen på en plan er den stærkeste prædiktor for forsinket evakuering.' },
        { name: 'Ældre eller mindre mobile beboere', why: 'Langsommere evakuering forværrer konsekvenserne af en hurtig brand.' },
      ],
      adaptation: [
        { name: 'Overholdelse af forsvarszonen', why: 'Den vigtigste foranstaltning på boligniveau, der reducerer risikoen for antændelse ved gnister.' },
        { name: 'Husstande med en indøvet evakueringsplan', why: 'Følger beredskabet på lokalsamfundsniveau, ikke kun den fysiske zone.' },
      ],
    },
    actions: [
      { name: 'Tilskuds- og inspektionsprogram for forsvarszone', type: 'Offentlig politik' },
      { name: 'Evakueringsøvelser i lokalsamfundet', type: 'Beredskab' },
      { name: 'Netværk af brandkontaktpersoner i kvarteret', type: 'Lokalsamfund' },
    ],
    results: [
      { label: 'Overholdelse af forsvarszonen' },
      { label: 'Husstande med en evakueringsplan' },
      { label: 'Tabte bygninger pr. hændelse' },
    ],
    insight: {
      text: 'Kvarterer med en aktiv brandkontaktperson havde overholdelsesrater omkring 50 % højere end dem, der kun stolede på tilskudsprogrammet; en pålidelig lokal kontakt ser ud til at tælle mere end inspektionspligten.',
      uncertainty:
        'Tallene for tabte bygninger stammer fra et lille antal hændelser over tre sæsoner og er følsomme over for det præcise sted, hvor disse brande opstod.',
    },
    related: [
      { action: 'Netværk af brandkontaktpersoner', outcomeLabel: 'Overholdelse af forsvarszonen' },
      { action: 'Evakueringsøvelser', outcomeLabel: 'Husstande med en plan' },
      { action: 'Tilskuds- og inspektionsprogram', outcomeLabel: 'Tabte bygninger pr. hændelse' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Kystlinje, der trækker sig mere end en meter tilbage om året',
    baselineNote: 'Zeelands kyst, 2024',
    intro:
      'Næsten en tredjedel af Zeelands åbne kyst trækker sig nu mere end en meter tilbage om året, hvilket placerer en voksende andel af kystinfrastrukturen inden for den erosionsbufferzone, der blev fastlagt for årtier siden.',
    ingredients: {
      hazard: [
        { name: 'Hastighed af kystlinjetilbagetrækning', why: 'Direkte fysisk mål for erosionsfaren.' },
        { name: 'Hyppighed af stormfloder', why: 'Storme forvandler gradvis erosion til pludseligt tab.' },
      ],
      exposure: [
        { name: 'Aktiver i erosionsbufferzonen', why: 'Aktiver og infrastruktur i risiko inden for den forventede tilbagetrækningszone.' },
        { name: 'Befolkning i lavtliggende kystområder', why: 'Beboere eksponeret for både erosion og oversvømmelse fra havet samtidig.' },
      ],
      vulnerability: [
        { name: 'Afhængighed af én adgangsvej', why: 'Kystsamfund har ofte begrænsede evakuerings- og forsyningsruter.' },
        { name: 'Lokal økonomi afhængig af turisme', why: 'Erosion truer den strandattraktion, den lokale økonomi er afhængig af.' },
      ],
      adaptation: [
        { name: 'Mængde af sandfodring', why: 'Den primære foranstaltning til at kompensere for erosion på denne kyst.' },
        { name: 'Kystlinje under styret bufferzone', why: 'Følger andelen af kystlinjen med en formel erosionsforvaltningsplan.' },
      ],
    },
    actions: [
      { name: 'Program for sandfodring', type: 'Naturbaseret løsning' },
      { name: 'Styrkelse af klitter', type: 'Infrastruktur' },
      { name: 'Opdatering af kystbufferzonering', type: 'Offentlig politik' },
    ],
    results: [
      { label: 'Kystlinje med over 1 m tilbagetrækning/år' },
      { label: 'Kystlinje under styret bufferzone' },
      { label: 'Aktiver i erosionsbufferzonen' },
    ],
    insight: {
      text: 'Strækninger, der har haft gavn af både sandfodring og klitstyrkelse, viser stabilisering af erosionen, mens strækninger med kun sandfodring fortsat trækker sig tilbage, dog langsommere.',
      uncertainty: 'Tilbagetrækningsraterne måles ved årlige luftfotoopmålinger; en storms indvirkning kan midlertidigt forvrænge et enkelt års aflæsning.',
    },
    related: [
      { action: 'Styrkelse af klitter', outcomeLabel: 'Hastighed af kystlinjetilbagetrækning' },
      { action: 'Opdatering af bufferzonering', outcomeLabel: 'Kystlinje under styret bufferzone' },
      { action: 'Sandfodring', outcomeLabel: 'Aktiver i erosionsbufferzonen' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Kystlinje med tilstrækkelig beskyttelse mod oversvømmelse fra havet',
    baselineNote: 'Pugliens kyst, 2024',
    intro:
      'Lidt over halvdelen af Pugliens bebyggede kystlinje opfylder i øjeblikket den opdaterede regionale standard for beskyttelse mod oversvømmelse fra havet, efter en række skadelige oversvømmelseshændelser ved kysten det seneste årti.',
    ingredients: {
      hazard: [
        { name: 'Oversvømmelseshøjde, referencehændelse', why: 'Definerer den fysiske tærskel, kystbeskyttelse er dimensioneret til.' },
        { name: 'Tendens i havniveaustigning', why: 'Hæver regelmæssigt det referenceniveau, beskyttelsen skal overstige.' },
      ],
      exposure: [
        { name: 'Aktiver bag ikke-overensstemmende beskyttelse', why: 'Aktiver, der stadig er eksponeret trods eksisterende, men utilstrækkelig beskyttelse.' },
        { name: 'Kritisk infrastruktur i oversvømmelseszone fra havet', why: 'Havne samt el- og vandnet giver konsekvenser ud over direkte skade.' },
      ],
      vulnerability: [
        { name: 'Aldrende tekniske forsvarsværker', why: 'Ældre diger er ofte designet efter en lavere historisk standard.' },
        { name: 'Lidt tilbageværende naturlig buffer', why: 'Hvor klitter eller vådområder er forsvundet, bærer tekniske forsvarsværker alene hele belastningen.' },
      ],
      adaptation: [
        { name: 'Kystlinje, der opfylder beskyttelsesstandarden', why: 'Det centrale resultat, denne tilpasningscase er bygget omkring.' },
        { name: 'Længde af hybrid beskyttelse', why: 'Følger udbredelsen af den kombinerede tekniske og naturbaserede tilgang, der klarer sig bedst ved ekstreme hændelser.' },
      ],
    },
    actions: [
      { name: 'Digestyrkelse', type: 'Infrastruktur' },
      { name: 'Genopretning af levende kyst og vådområde', type: 'Naturbaseret løsning' },
      { name: 'Opgradering af oversvømmelsesbeskyttelseskonstruktion', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Kystlinje, der opfylder oversvømmelsesstandarden' },
      { label: 'Længde af hybrid beskyttelse' },
      { label: 'Aktiver bag ikke-overensstemmende beskyttelse' },
    ],
    insight: {
      text: 'Hybride strækninger klarede sig bedre under oversvømmelseshændelsen fra havet i 2023 end rent tekniske strækninger med sammenlignelig eksponering, hvilket styrker argumentet for at kombinere vådområdegenopretning og hård infrastruktur frem for at vælge det ene eller det andet.',
      uncertainty: 'Ydeevnesammenligningen bygger på en enkelt stormhændelse; flere hændelser er nødvendige, før den hybride fordel kan anses for statistisk robust.',
    },
    related: [
      { action: 'Opgradering af beskyttelseskonstruktion', outcomeLabel: 'Kystlinje, der opfylder standarden' },
      { action: 'Vådområdegenopretning', outcomeLabel: 'Længde af hybrid beskyttelse' },
      { action: 'Digestyrkelse', outcomeLabel: 'Aktiver bag ikke-overensstemmende beskyttelse' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Husstande i tilbagetrækningszone med meget høj risiko',
    baselineNote: 'Ebro-deltaets kyststribe, 2024',
    intro:
      'En defineret strækning af Ebro-deltaets kyst forventes nu at ligge under niveauet for almindelig tidevand inden for 30 år ifølge det havniveauscenarie, regionen har vedtaget, hvilket udløser den første formelle, planlagte styrede tilbagetrækningsproces af sin art i landet.',
    ingredients: {
      hazard: [
        { name: 'Forventet havniveaustigning over 30 år', why: 'Definerer planlægningshorisonten og det geografiske omfang af tilbagetrækningen.' },
        { name: 'Hyppighed af generende oversvømmelser', why: 'Et tidligt, håndgribeligt tegn på skiftet i referenceniveauet i tilbagetrækningszonen.' },
      ],
      exposure: [
        { name: 'Husstande i forventet tilbagetrækningszone', why: 'Den befolkning, denne planlægningsproces skal ledsage.' },
        { name: 'Offentlig infrastruktur i tilbagetrækningszone', why: 'Veje, forsyningsnet og skoler, der også skal flyttes eller nedlægges.' },
      ],
      vulnerability: [
        { name: 'Ejere uden opsparing til flytning', why: 'Finansiel kapacitet afgør, om tilbagetrækningen er frivillig eller tvungen.' },
        { name: 'Fler-generations beboelse', why: 'De mest forankrede husstande oplever ofte en højere ikke-finansiel omkostning ved flytning.' },
      ],
      adaptation: [
        { name: 'Husstande tilmeldt flytteprogrammet', why: 'Følger den frivillige udbredelse af det primære politiske redskab.' },
        { name: 'Vedtaget arealplan for frigjort kystjord', why: 'Afgør, om tilbagetrækningen følges af en klar, planlagt fremtid for den jord.' },
      ],
    },
    actions: [
      { name: 'Igangsættelse af planlægningsprocessen for styret tilbagetrækning', type: 'Offentlig politik' },
      { name: 'Frivillig kompensationsordning for flytning', type: 'Offentlig politik' },
      { name: 'Plan for renaturering af frigjort jord', type: 'Naturbaseret løsning' },
    ],
    results: [
      { label: 'Tilmeldte husstande' },
      { label: 'Hyppighed af generende oversvømmelser' },
      { label: 'Frigjort jord under renatureringsplan' },
    ],
    insight: {
      text: 'Tilmeldingen skrider støt fremad, men ligger fortsat langt under andelen af husstande, der ifølge prognosen er mest udsatte; planlæggere bemærker, at kompensationsniveauet, mere end risikobevidsthed, nu er den vigtigste bremse for hurtigere udbredelse.',
      uncertainty:
        'Dette er det første styrede tilbagetrækningsprogram af sin art i landet; sammenlignelige data om langsigtede resultater for flyttede husstande er fortsat begrænsede.',
    },
    related: [
      { action: 'Kystbufferzonering', outcomeLabel: 'Tilmeldte husstande' },
      { action: 'Renaturering af frigjort jord', outcomeLabel: 'Jord under renatureringsplan' },
      { action: 'Kompensationsordning for flytning', outcomeLabel: 'Tilmeldte husstande' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Dækning med befæstede overflader',
    baselineNote: 'Metropolkernen i München, 2024',
    intro:
      'Byens kerne i München forbliver stærkt befæstet, hvilket begrænser både naturlig afvanding og passiv afkøling, netop som sommerlige hedebølger og kraftig regn begge bliver hyppigere.',
    ingredients: {
      hazard: [
        { name: 'Hyppighed af kombinerede varme- og kraftig regn-episoder', why: 'Byer står nu over for begge farer i samme sæson, nogle gange samme uge.' },
        { name: 'Spidsafstrømning af regnvand', why: 'Definerer den afvandingsbelastning, grøn infrastruktur skal absorbere.' },
      ],
      exposure: [
        { name: 'Dækning med befæstede overflader', why: 'Direkte faktor for både overfladeafstrømning og varmetilbageholdelse.' },
        { name: 'Befolkning i kvarterer med lidt grønt', why: 'Identificerer beboere uden de kombinerede fordele af afkøling og afvanding.' },
      ],
      vulnerability: [
        { name: 'Kvarterer under grøn-tærsklen', why: 'Signalerer, hvor kløften i livskvalitet og modstandsdygtighed er størst.' },
        { name: 'Zoner med risiko for overløb fra fælleskloak', why: 'Ældre afvandingsnet forværrer eksponeringen for afstrømning.' },
      ],
      adaptation: [
        { name: 'Areal med grøn infrastruktur', why: 'Følger det kombinerede areal af parker, grønne tage og grønne render.' },
        { name: 'Omdannelse til permeable overflader', why: 'Måler den direkte reduktion af den befæstede overflade, der forårsager begge farer.' },
      ],
    },
    actions: [
      { name: 'Krav om grønt tag for nybyggeri', type: 'Regulering' },
      { name: 'Program for grønne render', type: 'Naturbaseret løsning' },
      { name: 'Renovering med permeabel belægning', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Dækning med befæstede overflader' },
      { label: 'Areal med grøn infrastruktur' },
      { label: 'Spidsafstrømning af regnvand' },
    ],
    insight: {
      text: 'Reduktionen af overfladeafstrømning koncentrerede sig i kvarterer, der kombinerede grønne render med permeabel belægning; grønne tage alene, selvom nyttige til afkøling, viste en mindre afvandingseffekt.',
      uncertainty: 'Afstrømningstallene er modelleret ud fra en hydrologisk simulering kalibreret på et udsnit af overvågede udløbspunkter, ikke målt for hele byen.',
    },
    related: [
      { action: 'Program for grønne render', outcomeLabel: 'Spidsafstrømning af regnvand' },
      { action: 'Renovering med permeabel belægning', outcomeLabel: 'Dækning med befæstede overflader' },
      { action: 'Krav om grønt tag', outcomeLabel: 'Areal med grøn infrastruktur' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Transformerstationer i oversvømmelsesrisikoområde',
    baselineNote: 'Storbynettet i Thessaloniki, 2024',
    intro:
      'En betydelig del af Thessalonikis transformerstationer og pumpestationer ligger i kortlagte oversvømmelsesrisikoområder, hvilket skaber en kombineret svigtvej, hvor en oversvømmelse kan afbryde både el og vand samtidig.',
    ingredients: {
      hazard: [
        { name: 'Sammenfald af kombinerede farer', why: 'Den specifikke risiko er samtidig svigt i to systemer, ikke det ene eller det andet alene.' },
        { name: 'Hyppighed af ekstrem vind og oversvømmelser', why: 'De to typer farer, der mest sandsynligt forstyrrer infrastruktur samtidig.' },
      ],
      exposure: [
        { name: 'Kritiske anlæg i fareområde', why: 'Transformerstationer, pumpestationer og depoter beliggende i de kortlagte risikoområder.' },
        { name: 'Befolkning betjent af aktiver med et enkelt svigtpunkt', why: 'Viser, hvor mange beboere der er afhængige af infrastruktur uden redundans.' },
      ],
      vulnerability: [
        { name: 'Anlæg uden nødstrøm', why: 'Afgør, om et enkelt svigt udvikler sig til et bredere serviceudfald.' },
        { name: 'Andel af forældet infrastruktur', why: 'Ældre aktiver er generelt mindre modstandsdygtige under kombineret stress.' },
      ],
      adaptation: [
        { name: 'Styrkede eller flyttede kritiske anlæg', why: 'Direkte mål for reduceret eksponering for aktiver med størst konsekvenser.' },
        { name: 'Anlæg med nødstrøm eller redundans', why: 'Følger den foranstaltning, der begrænser omfanget af et kaskadesvigt.' },
      ],
    },
    actions: [
      { name: 'Program for oversvømmelsesbeskyttelse af transformerstationer', type: 'Infrastruktur' },
      { name: 'Nødstrøm, pumpestationer', type: 'Infrastruktur' },
      { name: 'Flytning af kritiske aktiver, 2 anlæg', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Transformerstationer i oversvømmelsesrisikoområde' },
      { label: 'Anlæg med nødstrøm' },
      { label: 'Kombinerede svigthændelser om året' },
    ],
    insight: {
      text: 'Installationen af nødstrøm gav den hurtigste reduktion af kombinerede svigthændelser; oversvømmelsesbeskyttelsen af de enkelte transformerstationer tager længere tid og udrulles over et flerårigt program.',
      uncertainty: 'Antallet af kombinerede svigthændelser er baseret på operatørernes hændelseslogs, som muligvis undervurderer korte, selvløsende afbrydelser.',
    },
    related: [
      { action: 'Oversvømmelsesbeskyttelse af transformerstationer', outcomeLabel: 'Transformerstationer i risikoområde' },
      { action: 'Installation af nødstrøm', outcomeLabel: 'Anlæg med nødstrøm' },
      { action: 'Flytning af kritiske aktiver', outcomeLabel: 'Kombinerede svigthændelser' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Forvaltninger med et fælles klimarisikoregister',
    baselineNote: 'Storbyregionen Lyon, 2024',
    intro:
      'Information om klimarisiko i storbyregionen Lyon har historisk været adskilt mellem forvaltningerne for transport, vand, sundhed og byplanlægning, hvilket har forsinket en koordineret respons på kombinerede hændelser.',
    ingredients: {
      hazard: [
        { name: 'Hyppighed af hændelser med flere farer', why: 'Forvaltningshuller betyder mest, når flere forvaltninger skal reagere samtidig.' },
        { name: 'Tværforvaltningsmæssig responstid, testet ved øvelse', why: 'Direkte mål for den reelle koordinationskvalitet i den nuværende forvaltningsstruktur.' },
      ],
      exposure: [
        { name: 'Befolkning betjent af ukoordinerede responsområder', why: 'Hvor administrative grænser ikke stemmer overens med geografien for en kombineret hændelse.' },
        { name: 'Forvaltninger uden delte risikodata', why: 'Definerer omfanget af det koordinationshul, denne tilpasningscase adresserer.' },
      ],
      vulnerability: [
        { name: 'Overlappende farezoner på tværs af forvaltningsgrænser', why: 'Forklarer, hvorfor planlægning fra en enkelt forvaltning overser den kombinerede risiko.' },
        { name: 'Manglende fælles kommandoprotokol for operationer', why: 'Et præcist og løsbart forvaltningshul, ikke et generelt kapacitetsproblem.' },
      ],
      adaptation: [
        { name: 'Forvaltninger med et fælles klimarisikoregister', why: 'Den centrale strukturelle foranstaltning i integreret forvaltning.' },
        { name: 'Afholdte fælles øvelser i respons på flere farer', why: 'Følger, om delte data omsættes til reelt indøvet koordination.' },
      ],
    },
    actions: [
      { name: 'Fælles platform for klimarisikodata', type: 'Forvaltning' },
      { name: 'Indførelse af fælles kommandoprotokol for operationer', type: 'Forvaltning' },
      { name: 'Tværforvaltningsmæssige responsøvelser', type: 'Beredskab' },
    ],
    results: [
      { label: 'Forvaltninger med fælles risikoregister' },
      { label: 'Tværforvaltningsmæssig responstid, øvelse' },
      { label: 'Afholdte fælles øvelser om året' },
    ],
    insight: {
      text: 'Responstider testet ved øvelse forbedredes mest efter indførelsen af den fælles kommandoprotokol, ikke blot gennem datadeling; reelt indøvet koordination talte mere end delte instrumentbrætter alene.',
      uncertainty: 'Responstidstallene stammer fra planlagte øvelser, som muligvis ikke fuldt ud afspejler koordinationen under presset fra en reel hændelse.',
    },
    related: [
      { action: 'Fælles platform for risikodata', outcomeLabel: 'Forvaltninger med fælles register' },
      { action: 'Fælles responsøvelser', outcomeLabel: 'Responstid, øvelse' },
      { action: 'Kommandoprotokol for operationer', outcomeLabel: 'Responstid, øvelse' },
    ],
  },
}
