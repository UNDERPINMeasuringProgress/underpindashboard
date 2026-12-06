// Spanish content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'En las cuencas fluviales y ciudades costeras de Europa, las precipitaciones extremas más frecuentes y la subida del nivel del mar están llevando el riesgo de inundación más allá de las normas históricas. Estos casos de adaptación cubren las principales vías de adaptación: proteger a las personas y los bienes, preparar a las comunidades para responder, restaurar amortiguadores naturales y modernizar los sistemas de drenaje de los que dependen las ciudades.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Reducir la exposición de la población a las inundaciones',
        goal: 'Reducir las personas y los bienes expuestos al riesgo de inundación.',
        tags: ['Exposición', 'Uso del suelo'],
      },
      'improve-flood-preparedness': {
        title: 'Mejorar la preparación ante inundaciones',
        goal: 'Mejorar la alerta temprana y la preparación de emergencias.',
        tags: ['Preparación', 'Alerta temprana'],
      },
      'nature-based-flood-protection': {
        title: 'Reforzar la protección contra inundaciones basada en la naturaleza',
        goal: 'Usar la restauración de ecosistemas para reducir los impactos de las inundaciones.',
        tags: ['Adaptación', 'Soluciones basadas en la naturaleza'],
      },
      'improve-urban-drainage': {
        title: 'Mejorar el drenaje urbano',
        goal: 'Reducir los impactos de las inundaciones pluviales en la ciudad.',
        tags: ['Infraestructura', 'Urbano'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Las olas de calor son cada vez más largas e intensas en el sur y centro de Europa, sometiendo a los sistemas de salud pública y a infraestructuras urbanas diseñadas para un clima más fresco a una presión creciente. Estos casos de adaptación abordan la exposición urbana, la protección de los residentes vulnerables y el rendimiento térmico de los edificios.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Reducir la exposición al calor en la ciudad',
        goal: 'Bajar las temperaturas ambiente y de superficie en zonas urbanas densas.',
        tags: ['Exposición', 'Verde urbano'],
      },
      'protect-vulnerable-heat': {
        title: 'Proteger a la población vulnerable de las olas de calor',
        goal: 'Mejorar la alerta temprana y la respuesta de emergencia para los residentes en riesgo.',
        tags: ['Preparación', 'Salud pública'],
      },
      'building-thermal-resilience': {
        title: 'Mejorar la resiliencia térmica de los edificios',
        goal: 'Reducir la exposición al calor interior mediante rehabilitaciones y normas de diseño.',
        tags: ['Adaptación', 'Edificación'],
      },
    },
  },
  drought: {
    intro:
      'La caída de las precipitaciones y el aumento de la demanda de riego están presionando los recursos hídricos de la cuenca mediterránea. Estos casos de adaptación cubren la reducción de la demanda de agua, la protección de la producción agrícola en años secos y el desarrollo de fuentes de agua no convencionales.',
    recipes: {
      'water-use-efficiency': {
        title: 'Mejorar la eficiencia en el uso del agua',
        goal: 'Reducir la demanda de agua no agrícola y las pérdidas de la red.',
        tags: ['Adaptación', 'Abastecimiento de agua'],
      },
      'agricultural-drought-resilience': {
        title: 'Reforzar la resiliencia agrícola a la sequía',
        goal: 'Mantener la producción agrícola durante los años secos.',
        tags: ['Adaptación', 'Agricultura'],
      },
      'increase-water-reuse': {
        title: 'Ampliar la reutilización del agua',
        goal: 'Desarrollar fuentes de agua no convencionales para reducir la dependencia de la lluvia.',
        tags: ['Adaptación', 'Abastecimiento de agua'],
      },
    },
  },
  agriculture: {
    intro:
      'Los cambios en los patrones de lluvia, el estrés térmico y nuevas presiones de plagas están transformando lo que los agricultores pueden cultivar y cómo. Estos casos de adaptación cubren la diversificación de cultivos, la gestión conjunta del suelo y el agua, y el refuerzo de las redes de seguridad que ayudan a las explotaciones a absorber una mala temporada.',
    recipes: {
      'diversify-crops': {
        title: 'Diversificar cultivos para la resiliencia climática',
        goal: 'Reducir el riesgo climático de depender de un solo cultivo mediante la diversificación.',
        tags: ['Adaptación', 'Planificación de cultivos'],
      },
      'soil-water-management': {
        title: 'Mejorar la gestión del suelo y del agua',
        goal: 'Reforzar la resiliencia del suelo para amortiguar tanto la sequía como las lluvias intensas.',
        tags: ['Adaptación', 'Salud del suelo'],
      },
      'farmer-early-warning-insurance': {
        title: 'Reforzar la alerta temprana y el seguro para agricultores',
        goal: 'Ayudar a las explotaciones a anticipar y absorber financieramente una mala temporada.',
        tags: ['Preparación', 'Transferencia de riesgo'],
      },
    },
  },
  wildfire: {
    intro:
      'Las temporadas secas más largas y una mayor acumulación de combustible están ampliando el riesgo de incendio forestal en el sur de Europa mucho más allá del pico estival tradicional. Estos casos de adaptación abordan la reducción de la carga de combustible, la mejora de la detección y la respuesta, y la preparación de las comunidades que viven en la interfaz urbano-forestal.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Reducir la carga de combustible forestal',
        goal: 'Reducir el volumen y la continuidad de la vegetación combustible en zonas de alto riesgo.',
        tags: ['Reducción de riesgo', 'Gestión del territorio'],
      },
      'wildfire-detection-response': {
        title: 'Mejorar la detección temprana y la respuesta a incendios forestales',
        goal: 'Reducir la propagación del fuego mediante una detección más rápida y una primera intervención ágil.',
        tags: ['Preparación', 'Alerta temprana'],
      },
      'community-wildfire-preparedness': {
        title: 'Reforzar la preparación comunitaria ante incendios forestales',
        goal: 'Reforzar la capacidad de las comunidades en riesgo para prepararse y sobrevivir a los incendios.',
        tags: ['Preparación', 'Comunidad'],
      },
    },
  },
  coastalRisks: {
    intro:
      'La subida del nivel del mar, las mareas de tempestad y la erosión costera convergen en los litorales bajos de Europa. Estos casos de adaptación cubren la reducción de la exposición a la erosión, el refuerzo de las defensas costeras y la planificación de las zonas donde la retirada es la opción más resiliente a largo plazo.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Reducir la exposición a la erosión costera',
        goal: 'Limitar el desarrollo y la exposición de bienes en zonas costeras en erosión activa.',
        tags: ['Exposición', 'Uso del suelo'],
      },
      'strengthen-coastal-defences': {
        title: 'Reforzar las defensas costeras',
        goal: 'Combinar medidas de ingeniería y basadas en la naturaleza para reducir el impacto de las mareas de tempestad.',
        tags: ['Adaptación', 'Defensa costera'],
      },
      'managed-retreat-planning': {
        title: 'Apoyar la planificación de la retirada gestionada y la reubicación',
        goal: 'Planificar y apoyar la reubicación de las zonas costeras de mayor riesgo.',
        tags: ['Adaptación', 'Planificación'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Las ciudades concentran la exposición a casi todos los peligros climáticos a la vez: calor, inundaciones y presión sobre infraestructuras que no están diseñadas para los extremos actuales. Estos casos de adaptación adoptan un enfoque transversal: reverdecer el tejido urbano, reforzar las infraestructuras críticas y gobernar el riesgo entre departamentos que a menudo trabajan de forma aislada.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Ampliar las infraestructuras verdes urbanas',
        goal: 'Ampliar las infraestructuras verdes para ofrecer refrigeración, drenaje y calidad de vida a la vez.',
        tags: ['Adaptación', 'Verde urbano'],
      },
      'critical-infrastructure-resilience': {
        title: 'Reforzar la resiliencia de las infraestructuras críticas',
        goal: 'Reforzar las redes eléctricas, de agua y de transporte frente al estrés climático combinado.',
        tags: ['Adaptación', 'Infraestructura'],
      },
      'integrated-urban-risk-governance': {
        title: 'Mejorar la gobernanza integrada del riesgo urbano',
        goal: 'Coordinar la gestión del riesgo climático entre los departamentos y agencias de la ciudad.',
        tags: ['Gobernanza', 'Preparación'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Personas en zonas de alto riesgo de inundación',
    baselineNote: 'Cuenca del delta del Ebro, 2024',
    intro:
      'La exposición a inundaciones en la cuenca del delta del Ebro ha aumentado en la última década, ya que la urbanización ha avanzado en la llanura de inundación más rápido que las obras de protección. Aproximadamente uno de cada seis residentes vive ahora en una zona con al menos un 1% de probabilidad anual de inundación.',
    ingredients: {
      hazard: [
        { name: 'Precipitación extrema', why: 'Determina la frecuencia con la que la lluvia supera la capacidad de drenaje y del cauce.' },
        { name: 'Frecuencia de inundaciones', why: 'Registra con qué frecuencia se supera ahora el umbral centenario.' },
      ],
      exposure: [
        { name: 'Población expuesta', why: 'Contabiliza a los residentes dentro de las zonas de inundación modelizadas.' },
        { name: 'Bienes expuestos', why: 'Valora edificios e infraestructuras dentro de esas mismas zonas.' },
      ],
      vulnerability: [
        { name: 'Población vulnerable', why: 'Señala a los residentes con menor capacidad para evacuar o recuperarse.' },
        { name: 'Factores socioeconómicos', why: 'Explica por qué una misma inundación afecta con más dureza a algunos hogares.' },
      ],
      adaptation: [
        { name: 'Población protegida', why: 'Contabiliza a los residentes tras defensas contra inundaciones en funcionamiento.' },
        { name: 'Cobertura de protección frente a inundaciones', why: 'Parte de la zona expuesta con una barrera técnica o basada en la naturaleza.' },
      ],
    },
    actions: [
      { name: 'Reforma de la zonificación de la llanura de inundación', type: 'Política pública' },
      { name: 'Recompra de 340 propiedades de alto riesgo', type: 'Uso del suelo' },
      { name: 'Restauración de la llanura de inundación, bajo Ebro', type: 'Solución basada en la naturaleza' },
      { name: 'Programa de incentivos a la reubicación', type: 'Política pública' },
    ],
    results: [
      { label: 'Población expuesta' },
      { label: 'Bienes expuestos (relativo)' },
      { label: 'Población protegida' },
    ],
    insight: {
      text: 'La exposición se redujo más rápido en los dos municipios que combinaron la reforma de zonificación con la recompra de propiedades, en lugar de depender solo de los incentivos a la reubicación. El proyecto de restauración del bajo Ebro explica aproximadamente un tercio de la reducción.',
      uncertainty:
        'Las estimaciones de exposición se basan en una actualización de 2024 del registro de edificios; las cifras anteriores a 2021 se modelan a partir de datos catastrales más antiguos y tienen mayor incertidumbre.',
    },
    related: [
      { action: 'Recompra y reconexión de la llanura de inundación', outcomeLabel: 'Población expuesta' },
      { action: 'Solo reforma de zonificación', outcomeLabel: 'Población expuesta' },
      { action: 'Recompra y retranqueo del dique', outcomeLabel: 'Bienes expuestos' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Población cubierta por alertas de inundación',
    baselineNote: 'Cuenca del Loira, 2024',
    intro:
      'Los tiempos de alerta en la cuenca del Loira han sido históricamente demasiado cortos para los hogares sin un plan de evacuación propio. Se está desplegando una modernización regional de la alerta temprana en una cuenca donde las inundaciones repentinas pueden formarse en menos de seis horas.',
    ingredients: {
      hazard: [
        { name: 'Frecuencia de inundaciones repentinas', why: 'Estos eventos súbitos son precisamente para lo que la alerta temprana debe ganar tiempo.' },
        { name: 'Velocidad de subida del nivel del río', why: 'La señal física que activa una alerta antes del pico de la crecida.' },
      ],
      exposure: [
        { name: 'Población en la cuenca de alerta', why: 'Determina a cuántos residentes podría llegar una alerta más rápida.' },
        { name: 'Hogares sin plan de inundación propio', why: 'Una alerta solo sirve si va seguida de una acción ya ensayada.' },
      ],
      vulnerability: [
        { name: 'Residentes sin registro en alertas móviles', why: 'El principal canal utilizado ahora para entregar una alerta a tiempo.' },
        { name: 'Hogares con movilidad reducida', why: 'La evacuación tarda más, por lo que estos hogares deben ser alertados primero.' },
      ],
      adaptation: [
        { name: 'Población cubierta por alertas de inundación', why: 'Sigue el alcance del propio sistema de alerta temprana.' },
        { name: 'Hogares con un plan de inundación ensayado', why: 'Mide si la cobertura se traduce realmente en preparación.' },
      ],
    },
    actions: [
      { name: 'Modernización de la red de estaciones de medición', type: 'Monitorización' },
      { name: 'Campaña de registro en alertas móviles', type: 'Alerta temprana' },
      { name: 'Sensibilización de los hogares sobre el plan de inundación', type: 'Preparación' },
    ],
    results: [
      { label: 'Población cubierta por alertas' },
      { label: 'Hogares con un plan de inundación' },
      { label: 'Tiempo medio de alerta' },
    ],
    insight: {
      text: 'Los hogares registrados en alertas móviles tenían aproximadamente el triple de probabilidades de completar también un plan de inundación; ambas medidas se reforzaron mutuamente en lugar de adoptarse de forma independiente.',
      uncertainty:
        'Los tiempos de alerta proceden de los registros del sistema de medición-alerta; el tiempo de reacción real de los hogares no se ha probado de forma independiente sobre el terreno.',
    },
    related: [
      { action: 'Red de estaciones + alertas móviles', outcomeLabel: 'Cobertura de alertas' },
      { action: 'Solo sensibilización de hogares', outcomeLabel: 'Hogares con un plan' },
      { action: 'Estaciones + sensibilización combinadas', outcomeLabel: 'Tiempo de alerta' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Llanura de inundación en restauración activa',
    baselineNote: 'Tierras bajas del Véneto, 2024',
    intro:
      'Décadas de construcción de diques han desconectado gran parte de las tierras bajas del Véneto de su llanura de inundación histórica, eliminando un almacenamiento natural de agua que antes amortiguaba los picos de crecida antes de que llegaran a las zonas urbanas aguas abajo.',
    ingredients: {
      hazard: [
        { name: 'Caudal punta del río', why: 'El caudal que diques y llanuras de inundación deben poder absorber juntos.' },
        { name: 'Frecuencia de inundaciones', why: 'Los picos más frecuentes reducen el tiempo disponible entre la restauración y sus beneficios.' },
      ],
      exposure: [
        { name: 'Población expuesta aguas abajo', why: 'La población que la restauración aguas arriba pretende proteger en última instancia.' },
        { name: 'Superficie de llanura de inundación histórica desconectada', why: 'Determina cuánta capacidad de almacenamiento aún puede restaurarse.' },
      ],
      vulnerability: [
        { name: 'Antigüedad y estado de los diques', why: 'Los diques más antiguos y deteriorados son menos fiables en un evento extremo.' },
        { name: 'Pérdida de humedales de amortiguación', why: 'Explica por qué los picos de crecida llegan ahora aguas abajo más rápido que antes.' },
      ],
      adaptation: [
        { name: 'Llanura de inundación reconectada', why: 'Medida directa de la capacidad de almacenamiento natural restaurada.' },
        { name: 'Atenuación del caudal punta', why: 'El resultado que la restauración pretende producir realmente aguas abajo.' },
      ],
    },
    actions: [
      { name: 'Retranqueo de dique, afluente del alto Adigio', type: 'Solución basada en la naturaleza' },
      { name: 'Proyecto piloto de reconexión de humedales', type: 'Solución basada en la naturaleza' },
      { name: 'Adquisición de terrenos en la llanura de inundación', type: 'Uso del suelo' },
    ],
    results: [
      { label: 'Llanura de inundación reconectada' },
      { label: 'Atenuación del caudal punta' },
      { label: 'Daños por inundación aguas abajo (relativo)' },
    ],
    insight: {
      text: 'La atenuación del caudal punta solo se volvió medible tras la puesta en marcha del segundo emplazamiento de restauración; un único tramo reconectado no bastaba para producir un efecto visible aguas abajo.',
      uncertainty:
        'La atenuación se modela a partir de una simulación hidráulica validada con dos eventos aforados; aún no se ha probado frente a una crecida muy extrema.',
    },
    related: [
      { action: 'Restauración de la llanura de inundación', outcomeLabel: 'Población expuesta' },
      { action: 'Reconexión de humedales', outcomeLabel: 'Atenuación del caudal punta' },
      { action: 'Recompra gestionada de la llanura de inundación', outcomeLabel: 'Llanura de inundación reconectada' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Red de drenaje por encima de su capacidad de diseño',
    baselineNote: 'Centros urbanos de Valonia, 2024',
    intro:
      'Las redes de aguas pluviales de los centros urbanos más antiguos de Valonia se diseñaron para una intensidad de lluvia que las tormentas de verano cortas e intensas superan ahora con regularidad, provocando inundaciones superficiales incluso donde el nivel de los ríos permanece muy por debajo de sus orillas.',
    ingredients: {
      hazard: [
        { name: 'Intensidad de lluvia de corta duración', why: 'El peligro exacto para el que se dimensiona la capacidad de drenaje urbano.' },
        { name: 'Frecuencia de desbordamientos del alcantarillado unitario', why: 'Una señal directa de que la capacidad actual de la red está superada.' },
      ],
      exposure: [
        { name: 'Población en zona de inundación superficial', why: 'Residentes en riesgo incluso donde los mapas de inundación fluvial no muestran exposición.' },
        { name: 'Infraestructuras subterráneas expuestas', why: 'Activos de transporte y de servicios vulnerables específicamente a las inundaciones superficiales.' },
      ],
      vulnerability: [
        { name: 'Tramos de red por encima de su capacidad', why: 'Identifica con precisión dónde son más urgentes las mejoras.' },
        { name: 'Proporción de superficies impermeables', why: 'Determina cuánta lluvia llega realmente a la red de drenaje.' },
      ],
      adaptation: [
        { name: 'Longitud de red modernizada', why: 'Sigue la ampliación directa de la capacidad de la red de drenaje.' },
        { name: 'Cobertura de drenaje urbano sostenible', why: 'Mide la vía complementaria, basada en la naturaleza, hacia el mismo resultado.' },
      ],
    },
    actions: [
      { name: 'Ampliación de la capacidad de la red de alcantarillado', type: 'Infraestructura' },
      { name: 'Renovación con drenaje urbano sostenible', type: 'Solución basada en la naturaleza' },
      { name: 'Monitorización de la red en tiempo real', type: 'Monitorización' },
    ],
    results: [
      { label: 'Red por encima de su capacidad de diseño' },
      { label: 'Cobertura de drenaje sostenible' },
      { label: 'Incidentes de inundación superficial al año' },
    ],
    insight: {
      text: 'La reducción de incidentes fue mayor en las cuencas que combinaron la ampliación de capacidad con renovaciones sostenibles; la ampliación de capacidad por sí sola ralentizó el aumento de incidentes sin llegar a revertirlo.',
      uncertainty: 'Los recuentos de incidentes proceden de partes municipales, que probablemente subestiman las inundaciones superficiales menores y no notificadas.',
    },
    related: [
      { action: 'Programa de renovación sostenible', outcomeLabel: 'Incidentes de inundación superficial' },
      { action: 'Ampliación de la capacidad de la red', outcomeLabel: 'Red por encima de su capacidad' },
      { action: 'Ampliación combinada', outcomeLabel: 'Incidentes de inundación superficial' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Días por encima de 35°C al año',
    baselineNote: 'Área metropolitana de Atenas, media 2015-2024',
    intro:
      'El número de días de calor estival por encima de 35°C casi se ha duplicado en la cuenca del Ática desde la década de 1990, concentrado en los barrios con menos cobertura arbórea y más superficies de hormigón.',
    ingredients: {
      hazard: [
        { name: 'Frecuencia de olas de calor', why: 'Contabiliza los episodios de calor consecutivos por encima del umbral local.' },
        { name: 'Anomalía de temperatura máxima', why: 'Mide cuánto se desvían ahora los extremos de calor respecto al valor histórico de referencia.' },
      ],
      exposure: [
        { name: 'Población en isla de calor urbana', why: 'Identifica a los residentes de los barrios construidos más calurosos.' },
        { name: 'Trabajadores exteriores expuestos', why: 'Señala una exposición laboral al calor, un riesgo distinto.' },
      ],
      vulnerability: [
        { name: 'Proporción de población mayor', why: 'La edad es el predictor más fuerte del riesgo de mortalidad por calor.' },
        { name: 'Zonas verdes por habitante', why: 'Poca cobertura arbórea y pocos parques eliminan la principal refrigeración pasiva de un barrio.' },
      ],
      adaptation: [
        { name: 'Cobertura de copas arbóreas', why: 'Sigue la intervención de refrigeración urbana más eficaz.' },
        { name: 'Cobertura de cubiertas/pavimentos fríos', why: 'Mide la adopción de renovaciones con superficies reflectantes.' },
      ],
    },
    actions: [
      { name: 'Programa de plantación de árboles urbanos', type: 'Solución basada en la naturaleza' },
      { name: 'Proyecto piloto de pavimentos fríos, 6 barrios', type: 'Infraestructura' },
      { name: 'Programa de subvenciones para cubiertas verdes', type: 'Política pública' },
      { name: 'Red de microparques de bolsillo', type: 'Solución basada en la naturaleza' },
    ],
    results: [
      { label: 'Temperatura de superficie, barrios más calurosos' },
      { label: 'Cobertura de copas arbóreas' },
      { label: 'Población en isla de calor severa' },
    ],
    insight: {
      text: 'Los barrios que combinaron plantación de árboles y pavimentos fríos registraron aproximadamente el doble de reducción de temperatura de superficie que solo la plantación de árboles. Las ganancias se concentran una vez que las copas alcanzan un umbral de madurez, normalmente tras el segundo verano.',
      uncertainty:
        'La temperatura de superficie se obtiene de imágenes térmicas satelitales con 100 m de resolución; las medias por barrio pueden ocultar variaciones de una manzana a otra.',
    },
    related: [
      { action: 'Proyecto piloto de pavimentos fríos', outcomeLabel: 'Temperatura de superficie' },
      { action: 'Solo plantación de árboles', outcomeLabel: 'Cobertura de copas arbóreas' },
      { action: 'Cubiertas verdes y microparques', outcomeLabel: 'Población en isla de calor' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Llamadas de emergencia relacionadas con el calor por ola',
    baselineNote: 'Región de Apulia, media 2022-2024',
    intro:
      'Las hospitalizaciones relacionadas con el calor en Apulia aumentan bruscamente durante las olas de calor de varios días, concentradas en residentes mayores de 75 años que viven solos.',
    ingredients: {
      hazard: [
        { name: 'Duración de las olas de calor', why: 'El riesgo para la salud se acumula con cada día caluroso consecutivo adicional.' },
        { name: 'Temperatura mínima nocturna', why: 'La falta de refrigeración nocturna es un factor de mortalidad más fuerte que los picos diurnos.' },
      ],
      exposure: [
        { name: 'Población sin aire acondicionado en casa', why: 'Los hogares sin aire acondicionado sufren de lleno una ola de calor en el interior.' },
        { name: 'Residentes que viven solos, 75 años o más', why: 'El aislamiento retrasa la detección de emergencias médicas relacionadas con el calor.' },
      ],
      vulnerability: [
        { name: 'Prevalencia de enfermedades crónicas', why: 'Las patologías cardiovasculares y respiratorias aumentan mucho el riesgo de mortalidad por calor.' },
        { name: 'Acceso a centros de refrigeración', why: 'La distancia a recorrer determina si los residentes en riesgo pueden llegar a un lugar de alivio.' },
      ],
      adaptation: [
        { name: 'Población cubierta por alertas de ola de calor', why: 'Mide el alcance del sistema de alerta temprana.' },
        { name: 'Residentes vulnerables registrados', why: 'Sigue la inscripción en el registro de seguimiento que activa las visitas de control.' },
      ],
    },
    actions: [
      { name: 'Sistema regional de alerta sanitaria por calor', type: 'Alerta temprana' },
      { name: 'Registro de residentes vulnerables y visitas', type: 'Servicio social' },
      { name: 'Ampliación de la red de centros de refrigeración', type: 'Infraestructura' },
    ],
    results: [
      { label: 'Llamadas de emergencia por calor' },
      { label: 'Residentes vulnerables registrados' },
      { label: 'Afluencia a centros de refrigeración' },
    ],
    insight: {
      text: 'Las llamadas de emergencia bajaron más en los barrios donde el registro de visitas se puso en marcha antes de abrir el primer centro de refrigeración; el acompañamiento parece contar tanto como la infraestructura física.',
      uncertainty: 'Los datos de llamadas de emergencia son un indicador indirecto de la morbilidad por calor; subestiman a los residentes que no piden ayuda.',
    },
    related: [
      { action: 'Registro y visitas de control', outcomeLabel: 'Llamadas de emergencia' },
      { action: 'Ampliación de centros de refrigeración', outcomeLabel: 'Afluencia a centros' },
      { action: 'Solo sistema de alerta', outcomeLabel: 'Cobertura de alertas' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Viviendas que superan 30°C en interior en días punta',
    baselineNote: 'Parque de viviendas anterior a 1990, Andalucía',
    intro:
      'Gran parte del parque de viviendas andaluz es anterior a las normas térmicas de construcción. En los días de mucho calor, las temperaturas interiores de los edificios antiguos superan con regularidad los niveles considerados seguros para los residentes mayores.',
    ingredients: {
      hazard: [
        { name: 'Temperatura interior punta', why: 'La exposición que realmente afecta a los residentes, distinta de las lecturas exteriores.' },
        { name: 'Frecuencia de olas de calor', why: 'Eventos más frecuentes dejan menos tiempo para que las medidas de rehabilitación den resultado.' },
      ],
      exposure: [
        { name: 'Viviendas anteriores a 1990', why: 'Identifica el parque construido antes de que existieran normas térmicas.' },
        { name: 'Hogares sin aislamiento', why: 'Indicador directo de la necesidad de rehabilitación.' },
      ],
      vulnerability: [
        { name: 'Proporción de propietarios con bajos ingresos', why: 'El coste de la rehabilitación es la principal barrera para los hogares más expuestos.' },
        { name: 'Viviendas en último piso o mal ventiladas', why: 'La posición en el edificio agrava el riesgo térmico con independencia de la renta.' },
      ],
      adaptation: [
        { name: 'Viviendas rehabilitadas', why: 'Sigue la adopción de mejoras de aislamiento, sombreado y ventilación.' },
        { name: 'Edificios conformes a la nueva norma térmica', why: 'Mide el cumplimiento de la norma regional de edificación revisada.' },
      ],
    },
    actions: [
      { name: 'Subvención regional a la rehabilitación', type: 'Política pública' },
      { name: 'Nueva norma térmica de edificación', type: 'Regulación' },
      { name: 'Proyecto piloto de rehabilitación con sombreado exterior', type: 'Infraestructura' },
    ],
    results: [
      { label: 'Viviendas que superan 30°C en interior' },
      { label: 'Viviendas rehabilitadas' },
      { label: 'Edificios conformes a la nueva norma' },
    ],
    insight: {
      text: 'El uso de la subvención se concentró entre propietarios ya cercanos al umbral de ingresos; los hogares más modestos, a menudo inquilinos, se han beneficiado menos hasta ahora.',
      uncertainty:
        'Los datos de temperatura interior proceden de un panel de 1.200 viviendas con sensores, no de todo el parque, y pueden no generalizarse a las viviendas rurales.',
    },
    related: [
      { action: 'Subvención a la rehabilitación', outcomeLabel: 'Viviendas rehabilitadas' },
      { action: 'Proyecto piloto de sombreado', outcomeLabel: 'Temperatura interior punta' },
      { action: 'Nueva norma de edificación', outcomeLabel: 'Edificios conformes' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Tasa de pérdidas de la red de agua',
    baselineNote: 'Operador regional de Tesalia, 2023',
    intro:
      'Casi un tercio del agua tratada en la red de distribución de Tesalia se pierde antes de llegar a los usuarios, justo cuando la demanda aumenta mucho en los años de sequía y el nivel de los embalses baja.',
    ingredients: {
      hazard: [
        { name: 'Índice estandarizado de precipitación', why: 'Medida estándar de la desviación de la lluvia respecto a lo normal.' },
        { name: 'Nivel de almacenamiento de embalses', why: 'Indicador directo del margen restante antes de las restricciones de uso.' },
      ],
      exposure: [
        { name: 'Población bajo restricción de uso', why: 'Contabiliza a los residentes sujetos a restricciones activas.' },
        { name: 'Demanda municipal', why: 'Define la base que las medidas de eficiencia pretenden reducir.' },
      ],
      vulnerability: [
        { name: 'Municipios con una única fuente', why: 'Los municipios sin fuente de respaldo no tienen margen si falla la fuente principal.' },
        { name: 'Antigüedad de la red', why: 'Las redes de tuberías más antiguas pierden más agua por fugas.' },
      ],
      adaptation: [
        { name: 'Tasa de pérdidas de la red', why: 'Sigue el agua no facturada perdida por fugas antes de llegar a un grifo.' },
        { name: 'Cobertura de contadores inteligentes', why: 'Permite la detección de fugas y una tarificación ligada a la demanda.' },
      ],
    },
    actions: [
      { name: 'Detección de fugas y sustitución de tuberías', type: 'Infraestructura' },
      { name: 'Despliegue de contadores inteligentes', type: 'Infraestructura' },
      { name: 'Tarificación progresiva en sequía', type: 'Política pública' },
    ],
    results: [
      { label: 'Tasa de pérdidas de la red' },
      { label: 'Cobertura de contadores inteligentes' },
      { label: 'Demanda punta estacional' },
    ],
    insight: {
      text: 'La reducción de pérdidas se adelantó a la reducción de la demanda; la sustitución de tuberías dio resultados más rápidos que la reforma tarifaria, que aún está en su primera temporada completa.',
      uncertainty: 'Las cifras de demanda no están ajustadas por variaciones meteorológicas; parte de la caída puede reflejar un 2023 más benigno más que la sola reforma tarifaria.',
    },
    related: [
      { action: 'Despliegue de contadores inteligentes', outcomeLabel: 'Tasa de pérdidas de la red' },
      { action: 'Solo sustitución de tuberías', outcomeLabel: 'Tasa de pérdidas de la red' },
      { action: 'Tarificación progresiva en sequía', outcomeLabel: 'Demanda punta estacional' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Superficie de regadío en riego deficitario',
    baselineNote: 'Alentejo, temporada de cultivo 2024',
    intro:
      'Las explotaciones del Alentejo dependen en gran medida del riego de embalses que han caído por debajo del 40 % de su capacidad en tres de los últimos cinco años, imponiendo un riego deficitario en una proporción creciente de las tierras cultivadas.',
    ingredients: {
      hazard: [
        { name: 'Meses secos consecutivos', why: 'El estrés hídrico agrícola se acumula con la duración, no solo con el déficit de lluvia.' },
        { name: 'Déficit de humedad del suelo', why: 'Más directamente ligado al estrés de los cultivos que el simple déficit de lluvia.' },
      ],
      exposure: [
        { name: 'Superficie de tierras de regadío', why: 'Define la superficie en riesgo si se restringe la asignación de agua.' },
        { name: 'Explotaciones dependientes de una única fuente', why: 'Concentra el riesgo cuando esa fuente se restringe.' },
      ],
      vulnerability: [
        { name: 'Proporción de pequeñas explotaciones', why: 'Las pequeñas explotaciones tienen menos capital para invertir en medidas de eficiencia.' },
        { name: 'Proporción de cultivos de alto consumo de agua', why: 'La composición de cultivos determina la exposición de la producción a las reducciones de asignación.' },
      ],
      adaptation: [
        { name: 'Cobertura de riego por goteo', why: 'La principal palanca para reducir la demanda de agua agrícola sin reducir el rendimiento.' },
        { name: 'Adopción de variedades resistentes a la sequía', why: 'Reduce directamente la sensibilidad del rendimiento al estrés hídrico.' },
      ],
    },
    actions: [
      { name: 'Subvenciones para la conversión a goteo', type: 'Política pública' },
      { name: 'Ensayos de variedades resistentes a la sequía', type: 'Agricultura' },
      { name: 'Red de sensores de humedad del suelo', type: 'Monitorización' },
    ],
    results: [
      { label: 'Consumo de agua por hectárea' },
      { label: 'Cobertura de riego por goteo' },
      { label: 'Variabilidad del rendimiento en años de sequía' },
    ],
    insight: {
      text: 'Las explotaciones que pasaron al goteo antes de adoptar variedades resistentes a la sequía registraron el mayor ahorro combinado de agua; ambas medidas parecen reforzarse en lugar de sustituirse.',
      uncertainty: 'La variabilidad del rendimiento se estima a partir de una muestra de 280 explotaciones inscritas en el programa de subvención, que puede no representar a las explotaciones no participantes.',
    },
    related: [
      { action: 'Conversión a riego por goteo', outcomeLabel: 'Consumo de agua por hectárea' },
      { action: 'Variedades resistentes a la sequía', outcomeLabel: 'Variabilidad del rendimiento' },
      { action: 'Seguimiento de la humedad del suelo', outcomeLabel: 'Consumo de agua por hectárea' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Aguas residuales tratadas reutilizadas',
    baselineNote: 'Región de Murcia, 2024, principalmente para riego',
    intro:
      'Murcia ya reutiliza más aguas residuales tratadas que la mayor parte de Europa, pero la capacidad de reutilización ha tocado techo, porque la demanda crece más rápido de lo que pueden ampliarse las plantas de tratamiento.',
    ingredients: {
      hazard: [
        { name: 'Déficit de precipitación plurianual', why: 'Determina la presión sobre las fuentes no convencionales.' },
        { name: 'Tendencia de las aportaciones a los embalses', why: 'Una tendencia a la baja indica que la reutilización deberá cubrir una parte creciente de la demanda.' },
      ],
      exposure: [
        { name: 'Demanda cubierta con agua reutilizada', why: 'Muestra cuánto depende ya el suministro actual de la reutilización.' },
        { name: 'Usuarios agrícolas con agua reutilizada', why: 'Concentración de la dependencia entre los usuarios de riego.' },
      ],
      vulnerability: [
        { name: 'Margen de capacidad de las plantas de tratamiento', why: 'Un margen escaso significa que la capacidad de reutilización no puede absorber un nuevo aumento de la demanda.' },
        { name: 'Exposición al coste de la desalación', why: 'La principal fuente de reserva es también la más cara y con mayor consumo energético.' },
      ],
      adaptation: [
        { name: 'Aguas residuales tratadas reutilizadas', why: 'Medida directa del suministro no convencional que sustituye a la demanda de agua dulce.' },
        { name: 'Capacidad de la infraestructura de reutilización', why: 'Sigue si la capacidad de tratamiento avanza al ritmo de la demanda.' },
      ],
    },
    actions: [
      { name: 'Ampliación de la planta de tratamiento terciario', type: 'Infraestructura' },
      { name: 'Red de distribución de agua reutilizada', type: 'Infraestructura' },
      { name: 'Incentivo a la reutilización agrícola', type: 'Política pública' },
    ],
    results: [
      { label: 'Aguas residuales tratadas reutilizadas' },
      { label: 'Demanda de agua dulce compensada' },
      { label: 'Margen de capacidad de tratamiento' },
    ],
    insight: {
      text: 'Los volúmenes reutilizados siguen aumentando, pero el margen de capacidad, cada vez más ajustado, es lo que hay que vigilar; sin una nueva ampliación de las plantas, el crecimiento de la reutilización debería estancarse en dos o tres temporadas.',
      uncertainty: 'El margen de capacidad se modela a partir de cifras declaradas por los operadores y no ha sido auditado de forma independiente desde 2023.',
    },
    related: [
      { action: 'Ampliación de la red de reutilización', outcomeLabel: 'Aguas residuales reutilizadas' },
      { action: 'Ampliación de la planta de tratamiento', outcomeLabel: 'Margen de capacidad' },
      { action: 'Incentivo a la reutilización agrícola', outcomeLabel: 'Demanda de agua dulce compensada' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Tierras cultivadas en monocultivo continuo',
    baselineNote: 'Tierras bajas del Véneto, 2024',
    intro:
      'Casi la mitad de las tierras cultivadas de las tierras bajas del Véneto siguen en rotación continua de maíz, un sistema cada vez más expuesto al estrés térmico y al estrés hídrico estival en el mismo año.',
    ingredients: {
      hazard: [
        { name: 'Días de estrés térmico en la temporada de cultivo', why: 'Causa directamente pérdidas de rendimiento en cultivos sensibles al calor.' },
        { name: 'Déficit de precipitación estival', why: 'Agrava el estrés térmico durante la misma ventana crítica de crecimiento.' },
      ],
      exposure: [
        { name: 'Superficie en rotación de monocultivo', why: 'Una elección de cultivo concentrada concentra el riesgo climático.' },
        { name: 'Renta agrícola dependiente de un solo cultivo', why: 'La exposición financiera refleja la exposición agronómica.' },
      ],
      vulnerability: [
        { name: 'Proporción de pequeñas explotaciones', why: 'Las pequeñas explotaciones tienen menos capacidad para absorber el coste de pasar a la diversificación.' },
        { name: 'Acceso a mercados para otros cultivos', why: 'La diversificación solo es rentable si existe un comprador para el nuevo cultivo.' },
      ],
      adaptation: [
        { name: 'Superficie en rotación diversificada', why: 'Sigue la adopción de la práctica de adaptación central.' },
        { name: 'Explotaciones con un cultivo de renta secundario', why: 'Medida más directa de la reducción de riesgo lograda que la sola superficie.' },
      ],
    },
    actions: [
      { name: 'Servicio de asesoramiento a la diversificación', type: 'Extensión agraria' },
      { name: 'Desarrollo de mercados para otros cultivos', type: 'Mercado' },
      { name: 'Subvenciones de transición a la diversificación', type: 'Política pública' },
    ],
    results: [
      { label: 'Superficie en rotación diversificada' },
      { label: 'Explotaciones con un cultivo de renta secundario' },
      { label: 'Pérdida de rendimiento en años de estrés térmico' },
    ],
    insight: {
      text: 'Las explotaciones diversificadas con acompañamiento técnico tuvieron aproximadamente el doble de ganancia en estabilidad del rendimiento que las que solo recibieron subvenciones; el acceso al asesoramiento agronómico parece contar más que el importe de la subvención.',
      uncertainty: 'Las cifras de pérdida de rendimiento comparan un pequeño panel de explotaciones diversificadas con medias regionales, sin un grupo de control emparejado.',
    },
    related: [
      { action: 'Solo servicio de asesoramiento', outcomeLabel: 'Superficie en rotación diversificada' },
      { action: 'Desarrollo de mercados', outcomeLabel: 'Cultivo de renta secundario' },
      { action: 'Subvenciones de transición', outcomeLabel: 'Pérdida de rendimiento en años de estrés térmico' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Tierras cultivadas con cultivos de cobertura',
    baselineNote: 'Valonia, 2024',
    intro:
      'La materia orgánica del suelo ha disminuido en gran parte de las tierras de cultivo de Valonia en las últimas décadas, reduciendo la capacidad del suelo para retener agua tanto en época seca como durante lluvias intensas.',
    ingredients: {
      hazard: [
        { name: 'Índice de intensidad de la precipitación', why: 'Determina cuánta agua debe absorber el suelo en una ventana corta.' },
        { name: 'Días secos consecutivos', why: 'Define el componente de sequía del reto de retención de agua del suelo.' },
      ],
      exposure: [
        { name: 'Tierras cultivadas con estructura de suelo degradada', why: 'Identifica las tierras menos capaces de amortiguar cualquiera de los dos extremos.' },
        { name: 'Pendientes cultivadas propensas a la erosión', why: 'Agrava la pérdida de retención de agua por la pérdida de tierra fértil.' },
      ],
      vulnerability: [
        { name: 'Materia orgánica del suelo, explotaciones más frágiles', why: 'Las explotaciones que parten de los suelos más pobres acumulan riesgo más rápido.' },
        { name: 'Proporción de laboreo continuo', why: 'La práctica del laboreo es el principal motor de la degradación continua del suelo.' },
      ],
      adaptation: [
        { name: 'Cobertura de cultivos de cobertura', why: 'Sigue la práctica más directamente ligada a restaurar la capacidad de retención de agua del suelo.' },
        { name: 'Superficie en laboreo reducido o sin laboreo', why: 'Mide la adopción de la práctica complementaria de manejo del suelo.' },
      ],
    },
    actions: [
      { name: 'Subvención a los cultivos de cobertura', type: 'Política pública' },
      { name: 'Apoyo a la transición hacia el no laboreo', type: 'Política pública' },
      { name: 'Red de monitorización del suelo', type: 'Monitorización' },
    ],
    results: [
      { label: 'Tierras cultivadas con cultivos de cobertura' },
      { label: 'Materia orgánica del suelo, explotaciones seguidas' },
      { label: 'Escorrentía tras lluvias intensas' },
    ],
    insight: {
      text: 'La reducción de la escorrentía solo se volvió medible en la tercera temporada tras adoptar los cultivos de cobertura, una vez restaurada visiblemente la materia orgánica; el beneficio sigue al cambio de práctica con unos dos años de retraso.',
      uncertainty: 'La materia orgánica del suelo se muestrea anualmente en un subconjunto de seguimiento de 400 explotaciones; las medias regionales se extrapolan a partir de esa muestra.',
    },
    related: [
      { action: 'Subvención a los cultivos de cobertura', outcomeLabel: 'Cobertura de cultivos de cobertura' },
      { action: 'Transición hacia el no laboreo', outcomeLabel: 'Escorrentía tras lluvias intensas' },
      { action: 'Red de monitorización del suelo', outcomeLabel: 'Materia orgánica del suelo' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Explotaciones cubiertas por seguro indexado al clima',
    baselineNote: 'Apulia, 2024',
    intro:
      'La tasa de contratación del seguro de cosechas indexado al clima en Apulia sigue siendo baja frente a la creciente exposición tanto a la sequía como a las heladas tardías, dejando a muchas explotaciones financieramente expuestas a una sola mala temporada.',
    ingredients: {
      hazard: [
        { name: 'Fiabilidad de las previsiones estacionales', why: 'Determina el margen de anticipación que la alerta temprana puede ofrecer realmente.' },
        { name: 'Frecuencia de episodios combinados de calor y sequía', why: 'La combinación de riesgos exacta para la que se tarifan los productos de seguro.' },
      ],
      exposure: [
        { name: 'Superficie cultivada sin asegurar', why: 'Medida directa de la exposición financiera a una mala temporada.' },
        { name: 'Explotaciones sin suscripción a previsiones', why: 'Identifica a las explotaciones fuera del circuito de información de alerta temprana.' },
      ],
      vulnerability: [
        { name: 'Ratio deuda/ingresos de las explotaciones', why: 'Determina cuánto puede amenazar la viabilidad de la explotación una sola mala temporada.' },
        { name: 'Proporción de pequeñas explotaciones', why: 'Las pequeñas explotaciones suelen ser las menos capaces de autoasegurarse mediante el ahorro.' },
      ],
      adaptation: [
        { name: 'Contratación del seguro', why: 'Sigue la adopción del principal instrumento de resiliencia financiera.' },
        { name: 'Suscriptores de previsiones estacionales', why: 'Mide el alcance del servicio de asesoramiento de alerta temprana.' },
      ],
    },
    actions: [
      { name: 'Subvención al seguro indexado al clima', type: 'Política pública' },
      { name: 'Servicio de asesoramiento en previsiones estacionales', type: 'Alerta temprana' },
      { name: 'Programa de sensibilización de cooperativas', type: 'Extensión agraria' },
    ],
    results: [
      { label: 'Contratación del seguro' },
      { label: 'Suscriptores de previsiones' },
      { label: 'Superficie cultivada sin asegurar' },
    ],
    insight: {
      text: 'La contratación avanzó más rápido gracias a la sensibilización de cooperativas que solo con la subvención; los agricultores fueron más propensos a contratar tras oír a un vecino que había recibido una indemnización.',
      uncertainty: 'Las cifras de contratación son autodeclaradas por las aseguradoras; las comparaciones entre regiones deben considerarse indicativas y no precisas.',
    },
    related: [
      { action: 'Servicio de asesoramiento en previsiones', outcomeLabel: 'Suscriptores de previsiones' },
      { action: 'Sensibilización de cooperativas', outcomeLabel: 'Contratación del seguro' },
      { action: 'Solo subvención al seguro', outcomeLabel: 'Contratación del seguro' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Superficie forestal con alta carga de combustible',
    baselineNote: 'Provenza-Alpes-Costa Azul, 2024',
    intro:
      'Décadas de retroceso del pastoreo y la gestión forestal han dejado amplias zonas forestales de Provenza con cargas de combustible densas y continuas, permitiendo que los incendios se propaguen más rápido y ardan con más intensidad.',
    ingredients: {
      hazard: [
        { name: 'Índice meteorológico de riesgo de incendio', why: 'Combina temperatura, humedad y viento en una medida diaria estándar del peligro de incendio.' },
        { name: 'Contenido de humedad del combustible', why: 'El factor físico directo de la facilidad con la que la vegetación se inflama y propaga el fuego.' },
      ],
      exposure: [
        { name: 'Superficie forestal en la interfaz urbano-forestal', why: 'Donde combustible y viviendas se solapan, las consecuencias de un foco son mayores.' },
        { name: 'Superficie de alta carga de combustible sin tratar', why: 'Define el alcance de la tarea de reducción de combustible pendiente.' },
      ],
      vulnerability: [
        { name: 'Tasa de abandono de tierras', why: 'Las tierras agrícolas abandonadas son un motor importante de la acumulación de combustible.' },
        { name: 'Comunidades con acceso de una sola vía', why: 'Las rutas de evacuación limitadas agravan las consecuencias de un incendio rápido.' },
      ],
      adaptation: [
        { name: 'Longitud de la red de cortafuegos', why: 'Sigue la medida física principal para frenar la propagación del fuego.' },
        { name: 'Superficie en quema prescrita/pastoreo', why: 'Mide la reducción activa de la carga de combustible más allá de los cortafuegos pasivos.' },
      ],
    },
    actions: [
      { name: 'Ampliación de la red de cortafuegos', type: 'Gestión del territorio' },
      { name: 'Programa de pastoreo dirigido', type: 'Gestión del territorio' },
      { name: 'Proyecto piloto de quema prescrita', type: 'Gestión del territorio' },
    ],
    results: [
      { label: 'Superficie forestal con alta carga de combustible' },
      { label: 'Longitud de la red de cortafuegos' },
      { label: 'Superficie en pastoreo dirigido' },
    ],
    insight: {
      text: 'Los cortafuegos combinados con pastoreo dirigido redujeron la carga de combustible cerca de un 40 % más rápido que los cortafuegos por sí solos, aunque el crecimiento de la superficie pastoreada se ha ralentizado a medida que las tierras más accesibles ya están comprometidas.',
      uncertainty: 'La carga de combustible se estima a partir de levantamientos LiDAR periódicos, aproximadamente cada dos años; la evolución interanual se interpola entre fechas de levantamiento.',
    },
    related: [
      { action: 'Programa de quema prescrita', outcomeLabel: 'Superficie con alta carga de combustible' },
      { action: 'Ampliación de cortafuegos', outcomeLabel: 'Longitud de la red de cortafuegos' },
      { action: 'Pastoreo dirigido', outcomeLabel: 'Superficie en pastoreo dirigido' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Tiempo medio de primera intervención',
    baselineNote: 'Zonas de alto riesgo, Andalucía, 2024',
    intro:
      'El tiempo medio de intervención en las zonas de alto riesgo ha caído mucho desde la puesta en marcha de una red de detección por satélite y cámaras, aunque persisten lagunas de cobertura en las zonas forestales más remotas.',
    ingredients: {
      hazard: [
        { name: 'Índice meteorológico de riesgo de incendio', why: 'Los días de alto peligro son aquellos en los que más importa una detección rápida.' },
        { name: 'Densidad histórica de focos de incendio', why: 'Identifica dónde la inversión en detección tiene el mejor retorno esperado.' },
      ],
      exposure: [
        { name: 'Superficie forestal sin cobertura de cámaras', why: 'Las lagunas de detección se traducen directamente en una intervención más lenta.' },
        { name: 'Comunidades a más de 20 minutos de intervención', why: 'Define a la población más expuesta a una primera intervención lenta.' },
      ],
      vulnerability: [
        { name: 'Zonas con una sola vía de acceso', why: 'Ralentiza tanto la llegada de los equipos de detección como la evacuación.' },
        { name: 'Zonas de respuesta dependientes de voluntarios', why: 'La capacidad de respuesta es menor donde los equipos profesionales están más lejos.' },
      ],
      adaptation: [
        { name: 'Cobertura de la red de detección', why: 'Sigue la proporción de bosque de alto riesgo bajo vigilancia activa.' },
        { name: 'Tiempo medio de primera intervención', why: 'El resultado que la inversión en detección pretende mejorar.' },
      ],
    },
    actions: [
      { name: 'Red de detección por satélite y cámaras', type: 'Monitorización' },
      { name: 'Base adicional de helicópteros de respuesta rápida', type: 'Intervención' },
      { name: 'Ampliación de la formación de equipos voluntarios', type: 'Preparación' },
    ],
    results: [
      { label: 'Tiempo medio de primera intervención' },
      { label: 'Cobertura de la red de detección' },
      { label: 'Superficie quemada por foco' },
    ],
    insight: {
      text: 'La superficie quemada por foco cayó más en las zonas que ganaron tanto cobertura de cámaras como una base de helicópteros más cercana; la detección por sí sola, sin un medio de intervención más rápido cerca, mostró un efecto menor.',
      uncertainty: 'La superficie quemada por foco es sensible a la variabilidad meteorológica anual; el suavizado plurianual reduce ese ruido sin eliminarlo.',
    },
    related: [
      { action: 'Red de detección por cámaras', outcomeLabel: 'Cobertura de detección' },
      { action: 'Adición de una base de helicópteros', outcomeLabel: 'Tiempo de primera intervención' },
      { action: 'Formación de equipos voluntarios', outcomeLabel: 'Superficie quemada por foco' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Viviendas con zona defendible despejada',
    baselineNote: 'Interfaz urbano-forestal, Ática',
    intro:
      'La mayoría de las viviendas en la interfaz urbano-forestal del Ática aún no tienen una zona defendible despejada, y muchas comunidades nunca han ensayado una ruta de evacuación.',
    ingredients: {
      hazard: [
        { name: 'Índice meteorológico de riesgo de incendio', why: 'Define la frecuencia de las condiciones para las que las comunidades deben estar preparadas.' },
        { name: 'Distancia de proyección de pavesas', why: 'Determina a qué distancia del frente de fuego una vivienda sigue en riesgo.' },
      ],
      exposure: [
        { name: 'Viviendas en la interfaz urbano-forestal', why: 'La población que este caso de adaptación está pensado específicamente para proteger.' },
        { name: 'Comunidades con una única ruta de evacuación', why: 'Concentra las consecuencias si esa ruta queda bloqueada.' },
      ],
      vulnerability: [
        { name: 'Hogares sin plan contra incendios', why: 'La falta de plan es el predictor más fuerte de una evacuación tardía.' },
        { name: 'Residentes mayores o con movilidad reducida', why: 'Una evacuación más lenta agrava las consecuencias de un incendio rápido.' },
      ],
      adaptation: [
        { name: 'Cumplimiento de la zona defendible', why: 'La principal medida a nivel de vivienda que reduce el riesgo de ignición por pavesas.' },
        { name: 'Hogares con un plan de evacuación ensayado', why: 'Sigue la preparación a nivel comunitario, no solo la zona física.' },
      ],
    },
    actions: [
      { name: 'Programa de subvención e inspección de zona defendible', type: 'Política pública' },
      { name: 'Simulacros de evacuación comunitarios', type: 'Preparación' },
      { name: 'Red de referentes de incendios de barrio', type: 'Comunidad' },
    ],
    results: [
      { label: 'Cumplimiento de la zona defendible' },
      { label: 'Hogares con un plan de evacuación' },
      { label: 'Estructuras perdidas por evento' },
    ],
    insight: {
      text: 'Los barrios con un referente de incendios activo registraron tasas de cumplimiento aproximadamente un 50 % más altas que los que solo contaban con el programa de subvención; un contacto local de confianza parece contar más que la obligación de inspección.',
      uncertainty:
        'Las cifras de estructuras perdidas proceden de un pequeño número de eventos en tres temporadas y son sensibles al lugar exacto donde ocurrieron esos incendios.',
    },
    related: [
      { action: 'Red de referentes de incendios', outcomeLabel: 'Cumplimiento de la zona defendible' },
      { action: 'Simulacros de evacuación', outcomeLabel: 'Hogares con un plan' },
      { action: 'Programa de subvención e inspección', outcomeLabel: 'Estructuras perdidas por evento' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Litoral que retrocede más de un metro al año',
    baselineNote: 'Costa de Zelanda, 2024',
    intro:
      'Casi un tercio del litoral abierto de Zelanda retrocede ahora más de un metro al año, situando una proporción creciente de las infraestructuras costeras dentro de la zona tampón de erosión definida hace décadas.',
    ingredients: {
      hazard: [
        { name: 'Velocidad de retroceso de la línea de costa', why: 'Medida física directa del peligro de erosión.' },
        { name: 'Frecuencia de mareas de tempestad', why: 'Las tormentas convierten la erosión gradual en pérdida súbita.' },
      ],
      exposure: [
        { name: 'Bienes en la zona tampón de erosión', why: 'Bienes e infraestructuras en riesgo dentro de la zona de retroceso proyectada.' },
        { name: 'Población en zonas costeras bajas', why: 'Residentes expuestos simultáneamente a la erosión y a la inundación marina.' },
      ],
      vulnerability: [
        { name: 'Dependencia de una única vía de acceso', why: 'Las comunidades costeras suelen tener rutas limitadas de evacuación y abastecimiento.' },
        { name: 'Economía local dependiente del turismo', why: 'La erosión amenaza el atractivo de playa del que depende la economía local.' },
      ],
      adaptation: [
        { name: 'Volumen de regeneración de arena', why: 'La medida principal usada para compensar la erosión en este litoral.' },
        { name: 'Litoral bajo zona tampón gestionada', why: 'Sigue la proporción de litoral con un plan formal de gestión de la erosión.' },
      ],
    },
    actions: [
      { name: 'Programa de regeneración de arena', type: 'Solución basada en la naturaleza' },
      { name: 'Refuerzo de dunas', type: 'Infraestructura' },
      { name: 'Actualización de la zonificación tampón costera', type: 'Política pública' },
    ],
    results: [
      { label: 'Litoral que retrocede más de 1 m/año' },
      { label: 'Litoral bajo zona tampón gestionada' },
      { label: 'Bienes en la zona tampón de erosión' },
    ],
    insight: {
      text: 'Los tramos que se beneficiaron tanto de la regeneración como del refuerzo de dunas muestran una estabilización de la erosión, mientras que los tramos solo regenerados siguen retrocediendo, aunque más despacio.',
      uncertainty: 'Las tasas de retroceso se miden mediante levantamiento aéreo anual; el impacto de una tormenta puede distorsionar temporalmente la lectura de un solo año.',
    },
    related: [
      { action: 'Refuerzo de dunas', outcomeLabel: 'Velocidad de retroceso de la línea de costa' },
      { action: 'Actualización de la zonificación tampón', outcomeLabel: 'Litoral bajo zona tampón gestionada' },
      { action: 'Regeneración de arena', outcomeLabel: 'Bienes en la zona tampón de erosión' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Litoral con protección adecuada frente a inundación marina',
    baselineNote: 'Costa de Apulia, 2024',
    intro:
      'Algo más de la mitad del litoral urbanizado de Apulia cumple actualmente la norma regional actualizada de protección frente a inundación marina, tras una serie de eventos de inundación costera dañinos en la última década.',
    ingredients: {
      hazard: [
        { name: 'Altura de inundación, evento de referencia', why: 'Define el umbral físico para el que se dimensionan las defensas costeras.' },
        { name: 'Tendencia de la subida del nivel del mar', why: 'Eleva regularmente el nivel de referencia que las defensas deben superar.' },
      ],
      exposure: [
        { name: 'Bienes tras defensas no conformes', why: 'Bienes aún expuestos pese a una protección existente pero insuficiente.' },
        { name: 'Infraestructuras críticas en zona de inundación marina', why: 'Puertos, redes eléctricas e hídricas generan consecuencias más allá del daño directo.' },
      ],
      vulnerability: [
        { name: 'Defensas técnicas envejecidas', why: 'Los diques más antiguos a menudo se diseñaron con una norma histórica más baja.' },
        { name: 'Escaso amortiguador natural restante', why: 'Donde han desaparecido dunas o humedales, las defensas técnicas soportan toda la carga.' },
      ],
      adaptation: [
        { name: 'Litoral conforme a la norma de protección', why: 'El resultado principal en torno al que se construye este caso de adaptación.' },
        { name: 'Longitud de defensa híbrida', why: 'Sigue la adopción del enfoque combinado técnico y basado en la naturaleza, el de mejor comportamiento en eventos extremos.' },
      ],
    },
    actions: [
      { name: 'Refuerzo de dique', type: 'Infraestructura' },
      { name: 'Restauración de litoral vivo y humedal', type: 'Solución basada en la naturaleza' },
      { name: 'Mejora de la obra de protección contra inundación marina', type: 'Infraestructura' },
    ],
    results: [
      { label: 'Litoral conforme a la norma de inundación marina' },
      { label: 'Longitud de defensa híbrida' },
      { label: 'Bienes tras defensas no conformes' },
    ],
    insight: {
      text: 'Los tramos híbridos resistieron mejor durante el evento de inundación marina de 2023 que los tramos solo técnicos de exposición comparable, reforzando el argumento a favor de combinar restauración de humedales e infraestructura dura en lugar de elegir una u otra.',
      uncertainty: 'La comparación de rendimiento se basa en un único evento de tormenta; se necesitan más eventos antes de considerar la ventaja híbrida estadísticamente sólida.',
    },
    related: [
      { action: 'Mejora de la obra de protección', outcomeLabel: 'Litoral conforme a la norma' },
      { action: 'Restauración de humedal', outcomeLabel: 'Longitud de defensa híbrida' },
      { action: 'Refuerzo de dique', outcomeLabel: 'Bienes tras defensas no conformes' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Hogares en zona de retirada de muy alto riesgo',
    baselineNote: 'Franja costera del delta del Ebro, 2024',
    intro:
      'Un tramo definido del litoral del delta del Ebro se proyecta ahora por debajo del nivel de las mareas ordinarias dentro de 30 años según el escenario de subida del nivel del mar adoptado por la región, activando el primer proceso formal de retirada gestionada planificada de este tipo en el país.',
    ingredients: {
      hazard: [
        { name: 'Subida del nivel del mar proyectada a 30 años', why: 'Define el horizonte de planificación y el alcance geográfico de la retirada.' },
        { name: 'Frecuencia de inundaciones de molestia', why: 'Una señal temprana y tangible del cambio de referencia en la zona de retirada.' },
      ],
      exposure: [
        { name: 'Hogares en zona de retirada proyectada', why: 'La población a la que este proceso de planificación pretende acompañar.' },
        { name: 'Infraestructuras públicas en zona de retirada', why: 'Carreteras, redes y colegios que también tendrán que reubicarse o darse de baja.' },
      ],
      vulnerability: [
        { name: 'Propietarios sin ahorros para la reubicación', why: 'La capacidad financiera determina si la retirada es voluntaria o forzada.' },
        { name: 'Residencia multigeneracional', why: 'Los hogares más arraigados suelen afrontar un coste no financiero mayor por la reubicación.' },
      ],
      adaptation: [
        { name: 'Hogares inscritos en el programa de reubicación', why: 'Sigue la adopción voluntaria del principal instrumento de política.' },
        { name: 'Plan de uso del suelo adoptado para las tierras costeras liberadas', why: 'Determina si a la retirada le sigue un destino claro y planificado para esas tierras.' },
      ],
    },
    actions: [
      { name: 'Puesta en marcha del proceso de planificación de la retirada gestionada', type: 'Política pública' },
      { name: 'Programa voluntario de compensación por reubicación', type: 'Política pública' },
      { name: 'Plan de renaturalización de las tierras liberadas', type: 'Solución basada en la naturaleza' },
    ],
    results: [
      { label: 'Hogares inscritos' },
      { label: 'Frecuencia de inundaciones de molestia' },
      { label: 'Tierras liberadas bajo plan de renaturalización' },
    ],
    insight: {
      text: 'La inscripción avanza de forma constante pero se mantiene muy por debajo de la proporción de hogares identificados como de mayor riesgo por la proyección; los planificadores señalan que el nivel de compensación, más que la conciencia del riesgo, es ahora el principal freno para una adopción más rápida.',
      uncertainty:
        'Este es el primer programa de retirada gestionada de este tipo en el país; los datos comparables sobre resultados a largo plazo para los hogares reubicados siguen siendo limitados.',
    },
    related: [
      { action: 'Zonificación tampón costera', outcomeLabel: 'Hogares inscritos' },
      { action: 'Renaturalización de tierras liberadas', outcomeLabel: 'Tierras bajo plan de renaturalización' },
      { action: 'Programa de compensación por reubicación', outcomeLabel: 'Hogares inscritos' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Cobertura de superficies impermeables',
    baselineNote: 'Núcleo metropolitano de Múnich, 2024',
    intro:
      'El núcleo urbano de Múnich sigue muy sellado con hormigón, lo que limita tanto el drenaje natural como la refrigeración pasiva, justo cuando las olas de calor estivales y las lluvias intensas son cada vez más frecuentes.',
    ingredients: {
      hazard: [
        { name: 'Frecuencia de episodios combinados de calor y lluvias intensas', why: 'Las ciudades afrontan ahora ambos peligros en la misma temporada, a veces en la misma semana.' },
        { name: 'Caudal punta de aguas pluviales', why: 'Define la carga de drenaje que las infraestructuras verdes deben absorber.' },
      ],
      exposure: [
        { name: 'Cobertura de superficies impermeables', why: 'Factor directo tanto de la escorrentía como de la retención de calor.' },
        { name: 'Población en barrios con poca cobertura vegetal', why: 'Identifica a los residentes sin los beneficios conjuntos de refrigeración y drenaje.' },
      ],
      vulnerability: [
        { name: 'Barrios por debajo del umbral de zonas verdes', why: 'Señala dónde es mayor la brecha de calidad de vida y resiliencia.' },
        { name: 'Zonas en riesgo de desbordamiento del alcantarillado unitario', why: 'Las redes de drenaje más antiguas agravan la exposición a la escorrentía.' },
      ],
      adaptation: [
        { name: 'Superficie de infraestructuras verdes', why: 'Sigue la superficie combinada de parques, cubiertas verdes y cunetas ajardinadas.' },
        { name: 'Conversión a superficies permeables', why: 'Mide la reducción directa de la superficie impermeable causante de ambos peligros.' },
      ],
    },
    actions: [
      { name: 'Obligación de cubierta verde en nuevas construcciones', type: 'Regulación' },
      { name: 'Programa de cunetas ajardinadas', type: 'Solución basada en la naturaleza' },
      { name: 'Renovación con pavimentos permeables', type: 'Infraestructura' },
    ],
    results: [
      { label: 'Cobertura de superficies impermeables' },
      { label: 'Superficie de infraestructuras verdes' },
      { label: 'Caudal punta de aguas pluviales' },
    ],
    insight: {
      text: 'La reducción de la escorrentía se concentró en los barrios que combinaron cunetas ajardinadas y pavimentos permeables; las cubiertas verdes por sí solas, aunque útiles para la refrigeración, mostraron un efecto de drenaje menor.',
      uncertainty: 'Las cifras de escorrentía se modelan a partir de una simulación hidrológica calibrada en un subconjunto de puntos de salida monitorizados, no medidos en toda la ciudad.',
    },
    related: [
      { action: 'Programa de cunetas ajardinadas', outcomeLabel: 'Caudal punta de aguas pluviales' },
      { action: 'Renovación con pavimentos permeables', outcomeLabel: 'Cobertura de superficies impermeables' },
      { action: 'Obligación de cubierta verde', outcomeLabel: 'Superficie de infraestructuras verdes' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Subestaciones eléctricas en zona de riesgo de inundación',
    baselineNote: 'Red metropolitana de Tesalónica, 2024',
    intro:
      'Una parte importante de las subestaciones eléctricas y estaciones de bombeo de Tesalónica se encuentra en zonas de riesgo de inundación cartografiadas, creando una vía de fallo combinado en la que una inundación puede cortar a la vez la electricidad y el agua.',
    ingredients: {
      hazard: [
        { name: 'Coincidencia de peligros combinados', why: 'El riesgo específico es el fallo simultáneo de dos sistemas, no uno u otro por separado.' },
        { name: 'Frecuencia de vientos extremos e inundaciones', why: 'Los dos tipos de peligro con más probabilidad de perturbar las infraestructuras a la vez.' },
      ],
      exposure: [
        { name: 'Instalaciones críticas en zona de peligro', why: 'Subestaciones, estaciones de bombeo y depósitos situados en las zonas de riesgo cartografiadas.' },
        { name: 'Población servida por activos de punto único de fallo', why: 'Muestra cuántos residentes dependen de infraestructuras sin redundancia.' },
      ],
      vulnerability: [
        { name: 'Instalaciones sin alimentación de respaldo', why: 'Determina si un solo fallo se convierte en una avería de servicio más amplia.' },
        { name: 'Proporción de infraestructura envejecida', why: 'Los activos más antiguos suelen ser menos resilientes ante un estrés combinado.' },
      ],
      adaptation: [
        { name: 'Instalaciones críticas reforzadas o reubicadas', why: 'Medida directa de la reducción de exposición para los activos de mayores consecuencias.' },
        { name: 'Instalaciones con alimentación de respaldo o redundancia', why: 'Sigue la medida que limita el alcance de un fallo en cascada.' },
      ],
    },
    actions: [
      { name: 'Programa de protección frente a inundación de subestaciones', type: 'Infraestructura' },
      { name: 'Alimentación de respaldo, estaciones de bombeo', type: 'Infraestructura' },
      { name: 'Reubicación de activos críticos, 2 instalaciones', type: 'Infraestructura' },
    ],
    results: [
      { label: 'Subestaciones en zona de riesgo de inundación' },
      { label: 'Instalaciones con alimentación de respaldo' },
      { label: 'Incidentes de fallo combinado al año' },
    ],
    insight: {
      text: 'La instalación de alimentación de respaldo produjo la reducción más rápida de incidentes de fallo combinado; la protección frente a inundación de cada subestación individual lleva más tiempo y se despliega en un programa plurianual.',
      uncertainty: 'Los recuentos de incidentes de fallo combinado se basan en los registros de incidencias de los operadores, que pueden subestimar los cortes breves que se resuelven por sí solos.',
    },
    related: [
      { action: 'Protección frente a inundación de subestaciones', outcomeLabel: 'Subestaciones en zona de riesgo' },
      { action: 'Instalación de alimentación de respaldo', outcomeLabel: 'Instalaciones con alimentación de respaldo' },
      { action: 'Reubicación de activos críticos', outcomeLabel: 'Incidentes de fallo combinado' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Departamentos con un registro de riesgo climático compartido',
    baselineNote: 'Área metropolitana de Lyon, 2024',
    intro:
      'La información sobre riesgo climático en el área metropolitana de Lyon ha estado históricamente en manos separadas de los departamentos de transporte, agua, salud y urbanismo, ralentizando la respuesta coordinada ante eventos combinados.',
    ingredients: {
      hazard: [
        { name: 'Frecuencia de eventos multipeligro', why: 'Las carencias de gobernanza importan más cuando varios departamentos deben responder a la vez.' },
        { name: 'Tiempo de respuesta interdepartamental, probado en simulacro', why: 'Medida directa de la calidad de coordinación real de la estructura de gobernanza actual.' },
      ],
      exposure: [
        { name: 'Población servida por zonas de respuesta no coordinadas', why: 'Donde los límites administrativos no coinciden con la geografía de un evento combinado.' },
        { name: 'Departamentos sin datos de riesgo compartidos', why: 'Define el alcance de la brecha de coordinación que aborda este caso de adaptación.' },
      ],
      vulnerability: [
        { name: 'Zonas de peligro superpuestas entre límites departamentales', why: 'Explica por qué la planificación de un solo departamento no capta el riesgo combinado.' },
        { name: 'Falta de protocolo conjunto de mando de operaciones', why: 'Una carencia de gobernanza precisa y corregible, no un problema general de capacidad.' },
      ],
      adaptation: [
        { name: 'Departamentos con un registro de riesgo climático compartido', why: 'La medida estructural central de la gobernanza integrada.' },
        { name: 'Simulacros conjuntos de respuesta multipeligro realizados', why: 'Sigue si los datos compartidos se traducen en una coordinación realmente ensayada.' },
      ],
    },
    actions: [
      { name: 'Plataforma compartida de datos de riesgo climático', type: 'Gobernanza' },
      { name: 'Adopción del protocolo conjunto de mando de operaciones', type: 'Gobernanza' },
      { name: 'Simulacros de respuesta interdepartamentales', type: 'Preparación' },
    ],
    results: [
      { label: 'Departamentos con registro de riesgo compartido' },
      { label: 'Tiempo de respuesta interdepartamental, simulacro' },
      { label: 'Simulacros conjuntos realizados al año' },
    ],
    insight: {
      text: 'Los tiempos de respuesta probados en simulacro mejoraron más tras la adopción del protocolo conjunto de mando, no solo por compartir datos; la coordinación realmente ensayada contó más que los paneles compartidos por sí mismos.',
      uncertainty: 'Las cifras de tiempo de respuesta proceden de simulacros programados, que pueden no reflejar plenamente la coordinación bajo la presión de un evento real.',
    },
    related: [
      { action: 'Plataforma compartida de datos de riesgo', outcomeLabel: 'Departamentos con registro compartido' },
      { action: 'Simulacros de respuesta conjuntos', outcomeLabel: 'Tiempo de respuesta, simulacro' },
      { action: 'Protocolo de mando de operaciones', outcomeLabel: 'Tiempo de respuesta, simulacro' },
    ],
  },
}
