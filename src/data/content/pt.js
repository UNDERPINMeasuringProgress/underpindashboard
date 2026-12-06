// Portuguese content overrides. See contentLookup.js for how these merge
// with the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'Nas bacias fluviais e cidades costeiras da Europa, precipitações extremas mais frequentes e a subida do nível do mar estão a levar o risco de inundação para além dos padrões históricos. Estes casos de adaptação cobrem as principais vias de adaptação: proteger pessoas e bens, preparar as comunidades para reagir, restaurar amortecedores naturais e modernizar os sistemas de drenagem de que as cidades dependem.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Reduzir a exposição da população a inundações',
        goal: 'Reduzir as pessoas e os bens expostos ao risco de inundação.',
        tags: ['Exposição', 'Uso do solo'],
      },
      'improve-flood-preparedness': {
        title: 'Melhorar a preparação para inundações',
        goal: 'Melhorar o alerta precoce e a preparação para emergências.',
        tags: ['Preparação', 'Alerta precoce'],
      },
      'nature-based-flood-protection': {
        title: 'Reforçar a proteção contra inundações baseada na natureza',
        goal: 'Usar a restauração de ecossistemas para reduzir os impactos das inundações.',
        tags: ['Adaptação', 'Soluções baseadas na natureza'],
      },
      'improve-urban-drainage': {
        title: 'Melhorar a drenagem urbana',
        goal: 'Reduzir os impactos das inundações pluviais na cidade.',
        tags: ['Infraestrutura', 'Urbano'],
      },
    },
  },
  extremeHeat: {
    intro:
      'As ondas de calor estão a tornar-se mais longas e intensas no sul e centro da Europa, sobrecarregando os sistemas de saúde pública e infraestruturas urbanas concebidas para um clima mais fresco. Estes casos de adaptação abordam a exposição urbana, a proteção dos residentes vulneráveis e o desempenho térmico dos edifícios.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Reduzir a exposição ao calor na cidade',
        goal: 'Baixar as temperaturas ambiente e de superfície em áreas urbanas densas.',
        tags: ['Exposição', 'Verde urbano'],
      },
      'protect-vulnerable-heat': {
        title: 'Proteger a população vulnerável das ondas de calor',
        goal: 'Melhorar o alerta precoce e a resposta de emergência para os residentes em risco.',
        tags: ['Preparação', 'Saúde pública'],
      },
      'building-thermal-resilience': {
        title: 'Melhorar a resiliência térmica dos edifícios',
        goal: 'Reduzir a exposição ao calor interior através de reabilitações e normas de conceção.',
        tags: ['Adaptação', 'Edifícios'],
      },
    },
  },
  drought: {
    intro:
      'A queda das precipitações e o aumento da procura de rega estão a pressionar os recursos hídricos da bacia mediterrânica. Estes casos de adaptação cobrem a redução da procura de água, a proteção da produção agrícola em anos secos e o desenvolvimento de fontes de água não convencionais.',
    recipes: {
      'water-use-efficiency': {
        title: 'Melhorar a eficiência no uso da água',
        goal: 'Reduzir a procura de água não agrícola e as perdas da rede.',
        tags: ['Adaptação', 'Abastecimento de água'],
      },
      'agricultural-drought-resilience': {
        title: 'Reforçar a resiliência agrícola à seca',
        goal: 'Manter a produção agrícola durante os anos secos.',
        tags: ['Adaptação', 'Agricultura'],
      },
      'increase-water-reuse': {
        title: 'Ampliar a reutilização de água',
        goal: 'Desenvolver fontes de água não convencionais para reduzir a dependência da chuva.',
        tags: ['Adaptação', 'Abastecimento de água'],
      },
    },
  },
  agriculture: {
    intro:
      'As alterações nos padrões de precipitação, o stress térmico e novas pressões de pragas estão a transformar o que os agricultores podem cultivar e como. Estes casos de adaptação cobrem a diversificação de culturas, a gestão conjunta do solo e da água, e o reforço das redes de segurança que ajudam as explorações a absorver uma má estação.',
    recipes: {
      'diversify-crops': {
        title: 'Diversificar culturas para a resiliência climática',
        goal: 'Reduzir o risco climático de depender de uma única cultura através da diversificação.',
        tags: ['Adaptação', 'Planeamento de culturas'],
      },
      'soil-water-management': {
        title: 'Melhorar a gestão do solo e da água',
        goal: 'Reforçar a resiliência do solo para amortecer tanto a seca como as chuvas intensas.',
        tags: ['Adaptação', 'Saúde do solo'],
      },
      'farmer-early-warning-insurance': {
        title: 'Reforçar o alerta precoce e o seguro para agricultores',
        goal: 'Ajudar as explorações a antecipar e absorver financeiramente uma má estação.',
        tags: ['Preparação', 'Transferência de risco'],
      },
    },
  },
  wildfire: {
    intro:
      'Estações secas mais longas e uma maior acumulação de combustível estão a alargar o risco de incêndio florestal no sul da Europa muito além do pico estival tradicional. Estes casos de adaptação abordam a redução da carga de combustível, a melhoria da deteção e resposta, e a preparação das comunidades que vivem na interface urbano-florestal.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Reduzir a carga de combustível florestal',
        goal: 'Reduzir o volume e a continuidade da vegetação combustível em áreas de alto risco.',
        tags: ['Redução de risco', 'Gestão do território'],
      },
      'wildfire-detection-response': {
        title: 'Melhorar a deteção precoce e a resposta a incêndios florestais',
        goal: 'Reduzir a propagação do fogo através de deteção mais rápida e primeira intervenção.',
        tags: ['Preparação', 'Alerta precoce'],
      },
      'community-wildfire-preparedness': {
        title: 'Reforçar a preparação comunitária contra incêndios florestais',
        goal: 'Reforçar a capacidade das comunidades em risco para se prepararem e sobreviverem a incêndios.',
        tags: ['Preparação', 'Comunidade'],
      },
    },
  },
  coastalRisks: {
    intro:
      'A subida do nível do mar, as marés de tempestade e a erosão costeira convergem nas costas baixas da Europa. Estes casos de adaptação cobrem a redução da exposição à erosão, o reforço das defesas costeiras e o planeamento das áreas onde o recuo é a opção mais resiliente a longo prazo.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Reduzir a exposição à erosão costeira',
        goal: 'Limitar o desenvolvimento e a exposição de bens em áreas costeiras em erosão ativa.',
        tags: ['Exposição', 'Uso do solo'],
      },
      'strengthen-coastal-defences': {
        title: 'Reforçar as defesas costeiras',
        goal: 'Combinar medidas de engenharia e baseadas na natureza para reduzir o impacto das marés de tempestade.',
        tags: ['Adaptação', 'Defesa costeira'],
      },
      'managed-retreat-planning': {
        title: 'Apoiar o planeamento do recuo gerido e da relocalização',
        goal: 'Planear e apoiar a relocalização das áreas costeiras de maior risco.',
        tags: ['Adaptação', 'Planeamento'],
      },
    },
  },
  urbanResilience: {
    intro:
      'As cidades concentram a exposição a quase todos os perigos climáticos ao mesmo tempo: calor, inundações e pressão sobre infraestruturas não concebidas para os extremos atuais. Estes casos de adaptação adotam uma abordagem transversal: tornar mais verde o tecido urbano, reforçar as infraestruturas críticas e governar o risco entre departamentos que trabalham demasiadas vezes de forma isolada.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Ampliar as infraestruturas verdes urbanas',
        goal: 'Ampliar as infraestruturas verdes para oferecer arrefecimento, drenagem e qualidade de vida em simultâneo.',
        tags: ['Adaptação', 'Verde urbano'],
      },
      'critical-infrastructure-resilience': {
        title: 'Reforçar a resiliência das infraestruturas críticas',
        goal: 'Reforçar as redes elétricas, de água e de transporte contra o stress climático combinado.',
        tags: ['Adaptação', 'Infraestrutura'],
      },
      'integrated-urban-risk-governance': {
        title: 'Melhorar a governação integrada do risco urbano',
        goal: 'Coordenar a gestão do risco climático entre os departamentos e agências da cidade.',
        tags: ['Governação', 'Preparação'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Pessoas em zonas de alto risco de inundação',
    baselineNote: 'Bacia do delta do Ebro, 2024',
    intro:
      'A exposição a inundações na bacia do delta do Ebro aumentou na última década, à medida que a urbanização avançou na planície aluvial mais rapidamente do que as obras de proteção. Cerca de um em cada seis residentes vive agora numa zona com pelo menos 1% de probabilidade anual de inundação.',
    ingredients: {
      hazard: [
        { name: 'Precipitação extrema', why: 'Determina com que frequência a chuva excede a capacidade de drenagem e do curso de água.' },
        { name: 'Frequência de inundações', why: 'Regista com que frequência o limiar centenário é agora ultrapassado.' },
      ],
      exposure: [
        { name: 'População exposta', why: 'Conta os residentes dentro das áreas de inundação modelizadas.' },
        { name: 'Bens expostos', why: 'Avalia edifícios e infraestruturas dentro dessas mesmas áreas.' },
      ],
      vulnerability: [
        { name: 'População vulnerável', why: 'Assinala os residentes com menor capacidade de evacuar ou recuperar.' },
        { name: 'Fatores socioeconómicos', why: 'Explica por que a mesma inundação afeta mais duramente algumas famílias.' },
      ],
      adaptation: [
        { name: 'População protegida', why: 'Conta os residentes atrás de defesas contra inundações em funcionamento.' },
        { name: 'Cobertura da proteção contra inundações', why: 'Parte da área exposta com uma barreira técnica ou baseada na natureza.' },
      ],
    },
    actions: [
      { name: 'Reforma do zonamento da planície aluvial', type: 'Política pública' },
      { name: 'Recompra de 340 propriedades de alto risco', type: 'Uso do solo' },
      { name: 'Restauração da planície aluvial, baixo Ebro', type: 'Solução baseada na natureza' },
      { name: 'Programa de incentivo à relocalização', type: 'Política pública' },
    ],
    results: [
      { label: 'População exposta' },
      { label: 'Bens expostos (relativo)' },
      { label: 'População protegida' },
    ],
    insight: {
      text: 'A exposição diminuiu mais rapidamente nos dois municípios que combinaram a reforma do zonamento com recompras, em vez de depender apenas de incentivos à relocalização. O projeto de restauração do baixo Ebro explica cerca de um terço da redução.',
      uncertainty:
        'As estimativas de exposição baseiam-se numa atualização de 2024 do registo de edifícios; os números anteriores a 2021 são modelizados a partir de dados cadastrais mais antigos e têm maior incerteza.',
    },
    related: [
      { action: 'Recompra e reconexão da planície aluvial', outcomeLabel: 'População exposta' },
      { action: 'Apenas reforma do zonamento', outcomeLabel: 'População exposta' },
      { action: 'Recompra e recuo do dique', outcomeLabel: 'Bens expostos' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'População coberta por alertas de inundação',
    baselineNote: 'Bacia do Loire, 2024',
    intro:
      'Os tempos de alerta na bacia do Loire têm sido historicamente demasiado curtos para famílias sem plano de evacuação próprio. Está a ser implementada uma modernização regional do alerta precoce numa bacia onde as cheias repentinas se podem formar em menos de seis horas.',
    ingredients: {
      hazard: [
        { name: 'Frequência de cheias repentinas', why: 'É exatamente para estes eventos súbitos que o alerta precoce deve ganhar tempo.' },
        { name: 'Velocidade de subida do nível do rio', why: 'O sinal físico que ativa um alerta antes do pico de cheia.' },
      ],
      exposure: [
        { name: 'População na bacia de alerta', why: 'Determina quantos residentes um alerta mais rápido poderia alcançar.' },
        { name: 'Famílias sem plano de inundação próprio', why: 'Um alerta só é útil se for seguido de uma ação já ensaiada.' },
      ],
      vulnerability: [
        { name: 'Residentes sem inscrição em alertas móveis', why: 'O principal canal usado agora para entregar um alerta atempado.' },
        { name: 'Famílias com mobilidade reduzida', why: 'A evacuação demora mais tempo, pelo que estas famílias devem ser alertadas primeiro.' },
      ],
      adaptation: [
        { name: 'População coberta por alertas de inundação', why: 'Acompanha o alcance do próprio sistema de alerta precoce.' },
        { name: 'Famílias com plano de inundação ensaiado', why: 'Mede se a cobertura se traduz realmente em preparação.' },
      ],
    },
    actions: [
      { name: 'Modernização da rede de estações de medição', type: 'Monitorização' },
      { name: 'Campanha de inscrição em alertas móveis', type: 'Alerta precoce' },
      { name: 'Sensibilização das famílias para o plano de inundação', type: 'Preparação' },
    ],
    results: [
      { label: 'População coberta por alertas' },
      { label: 'Famílias com plano de inundação' },
      { label: 'Tempo médio de alerta' },
    ],
    insight: {
      text: 'As famílias inscritas em alertas móveis tinham cerca de três vezes mais probabilidade de também completar um plano de inundação; as duas medidas reforçaram-se mutuamente em vez de serem adotadas de forma independente.',
      uncertainty:
        'Os tempos de alerta provêm dos registos do sistema de medição-alerta; o tempo de reação real das famílias não foi testado de forma independente no terreno.',
    },
    related: [
      { action: 'Rede de estações + alertas móveis', outcomeLabel: 'Cobertura de alertas' },
      { action: 'Apenas sensibilização das famílias', outcomeLabel: 'Famílias com um plano' },
      { action: 'Estações + sensibilização combinadas', outcomeLabel: 'Tempo de alerta' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Planície aluvial em restauração ativa',
    baselineNote: 'Terras baixas do Veneto, 2024',
    intro:
      'Décadas de construção de diques desligaram grande parte das terras baixas do Veneto da sua planície aluvial histórica, eliminando um armazenamento natural de água que antes amortecia os picos de cheia antes de chegarem às áreas urbanas a jusante.',
    ingredients: {
      hazard: [
        { name: 'Caudal de pico do rio', why: 'O caudal que diques e planícies aluviais devem conseguir absorver em conjunto.' },
        { name: 'Frequência de inundações', why: 'Picos mais frequentes reduzem o tempo disponível entre a restauração e o benefício.' },
      ],
      exposure: [
        { name: 'População exposta a jusante', why: 'A população que a restauração a montante pretende, em última análise, proteger.' },
        { name: 'Área de planície aluvial histórica desligada', why: 'Determina quanta capacidade de armazenamento ainda pode ser restaurada.' },
      ],
      vulnerability: [
        { name: 'Idade e estado dos diques', why: 'Diques mais antigos e degradados são menos fiáveis num evento extremo.' },
        { name: 'Perda de zonas húmidas amortecedoras', why: 'Explica por que os picos de cheia chegam agora a jusante mais rápido do que antes.' },
      ],
      adaptation: [
        { name: 'Planície aluvial reconectada', why: 'Medida direta da capacidade de armazenamento natural restaurada.' },
        { name: 'Atenuação do caudal de pico', why: 'O resultado que a restauração pretende realmente produzir a jusante.' },
      ],
    },
    actions: [
      { name: 'Recuo do dique, afluente do alto Ádige', type: 'Solução baseada na natureza' },
      { name: 'Projeto piloto de reconexão de zonas húmidas', type: 'Solução baseada na natureza' },
      { name: 'Aquisição de terrenos na planície aluvial', type: 'Uso do solo' },
    ],
    results: [
      { label: 'Planície aluvial reconectada' },
      { label: 'Atenuação do caudal de pico' },
      { label: 'Danos por inundação a jusante (relativo)' },
    ],
    insight: {
      text: 'A atenuação do caudal de pico só se tornou mensurável após a entrada em funcionamento do segundo local de restauração; um único troço reconectado não bastava para produzir um efeito visível a jusante.',
      uncertainty:
        'A atenuação é modelizada a partir de uma simulação hidráulica validada com dois eventos medidos; ainda não foi testada face a uma cheia muito extrema.',
    },
    related: [
      { action: 'Restauração da planície aluvial', outcomeLabel: 'População exposta' },
      { action: 'Reconexão de zonas húmidas', outcomeLabel: 'Atenuação do caudal de pico' },
      { action: 'Recompra gerida da planície aluvial', outcomeLabel: 'Planície aluvial reconectada' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Rede de drenagem acima da capacidade de projeto',
    baselineNote: 'Centros urbanos da Valónia, 2024',
    intro:
      'As redes de águas pluviais dos centros urbanos mais antigos da Valónia foram concebidas para uma intensidade de chuva que tempestades de verão curtas e intensas agora ultrapassam regularmente, provocando inundações superficiais mesmo onde os níveis dos rios permanecem bem abaixo das margens.',
    ingredients: {
      hazard: [
        { name: 'Intensidade de chuva de curta duração', why: 'O perigo exato para o qual a capacidade de drenagem urbana é dimensionada.' },
        { name: 'Frequência de descargas do sistema unitário', why: 'Um sinal direto de que a capacidade atual da rede está ultrapassada.' },
      ],
      exposure: [
        { name: 'População em zona de inundação superficial', why: 'Residentes em risco mesmo onde os mapas de inundação fluvial não mostram exposição.' },
        { name: 'Infraestruturas subterrâneas expostas', why: 'Ativos de transporte e serviços vulneráveis especificamente a inundações superficiais.' },
      ],
      vulnerability: [
        { name: 'Troços de rede acima da capacidade', why: 'Identifica com precisão onde as melhorias são mais urgentes.' },
        { name: 'Proporção de superfícies impermeáveis', why: 'Determina quanta chuva efetivamente atinge a rede de drenagem.' },
      ],
      adaptation: [
        { name: 'Comprimento de rede modernizada', why: 'Acompanha a expansão direta da capacidade da rede de drenagem.' },
        { name: 'Cobertura de drenagem urbana sustentável', why: 'Mede a via complementar, baseada na natureza, para o mesmo resultado.' },
      ],
    },
    actions: [
      { name: 'Ampliação da capacidade da rede de esgotos', type: 'Infraestrutura' },
      { name: 'Renovação com drenagem urbana sustentável', type: 'Solução baseada na natureza' },
      { name: 'Monitorização da rede em tempo real', type: 'Monitorização' },
    ],
    results: [
      { label: 'Rede acima da capacidade de projeto' },
      { label: 'Cobertura de drenagem sustentável' },
      { label: 'Incidentes de inundação superficial por ano' },
    ],
    insight: {
      text: 'A redução de incidentes foi maior nas bacias que combinaram a ampliação de capacidade com renovações sustentáveis; a ampliação de capacidade isolada abrandou o aumento de incidentes sem ainda o inverter.',
      uncertainty: 'As contagens de incidentes provêm de comunicações municipais, que provavelmente subestimam as inundações superficiais menores e não reportadas.',
    },
    related: [
      { action: 'Programa de renovação sustentável', outcomeLabel: 'Incidentes de inundação superficial' },
      { action: 'Ampliação da capacidade da rede', outcomeLabel: 'Rede acima da capacidade' },
      { action: 'Ampliação combinada', outcomeLabel: 'Incidentes de inundação superficial' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Dias acima de 35°C por ano',
    baselineNote: 'Área metropolitana de Atenas, média 2015-2024',
    intro:
      'O número de dias de calor de verão acima de 35°C quase duplicou na bacia de Ática desde a década de 1990, concentrado nos bairros com menor cobertura arbórea e mais superfícies de betão.',
    ingredients: {
      hazard: [
        { name: 'Frequência de ondas de calor', why: 'Conta os episódios de calor consecutivos acima do limiar local.' },
        { name: 'Anomalia da temperatura máxima', why: 'Mede o quanto os extremos de calor agora se desviam da referência histórica.' },
      ],
      exposure: [
        { name: 'População em ilha de calor urbana', why: 'Identifica os residentes dos bairros construídos mais quentes.' },
        { name: 'Trabalhadores exteriores expostos', why: 'Assinala uma exposição profissional ao calor, um risco distinto.' },
      ],
      vulnerability: [
        { name: 'Proporção de população idosa', why: 'A idade é o preditor mais forte do risco de mortalidade por calor.' },
        { name: 'Espaços verdes per capita', why: 'Pouca cobertura arbórea e poucos parques eliminam o principal arrefecimento passivo de um bairro.' },
      ],
      adaptation: [
        { name: 'Cobertura de copas arbóreas', why: 'Acompanha a intervenção de arrefecimento urbano mais eficaz.' },
        { name: 'Cobertura de coberturas/pavimentos frios', why: 'Mede a adoção de renovações com superfícies refletoras.' },
      ],
    },
    actions: [
      { name: 'Programa de plantação de árvores urbanas', type: 'Solução baseada na natureza' },
      { name: 'Projeto piloto de pavimentos frios, 6 bairros', type: 'Infraestrutura' },
      { name: 'Programa de subsídios para coberturas verdes', type: 'Política pública' },
      { name: 'Rede de micro-parques de bolso', type: 'Solução baseada na natureza' },
    ],
    results: [
      { label: 'Temperatura de superfície, bairros mais quentes' },
      { label: 'Cobertura de copas arbóreas' },
      { label: 'População em ilha de calor severa' },
    ],
    insight: {
      text: 'Os bairros que combinaram plantação de árvores com pavimentos frios registaram cerca do dobro da redução de temperatura de superfície em relação apenas à plantação de árvores. Os ganhos concentram-se assim que a copa atinge um limiar de maturidade, geralmente após o segundo verão.',
      uncertainty:
        'A temperatura de superfície deriva de imagens térmicas de satélite com 100 m de resolução; as médias por bairro podem esconder variações de quarteirão para quarteirão.',
    },
    related: [
      { action: 'Projeto piloto de pavimentos frios', outcomeLabel: 'Temperatura de superfície' },
      { action: 'Apenas plantação de árvores', outcomeLabel: 'Cobertura de copas arbóreas' },
      { action: 'Coberturas verdes e micro-parques', outcomeLabel: 'População em ilha de calor' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Chamadas de emergência ligadas ao calor por onda',
    baselineNote: 'Região da Apúlia, média 2022-2024',
    intro:
      'As hospitalizações ligadas ao calor na Apúlia aumentam fortemente durante ondas de calor de vários dias, concentradas em residentes com mais de 75 anos que vivem sozinhos.',
    ingredients: {
      hazard: [
        { name: 'Duração da onda de calor', why: 'O risco para a saúde acumula-se a cada dia quente consecutivo adicional.' },
        { name: 'Temperatura mínima noturna', why: 'A falta de arrefecimento noturno é um fator de mortalidade mais forte do que os picos diurnos.' },
      ],
      exposure: [
        { name: 'População sem ar condicionado em casa', why: 'As famílias sem ar condicionado sofrem a onda de calor em pleno no interior.' },
        { name: 'Residentes que vivem sozinhos, 75 anos ou mais', why: 'O isolamento atrasa a deteção de emergências médicas ligadas ao calor.' },
      ],
      vulnerability: [
        { name: 'Prevalência de doenças crónicas', why: 'Patologias cardiovasculares e respiratórias aumentam muito o risco de mortalidade por calor.' },
        { name: 'Acesso a centros de arrefecimento', why: 'A distância a percorrer determina se os residentes em risco conseguem chegar a um local de alívio.' },
      ],
      adaptation: [
        { name: 'População coberta por alertas de onda de calor', why: 'Mede o alcance do sistema de alerta precoce.' },
        { name: 'Residentes vulneráveis registados', why: 'Acompanha a inscrição no registo de acompanhamento que aciona visitas de controlo.' },
      ],
    },
    actions: [
      { name: 'Sistema regional de alerta saúde-calor', type: 'Alerta precoce' },
      { name: 'Registo de residentes vulneráveis e visitas', type: 'Serviço social' },
      { name: 'Expansão da rede de centros de arrefecimento', type: 'Infraestrutura' },
    ],
    results: [
      { label: 'Chamadas de emergência ligadas ao calor' },
      { label: 'Residentes vulneráveis registados' },
      { label: 'Afluência a centros de arrefecimento' },
    ],
    insight: {
      text: 'As chamadas de emergência caíram mais nos bairros onde o registo de visitas foi lançado antes da abertura do primeiro centro de arrefecimento; o acompanhamento parece contar tanto quanto a infraestrutura física.',
      uncertainty: 'Os dados de chamadas de emergência são um indicador indireto da morbilidade por calor; subestimam os residentes que não pedem ajuda.',
    },
    related: [
      { action: 'Registo e visitas de controlo', outcomeLabel: 'Chamadas de emergência' },
      { action: 'Expansão dos centros de arrefecimento', outcomeLabel: 'Afluência aos centros' },
      { action: 'Apenas sistema de alerta', outcomeLabel: 'Cobertura de alertas' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Habitações acima de 30°C no interior em dias de pico',
    baselineNote: 'Parque habitacional anterior a 1990, Andaluzia',
    intro:
      'Grande parte do parque habitacional andaluz é anterior às normas térmicas de construção. Nos dias de muito calor, as temperaturas interiores dos edifícios mais antigos ultrapassam regularmente os níveis considerados seguros para os residentes idosos.',
    ingredients: {
      hazard: [
        { name: 'Temperatura interior de pico', why: 'A exposição que realmente atinge os residentes, distinta das leituras exteriores.' },
        { name: 'Frequência de ondas de calor', why: 'Eventos mais frequentes deixam menos tempo para as medidas de reabilitação compensarem.' },
      ],
      exposure: [
        { name: 'Habitações anteriores a 1990', why: 'Identifica o parque construído antes de existirem normas térmicas.' },
        { name: 'Famílias sem isolamento', why: 'Indicador direto da necessidade de reabilitação.' },
      ],
      vulnerability: [
        { name: 'Proporção de proprietários com baixos rendimentos', why: 'O custo da reabilitação é a maior barreira para as famílias mais expostas.' },
        { name: 'Habitações no último andar ou mal ventiladas', why: 'A posição no edifício agrava o risco térmico independentemente do rendimento.' },
      ],
      adaptation: [
        { name: 'Habitações reabilitadas', why: 'Acompanha a adoção de melhorias de isolamento, sombreamento e ventilação.' },
        { name: 'Edifícios conformes com a nova norma térmica', why: 'Mede o cumprimento da norma regional de construção revista.' },
      ],
    },
    actions: [
      { name: 'Subsídio regional à reabilitação', type: 'Política pública' },
      { name: 'Nova norma térmica de construção', type: 'Regulação' },
      { name: 'Projeto piloto de reabilitação com sombreamento exterior', type: 'Infraestrutura' },
    ],
    results: [
      { label: 'Habitações acima de 30°C no interior' },
      { label: 'Habitações reabilitadas' },
      { label: 'Edifícios conformes com a nova norma' },
    ],
    insight: {
      text: 'O uso do subsídio concentrou-se em proprietários já próximos do limiar de rendimento; as famílias mais modestas, muitas vezes arrendatárias, beneficiaram menos até agora.',
      uncertainty:
        'Os dados de temperatura interior provêm de um painel de 1.200 habitações com sensores, não de todo o parque, e podem não se generalizar a habitações rurais.',
    },
    related: [
      { action: 'Subsídio à reabilitação', outcomeLabel: 'Habitações reabilitadas' },
      { action: 'Projeto piloto de sombreamento', outcomeLabel: 'Temperatura interior de pico' },
      { action: 'Nova norma de construção', outcomeLabel: 'Edifícios conformes' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Taxa de perdas da rede de água',
    baselineNote: 'Operador regional da Tessália, 2023',
    intro:
      'Quase um terço da água tratada na rede de distribuição da Tessália perde-se antes de chegar aos utilizadores, justamente quando a procura aumenta muito em anos de seca e o nível das barragens desce.',
    ingredients: {
      hazard: [
        { name: 'Índice de precipitação padronizado', why: 'Medida padrão do desvio da chuva face ao normal.' },
        { name: 'Nível de armazenamento das barragens', why: 'Indicador direto da margem restante antes das restrições de uso.' },
      ],
      exposure: [
        { name: 'População sob restrição de uso', why: 'Conta os residentes sujeitos a restrições ativas.' },
        { name: 'Procura municipal', why: 'Define a base que as medidas de eficiência pretendem reduzir.' },
      ],
      vulnerability: [
        { name: 'Municípios com fonte única', why: 'Municípios sem fonte de reserva não têm margem se a fonte principal falhar.' },
        { name: 'Idade da rede', why: 'Redes de tubagens mais antigas perdem mais água por fugas.' },
      ],
      adaptation: [
        { name: 'Taxa de perdas da rede', why: 'Acompanha a água não faturada perdida por fugas antes de chegar a uma torneira.' },
        { name: 'Cobertura de contadores inteligentes', why: 'Permite a deteção de fugas e uma tarifação ligada à procura.' },
      ],
    },
    actions: [
      { name: 'Deteção de fugas e substituição de tubagens', type: 'Infraestrutura' },
      { name: 'Implantação de contadores inteligentes', type: 'Infraestrutura' },
      { name: 'Tarifação progressiva em seca', type: 'Política pública' },
    ],
    results: [
      { label: 'Taxa de perdas da rede' },
      { label: 'Cobertura de contadores inteligentes' },
      { label: 'Procura de pico sazonal' },
    ],
    insight: {
      text: 'A redução das perdas antecedeu a redução da procura; a substituição de tubagens deu resultados mais rápidos do que a reforma tarifária, ainda na sua primeira época completa.',
      uncertainty: 'Os números de procura não estão ajustados por variações meteorológicas; parte da queda pode refletir um 2023 mais ameno em vez de apenas a reforma tarifária.',
    },
    related: [
      { action: 'Implantação de contadores inteligentes', outcomeLabel: 'Taxa de perdas da rede' },
      { action: 'Apenas substituição de tubagens', outcomeLabel: 'Taxa de perdas da rede' },
      { action: 'Tarifação progressiva em seca', outcomeLabel: 'Procura de pico sazonal' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Área de regadio em rega deficitária',
    baselineNote: 'Alentejo, época de cultivo 2024',
    intro:
      'As explorações do Alentejo dependem fortemente de rega a partir de barragens que caíram abaixo de 40 % da capacidade em três dos últimos cinco anos, impondo rega deficitária numa proporção crescente das terras cultivadas.',
    ingredients: {
      hazard: [
        { name: 'Meses secos consecutivos', why: 'O stress hídrico agrícola acumula-se com a duração, não apenas com o défice de chuva.' },
        { name: 'Défice de humidade do solo', why: 'Mais diretamente ligado ao stress das culturas do que o simples défice de chuva.' },
      ],
      exposure: [
        { name: 'Área de terras de regadio', why: 'Define a área em risco caso a alocação de água seja restringida.' },
        { name: 'Explorações dependentes de fonte única', why: 'Concentra o risco quando essa fonte é restringida.' },
      ],
      vulnerability: [
        { name: 'Proporção de pequenas explorações', why: 'As pequenas explorações têm menos capital para investir em medidas de eficiência.' },
        { name: 'Proporção de culturas de alto consumo de água', why: 'A composição das culturas determina a exposição da produção a cortes de alocação.' },
      ],
      adaptation: [
        { name: 'Cobertura de rega gota-a-gota', why: 'A principal alavanca para reduzir a procura agrícola de água sem reduzir o rendimento.' },
        { name: 'Adoção de variedades resistentes à seca', why: 'Reduz diretamente a sensibilidade do rendimento ao stress hídrico.' },
      ],
    },
    actions: [
      { name: 'Subsídios para conversão a gota-a-gota', type: 'Política pública' },
      { name: 'Ensaios de variedades resistentes à seca', type: 'Agricultura' },
      { name: 'Rede de sensores de humidade do solo', type: 'Monitorização' },
    ],
    results: [
      { label: 'Consumo de água por hectare' },
      { label: 'Cobertura de rega gota-a-gota' },
      { label: 'Variabilidade do rendimento em anos de seca' },
    ],
    insight: {
      text: 'As explorações que passaram para gota-a-gota antes de adotar variedades resistentes à seca registaram a maior poupança combinada de água; as duas medidas parecem reforçar-se em vez de se substituir.',
      uncertainty: 'A variabilidade do rendimento é estimada a partir de uma amostra de 280 explorações inscritas no programa de subsídio, que pode não representar as explorações não participantes.',
    },
    related: [
      { action: 'Conversão para rega gota-a-gota', outcomeLabel: 'Consumo de água por hectare' },
      { action: 'Variedades resistentes à seca', outcomeLabel: 'Variabilidade do rendimento' },
      { action: 'Monitorização da humidade do solo', outcomeLabel: 'Consumo de água por hectare' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Águas residuais tratadas reutilizadas',
    baselineNote: 'Região de Múrcia, 2024, sobretudo para rega',
    intro:
      'Múrcia já reutiliza mais águas residuais tratadas do que a maior parte da Europa, mas a capacidade de reutilização atingiu um patamar, com a procura a crescer mais depressa do que as estações de tratamento conseguem expandir-se.',
    ingredients: {
      hazard: [
        { name: 'Défice de precipitação plurianual', why: 'Determina a pressão sobre as fontes não convencionais.' },
        { name: 'Tendência das entradas nas barragens', why: 'Uma tendência descendente sinaliza que a reutilização terá de cobrir uma parte crescente da procura.' },
      ],
      exposure: [
        { name: 'Procura coberta com água reutilizada', why: 'Mostra o quanto o abastecimento atual já depende da reutilização.' },
        { name: 'Utilizadores agrícolas de água reutilizada', why: 'Concentração da dependência entre os utilizadores de rega.' },
      ],
      vulnerability: [
        { name: 'Margem de capacidade das estações de tratamento', why: 'Uma margem reduzida significa que a capacidade de reutilização não pode absorver mais um aumento da procura.' },
        { name: 'Exposição ao custo da dessalinização', why: 'A principal fonte de reserva é também a mais cara e intensiva em energia.' },
      ],
      adaptation: [
        { name: 'Águas residuais tratadas reutilizadas', why: 'Medida direta do abastecimento não convencional que substitui a procura de água doce.' },
        { name: 'Capacidade da infraestrutura de reutilização', why: 'Acompanha se a capacidade de tratamento acompanha o ritmo da procura.' },
      ],
    },
    actions: [
      { name: 'Ampliação da estação de tratamento terciário', type: 'Infraestrutura' },
      { name: 'Rede de distribuição de água reutilizada', type: 'Infraestrutura' },
      { name: 'Incentivo à reutilização agrícola', type: 'Política pública' },
    ],
    results: [
      { label: 'Águas residuais tratadas reutilizadas' },
      { label: 'Procura de água doce compensada' },
      { label: 'Margem de capacidade de tratamento' },
    ],
    insight: {
      text: 'Os volumes reutilizados continuam a aumentar, mas a margem de capacidade cada vez mais reduzida é o ponto a vigiar; sem nova ampliação das estações, o crescimento da reutilização deverá estagnar dentro de duas a três épocas.',
      uncertainty: 'A margem de capacidade é modelizada a partir de números declarados pelos operadores e não é auditada de forma independente desde 2023.',
    },
    related: [
      { action: 'Ampliação da rede de reutilização', outcomeLabel: 'Águas residuais reutilizadas' },
      { action: 'Ampliação da estação de tratamento', outcomeLabel: 'Margem de capacidade' },
      { action: 'Incentivo à reutilização agrícola', outcomeLabel: 'Procura de água doce compensada' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Terras cultivadas em monocultura contínua',
    baselineNote: 'Terras baixas do Veneto, 2024',
    intro:
      'Quase metade das terras cultivadas das terras baixas do Veneto permanece em rotação contínua de milho, um sistema cada vez mais exposto a stress térmico e stress hídrico estival no mesmo ano.',
    ingredients: {
      hazard: [
        { name: 'Dias de stress térmico na época de cultivo', why: 'Causa diretamente perdas de rendimento em culturas sensíveis ao calor.' },
        { name: 'Défice de precipitação estival', why: 'Agrava o stress térmico na mesma janela crítica de crescimento.' },
      ],
      exposure: [
        { name: 'Área em rotação monocultural', why: 'Uma escolha de cultura concentrada concentra o risco climático.' },
        { name: 'Rendimento agrícola dependente de uma única cultura', why: 'A exposição financeira reflete a exposição agronómica.' },
      ],
      vulnerability: [
        { name: 'Proporção de pequenas explorações', why: 'As pequenas explorações têm menos capacidade para absorver o custo de passar à diversificação.' },
        { name: 'Acesso a mercados para outras culturas', why: 'A diversificação só compensa se existir um comprador para a nova cultura.' },
      ],
      adaptation: [
        { name: 'Área em rotação diversificada', why: 'Acompanha a adoção da prática de adaptação central.' },
        { name: 'Explorações com uma cultura de rendimento secundária', why: 'Medida mais direta da redução de risco alcançada do que apenas a área.' },
      ],
    },
    actions: [
      { name: 'Serviço de aconselhamento à diversificação', type: 'Extensão agrícola' },
      { name: 'Desenvolvimento de mercados para outras culturas', type: 'Mercado' },
      { name: 'Subsídios de transição para a diversificação', type: 'Política pública' },
    ],
    results: [
      { label: 'Área em rotação diversificada' },
      { label: 'Explorações com cultura de rendimento secundária' },
      { label: 'Perda de rendimento em anos de stress térmico' },
    ],
    insight: {
      text: 'As explorações diversificadas com acompanhamento técnico tiveram cerca do dobro do ganho em estabilidade de rendimento face às que apenas receberam subsídios; o acesso ao aconselhamento agronómico parece contar mais do que o valor do subsídio.',
      uncertainty: 'Os números de perda de rendimento comparam um pequeno painel de explorações diversificadas com médias regionais, sem grupo de controlo emparelhado.',
    },
    related: [
      { action: 'Apenas serviço de aconselhamento', outcomeLabel: 'Área em rotação diversificada' },
      { action: 'Desenvolvimento de mercados', outcomeLabel: 'Cultura de rendimento secundária' },
      { action: 'Subsídios de transição', outcomeLabel: 'Perda de rendimento em anos de stress térmico' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Terras cultivadas com culturas de cobertura',
    baselineNote: 'Valónia, 2024',
    intro:
      'A matéria orgânica do solo diminuiu em grande parte das terras cultivadas da Valónia nas últimas décadas, reduzindo a capacidade do solo para reter água tanto em época seca como durante chuvas intensas.',
    ingredients: {
      hazard: [
        { name: 'Índice de intensidade da precipitação', why: 'Determina quanta água o solo tem de absorver numa janela curta.' },
        { name: 'Dias secos consecutivos', why: 'Define a componente de seca do desafio de retenção de água do solo.' },
      ],
      exposure: [
        { name: 'Terras cultivadas com estrutura de solo degradada', why: 'Identifica as terras menos capazes de amortecer qualquer um dos extremos.' },
        { name: 'Encostas cultivadas propensas a erosão', why: 'Agrava a perda de retenção de água pela perda de terra fértil.' },
      ],
      vulnerability: [
        { name: 'Matéria orgânica do solo, explorações mais frágeis', why: 'As explorações que partem dos solos mais pobres acumulam risco mais depressa.' },
        { name: 'Proporção de mobilização contínua do solo', why: 'A prática de lavoura é o principal motor da degradação contínua do solo.' },
      ],
      adaptation: [
        { name: 'Cobertura com culturas de cobertura', why: 'Acompanha a prática mais diretamente ligada à restauração da capacidade de retenção de água do solo.' },
        { name: 'Área em mobilização reduzida ou sem mobilização', why: 'Mede a adoção da prática complementar de gestão do solo.' },
      ],
    },
    actions: [
      { name: 'Subsídio a culturas de cobertura', type: 'Política pública' },
      { name: 'Apoio à transição para sementeira direta', type: 'Política pública' },
      { name: 'Rede de monitorização do solo', type: 'Monitorização' },
    ],
    results: [
      { label: 'Terras cultivadas com culturas de cobertura' },
      { label: 'Matéria orgânica do solo, explorações monitorizadas' },
      { label: 'Escoamento superficial após chuvas intensas' },
    ],
    insight: {
      text: 'A redução do escoamento superficial só se tornou mensurável na terceira época após a adoção das culturas de cobertura, uma vez a matéria orgânica visivelmente restaurada; o benefício segue a mudança de prática com cerca de dois anos de atraso.',
      uncertainty: 'A matéria orgânica do solo é amostrada anualmente num subconjunto de monitorização de 400 explorações; as médias regionais são extrapoladas a partir dessa amostra.',
    },
    related: [
      { action: 'Subsídio a culturas de cobertura', outcomeLabel: 'Cobertura com culturas de cobertura' },
      { action: 'Transição para sementeira direta', outcomeLabel: 'Escoamento superficial após chuvas intensas' },
      { action: 'Rede de monitorização do solo', outcomeLabel: 'Matéria orgânica do solo' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Explorações cobertas por seguro indexado ao clima',
    baselineNote: 'Apúlia, 2024',
    intro:
      'A taxa de adesão ao seguro de colheitas indexado ao clima na Apúlia mantém-se baixa face à crescente exposição tanto à seca como às geadas tardias, deixando muitas explorações financeiramente expostas a uma única má estação.',
    ingredients: {
      hazard: [
        { name: 'Fiabilidade das previsões sazonais', why: 'Determina a antecedência que o alerta precoce pode realmente oferecer.' },
        { name: 'Frequência de episódios combinados de calor e seca', why: 'A combinação de riscos exata para a qual os produtos de seguro são tarifados.' },
      ],
      exposure: [
        { name: 'Área cultivada não segurada', why: 'Medida direta da exposição financeira a uma má estação.' },
        { name: 'Explorações sem subscrição de previsões', why: 'Identifica as explorações fora do circuito de informação de alerta precoce.' },
      ],
      vulnerability: [
        { name: 'Rácio dívida/rendimento das explorações', why: 'Determina o quanto uma única má estação pode ameaçar a viabilidade da exploração.' },
        { name: 'Proporção de pequenas explorações', why: 'As pequenas explorações são geralmente as menos capazes de se autossegurar através de poupanças.' },
      ],
      adaptation: [
        { name: 'Adesão ao seguro', why: 'Acompanha a adoção do principal instrumento de resiliência financeira.' },
        { name: 'Subscritores de previsões sazonais', why: 'Mede o alcance do serviço de aconselhamento de alerta precoce.' },
      ],
    },
    actions: [
      { name: 'Subsídio ao seguro indexado ao clima', type: 'Política pública' },
      { name: 'Serviço de aconselhamento em previsões sazonais', type: 'Alerta precoce' },
      { name: 'Programa de sensibilização de cooperativas', type: 'Extensão agrícola' },
    ],
    results: [
      { label: 'Adesão ao seguro' },
      { label: 'Subscritores de previsões' },
      { label: 'Área cultivada não segurada' },
    ],
    insight: {
      text: 'A adesão cresceu mais depressa através da sensibilização de cooperativas do que apenas com o subsídio; os agricultores mostraram-se mais propensos a aderir depois de ouvirem um vizinho que recebeu uma indemnização.',
      uncertainty: 'Os números de adesão são autodeclarados pelas seguradoras; as comparações entre regiões devem ser vistas como indicativas, não exatas.',
    },
    related: [
      { action: 'Serviço de aconselhamento em previsões', outcomeLabel: 'Subscritores de previsões' },
      { action: 'Sensibilização de cooperativas', outcomeLabel: 'Adesão ao seguro' },
      { action: 'Apenas subsídio ao seguro', outcomeLabel: 'Adesão ao seguro' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Área florestal com alta carga de combustível',
    baselineNote: "Provença-Alpes-Costa Azul, 2024",
    intro:
      'Décadas de recuo do pastoreio e da gestão florestal deixaram vastas áreas florestais da Provença com cargas de combustível densas e contínuas, permitindo que os incêndios se propaguem mais rápido e ardam com mais intensidade.',
    ingredients: {
      hazard: [
        { name: 'Índice meteorológico de risco de incêndio', why: 'Combina temperatura, humidade e vento numa medida diária padrão do perigo de incêndio.' },
        { name: 'Teor de humidade do combustível', why: 'O fator físico direto da facilidade com que a vegetação se incendeia e propaga o fogo.' },
      ],
      exposure: [
        { name: 'Área florestal na interface urbano-florestal', why: 'Onde combustível e habitação se sobrepõem, as consequências de um foco são maiores.' },
        { name: 'Área de alta carga de combustível não tratada', why: 'Define a dimensão da tarefa de redução de combustível ainda por fazer.' },
      ],
      vulnerability: [
        { name: 'Taxa de abandono de terras', why: 'As terras agrícolas abandonadas são um importante motor da acumulação de combustível.' },
        { name: 'Comunidades com acesso por uma única via', why: 'Vias de evacuação limitadas agravam as consequências de um incêndio rápido.' },
      ],
      adaptation: [
        { name: 'Comprimento da rede de faixas corta-fogo', why: 'Acompanha a principal medida física para retardar a propagação do fogo.' },
        { name: 'Área em fogo controlado/pastoreio', why: 'Mede a redução ativa da carga de combustível para além das faixas passivas.' },
      ],
    },
    actions: [
      { name: 'Ampliação da rede de faixas corta-fogo', type: 'Gestão do território' },
      { name: 'Programa de pastoreio dirigido', type: 'Gestão do território' },
      { name: 'Projeto piloto de fogo controlado', type: 'Gestão do território' },
    ],
    results: [
      { label: 'Área florestal com alta carga de combustível' },
      { label: 'Comprimento da rede de faixas corta-fogo' },
      { label: 'Área em pastoreio dirigido' },
    ],
    insight: {
      text: 'As faixas corta-fogo combinadas com pastoreio dirigido reduziram a carga de combustível cerca de 40 % mais rápido do que as faixas isoladas, embora o crescimento da área pastoreada tenha abrandado à medida que as terras mais acessíveis já estão comprometidas.',
      uncertainty: 'A carga de combustível é estimada através de levantamentos LiDAR periódicos, aproximadamente a cada dois anos; a evolução ano a ano é interpolada entre datas de levantamento.',
    },
    related: [
      { action: 'Programa de fogo controlado', outcomeLabel: 'Área com alta carga de combustível' },
      { action: 'Ampliação das faixas corta-fogo', outcomeLabel: 'Comprimento da rede de faixas' },
      { action: 'Pastoreio dirigido', outcomeLabel: 'Área em pastoreio dirigido' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Tempo médio de primeira intervenção',
    baselineNote: 'Zonas de alto risco, Andaluzia, 2024',
    intro:
      'O tempo médio de intervenção nas zonas de alto risco caiu muito desde a entrada em funcionamento de uma rede de deteção por satélite e câmaras, embora persistam lacunas de cobertura nas áreas florestais mais remotas.',
    ingredients: {
      hazard: [
        { name: 'Índice meteorológico de risco de incêndio', why: 'Os dias de alto perigo são aqueles em que uma deteção rápida mais importa.' },
        { name: 'Densidade histórica de focos de incêndio', why: 'Identifica onde o investimento em deteção tem o melhor retorno esperado.' },
      ],
      exposure: [
        { name: 'Área florestal sem cobertura de câmaras', why: 'As lacunas de deteção traduzem-se diretamente numa intervenção mais lenta.' },
        { name: 'Comunidades a mais de 20 minutos de intervenção', why: 'Define a população mais exposta a uma primeira intervenção lenta.' },
      ],
      vulnerability: [
        { name: 'Zonas com uma única via de acesso', why: 'Atrasa tanto a chegada das equipas de deteção como a evacuação.' },
        { name: 'Zonas de resposta dependentes de voluntários', why: 'A capacidade de resposta é menor onde as equipas profissionais estão mais distantes.' },
      ],
      adaptation: [
        { name: 'Cobertura da rede de deteção', why: 'Acompanha a proporção de floresta de alto risco sob vigilância ativa.' },
        { name: 'Tempo médio de primeira intervenção', why: 'O resultado que o investimento em deteção pretende melhorar.' },
      ],
    },
    actions: [
      { name: 'Rede de deteção por satélite e câmaras', type: 'Monitorização' },
      { name: 'Base adicional de helicópteros de intervenção rápida', type: 'Intervenção' },
      { name: 'Ampliação da formação de equipas voluntárias', type: 'Preparação' },
    ],
    results: [
      { label: 'Tempo médio de primeira intervenção' },
      { label: 'Cobertura da rede de deteção' },
      { label: 'Área ardida por foco' },
    ],
    insight: {
      text: 'A área ardida por foco caiu mais nas zonas que ganharam tanto cobertura de câmaras como uma base de helicópteros mais próxima; a deteção isolada, sem um meio de intervenção mais rápido nas proximidades, mostrou um efeito menor.',
      uncertainty: 'A área ardida por foco é sensível à variabilidade meteorológica anual; a suavização plurianual reduz esse ruído sem o eliminar.',
    },
    related: [
      { action: 'Rede de deteção por câmaras', outcomeLabel: 'Cobertura de deteção' },
      { action: 'Adição de uma base de helicópteros', outcomeLabel: 'Tempo de primeira intervenção' },
      { action: 'Formação de equipas voluntárias', outcomeLabel: 'Área ardida por foco' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Habitações com faixa defensável desimpedida',
    baselineNote: 'Interface urbano-florestal, Ática',
    intro:
      'A maioria das habitações na interface urbano-florestal de Ática ainda não tem uma faixa defensável desimpedida, e muitas comunidades nunca ensaiaram uma rota de evacuação.',
    ingredients: {
      hazard: [
        { name: 'Índice meteorológico de risco de incêndio', why: 'Define a frequência das condições para as quais as comunidades devem estar preparadas.' },
        { name: 'Distância de projeção de faúlhas', why: 'Determina a que distância da frente de fogo uma habitação continua em risco.' },
      ],
      exposure: [
        { name: 'Habitações na interface urbano-florestal', why: 'A população que este caso de adaptação se destina especificamente a proteger.' },
        { name: 'Comunidades com uma única rota de evacuação', why: 'Concentra as consequências caso essa rota fique bloqueada.' },
      ],
      vulnerability: [
        { name: 'Famílias sem plano contra incêndios', why: 'A ausência de plano é o preditor mais forte de uma evacuação tardia.' },
        { name: 'Residentes idosos ou com mobilidade reduzida', why: 'Uma evacuação mais lenta agrava as consequências de um incêndio rápido.' },
      ],
      adaptation: [
        { name: 'Conformidade da faixa defensável', why: 'A principal medida ao nível da habitação que reduz o risco de ignição por faúlhas.' },
        { name: 'Famílias com plano de evacuação ensaiado', why: 'Acompanha a preparação ao nível comunitário, não apenas a faixa física.' },
      ],
    },
    actions: [
      { name: 'Programa de subsídio e inspeção da faixa defensável', type: 'Política pública' },
      { name: 'Exercícios de evacuação comunitários', type: 'Preparação' },
      { name: 'Rede de agentes de prevenção de incêndios de bairro', type: 'Comunidade' },
    ],
    results: [
      { label: 'Conformidade da faixa defensável' },
      { label: 'Famílias com plano de evacuação' },
      { label: 'Estruturas perdidas por evento' },
    ],
    insight: {
      text: 'Os bairros com um agente de prevenção de incêndios ativo registaram taxas de conformidade cerca de 50 % mais altas do que os que dependiam apenas do programa de subsídio; um contacto local de confiança parece contar mais do que a obrigação de inspeção.',
      uncertainty:
        'Os números de estruturas perdidas provêm de um pequeno número de eventos ao longo de três épocas e são sensíveis ao local exato onde esses incêndios ocorreram.',
    },
    related: [
      { action: 'Rede de agentes de prevenção de incêndios', outcomeLabel: 'Conformidade da faixa defensável' },
      { action: 'Exercícios de evacuação', outcomeLabel: 'Famílias com um plano' },
      { action: 'Programa de subsídio e inspeção', outcomeLabel: 'Estruturas perdidas por evento' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Litoral a recuar mais de um metro por ano',
    baselineNote: 'Costa da Zelândia, 2024',
    intro:
      'Quase um terço do litoral aberto da Zelândia recua agora mais de um metro por ano, colocando uma proporção crescente das infraestruturas costeiras dentro da faixa tampão de erosão definida há décadas.',
    ingredients: {
      hazard: [
        { name: 'Velocidade de recuo da linha de costa', why: 'Medida física direta do perigo de erosão.' },
        { name: 'Frequência de marés de tempestade', why: 'As tempestades transformam a erosão gradual em perda súbita.' },
      ],
      exposure: [
        { name: 'Bens na faixa tampão de erosão', why: 'Bens e infraestruturas em risco dentro da zona de recuo projetada.' },
        { name: 'População em zonas costeiras baixas', why: 'Residentes expostos simultaneamente a erosão e inundação marinha.' },
      ],
      vulnerability: [
        { name: 'Dependência de uma única via de acesso', why: 'As comunidades costeiras têm muitas vezes rotas limitadas de evacuação e abastecimento.' },
        { name: 'Economia local dependente do turismo', why: 'A erosão ameaça a atração de praia de que a economia local depende.' },
      ],
      adaptation: [
        { name: 'Volume de reposição de areia', why: 'A principal medida usada para compensar a erosão neste litoral.' },
        { name: 'Litoral sob faixa tampão gerida', why: 'Acompanha a proporção do litoral com um plano formal de gestão da erosão.' },
      ],
    },
    actions: [
      { name: 'Programa de reposição de areia', type: 'Solução baseada na natureza' },
      { name: 'Reforço de dunas', type: 'Infraestrutura' },
      { name: 'Atualização do zonamento tampão costeiro', type: 'Política pública' },
    ],
    results: [
      { label: 'Litoral a recuar mais de 1 m/ano' },
      { label: 'Litoral sob faixa tampão gerida' },
      { label: 'Bens na faixa tampão de erosão' },
    ],
    insight: {
      text: 'Os troços que beneficiaram tanto de reposição de areia como de reforço de dunas mostram estabilização da erosão, enquanto os troços apenas repostos continuam a recuar, embora mais devagar.',
      uncertainty: 'As taxas de recuo são medidas por levantamento aéreo anual; o impacto de uma tempestade pode distorcer temporariamente a leitura de um único ano.',
    },
    related: [
      { action: 'Reforço de dunas', outcomeLabel: 'Velocidade de recuo da linha de costa' },
      { action: 'Atualização do zonamento tampão', outcomeLabel: 'Litoral sob faixa tampão gerida' },
      { action: 'Reposição de areia', outcomeLabel: 'Bens na faixa tampão de erosão' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Litoral com proteção adequada contra inundação marinha',
    baselineNote: 'Costa da Apúlia, 2024',
    intro:
      'Pouco mais de metade do litoral urbanizado da Apúlia cumpre atualmente a norma regional atualizada de proteção contra inundação marinha, após uma série de eventos de inundação costeira prejudiciais na última década.',
    ingredients: {
      hazard: [
        { name: 'Altura de inundação, evento de referência', why: 'Define o limiar físico para o qual as defesas costeiras são dimensionadas.' },
        { name: 'Tendência da subida do nível do mar', why: 'Eleva regularmente o nível de referência que as defesas devem superar.' },
      ],
      exposure: [
        { name: 'Bens atrás de defesas não conformes', why: 'Bens ainda expostos apesar de uma proteção existente mas insuficiente.' },
        { name: 'Infraestruturas críticas em zona de inundação marinha', why: 'Portos e redes elétricas e de água geram consequências além do dano direto.' },
      ],
      vulnerability: [
        { name: 'Defesas técnicas envelhecidas', why: 'Diques mais antigos foram muitas vezes projetados segundo uma norma histórica mais baixa.' },
        { name: 'Pouco amortecedor natural restante', why: 'Onde dunas ou zonas húmidas desapareceram, as defesas técnicas sustentam sozinhas toda a carga.' },
      ],
      adaptation: [
        { name: 'Litoral conforme com a norma de proteção', why: 'O resultado principal em torno do qual este caso de adaptação é construído.' },
        { name: 'Comprimento de defesa híbrida', why: 'Acompanha a adoção da abordagem combinada técnica e baseada na natureza, com o melhor desempenho em eventos extremos.' },
      ],
    },
    actions: [
      { name: 'Reforço de dique', type: 'Infraestrutura' },
      { name: 'Restauração de litoral vivo e zona húmida', type: 'Solução baseada na natureza' },
      { name: 'Melhoria da obra de proteção contra inundação marinha', type: 'Infraestrutura' },
    ],
    results: [
      { label: 'Litoral conforme com a norma de inundação marinha' },
      { label: 'Comprimento de defesa híbrida' },
      { label: 'Bens atrás de defesas não conformes' },
    ],
    insight: {
      text: 'Os troços híbridos resistiram melhor durante o evento de inundação marinha de 2023 do que os troços apenas técnicos de exposição comparável, reforçando o argumento a favor de combinar restauração de zonas húmidas e infraestrutura rígida em vez de escolher uma ou outra.',
      uncertainty: 'A comparação de desempenho baseia-se num único evento de tempestade; são necessários mais eventos antes de considerar a vantagem híbrida estatisticamente sólida.',
    },
    related: [
      { action: 'Melhoria da obra de proteção', outcomeLabel: 'Litoral conforme com a norma' },
      { action: 'Restauração de zona húmida', outcomeLabel: 'Comprimento de defesa híbrida' },
      { action: 'Reforço de dique', outcomeLabel: 'Bens atrás de defesas não conformes' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Famílias em zona de recuo de risco muito alto',
    baselineNote: 'Faixa costeira do delta do Ebro, 2024',
    intro:
      'Um troço definido do litoral do delta do Ebro é agora projetado para ficar abaixo do nível das marés normais dentro de 30 anos, segundo o cenário de subida do nível do mar adotado pela região, desencadeando o primeiro processo formal de recuo gerido planeado deste tipo no país.',
    ingredients: {
      hazard: [
        { name: 'Subida do nível do mar projetada a 30 anos', why: 'Define o horizonte de planeamento e o alcance geográfico do recuo.' },
        { name: 'Frequência de inundações incómodas', why: 'Um sinal precoce e tangível da mudança de referência na zona de recuo.' },
      ],
      exposure: [
        { name: 'Famílias em zona de recuo projetada', why: 'A população que este processo de planeamento pretende acompanhar.' },
        { name: 'Infraestruturas públicas em zona de recuo', why: 'Estradas, redes e escolas que também terão de ser relocalizadas ou desativadas.' },
      ],
      vulnerability: [
        { name: 'Proprietários sem poupanças para relocalização', why: 'A capacidade financeira determina se o recuo é voluntário ou forçado.' },
        { name: 'Residência multigeracional', why: 'As famílias mais enraizadas enfrentam frequentemente um custo não financeiro maior com a relocalização.' },
      ],
      adaptation: [
        { name: 'Famílias inscritas no programa de relocalização', why: 'Acompanha a adoção voluntária do principal instrumento político.' },
        { name: 'Plano de uso do solo adotado para terras costeiras libertadas', why: 'Determina se o recuo é seguido de um destino claro e planeado para essas terras.' },
      ],
    },
    actions: [
      { name: 'Início do processo de planeamento do recuo gerido', type: 'Política pública' },
      { name: 'Programa voluntário de compensação para relocalização', type: 'Política pública' },
      { name: 'Plano de renaturalização das terras libertadas', type: 'Solução baseada na natureza' },
    ],
    results: [
      { label: 'Famílias inscritas' },
      { label: 'Frequência de inundações incómodas' },
      { label: 'Terras libertadas sob plano de renaturalização' },
    ],
    insight: {
      text: 'A inscrição avança de forma constante mas mantém-se muito abaixo da proporção de famílias identificadas como de maior risco pela projeção; os planeadores notam que o nível de compensação, mais do que a consciência do risco, é agora o principal travão a uma adoção mais rápida.',
      uncertainty:
        'Este é o primeiro programa de recuo gerido deste tipo no país; os dados comparáveis sobre resultados a longo prazo para as famílias relocalizadas continuam limitados.',
    },
    related: [
      { action: 'Zonamento tampão costeiro', outcomeLabel: 'Famílias inscritas' },
      { action: 'Renaturalização de terras libertadas', outcomeLabel: 'Terras sob plano de renaturalização' },
      { action: 'Programa de compensação para relocalização', outcomeLabel: 'Famílias inscritas' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Cobertura de superfícies impermeáveis',
    baselineNote: 'Núcleo metropolitano de Munique, 2024',
    intro:
      'O núcleo urbano de Munique continua fortemente impermeabilizado, limitando tanto a drenagem natural como o arrefecimento passivo, precisamente quando as ondas de calor de verão e as chuvas intensas se tornam ambas mais frequentes.',
    ingredients: {
      hazard: [
        { name: 'Frequência de episódios combinados de calor e chuvas intensas', why: 'As cidades enfrentam agora ambos os perigos na mesma estação, por vezes na mesma semana.' },
        { name: 'Caudal de pico de águas pluviais', why: 'Define a carga de drenagem que as infraestruturas verdes têm de absorver.' },
      ],
      exposure: [
        { name: 'Cobertura de superfícies impermeáveis', why: 'Fator direto tanto do escoamento superficial como da retenção de calor.' },
        { name: 'População em bairros com pouca cobertura vegetal', why: 'Identifica os residentes sem os benefícios combinados de arrefecimento e drenagem.' },
      ],
      vulnerability: [
        { name: 'Bairros abaixo do limiar de espaços verdes', why: 'Assinala onde a lacuna de qualidade de vida e resiliência é maior.' },
        { name: 'Zonas em risco de descarga do sistema unitário', why: 'Redes de drenagem mais antigas agravam a exposição ao escoamento.' },
      ],
      adaptation: [
        { name: 'Área de infraestruturas verdes', why: 'Acompanha a área combinada de parques, coberturas verdes e valas ajardinadas.' },
        { name: 'Conversão para superfícies permeáveis', why: 'Mede a redução direta da superfície impermeável causadora de ambos os perigos.' },
      ],
    },
    actions: [
      { name: 'Obrigação de cobertura verde para novas construções', type: 'Regulação' },
      { name: 'Programa de valas ajardinadas', type: 'Solução baseada na natureza' },
      { name: 'Renovação com pavimentos permeáveis', type: 'Infraestrutura' },
    ],
    results: [
      { label: 'Cobertura de superfícies impermeáveis' },
      { label: 'Área de infraestruturas verdes' },
      { label: 'Caudal de pico de águas pluviais' },
    ],
    insight: {
      text: 'A redução do escoamento superficial concentrou-se nos bairros que combinaram valas ajardinadas com pavimentos permeáveis; as coberturas verdes isoladamente, apesar de úteis para o arrefecimento, mostraram um efeito de drenagem menor.',
      uncertainty: 'Os números de escoamento são modelizados a partir de uma simulação hidrológica calibrada num subconjunto de pontos de descarga monitorizados, não medidos em toda a cidade.',
    },
    related: [
      { action: 'Programa de valas ajardinadas', outcomeLabel: 'Caudal de pico de águas pluviais' },
      { action: 'Renovação com pavimentos permeáveis', outcomeLabel: 'Cobertura de superfícies impermeáveis' },
      { action: 'Obrigação de cobertura verde', outcomeLabel: 'Área de infraestruturas verdes' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Subestações elétricas em zona de risco de inundação',
    baselineNote: 'Rede metropolitana de Salónica, 2024',
    intro:
      'Uma parte significativa das subestações elétricas e estações de bombagem de Salónica situa-se em zonas de risco de inundação mapeadas, criando um percurso de falha combinada em que uma inundação pode cortar eletricidade e água ao mesmo tempo.',
    ingredients: {
      hazard: [
        { name: 'Coincidência de perigos combinados', why: 'O risco específico é a falha simultânea de dois sistemas, não um ou outro isoladamente.' },
        { name: 'Frequência de ventos extremos e inundações', why: 'Os dois tipos de perigo mais suscetíveis de perturbar infraestruturas ao mesmo tempo.' },
      ],
      exposure: [
        { name: 'Instalações críticas em zona de perigo', why: 'Subestações, estações de bombagem e depósitos situados nas zonas de risco mapeadas.' },
        { name: 'População servida por ativos de ponto único de falha', why: 'Mostra quantos residentes dependem de infraestrutura sem redundância.' },
      ],
      vulnerability: [
        { name: 'Instalações sem alimentação de reserva', why: 'Determina se uma única falha se transforma numa interrupção de serviço mais ampla.' },
        { name: 'Proporção de infraestrutura envelhecida', why: 'Os ativos mais antigos são geralmente menos resilientes sob stress combinado.' },
      ],
      adaptation: [
        { name: 'Instalações críticas reforçadas ou relocalizadas', why: 'Medida direta da redução de exposição para os ativos com maiores consequências.' },
        { name: 'Instalações com alimentação de reserva ou redundância', why: 'Acompanha a medida que limita a extensão de uma falha em cascata.' },
      ],
    },
    actions: [
      { name: 'Programa de proteção contra inundações das subestações', type: 'Infraestrutura' },
      { name: 'Alimentação de reserva, estações de bombagem', type: 'Infraestrutura' },
      { name: 'Relocalização de ativos críticos, 2 instalações', type: 'Infraestrutura' },
    ],
    results: [
      { label: 'Subestações em zona de risco de inundação' },
      { label: 'Instalações com alimentação de reserva' },
      { label: 'Incidentes de falha combinada por ano' },
    ],
    insight: {
      text: 'A instalação de alimentação de reserva produziu a redução mais rápida de incidentes de falha combinada; a proteção contra inundações de cada subestação individual demora mais tempo e é implementada num programa plurianual.',
      uncertainty: 'As contagens de incidentes de falha combinada baseiam-se nos registos de incidentes dos operadores, que podem subestimar cortes breves que se resolvem sozinhos.',
    },
    related: [
      { action: 'Proteção contra inundações das subestações', outcomeLabel: 'Subestações em zona de risco' },
      { action: 'Instalação de alimentação de reserva', outcomeLabel: 'Instalações com alimentação de reserva' },
      { action: 'Relocalização de ativos críticos', outcomeLabel: 'Incidentes de falha combinada' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Departamentos com registo de risco climático partilhado',
    baselineNote: 'Área metropolitana de Lyon, 2024',
    intro:
      'A informação sobre risco climático na área metropolitana de Lyon esteve historicamente separada entre os departamentos de transportes, água, saúde e urbanismo, atrasando a resposta coordenada a eventos combinados.',
    ingredients: {
      hazard: [
        { name: 'Frequência de eventos multiperigo', why: 'As lacunas de governação contam mais quando vários departamentos têm de responder ao mesmo tempo.' },
        { name: 'Tempo de resposta interdepartamental, testado em exercício', why: 'Medida direta da qualidade de coordenação real da estrutura de governação atual.' },
      ],
      exposure: [
        { name: 'População servida por zonas de resposta não coordenadas', why: 'Onde os limites administrativos não coincidem com a geografia de um evento combinado.' },
        { name: 'Departamentos sem dados de risco partilhados', why: 'Define a dimensão da lacuna de coordenação que este caso de adaptação aborda.' },
      ],
      vulnerability: [
        { name: 'Zonas de perigo sobrepostas entre limites departamentais', why: 'Explica por que o planeamento de um único departamento não capta o risco combinado.' },
        { name: 'Ausência de protocolo conjunto de comando de operações', why: 'Uma lacuna de governação precisa e corrigível, não um problema geral de capacidade.' },
      ],
      adaptation: [
        { name: 'Departamentos com registo de risco climático partilhado', why: 'A medida estrutural central da governação integrada.' },
        { name: 'Exercícios conjuntos de resposta multiperigo realizados', why: 'Acompanha se os dados partilhados se traduzem em coordenação realmente ensaiada.' },
      ],
    },
    actions: [
      { name: 'Plataforma partilhada de dados de risco climático', type: 'Governação' },
      { name: 'Adoção do protocolo conjunto de comando de operações', type: 'Governação' },
      { name: 'Exercícios de resposta interdepartamentais', type: 'Preparação' },
    ],
    results: [
      { label: 'Departamentos com registo de risco partilhado' },
      { label: 'Tempo de resposta interdepartamental, exercício' },
      { label: 'Exercícios conjuntos realizados por ano' },
    ],
    insight: {
      text: 'Os tempos de resposta testados em exercício melhoraram mais após a adoção do protocolo conjunto de comando, não apenas pela partilha de dados; a coordenação realmente ensaiada contou mais do que os painéis partilhados por si só.',
      uncertainty: 'Os números de tempo de resposta provêm de exercícios programados, que podem não refletir totalmente a coordenação sob a pressão de um evento real.',
    },
    related: [
      { action: 'Plataforma partilhada de dados de risco', outcomeLabel: 'Departamentos com registo partilhado' },
      { action: 'Exercícios de resposta conjuntos', outcomeLabel: 'Tempo de resposta, exercício' },
      { action: 'Protocolo de comando de operações', outcomeLabel: 'Tempo de resposta, exercício' },
    ],
  },
}
