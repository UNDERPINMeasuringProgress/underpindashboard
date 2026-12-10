// Texts of the public home page (guide + indicator boxes) in several languages.
// Merged after translations.extra.js, so it wins for the `indicatorsPage` keys.
// Languages not listed here fall back to English.
//
// Placeholders such as {n} are filled by t(path, vars). Region names inside the
// generated sentences come from criteriaForm.regions.* (already translated).

export const HOME_TRANSLATIONS = {
  EN: {
    recipe: { mapCaptionReal: 'Satellite view of the case region' },
    indicatorsPage: {
      alpha: 'This is the alpha version of the dashboard, not the final version. It will be refined based on your feedback.',
      subtitle:
        'There are two ways into the UNDERPIN dashboard. This page is the guidebook: how the dashboard works, what it contains and how to read each indicator. The second entry point is the dashboard itself, available after login, where you explore the same indicators by region, hazard and period.',
      listTitle: 'Indicators',
      listIntro: 'Select an indicator to read what it measures, what the data shows, how to interpret it and where it comes from.',
      map: {
        title: 'Explore the pilot regions',
        intro:
          'Click a region (or its orange dot) to see the hazards that affect it, the indicators that describe them and their latest value. The matching indicators are highlighted in the list below.',
        noValue: 'no data',
        popupNote: 'Latest available value of each indicator.',
        highlighted: 'Highlighted: indicators available for {region}.',
        clear: 'Clear selection',
        loginSentence: 'Want more detail? Log in to the dashboard to explore these indicators by region, hazard and period.',
        challengesTitle: 'Adaptation challenges',
        challengesIntro:
          'Pick a challenge to see the adaptation cases linked to it, then open a case to read its risk factors, actions, results and lessons. The case studies are illustrative examples.',
      },
      labels: {
        measures: 'What it measures',
        shows: 'What the data shows',
        read: 'How to read it',
        source: 'Where it comes from',
        limits: 'Limits to keep in mind',
        loading: 'Loading…',
        testData: '(test data)',
      },
      gen: {
        climate1:
          '{n} regions are covered from {from} to {to}. In the latest year, {name} ranges from {lo} in {loRegion} to {hi} in {hiRegion}.',
        climate2: 'The trend is positive in {up} of {total} regions, between {min} and {max} per decade.',
        finance1:
          'Events reporting both insured and total losses are rare, so most region-years are empty. Pooled over all events, {list}.',
        financeItem: '{hazard}: {n} events, {r} regions, insured share {pct}%',
        financeNone: '{hazard}: no event with both losses',
        and: 'and',
        hazards: { flood: 'flood', storm: 'storm', wildfire: 'wildfire', heatwave: 'heatwave' },
      },
      box: {
        air_temperature: {
          tags: ['Hazard indicator', 'Heatwave', '°C'],
          measures:
            'Monthly mean air temperature 2 m above the surface, averaged over each pilot region (land only) and summarised as the June–August (summer) mean, the period that matters for heatwaves. It is the area-weighted mean of the monthly values.',
          how: 'Rising summer (June–August) means indicate a growing heat hazard for health, energy demand and agriculture. The values are regional averages, so peaks in cities and valleys are higher than shown.',
          source:
            'ERA5-Land reanalysis from the Copernicus Climate Change Service (ECMWF), on a 0.1° grid (about 9 km), covering 2000–2023 in this dashboard and updated monthly at the source. Free to use under the Licence to use Copernicus Products (DOI 10.24381/cds.68d2bb30).',
          limits:
            'It is a model reanalysis, so it can differ from local weather stations. All months are available and sea cells are excluded. Confidence is high for regional trends.',
        },
        precipitation: {
          tags: ['Hazard indicator', 'Drought', 'mm per year'],
          measures:
            'Total precipitation per year (and for June–August), averaged over each pilot region (land only) from monthly ERA5-Land values and summed over the period.',
          how: 'Lower yearly totals and more dry years point to drought pressure, while very wet years point to flood hazard. Read it together with soil moisture, because the same rainfall has different effects depending on the soil.',
          source:
            'ERA5-Land reanalysis from the Copernicus Climate Change Service (ECMWF), on a 0.1° grid (about 9 km), covering 2000–2023 in this dashboard and updated monthly at the source. Free to use under the Licence to use Copernicus Products (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Precipitation is less accurate than temperature in reanalyses and can differ from rain-gauge data. Confidence is medium to high for regional totals and trends.',
        },
        soil_moisture: {
          tags: ['Hazard indicator', 'Drought', 'm³/m³'],
          measures:
            'Volumetric water content of the top soil layer (0–7 cm), averaged over each pilot region (land only) and summarised as annual and June–August means.',
          how: 'This is the share of the top soil layer filled with water. A persistent decline signals agricultural and ecological drought even when rainfall totals look normal.',
          source:
            'ERA5-Land reanalysis from the Copernicus Climate Change Service (ECMWF), on a 0.1° grid (about 9 km), covering 2000–2023 in this dashboard and updated monthly at the source. Free to use under the Licence to use Copernicus Products (DOI 10.24381/cds.68d2bb30).',
          limits:
            'It is a model estimate, not a direct measurement, and values depend on soil type. Confidence is medium for absolute values and higher for changes over time.',
        },
        financial_absorption: {
          tags: ['Adaptation outcome indicator', 'Flood, storm, wildfire, heatwave', '%'],
          measures:
            'The share of the total economic losses of a climate disaster that was covered by insurance: insured losses divided by total losses × 100, per region, hazard and event year. Only events that report both values are used.',
          how: 'A high share means most of the losses of a disaster were insured, so recovery is financed. A low share reveals a protection gap: the cost falls on households, businesses and public budgets.',
          source:
            'Total and insured damage from EM-DAT (CRED / UCLouvain), pan-European and summarised for the 12 pilot regions and by country, for events from 2000 onwards. Free for non-commercial use with registration.',
          limits:
            'Only about 9% of European events report both values, so most region-years are empty. EM-DAT does not split a disaster’s loss by region, so the whole loss is attached to every pilot region it touched. Loss estimates are uncertain and reported late.',
        },
      },
      guide: {
        title: 'How to use the dashboard',
        intro:
          'This page is your guide. It explains how the dashboard is organised and how to read its indicators. The dashboard itself opens after login.',
        steps: [
          { title: 'Read the guide', text: 'Start with the indicator boxes below. Each one explains what is measured, how to interpret it and which data it uses, so the charts make sense later.' },
          { title: 'Log in', text: 'Use the Login button at the top to open the dashboard. It gives access to the same indicators with live charts, maps and comparisons.' },
          { title: 'Choose and apply filters', text: 'On the Overview page pick a region (or all regions), a hazard, an indicator and a time range, then apply. Every other page follows your choice.' },
          { title: 'Explore and compare', text: 'Check the chart and the key figures, look at the map, compare regions side by side, then read the alerts that match your selection.' },
        ],
        containsTitle: 'What the dashboard contains',
        contains: [
          { title: 'Overview', text: 'Filters, a chart of the indicator by region and year, key figures such as latest value, trend and extreme year, and for finance the list of disasters behind the numbers.' },
          { title: 'Map View', text: 'The 12 pilot regions coloured by the latest value of the selected indicator. For the financial indicator you can switch to a country map.' },
          { title: 'Compare', text: 'Several regions on one chart, to see which regions are warmer, drier or better insured and how they change over time.' },
          { title: 'Alerts', text: 'Automatic messages built from the data, for example unusual heat or rainfall, a low insured share or a large uninsured loss.' },
          { title: 'Data', text: 'The full dataset sheet of each indicator: provider, spatial scale, time coverage, licence, quality and how it is calculated.' },
        ],
        regionsNote:
          'Coverage: 12 pilot regions across Europe (Normandy, Basque Country, Veneto, Bavaria, Košice, Cluj, Attica, Zeeland, Wallonia, Andalusia, Thessaly, Alentejo) and four indicators.',
        readTitle: 'Tips for reading the results',
        read: [
          'A gap in a chart means there is no data for that region and year, not a value of zero.',
          'Regional values are averages over the whole region, so local extremes are higher or lower.',
          'Trends are changes per decade; short series give less reliable trends.',
          'Always check the "Data" page for the source and limits before quoting a figure.',
        ],
      },
    },
  },

  FR: {
    recipe: { mapCaptionReal: 'Vue satellite de la région du cas' },
    indicatorsPage: {
      alpha: 'Ceci est la version alpha du tableau de bord, et non la version finale. Elle sera améliorée en fonction de vos retours.',
      subtitle:
        'Il y a deux façons d’entrer dans le tableau de bord UNDERPIN. Cette page est le guide : comment fonctionne le tableau de bord, ce qu’il contient et comment lire chaque indicateur. La seconde entrée est le tableau de bord lui-même, accessible après connexion, où vous explorez les mêmes indicateurs par région, aléa et période.',
      listTitle: 'Indicateurs',
      listIntro: 'Sélectionnez un indicateur pour lire ce qu’il mesure, ce que montrent les données, comment l’interpréter et d’où il vient.',
      map: {
        title: 'Explorer les régions pilotes',
        intro:
          'Cliquez sur une région (ou sur son point orange) pour voir les aléas qui la touchent, les indicateurs qui les décrivent et leur dernière valeur. Les indicateurs correspondants sont surlignés dans la liste ci-dessous.',
        noValue: 'pas de données',
        popupNote: 'Dernière valeur disponible de chaque indicateur.',
        highlighted: 'En surbrillance : indicateurs disponibles pour {region}.',
        clear: 'Effacer la sélection',
        loginSentence: 'Envie de plus de détails ? Connectez-vous au tableau de bord pour explorer ces indicateurs par région, aléa et période.',
        challengesTitle: 'Défis d’adaptation',
        challengesIntro:
          'Choisissez un défi pour voir les cas d’adaptation associés, puis ouvrez un cas pour lire ses facteurs de risque, ses actions, ses résultats et ses enseignements. Les études de cas sont des exemples illustratifs.',
      },
      labels: {
        measures: 'Ce qu’il mesure',
        shows: 'Ce que montrent les données',
        read: 'Comment le lire',
        source: 'D’où il vient',
        limits: 'Limites à garder en tête',
        loading: 'Chargement…',
        testData: '(données de test)',
      },
      gen: {
        climate1:
          '{n} régions sont couvertes de {from} à {to}. La dernière année, {name} va de {lo} en {loRegion} à {hi} en {hiRegion}.',
        climate2: 'La tendance est positive dans {up} régions sur {total}, entre {min} et {max} par décennie.',
        finance1:
          'Les événements qui déclarent à la fois les pertes assurées et totales sont rares ; la plupart des couples région-année sont donc vides. Cumulé sur tous les événements : {list}.',
        financeItem: '{hazard} : {n} événements, {r} régions, part assurée {pct} %',
        financeNone: '{hazard} : aucun événement avec les deux pertes',
        and: 'et',
        hazards: { flood: 'inondation', storm: 'tempête', wildfire: 'feu de forêt', heatwave: 'vague de chaleur' },
      },
      box: {
        air_temperature: {
          tags: ['Indicateur d’aléa', 'Vague de chaleur', '°C'],
          measures:
            'Température moyenne mensuelle de l’air à 2 m au-dessus du sol, moyennée sur chaque région pilote (terres uniquement) et résumée en moyenne de juin à août (été), la période qui compte pour les vagues de chaleur. C’est la moyenne pondérée par la surface des valeurs mensuelles.',
          how: 'Des moyennes estivales (juin à août) en hausse indiquent un aléa de chaleur croissant pour la santé, la demande d’énergie et l’agriculture. Ce sont des moyennes régionales : les pics en ville et dans les vallées sont plus élevés.',
          source:
            'Réanalyse ERA5-Land du service Copernicus sur le changement climatique (ECMWF), sur une grille de 0,1° (environ 9 km), couvrant 2000–2023 dans ce tableau de bord et mise à jour chaque mois à la source. Libre d’utilisation sous la licence d’utilisation des produits Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'C’est une réanalyse de modèle : elle peut différer des stations météo locales. Tous les mois sont disponibles et les cellules marines sont exclues. La confiance est élevée pour les tendances régionales.',
        },
        precipitation: {
          tags: ['Indicateur d’aléa', 'Sécheresse', 'mm par an'],
          measures:
            'Précipitations totales par an (et de juin à août), moyennées sur chaque région pilote (terres uniquement) à partir des valeurs mensuelles ERA5-Land et additionnées sur la période.',
          how: 'Des totaux annuels plus bas et davantage d’années sèches signalent une pression de sécheresse, tandis que des années très humides signalent un aléa d’inondation. À lire avec l’humidité du sol, car la même pluie n’a pas les mêmes effets selon le sol.',
          source:
            'Réanalyse ERA5-Land du service Copernicus sur le changement climatique (ECMWF), sur une grille de 0,1° (environ 9 km), couvrant 2000–2023 dans ce tableau de bord et mise à jour chaque mois à la source. Libre d’utilisation sous la licence d’utilisation des produits Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Dans les réanalyses, les précipitations sont moins précises que la température et peuvent différer des pluviomètres. La confiance est moyenne à élevée pour les totaux et tendances régionaux.',
        },
        soil_moisture: {
          tags: ['Indicateur d’aléa', 'Sécheresse', 'm³/m³'],
          measures:
            'Teneur volumique en eau de la couche supérieure du sol (0–7 cm), moyennée sur chaque région pilote (terres uniquement) et résumée en moyennes annuelles et de juin à août.',
          how: 'C’est la part de la couche supérieure du sol remplie d’eau. Une baisse durable signale une sécheresse agricole et écologique, même quand les cumuls de pluie semblent normaux.',
          source:
            'Réanalyse ERA5-Land du service Copernicus sur le changement climatique (ECMWF), sur une grille de 0,1° (environ 9 km), couvrant 2000–2023 dans ce tableau de bord et mise à jour chaque mois à la source. Libre d’utilisation sous la licence d’utilisation des produits Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'C’est une estimation de modèle, pas une mesure directe, et les valeurs dépendent du type de sol. La confiance est moyenne pour les valeurs absolues et plus élevée pour les évolutions dans le temps.',
        },
        financial_absorption: {
          tags: ['Indicateur de résultat d’adaptation', 'Inondation, tempête, feu de forêt, vague de chaleur', '%'],
          measures:
            'La part des pertes économiques totales d’une catastrophe climatique qui était couverte par l’assurance : pertes assurées divisées par pertes totales × 100, par région, aléa et année de l’événement. Seuls les événements qui déclarent les deux valeurs sont utilisés.',
          how: 'Une part élevée signifie que la plupart des pertes d’une catastrophe étaient assurées, donc que la reconstruction est financée. Une part faible révèle un déficit de protection : le coût retombe sur les ménages, les entreprises et les budgets publics.',
          source:
            'Dommages totaux et assurés d’EM-DAT (CRED / UCLouvain), à l’échelle européenne et résumés pour les 12 régions pilotes et par pays, pour les événements depuis 2000. Gratuit pour un usage non commercial, avec inscription.',
          limits:
            'Seuls environ 9 % des événements européens déclarent les deux valeurs, donc la plupart des couples région-année sont vides. EM-DAT ne répartit pas la perte d’une catastrophe par région : la perte entière est attribuée à chaque région pilote touchée. Les estimations de pertes sont incertaines et publiées tardivement.',
        },
      },
      guide: {
        title: 'Comment utiliser le tableau de bord',
        intro:
          'Cette page est votre guide. Elle explique comment le tableau de bord est organisé et comment lire ses indicateurs. Le tableau de bord lui-même s’ouvre après connexion.',
        steps: [
          { title: 'Lire le guide', text: 'Commencez par les encadrés d’indicateurs ci-dessous. Chacun explique ce qui est mesuré, comment l’interpréter et quelles données il utilise, pour que les graphiques aient du sens ensuite.' },
          { title: 'Se connecter', text: 'Utilisez le bouton Connexion en haut pour ouvrir le tableau de bord. Il donne accès aux mêmes indicateurs avec graphiques, cartes et comparaisons.' },
          { title: 'Choisir et appliquer les filtres', text: 'Sur la page Vue d’ensemble, choisissez une région (ou toutes), un aléa, un indicateur et une période, puis appliquez. Toutes les autres pages suivent votre choix.' },
          { title: 'Explorer et comparer', text: 'Consultez le graphique et les chiffres clés, regardez la carte, comparez les régions côte à côte, puis lisez les alertes qui correspondent à votre sélection.' },
        ],
        containsTitle: 'Ce que contient le tableau de bord',
        contains: [
          { title: 'Vue d’ensemble', text: 'Les filtres, un graphique de l’indicateur par région et par année, des chiffres clés (dernière valeur, tendance, année extrême) et, pour la finance, la liste des catastrophes derrière les chiffres.' },
          { title: 'Carte', text: 'Les 12 régions pilotes colorées selon la dernière valeur de l’indicateur choisi. Pour l’indicateur financier, vous pouvez passer à une carte par pays.' },
          { title: 'Comparer', text: 'Plusieurs régions sur un même graphique, pour voir lesquelles sont plus chaudes, plus sèches ou mieux assurées, et comment elles évoluent.' },
          { title: 'Alertes', text: 'Des messages automatiques construits à partir des données, par exemple chaleur ou pluie inhabituelle, faible part assurée ou grosse perte non assurée.' },
          { title: 'Données', text: 'La fiche complète de chaque indicateur : fournisseur, échelle spatiale, couverture temporelle, licence, qualité et mode de calcul.' },
        ],
        regionsNote:
          'Couverture : 12 régions pilotes en Europe (Normandie, Pays basque, Vénétie, Bavière, Košice, Cluj, Attique, Zélande, Wallonie, Andalousie, Thessalie, Alentejo) et quatre indicateurs.',
        readTitle: 'Conseils pour lire les résultats',
        read: [
          'Un trou dans un graphique signifie qu’il n’y a pas de données pour cette région et cette année, pas une valeur de zéro.',
          'Les valeurs régionales sont des moyennes sur toute la région : les extrêmes locaux sont plus hauts ou plus bas.',
          'Les tendances sont des changements par décennie ; les séries courtes donnent des tendances moins fiables.',
          'Consultez toujours la page « Données » pour la source et les limites avant de citer un chiffre.',
        ],
      },
    },
  },

  ES: {
    recipe: { mapCaptionReal: 'Vista satelital de la región del caso' },
    indicatorsPage: {
      alpha: 'Esta es la versión alfa del panel, no la versión final. Se irá mejorando según sus comentarios.',
      subtitle:
        'Hay dos formas de entrar en el panel de UNDERPIN. Esta página es la guía: cómo funciona el panel, qué contiene y cómo leer cada indicador. La segunda entrada es el propio panel, disponible tras iniciar sesión, donde se exploran los mismos indicadores por región, peligro y periodo.',
      listTitle: 'Indicadores',
      listIntro: 'Seleccione un indicador para leer qué mide, qué muestran los datos, cómo interpretarlo y de dónde procede.',
      map: {
        title: 'Explore las regiones piloto',
        intro:
          'Haga clic en una región (o en su punto naranja) para ver los peligros que la afectan, los indicadores que los describen y su último valor. Los indicadores correspondientes se resaltan en la lista de abajo.',
        noValue: 'sin datos',
        popupNote: 'Último valor disponible de cada indicador.',
        highlighted: 'Resaltados: indicadores disponibles para {region}.',
        clear: 'Borrar selección',
        loginSentence: '¿Quiere más detalles? Inicie sesión en el panel para explorar estos indicadores por región, peligro y periodo.',
        challengesTitle: 'Retos de adaptación',
        challengesIntro:
          'Elija un reto para ver los casos de adaptación asociados y abra un caso para leer sus factores de riesgo, acciones, resultados y lecciones. Los estudios de caso son ejemplos ilustrativos.',
      },
      labels: {
        measures: 'Qué mide',
        shows: 'Qué muestran los datos',
        read: 'Cómo leerlo',
        source: 'De dónde procede',
        limits: 'Limitaciones a tener en cuenta',
        loading: 'Cargando…',
        testData: '(datos de prueba)',
      },
      gen: {
        climate1:
          'Se cubren {n} regiones de {from} a {to}. En el último año, {name} va de {lo} en {loRegion} a {hi} en {hiRegion}.',
        climate2: 'La tendencia es positiva en {up} de {total} regiones, entre {min} y {max} por década.',
        finance1:
          'Los eventos que informan tanto de las pérdidas aseguradas como de las totales son raros, por lo que la mayoría de los pares región-año están vacíos. Sumando todos los eventos: {list}.',
        financeItem: '{hazard}: {n} eventos, {r} regiones, parte asegurada {pct} %',
        financeNone: '{hazard}: ningún evento con ambas pérdidas',
        and: 'y',
        hazards: { flood: 'inundación', storm: 'tormenta', wildfire: 'incendio forestal', heatwave: 'ola de calor' },
      },
      box: {
        air_temperature: {
          tags: ['Indicador de peligro', 'Ola de calor', '°C'],
          measures:
            'Temperatura media mensual del aire a 2 m sobre la superficie, promediada en cada región piloto (solo tierra) y resumida en la media de junio a agosto (verano), el periodo que importa para las olas de calor. Es la media ponderada por superficie de los valores mensuales.',
          how: 'Medias estivales (junio a agosto) al alza indican un peligro de calor creciente para la salud, la demanda de energía y la agricultura. Son medias regionales, así que los picos en ciudades y valles son más altos.',
          source:
            'Reanálisis ERA5-Land del Servicio de Cambio Climático de Copernicus (ECMWF), en una malla de 0,1° (unos 9 km), que cubre 2000–2023 en este panel y se actualiza cada mes en origen. De uso libre bajo la licencia de uso de productos Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Es un reanálisis de modelo, por lo que puede diferir de las estaciones meteorológicas locales. Están todos los meses y se excluyen las celdas marinas. La confianza es alta para las tendencias regionales.',
        },
        precipitation: {
          tags: ['Indicador de peligro', 'Sequía', 'mm por año'],
          measures:
            'Precipitación total por año (y de junio a agosto), promediada en cada región piloto (solo tierra) a partir de los valores mensuales de ERA5-Land y sumada en el periodo.',
          how: 'Totales anuales más bajos y más años secos apuntan a presión de sequía, mientras que los años muy húmedos apuntan a peligro de inundación. Léalo junto con la humedad del suelo, porque la misma lluvia tiene efectos distintos según el suelo.',
          source:
            'Reanálisis ERA5-Land del Servicio de Cambio Climático de Copernicus (ECMWF), en una malla de 0,1° (unos 9 km), que cubre 2000–2023 en este panel y se actualiza cada mes en origen. De uso libre bajo la licencia de uso de productos Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'En los reanálisis la precipitación es menos precisa que la temperatura y puede diferir de los pluviómetros. La confianza es media-alta para los totales y tendencias regionales.',
        },
        soil_moisture: {
          tags: ['Indicador de peligro', 'Sequía', 'm³/m³'],
          measures:
            'Contenido volumétrico de agua de la capa superior del suelo (0–7 cm), promediado en cada región piloto (solo tierra) y resumido en medias anuales y de junio a agosto.',
          how: 'Es la parte de la capa superior del suelo ocupada por agua. Un descenso persistente señala sequía agrícola y ecológica aunque las lluvias acumuladas parezcan normales.',
          source:
            'Reanálisis ERA5-Land del Servicio de Cambio Climático de Copernicus (ECMWF), en una malla de 0,1° (unos 9 km), que cubre 2000–2023 en este panel y se actualiza cada mes en origen. De uso libre bajo la licencia de uso de productos Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Es una estimación de modelo, no una medición directa, y los valores dependen del tipo de suelo. La confianza es media para los valores absolutos y mayor para los cambios en el tiempo.',
        },
        financial_absorption: {
          tags: ['Indicador de resultado de adaptación', 'Inundación, tormenta, incendio forestal, ola de calor', '%'],
          measures:
            'La parte de las pérdidas económicas totales de un desastre climático que estaba cubierta por seguros: pérdidas aseguradas divididas entre pérdidas totales × 100, por región, peligro y año del evento. Solo se usan los eventos que informan de ambos valores.',
          how: 'Una parte alta significa que la mayor parte de las pérdidas de un desastre estaba asegurada, por lo que la recuperación está financiada. Una parte baja revela una brecha de protección: el coste recae en hogares, empresas y presupuestos públicos.',
          source:
            'Daños totales y asegurados de EM-DAT (CRED / UCLouvain), a escala europea y resumidos para las 12 regiones piloto y por país, para eventos desde 2000. Gratuito para uso no comercial con registro.',
          limits:
            'Solo cerca del 9 % de los eventos europeos informan de ambos valores, por lo que la mayoría de los pares región-año están vacíos. EM-DAT no reparte la pérdida de un desastre por región, así que toda la pérdida se asigna a cada región piloto afectada. Las estimaciones de pérdidas son inciertas y se publican tarde.',
        },
      },
      guide: {
        title: 'Cómo usar el panel',
        intro:
          'Esta página es su guía. Explica cómo está organizado el panel y cómo leer sus indicadores. El panel en sí se abre tras iniciar sesión.',
        steps: [
          { title: 'Lea la guía', text: 'Empiece por los cuadros de indicadores de abajo. Cada uno explica qué se mide, cómo interpretarlo y qué datos usa, para que luego los gráficos tengan sentido.' },
          { title: 'Inicie sesión', text: 'Use el botón Iniciar sesión de arriba para abrir el panel. Da acceso a los mismos indicadores con gráficos, mapas y comparaciones.' },
          { title: 'Elija y aplique filtros', text: 'En la página Resumen elija una región (o todas), un peligro, un indicador y un periodo, y aplique. Las demás páginas siguen su elección.' },
          { title: 'Explore y compare', text: 'Revise el gráfico y las cifras clave, mire el mapa, compare regiones lado a lado y lea las alertas que coinciden con su selección.' },
        ],
        containsTitle: 'Qué contiene el panel',
        contains: [
          { title: 'Resumen', text: 'Filtros, un gráfico del indicador por región y año, cifras clave (último valor, tendencia, año extremo) y, para finanzas, la lista de desastres detrás de las cifras.' },
          { title: 'Mapa', text: 'Las 12 regiones piloto coloreadas según el último valor del indicador elegido. Para el indicador financiero puede pasar a un mapa por países.' },
          { title: 'Comparar', text: 'Varias regiones en un mismo gráfico, para ver cuáles son más cálidas, más secas o mejor aseguradas y cómo cambian.' },
          { title: 'Alertas', text: 'Mensajes automáticos creados a partir de los datos, por ejemplo calor o lluvia inusuales, una parte asegurada baja o una gran pérdida sin asegurar.' },
          { title: 'Datos', text: 'La ficha completa de cada indicador: proveedor, escala espacial, cobertura temporal, licencia, calidad y cómo se calcula.' },
        ],
        regionsNote:
          'Cobertura: 12 regiones piloto en Europa (Normandía, País Vasco, Véneto, Baviera, Košice, Cluj, Ática, Zelanda, Valonia, Andalucía, Tesalia, Alentejo) y cuatro indicadores.',
        readTitle: 'Consejos para leer los resultados',
        read: [
          'Un hueco en un gráfico significa que no hay datos para esa región y año, no un valor de cero.',
          'Los valores regionales son medias de toda la región, por lo que los extremos locales son más altos o más bajos.',
          'Las tendencias son cambios por década; las series cortas dan tendencias menos fiables.',
          'Consulte siempre la página «Datos» para ver la fuente y los límites antes de citar una cifra.',
        ],
      },
    },
  },

  IT: {
    recipe: { mapCaptionReal: 'Vista satellitare della regione del caso' },
    indicatorsPage: {
      alpha: 'Questa è la versione alfa della dashboard, non quella finale. Sarà perfezionata in base ai vostri feedback.',
      subtitle:
        'Ci sono due modi per accedere alla dashboard UNDERPIN. Questa pagina è la guida: come funziona la dashboard, cosa contiene e come leggere ogni indicatore. Il secondo accesso è la dashboard stessa, disponibile dopo il login, dove si esplorano gli stessi indicatori per regione, pericolo e periodo.',
      listTitle: 'Indicatori',
      listIntro: 'Seleziona un indicatore per leggere cosa misura, cosa mostrano i dati, come interpretarlo e da dove proviene.',
      map: {
        title: 'Esplora le regioni pilota',
        intro:
          'Fai clic su una regione (o sul suo punto arancione) per vedere i pericoli che la interessano, gli indicatori che li descrivono e il loro ultimo valore. Gli indicatori corrispondenti sono evidenziati nell’elenco qui sotto.',
        noValue: 'nessun dato',
        popupNote: 'Ultimo valore disponibile di ogni indicatore.',
        highlighted: 'Evidenziati: indicatori disponibili per {region}.',
        clear: 'Cancella selezione',
        loginSentence: 'Vuoi più dettagli? Accedi alla dashboard per esplorare questi indicatori per regione, pericolo e periodo.',
        challengesTitle: 'Sfide di adattamento',
        challengesIntro:
          'Scegli una sfida per vedere i casi di adattamento collegati, poi apri un caso per leggerne i fattori di rischio, le azioni, i risultati e gli insegnamenti. Gli studi di caso sono esempi illustrativi.',
      },
      labels: {
        measures: 'Cosa misura',
        shows: 'Cosa mostrano i dati',
        read: 'Come leggerlo',
        source: 'Da dove proviene',
        limits: 'Limiti da tenere presenti',
        loading: 'Caricamento…',
        testData: '(dati di prova)',
      },
      gen: {
        climate1:
          '{n} regioni sono coperte dal {from} al {to}. Nell’ultimo anno, {name} va da {lo} in {loRegion} a {hi} in {hiRegion}.',
        climate2: 'La tendenza è positiva in {up} regioni su {total}, tra {min} e {max} per decennio.',
        finance1:
          'Gli eventi che riportano sia le perdite assicurate sia quelle totali sono rari, quindi la maggior parte delle coppie regione-anno è vuota. Sommando tutti gli eventi: {list}.',
        financeItem: '{hazard}: {n} eventi, {r} regioni, quota assicurata {pct}%',
        financeNone: '{hazard}: nessun evento con entrambe le perdite',
        and: 'e',
        hazards: { flood: 'alluvione', storm: 'tempesta', wildfire: 'incendio boschivo', heatwave: 'ondata di calore' },
      },
      box: {
        air_temperature: {
          tags: ['Indicatore di pericolo', 'Ondata di calore', '°C'],
          measures:
            'Temperatura media mensile dell’aria a 2 m dal suolo, mediata su ogni regione pilota (solo terraferma) e riassunta nella media da giugno ad agosto (estate), il periodo che conta per le ondate di calore. È la media ponderata per area dei valori mensili.',
          how: 'Medie estive (giugno–agosto) in aumento indicano un pericolo di calore crescente per salute, domanda di energia e agricoltura. Sono medie regionali, quindi i picchi nelle città e nelle valli sono più alti.',
          source:
            'Rianalisi ERA5-Land del Servizio Copernicus sul cambiamento climatico (ECMWF), su una griglia di 0,1° (circa 9 km), che copre 2000–2023 in questa dashboard e aggiornata ogni mese alla fonte. Uso libero secondo la licenza d’uso dei prodotti Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'È una rianalisi di modello, quindi può differire dalle stazioni meteo locali. Tutti i mesi sono disponibili e le celle marine sono escluse. L’affidabilità è alta per le tendenze regionali.',
        },
        precipitation: {
          tags: ['Indicatore di pericolo', 'Siccità', 'mm all’anno'],
          measures:
            'Precipitazione totale per anno (e da giugno ad agosto), mediata su ogni regione pilota (solo terraferma) a partire dai valori mensili ERA5-Land e sommata nel periodo.',
          how: 'Totali annuali più bassi e più anni secchi indicano pressione da siccità, mentre anni molto piovosi indicano pericolo di alluvione. Va letto insieme all’umidità del suolo, perché la stessa pioggia ha effetti diversi a seconda del suolo.',
          source:
            'Rianalisi ERA5-Land del Servizio Copernicus sul cambiamento climatico (ECMWF), su una griglia di 0,1° (circa 9 km), che copre 2000–2023 in questa dashboard e aggiornata ogni mese alla fonte. Uso libero secondo la licenza d’uso dei prodotti Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Nelle rianalisi la precipitazione è meno accurata della temperatura e può differire dai pluviometri. L’affidabilità è medio-alta per i totali e le tendenze regionali.',
        },
        soil_moisture: {
          tags: ['Indicatore di pericolo', 'Siccità', 'm³/m³'],
          measures:
            'Contenuto volumetrico d’acqua dello strato superficiale del suolo (0–7 cm), mediato su ogni regione pilota (solo terraferma) e riassunto in medie annuali e da giugno ad agosto.',
          how: 'È la quota dello strato superficiale del suolo occupata dall’acqua. Un calo persistente segnala siccità agricola ed ecologica anche quando le piogge cumulate sembrano normali.',
          source:
            'Rianalisi ERA5-Land del Servizio Copernicus sul cambiamento climatico (ECMWF), su una griglia di 0,1° (circa 9 km), che copre 2000–2023 in questa dashboard e aggiornata ogni mese alla fonte. Uso libero secondo la licenza d’uso dei prodotti Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'È una stima di modello, non una misura diretta, e i valori dipendono dal tipo di suolo. L’affidabilità è media per i valori assoluti e più alta per le variazioni nel tempo.',
        },
        financial_absorption: {
          tags: ['Indicatore di risultato dell’adattamento', 'Alluvione, tempesta, incendio boschivo, ondata di calore', '%'],
          measures:
            'La quota delle perdite economiche totali di un disastro climatico coperta da assicurazione: perdite assicurate divise per perdite totali × 100, per regione, pericolo e anno dell’evento. Si usano solo gli eventi che riportano entrambi i valori.',
          how: 'Una quota alta significa che la maggior parte delle perdite di un disastro era assicurata, quindi la ripresa è finanziata. Una quota bassa rivela un divario di protezione: il costo ricade su famiglie, imprese e bilanci pubblici.',
          source:
            'Danni totali e assicurati da EM-DAT (CRED / UCLouvain), a scala europea e riassunti per le 12 regioni pilota e per paese, per eventi dal 2000. Gratuito per uso non commerciale con registrazione.',
          limits:
            'Solo circa il 9% degli eventi europei riporta entrambi i valori, quindi la maggior parte delle coppie regione-anno è vuota. EM-DAT non ripartisce la perdita di un disastro per regione, quindi l’intera perdita è attribuita a ogni regione pilota colpita. Le stime delle perdite sono incerte e pubblicate in ritardo.',
        },
      },
      guide: {
        title: 'Come usare la dashboard',
        intro:
          'Questa pagina è la tua guida. Spiega come è organizzata la dashboard e come leggere i suoi indicatori. La dashboard vera e propria si apre dopo il login.',
        steps: [
          { title: 'Leggi la guida', text: 'Parti dai riquadri degli indicatori qui sotto. Ognuno spiega cosa si misura, come interpretarlo e quali dati usa, così i grafici avranno senso dopo.' },
          { title: 'Accedi', text: 'Usa il pulsante Accedi in alto per aprire la dashboard. Dà accesso agli stessi indicatori con grafici, mappe e confronti.' },
          { title: 'Scegli e applica i filtri', text: 'Nella pagina Panoramica scegli una regione (o tutte), un pericolo, un indicatore e un periodo, poi applica. Tutte le altre pagine seguono la tua scelta.' },
          { title: 'Esplora e confronta', text: 'Guarda il grafico e le cifre chiave, osserva la mappa, confronta le regioni fianco a fianco, poi leggi gli avvisi che corrispondono alla tua selezione.' },
        ],
        containsTitle: 'Cosa contiene la dashboard',
        contains: [
          { title: 'Panoramica', text: 'Filtri, un grafico dell’indicatore per regione e anno, cifre chiave (ultimo valore, tendenza, anno estremo) e, per la finanza, l’elenco dei disastri dietro i numeri.' },
          { title: 'Mappa', text: 'Le 12 regioni pilota colorate in base all’ultimo valore dell’indicatore scelto. Per l’indicatore finanziario puoi passare a una mappa per paesi.' },
          { title: 'Confronta', text: 'Più regioni in un unico grafico, per vedere quali sono più calde, più asciutte o meglio assicurate e come cambiano nel tempo.' },
          { title: 'Avvisi', text: 'Messaggi automatici costruiti dai dati, per esempio caldo o pioggia insoliti, una quota assicurata bassa o una grande perdita non assicurata.' },
          { title: 'Dati', text: 'La scheda completa di ogni indicatore: fornitore, scala spaziale, copertura temporale, licenza, qualità e come viene calcolato.' },
        ],
        regionsNote:
          'Copertura: 12 regioni pilota in Europa (Normandia, Paesi Baschi, Veneto, Baviera, Košice, Cluj, Attica, Zelanda, Vallonia, Andalusia, Tessaglia, Alentejo) e quattro indicatori.',
        readTitle: 'Consigli per leggere i risultati',
        read: [
          'Un vuoto in un grafico significa che non ci sono dati per quella regione e quell’anno, non un valore pari a zero.',
          'I valori regionali sono medie su tutta la regione, quindi gli estremi locali sono più alti o più bassi.',
          'Le tendenze sono variazioni per decennio; le serie brevi danno tendenze meno affidabili.',
          'Controlla sempre la pagina «Dati» per fonte e limiti prima di citare una cifra.',
        ],
      },
    },
  },

  DE: {
    recipe: { mapCaptionReal: 'Satellitenansicht der Fallregion' },
    indicatorsPage: {
      alpha: 'Dies ist die Alpha-Version des Dashboards, nicht die endgültige Version. Sie wird anhand Ihres Feedbacks weiterentwickelt.',
      subtitle:
        'Es gibt zwei Wege ins UNDERPIN-Dashboard. Diese Seite ist der Leitfaden: wie das Dashboard funktioniert, was es enthält und wie jeder Indikator zu lesen ist. Der zweite Zugang ist das Dashboard selbst, nach dem Login verfügbar, wo Sie dieselben Indikatoren nach Region, Gefahr und Zeitraum erkunden.',
      listTitle: 'Indikatoren',
      listIntro: 'Wählen Sie einen Indikator, um zu lesen, was er misst, was die Daten zeigen, wie er zu interpretieren ist und woher er stammt.',
      map: {
        title: 'Pilotregionen erkunden',
        intro:
          'Klicken Sie auf eine Region (oder ihren orangefarbenen Punkt), um die dort wirksamen Gefahren, die zugehörigen Indikatoren und deren letzten Wert zu sehen. Die passenden Indikatoren sind in der Liste unten hervorgehoben.',
        noValue: 'keine Daten',
        popupNote: 'Letzter verfügbarer Wert jedes Indikators.',
        highlighted: 'Hervorgehoben: Indikatoren, die für {region} verfügbar sind.',
        clear: 'Auswahl aufheben',
        loginSentence: 'Mehr Details gewünscht? Melden Sie sich im Dashboard an, um diese Indikatoren nach Region, Gefahr und Zeitraum zu erkunden.',
        challengesTitle: 'Anpassungsherausforderungen',
        challengesIntro:
          'Wählen Sie eine Herausforderung, um die zugehörigen Anpassungsfälle zu sehen, und öffnen Sie dann einen Fall, um Risikofaktoren, Maßnahmen, Ergebnisse und Erkenntnisse zu lesen. Die Fallstudien sind anschauliche Beispiele.',
      },
      labels: {
        measures: 'Was er misst',
        shows: 'Was die Daten zeigen',
        read: 'Wie man ihn liest',
        source: 'Woher er stammt',
        limits: 'Zu beachtende Grenzen',
        loading: 'Wird geladen…',
        testData: '(Testdaten)',
      },
      gen: {
        climate1:
          '{n} Regionen sind von {from} bis {to} abgedeckt. Im letzten Jahr reicht {name} von {lo} in {loRegion} bis {hi} in {hiRegion}.',
        climate2: 'Der Trend ist in {up} von {total} Regionen positiv, zwischen {min} und {max} pro Jahrzehnt.',
        finance1:
          'Ereignisse, die sowohl versicherte als auch Gesamtschäden melden, sind selten, daher sind die meisten Region-Jahr-Kombinationen leer. Über alle Ereignisse zusammengefasst: {list}.',
        financeItem: '{hazard}: {n} Ereignisse, {r} Regionen, versicherter Anteil {pct} %',
        financeNone: '{hazard}: kein Ereignis mit beiden Schäden',
        and: 'und',
        hazards: { flood: 'Hochwasser', storm: 'Sturm', wildfire: 'Waldbrand', heatwave: 'Hitzewelle' },
      },
      box: {
        air_temperature: {
          tags: ['Gefahrenindikator', 'Hitzewelle', '°C'],
          measures:
            'Monatliche Mitteltemperatur der Luft in 2 m Höhe, gemittelt über jede Pilotregion (nur Land) und zusammengefasst als Mittel Juni–August (Sommer), der für Hitzewellen entscheidenden Zeit. Es ist der flächengewichtete Mittelwert der Monatswerte.',
          how: 'Steigende Sommermittel (Juni–August) zeigen eine wachsende Hitzegefahr für Gesundheit, Energiebedarf und Landwirtschaft. Es sind Regionalmittel, daher liegen Spitzen in Städten und Tälern höher.',
          source:
            'ERA5-Land-Reanalyse des Copernicus-Klimawandeldienstes (ECMWF), auf einem 0,1°-Gitter (etwa 9 km), in diesem Dashboard für 2000–2023 und an der Quelle monatlich aktualisiert. Frei nutzbar unter der Lizenz zur Nutzung von Copernicus-Produkten (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Es ist eine Modell-Reanalyse und kann daher von lokalen Wetterstationen abweichen. Alle Monate sind verfügbar, Meereszellen sind ausgeschlossen. Die Verlässlichkeit ist für regionale Trends hoch.',
        },
        precipitation: {
          tags: ['Gefahrenindikator', 'Dürre', 'mm pro Jahr'],
          measures:
            'Gesamtniederschlag pro Jahr (und für Juni–August), gemittelt über jede Pilotregion (nur Land) aus monatlichen ERA5-Land-Werten und über den Zeitraum summiert.',
          how: 'Niedrigere Jahressummen und mehr trockene Jahre deuten auf Dürredruck, sehr nasse Jahre auf Hochwassergefahr. Lesen Sie ihn zusammen mit der Bodenfeuchte, denn derselbe Regen wirkt je nach Boden unterschiedlich.',
          source:
            'ERA5-Land-Reanalyse des Copernicus-Klimawandeldienstes (ECMWF), auf einem 0,1°-Gitter (etwa 9 km), in diesem Dashboard für 2000–2023 und an der Quelle monatlich aktualisiert. Frei nutzbar unter der Lizenz zur Nutzung von Copernicus-Produkten (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Niederschlag ist in Reanalysen weniger genau als Temperatur und kann von Regenmessern abweichen. Die Verlässlichkeit ist mittel bis hoch für regionale Summen und Trends.',
        },
        soil_moisture: {
          tags: ['Gefahrenindikator', 'Dürre', 'm³/m³'],
          measures:
            'Volumetrischer Wassergehalt der obersten Bodenschicht (0–7 cm), gemittelt über jede Pilotregion (nur Land) und zusammengefasst als Jahresmittel und Mittel Juni–August.',
          how: 'Das ist der Anteil der obersten Bodenschicht, der mit Wasser gefüllt ist. Ein anhaltender Rückgang zeigt landwirtschaftliche und ökologische Dürre, auch wenn die Niederschlagssummen normal aussehen.',
          source:
            'ERA5-Land-Reanalyse des Copernicus-Klimawandeldienstes (ECMWF), auf einem 0,1°-Gitter (etwa 9 km), in diesem Dashboard für 2000–2023 und an der Quelle monatlich aktualisiert. Frei nutzbar unter der Lizenz zur Nutzung von Copernicus-Produkten (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Es ist eine Modellschätzung, keine direkte Messung, und die Werte hängen vom Bodentyp ab. Die Verlässlichkeit ist mittel für Absolutwerte und höher für zeitliche Änderungen.',
        },
        financial_absorption: {
          tags: ['Indikator für Anpassungsergebnisse', 'Hochwasser, Sturm, Waldbrand, Hitzewelle', '%'],
          measures:
            'Der Anteil der gesamten wirtschaftlichen Schäden einer Klimakatastrophe, der durch Versicherungen gedeckt war: versicherte Schäden geteilt durch Gesamtschäden × 100, je Region, Gefahr und Ereignisjahr. Es werden nur Ereignisse verwendet, die beide Werte melden.',
          how: 'Ein hoher Anteil bedeutet, dass der Großteil der Schäden versichert war, der Wiederaufbau also finanziert ist. Ein niedriger Anteil zeigt eine Schutzlücke: Die Kosten tragen Haushalte, Unternehmen und öffentliche Haushalte.',
          source:
            'Gesamt- und versicherte Schäden aus EM-DAT (CRED / UCLouvain), europaweit und zusammengefasst für die 12 Pilotregionen und nach Land, für Ereignisse ab 2000. Kostenlos für nicht-kommerzielle Nutzung nach Registrierung.',
          limits:
            'Nur etwa 9 % der europäischen Ereignisse melden beide Werte, daher sind die meisten Region-Jahr-Kombinationen leer. EM-DAT teilt den Schaden einer Katastrophe nicht nach Regionen auf, sodass der gesamte Schaden jeder betroffenen Pilotregion zugeordnet wird. Schadensschätzungen sind unsicher und werden spät gemeldet.',
        },
      },
      guide: {
        title: 'So nutzen Sie das Dashboard',
        intro:
          'Diese Seite ist Ihr Leitfaden. Sie erklärt, wie das Dashboard aufgebaut ist und wie seine Indikatoren zu lesen sind. Das Dashboard selbst öffnet sich nach dem Login.',
        steps: [
          { title: 'Leitfaden lesen', text: 'Beginnen Sie mit den Indikatorkästen unten. Jeder erklärt, was gemessen wird, wie es zu interpretieren ist und welche Daten verwendet werden, damit die Diagramme später verständlich sind.' },
          { title: 'Anmelden', text: 'Öffnen Sie das Dashboard über die Schaltfläche Anmelden oben. Es bietet dieselben Indikatoren mit Diagrammen, Karten und Vergleichen.' },
          { title: 'Filter wählen und anwenden', text: 'Wählen Sie auf der Übersichtsseite eine Region (oder alle), eine Gefahr, einen Indikator und einen Zeitraum und wenden Sie an. Alle anderen Seiten folgen Ihrer Auswahl.' },
          { title: 'Erkunden und vergleichen', text: 'Sehen Sie sich Diagramm und Kennzahlen an, betrachten Sie die Karte, vergleichen Sie Regionen nebeneinander und lesen Sie dann die passenden Warnungen.' },
        ],
        containsTitle: 'Was das Dashboard enthält',
        contains: [
          { title: 'Übersicht', text: 'Filter, ein Diagramm des Indikators nach Region und Jahr, Kennzahlen wie letzter Wert, Trend und Extremjahr und für Finanzen die Liste der Katastrophen hinter den Zahlen.' },
          { title: 'Karte', text: 'Die 12 Pilotregionen, eingefärbt nach dem letzten Wert des gewählten Indikators. Beim Finanzindikator können Sie auf eine Länderkarte wechseln.' },
          { title: 'Vergleich', text: 'Mehrere Regionen in einem Diagramm, um zu sehen, welche wärmer, trockener oder besser versichert sind und wie sie sich verändern.' },
          { title: 'Warnungen', text: 'Automatische Meldungen aus den Daten, zum Beispiel ungewöhnliche Hitze oder Regen, ein niedriger versicherter Anteil oder ein großer unversicherter Schaden.' },
          { title: 'Daten', text: 'Das vollständige Datenblatt jedes Indikators: Anbieter, räumliche Skala, zeitliche Abdeckung, Lizenz, Qualität und Berechnung.' },
        ],
        regionsNote:
          'Abdeckung: 12 Pilotregionen in Europa (Normandie, Baskenland, Venetien, Bayern, Košice, Cluj, Attika, Seeland, Wallonien, Andalusien, Thessalien, Alentejo) und vier Indikatoren.',
        readTitle: 'Tipps zum Lesen der Ergebnisse',
        read: [
          'Eine Lücke im Diagramm bedeutet, dass für diese Region und dieses Jahr keine Daten vorliegen, nicht den Wert null.',
          'Regionale Werte sind Mittelwerte über die ganze Region, lokale Extreme liegen daher höher oder niedriger.',
          'Trends sind Änderungen pro Jahrzehnt; kurze Reihen liefern weniger verlässliche Trends.',
          'Prüfen Sie immer die Seite „Daten“ für Quelle und Grenzen, bevor Sie eine Zahl zitieren.',
        ],
      },
    },
  },

  EL: {
    recipe: { mapCaptionReal: 'Δορυφορική άποψη της περιοχής της περίπτωσης' },
    indicatorsPage: {
      alpha: 'Αυτή είναι η έκδοση άλφα του πίνακα ελέγχου, όχι η τελική έκδοση. Θα βελτιωθεί με βάση τα σχόλιά σας.',
      subtitle:
        'Υπάρχουν δύο τρόποι για να μπείτε στον πίνακα ελέγχου UNDERPIN. Αυτή η σελίδα είναι ο οδηγός: πώς λειτουργεί ο πίνακας, τι περιέχει και πώς διαβάζεται κάθε δείκτης. Η δεύτερη είσοδος είναι ο ίδιος ο πίνακας, διαθέσιμος μετά τη σύνδεση, όπου εξερευνάτε τους ίδιους δείκτες ανά περιοχή, κίνδυνο και περίοδο.',
      listTitle: 'Δείκτες',
      listIntro: 'Επιλέξτε έναν δείκτη για να διαβάσετε τι μετρά, τι δείχνουν τα δεδομένα, πώς ερμηνεύεται και από πού προέρχεται.',
      map: {
        title: 'Εξερευνήστε τις πιλοτικές περιοχές',
        intro:
          'Κάντε κλικ σε μια περιοχή (ή στην πορτοκαλί κουκκίδα της) για να δείτε τους κινδύνους που την αφορούν, τους δείκτες που τους περιγράφουν και την τελευταία τιμή τους. Οι αντίστοιχοι δείκτες επισημαίνονται στη λίστα παρακάτω.',
        noValue: 'χωρίς δεδομένα',
        popupNote: 'Τελευταία διαθέσιμη τιμή κάθε δείκτη.',
        highlighted: 'Επισημασμένοι: δείκτες διαθέσιμοι για την περιοχή {region}.',
        clear: 'Εκκαθάριση επιλογής',
        loginSentence: 'Θέλετε περισσότερες λεπτομέρειες; Συνδεθείτε στον πίνακα ελέγχου για να εξερευνήσετε αυτούς τους δείκτες ανά περιοχή, κίνδυνο και περίοδο.',
        challengesTitle: 'Προκλήσεις προσαρμογής',
        challengesIntro:
          'Επιλέξτε μια πρόκληση για να δείτε τις σχετικές περιπτώσεις προσαρμογής και ανοίξτε μια περίπτωση για να διαβάσετε τους παράγοντες κινδύνου, τις ενέργειες, τα αποτελέσματα και τα διδάγματα. Οι μελέτες περίπτωσης είναι ενδεικτικά παραδείγματα.',
      },
      labels: {
        measures: 'Τι μετρά',
        shows: 'Τι δείχνουν τα δεδομένα',
        read: 'Πώς διαβάζεται',
        source: 'Από πού προέρχεται',
        limits: 'Περιορισμοί που πρέπει να έχετε υπόψη',
        loading: 'Φόρτωση…',
        testData: '(δοκιμαστικά δεδομένα)',
      },
      gen: {
        climate1:
          'Καλύπτονται {n} περιοχές από το {from} έως το {to}. Το τελευταίο έτος, {name} κυμαίνεται από {lo} στην περιοχή {loRegion} έως {hi} στην περιοχή {hiRegion}.',
        climate2: 'Η τάση είναι θετική σε {up} από {total} περιοχές, μεταξύ {min} και {max} ανά δεκαετία.',
        finance1:
          'Τα συμβάντα που δηλώνουν και τις ασφαλισμένες και τις συνολικές ζημιές είναι σπάνια, γι’ αυτό οι περισσότεροι συνδυασμοί περιοχής-έτους είναι κενοί. Συνολικά για όλα τα συμβάντα: {list}.',
        financeItem: '{hazard}: {n} συμβάντα, {r} περιοχές, ασφαλισμένο ποσοστό {pct}%',
        financeNone: '{hazard}: κανένα συμβάν με και τις δύο ζημιές',
        and: 'και',
        hazards: { flood: 'πλημμύρα', storm: 'καταιγίδα', wildfire: 'δασική πυρκαγιά', heatwave: 'καύσωνας' },
      },
      box: {
        air_temperature: {
          tags: ['Δείκτης κινδύνου', 'Καύσωνας', '°C'],
          measures:
            'Μηνιαία μέση θερμοκρασία αέρα σε ύψος 2 m από την επιφάνεια, με μέσο όρο σε κάθε πιλοτική περιοχή (μόνο ξηρά) και σύνοψη στον μέσο όρο Ιουνίου–Αυγούστου (καλοκαίρι), την περίοδο που μετρά για τους καύσωνες. Είναι ο σταθμισμένος ως προς την έκταση μέσος όρος των μηνιαίων τιμών.',
          how: 'Ανοδικοί καλοκαιρινοί μέσοι όροι (Ιούνιος–Αύγουστος) δείχνουν αυξανόμενο κίνδυνο καύσωνα για την υγεία, τη ζήτηση ενέργειας και τη γεωργία. Πρόκειται για περιφερειακούς μέσους όρους, άρα οι κορυφές σε πόλεις και κοιλάδες είναι υψηλότερες.',
          source:
            'Επανανάλυση ERA5-Land της Υπηρεσίας Κλιματικής Αλλαγής Copernicus (ECMWF), σε πλέγμα 0,1° (περίπου 9 km), που καλύπτει 2000–2023 σε αυτόν τον πίνακα και ενημερώνεται μηνιαία στην πηγή. Ελεύθερη χρήση με την Άδεια χρήσης προϊόντων Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Είναι επανανάλυση μοντέλου, επομένως μπορεί να διαφέρει από τους τοπικούς μετεωρολογικούς σταθμούς. Όλοι οι μήνες είναι διαθέσιμοι και τα θαλάσσια κελιά εξαιρούνται. Η αξιοπιστία είναι υψηλή για περιφερειακές τάσεις.',
        },
        precipitation: {
          tags: ['Δείκτης κινδύνου', 'Ξηρασία', 'mm ανά έτος'],
          measures:
            'Συνολική βροχόπτωση ανά έτος (και για Ιούνιο–Αύγουστο), με μέσο όρο σε κάθε πιλοτική περιοχή (μόνο ξηρά) από μηνιαίες τιμές ERA5-Land και άθροιση στην περίοδο.',
          how: 'Χαμηλότερα ετήσια σύνολα και περισσότερα ξηρά έτη δείχνουν πίεση ξηρασίας, ενώ πολύ υγρά έτη δείχνουν κίνδυνο πλημμύρας. Διαβάστε τον μαζί με την υγρασία του εδάφους, γιατί η ίδια βροχή έχει διαφορετικά αποτελέσματα ανάλογα με το έδαφος.',
          source:
            'Επανανάλυση ERA5-Land της Υπηρεσίας Κλιματικής Αλλαγής Copernicus (ECMWF), σε πλέγμα 0,1° (περίπου 9 km), που καλύπτει 2000–2023 σε αυτόν τον πίνακα και ενημερώνεται μηνιαία στην πηγή. Ελεύθερη χρήση με την Άδεια χρήσης προϊόντων Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Στις επαναναλύσεις η βροχόπτωση είναι λιγότερο ακριβής από τη θερμοκρασία και μπορεί να διαφέρει από τα βροχόμετρα. Η αξιοπιστία είναι μέτρια έως υψηλή για περιφερειακά σύνολα και τάσεις.',
        },
        soil_moisture: {
          tags: ['Δείκτης κινδύνου', 'Ξηρασία', 'm³/m³'],
          measures:
            'Ογκομετρική περιεκτικότητα σε νερό του επιφανειακού στρώματος εδάφους (0–7 cm), με μέσο όρο σε κάθε πιλοτική περιοχή (μόνο ξηρά) και σύνοψη σε ετήσιους μέσους όρους και μέσους όρους Ιουνίου–Αυγούστου.',
          how: 'Είναι το ποσοστό του επιφανειακού στρώματος του εδάφους που γεμίζει με νερό. Μια διαρκής πτώση δείχνει γεωργική και οικολογική ξηρασία ακόμη κι όταν τα σύνολα βροχής φαίνονται κανονικά.',
          source:
            'Επανανάλυση ERA5-Land της Υπηρεσίας Κλιματικής Αλλαγής Copernicus (ECMWF), σε πλέγμα 0,1° (περίπου 9 km), που καλύπτει 2000–2023 σε αυτόν τον πίνακα και ενημερώνεται μηνιαία στην πηγή. Ελεύθερη χρήση με την Άδεια χρήσης προϊόντων Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Είναι εκτίμηση μοντέλου και όχι άμεση μέτρηση, και οι τιμές εξαρτώνται από τον τύπο εδάφους. Η αξιοπιστία είναι μέτρια για τις απόλυτες τιμές και υψηλότερη για τις αλλαγές στον χρόνο.',
        },
        financial_absorption: {
          tags: ['Δείκτης αποτελέσματος προσαρμογής', 'Πλημμύρα, καταιγίδα, δασική πυρκαγιά, καύσωνας', '%'],
          measures:
            'Το ποσοστό των συνολικών οικονομικών ζημιών μιας κλιματικής καταστροφής που καλύφθηκε από ασφάλιση: ασφαλισμένες ζημιές διά συνολικές ζημιές × 100, ανά περιοχή, κίνδυνο και έτος συμβάντος. Χρησιμοποιούνται μόνο συμβάντα που δηλώνουν και τις δύο τιμές.',
          how: 'Υψηλό ποσοστό σημαίνει ότι οι περισσότερες ζημιές μιας καταστροφής ήταν ασφαλισμένες, άρα η ανάκαμψη χρηματοδοτείται. Χαμηλό ποσοστό αποκαλύπτει κενό προστασίας: το κόστος βαραίνει νοικοκυριά, επιχειρήσεις και δημόσιους προϋπολογισμούς.',
          source:
            'Συνολικές και ασφαλισμένες ζημιές από το EM-DAT (CRED / UCLouvain), πανευρωπαϊκά και συνοπτικά για τις 12 πιλοτικές περιοχές και ανά χώρα, για συμβάντα από το 2000. Δωρεάν για μη εμπορική χρήση με εγγραφή.',
          limits:
            'Μόνο περίπου το 9% των ευρωπαϊκών συμβάντων δηλώνει και τις δύο τιμές, άρα οι περισσότεροι συνδυασμοί περιοχής-έτους είναι κενοί. Το EM-DAT δεν κατανέμει τη ζημιά μιας καταστροφής ανά περιοχή, οπότε ολόκληρη η ζημιά αποδίδεται σε κάθε πιλοτική περιοχή που επλήγη. Οι εκτιμήσεις ζημιών είναι αβέβαιες και δηλώνονται με καθυστέρηση.',
        },
      },
      guide: {
        title: 'Πώς να χρησιμοποιήσετε τον πίνακα ελέγχου',
        intro:
          'Αυτή η σελίδα είναι ο οδηγός σας. Εξηγεί πώς είναι οργανωμένος ο πίνακας και πώς διαβάζονται οι δείκτες του. Ο ίδιος ο πίνακας ανοίγει μετά τη σύνδεση.',
        steps: [
          { title: 'Διαβάστε τον οδηγό', text: 'Ξεκινήστε από τα πλαίσια δεικτών παρακάτω. Καθένα εξηγεί τι μετριέται, πώς ερμηνεύεται και ποια δεδομένα χρησιμοποιεί, ώστε τα γραφήματα να έχουν νόημα αργότερα.' },
          { title: 'Συνδεθείτε', text: 'Χρησιμοποιήστε το κουμπί Σύνδεση στο επάνω μέρος για να ανοίξετε τον πίνακα. Δίνει πρόσβαση στους ίδιους δείκτες με γραφήματα, χάρτες και συγκρίσεις.' },
          { title: 'Επιλέξτε και εφαρμόστε φίλτρα', text: 'Στη σελίδα Επισκόπηση επιλέξτε περιοχή (ή όλες), κίνδυνο, δείκτη και χρονική περίοδο και εφαρμόστε. Όλες οι άλλες σελίδες ακολουθούν την επιλογή σας.' },
          { title: 'Εξερευνήστε και συγκρίνετε', text: 'Δείτε το γράφημα και τα βασικά στοιχεία, κοιτάξτε τον χάρτη, συγκρίνετε περιοχές δίπλα-δίπλα και διαβάστε τις ειδοποιήσεις που ταιριάζουν στην επιλογή σας.' },
        ],
        containsTitle: 'Τι περιέχει ο πίνακας ελέγχου',
        contains: [
          { title: 'Επισκόπηση', text: 'Φίλτρα, γράφημα του δείκτη ανά περιοχή και έτος, βασικά στοιχεία (τελευταία τιμή, τάση, ακραίο έτος) και, για τα οικονομικά, η λίστα των καταστροφών πίσω από τους αριθμούς.' },
          { title: 'Χάρτης', text: 'Οι 12 πιλοτικές περιοχές χρωματισμένες με την τελευταία τιμή του επιλεγμένου δείκτη. Για τον οικονομικό δείκτη μπορείτε να περάσετε σε χάρτη ανά χώρα.' },
          { title: 'Σύγκριση', text: 'Πολλές περιοχές σε ένα γράφημα, για να δείτε ποιες είναι θερμότερες, ξηρότερες ή καλύτερα ασφαλισμένες και πώς αλλάζουν.' },
          { title: 'Ειδοποιήσεις', text: 'Αυτόματα μηνύματα από τα δεδομένα, για παράδειγμα ασυνήθιστη ζέστη ή βροχή, χαμηλό ασφαλισμένο ποσοστό ή μεγάλη ανασφάλιστη ζημιά.' },
          { title: 'Δεδομένα', text: 'Το πλήρες δελτίο κάθε δείκτη: πάροχος, χωρική κλίμακα, χρονική κάλυψη, άδεια, ποιότητα και τρόπος υπολογισμού.' },
        ],
        regionsNote:
          'Κάλυψη: 12 πιλοτικές περιοχές στην Ευρώπη (Νορμανδία, Χώρα των Βάσκων, Βένετο, Βαυαρία, Κόσιτσε, Κλουζ, Αττική, Ζηλανδία, Βαλλονία, Ανδαλουσία, Θεσσαλία, Αλεντέζο) και τέσσερις δείκτες.',
        readTitle: 'Συμβουλές για την ανάγνωση των αποτελεσμάτων',
        read: [
          'Ένα κενό σε γράφημα σημαίνει ότι δεν υπάρχουν δεδομένα για αυτή την περιοχή και το έτος, όχι τιμή μηδέν.',
          'Οι περιφερειακές τιμές είναι μέσοι όροι για ολόκληρη την περιοχή, άρα τα τοπικά άκρα είναι υψηλότερα ή χαμηλότερα.',
          'Οι τάσεις είναι αλλαγές ανά δεκαετία· οι σύντομες σειρές δίνουν λιγότερο αξιόπιστες τάσεις.',
          'Ελέγχετε πάντα τη σελίδα «Δεδομένα» για την πηγή και τους περιορισμούς πριν παραθέσετε έναν αριθμό.',
        ],
      },
    },
  },

  RO: {
    recipe: { mapCaptionReal: 'Vedere prin satelit a regiunii cazului' },
    indicatorsPage: {
      alpha: 'Aceasta este versiunea alfa a tabloului de bord, nu versiunea finală. Va fi îmbunătățită pe baza feedbackului dumneavoastră.',
      subtitle:
        'Există două moduri de a intra în tabloul de bord UNDERPIN. Această pagină este ghidul: cum funcționează tabloul de bord, ce conține și cum se citește fiecare indicator. A doua intrare este tabloul de bord în sine, disponibil după autentificare, unde explorați aceiași indicatori pe regiuni, pericole și perioade.',
      listTitle: 'Indicatori',
      listIntro: 'Selectați un indicator pentru a citi ce măsoară, ce arată datele, cum se interpretează și de unde provine.',
      map: {
        title: 'Explorați regiunile-pilot',
        intro:
          'Faceți clic pe o regiune (sau pe punctul ei portocaliu) pentru a vedea pericolele care o afectează, indicatorii care le descriu și ultima lor valoare. Indicatorii corespunzători sunt evidențiați în lista de mai jos.',
        noValue: 'fără date',
        popupNote: 'Ultima valoare disponibilă a fiecărui indicator.',
        highlighted: 'Evidențiați: indicatorii disponibili pentru {region}.',
        clear: 'Șterge selecția',
        loginSentence: 'Doriți mai multe detalii? Autentificați-vă în tabloul de bord pentru a explora acești indicatori pe regiuni, pericole și perioade.',
        challengesTitle: 'Provocări de adaptare',
        challengesIntro:
          'Alegeți o provocare pentru a vedea cazurile de adaptare asociate, apoi deschideți un caz pentru a citi factorii de risc, acțiunile, rezultatele și lecțiile. Studiile de caz sunt exemple ilustrative.',
      },
      labels: {
        measures: 'Ce măsoară',
        shows: 'Ce arată datele',
        read: 'Cum se citește',
        source: 'De unde provine',
        limits: 'Limite de care trebuie să țineți cont',
        loading: 'Se încarcă…',
        testData: '(date de test)',
      },
      gen: {
        climate1:
          'Sunt acoperite {n} regiuni din {from} până în {to}. În ultimul an, {name} variază de la {lo} în {loRegion} la {hi} în {hiRegion}.',
        climate2: 'Tendința este pozitivă în {up} din {total} regiuni, între {min} și {max} pe deceniu.',
        finance1:
          'Evenimentele care raportează atât pierderile asigurate, cât și pe cele totale sunt rare, așa că majoritatea perechilor regiune-an sunt goale. Însumat pentru toate evenimentele: {list}.',
        financeItem: '{hazard}: {n} evenimente, {r} regiuni, pondere asigurată {pct}%',
        financeNone: '{hazard}: niciun eveniment cu ambele pierderi',
        and: 'și',
        hazards: { flood: 'inundații', storm: 'furtuni', wildfire: 'incendii de vegetație', heatwave: 'valuri de căldură' },
      },
      box: {
        air_temperature: {
          tags: ['Indicator de pericol', 'Val de căldură', '°C'],
          measures:
            'Temperatura medie lunară a aerului la 2 m deasupra suprafeței, mediată pe fiecare regiune-pilot (doar uscat) și rezumată ca medie iunie–august (vară), perioada relevantă pentru valurile de căldură. Este media ponderată după suprafață a valorilor lunare.',
          how: 'Mediile de vară (iunie–august) în creștere indică un pericol de căldură tot mai mare pentru sănătate, cererea de energie și agricultură. Sunt medii regionale, deci vârfurile din orașe și din văi sunt mai ridicate.',
          source:
            'Reanaliza ERA5-Land a Serviciului Copernicus pentru schimbări climatice (ECMWF), pe o grilă de 0,1° (aproximativ 9 km), cu date pentru 2000–2023 în acest tablou de bord și actualizată lunar la sursă. Utilizare liberă conform licenței de utilizare a produselor Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Este o reanaliză de model, deci poate diferi de stațiile meteorologice locale. Sunt disponibile toate lunile, iar celulele marine sunt excluse. Încrederea este ridicată pentru tendințele regionale.',
        },
        precipitation: {
          tags: ['Indicator de pericol', 'Secetă', 'mm pe an'],
          measures:
            'Precipitațiile totale pe an (și pentru iunie–august), mediate pe fiecare regiune-pilot (doar uscat) din valorile lunare ERA5-Land și însumate pe perioadă.',
          how: 'Totaluri anuale mai mici și mai mulți ani secetoși indică presiune de secetă, în timp ce anii foarte ploioși indică pericol de inundații. Citiți-l împreună cu umiditatea solului, deoarece aceeași ploaie are efecte diferite în funcție de sol.',
          source:
            'Reanaliza ERA5-Land a Serviciului Copernicus pentru schimbări climatice (ECMWF), pe o grilă de 0,1° (aproximativ 9 km), cu date pentru 2000–2023 în acest tablou de bord și actualizată lunar la sursă. Utilizare liberă conform licenței de utilizare a produselor Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'În reanalize, precipitațiile sunt mai puțin precise decât temperatura și pot diferi de datele pluviometrelor. Încrederea este medie spre ridicată pentru totalurile și tendințele regionale.',
        },
        soil_moisture: {
          tags: ['Indicator de pericol', 'Secetă', 'm³/m³'],
          measures:
            'Conținutul volumetric de apă al stratului superior al solului (0–7 cm), mediat pe fiecare regiune-pilot (doar uscat) și rezumat ca medii anuale și iunie–august.',
          how: 'Este proporția din stratul superior al solului ocupată de apă. O scădere persistentă semnalează secetă agricolă și ecologică chiar și atunci când cantitățile de ploaie par normale.',
          source:
            'Reanaliza ERA5-Land a Serviciului Copernicus pentru schimbări climatice (ECMWF), pe o grilă de 0,1° (aproximativ 9 km), cu date pentru 2000–2023 în acest tablou de bord și actualizată lunar la sursă. Utilizare liberă conform licenței de utilizare a produselor Copernicus (DOI 10.24381/cds.68d2bb30).',
          limits:
            'Este o estimare de model, nu o măsurătoare directă, iar valorile depind de tipul de sol. Încrederea este medie pentru valorile absolute și mai mare pentru schimbările în timp.',
        },
        financial_absorption: {
          tags: ['Indicator de rezultat al adaptării', 'Inundații, furtuni, incendii de vegetație, valuri de căldură', '%'],
          measures:
            'Proporția din pierderile economice totale ale unui dezastru climatic care a fost acoperită de asigurări: pierderi asigurate împărțite la pierderile totale × 100, pe regiune, pericol și anul evenimentului. Sunt folosite doar evenimentele care raportează ambele valori.',
          how: 'O pondere ridicată înseamnă că cea mai mare parte a pierderilor unui dezastru a fost asigurată, deci refacerea este finanțată. O pondere scăzută arată un deficit de protecție: costul cade pe gospodării, firme și bugete publice.',
          source:
            'Daune totale și asigurate din EM-DAT (CRED / UCLouvain), la nivel european și rezumate pentru cele 12 regiuni-pilot și pe țări, pentru evenimente din 2000 încoace. Gratuit pentru uz necomercial, cu înregistrare.',
          limits:
            'Doar aproximativ 9% dintre evenimentele europene raportează ambele valori, deci majoritatea perechilor regiune-an sunt goale. EM-DAT nu împarte pierderea unui dezastru pe regiuni, așa că întreaga pierdere este atribuită fiecărei regiuni-pilot afectate. Estimările pierderilor sunt incerte și raportate cu întârziere.',
        },
      },
      guide: {
        title: 'Cum folosiți tabloul de bord',
        intro:
          'Această pagină este ghidul dumneavoastră. Explică cum este organizat tabloul de bord și cum se citesc indicatorii lui. Tabloul de bord în sine se deschide după autentificare.',
        steps: [
          { title: 'Citiți ghidul', text: 'Începeți cu casetele indicatorilor de mai jos. Fiecare explică ce se măsoară, cum se interpretează și ce date folosește, astfel încât graficele să aibă sens mai târziu.' },
          { title: 'Autentificați-vă', text: 'Folosiți butonul Autentificare din partea de sus pentru a deschide tabloul de bord. Oferă acces la aceiași indicatori, cu grafice, hărți și comparații.' },
          { title: 'Alegeți și aplicați filtrele', text: 'Pe pagina Prezentare generală alegeți o regiune (sau toate), un pericol, un indicator și o perioadă, apoi aplicați. Toate celelalte pagini urmează alegerea dumneavoastră.' },
          { title: 'Explorați și comparați', text: 'Priviți graficul și cifrele-cheie, uitați-vă la hartă, comparați regiunile una lângă alta, apoi citiți alertele care corespund selecției dumneavoastră.' },
        ],
        containsTitle: 'Ce conține tabloul de bord',
        contains: [
          { title: 'Prezentare generală', text: 'Filtre, un grafic al indicatorului pe regiune și an, cifre-cheie (ultima valoare, tendința, anul extrem) și, pentru finanțe, lista dezastrelor din spatele cifrelor.' },
          { title: 'Hartă', text: 'Cele 12 regiuni-pilot colorate după ultima valoare a indicatorului ales. Pentru indicatorul financiar puteți trece la o hartă pe țări.' },
          { title: 'Comparare', text: 'Mai multe regiuni într-un singur grafic, pentru a vedea care sunt mai calde, mai uscate sau mai bine asigurate și cum se schimbă în timp.' },
          { title: 'Alerte', text: 'Mesaje automate construite din date, de exemplu căldură sau ploaie neobișnuită, o pondere asigurată scăzută sau o pierdere mare neasigurată.' },
          { title: 'Date', text: 'Fișa completă a fiecărui indicator: furnizor, scară spațială, acoperire temporală, licență, calitate și modul de calcul.' },
        ],
        regionsNote:
          'Acoperire: 12 regiuni-pilot din Europa (Normandia, Țara Bascilor, Veneto, Bavaria, Košice, Cluj, Attica, Zeelanda, Valonia, Andaluzia, Tesalia, Alentejo) și patru indicatori.',
        readTitle: 'Sfaturi pentru citirea rezultatelor',
        read: [
          'Un gol într-un grafic înseamnă că nu există date pentru acea regiune și acel an, nu o valoare egală cu zero.',
          'Valorile regionale sunt medii pe întreaga regiune, deci extremele locale sunt mai mari sau mai mici.',
          'Tendințele sunt schimbări pe deceniu; seriile scurte oferă tendințe mai puțin fiabile.',
          'Verificați întotdeauna pagina „Date” pentru sursă și limite înainte de a cita o cifră.',
        ],
      },
    },
  },
}
