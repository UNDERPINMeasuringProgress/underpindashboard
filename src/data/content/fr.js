// French content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      "Dans les bassins fluviaux et les villes côtières d'Europe, des précipitations extrêmes plus fréquentes et l'élévation du niveau de la mer poussent le risque d'inondation au-delà des normes historiques. Ces cas d'adaptation couvrent les principales voies d'adaptation : mettre les personnes et les biens à l'abri, préparer les communautés à réagir, restaurer les tampons naturels et moderniser les systèmes de drainage dont dépendent les villes.",
    recipes: {
      'reduce-population-exposure': {
        title: "Réduire l'exposition de la population aux inondations",
        goal: "Réduire les personnes et les biens exposés au risque d'inondation.",
        tags: ['Exposition', 'Occupation des sols'],
      },
      'improve-flood-preparedness': {
        title: 'Améliorer la préparation aux inondations',
        goal: "Améliorer l'alerte précoce et la préparation aux situations d'urgence.",
        tags: ['Préparation', 'Alerte précoce'],
      },
      'nature-based-flood-protection': {
        title: 'Renforcer la protection contre les inondations fondée sur la nature',
        goal: "Utiliser la restauration des écosystèmes pour réduire les impacts des inondations.",
        tags: ['Adaptation', 'Solutions fondées sur la nature'],
      },
      'improve-urban-drainage': {
        title: 'Améliorer le drainage urbain',
        goal: 'Réduire les impacts des inondations pluviales en ville.',
        tags: ['Infrastructure', 'Urbain'],
      },
    },
  },
  extremeHeat: {
    intro:
      "Les vagues de chaleur s'allongent et s'intensifient en Europe du Sud et centrale, mettant à rude épreuve les systèmes de santé publique et des infrastructures urbaines conçues pour un climat plus frais. Ces cas d'adaptation traitent de l'exposition en ville, de la protection des résidents vulnérables et de la performance thermique des bâtiments.",
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Réduire l’exposition à la chaleur en ville',
        goal: 'Abaisser les températures ambiantes et de surface dans les zones urbaines denses.',
        tags: ['Exposition', 'Végétalisation urbaine'],
      },
      'protect-vulnerable-heat': {
        title: 'Protéger les populations vulnérables des vagues de chaleur',
        goal: "Améliorer l'alerte précoce et la réponse d'urgence pour les résidents à risque.",
        tags: ['Préparation', 'Santé publique'],
      },
      'building-thermal-resilience': {
        title: 'Améliorer la résilience thermique des bâtiments',
        goal: 'Réduire l’exposition à la chaleur intérieure grâce aux rénovations et aux normes de conception.',
        tags: ['Adaptation', 'Bâtiments'],
      },
    },
  },
  drought: {
    intro:
      'La baisse des précipitations et la hausse de la demande d’irrigation mettent à rude épreuve les ressources en eau du bassin méditerranéen. Ces cas d\'adaptation couvrent la réduction de la demande en eau, la protection de la production agricole pendant les années sèches et le développement de sources d’eau non conventionnelles.',
    recipes: {
      'water-use-efficiency': {
        title: "Améliorer l'efficacité de l'usage de l'eau",
        goal: 'Réduire la demande en eau non agricole et les pertes du réseau.',
        tags: ['Adaptation', "Approvisionnement en eau"],
      },
      'agricultural-drought-resilience': {
        title: 'Renforcer la résilience agricole à la sécheresse',
        goal: 'Maintenir la production agricole pendant les années sèches.',
        tags: ['Adaptation', 'Agriculture'],
      },
      'increase-water-reuse': {
        title: "Développer la réutilisation de l'eau",
        goal: "Développer des sources d'eau non conventionnelles pour réduire la dépendance aux précipitations.",
        tags: ['Adaptation', "Approvisionnement en eau"],
      },
    },
  },
  agriculture: {
    intro:
      "L'évolution des régimes de précipitations, le stress thermique et de nouvelles pressions parasitaires transforment ce que les agriculteurs peuvent cultiver et comment. Ces cas d'adaptation couvrent la diversification des cultures, la gestion conjointe des sols et de l'eau, et le renforcement des filets de sécurité qui aident les exploitations à absorber une mauvaise saison.",
    recipes: {
      'diversify-crops': {
        title: 'Diversifier les cultures pour la résilience climatique',
        goal: 'Réduire le risque climatique lié à une culture unique grâce à la diversification.',
        tags: ['Adaptation', 'Planification des cultures'],
      },
      'soil-water-management': {
        title: 'Améliorer la gestion des sols et de l’eau',
        goal: 'Renforcer la résilience des sols pour amortir à la fois la sécheresse et les fortes pluies.',
        tags: ['Adaptation', 'Santé des sols'],
      },
      'farmer-early-warning-insurance': {
        title: "Renforcer l'alerte précoce et l'assurance pour les agriculteurs",
        goal: 'Aider les exploitations à anticiper et à absorber financièrement une mauvaise saison.',
        tags: ['Préparation', 'Transfert de risque'],
      },
    },
  },
  wildfire: {
    intro:
      "Des saisons sèches plus longues et une accumulation de combustible plus importante prolongent le risque d'incendie de forêt en Europe du Sud bien au-delà du pic estival traditionnel. Ces cas d'adaptation traitent de la réduction de la charge combustible, de l'amélioration de la détection et de la réponse, et de la préparation des communautés vivant à l'interface entre les zones sauvages et urbaines.",
    recipes: {
      'reduce-fuel-load': {
        title: "Réduire la charge combustible des incendies de forêt",
        goal: 'Réduire le volume et la continuité de la végétation combustible dans les zones à haut risque.',
        tags: ['Réduction des risques', 'Gestion des terres'],
      },
      'wildfire-detection-response': {
        title: "Améliorer la détection précoce et la réponse aux incendies de forêt",
        goal: 'Réduire la propagation du feu grâce à une détection plus rapide et une première intervention.',
        tags: ['Préparation', 'Alerte précoce'],
      },
      'community-wildfire-preparedness': {
        title: 'Renforcer la préparation communautaire aux incendies de forêt',
        goal: 'Renforcer la capacité des communautés à risque à se préparer aux incendies et à y survivre.',
        tags: ['Préparation', 'Communauté'],
      },
    },
  },
  coastalRisks: {
    intro:
      "L'élévation du niveau de la mer, les ondes de tempête et l'érosion côtière convergent sur les littoraux bas de l'Europe. Ces cas d'adaptation couvrent la réduction de l'exposition à l'érosion, le renforcement des défenses côtières et la planification des zones où le repli est le choix le plus résilient à long terme.",
    recipes: {
      'reduce-erosion-exposure': {
        title: "Réduire l'exposition à l'érosion côtière",
        goal: 'Limiter le développement et l’exposition des biens dans les zones côtières activement érodées.',
        tags: ['Exposition', 'Occupation des sols'],
      },
      'strengthen-coastal-defences': {
        title: 'Renforcer les défenses côtières',
        goal: "Combiner des mesures d'ingénierie et fondées sur la nature pour réduire l'impact des ondes de tempête.",
        tags: ['Adaptation', 'Défense côtière'],
      },
      'managed-retreat-planning': {
        title: 'Soutenir la planification du repli stratégique et de la relocalisation',
        goal: 'Planifier et soutenir la relocalisation des zones côtières les plus à risque.',
        tags: ['Adaptation', 'Planification'],
      },
    },
  },
  urbanResilience: {
    intro:
      "Les villes concentrent l'exposition à presque tous les aléas climatiques à la fois, chaleur, inondations et pression sur des infrastructures qui ne sont pas conçues pour les extrêmes actuels. Ces cas d'adaptation adoptent une approche transversale : végétaliser le tissu urbain, renforcer les infrastructures critiques et gouverner le risque entre des services qui travaillent trop souvent isolément.",
    recipes: {
      'urban-green-infrastructure': {
        title: 'Développer les infrastructures vertes urbaines',
        goal: 'Développer les infrastructures vertes pour offrir à la fois rafraîchissement, drainage et agrément.',
        tags: ['Adaptation', 'Végétalisation urbaine'],
      },
      'critical-infrastructure-resilience': {
        title: 'Renforcer la résilience des infrastructures critiques',
        goal: "Renforcer les réseaux d'électricité, d'eau et de transport face au stress climatique combiné.",
        tags: ['Adaptation', 'Infrastructure'],
      },
      'integrated-urban-risk-governance': {
        title: 'Améliorer la gouvernance intégrée du risque urbain',
        goal: 'Coordonner la gestion du risque climatique entre les services et agences de la ville.',
        tags: ['Gouvernance', 'Préparation'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Personnes en zone à haut risque d’inondation',
    baselineNote: 'Bassin du delta de l’Èbre, 2024',
    intro:
      "L'exposition aux inondations dans le bassin du delta de l'Èbre a augmenté au cours de la dernière décennie, l'urbanisation ayant gagné la plaine inondable plus vite que les ouvrages de protection. Environ un résident sur six vit désormais dans une zone présentant une probabilité d'inondation d'au moins une fois tous les 100 ans.",
    ingredients: {
      hazard: [
        { name: 'Précipitations extrêmes', why: 'Détermine la fréquence à laquelle les pluies dépassent la capacité de drainage et du cours d’eau.' },
        { name: 'Fréquence des inondations', why: 'Suit la fréquence à laquelle le seuil centennal est désormais franchi.' },
      ],
      exposure: [
        { name: 'Population exposée', why: 'Comptabilise les résidents situés dans les zones inondables modélisées.' },
        { name: 'Biens exposés', why: 'Évalue les bâtiments et infrastructures situés dans ces mêmes zones.' },
      ],
      vulnerability: [
        { name: 'Population vulnérable', why: 'Signale les résidents ayant une capacité réduite à évacuer ou à se rétablir.' },
        { name: 'Facteurs socio-économiques', why: 'Explique pourquoi une même inondation touche plus durement certains foyers.' },
      ],
      adaptation: [
        { name: 'Population protégée', why: 'Comptabilise les résidents derrière des ouvrages de protection fonctionnels.' },
        { name: 'Couverture de la protection contre les inondations', why: 'Part de la zone exposée disposant d’une protection technique ou fondée sur la nature.' },
      ],
    },
    actions: [
      { name: 'Réforme du zonage de la plaine inondable', type: 'Politique publique' },
      { name: 'Rachat de 340 biens à haut risque', type: 'Occupation des sols' },
      { name: 'Restauration de la plaine inondable, Bas-Èbre', type: 'Solution fondée sur la nature' },
      { name: 'Dispositif d’incitation à la relocalisation', type: 'Politique publique' },
    ],
    results: [
      { label: 'Population exposée' },
      { label: 'Biens exposés (relatif)' },
      { label: 'Population protégée' },
    ],
    insight: {
      text: 'L’exposition a diminué le plus rapidement dans les deux communes ayant combiné réforme du zonage et rachats, plutôt que de s’appuyer uniquement sur les incitations à la relocalisation. Le projet de restauration du Bas-Èbre explique environ un tiers de cette baisse.',
      uncertainty:
        'Les estimations d’exposition reposent sur une mise à jour 2024 du registre des bâtiments ; les chiffres antérieurs à 2021 sont modélisés à partir de données cadastrales plus anciennes et comportent une incertitude plus large.',
    },
    related: [
      { action: 'Rachat et reconnexion de la plaine inondable', outcomeLabel: 'Population exposée' },
      { action: 'Réforme du zonage seule', outcomeLabel: 'Population exposée' },
      { action: 'Rachat et recul de digue', outcomeLabel: 'Biens exposés' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Population couverte par les alertes inondation',
    baselineNote: 'Bassin de la Loire, 2024',
    intro:
      'Les délais d’alerte dans le bassin de la Loire ont historiquement été trop courts pour les foyers sans plan d’évacuation personnel. Une modernisation régionale de l’alerte précoce est en cours de déploiement dans un bassin où des crues éclair peuvent se former en moins de six heures.',
    ingredients: {
      hazard: [
        { name: 'Fréquence des crues éclair', why: 'Ces événements soudains sont précisément ce pour quoi l’alerte précoce doit gagner du temps.' },
        { name: 'Vitesse de montée du niveau de la rivière', why: 'Le signal physique qui déclenche une alerte avant le pic de crue.' },
      ],
      exposure: [
        { name: 'Population du bassin d’alerte', why: 'Détermine combien de résidents une alerte plus rapide pourrait atteindre.' },
        { name: 'Foyers sans plan d’inondation personnel', why: 'Une alerte n’est utile que si elle est suivie d’une action déjà répétée.' },
      ],
      vulnerability: [
        { name: 'Résidents sans inscription à l’alerte mobile', why: 'Le principal canal désormais utilisé pour délivrer une alerte à temps.' },
        { name: 'Foyers à mobilité réduite', why: 'L’évacuation prend plus de temps, ces foyers doivent donc être alertés en premier.' },
      ],
      adaptation: [
        { name: 'Population couverte par les alertes inondation', why: 'Suit la portée du système d’alerte précoce lui-même.' },
        { name: 'Foyers ayant un plan d’inondation répété', why: 'Mesure si la couverture se traduit réellement en préparation.' },
      ],
    },
    actions: [
      { name: 'Modernisation du réseau de stations de mesure', type: 'Surveillance' },
      { name: 'Campagne d’inscription aux alertes mobiles', type: 'Alerte précoce' },
      { name: 'Sensibilisation des foyers au plan d’inondation', type: 'Préparation' },
    ],
    results: [
      { label: 'Population couverte par les alertes' },
      { label: 'Foyers avec un plan d’inondation' },
      { label: 'Délai d’alerte moyen' },
    ],
    insight: {
      text: 'Les foyers inscrits aux alertes mobiles étaient environ trois fois plus susceptibles de compléter aussi un plan d’inondation ; les deux mesures se sont renforcées mutuellement plutôt que d’être adoptées indépendamment.',
      uncertainty:
        'Les délais d’alerte proviennent des journaux du système de mesure à alerte ; le temps de réaction réel des foyers n’a pas été testé indépendamment sur le terrain.',
    },
    related: [
      { action: 'Réseau de stations + alertes mobiles', outcomeLabel: 'Couverture des alertes' },
      { action: 'Sensibilisation des foyers seule', outcomeLabel: 'Foyers avec un plan' },
      { action: 'Stations + sensibilisation combinées', outcomeLabel: 'Délai d’alerte' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Plaine inondable en restauration active',
    baselineNote: 'Basses terres de Vénétie, 2024',
    intro:
      "Des décennies de construction de digues ont déconnecté une grande partie des basses terres de Vénétie de leur plaine inondable historique, supprimant un stockage naturel de l'eau qui amortissait autrefois les pics de crue avant qu'ils n'atteignent les zones urbaines en aval.",
    ingredients: {
      hazard: [
        { name: 'Débit de pointe du cours d’eau', why: 'Le débit que digues et plaines inondables doivent ensemble pouvoir absorber.' },
        { name: 'Fréquence des inondations', why: 'Des pics plus fréquents réduisent le temps disponible entre restauration et bénéfice.' },
      ],
      exposure: [
        { name: 'Population exposée en aval', why: 'La population que la restauration en amont est en définitive censée protéger.' },
        { name: 'Surface de plaine inondable historique déconnectée', why: 'Détermine l’ampleur de la capacité de stockage encore restaurable.' },
      ],
      vulnerability: [
        { name: 'Âge et état des digues', why: 'Les digues plus anciennes et dégradées sont moins fiables lors d’un événement extrême.' },
        { name: 'Perte de zone humide tampon', why: 'Explique pourquoi les pics de crue atteignent désormais l’aval plus vite qu’auparavant.' },
      ],
      adaptation: [
        { name: 'Plaine inondable reconnectée', why: 'Mesure directe de la capacité de stockage naturel restaurée.' },
        { name: 'Atténuation du débit de pointe', why: 'Le résultat que la restauration est réellement censée produire en aval.' },
      ],
    },
    actions: [
      { name: 'Recul de digue, affluent du Haut-Adige', type: 'Solution fondée sur la nature' },
      { name: 'Projet pilote de reconnexion de zone humide', type: 'Solution fondée sur la nature' },
      { name: 'Acquisition foncière en plaine inondable', type: 'Occupation des sols' },
    ],
    results: [
      { label: 'Plaine inondable reconnectée' },
      { label: 'Atténuation du débit de pointe' },
      { label: 'Dommages d’inondation en aval (relatif)' },
    ],
    insight: {
      text: 'L’atténuation du débit de pointe n’est devenue mesurable qu’après la mise en service du deuxième site de restauration ; un seul tronçon reconnecté ne suffisait pas à produire un effet visible en aval.',
      uncertainty:
        'L’atténuation est modélisée à partir d’une simulation hydraulique validée sur deux événements jaugés ; elle n’a pas encore été testée face à une crue très extrême.',
    },
    related: [
      { action: 'Restauration de la plaine inondable', outcomeLabel: 'Population exposée' },
      { action: 'Reconnexion de zone humide', outcomeLabel: 'Atténuation du débit de pointe' },
      { action: 'Rachat de plaine inondable géré', outcomeLabel: 'Plaine inondable reconnectée' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Réseau de drainage au-delà de sa capacité de conception',
    baselineNote: 'Centres urbains de Wallonie, 2024',
    intro:
      "Les réseaux d'eaux pluviales des centres urbains les plus anciens de Wallonie ont été conçus pour une intensité de pluie que des orages d'été courts et intenses dépassent désormais régulièrement, provoquant des inondations de surface même là où les niveaux des cours d'eau restent bien en deçà des berges.",
    ingredients: {
      hazard: [
        { name: 'Intensité des pluies de courte durée', why: 'L’aléa précis pour lequel la capacité de drainage urbain est dimensionnée.' },
        { name: 'Fréquence des débordements de réseau unitaire', why: 'Un signe direct que la capacité actuelle du réseau est dépassée.' },
      ],
      exposure: [
        { name: 'Population en zone d’inondation de surface', why: 'Résidents à risque même là où les cartes de crue fluviale n’indiquent aucune exposition.' },
        { name: 'Infrastructures souterraines exposées', why: 'Actifs de transport et de réseaux vulnérables spécifiquement aux inondations de surface.' },
      ],
      vulnerability: [
        { name: 'Tronçons de réseau au-delà de leur capacité', why: 'Identifie précisément où les mises à niveau sont les plus urgentes.' },
        { name: 'Part de surfaces imperméables', why: 'Détermine la quantité de pluie qui atteint effectivement le réseau de drainage.' },
      ],
      adaptation: [
        { name: 'Longueur de réseau modernisé', why: 'Suit l’extension directe de la capacité du réseau de drainage.' },
        { name: 'Couverture des dispositifs de gestion durable des eaux pluviales', why: 'Mesure la voie complémentaire, fondée sur la nature, vers le même résultat.' },
      ],
    },
    actions: [
      { name: 'Mise à niveau de la capacité du réseau d’égouts', type: 'Infrastructure' },
      { name: 'Rénovation en gestion durable des eaux pluviales', type: 'Solution fondée sur la nature' },
      { name: 'Surveillance du réseau en temps réel', type: 'Surveillance' },
    ],
    results: [
      { label: 'Réseau au-delà de sa capacité de conception' },
      { label: 'Couverture des dispositifs durables' },
      { label: 'Incidents d’inondation de surface par an' },
    ],
    insight: {
      text: 'La réduction des incidents a été la plus nette dans les bassins ayant combiné une mise à niveau de capacité avec des rénovations durables ; les mises à niveau de capacité seules ont ralenti la hausse des incidents sans encore l’inverser.',
      uncertainty: 'Les décomptes d’incidents proviennent des signalements municipaux, qui sous-estiment probablement les inondations de surface mineures et non signalées.',
    },
    related: [
      { action: 'Programme de rénovation durable', outcomeLabel: 'Incidents d’inondation de surface' },
      { action: 'Mise à niveau de la capacité du réseau', outcomeLabel: 'Réseau au-delà de sa capacité' },
      { action: 'Mise à niveau combinée', outcomeLabel: 'Incidents d’inondation de surface' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Jours au-dessus de 35°C par an',
    baselineNote: 'Agglomération d’Athènes, moyenne 2015-2024',
    intro:
      'Le nombre de jours de chaleur estivale au-dessus de 35°C a presque doublé dans le bassin de l’Attique depuis les années 1990, concentré dans les quartiers ayant le moins de couvert arboré et le plus de surfaces bétonnées.',
    ingredients: {
      hazard: [
        { name: 'Fréquence des vagues de chaleur', why: 'Comptabilise les épisodes de chaleur consécutifs au-delà du seuil local.' },
        { name: 'Anomalie de température maximale', why: 'Mesure à quel point les extrêmes de chaleur s’écartent désormais de la référence historique.' },
      ],
      exposure: [
        { name: 'Population en îlot de chaleur urbain', why: 'Identifie les résidents des quartiers bâtis les plus chauds.' },
        { name: 'Travailleurs extérieurs exposés', why: 'Signale une exposition professionnelle à la chaleur, un risque distinct.' },
      ],
      vulnerability: [
        { name: 'Part de population âgée', why: 'L’âge est le plus fort prédicteur du risque de mortalité liée à la chaleur.' },
        { name: 'Espaces verts par habitant', why: 'Un faible couvert arboré et peu de parcs suppriment le principal rafraîchissement passif d’un quartier.' },
      ],
      adaptation: [
        { name: 'Couverture de canopée arborée', why: 'Suit l’intervention de rafraîchissement urbain la plus efficace.' },
        { name: 'Couverture de toitures/chaussées froides', why: 'Mesure l’adoption des rénovations à surfaces réfléchissantes.' },
      ],
    },
    actions: [
      { name: 'Programme de plantation d’arbres en ville', type: 'Solution fondée sur la nature' },
      { name: 'Projet pilote de chaussées froides, 6 quartiers', type: 'Infrastructure' },
      { name: 'Dispositif de subvention des toitures végétalisées', type: 'Politique publique' },
      { name: 'Réseau de micro-parcs de poche', type: 'Solution fondée sur la nature' },
    ],
    results: [
      { label: 'Température de surface, quartiers les plus chauds' },
      { label: 'Couverture de canopée arborée' },
      { label: 'Population en îlot de chaleur sévère' },
    ],
    insight: {
      text: 'Les quartiers combinant plantation d’arbres et chaussées froides ont connu environ deux fois la baisse de température de surface obtenue avec la plantation d’arbres seule. Les gains se concentrent une fois que la canopée atteint un seuil de maturité, généralement après le deuxième été.',
      uncertainty:
        'La température de surface est dérivée d’imagerie thermique satellite à 100 m de résolution ; les moyennes par quartier peuvent masquer des variations d’un pâté de maisons à l’autre.',
    },
    related: [
      { action: 'Projet pilote de chaussées froides', outcomeLabel: 'Température de surface' },
      { action: 'Plantation d’arbres seule', outcomeLabel: 'Couverture de canopée arborée' },
      { action: 'Toitures vertes et micro-parcs', outcomeLabel: 'Population en îlot de chaleur' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Appels d’urgence liés à la chaleur par vague',
    baselineNote: 'Région des Pouilles, moyenne 2022-2024',
    intro:
      'Les hospitalisations liées à la chaleur dans les Pouilles augmentent fortement lors des vagues de chaleur de plusieurs jours, concentrées chez les résidents de plus de 75 ans vivant seuls.',
    ingredients: {
      hazard: [
        { name: 'Durée des vagues de chaleur', why: 'Le risque sanitaire s’accumule à chaque jour chaud consécutif supplémentaire.' },
        { name: 'Température minimale nocturne', why: 'L’absence de rafraîchissement nocturne est un facteur de mortalité plus fort que les pics diurnes.' },
      ],
      exposure: [
        { name: 'Population sans climatisation au domicile', why: 'Les foyers sans climatisation subissent pleinement une vague de chaleur en intérieur.' },
        { name: 'Résidents vivant seuls, 75 ans et plus', why: 'L’isolement retarde la détection des urgences médicales liées à la chaleur.' },
      ],
      vulnerability: [
        { name: 'Prévalence des maladies chroniques', why: 'Les pathologies cardiovasculaires et respiratoires augmentent fortement le risque de mortalité liée à la chaleur.' },
        { name: 'Accès aux centres de rafraîchissement', why: 'La distance à parcourir détermine si les résidents à risque peuvent atteindre un lieu de répit.' },
      ],
      adaptation: [
        { name: 'Population couverte par les alertes canicule', why: 'Mesure la portée du système d’alerte précoce.' },
        { name: 'Résidents vulnérables inscrits', why: 'Suit l’inscription au registre de suivi qui déclenche les visites de contrôle.' },
      ],
    },
    actions: [
      { name: 'Système régional d’alerte santé-canicule', type: 'Alerte précoce' },
      { name: 'Registre des résidents vulnérables et visites', type: 'Service social' },
      { name: 'Extension du réseau de centres de rafraîchissement', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Appels d’urgence liés à la chaleur' },
      { label: 'Résidents vulnérables inscrits' },
      { label: 'Fréquentation des centres de rafraîchissement' },
    ],
    insight: {
      text: 'Les appels d’urgence ont le plus chuté dans les quartiers où le registre de visites a été lancé avant l’ouverture du premier centre de rafraîchissement ; l’accompagnement semble compter autant que l’infrastructure physique.',
      uncertainty: 'Les données d’appels d’urgence sont un indicateur indirect de la morbidité liée à la chaleur ; elles sous-estiment les résidents qui n’appellent pas à l’aide.',
    },
    related: [
      { action: 'Registre et visites de contrôle', outcomeLabel: 'Appels d’urgence' },
      { action: 'Extension des centres de rafraîchissement', outcomeLabel: 'Fréquentation des centres' },
      { action: 'Système d’alerte seul', outcomeLabel: 'Couverture des alertes' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Logements dépassant 30°C en intérieur les jours de pointe',
    baselineNote: 'Parc de logements antérieur à 1990, Andalousie',
    intro:
      "Une grande partie du parc de logements andalou est antérieure aux normes thermiques du bâtiment. Les jours de forte chaleur, les températures intérieures des bâtiments anciens dépassent régulièrement les niveaux considérés comme sûrs pour les résidents âgés.",
    ingredients: {
      hazard: [
        { name: 'Température intérieure de pointe', why: 'L’exposition qui atteint réellement les résidents, distincte des relevés extérieurs.' },
        { name: 'Fréquence des vagues de chaleur', why: 'Des événements plus fréquents laissent moins de temps aux mesures de rénovation pour être rentabilisées.' },
      ],
      exposure: [
        { name: 'Logements antérieurs à 1990', why: 'Identifie le parc bâti construit avant l’existence de normes thermiques.' },
        { name: 'Foyers sans isolation', why: 'Indicateur direct du besoin de rénovation.' },
      ],
      vulnerability: [
        { name: 'Part de propriétaires à faibles revenus', why: 'Le coût de la rénovation est le principal frein pour les foyers les plus exposés.' },
        { name: 'Logements au dernier étage ou mal ventilés', why: 'La position dans le bâtiment aggrave le risque thermique indépendamment du revenu.' },
      ],
      adaptation: [
        { name: 'Logements rénovés', why: 'Suit l’adoption des rénovations d’isolation, d’ombrage et de ventilation.' },
        { name: 'Bâtiments conformes à la nouvelle norme thermique', why: 'Mesure la conformité à la norme régionale de construction révisée.' },
      ],
    },
    actions: [
      { name: 'Subvention régionale à la rénovation', type: 'Politique publique' },
      { name: 'Nouvelle norme thermique du bâtiment', type: 'Réglementation' },
      { name: 'Projet pilote de rénovation d’ombrage extérieur', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Logements dépassant 30°C en intérieur' },
      { label: 'Logements rénovés' },
      { label: 'Bâtiments conformes à la nouvelle norme' },
    ],
    insight: {
      text: 'Le recours à la subvention s’est concentré chez les propriétaires déjà proches du seuil de revenu ; les foyers les plus modestes, souvent locataires, en ont le moins bénéficié jusqu’à présent.',
      uncertainty:
        'Les données de température intérieure proviennent d’un panel de 1 200 logements équipés de capteurs, non de l’ensemble du parc, et ne se généralisent pas nécessairement aux logements ruraux.',
    },
    related: [
      { action: 'Subvention à la rénovation', outcomeLabel: 'Logements rénovés' },
      { action: 'Projet pilote de rénovation d’ombrage', outcomeLabel: 'Température intérieure de pointe' },
      { action: 'Nouvelle norme du bâtiment', outcomeLabel: 'Bâtiments conformes' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Taux de perte du réseau d’eau',
    baselineNote: 'Régie régionale de Thessalie, 2023',
    intro:
      'Près d’un tiers de l’eau traitée dans le réseau de distribution de Thessalie est perdue avant d’atteindre les usagers, alors même que la demande augmente fortement les années de sécheresse quand le niveau des réservoirs baisse.',
    ingredients: {
      hazard: [
        { name: 'Indice de précipitation standardisé', why: 'Mesure standard de l’écart des précipitations par rapport à la normale.' },
        { name: 'Niveau de stockage des réservoirs', why: 'Indicateur direct de la marge restante avant restrictions d’usage.' },
      ],
      exposure: [
        { name: 'Population sous restriction d’usage', why: 'Comptabilise les résidents soumis à des restrictions actives.' },
        { name: 'Demande municipale', why: 'Définit la base que les mesures d’efficacité visent à réduire.' },
      ],
      vulnerability: [
        { name: 'Communes à source unique', why: 'Les communes sans source de secours n’ont aucune marge si la source principale défaille.' },
        { name: 'Âge du réseau', why: 'Les réseaux de canalisations plus anciens perdent davantage d’eau par fuite.' },
      ],
      adaptation: [
        { name: 'Taux de perte du réseau', why: 'Suit l’eau non facturée perdue par fuite avant d’atteindre un robinet.' },
        { name: 'Couverture des compteurs intelligents', why: 'Permet la détection des fuites et une tarification liée à la demande.' },
      ],
    },
    actions: [
      { name: 'Détection de fuites et remplacement de canalisations', type: 'Infrastructure' },
      { name: 'Déploiement de compteurs intelligents', type: 'Infrastructure' },
      { name: 'Tarification progressive en période de sécheresse', type: 'Politique publique' },
    ],
    results: [
      { label: 'Taux de perte du réseau' },
      { label: 'Couverture des compteurs intelligents' },
      { label: 'Demande en pointe saisonnière' },
    ],
    insight: {
      text: 'La réduction des pertes a devancé la réduction de la demande ; le remplacement de canalisations a donné des résultats plus rapides que la réforme tarifaire, encore dans sa première saison complète.',
      uncertainty: 'Les chiffres de demande ne sont pas corrigés des variations météorologiques ; une partie de la baisse peut refléter une année 2023 plus clémente plutôt que la seule réforme tarifaire.',
    },
    related: [
      { action: 'Déploiement de compteurs intelligents', outcomeLabel: 'Taux de perte du réseau' },
      { action: 'Remplacement de canalisations seul', outcomeLabel: 'Taux de perte du réseau' },
      { action: 'Tarification progressive en sécheresse', outcomeLabel: 'Demande en pointe saisonnière' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Surface irriguée en irrigation déficitaire',
    baselineNote: 'Alentejo, saison de culture 2024',
    intro:
      'Les exploitations de l’Alentejo dépendent fortement de l’irrigation par réservoirs tombés sous 40 % de leur capacité trois des cinq dernières années, imposant une irrigation déficitaire sur une part croissante des terres cultivées.',
    ingredients: {
      hazard: [
        { name: 'Mois secs consécutifs', why: 'Le stress hydrique agricole s’accumule avec la durée, pas seulement avec le déficit de pluie.' },
        { name: 'Déficit d’humidité du sol', why: 'Plus directement lié au stress des cultures que le seul déficit de pluie.' },
      ],
      exposure: [
        { name: 'Surface de terres irriguées', why: 'Définit la surface à risque en cas de restriction d’allocation d’eau.' },
        { name: 'Exploitations dépendant d’une source unique', why: 'Concentre le risque lorsque cette source est restreinte.' },
      ],
      vulnerability: [
        { name: 'Part de petites exploitations', why: 'Les petites exploitations ont moins de capital à investir dans des mesures d’efficacité.' },
        { name: 'Part de cultures gourmandes en eau', why: 'La composition des cultures détermine l’exposition de la production aux réductions d’allocation.' },
      ],
      adaptation: [
        { name: 'Couverture en irrigation goutte-à-goutte', why: 'Le principal levier pour réduire la demande en eau agricole sans réduire le rendement.' },
        { name: 'Adoption de variétés résistantes à la sécheresse', why: 'Réduit directement la sensibilité du rendement au stress hydrique.' },
      ],
    },
    actions: [
      { name: 'Subventions à la conversion en goutte-à-goutte', type: 'Politique publique' },
      { name: 'Essais de variétés résistantes à la sécheresse', type: 'Agriculture' },
      { name: 'Réseau de capteurs d’humidité du sol', type: 'Surveillance' },
    ],
    results: [
      { label: 'Consommation d’eau par hectare' },
      { label: 'Couverture en irrigation goutte-à-goutte' },
      { label: 'Variabilité du rendement, années de sécheresse' },
    ],
    insight: {
      text: 'Les exploitations passées au goutte-à-goutte avant d’adopter des variétés résistantes à la sécheresse ont enregistré les plus fortes économies d’eau combinées ; les deux mesures semblent se renforcer plutôt que se substituer.',
      uncertainty: 'La variabilité du rendement est estimée sur un échantillon de 280 exploitations inscrites au dispositif de subvention, qui peut ne pas représenter les exploitations non participantes.',
    },
    related: [
      { action: 'Conversion en irrigation goutte-à-goutte', outcomeLabel: 'Consommation d’eau par hectare' },
      { action: 'Variétés résistantes à la sécheresse', outcomeLabel: 'Variabilité du rendement' },
      { action: 'Suivi de l’humidité du sol', outcomeLabel: 'Consommation d’eau par hectare' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Eaux usées traitées réutilisées',
    baselineNote: 'Région de Murcie, 2024, principalement pour l’irrigation',
    intro:
      'Murcie réutilise déjà plus d’eaux usées traitées que la majeure partie de l’Europe, mais la capacité de réutilisation a atteint un plateau, la demande augmentant plus vite que les stations de traitement ne peuvent s’étendre.',
    ingredients: {
      hazard: [
        { name: 'Déficit pluriannuel de précipitations', why: 'Détermine la pression exercée sur les sources non conventionnelles.' },
        { name: 'Tendance des apports aux réservoirs', why: 'Une tendance à la baisse signale que la réutilisation devra couvrir une part croissante de la demande.' },
      ],
      exposure: [
        { name: 'Demande couverte par l’eau réutilisée', why: 'Montre à quel point l’approvisionnement actuel dépend déjà de la réutilisation.' },
        { name: 'Usagers agricoles sous eau réutilisée', why: 'Concentration de la dépendance chez les usagers de l’irrigation.' },
      ],
      vulnerability: [
        { name: 'Marge de capacité des stations de traitement', why: 'Une marge mince signifie que la capacité de réutilisation ne peut absorber une nouvelle hausse de la demande.' },
        { name: 'Exposition au coût du dessalement', why: 'La principale source de secours est aussi la plus coûteuse et énergivore.' },
      ],
      adaptation: [
        { name: 'Eaux usées traitées réutilisées', why: 'Mesure directe de l’approvisionnement non conventionnel qui remplace la demande en eau douce.' },
        { name: 'Capacité de l’infrastructure de réutilisation', why: 'Suit si la capacité de traitement suit le rythme de la demande.' },
      ],
    },
    actions: [
      { name: 'Extension de la station de traitement tertiaire', type: 'Infrastructure' },
      { name: 'Réseau de distribution d’eau réutilisée', type: 'Infrastructure' },
      { name: 'Incitation à la réutilisation agricole', type: 'Politique publique' },
    ],
    results: [
      { label: 'Eaux usées traitées réutilisées' },
      { label: 'Demande en eau douce compensée' },
      { label: 'Marge de capacité de traitement' },
    ],
    insight: {
      text: 'Les volumes réutilisés continuent d’augmenter, mais la marge de capacité qui se réduit est le point à surveiller ; sans nouvelle extension des stations, la croissance de la réutilisation devrait plafonner d’ici deux à trois saisons.',
      uncertainty: 'La marge de capacité est modélisée à partir de chiffres déclarés par les opérateurs et n’a pas été auditée de façon indépendante depuis 2023.',
    },
    related: [
      { action: 'Extension du réseau de réutilisation', outcomeLabel: 'Eaux usées réutilisées' },
      { action: 'Extension de la station de traitement', outcomeLabel: 'Marge de capacité' },
      { action: 'Incitation à la réutilisation agricole', outcomeLabel: 'Demande en eau douce compensée' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Terres cultivées en monoculture continue',
    baselineNote: 'Basses terres de Vénétie, 2024',
    intro:
      'Près de la moitié des terres cultivées des basses terres de Vénétie restent en rotation continue de maïs, un système de plus en plus exposé au stress thermique et au stress hydrique estival la même année.',
    ingredients: {
      hazard: [
        { name: 'Jours de stress thermique en saison de culture', why: 'Cause directement des pertes de rendement pour les cultures sensibles à la chaleur.' },
        { name: 'Déficit de précipitations estivales', why: 'Aggrave le stress thermique durant la même fenêtre de croissance critique.' },
      ],
      exposure: [
        { name: 'Surface en rotation monoculture', why: 'Un choix de culture concentré concentre le risque climatique.' },
        { name: 'Revenu agricole dépendant d’une seule culture', why: 'L’exposition financière reflète l’exposition agronomique.' },
      ],
      vulnerability: [
        { name: 'Part de petites exploitations', why: 'Les petites exploitations ont moins de capacité à absorber le coût d’une transition vers la diversification.' },
        { name: 'Accès à des débouchés pour d’autres cultures', why: 'La diversification n’est rentable que s’il existe un acheteur pour la nouvelle culture.' },
      ],
      adaptation: [
        { name: 'Surface en rotation diversifiée', why: 'Suit l’adoption de la pratique d’adaptation centrale.' },
        { name: 'Exploitations avec une culture de revenu secondaire', why: 'Mesure plus directe de la réduction de risque réalisée que la seule surface.' },
      ],
    },
    actions: [
      { name: 'Service de conseil à la diversification', type: 'Vulgarisation' },
      { name: 'Développement de débouchés pour d’autres cultures', type: 'Marché' },
      { name: 'Subventions de transition à la diversification', type: 'Politique publique' },
    ],
    results: [
      { label: 'Surface en rotation diversifiée' },
      { label: 'Exploitations avec une culture de revenu secondaire' },
      { label: 'Perte de rendement en années de stress thermique' },
    ],
    insight: {
      text: 'Les exploitations diversifiées avec un accompagnement-conseil ont connu environ deux fois le gain de stabilité de rendement des exploitations n’ayant reçu que des subventions ; l’accès au conseil agronomique semble compter plus que le montant de la subvention.',
      uncertainty: 'Les chiffres de perte de rendement comparent un petit panel d’exploitations diversifiées aux moyennes régionales, sans groupe témoin apparié.',
    },
    related: [
      { action: 'Service de conseil seul', outcomeLabel: 'Surface en rotation diversifiée' },
      { action: 'Développement de débouchés', outcomeLabel: 'Culture de revenu secondaire' },
      { action: 'Subventions de transition', outcomeLabel: 'Perte de rendement, années de stress thermique' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Terres cultivées avec cultures de couverture',
    baselineNote: 'Wallonie, 2024',
    intro:
      "La matière organique des sols a décliné sur une grande partie des terres arables de Wallonie ces dernières décennies, réduisant la capacité du sol à retenir l'eau tant en période sèche que lors de fortes pluies.",
    ingredients: {
      hazard: [
        { name: 'Indice d’intensité des précipitations', why: 'Détermine la quantité d’eau que le sol doit absorber dans une courte fenêtre.' },
        { name: 'Jours secs consécutifs', why: 'Définit le volet sécheresse du défi de rétention hydrique des sols.' },
      ],
      exposure: [
        { name: 'Terres cultivées à structure de sol dégradée', why: 'Identifie les terres les moins capables d’amortir l’un ou l’autre extrême.' },
        { name: 'Pentes cultivées sensibles à l’érosion', why: 'Aggrave la perte de rétention d’eau par la perte de terre arable.' },
      ],
      vulnerability: [
        { name: 'Matière organique du sol, exploitations les plus fragiles', why: 'Les exploitations partant des sols les plus pauvres voient le risque s’accumuler le plus vite.' },
        { name: 'Part de travail du sol continu', why: 'La pratique de labour est le principal moteur de la dégradation continue du sol.' },
      ],
      adaptation: [
        { name: 'Couverture en cultures de couverture', why: 'Suit la pratique la plus directement liée à la reconstitution de la capacité de rétention d’eau du sol.' },
        { name: 'Surface en travail réduit ou sans labour', why: 'Mesure l’adoption de la pratique de travail du sol complémentaire.' },
      ],
    },
    actions: [
      { name: 'Subvention aux cultures de couverture', type: 'Politique publique' },
      { name: 'Soutien à la transition vers le sans-labour', type: 'Politique publique' },
      { name: 'Réseau de surveillance des sols', type: 'Surveillance' },
    ],
    results: [
      { label: 'Terres cultivées avec cultures de couverture' },
      { label: 'Matière organique du sol, exploitations suivies' },
      { label: 'Ruissellement après fortes pluies' },
    ],
    insight: {
      text: 'La réduction du ruissellement n’est devenue mesurable qu’à la troisième saison après l’adoption des cultures de couverture, une fois la matière organique visiblement reconstituée ; le bénéfice suit le changement de pratique avec environ deux ans de retard.',
      uncertainty: 'La matière organique du sol est échantillonnée chaque année sur un sous-ensemble de suivi de 400 exploitations ; les moyennes régionales sont extrapolées à partir de cet échantillon.',
    },
    related: [
      { action: 'Subvention aux cultures de couverture', outcomeLabel: 'Couverture en cultures de couverture' },
      { action: 'Transition vers le sans-labour', outcomeLabel: 'Ruissellement après fortes pluies' },
      { action: 'Réseau de surveillance des sols', outcomeLabel: 'Matière organique du sol' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Exploitations couvertes par une assurance indexée sur le climat',
    baselineNote: 'Pouilles, 2024',
    intro:
      'Le taux de souscription à l’assurance récolte indexée sur le climat dans les Pouilles reste faible au regard de l’exposition croissante à la fois à la sécheresse et aux gelées tardives, laissant de nombreuses exploitations financièrement exposées à une seule mauvaise saison.',
    ingredients: {
      hazard: [
        { name: 'Fiabilité des prévisions saisonnières', why: 'Détermine le délai d’anticipation que l’alerte précoce peut réellement offrir.' },
        { name: 'Fréquence des épisodes combinés chaleur-sécheresse', why: 'La combinaison de risques précise pour laquelle les produits d’assurance sont tarifés.' },
      ],
      exposure: [
        { name: 'Surface cultivée non assurée', why: 'Mesure directe de l’exposition financière à une mauvaise saison.' },
        { name: 'Exploitations sans abonnement aux prévisions', why: 'Identifie les exploitations en dehors du circuit d’information d’alerte précoce.' },
      ],
      vulnerability: [
        { name: 'Ratio dette/revenu des exploitations', why: 'Détermine à quel point une seule mauvaise saison peut menacer la viabilité de l’exploitation.' },
        { name: 'Part de petites exploitations', why: 'Les petites exploitations sont généralement les moins en mesure de s’auto-assurer par l’épargne.' },
      ],
      adaptation: [
        { name: 'Souscription à l’assurance', why: 'Suit l’adoption du principal instrument de résilience financière.' },
        { name: 'Abonnés aux prévisions saisonnières', why: 'Mesure la portée du service de conseil d’alerte précoce.' },
      ],
    },
    actions: [
      { name: 'Subvention à l’assurance indexée sur le climat', type: 'Politique publique' },
      { name: 'Service de conseil en prévisions saisonnières', type: 'Alerte précoce' },
      { name: 'Programme de sensibilisation des coopératives', type: 'Vulgarisation' },
    ],
    results: [
      { label: 'Souscription à l’assurance' },
      { label: 'Abonnés aux prévisions' },
      { label: 'Surface cultivée non assurée' },
    ],
    insight: {
      text: 'La souscription a progressé le plus vite grâce à la sensibilisation des coopératives plutôt qu’à la seule subvention ; les agriculteurs étaient plus enclins à souscrire après avoir entendu un pair ayant obtenu une indemnisation.',
      uncertainty: 'Les chiffres de souscription sont autodéclarés par les assureurs ; les comparaisons interrégionales doivent être considérées comme indicatives plutôt que précises.',
    },
    related: [
      { action: 'Service de conseil en prévisions', outcomeLabel: 'Abonnés aux prévisions' },
      { action: 'Sensibilisation des coopératives', outcomeLabel: 'Souscription à l’assurance' },
      { action: 'Subvention à l’assurance seule', outcomeLabel: 'Souscription à l’assurance' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Surface forestière à forte charge combustible',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      "Des décennies de recul du pâturage et de la gestion forestière ont laissé de vastes zones forestières en Provence avec des charges combustibles denses et continues, permettant aux incendies de se propager plus vite et de brûler plus fort.",
    ingredients: {
      hazard: [
        { name: 'Indice météorologique de risque incendie', why: 'Combine température, humidité et vent en une mesure quotidienne standard du danger d’incendie.' },
        { name: 'Teneur en humidité des combustibles', why: 'Le facteur physique direct de la facilité avec laquelle la végétation s’enflamme et propage le feu.' },
      ],
      exposure: [
        { name: 'Surface forestière à l’interface habitat-forêt', why: 'Là où combustible et habitat se chevauchent, les conséquences d’un départ de feu sont les plus lourdes.' },
        { name: 'Surface à forte charge combustible non traitée', why: 'Définit l’ampleur de la tâche de réduction de combustible restant à accomplir.' },
      ],
      vulnerability: [
        { name: 'Taux d’abandon des terres', why: 'Les terres agricoles abandonnées sont un moteur majeur de l’accumulation de combustible.' },
        { name: 'Communautés à accès routier unique', why: 'Des voies d’évacuation limitées aggravent les conséquences d’un incendie rapide.' },
      ],
      adaptation: [
        { name: 'Longueur du réseau de coupures combustibles', why: 'Suit la mesure physique principale pour ralentir la propagation du feu.' },
        { name: 'Surface en brûlage dirigé / pâturage', why: 'Mesure la réduction active de la charge combustible plutôt que les seules coupures passives.' },
      ],
    },
    actions: [
      { name: 'Extension du réseau de coupures combustibles', type: 'Gestion des terres' },
      { name: 'Programme de pâturage dirigé', type: 'Gestion des terres' },
      { name: 'Projet pilote de brûlage dirigé', type: 'Gestion des terres' },
    ],
    results: [
      { label: 'Surface forestière à forte charge combustible' },
      { label: 'Longueur du réseau de coupures combustibles' },
      { label: 'Surface en pâturage dirigé' },
    ],
    insight: {
      text: 'Les coupures combustibles associées au pâturage dirigé ont réduit la charge combustible environ 40 % plus vite que les coupures seules, bien que la croissance de la surface pâturée ait ralenti à mesure que les terres les plus accessibles sont déjà engagées.',
      uncertainty: 'La charge combustible est estimée à partir de relevés LiDAR périodiques réalisés tous les deux ans environ ; l’évolution d’une année sur l’autre est interpolée entre les dates de relevé.',
    },
    related: [
      { action: 'Programme de brûlage dirigé', outcomeLabel: 'Surface à forte charge combustible' },
      { action: 'Extension des coupures combustibles', outcomeLabel: 'Longueur du réseau de coupures' },
      { action: 'Pâturage dirigé', outcomeLabel: 'Surface en pâturage dirigé' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Délai moyen de première intervention',
    baselineNote: 'Zones à haut risque, Andalousie, 2024',
    intro:
      'Le délai moyen d’intervention dans les zones à haut risque a fortement chuté depuis la mise en service d’un réseau de détection par satellite et caméras, mais des lacunes de couverture subsistent dans les zones forestières les plus reculées.',
    ingredients: {
      hazard: [
        { name: 'Indice météorologique de risque incendie', why: 'Les jours à haut danger sont ceux où une détection rapide compte le plus.' },
        { name: 'Densité historique de départs de feu', why: 'Identifie où l’investissement en détection a le meilleur retour attendu.' },
      ],
      exposure: [
        { name: 'Surface forestière hors couverture caméra', why: 'Les lacunes de détection se traduisent directement par une intervention plus lente.' },
        { name: 'Communautés à plus de 20 minutes d’intervention', why: 'Définit la population la plus exposée à une première intervention lente.' },
      ],
      vulnerability: [
        { name: 'Zones à voie d’accès unique', why: 'Ralentit à la fois l’arrivée des équipes de détection et l’évacuation.' },
        { name: 'Zones d’intervention dépendant de volontaires', why: 'La capacité d’intervention est plus faible là où les équipes professionnelles sont plus éloignées.' },
      ],
      adaptation: [
        { name: 'Couverture du réseau de détection', why: 'Suit la part de forêt à haut risque sous surveillance active.' },
        { name: 'Délai moyen de première intervention', why: 'Le résultat que l’investissement en détection est censé améliorer.' },
      ],
    },
    actions: [
      { name: 'Réseau de détection par satellite et caméras', type: 'Surveillance' },
      { name: 'Base d’hélicoptère d’intervention rapide supplémentaire', type: 'Intervention' },
      { name: 'Extension de la formation des équipes volontaires', type: 'Préparation' },
    ],
    results: [
      { label: 'Délai moyen de première intervention' },
      { label: 'Couverture du réseau de détection' },
      { label: 'Surface brûlée par départ de feu' },
    ],
    insight: {
      text: 'La surface brûlée par départ de feu a le plus baissé dans les zones ayant gagné à la fois la couverture caméra et une base d’hélicoptère plus proche ; la détection seule, sans moyen d’intervention plus rapide à proximité, a montré un effet plus faible.',
      uncertainty: 'La surface brûlée par départ de feu est sensible à la variabilité météorologique annuelle ; le lissage pluriannuel réduit ce bruit sans l’éliminer.',
    },
    related: [
      { action: 'Réseau de détection par caméras', outcomeLabel: 'Couverture de détection' },
      { action: 'Ajout d’une base d’hélicoptère', outcomeLabel: 'Délai de première intervention' },
      { action: 'Formation des équipes volontaires', outcomeLabel: 'Surface brûlée par départ de feu' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Logements avec une zone défendable dégagée',
    baselineNote: 'Interface habitat-forêt, Attique',
    intro:
      'La plupart des logements à l’interface habitat-forêt en Attique n’ont toujours pas de zone défendable dégagée, et de nombreuses communautés n’ont jamais répété d’itinéraire d’évacuation.',
    ingredients: {
      hazard: [
        { name: 'Indice météorologique de risque incendie', why: 'Définit la fréquence des conditions auxquelles les communautés doivent être préparées.' },
        { name: 'Distance de projection des brandons', why: 'Détermine à quelle distance du front de feu un logement reste à risque.' },
      ],
      exposure: [
        { name: 'Logements à l’interface habitat-forêt', why: 'La population que ce cas d\'adaptation est spécifiquement conçu pour protéger.' },
        { name: 'Communautés à itinéraire d’évacuation unique', why: 'Concentre les conséquences si cet itinéraire est bloqué.' },
      ],
      vulnerability: [
        { name: 'Foyers sans plan incendie', why: 'L’absence de plan est le plus fort prédicteur d’une évacuation retardée.' },
        { name: 'Résidents âgés ou à mobilité réduite', why: 'Une évacuation plus lente aggrave les conséquences d’un incendie rapide.' },
      ],
      adaptation: [
        { name: 'Conformité de la zone défendable', why: 'La principale mesure au niveau du logement qui réduit le risque d’inflammation par les brandons.' },
        { name: 'Foyers avec un plan d’évacuation répété', why: 'Suit la préparation au niveau communautaire, pas seulement la zone physique.' },
      ],
    },
    actions: [
      { name: 'Programme de subvention et d’inspection de zone défendable', type: 'Politique publique' },
      { name: 'Exercices d’évacuation communautaires', type: 'Préparation' },
      { name: 'Réseau de référents incendie de quartier', type: 'Communauté' },
    ],
    results: [
      { label: 'Conformité de la zone défendable' },
      { label: 'Foyers avec un plan d’évacuation' },
      { label: 'Structures perdues par événement' },
    ],
    insight: {
      text: 'Les quartiers dotés d’un référent incendie actif ont enregistré des taux de conformité environ 50 % plus élevés que ceux ne s’appuyant que sur le programme de subvention ; un contact local de confiance semble compter plus que l’obligation d’inspection.',
      uncertainty:
        'Les chiffres de structures perdues proviennent d’un petit nombre d’événements sur trois saisons et sont sensibles à l’endroit précis où ces incendies se sont produits.',
    },
    related: [
      { action: 'Réseau de référents incendie', outcomeLabel: 'Conformité de la zone défendable' },
      { action: 'Exercices d’évacuation', outcomeLabel: 'Foyers avec un plan' },
      { action: 'Programme de subvention et d’inspection', outcomeLabel: 'Structures perdues par événement' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Littoral reculant de plus d’un mètre par an',
    baselineNote: 'Côte de Zélande, 2024',
    intro:
      'Près d’un tiers du littoral ouvert de Zélande recule désormais de plus d’un mètre par an, plaçant une part croissante des infrastructures littorales à l’intérieur de la zone tampon d’érosion définie il y a des décennies.',
    ingredients: {
      hazard: [
        { name: 'Vitesse de recul du trait de côte', why: 'Mesure physique directe de l’aléa érosion.' },
        { name: 'Fréquence des ondes de tempête', why: 'Les tempêtes transforment l’érosion progressive en perte soudaine.' },
      ],
      exposure: [
        { name: 'Biens dans la zone tampon d’érosion', why: 'Biens et infrastructures à risque dans la zone de recul projetée.' },
        { name: 'Population des zones côtières basses', why: 'Résidents exposés simultanément à l’érosion et à la submersion.' },
      ],
      vulnerability: [
        { name: 'Dépendance à une seule voie d’accès', why: 'Les communautés côtières ont souvent des itinéraires d’évacuation et de ravitaillement limités.' },
        { name: 'Économie locale dépendante du tourisme', why: "L'érosion menace l’atout balnéaire dont dépend l’économie locale." },
      ],
      adaptation: [
        { name: 'Volume de rechargement en sable', why: 'La mesure principale utilisée pour compenser l’érosion sur ce littoral.' },
        { name: 'Littoral sous zone tampon gérée', why: 'Suit la part du littoral ayant adopté un plan formel de gestion de l’érosion.' },
      ],
    },
    actions: [
      { name: 'Programme de rechargement en sable', type: 'Solution fondée sur la nature' },
      { name: 'Renforcement des dunes', type: 'Infrastructure' },
      { name: 'Mise à jour du zonage tampon côtier', type: 'Politique publique' },
    ],
    results: [
      { label: 'Littoral reculant de plus d’1 m/an' },
      { label: 'Littoral sous zone tampon gérée' },
      { label: 'Biens dans la zone tampon d’érosion' },
    ],
    insight: {
      text: 'Les tronçons ayant bénéficié à la fois du rechargement et du renforcement des dunes montrent une stabilisation de l’érosion, tandis que les tronçons uniquement rechargés continuent de reculer, quoique plus lentement.',
      uncertainty: 'Les taux de recul sont mesurés par relevé aérien annuel ; l’impact d’une tempête peut temporairement fausser la lecture d’une seule année.',
    },
    related: [
      { action: 'Renforcement des dunes', outcomeLabel: 'Vitesse de recul du trait de côte' },
      { action: 'Mise à jour du zonage tampon', outcomeLabel: 'Littoral sous zone tampon gérée' },
      { action: 'Rechargement en sable', outcomeLabel: 'Biens dans la zone tampon d’érosion' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Littoral avec protection adéquate contre les submersions',
    baselineNote: 'Côte des Pouilles, 2024',
    intro:
      'Un peu plus de la moitié du littoral aménagé des Pouilles répond actuellement à la norme régionale actualisée de protection contre les submersions marines, après une série d’événements de submersion dommageables au cours de la dernière décennie.',
    ingredients: {
      hazard: [
        { name: 'Hauteur de submersion, événement de référence', why: 'Définit le seuil physique pour lequel les défenses côtières sont dimensionnées.' },
        { name: 'Tendance de l’élévation du niveau de la mer', why: 'Relève régulièrement le niveau de référence que les défenses doivent dépasser.' },
      ],
      exposure: [
        { name: 'Biens derrière des défenses non conformes', why: 'Biens encore exposés malgré une protection existante mais insuffisante.' },
        { name: 'Infrastructures critiques en zone de submersion', why: 'Ports, réseaux électriques et hydrauliques entraînent des conséquences au-delà des dégâts directs.' },
      ],
      vulnerability: [
        { name: 'Défenses techniques vieillissantes', why: 'Les digues plus anciennes ont souvent été conçues selon une norme historique plus faible.' },
        { name: 'Tampon naturel restant limité', why: 'Là où dunes ou zones humides ont disparu, les défenses techniques supportent seules toute la charge.' },
      ],
      adaptation: [
        { name: 'Littoral conforme à la norme de protection', why: 'Le résultat principal autour duquel ce cas d\'adaptation est construit.' },
        { name: 'Longueur de défense hybride', why: 'Suit l’adoption de l’approche combinée technique et fondée sur la nature, la plus performante lors d’événements extrêmes.' },
      ],
    },
    actions: [
      { name: 'Renforcement de digue', type: 'Infrastructure' },
      { name: 'Restauration de littoral vivant et de zone humide', type: 'Solution fondée sur la nature' },
      { name: 'Mise à niveau de l’ouvrage anti-submersion', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Littoral conforme à la norme de submersion' },
      { label: 'Longueur de défense hybride' },
      { label: 'Biens derrière des défenses non conformes' },
    ],
    insight: {
      text: 'Les tronçons hybrides ont mieux résisté lors de l’événement de submersion de 2023 que les tronçons uniquement techniques d’exposition comparable, renforçant l’intérêt de combiner restauration de zone humide et infrastructure dure plutôt que de choisir l’une ou l’autre.',
      uncertainty: 'La comparaison de performance repose sur un seul événement de tempête ; davantage d’événements sont nécessaires avant de considérer l’avantage hybride comme statistiquement robuste.',
    },
    related: [
      { action: 'Mise à niveau de l’ouvrage anti-submersion', outcomeLabel: 'Littoral conforme à la norme' },
      { action: 'Restauration de zone humide', outcomeLabel: 'Longueur de défense hybride' },
      { action: 'Renforcement de digue', outcomeLabel: 'Biens derrière des défenses non conformes' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Foyers en zone de repli à très haut risque',
    baselineNote: 'Frange côtière du delta de l’Èbre, 2024',
    intro:
      "Un tronçon défini du littoral du delta de l'Èbre est désormais projeté sous le niveau des marées ordinaires d'ici 30 ans selon le scénario d'élévation du niveau de la mer adopté par la région, déclenchant le premier processus formel de repli stratégique planifié de ce type dans le pays.",
    ingredients: {
      hazard: [
        { name: 'Élévation du niveau de la mer projetée à 30 ans', why: 'Définit l’horizon de planification et la portée géographique du repli.' },
        { name: 'Fréquence des inondations de nuisance', why: 'Un signe précoce et tangible du basculement de référence de la zone de repli.' },
      ],
      exposure: [
        { name: 'Foyers en zone de repli projetée', why: 'La population que ce processus de planification vise à accompagner.' },
        { name: 'Infrastructures publiques en zone de repli', why: 'Routes, réseaux et écoles qui devront eux aussi être relocalisés ou déclassés.' },
      ],
      vulnerability: [
        { name: 'Propriétaires sans épargne de relocalisation', why: 'La capacité financière détermine si le repli est volontaire ou subi.' },
        { name: 'Résidence multigénérationnelle', why: 'Les foyers les plus ancrés font souvent face à un coût non financier plus élevé lié à la relocalisation.' },
      ],
      adaptation: [
        { name: 'Foyers inscrits au programme de relocalisation', why: 'Suit l’adoption volontaire de l’instrument politique principal.' },
        { name: 'Plan d’occupation des sols adopté pour les terres côtières libérées', why: 'Détermine si le repli est suivi d’un devenir clair et planifié pour ces terres.' },
      ],
    },
    actions: [
      { name: 'Lancement du processus de planification du repli stratégique', type: 'Politique publique' },
      { name: 'Dispositif volontaire d’indemnisation à la relocalisation', type: 'Politique publique' },
      { name: 'Plan de renaturalisation des terres libérées', type: 'Solution fondée sur la nature' },
    ],
    results: [
      { label: 'Foyers inscrits' },
      { label: 'Fréquence des inondations de nuisance' },
      { label: 'Terres libérées sous plan de renaturalisation' },
    ],
    insight: {
      text: 'L’inscription progresse régulièrement mais reste bien en deçà de la part de foyers identifiés comme les plus à risque par la projection ; les planificateurs notent que le niveau d’indemnisation, plus que la conscience du risque, est désormais le principal frein à une adoption plus rapide.',
      uncertainty:
        "C'est le premier programme de repli stratégique de ce type dans le pays ; les données comparables sur les résultats à long terme pour les foyers relocalisés restent limitées.",
    },
    related: [
      { action: 'Zonage tampon côtier', outcomeLabel: 'Foyers inscrits' },
      { action: 'Renaturalisation des terres libérées', outcomeLabel: 'Terres sous plan de renaturalisation' },
      { action: 'Dispositif d’indemnisation à la relocalisation', outcomeLabel: 'Foyers inscrits' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Couverture de surfaces imperméables',
    baselineNote: 'Cœur métropolitain de Munich, 2024',
    intro:
      "Le cœur urbain de Munich reste fortement bétonné, limitant à la fois la capacité de drainage naturel et le rafraîchissement passif, alors que vagues de chaleur estivales et pluies intenses deviennent toutes deux plus fréquentes.",
    ingredients: {
      hazard: [
        { name: 'Fréquence des épisodes combinés chaleur et fortes pluies', why: 'Les villes font désormais face aux deux aléas dans la même saison, parfois la même semaine.' },
        { name: 'Débit de pointe des eaux pluviales', why: 'Définit la charge de drainage que les infrastructures vertes doivent absorber.' },
      ],
      exposure: [
        { name: 'Couverture de surfaces imperméables', why: 'Facteur direct à la fois du ruissellement et de la rétention de chaleur.' },
        { name: 'Population en quartiers à faible couvert végétal', why: 'Identifie les résidents privés des co-bénéfices de rafraîchissement et de drainage.' },
      ],
      vulnerability: [
        { name: 'Quartiers sous le seuil d’espaces verts', why: 'Signale où l’écart d’aménité et de résilience est le plus grand.' },
        { name: 'Zones à risque de débordement de réseau unitaire', why: 'Les réseaux de drainage plus anciens aggravent l’exposition au ruissellement.' },
      ],
      adaptation: [
        { name: 'Surface d’infrastructures vertes', why: 'Suit la surface combinée des parcs, toitures vertes et noues paysagères.' },
        { name: 'Conversion en surfaces perméables', why: 'Mesure la réduction directe de la surface imperméable à l’origine des deux aléas.' },
      ],
    },
    actions: [
      { name: 'Obligation de toiture végétalisée pour les constructions neuves', type: 'Réglementation' },
      { name: 'Programme de noues paysagères', type: 'Solution fondée sur la nature' },
      { name: 'Rénovation en revêtements perméables', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Couverture de surfaces imperméables' },
      { label: 'Surface d’infrastructures vertes' },
      { label: 'Débit de pointe des eaux pluviales' },
    ],
    insight: {
      text: 'La réduction du ruissellement s’est concentrée dans les quartiers combinant noues paysagères et revêtements perméables ; les toitures vertes seules, bien qu’utiles pour le rafraîchissement, ont montré un effet de drainage plus faible.',
      uncertainty: 'Les chiffres de ruissellement sont modélisés à partir d’une simulation hydrologique calibrée sur un sous-ensemble d’exutoires suivis, non mesurés à l’échelle de la ville entière.',
    },
    related: [
      { action: 'Programme de noues paysagères', outcomeLabel: 'Débit de pointe des eaux pluviales' },
      { action: 'Rénovation en revêtements perméables', outcomeLabel: 'Couverture de surfaces imperméables' },
      { action: 'Obligation de toiture végétalisée', outcomeLabel: 'Surface d’infrastructures vertes' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Postes électriques en zone à risque d’inondation',
    baselineNote: 'Réseau métropolitain de Thessalonique, 2024',
    intro:
      "Une part importante des postes électriques et stations de pompage de Thessalonique se trouve en zone à risque d'inondation cartographiée, créant une voie de défaillance combinée où une inondation peut aussi couper l'électricité et l'eau.",
    ingredients: {
      hazard: [
        { name: 'Co-occurrence d’aléas combinés', why: 'Le risque spécifique est la défaillance simultanée de deux systèmes, pas l’un ou l’autre seul.' },
        { name: 'Fréquence des vents extrêmes et des inondations', why: 'Les deux types d’aléas les plus susceptibles de perturber les infrastructures simultanément.' },
      ],
      exposure: [
        { name: 'Installations critiques en zone d’aléa', why: 'Postes électriques, stations de pompage et dépôts situés dans les zones à risque cartographiées.' },
        { name: 'Population desservie par des actifs à point de défaillance unique', why: 'Montre combien de résidents dépendent d’infrastructures sans redondance.' },
      ],
      vulnerability: [
        { name: 'Installations sans alimentation de secours', why: 'Détermine si une seule panne dégénère en défaillance de service plus large.' },
        { name: 'Part d’infrastructures vieillissantes', why: 'Les actifs plus anciens sont généralement moins résilients face à un stress combiné.' },
      ],
      adaptation: [
        { name: 'Installations critiques renforcées ou relocalisées', why: 'Mesure directe de la réduction d’exposition pour les actifs à plus lourdes conséquences.' },
        { name: 'Installations avec alimentation de secours ou redondance', why: 'Suit la mesure qui limite l’ampleur d’une défaillance en cascade.' },
      ],
    },
    actions: [
      { name: 'Programme de mise hors d’inondation des postes électriques', type: 'Infrastructure' },
      { name: 'Alimentation de secours, stations de pompage', type: 'Infrastructure' },
      { name: 'Relocalisation d’actifs critiques, 2 installations', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Postes électriques en zone à risque d’inondation' },
      { label: 'Installations avec alimentation de secours' },
      { label: 'Incidents de défaillance combinée par an' },
    ],
    insight: {
      text: 'L’installation d’alimentation de secours a donné la réduction la plus rapide des incidents de défaillance combinée ; la mise hors d’inondation des postes électriques individuels prend plus de temps et est déployée sur un programme pluriannuel.',
      uncertainty: 'Les décomptes d’incidents de défaillance combinée reposent sur les journaux d’incidents des opérateurs, qui peuvent sous-estimer les coupures brèves se résolvant d’elles-mêmes.',
    },
    related: [
      { action: 'Mise hors d’inondation des postes électriques', outcomeLabel: 'Postes en zone à risque' },
      { action: 'Installation d’alimentation de secours', outcomeLabel: 'Installations avec alimentation de secours' },
      { action: 'Relocalisation d’actifs critiques', outcomeLabel: 'Incidents de défaillance combinée' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Services disposant d’un registre de risque climatique partagé',
    baselineNote: 'Métropole de Lyon, 2024',
    intro:
      'L’information sur le risque climatique dans la métropole de Lyon a historiquement été détenue séparément par les services des transports, de l’eau, de la santé et de l’urbanisme, ralentissant la réponse coordonnée aux événements combinés.',
    ingredients: {
      hazard: [
        { name: 'Fréquence des événements multi-aléas', why: 'Les lacunes de gouvernance comptent le plus quand plusieurs services doivent répondre en même temps.' },
        { name: 'Délai de réponse inter-services, testé en exercice', why: 'Mesure directe de la qualité de coordination réelle de la structure de gouvernance actuelle.' },
      ],
      exposure: [
        { name: 'Population desservie par des zones de réponse non coordonnées', why: 'Là où les limites administratives ne correspondent pas à la géographie d’un événement combiné.' },
        { name: 'Services sans données de risque partagées', why: 'Définit l’ampleur de la lacune de coordination que ce cas d\'adaptation traite.' },
      ],
      vulnerability: [
        { name: 'Zones d’aléas superposées entre limites de services', why: 'Explique pourquoi une planification par service unique manque le risque combiné.' },
        { name: 'Absence de protocole conjoint de commandement des opérations', why: 'Une lacune de gouvernance précise et corrigible plutôt qu’un problème général de capacité.' },
      ],
      adaptation: [
        { name: 'Services disposant d’un registre de risque climatique partagé', why: 'La mesure structurelle centrale de la gouvernance intégrée.' },
        { name: 'Exercices conjoints de réponse multi-aléas tenus', why: 'Suit si les données partagées se traduisent en coordination réellement exercée.' },
      ],
    },
    actions: [
      { name: 'Plateforme partagée de données de risque climatique', type: 'Gouvernance' },
      { name: 'Adoption du protocole conjoint de commandement des opérations', type: 'Gouvernance' },
      { name: 'Exercices de réponse inter-services', type: 'Préparation' },
    ],
    results: [
      { label: 'Services avec registre de risque partagé' },
      { label: 'Délai de réponse inter-services, exercice' },
      { label: 'Exercices conjoints tenus par an' },
    ],
    insight: {
      text: 'Les délais de réponse testés en exercice se sont le plus améliorés après l’adoption du protocole conjoint de commandement, pas simplement grâce au seul partage de données ; la coordination réellement exercée a compté plus que les tableaux de bord partagés en eux-mêmes.',
      uncertainty: 'Les chiffres de délai de réponse proviennent d’exercices programmés, qui peuvent ne pas refléter pleinement la coordination sous la pression d’un événement réel.',
    },
    related: [
      { action: 'Plateforme partagée de données de risque', outcomeLabel: 'Services avec registre partagé' },
      { action: 'Exercices de réponse conjoints', outcomeLabel: 'Délai de réponse, exercice' },
      { action: 'Protocole de commandement des opérations', outcomeLabel: 'Délai de réponse, exercice' },
    ],
  },
}
