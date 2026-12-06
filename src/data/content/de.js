// German content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'In Flusseinzugsgebieten und Küstenstädten Europas treiben häufigere Starkniederschläge und der steigende Meeresspiegel das Hochwasserrisiko über historische Normen hinaus. Diese Anpassungsfälle behandeln die wichtigsten Anpassungswege: Menschen und Sachwerte schützen, Gemeinden auf die Reaktion vorbereiten, natürliche Puffer wiederherstellen und die Entwässerungssysteme modernisieren, auf die Städte angewiesen sind.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Hochwasserexposition der Bevölkerung verringern',
        goal: 'Die dem Hochwasserrisiko ausgesetzten Menschen und Sachwerte reduzieren.',
        tags: ['Exposition', 'Flächennutzung'],
      },
      'improve-flood-preparedness': {
        title: 'Hochwasservorsorge verbessern',
        goal: 'Frühwarnung und Notfallvorsorge verbessern.',
        tags: ['Vorsorge', 'Frühwarnung'],
      },
      'nature-based-flood-protection': {
        title: 'Naturbasierten Hochwasserschutz stärken',
        goal: 'Ökosystemwiederherstellung nutzen, um Hochwasserfolgen zu verringern.',
        tags: ['Anpassung', 'Naturbasierte Lösungen'],
      },
      'improve-urban-drainage': {
        title: 'Städtische Entwässerung verbessern',
        goal: 'Auswirkungen von Sturzfluten in der Stadt verringern.',
        tags: ['Infrastruktur', 'Städtisch'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Hitzewellen werden in Süd- und Mitteleuropa länger und intensiver und belasten Gesundheitssysteme sowie städtische Infrastrukturen, die für ein kühleres Klima ausgelegt sind. Diese Anpassungsfälle befassen sich mit der städtischen Exposition, dem Schutz gefährdeter Bewohner und der thermischen Leistung von Gebäuden.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Hitzeexposition in der Stadt verringern',
        goal: 'Umgebungs- und Oberflächentemperaturen in dicht bebauten Stadtgebieten senken.',
        tags: ['Exposition', 'Stadtgrün'],
      },
      'protect-vulnerable-heat': {
        title: 'Gefährdete Gruppen vor Hitzewellen schützen',
        goal: 'Frühwarnung und Notfallreaktion für gefährdete Bewohner verbessern.',
        tags: ['Vorsorge', 'Öffentliche Gesundheit'],
      },
      'building-thermal-resilience': {
        title: 'Thermische Resilienz von Gebäuden verbessern',
        goal: 'Innenraum-Hitzeexposition durch Sanierungen und Baustandards verringern.',
        tags: ['Anpassung', 'Gebäude'],
      },
    },
  },
  drought: {
    intro:
      'Sinkende Niederschläge und steigender Bewässerungsbedarf setzen die Wasserressourcen des Mittelmeerraums unter Druck. Diese Anpassungsfälle behandeln die Senkung des Wasserbedarfs, den Schutz der landwirtschaftlichen Produktion in Trockenjahren und die Erschließung unkonventioneller Wasserquellen.',
    recipes: {
      'water-use-efficiency': {
        title: 'Wassernutzungseffizienz verbessern',
        goal: 'Nicht-landwirtschaftlichen Wasserbedarf und Netzverluste verringern.',
        tags: ['Anpassung', 'Wasserversorgung'],
      },
      'agricultural-drought-resilience': {
        title: 'Landwirtschaftliche Dürreresilienz stärken',
        goal: 'Landwirtschaftliche Produktion in Trockenjahren aufrechterhalten.',
        tags: ['Anpassung', 'Landwirtschaft'],
      },
      'increase-water-reuse': {
        title: 'Wasserwiederverwendung ausweiten',
        goal: 'Unkonventionelle Wasserquellen erschließen, um die Abhängigkeit vom Regen zu verringern.',
        tags: ['Anpassung', 'Wasserversorgung'],
      },
    },
  },
  agriculture: {
    intro:
      'Sich ändernde Niederschlagsmuster, Hitzestress und neue Schädlingsdruck verändern, was Landwirte anbauen können und wie. Diese Anpassungsfälle behandeln die Diversifizierung von Anbaukulturen, das gemeinsame Boden- und Wassermanagement sowie die Stärkung der Sicherheitsnetze, die Betrieben helfen, eine schlechte Saison zu überstehen.',
    recipes: {
      'diversify-crops': {
        title: 'Anbaukulturen für Klimaresilienz diversifizieren',
        goal: 'Klimarisiko durch Abhängigkeit von einer einzigen Kultur mittels Diversifizierung verringern.',
        tags: ['Anpassung', 'Anbauplanung'],
      },
      'soil-water-management': {
        title: 'Boden- und Wassermanagement verbessern',
        goal: 'Bodenresilienz stärken, um sowohl Dürre als auch Starkregen abzufedern.',
        tags: ['Anpassung', 'Bodengesundheit'],
      },
      'farmer-early-warning-insurance': {
        title: 'Frühwarnung und Versicherung für Landwirte stärken',
        goal: 'Betrieben helfen, eine schlechte Saison zu antizipieren und finanziell abzufedern.',
        tags: ['Vorsorge', 'Risikotransfer'],
      },
    },
  },
  wildfire: {
    intro:
      'Längere Trockenzeiten und eine stärkere Brennstoffansammlung dehnen das Waldbrandrisiko in Südeuropa weit über den traditionellen Sommerhöhepunkt hinaus aus. Diese Anpassungsfälle behandeln die Verringerung der Brennstofflast, die Verbesserung von Erkennung und Reaktion sowie die Vorsorge von Gemeinden an der Schnittstelle zwischen Siedlung und Wildland.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Brennstofflast bei Waldbränden verringern',
        goal: 'Menge und Kontinuität brennbarer Vegetation in Hochrisikogebieten verringern.',
        tags: ['Risikominderung', 'Flächenmanagement'],
      },
      'wildfire-detection-response': {
        title: 'Früherkennung und Reaktion bei Waldbränden verbessern',
        goal: 'Feuerausbreitung durch schnellere Erkennung und Ersteinsatz verringern.',
        tags: ['Vorsorge', 'Frühwarnung'],
      },
      'community-wildfire-preparedness': {
        title: 'Vorsorge der Gemeinden gegen Waldbrände stärken',
        goal: 'Fähigkeit gefährdeter Gemeinden stärken, sich auf Brände vorzubereiten und sie zu überstehen.',
        tags: ['Vorsorge', 'Gemeinschaft'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Der steigende Meeresspiegel, Sturmfluten und Küstenerosion treffen an Europas Flachküsten zusammen. Diese Anpassungsfälle behandeln die Verringerung der Erosionsexposition, die Stärkung des Küstenschutzes und die Planung von Gebieten, in denen Rückzug die widerstandsfähigste langfristige Option ist.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Exposition gegenüber Küstenerosion verringern',
        goal: 'Bebauung und Sachwertexposition in aktiv erodierenden Küstengebieten begrenzen.',
        tags: ['Exposition', 'Flächennutzung'],
      },
      'strengthen-coastal-defences': {
        title: 'Küstenschutz stärken',
        goal: 'Ingenieurtechnische und naturbasierte Maßnahmen kombinieren, um die Auswirkungen von Sturmfluten zu verringern.',
        tags: ['Anpassung', 'Küstenschutz'],
      },
      'managed-retreat-planning': {
        title: 'Planung des geordneten Rückzugs und der Umsiedlung unterstützen',
        goal: 'Die Umsiedlung der am stärksten gefährdeten Küstengebiete planen und unterstützen.',
        tags: ['Anpassung', 'Planung'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Städte bündeln die Exposition gegenüber fast allen Klimagefahren zugleich: Hitze, Hochwasser und Druck auf Infrastrukturen, die nicht für die heutigen Extreme ausgelegt sind. Diese Anpassungsfälle verfolgen einen ressortübergreifenden Ansatz: das Stadtgefüge begrünen, kritische Infrastrukturen stärken und das Risiko über Ämter hinweg steuern, die zu oft isoliert arbeiten.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Städtische grüne Infrastruktur ausbauen',
        goal: 'Grüne Infrastruktur ausbauen, um zugleich Kühlung, Entwässerung und Aufenthaltsqualität zu bieten.',
        tags: ['Anpassung', 'Stadtgrün'],
      },
      'critical-infrastructure-resilience': {
        title: 'Resilienz kritischer Infrastrukturen stärken',
        goal: 'Strom-, Wasser- und Verkehrsnetze gegen kombinierten Klimastress stärken.',
        tags: ['Anpassung', 'Infrastruktur'],
      },
      'integrated-urban-risk-governance': {
        title: 'Integrierte städtische Risikosteuerung verbessern',
        goal: 'Klimarisikomanagement zwischen städtischen Ämtern und Behörden koordinieren.',
        tags: ['Governance', 'Vorsorge'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Menschen in Hochwasser-Hochrisikogebieten',
    baselineNote: 'Einzugsgebiet des Ebro-Deltas, 2024',
    intro:
      'Die Hochwasserexposition im Einzugsgebiet des Ebro-Deltas ist im letzten Jahrzehnt gestiegen, da die Besiedlung schneller in die Überschwemmungsfläche vorgedrungen ist als der Ausbau von Schutzbauten. Etwa jeder sechste Bewohner lebt inzwischen in einem Gebiet mit mindestens einer statistischen Hochwasserwahrscheinlichkeit von 1 zu 100 pro Jahr.',
    ingredients: {
      hazard: [
        { name: 'Extremniederschlag', why: 'Bestimmt, wie oft Regen die Entwässerungs- und Flusskapazität übersteigt.' },
        { name: 'Hochwasserhäufigkeit', why: 'Verfolgt, wie oft die 100-jährliche Schwelle inzwischen überschritten wird.' },
      ],
      exposure: [
        { name: 'Exponierte Bevölkerung', why: 'Erfasst Bewohner innerhalb der modellierten Überschwemmungsflächen.' },
        { name: 'Exponierte Sachwerte', why: 'Bewertet Gebäude und Infrastruktur innerhalb derselben Flächen.' },
      ],
      vulnerability: [
        { name: 'Vulnerable Bevölkerung', why: 'Kennzeichnet Bewohner mit geringerer Fähigkeit zu evakuieren oder sich zu erholen.' },
        { name: 'Sozioökonomische Faktoren', why: 'Erklärt, warum dasselbe Hochwasser manche Haushalte härter trifft.' },
      ],
      adaptation: [
        { name: 'Geschützte Bevölkerung', why: 'Erfasst Bewohner hinter funktionierenden Hochwasserschutzbauten.' },
        { name: 'Abdeckung des Hochwasserschutzes', why: 'Anteil der exponierten Fläche mit technischem oder naturbasiertem Puffer.' },
      ],
    },
    actions: [
      { name: 'Reform der Überschwemmungsgebiets-Zonierung', type: 'Politikmaßnahme' },
      { name: 'Aufkauf von 340 Hochrisikoimmobilien', type: 'Flächennutzung' },
      { name: 'Wiederherstellung der Überschwemmungsfläche, unterer Ebro', type: 'Naturbasierte Lösung' },
      { name: 'Umsiedlungsanreizprogramm', type: 'Politikmaßnahme' },
    ],
    results: [
      { label: 'Exponierte Bevölkerung' },
      { label: 'Exponierte Sachwerte (relativ)' },
      { label: 'Geschützte Bevölkerung' },
    ],
    insight: {
      text: 'Die Exposition sank am schnellsten in den beiden Gemeinden, die Zonierungsreform mit Aufkäufen kombinierten, statt sich allein auf Umsiedlungsanreize zu verlassen. Das Wiederherstellungsprojekt am unteren Ebro erklärt etwa ein Drittel des Rückgangs.',
      uncertainty:
        'Die Expositionsschätzungen beruhen auf einer Aktualisierung des Gebäuderegisters von 2024; Zahlen vor 2021 sind aus älteren Katasterdaten modelliert und mit größerer Unsicherheit behaftet.',
    },
    related: [
      { action: 'Aufkauf und Wiederanbindung der Überschwemmungsfläche', outcomeLabel: 'Exponierte Bevölkerung' },
      { action: 'Nur Zonierungsreform', outcomeLabel: 'Exponierte Bevölkerung' },
      { action: 'Aufkauf und Deichrückverlegung', outcomeLabel: 'Exponierte Sachwerte' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Von Hochwasserwarnungen erreichte Bevölkerung',
    baselineNote: 'Loire-Einzugsgebiet, 2024',
    intro:
      'Die Vorwarnzeiten im Loire-Einzugsgebiet waren historisch zu kurz für Haushalte ohne eigenen Evakuierungsplan. Eine regionale Modernisierung der Frühwarnung wird derzeit in einem Einzugsgebiet ausgerollt, in dem sich Sturzfluten in weniger als sechs Stunden bilden können.',
    ingredients: {
      hazard: [
        { name: 'Häufigkeit von Sturzfluten', why: 'Genau für diese plötzlichen Ereignisse muss Frühwarnung Zeit gewinnen.' },
        { name: 'Anstiegsgeschwindigkeit des Flusspegels', why: 'Das physische Signal, das eine Warnung vor dem Höchststand auslöst.' },
      ],
      exposure: [
        { name: 'Bevölkerung im Warngebiet', why: 'Bestimmt, wie viele Bewohner eine schnellere Warnung erreichen könnte.' },
        { name: 'Haushalte ohne eigenen Hochwasserplan', why: 'Eine Warnung nützt nur, wenn ihr eine bereits eingeübte Handlung folgt.' },
      ],
      vulnerability: [
        { name: 'Bewohner ohne Anmeldung für mobile Warnungen', why: 'Der heute wichtigste Kanal für rechtzeitige Warnungen.' },
        { name: 'Haushalte mit eingeschränkter Mobilität', why: 'Evakuierung dauert länger, weshalb diese Haushalte zuerst gewarnt werden müssen.' },
      ],
      adaptation: [
        { name: 'Von Hochwasserwarnungen erreichte Bevölkerung', why: 'Verfolgt die Reichweite des Frühwarnsystems selbst.' },
        { name: 'Haushalte mit eingeübtem Hochwasserplan', why: 'Misst, ob sich Abdeckung tatsächlich in Vorsorge übersetzt.' },
      ],
    },
    actions: [
      { name: 'Modernisierung des Pegelmessnetzes', type: 'Überwachung' },
      { name: 'Kampagne zur Anmeldung für mobile Warnungen', type: 'Frühwarnung' },
      { name: 'Sensibilisierung der Haushalte für den Hochwasserplan', type: 'Vorsorge' },
    ],
    results: [
      { label: 'Von Warnungen erreichte Bevölkerung' },
      { label: 'Haushalte mit Hochwasserplan' },
      { label: 'Durchschnittliche Vorwarnzeit' },
    ],
    insight: {
      text: 'Haushalte, die sich für mobile Warnungen angemeldet hatten, erstellten etwa dreimal häufiger auch einen Hochwasserplan; beide Maßnahmen verstärkten sich gegenseitig, statt unabhängig voneinander angenommen zu werden.',
      uncertainty:
        'Die Vorwarnzeiten stammen aus den Protokollen des Mess-Warnsystems; die tatsächliche Reaktionszeit der Haushalte wurde nicht unabhängig vor Ort getestet.',
    },
    related: [
      { action: 'Messnetz + mobile Warnungen', outcomeLabel: 'Warnabdeckung' },
      { action: 'Nur Haushaltssensibilisierung', outcomeLabel: 'Haushalte mit Plan' },
      { action: 'Messnetz + Sensibilisierung kombiniert', outcomeLabel: 'Vorwarnzeit' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Aktiv wiederhergestellte Überschwemmungsfläche',
    baselineNote: 'Tiefland Venetiens, 2024',
    intro:
      'Jahrzehnte des Deichbaus haben große Teile des venetischen Tieflands von ihrer historischen Überschwemmungsfläche abgeschnitten und damit einen natürlichen Wasserspeicher beseitigt, der früher Hochwasserspitzen abfederte, bevor sie städtische Gebiete flussabwärts erreichten.',
    ingredients: {
      hazard: [
        { name: 'Spitzenabfluss des Flusses', why: 'Der Abfluss, den Deiche und Überschwemmungsflächen gemeinsam aufnehmen müssen.' },
        { name: 'Hochwasserhäufigkeit', why: 'Häufigere Spitzen verringern die Zeit zwischen Wiederherstellung und Nutzen.' },
      ],
      exposure: [
        { name: 'Exponierte Bevölkerung flussabwärts', why: 'Die Bevölkerung, die die Wiederherstellung flussaufwärts letztlich schützen soll.' },
        { name: 'Abgeschnittene historische Überschwemmungsfläche', why: 'Bestimmt, wie viel Speicherkapazität noch wiederhergestellt werden kann.' },
      ],
      vulnerability: [
        { name: 'Alter und Zustand der Deiche', why: 'Ältere, verschlissene Deiche sind bei einem Extremereignis weniger zuverlässig.' },
        { name: 'Verlust von Pufferfeuchtgebieten', why: 'Erklärt, warum Hochwasserspitzen flussabwärts inzwischen schneller ankommen als früher.' },
      ],
      adaptation: [
        { name: 'Wiederangebundene Überschwemmungsfläche', why: 'Direktes Maß der wiederhergestellten natürlichen Speicherkapazität.' },
        { name: 'Abflachung des Spitzenabflusses', why: 'Das Ergebnis, das die Wiederherstellung flussabwärts tatsächlich erzielen soll.' },
      ],
    },
    actions: [
      { name: 'Deichrückverlegung, Nebenfluss der oberen Etsch', type: 'Naturbasierte Lösung' },
      { name: 'Pilotprojekt zur Wiederanbindung von Feuchtgebieten', type: 'Naturbasierte Lösung' },
      { name: 'Flächenerwerb in der Überschwemmungsfläche', type: 'Flächennutzung' },
    ],
    results: [
      { label: 'Wiederangebundene Überschwemmungsfläche' },
      { label: 'Abflachung des Spitzenabflusses' },
      { label: 'Hochwasserschäden flussabwärts (relativ)' },
    ],
    insight: {
      text: 'Die Abflachung des Spitzenabflusses wurde erst nach Inbetriebnahme des zweiten Wiederherstellungsstandorts messbar; ein einzelner wiederangebundener Abschnitt reichte nicht aus, um flussabwärts einen sichtbaren Effekt zu erzielen.',
      uncertainty:
        'Die Abflachung wird anhand einer hydraulischen Simulation modelliert, die anhand zweier gemessener Ereignisse validiert wurde; sie wurde noch nicht bei einem sehr extremen Hochwasser getestet.',
    },
    related: [
      { action: 'Wiederherstellung der Überschwemmungsfläche', outcomeLabel: 'Exponierte Bevölkerung' },
      { action: 'Wiederanbindung von Feuchtgebieten', outcomeLabel: 'Abflachung des Spitzenabflusses' },
      { action: 'Gesteuerter Rückkauf der Überschwemmungsfläche', outcomeLabel: 'Wiederangebundene Überschwemmungsfläche' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Entwässerungsnetz über seiner Bemessungskapazität',
    baselineNote: 'Stadtzentren Walloniens, 2024',
    intro:
      'Die Regenwassernetze der älteren Stadtzentren Walloniens wurden für eine Regenintensität ausgelegt, die kurze, intensive Sommergewitter inzwischen regelmäßig überschreiten, was auch dort zu Sturzfluten führt, wo die Flusspegel weit unter der Uferhöhe bleiben.',
    ingredients: {
      hazard: [
        { name: 'Intensität von Kurzzeitniederschlägen', why: 'Genau die Gefahr, für die die städtische Entwässerungskapazität bemessen ist.' },
        { name: 'Häufigkeit von Mischwasserüberläufen', why: 'Ein direktes Zeichen dafür, dass die aktuelle Netzkapazität überschritten ist.' },
      ],
      exposure: [
        { name: 'Bevölkerung im Sturzflutgebiet', why: 'Bewohner mit Risiko selbst dort, wo Flusshochwasserkarten keine Exposition zeigen.' },
        { name: 'Exponierte unterirdische Infrastruktur', why: 'Verkehrs- und Versorgungsanlagen, die spezifisch gegenüber Sturzfluten verwundbar sind.' },
      ],
      vulnerability: [
        { name: 'Netzabschnitte über Kapazität', why: 'Identifiziert genau, wo Ausbaumaßnahmen am dringendsten sind.' },
        { name: 'Anteil versiegelter Flächen', why: 'Bestimmt, wie viel Regen tatsächlich das Entwässerungsnetz erreicht.' },
      ],
      adaptation: [
        { name: 'Länge des modernisierten Netzes', why: 'Verfolgt die direkte Erweiterung der Entwässerungsnetzkapazität.' },
        { name: 'Abdeckung mit naturnaher Regenwasserbewirtschaftung', why: 'Misst den ergänzenden, naturbasierten Weg zum gleichen Ergebnis.' },
      ],
    },
    actions: [
      { name: 'Kapazitätsausbau des Kanalnetzes', type: 'Infrastruktur' },
      { name: 'Umbau zu naturnaher Regenwasserbewirtschaftung', type: 'Naturbasierte Lösung' },
      { name: 'Echtzeitüberwachung des Netzes', type: 'Überwachung' },
    ],
    results: [
      { label: 'Netz über Bemessungskapazität' },
      { label: 'Abdeckung naturnaher Bewirtschaftung' },
      { label: 'Sturzflutereignisse pro Jahr' },
    ],
    insight: {
      text: 'Der Rückgang der Ereignisse war am stärksten in den Einzugsgebieten, die Kapazitätsausbau mit naturnahem Umbau kombinierten; alleiniger Kapazitätsausbau verlangsamte den Anstieg der Ereignisse, kehrte ihn aber noch nicht um.',
      uncertainty: 'Die Ereigniszahlen stammen aus kommunalen Meldungen, die kleinere, nicht gemeldete Sturzfluten wahrscheinlich unterschätzen.',
    },
    related: [
      { action: 'Programm für naturnahen Umbau', outcomeLabel: 'Sturzflutereignisse' },
      { action: 'Kapazitätsausbau des Netzes', outcomeLabel: 'Netz über Kapazität' },
      { action: 'Kombinierter Ausbau', outcomeLabel: 'Sturzflutereignisse' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Tage über 35°C pro Jahr',
    baselineNote: 'Großraum Athen, Durchschnitt 2015-2024',
    intro:
      'Die Zahl der Sommertage über 35°C hat sich im Attika-Becken seit den 1990er-Jahren fast verdoppelt, konzentriert in Vierteln mit dem geringsten Baumbestand und den meisten versiegelten Flächen.',
    ingredients: {
      hazard: [
        { name: 'Häufigkeit von Hitzewellen', why: 'Erfasst aufeinanderfolgende Hitzeperioden oberhalb der lokalen Schwelle.' },
        { name: 'Anomalie der Höchsttemperatur', why: 'Misst, wie stark Hitzeextreme inzwischen von der historischen Referenz abweichen.' },
      ],
      exposure: [
        { name: 'Bevölkerung in städtischer Hitzeinsel', why: 'Identifiziert Bewohner der heißesten bebauten Viertel.' },
        { name: 'Exponierte Außenarbeiter', why: 'Kennzeichnet berufliche Hitzeexposition als eigenständiges Risiko.' },
      ],
      vulnerability: [
        { name: 'Anteil älterer Bevölkerung', why: 'Alter ist der stärkste Prädiktor für hitzebedingtes Sterberisiko.' },
        { name: 'Grünflächen pro Kopf', why: 'Wenig Baumbestand und Parks beseitigen die wichtigste passive Kühlung eines Viertels.' },
      ],
      adaptation: [
        { name: 'Baumkronenabdeckung', why: 'Verfolgt die wirksamste Maßnahme zur städtischen Kühlung.' },
        { name: 'Abdeckung mit kühlen Dächern/Belägen', why: 'Misst die Umsetzung von Sanierungen mit reflektierenden Oberflächen.' },
      ],
    },
    actions: [
      { name: 'Städtisches Baumpflanzprogramm', type: 'Naturbasierte Lösung' },
      { name: 'Pilotprojekt kühle Beläge, 6 Viertel', type: 'Infrastruktur' },
      { name: 'Förderprogramm für Gründächer', type: 'Politikmaßnahme' },
      { name: 'Netz von Taschenparks', type: 'Naturbasierte Lösung' },
    ],
    results: [
      { label: 'Oberflächentemperatur, heißeste Viertel' },
      { label: 'Baumkronenabdeckung' },
      { label: 'Bevölkerung in schwerer Hitzeinsel' },
    ],
    insight: {
      text: 'Viertel, die Baumpflanzung mit kühlen Belägen kombinierten, verzeichneten etwa den doppelten Rückgang der Oberflächentemperatur gegenüber Baumpflanzung allein. Die Gewinne konzentrieren sich, sobald die Baumkrone eine Reifeschwelle erreicht, meist nach dem zweiten Sommer.',
      uncertainty:
        'Die Oberflächentemperatur stammt aus thermischen Satellitenbildern mit 100 m Auflösung; Viertelsdurchschnitte können Unterschiede von Straßenzug zu Straßenzug verdecken.',
    },
    related: [
      { action: 'Pilotprojekt kühle Beläge', outcomeLabel: 'Oberflächentemperatur' },
      { action: 'Nur Baumpflanzung', outcomeLabel: 'Baumkronenabdeckung' },
      { action: 'Gründächer und Taschenparks', outcomeLabel: 'Bevölkerung in Hitzeinsel' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Hitzebedingte Notrufe pro Hitzewelle',
    baselineNote: 'Region Apulien, Durchschnitt 2022-2024',
    intro:
      'Hitzebedingte Krankenhauseinweisungen in Apulien steigen bei mehrtägigen Hitzewellen stark an, konzentriert bei allein lebenden Bewohnern über 75 Jahren.',
    ingredients: {
      hazard: [
        { name: 'Dauer der Hitzewelle', why: 'Das Gesundheitsrisiko kumuliert mit jedem weiteren aufeinanderfolgenden Hitzetag.' },
        { name: 'Nächtliche Mindesttemperatur', why: 'Fehlende nächtliche Abkühlung ist ein stärkerer Sterblichkeitsfaktor als Tageshöchstwerte.' },
      ],
      exposure: [
        { name: 'Bevölkerung ohne Klimaanlage zu Hause', why: 'Haushalte ohne Klimaanlage erleben eine Hitzewelle im Innenraum ungemildert.' },
        { name: 'Allein lebende Bewohner ab 75 Jahren', why: 'Isolation verzögert die Erkennung hitzebedingter medizinischer Notfälle.' },
      ],
      vulnerability: [
        { name: 'Prävalenz chronischer Erkrankungen', why: 'Herz-Kreislauf- und Atemwegserkrankungen erhöhen das hitzebedingte Sterberisiko stark.' },
        { name: 'Zugang zu Kühlzentren', why: 'Die zurückzulegende Entfernung bestimmt, ob gefährdete Bewohner einen Zufluchtsort erreichen können.' },
      ],
      adaptation: [
        { name: 'Von Hitzewarnungen erreichte Bevölkerung', why: 'Misst die Reichweite des Frühwarnsystems.' },
        { name: 'Registrierte gefährdete Bewohner', why: 'Verfolgt die Anmeldung im Nachverfolgungsregister, das Kontrollbesuche auslöst.' },
      ],
    },
    actions: [
      { name: 'Regionales Hitze-Gesundheitswarnsystem', type: 'Frühwarnung' },
      { name: 'Register gefährdeter Bewohner und Besuche', type: 'Sozialdienst' },
      { name: 'Ausbau des Kühlzentren-Netzes', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Hitzebedingte Notrufe' },
      { label: 'Registrierte gefährdete Bewohner' },
      { label: 'Besucherzahlen in Kühlzentren' },
    ],
    insight: {
      text: 'Die Notrufe sanken am stärksten in Vierteln, in denen das Besuchsregister vor Eröffnung des ersten Kühlzentrums eingeführt wurde; persönliche Betreuung scheint ebenso wichtig wie die physische Infrastruktur.',
      uncertainty: 'Notrufdaten sind ein indirekter Indikator für hitzebedingte Morbidität; sie unterschätzen Bewohner, die keine Hilfe rufen.',
    },
    related: [
      { action: 'Register und Kontrollbesuche', outcomeLabel: 'Notrufe' },
      { action: 'Ausbau der Kühlzentren', outcomeLabel: 'Besucherzahlen' },
      { action: 'Nur Warnsystem', outcomeLabel: 'Warnabdeckung' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Wohnungen über 30°C Innentemperatur an Spitzentagen',
    baselineNote: 'Wohnungsbestand vor 1990, Andalusien',
    intro:
      'Ein Großteil des andalusischen Wohnungsbestands stammt aus der Zeit vor thermischen Bauvorschriften. An heißen Tagen übersteigen die Innentemperaturen älterer Gebäude regelmäßig das für ältere Bewohner als sicher geltende Niveau.',
    ingredients: {
      hazard: [
        { name: 'Spitzeninnentemperatur', why: 'Die Exposition, die Bewohner tatsächlich erreicht, unabhängig von Außenmesswerten.' },
        { name: 'Häufigkeit von Hitzewellen', why: 'Häufigere Ereignisse lassen weniger Zeit, bis sich Sanierungsmaßnahmen auszahlen.' },
      ],
      exposure: [
        { name: 'Wohnungen vor 1990', why: 'Identifiziert den Baubestand vor Einführung thermischer Normen.' },
        { name: 'Haushalte ohne Dämmung', why: 'Direkter Indikator für Sanierungsbedarf.' },
      ],
      vulnerability: [
        { name: 'Anteil einkommensschwacher Eigentümer', why: 'Sanierungskosten sind die größte Hürde für die am stärksten exponierten Haushalte.' },
        { name: 'Wohnungen im obersten Stock oder schlecht belüftet', why: 'Die Lage im Gebäude verschärft das Hitzerisiko unabhängig vom Einkommen.' },
      ],
      adaptation: [
        { name: 'Sanierte Wohnungen', why: 'Verfolgt die Umsetzung von Dämmung, Verschattung und Belüftung.' },
        { name: 'Gebäude nach neuem thermischem Standard', why: 'Misst die Einhaltung der überarbeiteten regionalen Baunorm.' },
      ],
    },
    actions: [
      { name: 'Regionale Sanierungsförderung', type: 'Politikmaßnahme' },
      { name: 'Neuer thermischer Baustandard', type: 'Regulierung' },
      { name: 'Pilotprojekt zur Sanierung mit Außenverschattung', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Wohnungen über 30°C Innentemperatur' },
      { label: 'Sanierte Wohnungen' },
      { label: 'Gebäude nach neuem Standard' },
    ],
    insight: {
      text: 'Die Fördernutzung konzentrierte sich auf Eigentümer nahe der Einkommensschwelle; die ärmsten Haushalte, oft Mieter, profitierten bisher am wenigsten.',
      uncertainty:
        'Die Innentemperaturdaten stammen aus einem Panel von 1.200 Sensorwohnungen, nicht aus dem Gesamtbestand, und lassen sich möglicherweise nicht auf ländliche Wohnungen übertragen.',
    },
    related: [
      { action: 'Sanierungsförderung', outcomeLabel: 'Sanierte Wohnungen' },
      { action: 'Pilotprojekt Verschattung', outcomeLabel: 'Spitzeninnentemperatur' },
      { action: 'Neuer Baustandard', outcomeLabel: 'Gebäude nach Standard' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Verlustrate des Wassernetzes',
    baselineNote: 'Regionaler Versorger Thessalien, 2023',
    intro:
      'Fast ein Drittel des im Verteilnetz Thessaliens aufbereiteten Wassers geht verloren, bevor es Nutzer erreicht, genau dann, wenn die Nachfrage in Trockenjahren stark steigt und die Speicherstände sinken.',
    ingredients: {
      hazard: [
        { name: 'Standardisierter Niederschlagsindex', why: 'Standardmaß für die Abweichung des Niederschlags vom Normalwert.' },
        { name: 'Speicherstand der Reservoire', why: 'Direkter Indikator für die verbleibende Marge vor Nutzungseinschränkungen.' },
      ],
      exposure: [
        { name: 'Bevölkerung unter Nutzungsbeschränkung', why: 'Erfasst Bewohner, die aktiven Beschränkungen unterliegen.' },
        { name: 'Kommunaler Bedarf', why: 'Definiert die Basis, die Effizienzmaßnahmen senken sollen.' },
      ],
      vulnerability: [
        { name: 'Gemeinden mit einziger Quelle', why: 'Gemeinden ohne Reservequelle haben keinen Spielraum, wenn die Hauptquelle ausfällt.' },
        { name: 'Alter des Netzes', why: 'Ältere Leitungsnetze verlieren mehr Wasser durch Leckagen.' },
      ],
      adaptation: [
        { name: 'Verlustrate des Netzes', why: 'Verfolgt nicht abgerechnetes Wasser, das durch Leckagen verloren geht, bevor es einen Hahn erreicht.' },
        { name: 'Abdeckung mit intelligenten Zählern', why: 'Ermöglicht Leckerkennung und bedarfsgerechte Tarifierung.' },
      ],
    },
    actions: [
      { name: 'Leckerkennung und Leitungsersatz', type: 'Infrastruktur' },
      { name: 'Einführung intelligenter Zähler', type: 'Infrastruktur' },
      { name: 'Progressive Tarifierung bei Dürre', type: 'Politikmaßnahme' },
    ],
    results: [
      { label: 'Verlustrate des Netzes' },
      { label: 'Abdeckung mit intelligenten Zählern' },
      { label: 'Saisonaler Spitzenbedarf' },
    ],
    insight: {
      text: 'Die Verlustreduzierung ging der Bedarfsreduzierung voraus; der Leitungsersatz brachte schnellere Ergebnisse als die Tarifreform, die noch in ihrer ersten vollständigen Saison ist.',
      uncertainty: 'Die Bedarfszahlen sind nicht wetterbereinigt; ein Teil des Rückgangs könnte ein milderes Jahr 2023 widerspiegeln statt allein die Tarifreform.',
    },
    related: [
      { action: 'Einführung intelligenter Zähler', outcomeLabel: 'Verlustrate des Netzes' },
      { action: 'Nur Leitungsersatz', outcomeLabel: 'Verlustrate des Netzes' },
      { action: 'Progressive Tarifierung bei Dürre', outcomeLabel: 'Saisonaler Spitzenbedarf' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Bewässerte Fläche mit Defizitbewässerung',
    baselineNote: 'Alentejo, Anbausaison 2024',
    intro:
      'Betriebe im Alentejo sind stark auf Bewässerung aus Reservoirs angewiesen, die in drei der letzten fünf Jahre unter 40 % ihrer Kapazität gefallen sind, was auf einem wachsenden Anteil der Anbaufläche eine Defizitbewässerung erzwingt.',
    ingredients: {
      hazard: [
        { name: 'Aufeinanderfolgende Trockenmonate', why: 'Landwirtschaftlicher Wasserstress kumuliert mit der Dauer, nicht nur mit dem Niederschlagsdefizit.' },
        { name: 'Bodenfeuchtedefizit', why: 'Direkter mit Pflanzenstress verknüpft als das reine Niederschlagsdefizit.' },
      ],
      exposure: [
        { name: 'Bewässerte Anbaufläche', why: 'Definiert die Fläche, die bei Einschränkung der Wasserzuteilung gefährdet ist.' },
        { name: 'Von einer einzigen Quelle abhängige Betriebe', why: 'Konzentriert das Risiko, wenn diese Quelle eingeschränkt wird.' },
      ],
      vulnerability: [
        { name: 'Anteil kleiner Betriebe', why: 'Kleinbetriebe haben weniger Kapital für Investitionen in Effizienzmaßnahmen.' },
        { name: 'Anteil wasserintensiver Kulturen', why: 'Die Anbauzusammensetzung bestimmt die Produktionsexposition gegenüber Zuteilungskürzungen.' },
      ],
      adaptation: [
        { name: 'Abdeckung mit Tropfbewässerung', why: 'Der wichtigste Hebel zur Senkung des landwirtschaftlichen Wasserbedarfs ohne Ertragsverlust.' },
        { name: 'Einführung dürreresistenter Sorten', why: 'Verringert direkt die Empfindlichkeit des Ertrags gegenüber Wasserstress.' },
      ],
    },
    actions: [
      { name: 'Zuschüsse zur Umstellung auf Tropfbewässerung', type: 'Politikmaßnahme' },
      { name: 'Versuche mit dürreresistenten Sorten', type: 'Landwirtschaft' },
      { name: 'Netz von Bodenfeuchtesensoren', type: 'Überwachung' },
    ],
    results: [
      { label: 'Wasserverbrauch pro Hektar' },
      { label: 'Abdeckung mit Tropfbewässerung' },
      { label: 'Ertragsschwankung in Dürrejahren' },
    ],
    insight: {
      text: 'Betriebe, die vor Einführung dürreresistenter Sorten auf Tropfbewässerung umstellten, verzeichneten die größten kombinierten Wassereinsparungen; beide Maßnahmen scheinen sich zu verstärken, statt sich zu ersetzen.',
      uncertainty: 'Die Ertragsschwankung wird anhand einer Stichprobe von 280 im Förderprogramm registrierten Betrieben geschätzt, die nicht repräsentativ für nicht teilnehmende Betriebe sein muss.',
    },
    related: [
      { action: 'Umstellung auf Tropfbewässerung', outcomeLabel: 'Wasserverbrauch pro Hektar' },
      { action: 'Dürreresistente Sorten', outcomeLabel: 'Ertragsschwankung' },
      { action: 'Bodenfeuchteüberwachung', outcomeLabel: 'Wasserverbrauch pro Hektar' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Wiederverwendetes aufbereitetes Abwasser',
    baselineNote: 'Region Murcia, 2024, überwiegend zur Bewässerung',
    intro:
      'Murcia verwertet bereits mehr aufbereitetes Abwasser wieder als der größte Teil Europas, doch die Wiederverwendungskapazität hat ein Plateau erreicht, da die Nachfrage schneller wächst, als Kläranlagen erweitert werden können.',
    ingredients: {
      hazard: [
        { name: 'Mehrjähriges Niederschlagsdefizit', why: 'Bestimmt den Druck auf unkonventionelle Quellen.' },
        { name: 'Trend der Reservoirzuflüsse', why: 'Ein fallender Trend signalisiert, dass Wiederverwendung einen wachsenden Anteil der Nachfrage decken muss.' },
      ],
      exposure: [
        { name: 'Mit Recyclingwasser gedeckter Bedarf', why: 'Zeigt, wie stark die aktuelle Versorgung bereits von Wiederverwendung abhängt.' },
        { name: 'Landwirtschaftliche Nutzer von Recyclingwasser', why: 'Konzentration der Abhängigkeit bei Bewässerungsnutzern.' },
      ],
      vulnerability: [
        { name: 'Kapazitätsspielraum der Kläranlagen', why: 'Ein geringer Spielraum bedeutet, dass die Wiederverwendungskapazität keine weitere Nachfragesteigerung auffangen kann.' },
        { name: 'Exposition gegenüber Entsalzungskosten', why: 'Die wichtigste Reservequelle ist zugleich die teuerste und energieintensivste.' },
      ],
      adaptation: [
        { name: 'Wiederverwendetes aufbereitetes Abwasser', why: 'Direktes Maß der unkonventionellen Versorgung, die Süßwasserbedarf ersetzt.' },
        { name: 'Kapazität der Wiederverwendungsinfrastruktur', why: 'Verfolgt, ob die Aufbereitungskapazität mit der Nachfrage Schritt hält.' },
      ],
    },
    actions: [
      { name: 'Ausbau der Tertiärkläranlage', type: 'Infrastruktur' },
      { name: 'Verteilnetz für Recyclingwasser', type: 'Infrastruktur' },
      { name: 'Anreiz zur landwirtschaftlichen Wiederverwendung', type: 'Politikmaßnahme' },
    ],
    results: [
      { label: 'Wiederverwendetes aufbereitetes Abwasser' },
      { label: 'Ausgeglichener Süßwasserbedarf' },
      { label: 'Kapazitätsspielraum der Aufbereitung' },
    ],
    insight: {
      text: 'Die wiederverwendeten Mengen steigen weiter, doch der schrumpfende Kapazitätsspielraum ist der zu beobachtende Punkt; ohne weiteren Anlagenausbau dürfte das Wachstum der Wiederverwendung in zwei bis drei Saisons stagnieren.',
      uncertainty: 'Der Kapazitätsspielraum wird anhand von Betreiberangaben modelliert und wurde seit 2023 nicht unabhängig geprüft.',
    },
    related: [
      { action: 'Ausbau des Wiederverwendungsnetzes', outcomeLabel: 'Wiederverwendetes Abwasser' },
      { action: 'Ausbau der Kläranlage', outcomeLabel: 'Kapazitätsspielraum' },
      { action: 'Anreiz zur landwirtschaftlichen Wiederverwendung', outcomeLabel: 'Ausgeglichener Süßwasserbedarf' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Anbaufläche in kontinuierlicher Monokultur',
    baselineNote: 'Tiefland Venetiens, 2024',
    intro:
      'Fast die Hälfte der Anbaufläche im venetischen Tiefland bleibt in kontinuierlicher Maisfruchtfolge, einem System, das zunehmend im selben Jahr sowohl Hitzestress als auch sommerlichem Wasserstress ausgesetzt ist.',
    ingredients: {
      hazard: [
        { name: 'Hitzestresstage in der Anbausaison', why: 'Verursacht direkt Ertragsverluste bei hitzeempfindlichen Kulturen.' },
        { name: 'Sommerliches Niederschlagsdefizit', why: 'Verschärft den Hitzestress im selben kritischen Wachstumsfenster.' },
      ],
      exposure: [
        { name: 'Fläche in Monokultur-Fruchtfolge', why: 'Eine konzentrierte Anbauwahl konzentriert das Klimarisiko.' },
        { name: 'Von einer einzigen Kultur abhängiges Landwirtschaftseinkommen', why: 'Die finanzielle Exposition spiegelt die agronomische Exposition wider.' },
      ],
      vulnerability: [
        { name: 'Anteil kleiner Betriebe', why: 'Kleinbetriebe haben weniger Kapazität, die Kosten eines Wechsels zur Diversifizierung zu tragen.' },
        { name: 'Zugang zu Absatzmärkten für andere Kulturen', why: 'Diversifizierung lohnt sich nur, wenn es einen Abnehmer für die neue Kultur gibt.' },
      ],
      adaptation: [
        { name: 'Fläche in diversifizierter Fruchtfolge', why: 'Verfolgt die Umsetzung der zentralen Anpassungspraxis.' },
        { name: 'Betriebe mit zweiter Einkommenskultur', why: 'Direkteres Maß für erreichte Risikominderung als die reine Fläche.' },
      ],
    },
    actions: [
      { name: 'Beratungsdienst zur Diversifizierung', type: 'Beratung' },
      { name: 'Marktentwicklung für andere Kulturen', type: 'Markt' },
      { name: 'Übergangsförderung zur Diversifizierung', type: 'Politikmaßnahme' },
    ],
    results: [
      { label: 'Fläche in diversifizierter Fruchtfolge' },
      { label: 'Betriebe mit zweiter Einkommenskultur' },
      { label: 'Ertragsverlust in Hitzestressjahren' },
    ],
    insight: {
      text: 'Diversifizierte Betriebe mit Beratung erzielten etwa den doppelten Gewinn an Ertragsstabilität gegenüber Betrieben, die nur Zuschüsse erhielten; der Zugang zu agronomischer Beratung scheint mehr zu zählen als die Höhe der Förderung.',
      uncertainty: 'Die Ertragsverlustzahlen vergleichen ein kleines Panel diversifizierter Betriebe mit regionalen Durchschnittswerten, ohne abgestimmte Kontrollgruppe.',
    },
    related: [
      { action: 'Nur Beratungsdienst', outcomeLabel: 'Fläche in diversifizierter Fruchtfolge' },
      { action: 'Marktentwicklung', outcomeLabel: 'Zweite Einkommenskultur' },
      { action: 'Übergangsförderung', outcomeLabel: 'Ertragsverlust in Hitzestressjahren' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Anbaufläche mit Zwischenfrüchten',
    baselineNote: 'Wallonien, 2024',
    intro:
      'Der organische Bodenanteil ist in weiten Teilen der Ackerflächen Walloniens in den letzten Jahrzehnten zurückgegangen und hat die Fähigkeit des Bodens verringert, sowohl in Trockenzeiten als auch bei Starkregen Wasser zurückzuhalten.',
    ingredients: {
      hazard: [
        { name: 'Niederschlagsintensitätsindex', why: 'Bestimmt, wie viel Wasser der Boden in kurzer Zeit aufnehmen muss.' },
        { name: 'Aufeinanderfolgende Trockentage', why: 'Definiert die Trockenheitskomponente der Herausforderung der Wasserrückhaltung im Boden.' },
      ],
      exposure: [
        { name: 'Anbaufläche mit degradierter Bodenstruktur', why: 'Identifiziert Flächen, die am wenigsten in der Lage sind, beide Extreme abzufedern.' },
        { name: 'Erosionsanfällige Anbauhänge', why: 'Verschärft den Verlust der Wasserrückhaltung durch Verlust an Ackerkrume.' },
      ],
      vulnerability: [
        { name: 'Organischer Bodenanteil, am stärksten gefährdete Betriebe', why: 'Betriebe mit den ärmsten Ausgangsböden bauen das Risiko am schnellsten auf.' },
        { name: 'Anteil kontinuierlicher Bodenbearbeitung', why: 'Pflügen ist der Haupttreiber der fortlaufenden Bodendegradation.' },
      ],
      adaptation: [
        { name: 'Abdeckung mit Zwischenfrüchten', why: 'Verfolgt die Praxis, die am direktesten mit der Wiederherstellung der Wasserrückhaltefähigkeit des Bodens verbunden ist.' },
        { name: 'Fläche mit reduzierter oder ohne Bodenbearbeitung', why: 'Misst die Umsetzung der ergänzenden Bodenbewirtschaftungspraxis.' },
      ],
    },
    actions: [
      { name: 'Förderung von Zwischenfrüchten', type: 'Politikmaßnahme' },
      { name: 'Unterstützung des Übergangs zu Direktsaat', type: 'Politikmaßnahme' },
      { name: 'Bodenüberwachungsnetz', type: 'Überwachung' },
    ],
    results: [
      { label: 'Anbaufläche mit Zwischenfrüchten' },
      { label: 'Organischer Bodenanteil, überwachte Betriebe' },
      { label: 'Oberflächenabfluss nach Starkregen' },
    ],
    insight: {
      text: 'Der Rückgang des Oberflächenabflusses wurde erst in der dritten Saison nach Einführung der Zwischenfrüchte messbar, sobald der organische Anteil sichtbar wiederhergestellt war; der Nutzen folgt dem Praxiswechsel mit etwa zwei Jahren Verzögerung.',
      uncertainty: 'Der organische Bodenanteil wird jährlich an einer Überwachungsstichprobe von 400 Betrieben erhoben; regionale Durchschnittswerte werden aus dieser Stichprobe extrapoliert.',
    },
    related: [
      { action: 'Förderung von Zwischenfrüchten', outcomeLabel: 'Abdeckung mit Zwischenfrüchten' },
      { action: 'Übergang zu Direktsaat', outcomeLabel: 'Oberflächenabfluss nach Starkregen' },
      { action: 'Bodenüberwachungsnetz', outcomeLabel: 'Organischer Bodenanteil' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Betriebe mit klimaindexierter Versicherung',
    baselineNote: 'Apulien, 2024',
    intro:
      'Die Abschlussquote der klimaindexierten Ernteversicherung in Apulien bleibt angesichts der wachsenden Exposition gegenüber sowohl Dürre als auch Spätfrost niedrig, sodass viele Betriebe einer einzigen schlechten Saison finanziell schutzlos ausgesetzt bleiben.',
    ingredients: {
      hazard: [
        { name: 'Zuverlässigkeit saisonaler Vorhersagen', why: 'Bestimmt den Vorlauf, den Frühwarnung tatsächlich bieten kann.' },
        { name: 'Häufigkeit kombinierter Hitze-Dürre-Episoden', why: 'Genau die Risikokombination, für die Versicherungsprodukte kalkuliert sind.' },
      ],
      exposure: [
        { name: 'Unversicherte Anbaufläche', why: 'Direktes Maß der finanziellen Exposition gegenüber einer schlechten Saison.' },
        { name: 'Betriebe ohne Vorhersageabonnement', why: 'Identifiziert Betriebe außerhalb des Frühwarn-Informationskreislaufs.' },
      ],
      vulnerability: [
        { name: 'Verschuldungs-Einkommens-Verhältnis der Betriebe', why: 'Bestimmt, wie stark eine einzige schlechte Saison die Lebensfähigkeit des Betriebs bedrohen kann.' },
        { name: 'Anteil kleiner Betriebe', why: 'Kleinbetriebe können sich in der Regel am wenigsten durch Ersparnisse selbst absichern.' },
      ],
      adaptation: [
        { name: 'Versicherungsabschluss', why: 'Verfolgt die Umsetzung des wichtigsten Instruments finanzieller Resilienz.' },
        { name: 'Abonnenten saisonaler Vorhersagen', why: 'Misst die Reichweite des Frühwarn-Beratungsdienstes.' },
      ],
    },
    actions: [
      { name: 'Förderung der klimaindexierten Versicherung', type: 'Politikmaßnahme' },
      { name: 'Beratungsdienst für saisonale Vorhersagen', type: 'Frühwarnung' },
      { name: 'Sensibilisierungsprogramm für Genossenschaften', type: 'Beratung' },
    ],
    results: [
      { label: 'Versicherungsabschluss' },
      { label: 'Vorhersageabonnenten' },
      { label: 'Unversicherte Anbaufläche' },
    ],
    insight: {
      text: 'Der Versicherungsabschluss stieg durch Genossenschaftssensibilisierung schneller als durch die Förderung allein; Landwirte schlossen eher ab, nachdem sie von einem Kollegen mit einer Auszahlung gehört hatten.',
      uncertainty: 'Die Abschlusszahlen basieren auf Selbstauskünften der Versicherer; regionale Vergleiche sollten als indikativ und nicht als exakt betrachtet werden.',
    },
    related: [
      { action: 'Beratungsdienst für Vorhersagen', outcomeLabel: 'Vorhersageabonnenten' },
      { action: 'Genossenschaftssensibilisierung', outcomeLabel: 'Versicherungsabschluss' },
      { action: 'Nur Versicherungsförderung', outcomeLabel: 'Versicherungsabschluss' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Waldfläche mit hoher Brennstofflast',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'Jahrzehnte des Rückgangs von Beweidung und Waldbewirtschaftung haben große Waldgebiete der Provence mit dichten, durchgehenden Brennstofflasten zurückgelassen, wodurch sich Brände schneller ausbreiten und intensiver brennen können.',
    ingredients: {
      hazard: [
        { name: 'Waldbrand-Wetterindex', why: 'Kombiniert Temperatur, Luftfeuchtigkeit und Wind zu einem täglichen Standardmaß der Brandgefahr.' },
        { name: 'Feuchtegehalt des Brennmaterials', why: 'Der direkte physische Faktor dafür, wie leicht sich Vegetation entzündet und Feuer ausbreitet.' },
      ],
      exposure: [
        { name: 'Waldfläche an der Siedlungs-Wildland-Schnittstelle', why: 'Wo sich Brennstoff und Wohnbebauung überschneiden, sind die Folgen eines Brandausbruchs am größten.' },
        { name: 'Unbehandelte Fläche mit hoher Brennstofflast', why: 'Definiert den Umfang der noch ausstehenden Brennstoffreduktion.' },
      ],
      vulnerability: [
        { name: 'Landaufgaberate', why: 'Aufgegebene landwirtschaftliche Flächen sind ein wichtiger Treiber der Brennstoffansammlung.' },
        { name: 'Gemeinden mit einziger Zufahrt', why: 'Eingeschränkte Fluchtwege verschärfen die Folgen eines schnellen Brandes.' },
      ],
      adaptation: [
        { name: 'Länge des Brandschutzstreifennetzes', why: 'Verfolgt die wichtigste physische Maßnahme zur Verlangsamung der Feuerausbreitung.' },
        { name: 'Fläche mit kontrolliertem Brennen/Beweidung', why: 'Misst die aktive Brennstoffreduktion über passive Streifen hinaus.' },
      ],
    },
    actions: [
      { name: 'Ausbau des Brandschutzstreifennetzes', type: 'Flächenmanagement' },
      { name: 'Programm für gelenkte Beweidung', type: 'Flächenmanagement' },
      { name: 'Pilotprojekt für kontrolliertes Brennen', type: 'Flächenmanagement' },
    ],
    results: [
      { label: 'Waldfläche mit hoher Brennstofflast' },
      { label: 'Länge des Brandschutzstreifennetzes' },
      { label: 'Fläche mit gelenkter Beweidung' },
    ],
    insight: {
      text: 'Brandschutzstreifen in Kombination mit gelenkter Beweidung reduzierten die Brennstofflast etwa 40 % schneller als Streifen allein, obwohl sich das Wachstum der beweideten Fläche verlangsamt hat, da die am besten zugänglichen Flächen bereits erschlossen sind.',
      uncertainty: 'Die Brennstofflast wird anhand periodischer LiDAR-Erhebungen etwa alle zwei Jahre geschätzt; die jährliche Entwicklung wird zwischen den Erhebungsterminen interpoliert.',
    },
    related: [
      { action: 'Programm für kontrolliertes Brennen', outcomeLabel: 'Fläche mit hoher Brennstofflast' },
      { action: 'Ausbau der Brandschutzstreifen', outcomeLabel: 'Länge des Streifennetzes' },
      { action: 'Gelenkte Beweidung', outcomeLabel: 'Fläche mit gelenkter Beweidung' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Durchschnittliche Zeit bis zum Ersteinsatz',
    baselineNote: 'Hochrisikogebiete, Andalusien, 2024',
    intro:
      'Die durchschnittliche Einsatzzeit in Hochrisikogebieten ist seit Inbetriebnahme eines Satelliten- und Kamera-Erkennungsnetzes stark gesunken, doch in den abgelegensten Waldgebieten bestehen weiterhin Abdeckungslücken.',
    ingredients: {
      hazard: [
        { name: 'Waldbrand-Wetterindex', why: 'Tage mit hoher Gefahr sind die, an denen schnelle Erkennung am wichtigsten ist.' },
        { name: 'Historische Dichte von Brandausbrüchen', why: 'Identifiziert, wo Investitionen in Erkennung den besten erwarteten Ertrag haben.' },
      ],
      exposure: [
        { name: 'Waldfläche ohne Kameraabdeckung', why: 'Erkennungslücken übersetzen sich direkt in langsamere Einsätze.' },
        { name: 'Gemeinden mit über 20 Minuten Einsatzzeit', why: 'Definiert die Bevölkerung mit dem höchsten Risiko eines langsamen Ersteinsatzes.' },
      ],
      vulnerability: [
        { name: 'Gebiete mit einziger Zufahrt', why: 'Verlangsamt sowohl die Ankunft der Erkennungsteams als auch die Evakuierung.' },
        { name: 'Von Freiwilligen abhängige Einsatzgebiete', why: 'Die Einsatzkapazität ist geringer, wo professionelle Teams weiter entfernt sind.' },
      ],
      adaptation: [
        { name: 'Abdeckung des Erkennungsnetzes', why: 'Verfolgt den Anteil des Hochrisikowalds unter aktiver Überwachung.' },
        { name: 'Durchschnittliche Zeit bis zum Ersteinsatz', why: 'Das Ergebnis, das die Investition in Erkennung verbessern soll.' },
      ],
    },
    actions: [
      { name: 'Satelliten- und Kamera-Erkennungsnetz', type: 'Überwachung' },
      { name: 'Zusätzliche Hubschrauberbasis für Schnelleinsatz', type: 'Einsatz' },
      { name: 'Ausbau der Ausbildung von Freiwilligenteams', type: 'Vorsorge' },
    ],
    results: [
      { label: 'Durchschnittliche Zeit bis zum Ersteinsatz' },
      { label: 'Abdeckung des Erkennungsnetzes' },
      { label: 'Verbrannte Fläche pro Brandausbruch' },
    ],
    insight: {
      text: 'Die verbrannte Fläche pro Brandausbruch sank am stärksten in Gebieten mit sowohl Kameraabdeckung als auch näherer Hubschrauberbasis; Erkennung allein, ohne schnelleres Einsatzmittel in der Nähe, zeigte einen geringeren Effekt.',
      uncertainty: 'Die verbrannte Fläche pro Brandausbruch ist empfindlich gegenüber jährlicher Wetterschwankung; mehrjährige Glättung reduziert dieses Rauschen, ohne es zu beseitigen.',
    },
    related: [
      { action: 'Kamera-Erkennungsnetz', outcomeLabel: 'Erkennungsabdeckung' },
      { action: 'Zusätzliche Hubschrauberbasis', outcomeLabel: 'Zeit bis zum Ersteinsatz' },
      { action: 'Ausbildung von Freiwilligenteams', outcomeLabel: 'Verbrannte Fläche pro Brandausbruch' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Wohnungen mit freigehaltener Schutzzone',
    baselineNote: 'Siedlungs-Wildland-Schnittstelle, Attika',
    intro:
      'Die meisten Wohnungen an der Siedlungs-Wildland-Schnittstelle Attikas haben immer noch keine freigehaltene Schutzzone, und viele Gemeinden haben nie eine Evakuierungsroute eingeübt.',
    ingredients: {
      hazard: [
        { name: 'Waldbrand-Wetterindex', why: 'Definiert, wie häufig Bedingungen auftreten, auf die Gemeinden vorbereitet sein müssen.' },
        { name: 'Flugweite von Glutbrand', why: 'Bestimmt, wie weit von der Brandfront eine Wohnung noch gefährdet ist.' },
      ],
      exposure: [
        { name: 'Wohnungen an der Siedlungs-Wildland-Schnittstelle', why: 'Die Bevölkerung, die dieser Anpassungsfall gezielt schützen soll.' },
        { name: 'Gemeinden mit einziger Evakuierungsroute', why: 'Konzentriert die Folgen, falls diese Route blockiert wird.' },
      ],
      vulnerability: [
        { name: 'Haushalte ohne Brandplan', why: 'Fehlender Plan ist der stärkste Prädiktor für eine verzögerte Evakuierung.' },
        { name: 'Ältere oder mobilitätseingeschränkte Bewohner', why: 'Langsamere Evakuierung verschärft die Folgen eines schnellen Brandes.' },
      ],
      adaptation: [
        { name: 'Einhaltung der Schutzzone', why: 'Die wichtigste Maßnahme auf Wohnungsebene, die das Entzündungsrisiko durch Glutbrand verringert.' },
        { name: 'Haushalte mit eingeübtem Evakuierungsplan', why: 'Verfolgt die Vorsorge auf Gemeindeebene, nicht nur die physische Zone.' },
      ],
    },
    actions: [
      { name: 'Förder- und Inspektionsprogramm für Schutzzonen', type: 'Politikmaßnahme' },
      { name: 'Gemeindliche Evakuierungsübungen', type: 'Vorsorge' },
      { name: 'Netz von Brandschutz-Ansprechpartnern im Viertel', type: 'Gemeinschaft' },
    ],
    results: [
      { label: 'Einhaltung der Schutzzone' },
      { label: 'Haushalte mit Evakuierungsplan' },
      { label: 'Verlorene Gebäude pro Ereignis' },
    ],
    insight: {
      text: 'Viertel mit aktivem Brandschutz-Ansprechpartner erzielten etwa 50 % höhere Einhaltungsraten als jene, die sich nur auf das Förderprogramm stützten; ein vertrauenswürdiger lokaler Kontakt scheint mehr zu zählen als die Inspektionspflicht.',
      uncertainty:
        'Die Zahlen zu verlorenen Gebäuden stammen aus einer kleinen Anzahl von Ereignissen über drei Saisons und sind empfindlich gegenüber dem genauen Ort dieser Brände.',
    },
    related: [
      { action: 'Netz von Brandschutz-Ansprechpartnern', outcomeLabel: 'Einhaltung der Schutzzone' },
      { action: 'Evakuierungsübungen', outcomeLabel: 'Haushalte mit Plan' },
      { action: 'Förder- und Inspektionsprogramm', outcomeLabel: 'Verlorene Gebäude pro Ereignis' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Küstenlinie mit über einem Meter Rückgang pro Jahr',
    baselineNote: 'Küste Zeelands, 2024',
    intro:
      'Fast ein Drittel der offenen Küste Zeelands zieht sich inzwischen um mehr als einen Meter pro Jahr zurück, wodurch ein wachsender Anteil der Küsteninfrastruktur innerhalb der vor Jahrzehnten festgelegten Erosionspufferzone liegt.',
    ingredients: {
      hazard: [
        { name: 'Geschwindigkeit des Küstenrückgangs', why: 'Direktes physisches Maß der Erosionsgefahr.' },
        { name: 'Häufigkeit von Sturmfluten', why: 'Stürme verwandeln allmähliche Erosion in plötzlichen Verlust.' },
      ],
      exposure: [
        { name: 'Sachwerte in der Erosionspufferzone', why: 'Sachwerte und Infrastruktur, die in der prognostizierten Rückgangszone gefährdet sind.' },
        { name: 'Bevölkerung in tief liegenden Küstengebieten', why: 'Bewohner, die gleichzeitig Erosion und Überflutung ausgesetzt sind.' },
      ],
      vulnerability: [
        { name: 'Abhängigkeit von einer einzigen Zufahrt', why: 'Küstengemeinden haben oft eingeschränkte Evakuierungs- und Versorgungswege.' },
        { name: 'Vom Tourismus abhängige lokale Wirtschaft', why: 'Erosion bedroht die Strandattraktion, von der die lokale Wirtschaft abhängt.' },
      ],
      adaptation: [
        { name: 'Sandaufspülungsvolumen', why: 'Die wichtigste Maßnahme zum Ausgleich der Erosion an dieser Küste.' },
        { name: 'Küstenlinie unter gesteuerter Pufferzone', why: 'Verfolgt den Anteil der Küste mit einem formellen Erosionsmanagementplan.' },
      ],
    },
    actions: [
      { name: 'Sandaufspülungsprogramm', type: 'Naturbasierte Lösung' },
      { name: 'Dünenverstärkung', type: 'Infrastruktur' },
      { name: 'Aktualisierung der Küstenpufferzonierung', type: 'Politikmaßnahme' },
    ],
    results: [
      { label: 'Küstenlinie mit über 1 m Rückgang/Jahr' },
      { label: 'Küstenlinie unter gesteuerter Pufferzone' },
      { label: 'Sachwerte in der Erosionspufferzone' },
    ],
    insight: {
      text: 'Abschnitte, die sowohl von Sandaufspülung als auch Dünenverstärkung profitierten, zeigen eine Stabilisierung der Erosion, während nur aufgespülte Abschnitte weiterhin zurückgehen, wenn auch langsamer.',
      uncertainty: 'Die Rückgangsraten werden durch jährliche Luftaufnahmen gemessen; die Auswirkung eines Sturms kann die Ablesung eines einzelnen Jahres vorübergehend verzerren.',
    },
    related: [
      { action: 'Dünenverstärkung', outcomeLabel: 'Geschwindigkeit des Küstenrückgangs' },
      { action: 'Aktualisierung der Pufferzonierung', outcomeLabel: 'Küstenlinie unter gesteuerter Pufferzone' },
      { action: 'Sandaufspülung', outcomeLabel: 'Sachwerte in der Erosionspufferzone' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Küstenlinie mit angemessenem Sturmflutschutz',
    baselineNote: 'Küste Apuliens, 2024',
    intro:
      'Etwas mehr als die Hälfte der bebauten Küste Apuliens erfüllt derzeit die aktualisierte regionale Norm für Sturmflutschutz, nach einer Reihe schädlicher Sturmflutereignisse im letzten Jahrzehnt.',
    ingredients: {
      hazard: [
        { name: 'Überflutungshöhe, Referenzereignis', why: 'Definiert die physische Schwelle, für die Küstenschutzbauten bemessen sind.' },
        { name: 'Trend des Meeresspiegelanstiegs', why: 'Hebt regelmäßig das Bezugsniveau an, das Schutzbauten überschreiten müssen.' },
      ],
      exposure: [
        { name: 'Sachwerte hinter nicht konformen Schutzbauten', why: 'Sachwerte, die trotz vorhandenem, aber unzureichendem Schutz weiterhin exponiert sind.' },
        { name: 'Kritische Infrastruktur im Überflutungsgebiet', why: 'Häfen sowie Strom- und Wassernetze verursachen Folgen über den direkten Schaden hinaus.' },
      ],
      vulnerability: [
        { name: 'Alternde technische Schutzbauten', why: 'Ältere Deiche wurden oft nach einer niedrigeren historischen Norm ausgelegt.' },
        { name: 'Geringer verbleibender natürlicher Puffer', why: 'Wo Dünen oder Feuchtgebiete verschwunden sind, tragen technische Schutzbauten die gesamte Last allein.' },
      ],
      adaptation: [
        { name: 'Küstenlinie nach Schutznorm', why: 'Das zentrale Ergebnis, um das dieser Anpassungsfall aufgebaut ist.' },
        { name: 'Länge des Hybridschutzes', why: 'Verfolgt die Umsetzung des kombinierten technischen und naturbasierten Ansatzes, der bei Extremereignissen am besten abschneidet.' },
      ],
    },
    actions: [
      { name: 'Deichverstärkung', type: 'Infrastruktur' },
      { name: 'Wiederherstellung von lebender Küste und Feuchtgebiet', type: 'Naturbasierte Lösung' },
      { name: 'Aufwertung des Sturmflutschutzbauwerks', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Küstenlinie nach Sturmflutnorm' },
      { label: 'Länge des Hybridschutzes' },
      { label: 'Sachwerte hinter nicht konformen Schutzbauten' },
    ],
    insight: {
      text: 'Hybridabschnitte hielten dem Sturmflutereignis von 2023 besser stand als rein technische Abschnitte vergleichbarer Exposition, was für die Kombination von Feuchtgebietswiederherstellung und harter Infrastruktur statt einer Entweder-oder-Wahl spricht.',
      uncertainty: 'Der Leistungsvergleich beruht auf einem einzigen Sturmereignis; weitere Ereignisse sind nötig, bevor der Hybridvorteil als statistisch belastbar gelten kann.',
    },
    related: [
      { action: 'Aufwertung des Schutzbauwerks', outcomeLabel: 'Küstenlinie nach Norm' },
      { action: 'Feuchtgebietswiederherstellung', outcomeLabel: 'Länge des Hybridschutzes' },
      { action: 'Deichverstärkung', outcomeLabel: 'Sachwerte hinter nicht konformen Schutzbauten' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Haushalte in Rückzugszone mit sehr hohem Risiko',
    baselineNote: 'Küstensaum des Ebro-Deltas, 2024',
    intro:
      'Ein bestimmter Abschnitt der Küste des Ebro-Deltas wird nach dem von der Region angenommenen Meeresspiegel-Szenario in 30 Jahren voraussichtlich unter dem Niveau gewöhnlicher Gezeiten liegen, was den ersten formellen geordneten Rückzugsprozess dieser Art im Land auslöst.',
    ingredients: {
      hazard: [
        { name: 'Prognostizierter Meeresspiegelanstieg über 30 Jahre', why: 'Definiert den Planungshorizont und den geografischen Umfang des Rückzugs.' },
        { name: 'Häufigkeit von Nuisance-Überflutungen', why: 'Ein frühes, greifbares Anzeichen der Verschiebung der Referenz in der Rückzugszone.' },
      ],
      exposure: [
        { name: 'Haushalte in geplanter Rückzugszone', why: 'Die Bevölkerung, die dieser Planungsprozess begleiten soll.' },
        { name: 'Öffentliche Infrastruktur in der Rückzugszone', why: 'Straßen, Netze und Schulen, die ebenfalls verlegt oder stillgelegt werden müssen.' },
      ],
      vulnerability: [
        { name: 'Eigentümer ohne Umsiedlungsrücklagen', why: 'Die finanzielle Kapazität bestimmt, ob der Rückzug freiwillig oder erzwungen erfolgt.' },
        { name: 'Mehrgenerationenwohnen', why: 'Die am stärksten verwurzelten Haushalte tragen oft höhere nichtfinanzielle Kosten der Umsiedlung.' },
      ],
      adaptation: [
        { name: 'Im Umsiedlungsprogramm registrierte Haushalte', why: 'Verfolgt die freiwillige Annahme des zentralen Politikinstruments.' },
        { name: 'Angenommener Flächennutzungsplan für freigewordene Küstenflächen', why: 'Bestimmt, ob dem Rückzug eine klare, geplante Zukunft für diese Flächen folgt.' },
      ],
    },
    actions: [
      { name: 'Start des Planungsprozesses für geordneten Rückzug', type: 'Politikmaßnahme' },
      { name: 'Freiwilliges Entschädigungsprogramm für Umsiedlung', type: 'Politikmaßnahme' },
      { name: 'Renaturierungsplan für freigewordene Flächen', type: 'Naturbasierte Lösung' },
    ],
    results: [
      { label: 'Registrierte Haushalte' },
      { label: 'Häufigkeit von Nuisance-Überflutungen' },
      { label: 'Freigewordene Flächen unter Renaturierungsplan' },
    ],
    insight: {
      text: 'Die Registrierung schreitet stetig voran, bleibt aber deutlich hinter dem Anteil der laut Prognose am stärksten gefährdeten Haushalte zurück; Planer weisen darauf hin, dass inzwischen eher die Höhe der Entschädigung als das Risikobewusstsein die schnellere Annahme bremst.',
      uncertainty:
        'Dies ist das erste Programm für geordneten Rückzug dieser Art im Land; vergleichbare Daten zu langfristigen Ergebnissen für umgesiedelte Haushalte bleiben begrenzt.',
    },
    related: [
      { action: 'Küstenpufferzonierung', outcomeLabel: 'Registrierte Haushalte' },
      { action: 'Renaturierung freigewordener Flächen', outcomeLabel: 'Flächen unter Renaturierungsplan' },
      { action: 'Umsiedlungsentschädigungsprogramm', outcomeLabel: 'Registrierte Haushalte' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Abdeckung mit versiegelten Flächen',
    baselineNote: 'Kernbereich Metropolregion München, 2024',
    intro:
      'Der Stadtkern Münchens bleibt stark versiegelt, was sowohl die natürliche Entwässerung als auch die passive Kühlung einschränkt, während sommerliche Hitzewellen und Starkregen beide häufiger werden.',
    ingredients: {
      hazard: [
        { name: 'Häufigkeit kombinierter Hitze- und Starkregenepisoden', why: 'Städte sind nun beiden Gefahren in derselben Saison ausgesetzt, manchmal in derselben Woche.' },
        { name: 'Spitzenabfluss von Regenwasser', why: 'Definiert die Entwässerungslast, die grüne Infrastruktur aufnehmen muss.' },
      ],
      exposure: [
        { name: 'Abdeckung mit versiegelten Flächen', why: 'Direkter Faktor sowohl für Oberflächenabfluss als auch Wärmespeicherung.' },
        { name: 'Bevölkerung in Vierteln mit geringer Vegetationsdecke', why: 'Identifiziert Bewohner ohne die kombinierten Kühlungs- und Entwässerungsvorteile.' },
      ],
      vulnerability: [
        { name: 'Viertel unter dem Grünflächenschwellenwert', why: 'Zeigt, wo die Lücke bei Lebensqualität und Resilienz am größten ist.' },
        { name: 'Gebiete mit Mischwasserüberlaufrisiko', why: 'Ältere Entwässerungsnetze verschärfen die Abflussexposition.' },
      ],
      adaptation: [
        { name: 'Fläche grüner Infrastruktur', why: 'Verfolgt die kombinierte Fläche von Parks, Gründächern und begrünten Mulden.' },
        { name: 'Umwandlung zu durchlässigen Flächen', why: 'Misst die direkte Reduktion der versiegelten Fläche, die beide Gefahren verursacht.' },
      ],
    },
    actions: [
      { name: 'Gründachpflicht für Neubauten', type: 'Regulierung' },
      { name: 'Programm für begrünte Mulden', type: 'Naturbasierte Lösung' },
      { name: 'Umbau zu durchlässigen Belägen', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Abdeckung mit versiegelten Flächen' },
      { label: 'Fläche grüner Infrastruktur' },
      { label: 'Spitzenabfluss von Regenwasser' },
    ],
    insight: {
      text: 'Die Reduktion des Oberflächenabflusses konzentrierte sich in Vierteln, die begrünte Mulden mit durchlässigen Belägen kombinierten; Gründächer allein zeigten trotz Nutzen für die Kühlung einen geringeren Entwässerungseffekt.',
      uncertainty: 'Die Abflusszahlen werden anhand einer hydrologischen Simulation modelliert, die an einem Teilset überwachter Abflusspunkte kalibriert wurde, nicht stadtweit gemessen.',
    },
    related: [
      { action: 'Programm für begrünte Mulden', outcomeLabel: 'Spitzenabfluss von Regenwasser' },
      { action: 'Umbau zu durchlässigen Belägen', outcomeLabel: 'Abdeckung mit versiegelten Flächen' },
      { action: 'Gründachpflicht', outcomeLabel: 'Fläche grüner Infrastruktur' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Umspannwerke in Hochwasserrisikogebiet',
    baselineNote: 'Metropolnetz Thessaloniki, 2024',
    intro:
      'Ein erheblicher Teil der Umspannwerke und Pumpstationen Thessalonikis liegt in kartierten Hochwasserrisikogebieten, was einen kombinierten Ausfallpfad schafft, bei dem ein Hochwasser zugleich Strom und Wasser unterbrechen kann.',
    ingredients: {
      hazard: [
        { name: 'Gleichzeitiges Auftreten kombinierter Gefahren', why: 'Das spezifische Risiko ist der gleichzeitige Ausfall zweier Systeme, nicht eines allein.' },
        { name: 'Häufigkeit von Extremwind und Hochwasser', why: 'Die beiden Gefahrentypen, die Infrastruktur am wahrscheinlichsten gleichzeitig stören.' },
      ],
      exposure: [
        { name: 'Kritische Anlagen im Gefahrengebiet', why: 'Umspannwerke, Pumpstationen und Depots in den kartierten Risikogebieten.' },
        { name: 'Von Anlagen mit einzigem Ausfallpunkt versorgte Bevölkerung', why: 'Zeigt, wie viele Bewohner von Infrastruktur ohne Redundanz abhängen.' },
      ],
      vulnerability: [
        { name: 'Anlagen ohne Notstromversorgung', why: 'Bestimmt, ob ein einzelner Ausfall zu einem größeren Serviceausfall wird.' },
        { name: 'Anteil alternder Infrastruktur', why: 'Ältere Anlagen sind bei kombiniertem Stress meist weniger resilient.' },
      ],
      adaptation: [
        { name: 'Verstärkte oder verlegte kritische Anlagen', why: 'Direktes Maß der Expositionsreduktion für Anlagen mit den größten Folgen.' },
        { name: 'Anlagen mit Notstrom oder Redundanz', why: 'Verfolgt die Maßnahme, die das Ausmaß eines Kaskadenausfalls begrenzt.' },
      ],
    },
    actions: [
      { name: 'Programm zum Hochwasserschutz von Umspannwerken', type: 'Infrastruktur' },
      { name: 'Notstromversorgung, Pumpstationen', type: 'Infrastruktur' },
      { name: 'Verlegung kritischer Anlagen, 2 Standorte', type: 'Infrastruktur' },
    ],
    results: [
      { label: 'Umspannwerke im Hochwasserrisikogebiet' },
      { label: 'Anlagen mit Notstromversorgung' },
      { label: 'Kombinierte Ausfallereignisse pro Jahr' },
    ],
    insight: {
      text: 'Die Installation der Notstromversorgung erzielte die schnellste Reduktion kombinierter Ausfallereignisse; der Hochwasserschutz einzelner Umspannwerke dauert länger und wird über ein mehrjähriges Programm ausgerollt.',
      uncertainty: 'Die Zahlen zu kombinierten Ausfallereignissen beruhen auf Störungsprotokollen der Betreiber, die kurze, selbstlösende Unterbrechungen möglicherweise unterschätzen.',
    },
    related: [
      { action: 'Hochwasserschutz von Umspannwerken', outcomeLabel: 'Umspannwerke im Risikogebiet' },
      { action: 'Installation von Notstrom', outcomeLabel: 'Anlagen mit Notstrom' },
      { action: 'Verlegung kritischer Anlagen', outcomeLabel: 'Kombinierte Ausfallereignisse' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Ämter mit gemeinsamem Klimarisikoregister',
    baselineNote: 'Metropolregion Lyon, 2024',
    intro:
      'Informationen zu Klimarisiken in der Metropolregion Lyon lagen historisch getrennt bei den Ämtern für Verkehr, Wasser, Gesundheit und Stadtplanung, was die koordinierte Reaktion auf kombinierte Ereignisse verlangsamte.',
    ingredients: {
      hazard: [
        { name: 'Häufigkeit von Multigefahrenereignissen', why: 'Governance-Lücken zählen am meisten, wenn mehrere Ämter gleichzeitig reagieren müssen.' },
        { name: 'Ämterübergreifende Reaktionszeit, geübt', why: 'Direktes Maß der tatsächlichen Koordinationsqualität der aktuellen Governance-Struktur.' },
      ],
      exposure: [
        { name: 'Von unkoordinierten Reaktionsgebieten versorgte Bevölkerung', why: 'Wo Verwaltungsgrenzen nicht mit der Geografie eines kombinierten Ereignisses übereinstimmen.' },
        { name: 'Ämter ohne gemeinsame Risikodaten', why: 'Definiert den Umfang der Koordinationslücke, die dieser Anpassungsfall angeht.' },
      ],
      vulnerability: [
        { name: 'Überlappende Gefahrenzonen zwischen Amtsgrenzen', why: 'Erklärt, warum die Planung eines einzelnen Amtes das kombinierte Risiko verfehlt.' },
        { name: 'Fehlendes gemeinsames Einsatzleitprotokoll', why: 'Eine präzise und behebbare Governance-Lücke, kein allgemeines Kapazitätsproblem.' },
      ],
      adaptation: [
        { name: 'Ämter mit gemeinsamem Klimarisikoregister', why: 'Die zentrale strukturelle Maßnahme integrierter Governance.' },
        { name: 'Durchgeführte gemeinsame Multigefahren-Reaktionsübungen', why: 'Verfolgt, ob sich gemeinsame Daten tatsächlich in geübte Koordination übersetzen.' },
      ],
    },
    actions: [
      { name: 'Gemeinsame Klimarisikodatenplattform', type: 'Governance' },
      { name: 'Einführung des gemeinsamen Einsatzleitprotokolls', type: 'Governance' },
      { name: 'Ämterübergreifende Reaktionsübungen', type: 'Vorsorge' },
    ],
    results: [
      { label: 'Ämter mit gemeinsamem Risikoregister' },
      { label: 'Ämterübergreifende Reaktionszeit, Übung' },
      { label: 'Durchgeführte gemeinsame Übungen pro Jahr' },
    ],
    insight: {
      text: 'Die in Übungen getestete Reaktionszeit verbesserte sich am stärksten nach Einführung des gemeinsamen Einsatzleitprotokolls, nicht allein durch gemeinsame Daten; tatsächlich geübte Koordination zählte mehr als gemeinsame Dashboards allein.',
      uncertainty: 'Die Reaktionszeitzahlen stammen aus geplanten Übungen, die die Koordination unter dem Druck eines realen Ereignisses möglicherweise nicht vollständig widerspiegeln.',
    },
    related: [
      { action: 'Gemeinsame Risikodatenplattform', outcomeLabel: 'Ämter mit gemeinsamem Register' },
      { action: 'Gemeinsame Reaktionsübungen', outcomeLabel: 'Reaktionszeit, Übung' },
      { action: 'Einsatzleitprotokoll', outcomeLabel: 'Reaktionszeit, Übung' },
    ],
  },
}
