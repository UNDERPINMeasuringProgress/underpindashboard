// Italian content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      "Nei bacini fluviali e nelle città costiere d'Europa, precipitazioni estreme più frequenti e l'innalzamento del livello del mare stanno portando il rischio di alluvione oltre gli standard storici. Questi casi di adattamento coprono le principali vie di adattamento: mettere in sicurezza persone e beni, preparare le comunità a rispondere, ripristinare i tamponi naturali e modernizzare i sistemi di drenaggio da cui dipendono le città.",
    recipes: {
      'reduce-population-exposure': {
        title: "Ridurre l'esposizione della popolazione alle alluvioni",
        goal: "Ridurre le persone e i beni esposti al rischio di alluvione.",
        tags: ['Esposizione', 'Uso del suolo'],
      },
      'improve-flood-preparedness': {
        title: 'Migliorare la preparazione alle alluvioni',
        goal: "Migliorare l'allerta precoce e la preparazione alle emergenze.",
        tags: ['Preparazione', 'Allerta precoce'],
      },
      'nature-based-flood-protection': {
        title: 'Rafforzare la protezione dalle alluvioni basata sulla natura',
        goal: "Usare il ripristino degli ecosistemi per ridurre gli impatti delle alluvioni.",
        tags: ['Adattamento', 'Soluzioni basate sulla natura'],
      },
      'improve-urban-drainage': {
        title: 'Migliorare il drenaggio urbano',
        goal: "Ridurre gli impatti degli allagamenti urbani da piogge intense.",
        tags: ['Infrastruttura', 'Urbano'],
      },
    },
  },
  extremeHeat: {
    intro:
      "Le ondate di calore stanno diventando più lunghe e intense nell'Europa meridionale e centrale, mettendo sotto pressione i sistemi sanitari pubblici e infrastrutture urbane progettate per un clima più fresco. Questi casi di adattamento affrontano l'esposizione urbana, la protezione dei residenti vulnerabili e le prestazioni termiche degli edifici.",
    recipes: {
      'reduce-urban-heat-exposure': {
        title: "Ridurre l'esposizione al caldo in città",
        goal: 'Abbassare le temperature ambientali e superficiali nelle aree urbane dense.',
        tags: ['Esposizione', 'Verde urbano'],
      },
      'protect-vulnerable-heat': {
        title: 'Proteggere le popolazioni vulnerabili dalle ondate di calore',
        goal: "Migliorare l'allerta precoce e la risposta di emergenza per i residenti a rischio.",
        tags: ['Preparazione', 'Salute pubblica'],
      },
      'building-thermal-resilience': {
        title: 'Migliorare la resilienza termica degli edifici',
        goal: "Ridurre l'esposizione al calore interno tramite ristrutturazioni e standard progettuali.",
        tags: ['Adattamento', 'Edifici'],
      },
    },
  },
  drought: {
    intro:
      "Il calo delle precipitazioni e l'aumento della domanda irrigua stanno mettendo sotto pressione le risorse idriche del bacino mediterraneo. Questi casi di adattamento coprono la riduzione della domanda di acqua, la protezione della produzione agricola negli anni siccitosi e lo sviluppo di fonti idriche non convenzionali.",
    recipes: {
      'water-use-efficiency': {
        title: "Migliorare l'efficienza nell'uso dell'acqua",
        goal: 'Ridurre la domanda idrica non agricola e le perdite di rete.',
        tags: ['Adattamento', 'Approvvigionamento idrico'],
      },
      'agricultural-drought-resilience': {
        title: 'Rafforzare la resilienza agricola alla siccità',
        goal: 'Mantenere la produzione agricola negli anni siccitosi.',
        tags: ['Adattamento', 'Agricoltura'],
      },
      'increase-water-reuse': {
        title: "Ampliare il riutilizzo dell'acqua",
        goal: 'Sviluppare fonti idriche non convenzionali per ridurre la dipendenza dalle piogge.',
        tags: ['Adattamento', 'Approvvigionamento idrico'],
      },
    },
  },
  agriculture: {
    intro:
      "Il cambiamento dei regimi di precipitazione, lo stress termico e nuove pressioni parassitarie stanno trasformando cosa e come gli agricoltori possono coltivare. Questi casi di adattamento coprono la diversificazione colturale, la gestione congiunta di suolo e acqua e il rafforzamento delle reti di sicurezza che aiutano le aziende ad assorbire una stagione negativa.",
    recipes: {
      'diversify-crops': {
        title: 'Diversificare le colture per la resilienza climatica',
        goal: 'Ridurre il rischio climatico legato a una coltura unica tramite la diversificazione.',
        tags: ['Adattamento', 'Pianificazione colturale'],
      },
      'soil-water-management': {
        title: "Migliorare la gestione del suolo e dell'acqua",
        goal: 'Rafforzare la resilienza del suolo per attutire sia la siccità sia le piogge intense.',
        tags: ['Adattamento', 'Salute del suolo'],
      },
      'farmer-early-warning-insurance': {
        title: "Rafforzare l'allerta precoce e l'assicurazione per gli agricoltori",
        goal: 'Aiutare le aziende ad anticipare e assorbire finanziariamente una stagione negativa.',
        tags: ['Preparazione', 'Trasferimento del rischio'],
      },
    },
  },
  wildfire: {
    intro:
      "Stagioni secche più lunghe e un maggiore accumulo di combustibile stanno estendendo il rischio di incendio boschivo nell'Europa meridionale ben oltre il tradizionale picco estivo. Questi casi di adattamento affrontano la riduzione del carico di combustibile, il miglioramento del rilevamento e della risposta, e la preparazione delle comunità che vivono all'interfaccia urbano-forestale.",
    recipes: {
      'reduce-fuel-load': {
        title: 'Ridurre il carico di combustibile forestale',
        goal: "Ridurre il volume e la continuità della vegetazione combustibile nelle aree ad alto rischio.",
        tags: ['Riduzione del rischio', 'Gestione del territorio'],
      },
      'wildfire-detection-response': {
        title: 'Migliorare il rilevamento precoce e la risposta agli incendi boschivi',
        goal: "Ridurre la propagazione del fuoco tramite un rilevamento più rapido e un primo intervento tempestivo.",
        tags: ['Preparazione', 'Allerta precoce'],
      },
      'community-wildfire-preparedness': {
        title: 'Rafforzare la preparazione comunitaria agli incendi boschivi',
        goal: 'Rafforzare la capacità delle comunità a rischio di prepararsi e sopravvivere agli incendi.',
        tags: ['Preparazione', 'Comunità'],
      },
    },
  },
  coastalRisks: {
    intro:
      "L'innalzamento del livello del mare, le mareggiate e l'erosione costiera convergono sulle coste basse d'Europa. Questi casi di adattamento coprono la riduzione dell'esposizione all'erosione, il rafforzamento delle difese costiere e la pianificazione delle aree in cui l'arretramento è l'opzione più resiliente nel lungo periodo.",
    recipes: {
      'reduce-erosion-exposure': {
        title: "Ridurre l'esposizione all'erosione costiera",
        goal: "Limitare lo sviluppo e l'esposizione dei beni nelle aree costiere in erosione attiva.",
        tags: ['Esposizione', 'Uso del suolo'],
      },
      'strengthen-coastal-defences': {
        title: 'Rafforzare le difese costiere',
        goal: 'Combinare misure ingegneristiche e basate sulla natura per ridurre l’impatto delle mareggiate.',
        tags: ['Adattamento', 'Difesa costiera'],
      },
      'managed-retreat-planning': {
        title: "Sostenere la pianificazione dell'arretramento gestito e della delocalizzazione",
        goal: 'Pianificare e sostenere la delocalizzazione delle aree costiere a maggior rischio.',
        tags: ['Adattamento', 'Pianificazione'],
      },
    },
  },
  urbanResilience: {
    intro:
      "Le città concentrano l'esposizione a quasi tutti i pericoli climatici insieme: caldo, alluvioni e pressione su infrastrutture non progettate per gli estremi attuali. Questi casi di adattamento adottano un approccio trasversale: rendere più verde il tessuto urbano, rafforzare le infrastrutture critiche e governare il rischio tra dipartimenti che troppo spesso lavorano in modo isolato.",
    recipes: {
      'urban-green-infrastructure': {
        title: 'Ampliare le infrastrutture verdi urbane',
        goal: 'Ampliare le infrastrutture verdi per offrire insieme raffrescamento, drenaggio e vivibilità.',
        tags: ['Adattamento', 'Verde urbano'],
      },
      'critical-infrastructure-resilience': {
        title: 'Rafforzare la resilienza delle infrastrutture critiche',
        goal: "Rafforzare le reti elettriche, idriche e di trasporto contro lo stress climatico combinato.",
        tags: ['Adattamento', 'Infrastruttura'],
      },
      'integrated-urban-risk-governance': {
        title: 'Migliorare la governance integrata del rischio urbano',
        goal: 'Coordinare la gestione del rischio climatico tra i dipartimenti e le agenzie cittadine.',
        tags: ['Governance', 'Preparazione'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Persone in zone ad alto rischio di alluvione',
    baselineNote: "Bacino del delta dell'Ebro, 2024",
    intro:
      "L'esposizione alle alluvioni nel bacino del delta dell'Ebro è aumentata nell'ultimo decennio, poiché l'urbanizzazione ha avanzato nella pianura alluvionale più rapidamente delle opere di protezione. Circa un residente su sei vive ora in una zona con almeno l'1% di probabilità annua di alluvione.",
    ingredients: {
      hazard: [
        { name: 'Precipitazioni estreme', why: 'Determina quanto spesso la pioggia supera la capacità di drenaggio e del corso d’acqua.' },
        { name: 'Frequenza delle alluvioni', why: 'Traccia quanto spesso viene ora superata la soglia centenaria.' },
      ],
      exposure: [
        { name: 'Popolazione esposta', why: 'Conta i residenti all’interno delle aree alluvionali modellizzate.' },
        { name: 'Beni esposti', why: 'Valuta edifici e infrastrutture all’interno delle stesse aree.' },
      ],
      vulnerability: [
        { name: 'Popolazione vulnerabile', why: 'Segnala i residenti con minore capacità di evacuare o riprendersi.' },
        { name: 'Fattori socioeconomici', why: 'Spiega perché la stessa alluvione colpisce più duramente alcune famiglie.' },
      ],
      adaptation: [
        { name: 'Popolazione protetta', why: 'Conta i residenti dietro difese antialluvione funzionanti.' },
        { name: 'Copertura della protezione antialluvione', why: 'Quota dell’area esposta con una barriera tecnica o basata sulla natura.' },
      ],
    },
    actions: [
      { name: 'Riforma della zonizzazione della pianura alluvionale', type: 'Politica pubblica' },
      { name: 'Riacquisto di 340 proprietà ad alto rischio', type: 'Uso del suolo' },
      { name: 'Ripristino della pianura alluvionale, basso Ebro', type: 'Soluzione basata sulla natura' },
      { name: 'Programma di incentivi alla delocalizzazione', type: 'Politica pubblica' },
    ],
    results: [
      { label: 'Popolazione esposta' },
      { label: 'Beni esposti (relativo)' },
      { label: 'Popolazione protetta' },
    ],
    insight: {
      text: "L'esposizione è diminuita più rapidamente nei due comuni che hanno combinato la riforma della zonizzazione con i riacquisti, invece di affidarsi solo agli incentivi alla delocalizzazione. Il progetto di ripristino del basso Ebro spiega circa un terzo della riduzione.",
      uncertainty:
        'Le stime di esposizione si basano su un aggiornamento 2024 del registro edilizio; i dati precedenti al 2021 sono modellizzati da dati catastali più vecchi e comportano maggiore incertezza.',
    },
    related: [
      { action: 'Riacquisto e riconnessione della pianura alluvionale', outcomeLabel: 'Popolazione esposta' },
      { action: 'Solo riforma della zonizzazione', outcomeLabel: 'Popolazione esposta' },
      { action: 'Riacquisto e arretramento dell’argine', outcomeLabel: 'Beni esposti' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Popolazione coperta da allerte alluvione',
    baselineNote: 'Bacino della Loira, 2024',
    intro:
      "I tempi di allerta nel bacino della Loira sono stati storicamente troppo brevi per le famiglie senza un piano di evacuazione personale. È in corso il dispiegamento di una modernizzazione regionale dell'allerta precoce in un bacino dove le piene lampo possono formarsi in meno di sei ore.",
    ingredients: {
      hazard: [
        { name: 'Frequenza delle piene lampo', why: 'Proprio per questi eventi improvvisi l’allerta precoce deve guadagnare tempo.' },
        { name: 'Velocità di innalzamento del livello del fiume', why: 'Il segnale fisico che attiva un’allerta prima del picco di piena.' },
      ],
      exposure: [
        { name: 'Popolazione nel bacino di allerta', why: 'Determina quanti residenti potrebbe raggiungere un’allerta più rapida.' },
        { name: 'Famiglie senza piano alluvione personale', why: 'Un’allerta è utile solo se seguita da un’azione già provata.' },
      ],
      vulnerability: [
        { name: 'Residenti non iscritti alle allerte mobili', why: 'Il canale principale ora usato per fornire un’allerta tempestiva.' },
        { name: 'Famiglie con mobilità ridotta', why: "L'evacuazione richiede più tempo, quindi queste famiglie devono essere allertate per prime." },
      ],
      adaptation: [
        { name: 'Popolazione coperta da allerte alluvione', why: 'Traccia la portata del sistema di allerta precoce stesso.' },
        { name: 'Famiglie con un piano alluvione provato', why: 'Misura se la copertura si traduce realmente in preparazione.' },
      ],
    },
    actions: [
      { name: 'Modernizzazione della rete di stazioni di misura', type: 'Monitoraggio' },
      { name: 'Campagna di iscrizione alle allerte mobili', type: 'Allerta precoce' },
      { name: 'Sensibilizzazione delle famiglie sul piano alluvione', type: 'Preparazione' },
    ],
    results: [
      { label: 'Popolazione coperta da allerte' },
      { label: 'Famiglie con un piano alluvione' },
      { label: 'Tempo medio di allerta' },
    ],
    insight: {
      text: "Le famiglie iscritte alle allerte mobili avevano circa tre volte più probabilità di completare anche un piano alluvione; le due misure si sono rafforzate a vicenda invece di essere adottate in modo indipendente.",
      uncertainty:
        'I tempi di allerta provengono dai registri del sistema di misura-allerta; il tempo di reazione reale delle famiglie non è stato testato in modo indipendente sul campo.',
    },
    related: [
      { action: 'Rete di stazioni + allerte mobili', outcomeLabel: 'Copertura delle allerte' },
      { action: 'Solo sensibilizzazione delle famiglie', outcomeLabel: 'Famiglie con un piano' },
      { action: 'Stazioni + sensibilizzazione combinate', outcomeLabel: 'Tempo di allerta' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Pianura alluvionale in ripristino attivo',
    baselineNote: 'Bassa pianura veneta, 2024',
    intro:
      "Decenni di costruzione di argini hanno scollegato gran parte della bassa pianura veneta dalla sua pianura alluvionale storica, eliminando uno stoccaggio naturale d'acqua che un tempo attenuava i picchi di piena prima che raggiungessero le aree urbane a valle.",
    ingredients: {
      hazard: [
        { name: 'Portata di picco del fiume', why: 'La portata che argini e pianure alluvionali devono insieme poter assorbire.' },
        { name: 'Frequenza delle alluvioni', why: 'Picchi più frequenti riducono il tempo disponibile tra ripristino e beneficio.' },
      ],
      exposure: [
        { name: 'Popolazione esposta a valle', why: 'La popolazione che il ripristino a monte intende in ultima analisi proteggere.' },
        { name: 'Superficie di pianura alluvionale storica scollegata', why: 'Determina quanta capacità di stoccaggio può ancora essere ripristinata.' },
      ],
      vulnerability: [
        { name: 'Età e stato degli argini', why: 'Gli argini più vecchi e deteriorati sono meno affidabili in un evento estremo.' },
        { name: 'Perdita di zone umide tampone', why: 'Spiega perché i picchi di piena ora raggiungono la valle più rapidamente di prima.' },
      ],
      adaptation: [
        { name: 'Pianura alluvionale riconnessa', why: 'Misura diretta della capacità di stoccaggio naturale ripristinata.' },
        { name: 'Attenuazione della portata di picco', why: 'Il risultato che il ripristino intende realmente produrre a valle.' },
      ],
    },
    actions: [
      { name: 'Arretramento dell’argine, affluente dell’alto Adige', type: 'Soluzione basata sulla natura' },
      { name: 'Progetto pilota di riconnessione delle zone umide', type: 'Soluzione basata sulla natura' },
      { name: 'Acquisizione di terreni nella pianura alluvionale', type: 'Uso del suolo' },
    ],
    results: [
      { label: 'Pianura alluvionale riconnessa' },
      { label: 'Attenuazione della portata di picco' },
      { label: 'Danni da alluvione a valle (relativo)' },
    ],
    insight: {
      text: "L'attenuazione della portata di picco è diventata misurabile solo dopo l'avvio del secondo sito di ripristino; un unico tratto riconnesso non bastava a produrre un effetto visibile a valle.",
      uncertainty:
        'L’attenuazione è modellizzata da una simulazione idraulica validata su due eventi misurati; non è ancora stata testata contro una piena molto estrema.',
    },
    related: [
      { action: 'Ripristino della pianura alluvionale', outcomeLabel: 'Popolazione esposta' },
      { action: 'Riconnessione delle zone umide', outcomeLabel: 'Attenuazione della portata di picco' },
      { action: 'Riacquisto gestito della pianura alluvionale', outcomeLabel: 'Pianura alluvionale riconnessa' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Rete di drenaggio oltre la capacità di progetto',
    baselineNote: 'Centri urbani della Vallonia, 2024',
    intro:
      "Le reti di acque piovane dei centri urbani più vecchi della Vallonia sono state progettate per un'intensità di pioggia che temporali estivi brevi e intensi ora superano regolarmente, causando allagamenti superficiali anche dove il livello dei fiumi resta ben al di sotto degli argini.",
    ingredients: {
      hazard: [
        { name: 'Intensità delle piogge di breve durata', why: 'Il pericolo esatto per cui è dimensionata la capacità di drenaggio urbano.' },
        { name: 'Frequenza degli sfioratori di piena della rete unitaria', why: 'Un segnale diretto che l’attuale capacità della rete è superata.' },
      ],
      exposure: [
        { name: 'Popolazione in zona di allagamento superficiale', why: 'Residenti a rischio anche dove le mappe di alluvione fluviale non mostrano esposizione.' },
        { name: 'Infrastrutture sotterranee esposte', why: 'Beni di trasporto e servizi vulnerabili specificamente agli allagamenti superficiali.' },
      ],
      vulnerability: [
        { name: 'Tratti di rete oltre la capacità', why: 'Individua con precisione dove gli interventi di potenziamento sono più urgenti.' },
        { name: 'Quota di superfici impermeabili', why: 'Determina quanta pioggia raggiunge effettivamente la rete di drenaggio.' },
      ],
      adaptation: [
        { name: 'Lunghezza della rete modernizzata', why: 'Traccia l’ampliamento diretto della capacità della rete di drenaggio.' },
        { name: 'Copertura del drenaggio urbano sostenibile', why: 'Misura la via complementare, basata sulla natura, verso lo stesso risultato.' },
      ],
    },
    actions: [
      { name: 'Potenziamento della capacità della rete fognaria', type: 'Infrastruttura' },
      { name: 'Riqualificazione con drenaggio urbano sostenibile', type: 'Soluzione basata sulla natura' },
      { name: 'Monitoraggio della rete in tempo reale', type: 'Monitoraggio' },
    ],
    results: [
      { label: 'Rete oltre la capacità di progetto' },
      { label: 'Copertura del drenaggio sostenibile' },
      { label: 'Incidenti di allagamento superficiale all’anno' },
    ],
    insight: {
      text: "La riduzione degli incidenti è stata maggiore nei bacini che hanno combinato il potenziamento della capacità con riqualificazioni sostenibili; il solo potenziamento della capacità ha rallentato l'aumento degli incidenti senza ancora invertirlo.",
      uncertainty: 'I conteggi degli incidenti provengono da segnalazioni comunali, che probabilmente sottostimano gli allagamenti superficiali minori e non segnalati.',
    },
    related: [
      { action: 'Programma di riqualificazione sostenibile', outcomeLabel: 'Incidenti di allagamento superficiale' },
      { action: 'Potenziamento della capacità della rete', outcomeLabel: 'Rete oltre la capacità' },
      { action: 'Potenziamento combinato', outcomeLabel: 'Incidenti di allagamento superficiale' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Giorni sopra i 35°C all’anno',
    baselineNote: 'Area metropolitana di Atene, media 2015-2024',
    intro:
      "Il numero di giorni di caldo estivo sopra i 35°C è quasi raddoppiato nel bacino dell'Attica dagli anni '90, concentrato nei quartieri con minore copertura arborea e più superfici di cemento.",
    ingredients: {
      hazard: [
        { name: 'Frequenza delle ondate di calore', why: 'Conta gli episodi di caldo consecutivi oltre la soglia locale.' },
        { name: 'Anomalia della temperatura massima', why: 'Misura quanto gli estremi di calore ora si discostano dal riferimento storico.' },
      ],
      exposure: [
        { name: 'Popolazione in isola di calore urbana', why: 'Individua i residenti dei quartieri costruiti più caldi.' },
        { name: 'Lavoratori esterni esposti', why: "Segnala un'esposizione professionale al calore, un rischio distinto." },
      ],
      vulnerability: [
        { name: 'Quota di popolazione anziana', why: "L'età è il predittore più forte del rischio di mortalità da calore." },
        { name: 'Aree verdi pro capite', why: 'Poca copertura arborea e pochi parchi eliminano il principale raffrescamento passivo di un quartiere.' },
      ],
      adaptation: [
        { name: 'Copertura delle chiome arboree', why: "Traccia l'intervento di raffrescamento urbano più efficace." },
        { name: 'Copertura di tetti/pavimentazioni fredde', why: "Misura l'adozione di ristrutturazioni con superfici riflettenti." },
      ],
    },
    actions: [
      { name: 'Programma di piantumazione urbana', type: 'Soluzione basata sulla natura' },
      { name: 'Progetto pilota di pavimentazioni fredde, 6 quartieri', type: 'Infrastruttura' },
      { name: 'Programma di sussidi per tetti verdi', type: 'Politica pubblica' },
      { name: 'Rete di micro-parchi tascabili', type: 'Soluzione basata sulla natura' },
    ],
    results: [
      { label: 'Temperatura superficiale, quartieri più caldi' },
      { label: 'Copertura delle chiome arboree' },
      { label: 'Popolazione in isola di calore severa' },
    ],
    insight: {
      text: "I quartieri che hanno combinato piantumazione e pavimentazioni fredde hanno registrato circa il doppio della riduzione della temperatura superficiale rispetto alla sola piantumazione. I benefici si concentrano una volta che le chiome raggiungono una soglia di maturità, di solito dopo la seconda estate.",
      uncertainty:
        'La temperatura superficiale deriva da immagini termiche satellitari a 100 m di risoluzione; le medie di quartiere possono nascondere variazioni da isolato a isolato.',
    },
    related: [
      { action: 'Progetto pilota di pavimentazioni fredde', outcomeLabel: 'Temperatura superficiale' },
      { action: 'Sola piantumazione', outcomeLabel: 'Copertura delle chiome arboree' },
      { action: 'Tetti verdi e micro-parchi', outcomeLabel: 'Popolazione in isola di calore' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Chiamate di emergenza legate al calore per ondata',
    baselineNote: 'Regione Puglia, media 2022-2024',
    intro:
      'I ricoveri legati al calore in Puglia aumentano bruscamente durante le ondate di calore di più giorni, concentrati tra i residenti over 75 che vivono soli.',
    ingredients: {
      hazard: [
        { name: "Durata dell'ondata di calore", why: 'Il rischio sanitario si accumula con ogni giorno caldo consecutivo aggiuntivo.' },
        { name: 'Temperatura minima notturna', why: 'La mancanza di raffrescamento notturno è un fattore di mortalità più forte dei picchi diurni.' },
      ],
      exposure: [
        { name: 'Popolazione senza aria condizionata in casa', why: "Le famiglie senza aria condizionata subiscono l'ondata di calore in pieno negli interni." },
        { name: 'Residenti che vivono soli, 75 anni e oltre', why: "L'isolamento ritarda il rilevamento delle emergenze mediche legate al calore." },
      ],
      vulnerability: [
        { name: 'Prevalenza di malattie croniche', why: 'Patologie cardiovascolari e respiratorie aumentano molto il rischio di mortalità da calore.' },
        { name: 'Accesso ai centri di raffrescamento', why: 'La distanza da percorrere determina se i residenti a rischio possono raggiungere un luogo di sollievo.' },
      ],
      adaptation: [
        { name: "Popolazione coperta dall'allerta calore", why: "Misura la portata del sistema di allerta precoce." },
        { name: 'Residenti vulnerabili registrati', why: "Traccia l'iscrizione al registro di monitoraggio che attiva le visite di controllo." },
      ],
    },
    actions: [
      { name: 'Sistema regionale di allerta salute-calore', type: 'Allerta precoce' },
      { name: 'Registro dei residenti vulnerabili e visite', type: 'Servizio sociale' },
      { name: 'Ampliamento della rete di centri di raffrescamento', type: 'Infrastruttura' },
    ],
    results: [
      { label: 'Chiamate di emergenza legate al calore' },
      { label: 'Residenti vulnerabili registrati' },
      { label: 'Affluenza ai centri di raffrescamento' },
    ],
    insight: {
      text: "Le chiamate di emergenza sono calate di più nei quartieri dove il registro delle visite è stato avviato prima dell'apertura del primo centro di raffrescamento; l'accompagnamento sembra contare quanto l'infrastruttura fisica.",
      uncertainty: "I dati delle chiamate di emergenza sono un indicatore indiretto della morbilità da calore; sottostimano i residenti che non chiedono aiuto.",
    },
    related: [
      { action: 'Registro e visite di controllo', outcomeLabel: 'Chiamate di emergenza' },
      { action: 'Ampliamento dei centri di raffrescamento', outcomeLabel: 'Affluenza ai centri' },
      { action: 'Solo sistema di allerta', outcomeLabel: 'Copertura delle allerte' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: "Abitazioni che superano i 30°C in interno nei giorni di picco",
    baselineNote: 'Patrimonio abitativo precedente al 1990, Andalusia',
    intro:
      "Gran parte del patrimonio abitativo andaluso è precedente agli standard termici edilizi. Nei giorni di grande caldo, le temperature interne degli edifici più vecchi superano regolarmente i livelli considerati sicuri per i residenti anziani.",
    ingredients: {
      hazard: [
        { name: 'Temperatura interna di picco', why: 'L’esposizione che raggiunge realmente i residenti, distinta dalle rilevazioni esterne.' },
        { name: "Frequenza delle ondate di calore", why: "Eventi più frequenti lasciano meno tempo perché le misure di ristrutturazione ripaghino." },
      ],
      exposure: [
        { name: 'Abitazioni precedenti al 1990', why: 'Individua il patrimonio costruito prima che esistessero standard termici.' },
        { name: 'Famiglie senza isolamento', why: 'Indicatore diretto del bisogno di ristrutturazione.' },
      ],
      vulnerability: [
        { name: 'Quota di proprietari a basso reddito', why: 'Il costo della ristrutturazione è la principale barriera per le famiglie più esposte.' },
        { name: "Abitazioni all'ultimo piano o mal ventilate", why: "La posizione nell'edificio aggrava il rischio termico indipendentemente dal reddito." },
      ],
      adaptation: [
        { name: 'Abitazioni ristrutturate', why: "Traccia l'adozione di interventi di isolamento, ombreggiamento e ventilazione." },
        { name: 'Edifici conformi al nuovo standard termico', why: 'Misura la conformità allo standard edilizio regionale rivisto.' },
      ],
    },
    actions: [
      { name: 'Sussidio regionale alla ristrutturazione', type: 'Politica pubblica' },
      { name: 'Nuovo standard termico edilizio', type: 'Regolamentazione' },
      { name: 'Progetto pilota di ristrutturazione con ombreggiamento esterno', type: 'Infrastruttura' },
    ],
    results: [
      { label: 'Abitazioni oltre i 30°C in interno' },
      { label: 'Abitazioni ristrutturate' },
      { label: 'Edifici conformi al nuovo standard' },
    ],
    insight: {
      text: "L'uso del sussidio si è concentrato tra i proprietari già vicini alla soglia di reddito; le famiglie più modeste, spesso in affitto, ne hanno beneficiato meno finora.",
      uncertainty:
        'I dati di temperatura interna provengono da un panel di 1.200 abitazioni con sensori, non dall’intero patrimonio, e potrebbero non generalizzarsi alle abitazioni rurali.',
    },
    related: [
      { action: 'Sussidio alla ristrutturazione', outcomeLabel: 'Abitazioni ristrutturate' },
      { action: 'Progetto pilota di ombreggiamento', outcomeLabel: 'Temperatura interna di picco' },
      { action: 'Nuovo standard edilizio', outcomeLabel: 'Edifici conformi' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Tasso di perdite della rete idrica',
    baselineNote: 'Gestore regionale della Tessaglia, 2023',
    intro:
      "Quasi un terzo dell'acqua trattata nella rete di distribuzione della Tessaglia si perde prima di raggiungere gli utenti, proprio mentre la domanda aumenta molto negli anni di siccità quando il livello dei bacini scende.",
    ingredients: {
      hazard: [
        { name: 'Indice di precipitazione standardizzato', why: 'Misura standard dello scostamento della pioggia dalla norma.' },
        { name: 'Livello di invaso dei bacini', why: 'Indicatore diretto del margine restante prima delle restrizioni d’uso.' },
      ],
      exposure: [
        { name: 'Popolazione sotto restrizione d’uso', why: 'Conta i residenti soggetti a restrizioni attive.' },
        { name: 'Domanda comunale', why: 'Definisce la base che le misure di efficienza mirano a ridurre.' },
      ],
      vulnerability: [
        { name: 'Comuni con fonte unica', why: 'I comuni senza fonte di riserva non hanno margine se la fonte principale si guasta.' },
        { name: 'Età della rete', why: 'Le reti di tubazioni più vecchie perdono più acqua per perdite.' },
      ],
      adaptation: [
        { name: 'Tasso di perdite della rete', why: 'Traccia l’acqua non fatturata persa per perdite prima di raggiungere un rubinetto.' },
        { name: 'Copertura dei contatori intelligenti', why: 'Consente il rilevamento delle perdite e una tariffazione legata alla domanda.' },
      ],
    },
    actions: [
      { name: 'Rilevamento perdite e sostituzione tubazioni', type: 'Infrastruttura' },
      { name: 'Installazione di contatori intelligenti', type: 'Infrastruttura' },
      { name: 'Tariffazione progressiva in siccità', type: 'Politica pubblica' },
    ],
    results: [
      { label: 'Tasso di perdite della rete' },
      { label: 'Copertura dei contatori intelligenti' },
      { label: 'Domanda di picco stagionale' },
    ],
    insight: {
      text: "La riduzione delle perdite ha preceduto la riduzione della domanda; la sostituzione delle tubazioni ha dato risultati più rapidi della riforma tariffaria, ancora alla sua prima stagione completa.",
      uncertainty: 'I dati sulla domanda non sono corretti per le variazioni meteorologiche; parte del calo potrebbe riflettere un 2023 più mite piuttosto che la sola riforma tariffaria.',
    },
    related: [
      { action: 'Installazione di contatori intelligenti', outcomeLabel: 'Tasso di perdite della rete' },
      { action: 'Sola sostituzione delle tubazioni', outcomeLabel: 'Tasso di perdite della rete' },
      { action: 'Tariffazione progressiva in siccità', outcomeLabel: 'Domanda di picco stagionale' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Superficie irrigua in irrigazione deficitaria',
    baselineNote: 'Alentejo, stagione colturale 2024',
    intro:
      "Le aziende dell'Alentejo dipendono fortemente dall'irrigazione da bacini scesi sotto il 40 % della capacità in tre degli ultimi cinque anni, imponendo un'irrigazione deficitaria su una quota crescente di terreni coltivati.",
    ingredients: {
      hazard: [
        { name: 'Mesi secchi consecutivi', why: "Lo stress idrico agricolo si accumula con la durata, non solo con il deficit di pioggia." },
        { name: 'Deficit di umidità del suolo', why: 'Più direttamente legato allo stress delle colture rispetto al solo deficit di pioggia.' },
      ],
      exposure: [
        { name: 'Superficie di terreni irrigui', why: 'Definisce la superficie a rischio in caso di restrizione dell’assegnazione idrica.' },
        { name: 'Aziende dipendenti da fonte unica', why: 'Concentra il rischio quando quella fonte viene limitata.' },
      ],
      vulnerability: [
        { name: 'Quota di piccole aziende', why: "Le piccole aziende hanno meno capitale da investire in misure di efficienza." },
        { name: 'Quota di colture ad alto consumo idrico', why: "La composizione colturale determina l'esposizione della produzione ai tagli di assegnazione." },
      ],
      adaptation: [
        { name: 'Copertura in irrigazione a goccia', why: 'La leva principale per ridurre la domanda idrica agricola senza ridurre la resa.' },
        { name: 'Adozione di varietà resistenti alla siccità', why: 'Riduce direttamente la sensibilità della resa allo stress idrico.' },
      ],
    },
    actions: [
      { name: 'Sussidi per la conversione a goccia', type: 'Politica pubblica' },
      { name: 'Prove di varietà resistenti alla siccità', type: 'Agricoltura' },
      { name: "Rete di sensori di umidità del suolo", type: 'Monitoraggio' },
    ],
    results: [
      { label: 'Consumo idrico per ettaro' },
      { label: 'Copertura in irrigazione a goccia' },
      { label: 'Variabilità della resa negli anni di siccità' },
    ],
    insight: {
      text: "Le aziende passate alla goccia prima di adottare varietà resistenti alla siccità hanno registrato il maggior risparmio idrico combinato; le due misure sembrano rafforzarsi a vicenda invece di sostituirsi.",
      uncertainty: 'La variabilità della resa è stimata su un campione di 280 aziende iscritte al programma di sussidio, che potrebbe non rappresentare le aziende non partecipanti.',
    },
    related: [
      { action: 'Conversione a irrigazione a goccia', outcomeLabel: 'Consumo idrico per ettaro' },
      { action: 'Varietà resistenti alla siccità', outcomeLabel: 'Variabilità della resa' },
      { action: 'Monitoraggio dell’umidità del suolo', outcomeLabel: 'Consumo idrico per ettaro' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Acque reflue trattate riutilizzate',
    baselineNote: 'Regione di Murcia, 2024, prevalentemente per irrigazione',
    intro:
      "Murcia riutilizza già più acque reflue trattate della maggior parte d'Europa, ma la capacità di riutilizzo ha raggiunto un plateau, poiché la domanda cresce più velocemente di quanto gli impianti di trattamento possano essere ampliati.",
    ingredients: {
      hazard: [
        { name: 'Deficit di precipitazione pluriennale', why: 'Determina la pressione sulle fonti non convenzionali.' },
        { name: 'Tendenza degli afflussi ai bacini', why: 'Una tendenza al ribasso segnala che il riutilizzo dovrà coprire una quota crescente della domanda.' },
      ],
      exposure: [
        { name: 'Domanda coperta con acqua riutilizzata', why: "Mostra quanto l'approvvigionamento attuale dipenda già dal riutilizzo." },
        { name: 'Utenti agricoli con acqua riutilizzata', why: 'Concentrazione della dipendenza tra gli utenti irrigui.' },
      ],
      vulnerability: [
        { name: 'Margine di capacità degli impianti di trattamento', why: 'Un margine ridotto significa che la capacità di riutilizzo non può assorbire un nuovo aumento della domanda.' },
        { name: 'Esposizione al costo della dissalazione', why: 'La principale fonte di riserva è anche la più costosa e ad alta intensità energetica.' },
      ],
      adaptation: [
        { name: 'Acque reflue trattate riutilizzate', why: "Misura diretta dell'approvvigionamento non convenzionale che sostituisce la domanda di acqua dolce." },
        { name: 'Capacità dell’infrastruttura di riutilizzo', why: 'Traccia se la capacità di trattamento tiene il passo con la domanda.' },
      ],
    },
    actions: [
      { name: "Ampliamento dell'impianto di trattamento terziario", type: 'Infrastruttura' },
      { name: 'Rete di distribuzione dell’acqua riutilizzata', type: 'Infrastruttura' },
      { name: 'Incentivo al riutilizzo agricolo', type: 'Politica pubblica' },
    ],
    results: [
      { label: 'Acque reflue trattate riutilizzate' },
      { label: 'Domanda di acqua dolce compensata' },
      { label: 'Margine di capacità di trattamento' },
    ],
    insight: {
      text: "I volumi riutilizzati continuano a crescere, ma il margine di capacità in restringimento è il punto da monitorare; senza un nuovo ampliamento degli impianti, la crescita del riutilizzo dovrebbe stagnare entro due o tre stagioni.",
      uncertainty: 'Il margine di capacità è modellizzato su cifre dichiarate dagli operatori e non è stato verificato in modo indipendente dal 2023.',
    },
    related: [
      { action: 'Ampliamento della rete di riutilizzo', outcomeLabel: 'Acque reflue riutilizzate' },
      { action: "Ampliamento dell'impianto di trattamento", outcomeLabel: 'Margine di capacità' },
      { action: 'Incentivo al riutilizzo agricolo', outcomeLabel: 'Domanda di acqua dolce compensata' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Terreni coltivati in monocoltura continua',
    baselineNote: 'Bassa pianura veneta, 2024',
    intro:
      "Quasi la metà dei terreni coltivati della bassa pianura veneta resta in rotazione continua di mais, un sistema sempre più esposto a stress termico e stress idrico estivo nello stesso anno.",
    ingredients: {
      hazard: [
        { name: 'Giorni di stress termico nella stagione colturale', why: 'Causa direttamente perdite di resa nelle colture sensibili al calore.' },
        { name: 'Deficit di precipitazione estiva', why: 'Aggrava lo stress termico nella stessa finestra critica di crescita.' },
      ],
      exposure: [
        { name: 'Superficie in rotazione monoculturale', why: 'Una scelta colturale concentrata concentra il rischio climatico.' },
        { name: 'Reddito agricolo dipendente da una sola coltura', why: "L'esposizione finanziaria riflette l'esposizione agronomica." },
      ],
      vulnerability: [
        { name: 'Quota di piccole aziende', why: "Le piccole aziende hanno meno capacità di assorbire il costo del passaggio alla diversificazione." },
        { name: 'Accesso a sbocchi di mercato per altre colture', why: 'La diversificazione conviene solo se esiste un acquirente per la nuova coltura.' },
      ],
      adaptation: [
        { name: 'Superficie in rotazione diversificata', why: "Traccia l'adozione della pratica di adattamento centrale." },
        { name: 'Aziende con una coltura da reddito secondaria', why: 'Misura più diretta della riduzione del rischio ottenuta rispetto alla sola superficie.' },
      ],
    },
    actions: [
      { name: 'Servizio di consulenza alla diversificazione', type: 'Estensione agricola' },
      { name: 'Sviluppo di sbocchi di mercato per altre colture', type: 'Mercato' },
      { name: 'Sussidi di transizione alla diversificazione', type: 'Politica pubblica' },
    ],
    results: [
      { label: 'Superficie in rotazione diversificata' },
      { label: 'Aziende con una coltura da reddito secondaria' },
      { label: 'Perdita di resa negli anni di stress termico' },
    ],
    insight: {
      text: "Le aziende diversificate con accompagnamento tecnico hanno registrato circa il doppio del guadagno in stabilità di resa rispetto a quelle che hanno ricevuto solo sussidi; l'accesso alla consulenza agronomica sembra contare più dell'importo del sussidio.",
      uncertainty: 'I dati di perdita di resa confrontano un piccolo panel di aziende diversificate con le medie regionali, senza un gruppo di controllo abbinato.',
    },
    related: [
      { action: 'Solo servizio di consulenza', outcomeLabel: 'Superficie in rotazione diversificata' },
      { action: 'Sviluppo di sbocchi di mercato', outcomeLabel: 'Coltura da reddito secondaria' },
      { action: 'Sussidi di transizione', outcomeLabel: 'Perdita di resa negli anni di stress termico' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Terreni coltivati con colture di copertura',
    baselineNote: 'Vallonia, 2024',
    intro:
      "La sostanza organica del suolo è diminuita in gran parte dei terreni coltivati della Vallonia negli ultimi decenni, riducendo la capacità del suolo di trattenere acqua sia in periodo secco sia durante piogge intense.",
    ingredients: {
      hazard: [
        { name: 'Indice di intensità delle precipitazioni', why: 'Determina quanta acqua il suolo deve assorbire in una finestra breve.' },
        { name: 'Giorni secchi consecutivi', why: 'Definisce la componente di siccità della sfida di ritenzione idrica del suolo.' },
      ],
      exposure: [
        { name: 'Terreni coltivati con struttura del suolo degradata', why: 'Individua i terreni meno capaci di attutire uno dei due estremi.' },
        { name: "Pendii coltivati soggetti a erosione", why: "Aggrava la perdita di ritenzione idrica con la perdita di terreno fertile." },
      ],
      vulnerability: [
        { name: 'Sostanza organica del suolo, aziende più fragili', why: 'Le aziende che partono dai suoli più poveri accumulano rischio più rapidamente.' },
        { name: 'Quota di lavorazione continua del suolo', why: 'La pratica dell’aratura è il principale motore della degradazione continua del suolo.' },
      ],
      adaptation: [
        { name: 'Copertura con colture di copertura', why: 'Traccia la pratica più direttamente legata al ripristino della capacità di ritenzione idrica del suolo.' },
        { name: 'Superficie in lavorazione ridotta o senza lavorazione', why: "Misura l'adozione della pratica complementare di gestione del suolo." },
      ],
    },
    actions: [
      { name: 'Sussidio alle colture di copertura', type: 'Politica pubblica' },
      { name: 'Sostegno alla transizione verso la non lavorazione', type: 'Politica pubblica' },
      { name: 'Rete di monitoraggio del suolo', type: 'Monitoraggio' },
    ],
    results: [
      { label: 'Terreni coltivati con colture di copertura' },
      { label: 'Sostanza organica del suolo, aziende monitorate' },
      { label: 'Ruscellamento dopo piogge intense' },
    ],
    insight: {
      text: "La riduzione del ruscellamento è diventata misurabile solo alla terza stagione dopo l'adozione delle colture di copertura, una volta ripristinata visibilmente la sostanza organica; il beneficio segue il cambiamento di pratica con circa due anni di ritardo.",
      uncertainty: 'La sostanza organica del suolo è campionata annualmente su un sottoinsieme di monitoraggio di 400 aziende; le medie regionali sono estrapolate da quel campione.',
    },
    related: [
      { action: 'Sussidio alle colture di copertura', outcomeLabel: 'Copertura con colture di copertura' },
      { action: 'Transizione verso la non lavorazione', outcomeLabel: 'Ruscellamento dopo piogge intense' },
      { action: 'Rete di monitoraggio del suolo', outcomeLabel: 'Sostanza organica del suolo' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: "Aziende coperte da assicurazione indicizzata al clima",
    baselineNote: 'Puglia, 2024',
    intro:
      "Il tasso di sottoscrizione dell'assicurazione raccolto indicizzata al clima in Puglia resta basso rispetto alla crescente esposizione sia alla siccità sia alle gelate tardive, lasciando molte aziende finanziariamente esposte a una singola stagione negativa.",
    ingredients: {
      hazard: [
        { name: 'Affidabilità delle previsioni stagionali', why: "Determina il margine di anticipo che l'allerta precoce può realmente offrire." },
        { name: 'Frequenza di episodi combinati caldo-siccità', why: 'La combinazione di rischi esatta per cui sono tariffati i prodotti assicurativi.' },
      ],
      exposure: [
        { name: 'Superficie coltivata non assicurata', why: "Misura diretta dell'esposizione finanziaria a una stagione negativa." },
        { name: 'Aziende senza abbonamento alle previsioni', why: "Individua le aziende fuori dal circuito informativo dell'allerta precoce." },
      ],
      vulnerability: [
        { name: 'Rapporto debito/reddito delle aziende', why: 'Determina quanto una singola stagione negativa può minacciare la sostenibilità dell’azienda.' },
        { name: 'Quota di piccole aziende', why: 'Le piccole aziende sono generalmente le meno capaci di autoassicurarsi tramite risparmio.' },
      ],
      adaptation: [
        { name: 'Sottoscrizione assicurativa', why: "Traccia l'adozione del principale strumento di resilienza finanziaria." },
        { name: 'Abbonati alle previsioni stagionali', why: 'Misura la portata del servizio di consulenza per l’allerta precoce.' },
      ],
    },
    actions: [
      { name: 'Sussidio all’assicurazione indicizzata al clima', type: 'Politica pubblica' },
      { name: 'Servizio di consulenza sulle previsioni stagionali', type: 'Allerta precoce' },
      { name: 'Programma di sensibilizzazione delle cooperative', type: 'Estensione agricola' },
    ],
    results: [
      { label: 'Sottoscrizione assicurativa' },
      { label: 'Abbonati alle previsioni' },
      { label: 'Superficie coltivata non assicurata' },
    ],
    insight: {
      text: "La sottoscrizione è cresciuta più rapidamente grazie alla sensibilizzazione delle cooperative che al solo sussidio; gli agricoltori erano più propensi a sottoscrivere dopo aver sentito un vicino che aveva ricevuto un risarcimento.",
      uncertainty: 'I dati di sottoscrizione sono autodichiarati dagli assicuratori; i confronti tra regioni vanno considerati indicativi, non precisi.',
    },
    related: [
      { action: 'Servizio di consulenza sulle previsioni', outcomeLabel: 'Abbonati alle previsioni' },
      { action: 'Sensibilizzazione delle cooperative', outcomeLabel: 'Sottoscrizione assicurativa' },
      { action: 'Solo sussidio assicurativo', outcomeLabel: 'Sottoscrizione assicurativa' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Superficie forestale ad alto carico di combustibile',
    baselineNote: "Provenza-Alpi-Costa Azzurra, 2024",
    intro:
      "Decenni di calo del pascolo e della gestione forestale hanno lasciato ampie aree boschive della Provenza con carichi di combustibile densi e continui, permettendo agli incendi di propagarsi più velocemente e bruciare più intensamente.",
    ingredients: {
      hazard: [
        { name: 'Indice meteorologico di rischio incendio', why: 'Combina temperatura, umidità e vento in una misura giornaliera standard del pericolo di incendio.' },
        { name: 'Contenuto di umidità del combustibile', why: 'Il fattore fisico diretto della facilità con cui la vegetazione si infiamma e propaga il fuoco.' },
      ],
      exposure: [
        { name: 'Superficie forestale all’interfaccia urbano-forestale', why: 'Dove combustibile e insediamenti si sovrappongono, le conseguenze di un innesco sono maggiori.' },
        { name: 'Superficie ad alto carico di combustibile non trattata', why: 'Definisce l’ampiezza del compito di riduzione del combustibile ancora da svolgere.' },
      ],
      vulnerability: [
        { name: 'Tasso di abbandono dei terreni', why: 'I terreni agricoli abbandonati sono un importante motore dell’accumulo di combustibile.' },
        { name: 'Comunità con accesso su un’unica via', why: 'Vie di evacuazione limitate aggravano le conseguenze di un incendio rapido.' },
      ],
      adaptation: [
        { name: 'Lunghezza della rete di fasce tagliafuoco', why: 'Traccia la misura fisica principale per rallentare la propagazione del fuoco.' },
        { name: 'Superficie in fuoco prescritto/pascolo', why: 'Misura la riduzione attiva del carico di combustibile oltre le fasce passive.' },
      ],
    },
    actions: [
      { name: 'Ampliamento della rete di fasce tagliafuoco', type: 'Gestione del territorio' },
      { name: 'Programma di pascolo dirigito', type: 'Gestione del territorio' },
      { name: 'Progetto pilota di fuoco prescritto', type: 'Gestione del territorio' },
    ],
    results: [
      { label: 'Superficie forestale ad alto carico di combustibile' },
      { label: 'Lunghezza della rete di fasce tagliafuoco' },
      { label: 'Superficie in pascolo dirigito' },
    ],
    insight: {
      text: "Le fasce tagliafuoco combinate con il pascolo dirigito hanno ridotto il carico di combustibile circa il 40 % più velocemente delle sole fasce, sebbene la crescita della superficie pascolata sia rallentata man mano che i terreni più accessibili sono già impegnati.",
      uncertainty: 'Il carico di combustibile è stimato tramite rilievi LiDAR periodici, circa ogni due anni; l’evoluzione anno su anno è interpolata tra le date di rilievo.',
    },
    related: [
      { action: 'Programma di fuoco prescritto', outcomeLabel: 'Superficie ad alto carico di combustibile' },
      { action: 'Ampliamento delle fasce tagliafuoco', outcomeLabel: 'Lunghezza della rete di fasce' },
      { action: 'Pascolo dirigito', outcomeLabel: 'Superficie in pascolo dirigito' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Tempo medio di primo intervento',
    baselineNote: 'Zone ad alto rischio, Andalusia, 2024',
    intro:
      "Il tempo medio di intervento nelle zone ad alto rischio è calato molto dall'avvio di una rete di rilevamento satellitare e con telecamere, sebbene permangano lacune di copertura nelle aree forestali più remote.",
    ingredients: {
      hazard: [
        { name: 'Indice meteorologico di rischio incendio', why: 'I giorni ad alto pericolo sono quelli in cui un rilevamento rapido conta di più.' },
        { name: 'Densità storica di focolai di incendio', why: 'Individua dove l’investimento in rilevamento ha il miglior ritorno atteso.' },
      ],
      exposure: [
        { name: 'Superficie forestale senza copertura telecamere', why: 'Le lacune di rilevamento si traducono direttamente in un intervento più lento.' },
        { name: 'Comunità a oltre 20 minuti di intervento', why: "Definisce la popolazione più esposta a un primo intervento lento." },
      ],
      vulnerability: [
        { name: 'Zone con un’unica via di accesso', why: 'Rallenta sia l’arrivo delle squadre di rilevamento sia l’evacuazione.' },
        { name: 'Zone di intervento dipendenti da volontari', why: 'La capacità di intervento è minore dove le squadre professionali sono più lontane.' },
      ],
      adaptation: [
        { name: 'Copertura della rete di rilevamento', why: 'Traccia la quota di bosco ad alto rischio sotto sorveglianza attiva.' },
        { name: 'Tempo medio di primo intervento', why: 'Il risultato che l’investimento in rilevamento intende migliorare.' },
      ],
    },
    actions: [
      { name: 'Rete di rilevamento satellitare e con telecamere', type: 'Monitoraggio' },
      { name: 'Base elicotteri di intervento rapido aggiuntiva', type: 'Intervento' },
      { name: 'Ampliamento della formazione delle squadre volontarie', type: 'Preparazione' },
    ],
    results: [
      { label: 'Tempo medio di primo intervento' },
      { label: 'Copertura della rete di rilevamento' },
      { label: 'Superficie bruciata per focolaio' },
    ],
    insight: {
      text: "La superficie bruciata per focolaio è calata di più nelle zone che hanno ottenuto sia la copertura telecamere sia una base elicotteri più vicina; il solo rilevamento, senza un mezzo di intervento più rapido nelle vicinanze, ha mostrato un effetto minore.",
      uncertainty: "La superficie bruciata per focolaio è sensibile alla variabilità meteorologica annuale; il livellamento pluriennale riduce questo rumore senza eliminarlo.",
    },
    related: [
      { action: 'Rete di rilevamento con telecamere', outcomeLabel: 'Copertura di rilevamento' },
      { action: 'Aggiunta di una base elicotteri', outcomeLabel: 'Tempo di primo intervento' },
      { action: 'Formazione delle squadre volontarie', outcomeLabel: 'Superficie bruciata per focolaio' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Abitazioni con fascia difendibile sgombrata',
    baselineNote: 'Interfaccia urbano-forestale, Attica',
    intro:
      "La maggior parte delle abitazioni all'interfaccia urbano-forestale dell'Attica non ha ancora una fascia difendibile sgombrata, e molte comunità non hanno mai provato un percorso di evacuazione.",
    ingredients: {
      hazard: [
        { name: 'Indice meteorologico di rischio incendio', why: 'Definisce la frequenza delle condizioni per cui le comunità devono essere preparate.' },
        { name: 'Distanza di proiezione delle faville', why: 'Determina a quale distanza dal fronte di fuoco un’abitazione resta a rischio.' },
      ],
      exposure: [
        { name: 'Abitazioni all’interfaccia urbano-forestale', why: 'La popolazione che questo caso di adattamento è pensato specificamente per proteggere.' },
        { name: 'Comunità con un’unica via di evacuazione', why: 'Concentra le conseguenze se quella via viene bloccata.' },
      ],
      vulnerability: [
        { name: 'Famiglie senza piano antincendio', why: "L'assenza di piano è il predittore più forte di un'evacuazione ritardata." },
        { name: 'Residenti anziani o con mobilità ridotta', why: "Un'evacuazione più lenta aggrava le conseguenze di un incendio rapido." },
      ],
      adaptation: [
        { name: 'Conformità della fascia difendibile', why: "La principale misura a livello di abitazione che riduce il rischio di innesco da faville." },
        { name: 'Famiglie con un piano di evacuazione provato', why: 'Traccia la preparazione a livello comunitario, non solo la fascia fisica.' },
      ],
    },
    actions: [
      { name: 'Programma di sussidio e ispezione della fascia difendibile', type: 'Politica pubblica' },
      { name: 'Esercitazioni di evacuazione comunitarie', type: 'Preparazione' },
      { name: 'Rete di referenti antincendio di quartiere', type: 'Comunità' },
    ],
    results: [
      { label: 'Conformità della fascia difendibile' },
      { label: 'Famiglie con un piano di evacuazione' },
      { label: 'Strutture perse per evento' },
    ],
    insight: {
      text: "I quartieri con un referente antincendio attivo hanno registrato tassi di conformità circa il 50 % più alti di quelli che si affidavano solo al programma di sussidio; un contatto locale di fiducia sembra contare più dell'obbligo di ispezione.",
      uncertainty:
        'I dati sulle strutture perse provengono da un numero limitato di eventi in tre stagioni e sono sensibili al luogo esatto in cui quegli incendi si sono verificati.',
    },
    related: [
      { action: 'Rete di referenti antincendio', outcomeLabel: 'Conformità della fascia difendibile' },
      { action: 'Esercitazioni di evacuazione', outcomeLabel: 'Famiglie con un piano' },
      { action: 'Programma di sussidio e ispezione', outcomeLabel: 'Strutture perse per evento' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: "Litorale che arretra di oltre un metro all'anno",
    baselineNote: 'Costa della Zelanda, 2024',
    intro:
      "Quasi un terzo del litorale aperto della Zelanda ora arretra di oltre un metro all'anno, collocando una quota crescente di infrastrutture costiere all'interno della fascia tampone di erosione definita decenni fa.",
    ingredients: {
      hazard: [
        { name: 'Velocità di arretramento della linea di costa', why: "Misura fisica diretta del pericolo di erosione." },
        { name: 'Frequenza delle mareggiate', why: "Le tempeste trasformano l'erosione graduale in perdita improvvisa." },
      ],
      exposure: [
        { name: 'Beni nella fascia tampone di erosione', why: 'Beni e infrastrutture a rischio nella zona di arretramento proiettata.' },
        { name: 'Popolazione in zone costiere basse', why: "Residenti esposti simultaneamente a erosione e allagamento marino." },
      ],
      vulnerability: [
        { name: "Dipendenza da un'unica via di accesso", why: 'Le comunità costiere hanno spesso percorsi limitati di evacuazione e rifornimento.' },
        { name: 'Economia locale dipendente dal turismo', why: "L'erosione minaccia l'attrattiva balneare da cui dipende l'economia locale." },
      ],
      adaptation: [
        { name: 'Volume di ripascimento con sabbia', why: 'La misura principale usata per compensare l’erosione su questo litorale.' },
        { name: 'Litorale sotto fascia tampone gestita', why: 'Traccia la quota di litorale con un piano formale di gestione dell’erosione.' },
      ],
    },
    actions: [
      { name: 'Programma di ripascimento con sabbia', type: 'Soluzione basata sulla natura' },
      { name: 'Rafforzamento delle dune', type: 'Infrastruttura' },
      { name: 'Aggiornamento della zonizzazione tampone costiera', type: 'Politica pubblica' },
    ],
    results: [
      { label: 'Litorale che arretra oltre 1 m/anno' },
      { label: 'Litorale sotto fascia tampone gestita' },
      { label: 'Beni nella fascia tampone di erosione' },
    ],
    insight: {
      text: "I tratti che hanno beneficiato sia di ripascimento sia di rafforzamento delle dune mostrano una stabilizzazione dell'erosione, mentre i tratti solo ripascimenti continuano ad arretrare, sebbene più lentamente.",
      uncertainty: "I tassi di arretramento sono misurati con rilievo aereo annuale; l'impatto di una tempesta può distorcere temporaneamente la lettura di un singolo anno.",
    },
    related: [
      { action: 'Rafforzamento delle dune', outcomeLabel: 'Velocità di arretramento della linea di costa' },
      { action: 'Aggiornamento della zonizzazione tampone', outcomeLabel: 'Litorale sotto fascia tampone gestita' },
      { action: 'Ripascimento con sabbia', outcomeLabel: 'Beni nella fascia tampone di erosione' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: "Litorale con protezione adeguata dall'allagamento marino",
    baselineNote: 'Costa della Puglia, 2024',
    intro:
      "Poco più della metà del litorale urbanizzato della Puglia soddisfa attualmente lo standard regionale aggiornato di protezione dall'allagamento marino, dopo una serie di eventi di allagamento costiero dannosi nell'ultimo decennio.",
    ingredients: {
      hazard: [
        { name: 'Altezza di allagamento, evento di riferimento', why: 'Definisce la soglia fisica per cui sono dimensionate le difese costiere.' },
        { name: 'Tendenza dell’innalzamento del livello del mare', why: 'Innalza regolarmente il livello di riferimento che le difese devono superare.' },
      ],
      exposure: [
        { name: 'Beni dietro difese non conformi', why: 'Beni ancora esposti nonostante una protezione esistente ma insufficiente.' },
        { name: 'Infrastrutture critiche in zona di allagamento marino', why: 'Porti e reti elettriche e idriche generano conseguenze oltre il danno diretto.' },
      ],
      vulnerability: [
        { name: 'Difese tecniche invecchiate', why: 'Gli argini più vecchi sono spesso stati progettati secondo uno standard storico più basso.' },
        { name: 'Scarso tampone naturale residuo', why: 'Dove dune o zone umide sono scomparse, le difese tecniche sostengono da sole tutto il carico.' },
      ],
      adaptation: [
        { name: 'Litorale conforme allo standard di protezione', why: 'Il risultato principale attorno a cui è costruito questo caso di adattamento.' },
        { name: 'Lunghezza della difesa ibrida', why: 'Traccia l’adozione dell’approccio combinato tecnico e basato sulla natura, quello con le migliori prestazioni negli eventi estremi.' },
      ],
    },
    actions: [
      { name: "Rafforzamento dell'argine", type: 'Infrastruttura' },
      { name: 'Ripristino di litorale vivo e zona umida', type: 'Soluzione basata sulla natura' },
      { name: "Adeguamento dell'opera di protezione dall'allagamento marino", type: 'Infrastruttura' },
    ],
    results: [
      { label: 'Litorale conforme allo standard di allagamento marino' },
      { label: 'Lunghezza della difesa ibrida' },
      { label: 'Beni dietro difese non conformi' },
    ],
    insight: {
      text: "I tratti ibridi hanno resistito meglio durante l'evento di allagamento marino del 2023 rispetto ai tratti solo tecnici di esposizione comparabile, rafforzando l'argomento a favore della combinazione di ripristino delle zone umide e infrastruttura rigida invece di scegliere l'una o l'altra.",
      uncertainty: 'Il confronto delle prestazioni si basa su un unico evento di tempesta; sono necessari più eventi prima di considerare il vantaggio ibrido statisticamente solido.',
    },
    related: [
      { action: "Adeguamento dell'opera di protezione", outcomeLabel: 'Litorale conforme allo standard' },
      { action: 'Ripristino della zona umida', outcomeLabel: 'Lunghezza della difesa ibrida' },
      { action: "Rafforzamento dell'argine", outcomeLabel: 'Beni dietro difese non conformi' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Famiglie in zona di arretramento a rischio molto alto',
    baselineNote: "Fascia costiera del delta dell'Ebro, 2024",
    intro:
      "Un tratto definito del litorale del delta dell'Ebro è ora proiettato sotto il livello delle maree ordinarie entro 30 anni secondo lo scenario di innalzamento del livello del mare adottato dalla regione, attivando il primo processo formale di arretramento gestito pianificato di questo tipo nel paese.",
    ingredients: {
      hazard: [
        { name: "Innalzamento del livello del mare proiettato a 30 anni", why: "Definisce l'orizzonte di pianificazione e la portata geografica dell'arretramento." },
        { name: 'Frequenza degli allagamenti da disturbo', why: "Un segnale precoce e tangibile del cambiamento di riferimento nella zona di arretramento." },
      ],
      exposure: [
        { name: 'Famiglie in zona di arretramento proiettata', why: 'La popolazione che questo processo di pianificazione intende accompagnare.' },
        { name: 'Infrastrutture pubbliche in zona di arretramento', why: 'Strade, reti e scuole che dovranno anch’esse essere ricollocate o dismesse.' },
      ],
      vulnerability: [
        { name: 'Proprietari senza risparmi per la delocalizzazione', why: "La capacità finanziaria determina se l'arretramento è volontario o forzato." },
        { name: 'Residenza multigenerazionale', why: 'Le famiglie più radicate affrontano spesso un costo non finanziario maggiore per la delocalizzazione.' },
      ],
      adaptation: [
        { name: 'Famiglie iscritte al programma di delocalizzazione', why: "Traccia l'adozione volontaria del principale strumento politico." },
        { name: 'Piano di uso del suolo adottato per i terreni costieri liberati', why: "Determina se all'arretramento segue un destino chiaro e pianificato per quei terreni." },
      ],
    },
    actions: [
      { name: 'Avvio del processo di pianificazione dell’arretramento gestito', type: 'Politica pubblica' },
      { name: 'Programma volontario di compensazione per la delocalizzazione', type: 'Politica pubblica' },
      { name: 'Piano di rinaturalizzazione dei terreni liberati', type: 'Soluzione basata sulla natura' },
    ],
    results: [
      { label: 'Famiglie iscritte' },
      { label: 'Frequenza degli allagamenti da disturbo' },
      { label: 'Terreni liberati sotto piano di rinaturalizzazione' },
    ],
    insight: {
      text: "L'iscrizione avanza costantemente ma resta ben al di sotto della quota di famiglie identificate come a maggior rischio dalla proiezione; i pianificatori notano che il livello di compensazione, più della consapevolezza del rischio, è ora il principale freno a un'adozione più rapida.",
      uncertainty:
        "Questo è il primo programma di arretramento gestito di questo tipo nel paese; i dati comparabili sui risultati a lungo termine per le famiglie delocalizzate restano limitati.",
    },
    related: [
      { action: 'Zonizzazione tampone costiera', outcomeLabel: 'Famiglie iscritte' },
      { action: 'Rinaturalizzazione dei terreni liberati', outcomeLabel: 'Terreni sotto piano di rinaturalizzazione' },
      { action: 'Programma di compensazione per la delocalizzazione', outcomeLabel: 'Famiglie iscritte' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Copertura di superfici impermeabili',
    baselineNote: 'Nucleo metropolitano di Monaco di Baviera, 2024',
    intro:
      "Il nucleo urbano di Monaco resta fortemente impermeabilizzato, limitando sia il drenaggio naturale sia il raffrescamento passivo, proprio mentre le ondate di calore estive e le piogge intense diventano entrambe più frequenti.",
    ingredients: {
      hazard: [
        { name: 'Frequenza di episodi combinati di caldo e piogge intense', why: 'Le città affrontano ora entrambi i pericoli nella stessa stagione, a volte nella stessa settimana.' },
        { name: 'Portata di picco delle acque piovane', why: 'Definisce il carico di drenaggio che le infrastrutture verdi devono assorbire.' },
      ],
      exposure: [
        { name: 'Copertura di superfici impermeabili', why: 'Fattore diretto sia del ruscellamento sia della ritenzione di calore.' },
        { name: 'Popolazione in quartieri con scarsa copertura vegetale', why: 'Individua i residenti privi dei benefici combinati di raffrescamento e drenaggio.' },
      ],
      vulnerability: [
        { name: 'Quartieri sotto la soglia di aree verdi', why: 'Segnala dove il divario di vivibilità e resilienza è maggiore.' },
        { name: 'Zone a rischio di sfioro della rete unitaria', why: 'Le reti di drenaggio più vecchie aggravano l’esposizione al ruscellamento.' },
      ],
      adaptation: [
        { name: 'Superficie di infrastrutture verdi', why: 'Traccia la superficie combinata di parchi, tetti verdi e cunette verdi.' },
        { name: 'Conversione a superfici permeabili', why: "Misura la riduzione diretta della superficie impermeabile causa di entrambi i pericoli." },
      ],
    },
    actions: [
      { name: 'Obbligo di tetto verde per le nuove costruzioni', type: 'Regolamentazione' },
      { name: 'Programma di cunette verdi', type: 'Soluzione basata sulla natura' },
      { name: 'Riqualificazione con pavimentazioni permeabili', type: 'Infrastruttura' },
    ],
    results: [
      { label: 'Copertura di superfici impermeabili' },
      { label: 'Superficie di infrastrutture verdi' },
      { label: 'Portata di picco delle acque piovane' },
    ],
    insight: {
      text: "La riduzione del ruscellamento si è concentrata nei quartieri che hanno combinato cunette verdi e pavimentazioni permeabili; i soli tetti verdi, pur utili per il raffrescamento, hanno mostrato un effetto di drenaggio minore.",
      uncertainty: 'I dati di ruscellamento sono modellizzati da una simulazione idrologica calibrata su un sottoinsieme di punti di scarico monitorati, non misurati sull’intera città.',
    },
    related: [
      { action: 'Programma di cunette verdi', outcomeLabel: 'Portata di picco delle acque piovane' },
      { action: 'Riqualificazione con pavimentazioni permeabili', outcomeLabel: 'Copertura di superfici impermeabili' },
      { action: 'Obbligo di tetto verde', outcomeLabel: 'Superficie di infrastrutture verdi' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Sottostazioni elettriche in zona a rischio di alluvione',
    baselineNote: 'Rete metropolitana di Salonicco, 2024',
    intro:
      "Una parte significativa delle sottostazioni elettriche e delle stazioni di pompaggio di Salonicco si trova in zone a rischio di alluvione mappate, creando un percorso di guasto combinato in cui un'alluvione può interrompere elettricità e acqua insieme.",
    ingredients: {
      hazard: [
        { name: 'Coincidenza di pericoli combinati', why: 'Il rischio specifico è il guasto simultaneo di due sistemi, non l’uno o l’altro separatamente.' },
        { name: 'Frequenza di venti estremi e alluvioni', why: 'I due tipi di pericolo più probabili nel disturbare le infrastrutture contemporaneamente.' },
      ],
      exposure: [
        { name: 'Impianti critici in zona di pericolo', why: 'Sottostazioni, stazioni di pompaggio e depositi situati nelle zone a rischio mappate.' },
        { name: 'Popolazione servita da beni a punto singolo di guasto', why: 'Mostra quanti residenti dipendono da infrastrutture senza ridondanza.' },
      ],
      vulnerability: [
        { name: 'Impianti senza alimentazione di riserva', why: 'Determina se un singolo guasto degenera in un’interruzione di servizio più ampia.' },
        { name: 'Quota di infrastruttura invecchiata', why: 'I beni più vecchi sono generalmente meno resilienti sotto stress combinato.' },
      ],
      adaptation: [
        { name: 'Impianti critici rafforzati o ricollocati', why: 'Misura diretta della riduzione dell’esposizione per i beni con maggiori conseguenze.' },
        { name: 'Impianti con alimentazione di riserva o ridondanza', why: 'Traccia la misura che limita l’ampiezza di un guasto a cascata.' },
      ],
    },
    actions: [
      { name: "Programma di protezione dalle alluvioni delle sottostazioni", type: 'Infrastruttura' },
      { name: 'Alimentazione di riserva, stazioni di pompaggio', type: 'Infrastruttura' },
      { name: 'Ricollocazione di beni critici, 2 impianti', type: 'Infrastruttura' },
    ],
    results: [
      { label: 'Sottostazioni in zona a rischio di alluvione' },
      { label: 'Impianti con alimentazione di riserva' },
      { label: 'Incidenti di guasto combinato all’anno' },
    ],
    insight: {
      text: "L'installazione dell'alimentazione di riserva ha prodotto la riduzione più rapida degli incidenti di guasto combinato; la protezione dalle alluvioni delle singole sottostazioni richiede più tempo ed è dispiegata su un programma pluriennale.",
      uncertainty: 'I conteggi degli incidenti di guasto combinato si basano sui registri di incidenti degli operatori, che possono sottostimare le interruzioni brevi che si risolvono da sole.',
    },
    related: [
      { action: "Protezione dalle alluvioni delle sottostazioni", outcomeLabel: 'Sottostazioni in zona a rischio' },
      { action: 'Installazione di alimentazione di riserva', outcomeLabel: 'Impianti con alimentazione di riserva' },
      { action: 'Ricollocazione di beni critici', outcomeLabel: 'Incidenti di guasto combinato' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Dipartimenti con un registro di rischio climatico condiviso',
    baselineNote: 'Area metropolitana di Lione, 2024',
    intro:
      "Le informazioni sul rischio climatico nell'area metropolitana di Lione sono state storicamente detenute separatamente dai dipartimenti dei trasporti, dell'acqua, della salute e dell'urbanistica, rallentando la risposta coordinata agli eventi combinati.",
    ingredients: {
      hazard: [
        { name: 'Frequenza di eventi multi-pericolo', why: 'Le lacune di governance contano di più quando più dipartimenti devono rispondere contemporaneamente.' },
        { name: 'Tempo di risposta interdipartimentale, testato in esercitazione', why: 'Misura diretta della qualità di coordinamento reale della struttura di governance attuale.' },
      ],
      exposure: [
        { name: 'Popolazione servita da zone di risposta non coordinate', why: 'Dove i confini amministrativi non coincidono con la geografia di un evento combinato.' },
        { name: 'Dipartimenti senza dati di rischio condivisi', why: 'Definisce l’ampiezza del divario di coordinamento affrontato da questo caso di adattamento.' },
      ],
      vulnerability: [
        { name: 'Zone di pericolo sovrapposte tra confini dipartimentali', why: 'Spiega perché la pianificazione di un singolo dipartimento non coglie il rischio combinato.' },
        { name: 'Assenza di protocollo congiunto di comando delle operazioni', why: 'Una lacuna di governance precisa e correggibile, non un problema generale di capacità.' },
      ],
      adaptation: [
        { name: 'Dipartimenti con un registro di rischio climatico condiviso', why: 'La misura strutturale centrale della governance integrata.' },
        { name: 'Esercitazioni congiunte di risposta multi-pericolo svolte', why: 'Traccia se i dati condivisi si traducono in un coordinamento realmente esercitato.' },
      ],
    },
    actions: [
      { name: 'Piattaforma condivisa di dati sul rischio climatico', type: 'Governance' },
      { name: 'Adozione del protocollo congiunto di comando delle operazioni', type: 'Governance' },
      { name: 'Esercitazioni di risposta interdipartimentali', type: 'Preparazione' },
    ],
    results: [
      { label: 'Dipartimenti con registro di rischio condiviso' },
      { label: 'Tempo di risposta interdipartimentale, esercitazione' },
      { label: 'Esercitazioni congiunte svolte all’anno' },
    ],
    insight: {
      text: "I tempi di risposta testati in esercitazione sono migliorati di più dopo l'adozione del protocollo congiunto di comando, non solo grazie alla condivisione dei dati; il coordinamento realmente esercitato ha contato più dei cruscotti condivisi da soli.",
      uncertainty: 'I dati sui tempi di risposta provengono da esercitazioni programmate, che potrebbero non riflettere pienamente il coordinamento sotto la pressione di un evento reale.',
    },
    related: [
      { action: 'Piattaforma condivisa di dati sul rischio', outcomeLabel: 'Dipartimenti con registro condiviso' },
      { action: 'Esercitazioni di risposta congiunte', outcomeLabel: 'Tempo di risposta, esercitazione' },
      { action: 'Protocollo di comando delle operazioni', outcomeLabel: 'Tempo di risposta, esercitazione' },
    ],
  },
}
