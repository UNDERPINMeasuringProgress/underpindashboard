// Irish content overrides. See contentLookup.js for how these merge with
// the English base data.

export const CHALLENGE_CONTENT = {
  flooding: {
    intro:
      'I mbeisíní aibhneacha na hEorpa agus i gcathracha cois cósta, tá báisteach fhorleithne agus ardú leibhéal na farraige ag brú riosca tuilte thar na noirm stairiúla. Cuimsíonn na cásanna oiriúnaithe seo bealaí bunúsacha oiriúnaithe: daoine agus maoin a chosaint, pobail a ullmhú le freagairt, maoláin nádúrtha a athbhunú, agus córais draenála uirbeacha atá sa síor-úsáid a nuachóiriú.',
    recipes: {
      'reduce-population-exposure': {
        title: 'Neamhchosaint an daonra ar thuilte a laghdú',
        goal: 'Líon na ndaoine agus na maoine atá i mbaol tuilte a laghdú.',
        tags: ['Leochaileacht', 'Úsáid Talún'],
      },
      'improve-flood-preparedness': {
        title: 'Ullmhacht do thuilte a fheabhsú',
        goal: 'Luathrabhadh agus ullmhacht éigeandála a fheabhsú.',
        tags: ['Ullmhacht', 'Luathrabhadh'],
      },
      'nature-based-flood-protection': {
        title: 'Cosaint tuilte atá bunaithe ar an dúlra a neartú',
        goal: 'Athbhunú éiceachóras a úsáid chun tionchar tuilte a laghdú.',
        tags: ['Oiriúnú', 'Réitigh Bunaithe ar an Dúlra'],
      },
      'improve-urban-drainage': {
        title: 'Draenáil uirbeach a fheabhsú',
        goal: 'Tionchar tuilte tobanna in aeraí uirbeacha a laghdú.',
        tags: ['Bonneagar', 'Comhshaol Uirbeach'],
      },
    },
  },
  extremeHeat: {
    intro:
      'Tá tonnta teasa i nDeisceart agus i Lár na hEorpa ag éirí níos faide agus níos déine, rud a chuireann brú ar chórais sláinte poiblí agus ar bhonneagar uirbeach a dearadh do chlíma níos fionnuaire. Déileálann na cásanna oiriúnaithe seo le leochaileacht uirbeach, cosaint an daonra leochailigh, agus éifeachtúlacht theirmeach foirgneamh.',
    recipes: {
      'reduce-urban-heat-exposure': {
        title: 'Neamhchosaint ar theas uirbeach a laghdú',
        goal: 'Teocht an aeir agus na dromchla a laghdú i limistéir uirbeacha dlútha.',
        tags: ['Leochaileacht', 'Glaise Uirbeach'],
      },
      'protect-vulnerable-heat': {
        title: 'Grúpaí leochaileacha a chosaint le linn tonnta teasa',
        goal: 'Luathrabhadh agus freagairt éigeandála a fheabhsú do dhaonraí leochaileacha.',
        tags: ['Ullmhacht', 'Sláinte Phoiblí'],
      },
      'building-thermal-resilience': {
        title: 'Athléimneacht theirmeach foirgneamh a fheabhsú',
        goal: 'Neamhchosaint ar theas inmheánach a laghdú trí athchóiriú agus caighdeáin dearaidh.',
        tags: ['Oiriúnú', 'Foirgnimh'],
      },
    },
  },
  drought: {
    intro:
      'Tá báisteach ag laghdú agus éileamh ar uisce ag méadú ag cur brú ar acmhainní uisce na Meánmhara. Cuimsíonn na cásanna oiriúnaithe seo úsáid uisce a laghdú, táirgeadh talmhaíochta a chosaint le linn triomaigh, agus foinsí uisce neamhthraidisiúnta a fhorbairt.',
    recipes: {
      'water-use-efficiency': {
        title: 'Éifeachtúlacht úsáide uisce a fheabhsú',
        goal: 'Ídiú uisce neamhthalmhaíochta agus caillteanas gréasáin a laghdú.',
        tags: ['Oiriúnú', 'Soláthar Uisce'],
      },
      'agricultural-drought-resilience': {
        title: 'Athléimneacht talmhaíochta ar thriomach a neartú',
        goal: 'Táirgeadh talmhaíochta a chothabháil le linn triomaigh.',
        tags: ['Oiriúnú', 'Talmhaíocht'],
      },
      'increase-water-reuse': {
        title: 'Athúsáid uisce a mhéadú',
        goal: 'Foinsí uisce neamhthraidisiúnta a fhorbairt chun spleáchas ar bháisteach a laghdú.',
        tags: ['Oiriúnú', 'Soláthar Uisce'],
      },
    },
  },
  agriculture: {
    intro:
      'Tá patrúin báistí atá ag athrú, strus teasa, agus brú lotnaidí nua ag athrú cad is féidir le feirmeoirí a fhás agus conas. Cuimsíonn na cásanna oiriúnaithe seo éagsúlú barr, bainistíocht chomhtháite ithreach agus uisce, agus líonta sábháilteachta a neartú chun feirmeacha a chur trí dhroch-shéasúr.',
    recipes: {
      'diversify-crops': {
        title: 'Barra a éagsúlú don athléimneacht chlimatach',
        goal: 'Riosca aeráide ó spleáchas ar bharr amháin a laghdú trí éagsúlú.',
        tags: ['Oiriúnú', 'Pleanáil Fáis'],
      },
      'soil-water-management': {
        title: 'Bainistíocht ithreach agus uisce a fheabhsú',
        goal: 'Athléimneacht ithreach a neartú chun triomach agus báisteach throm araon a mhaolú.',
        tags: ['Oiriúnú', 'Sláinte Ithreach'],
      },
      'farmer-early-warning-insurance': {
        title: 'Luathrabhadh agus árachas d\'fheirmeoirí a neartú',
        goal: 'Cabhrú le feirmeacha droch-shéasúr a thuar agus a bhainistiú go hairgeadais.',
        tags: ['Ullmhacht', 'Aistriú Riosca'],
      },
    },
  },
  wildfire: {
    intro:
      'Cuireann tréimhsí triomaigh níos faide agus carnadh breosla méadaithe riosca tine allta i nDeisceart na hEorpa i bhfad thar an mbuaicthréimhse traidisiúnta samhraidh. Déileálann na cásanna oiriúnaithe seo le laghdú ualach breosla, feabhsú brath agus freagartha, agus ullmhacht pobail atá ina gcónaí ar imeall an idirchláir uirbigh-fhiáin.',
    recipes: {
      'reduce-fuel-load': {
        title: 'Ualach breosla tine allta a laghdú',
        goal: 'Méid agus leanúnachas fásra inadhainte i limistéir ardriosca a laghdú.',
        tags: ['Laghdú Riosca', 'Bainistíocht Talún'],
      },
      'wildfire-detection-response': {
        title: 'Brath luath agus freagairt do thinte allta a fheabhsú',
        goal: 'Leathadh tine a laghdú trí bhrath níos tapúla agus idirghabháil luath.',
        tags: ['Ullmhacht', 'Luathrabhadh'],
      },
      'community-wildfire-preparedness': {
        title: 'Ullmhacht pobail do thinte allta a neartú',
        goal: 'Cumas pobal leochaileach ullmhú agus maireachtáil trí thinte a neartú.',
        tags: ['Ullmhacht', 'Pobal'],
      },
    },
  },
  coastalRisks: {
    intro:
      'Tagann ardú leibhéal na farraige, borradh stoirme, agus creimeadh cósta le chéile ar chóstaí ísle na hEorpa. Cuimsíonn na cásanna oiriúnaithe seo neamhchosaint creimthe a laghdú, cosaint cósta a neartú, agus pleanáil do limistéir ina bhfuil cúlú an réiteach is athléimní fadtéarma.',
    recipes: {
      'reduce-erosion-exposure': {
        title: 'Neamhchosaint ar chreimeadh cósta a laghdú',
        goal: 'Foirgníocht agus neamhchosaint maoine a theorannú i limistéir chósta atá ag creimeadh go gníomhach.',
        tags: ['Leochaileacht', 'Úsáid Talún'],
      },
      'strengthen-coastal-defences': {
        title: 'Cosaintí cósta a neartú',
        goal: 'Bearta innealtóireachta agus bunaithe ar an dúlra a chomhcheangal chun tionchar bhorradh na stoirme a laghdú.',
        tags: ['Oiriúnú', 'Cosaint Chósta'],
      },
      'managed-retreat-planning': {
        title: 'Pleanáil chúlaithe bainistithe agus athlonnaithe a thacú',
        goal: 'Athlonnú na limistéar cósta is leochailí a phleanáil agus a thacú.',
        tags: ['Oiriúnú', 'Pleanáil'],
      },
    },
  },
  urbanResilience: {
    intro:
      'Comhthiomsaíonn cathracha leochaileacht ar bheagnach gach bagairt aeráide ag an am céanna: teas, tuilte, agus brú ar bhonneagar nach bhfuil deartha do choinníollacha foircneacha an lae inniu. Glacann na cásanna oiriúnaithe seo cur chuige trasearnála: glasú an fhearas uirbigh, neartú bonneagar ríthábhachtach, agus bainistíocht riosca thar ranna a fheidhmíonn ró-mhinic i sileo.',
    recipes: {
      'urban-green-infrastructure': {
        title: 'Bonneagar glas uirbeach a leathnú',
        goal: 'Bonneagar glas a leathnú a sholáthraíonn fuarú, draenáil, agus cáilíocht saoil le chéile.',
        tags: ['Oiriúnú', 'Glaise Uirbeach'],
      },
      'critical-infrastructure-resilience': {
        title: 'Athléimneacht bonneagair ríthábhachtaigh a neartú',
        goal: 'Gréasáin leictreachais, uisce, agus iompair a neartú in aghaidh strus aeráide chomhcheangailte.',
        tags: ['Oiriúnú', 'Bonneagar'],
      },
      'integrated-urban-risk-governance': {
        title: 'Rialachas comhtháite riosca uirbigh a fheabhsú',
        goal: 'Bainistíocht riosca aeráide a chomhordú thar ranna agus institiúidí cathrach.',
        tags: ['Rialachas', 'Ullmhacht'],
      },
    },
  },
}

export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    baselineLabel: 'Daoine i limistéir ardriosca tuilte',
    baselineNote: 'Imchuach Deilte an Ebro, 2024',
    intro:
      'Tháinig méadú ar neamhchosaint ar thuilte in imchuach Deilte an Ebro le deich mbliana anuas de réir mar a leathnaigh forbairt i limistéir tuilte níos tapúla ná mar a scálaigh cosaint. Tá thart ar dhuine as gach seisear ina chónaí anois i limistéar a bhfuil seans 1% in aghaidh na bliana ann de thuile ann.',
    ingredients: {
      hazard: [
        { name: 'Báisteach fhorleithne', why: 'Cinneann sé cé chomh minic is a sháraíonn báisteach acmhainn draenála agus abhann.' },
        { name: 'Minicíocht tuilte', why: 'Rianaíonn sé cé chomh minic is a sháraítear an tairseach 1-sa-100-bliain anois.' },
      ],
      exposure: [
        { name: 'Daonra leochaileach', why: 'Comhaireamh na ndaonraí i gcriosanna tuilte samhaltaithe.' },
        { name: 'Maoin leochaileach', why: 'Luachálann sé foirgnimh agus bonneagar sna criosanna céanna.' },
      ],
      vulnerability: [
        { name: 'Daonra leochaileach', why: 'Aithníonn sé daoine a bhfuil cumas aslonnaithe nó téarnaimh laghdaithe acu.' },
        { name: 'Fachtóirí socheacnamaíocha', why: 'Míníonn sé cén fáth a mbíonn tionchar níos mó ar theaghlaigh áirithe ag an tuile chéanna.' },
      ],
      adaptation: [
        { name: 'Daonra cosanta', why: 'Comhaireamh na ndaonraí atá taobh thiar de chosaint tuilte oibríochtúil.' },
        { name: 'Clúdach cosanta tuilte', why: 'Sciar den limistéar leochaileach a bhfuil cosaint innealtóireachta nó bunaithe ar an dúlra ann.' },
      ],
    },
    actions: [
      { name: 'Athchóiriú criosaithe limistéir tuilte', type: 'Beartas Poiblí' },
      { name: 'Ceannach 340 réadmhaoin ardriosca', type: 'Úsáid Talún' },
      { name: 'Athbhunú machaire tuilte, Ebro Íochtarach', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Clár dreasachta athlonnaithe', type: 'Beartas Poiblí' },
    ],
    results: [
      { label: 'Daonra leochaileach' },
      { label: 'Maoin leochaileach (coibhneasta)' },
      { label: 'Daonra cosanta' },
    ],
    insight: {
      text: 'Is dócha go raibh an laghdú leochaileachta níos mó sa dá bhardas a chomhcheangail an t-athchóiriú criosaithe le ceannach seachas a bheith ag brath ar dhreasacht athlonnaithe amháin. Míníonn tionscadal athbhunaithe an Ebro Íochtarach timpeall aon trian den laghdú.',
      uncertainty:
        'Tá meastacháin leochaileachta bunaithe ar nuashonrú clár foirgneamh 2024; déantar sonraí roimh 2021 a shamhaltú ó shonraí cadastral níos sine agus tá éiginnteacht níos airde ag baint leo.',
    },
    related: [
      { action: 'Ceannach agus athnascadh machaire tuilte', outcomeLabel: 'Daonra leochaileach' },
      { action: 'Athchóiriú criosaithe amháin', outcomeLabel: 'Daonra leochaileach' },
      { action: 'Ceannach agus cúlú cladaigh', outcomeLabel: 'Maoin leochaileach' },
    ],
  },

  'improve-flood-preparedness': {
    baselineLabel: 'Daonra atá cumhdaithe ag rabhaidh tuilte',
    baselineNote: 'Imchuach na Loire, 2024',
    intro:
      'Go stairiúil bhí am rabhaidh in imchuach na Loire ró-ghearr do theaghlaigh nach raibh a bplean féin aslonnaithe acu. Táthar ag reáchtáil nuachóiriú réigiúnach luathrabhaidh san imchuach ina bhféadfadh tuilte tobanna cruth a chur orthu féin i níos lú ná sé huaire an chloig.',
    ingredients: {
      hazard: [
        { name: 'Minicíocht tuile tobann', why: 'Is iad na himeachtaí tobanna seo go díreach a bhfuil an luathrabhadh ann chun am a bhuachan orthu.' },
        { name: 'Ráta ardaithe leibhéal abhann', why: 'An comhartha fisiciúil a spreagann rabhadh roimh bhuaic tuile.' },
      ],
      exposure: [
        { name: 'Daonra san imchuach rabhaidh', why: 'Cinneann sé cé mhéad daonra a d\'fhéadfadh rabhadh níos tapúla a bhaint amach.' },
        { name: 'Teaghlaigh gan a bplean tuilte féin', why: 'Níl tairbhe ag rabhadh ach amháin má leanann gníomh réamhphleanáilte é.' },
      ],
      vulnerability: [
        { name: 'Daonra neamhchláraithe do rabhaidh soghluaiste', why: 'An bealach is mó a úsáidtear anois chun luathrabhadh a sheachadadh.' },
        { name: 'Teaghlaigh a bhfuil soghluaisteacht theoranta acu', why: 'Tógann aslonnú níos faide, rud a fhágann gur cheart na teaghlaigh seo a rabhadh ar dtús.' },
      ],
      adaptation: [
        { name: 'Daonra atá cumhdaithe ag rabhaidh tuilte', why: 'Rianaíonn sé clúdach an chórais luathrabhaidh féin.' },
        { name: 'Teaghlaigh a bhfuil plean tuilte tástáilte acu', why: 'Tomhaiseann sé an bhfuil clúdach ag bunathrú go hullmhacht i ndáiríre.' },
      ],
    },
    actions: [
      { name: 'Nuachóiriú gréasán stáisiún meáite', type: 'Faireachán' },
      { name: 'Feachtas clárúcháin do rabhaidh soghluaiste', type: 'Luathrabhadh' },
      { name: 'Fógraíocht plean tuilte teaghlaigh', type: 'Ullmhacht' },
    ],
    results: [
      { label: 'Daonra cumhdaithe ag rabhaidh' },
      { label: 'Teaghlaigh a bhfuil plean tuilte acu' },
      { label: 'Meán-am rabhaidh' },
    ],
    insight: {
      text: 'Bhí teaghlaigh a bhí cláraithe do rabhaidh soghluaiste thart ar thrí huaire níos dóchúla plean tuilte a chruthú freisin; neartaigh an dá bheart a chéile seachas a bheith curtha i bhfeidhm go leithleach.',
      uncertainty:
        'Faightear amanna rabhaidh ó logaí an chórais meáite-rabhaidh; níor deimhníodh go neamhspleách an fíor-am freagartha teaghlaigh ar an talamh.',
    },
    related: [
      { action: 'Gréasán stáisiún meáite + rabhadh soghluaiste', outcomeLabel: 'Clúdach rabhaidh' },
      { action: 'Fógraíocht teaghlaigh amháin', outcomeLabel: 'Teaghlaigh a bhfuil plean acu' },
      { action: 'Stáisiúin + fógraíocht le chéile', outcomeLabel: 'Am rabhaidh' },
    ],
  },

  'nature-based-flood-protection': {
    baselineLabel: 'Machaire tuilte á athbhunú go gníomhach',
    baselineNote: 'Íseal-tír Veinéis, 2024',
    intro:
      'Scoith tógáil cladaigh a mhair na scórtha bliain cuid mhór d\'Íseal-tír Veinéis óna machaire tuilte stairiúil, ag cur deireadh le coinneáil nádúrtha uisce a mhaolaigh buaiceanna tuilte roimhe sin sula sroicheann siad limistéir uirbeacha síos an sruth.',
    ingredients: {
      hazard: [
        { name: 'Sreabhadh piocach abhann', why: 'An sreabhadh a chaithfidh cladaigh agus machairí tuilte a láimhseáil le chéile.' },
        { name: 'Minicíocht tuilte', why: 'Laghdaíonn buaiceanna níos minice an t-am idir athbhunú agus tairbhe.' },
      ],
      exposure: [
        { name: 'Daonra leochaileach síos an sruth', why: 'Daonraí ba cheart go gcosnódh athbhunú suas an sruth ar deireadh.' },
        { name: 'Machaire tuilte stairiúil dícheangailte', why: 'Cinneann sé cé mhéad acmhainne coinneála is féidir a athbhunú fós.' },
      ],
      vulnerability: [
        { name: 'Aois agus staid an chladaigh', why: 'Tá cladaigh níos sine, níos measa a staid, níos lú iontaofa le linn imeacht foircneach.' },
        { name: 'Caillteanas riasc maoluithe', why: 'Míníonn sé cén fáth a sroicheann buaiceanna tuilte an limistéar síos an sruth níos tapúla ná roimhe.' },
      ],
      adaptation: [
        { name: 'Machaire tuilte athnasctha', why: 'Tomhas díreach ar acmhainn coinneála nádúrtha athbhunaithe.' },
        { name: 'Maolú piocsreabhadh', why: 'An toradh ba cheart a bheith mar thoradh iarbhír síos an sruth.' },
      ],
    },
    actions: [
      { name: 'Cúlú cladaigh, brainse uachtarach Adige', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Tionscadal treorach athnascadh riasc', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Ceannach talún sa mhachaire tuilte', type: 'Úsáid Talún' },
    ],
    results: [
      { label: 'Machaire tuilte athnasctha' },
      { label: 'Maolú piocsreabhadh' },
      { label: 'Damáiste tuilte síos an sruth (coibhneasta)' },
    ],
    insight: {
      text: 'Ní raibh maolú piocsreabhadh intomhaiste go dtí gur tháinig an dara suíomh athbhunaithe ar líne; ní raibh aon aonad athnasctha amháin leordhóthanach chun tionchar a fheiceáil síos an sruth.',
      uncertainty:
        'Samhaltaítear maolú trí insamhaltóireacht hiodrálach a bailíochtaíodh in aghaidh dhá imeacht tomhaiste; níl sé tástáilte fós in aghaidh tuile an-fhoircneach.',
    },
    related: [
      { action: 'Athbhunú machaire tuilte', outcomeLabel: 'Daonra leochaileach' },
      { action: 'Athnascadh riasc', outcomeLabel: 'Maolú piocsreabhadh' },
      { action: 'Ceannach machaire tuilte bainistithe', outcomeLabel: 'Machaire tuilte athnasctha' },
    ],
  },

  'improve-urban-drainage': {
    baselineLabel: 'Gréasán draenála thar acmhainn dearaidh',
    baselineNote: 'Lárionaid uirbeacha Vallúin, 2024',
    intro:
      'Dearadh gréasáin uisce báistí i lárionaid uirbeacha níos sine sa Vallúin do dhéine báistí a shárú anois go rialta stoirmeacha gearra, déine samhraidh, ag cothú tuilte tobanna fiú nuair a fhanann leibhéil aibhneacha i bhfad faoi bhun na bport.',
    ingredients: {
      hazard: [
        { name: 'Déine báistí gearrthéarmach', why: 'Go díreach an guais a dearadh acmhainn draenála uirbeach di.' },
        { name: 'Minicíocht ró-shreabhadh séarach comhcheangailte', why: 'Comhartha díreach go bhfuil acmhainn reatha an ghréasáin sáraithe.' },
      ],
      exposure: [
        { name: 'Daonra i gcrios tuilte tobann', why: 'Daonra i mbaol fiú nuair nach léiríonn léarscáileanna tuilte abhann leochaileacht.' },
        { name: 'Bonneagar faoi thalamh leochaileach', why: 'Gréasáin iompair agus fóntais atá go háirithe leochaileach ar thuilte tobanna.' },
      ],
      vulnerability: [
        { name: 'Codanna gréasáin thar acmhainn', why: 'Aithníonn sé go beacht cá bhfuil an nuachóiriú is práinní.' },
        { name: 'Sciar dromchla neamhthréscaoilteach', why: 'Cinneann sé cé mhéad báistí a shroicheann an gréasán draenála i ndáiríre.' },
      ],
      adaptation: [
        { name: 'Fad gréasáin nuachóirithe', why: 'Rianaíonn sé leathnú díreach ar acmhainn an ghréasáin draenála.' },
        { name: 'Clúdach bainistíochta uisce báistí bunaithe ar an dúlra', why: 'Tomhaiseann sé bealach breise, bunaithe ar an dúlra, chuig an toradh céanna.' },
      ],
    },
    actions: [
      { name: 'Leathnú acmhainne gréasán séarach', type: 'Bonneagar' },
      { name: 'Athchóiriú le bainistíocht uisce báistí bunaithe ar an dúlra', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Faireachán gréasáin fíor-ama', type: 'Faireachán' },
    ],
    results: [
      { label: 'Gréasán thar acmhainn dearaidh' },
      { label: 'Clúdach bainistíochta bunaithe ar an dúlra' },
      { label: 'Imeachtaí tuilte tobanna in aghaidh na bliana' },
    ],
    insight: {
      text: 'Bhí an laghdú imeachtaí ba mhó i mbeisíní a chomhcheangail leathnú acmhainne le hathchóiriú bunaithe ar an dúlra; mhoilligh leathnú acmhainne amháin fás imeachtaí ach níor chúlaigh sé fós.',
      uncertainty: 'Faightear comhairimh imeachtaí ó thuairisciú bardasach, ar dócha nach gcuntasaíonn sé leordhóthanach tuilte tobanna níos lú, gan tuairisciú.',
    },
    related: [
      { action: 'Clár athchóirithe bunaithe ar an dúlra', outcomeLabel: 'Imeachtaí tuilte tobanna' },
      { action: 'Leathnú acmhainne gréasáin', outcomeLabel: 'Gréasán thar acmhainn' },
      { action: 'Leathnú comhcheangailte', outcomeLabel: 'Imeachtaí tuilte tobanna' },
    ],
  },

  'reduce-urban-heat-exposure': {
    baselineLabel: 'Laethanta os cionn 35°C sa bhliain',
    baselineNote: 'Ceantar Cathrach na hAithne, meán 2015-2024',
    intro:
      'Tá líon na laethanta samhraidh os cionn 35°C in imchuach na hAithne beagnach dhá oiread ó na 1990idí, dírithe i gceantair a bhfuil an clúdach crainn is lú acu agus is mó dromchla coincréite.',
    ingredients: {
      hazard: [
        { name: 'Minicíocht tonn teasa', why: 'Comhaireamh na n-eachtraí teasa as a chéile os cionn tairseach áitiúil.' },
        { name: 'Neamhghnáchacht teochta uasta', why: 'Tomhaiseann sé cé mhéad atá foircinn teochta anois difriúil ón línebhonn stairiúil.' },
      ],
      exposure: [
        { name: 'Daonra in oileán teasa uirbeach', why: 'Aithníonn sé daonra na gceantar tógtha is teo.' },
        { name: 'Oibrithe lasmuigh leochaileacha', why: 'Aithníonn sé leochaileacht ghairme ar theas mar riosca ar leith.' },
      ],
      vulnerability: [
        { name: 'Sciar daonra scothaosta', why: 'Is é aois an fachtóir riosca is láidre le haghaidh básmhaireachta a bhaineann le teas.' },
        { name: 'Spás glas in aghaidh an duine', why: 'Baineann clúdach crainn íseal agus gairdíní beaga fuarú éighníomhach bunúsach an cheantair.' },
      ],
      adaptation: [
        { name: 'Clúdach crainn', why: 'Rianaíonn sé an t-idirghabháil is éifeachtaí le haghaidh fuarú uirbeach.' },
        { name: 'Clúdach díon/dromchla fionnuar', why: 'Tomhaiseann sé glacadh athchóirithe le dromchlaí frithchaiteacha.' },
      ],
    },
    actions: [
      { name: 'Clár plandú crann uirbeach', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Tionscadal treorach dromchla fionnuar, 6 cheantar', type: 'Bonneagar' },
      { name: 'Clár fóirdheontas díonta glasa', type: 'Beartas Poiblí' },
      { name: 'Gréasán páirceanna póca beaga', type: 'Réiteach Bunaithe ar an Dúlra' },
    ],
    results: [
      { label: 'Teocht dromchla, ceantair is teo' },
      { label: 'Clúdach crainn' },
      { label: 'Daonra in oileán teasa dian' },
    ],
    insight: {
      text: 'Bhí ceantair a chomhcheangail plandú crann le dromchlaí fionnuara laghdú teochta dromchla thart ar dhá oiread, i gcomparáid le plandú crann amháin. Tá tairbhí dírithe nuair a shroicheann an ceann tosaigh aibíocht, de ghnáth tar éis an dara samhradh.',
      uncertainty:
        'Faightear teocht dromchla ó íomhánna satailíte teirmeach ag taifeach 100m; d\'fhéadfadh meáin cheantair difríochtaí ar leibhéal bloic a cheilt.',
    },
    related: [
      { action: 'Tionscadal treorach dromchla fionnuar', outcomeLabel: 'Teocht dromchla' },
      { action: 'Plandú crann amháin', outcomeLabel: 'Clúdach crainn' },
      { action: 'Díonta glasa agus páirceanna póca', outcomeLabel: 'Daonra in oileán teasa' },
    ],
  },

  'protect-vulnerable-heat': {
    baselineLabel: 'Glaonna éigeandála bainteach le teas le linn tonn teasa',
    baselineNote: 'Réigiún Apulia, meán 2022-2024',
    intro:
      'Ardaíonn ospidéalú bainteach le teas in Apulia go géar le linn tonnta teasa ilaethacha, dírithe ar dhaonra 75 bliain d\'aois agus os a chionn a chónaíonn ina n-aonar.',
    ingredients: {
      hazard: [
        { name: 'Fad tonn teasa', why: 'Carnann riosca sláinte le gach lá te as a chéile.' },
        { name: 'Teocht íosta oíche', why: 'Is fachtóir básmhaireachta níos láidre easpa fuarú oíche ná buaiceanna lae.' },
      ],
      exposure: [
        { name: 'Daonra gan aerchóiriú sa bhaile', why: 'Faigheann teaghlaigh gan aerchóiriú tonn teasa go hiomlán laistigh.' },
        { name: 'Daonra ina gcónaí ina n-aonar, 75+', why: 'Cuireann leithlisiú moill ar bhrath éigeandálaí bainteacha le teas.' },
      ],
      vulnerability: [
        { name: 'Leitheadúlacht galar ainsealach', why: 'Méadaíonn galar cardashoithíoch agus riospráide riosca básmhaireachta bainteach le teas go mór.' },
        { name: 'Rochtain ar ionaid fuaraithe', why: 'Cinneann sé an bhfuil daonra i mbaol in ann teacht ar áit faoisimh.' },
      ],
      adaptation: [
        { name: 'Daonra atá cumhdaithe ag rabhaidh teasa', why: 'Tomhaiseann sé clúdach an chórais luathrabhaidh.' },
        { name: 'Daonra leochaileach cláraithe', why: 'Rianaíonn sé clárú i gclár faireacháin a spreagann cuairteanna seiceála.' },
      ],
    },
    actions: [
      { name: 'Córas rabhaidh sláinte-teasa réigiúnach', type: 'Luathrabhadh' },
      { name: 'Clár agus cuairteanna cláir daonra leochaileach', type: 'Seirbhís Shóisialta' },
      { name: 'Leathnú gréasán ionaid fuaraithe', type: 'Bonneagar' },
    ],
    results: [
      { label: 'Glaonna éigeandála bainteach le teas' },
      { label: 'Daonra leochaileach cláraithe' },
      { label: 'Freastal ionad fuaraithe' },
    ],
    insight: {
      text: 'Bhí an laghdú glaonna éigeandála ba mhó i gceantair inar tosaíodh an clár cuairte sula raibh an chéad ionad fuaraithe oscailte; is cosúil go bhfuil faireachán duine-le-duine chomh tábhachtach le bonneagar fisiceach.',
      uncertainty: 'Is táscaire indíreach de bhreoiteacht bainteach le teas iad sonraí glaonna éigeandála; ní gabhann siad daonra nach lorgaíonn cúnamh.',
    },
    related: [
      { action: 'Clár agus cuairteanna seiceála', outcomeLabel: 'Glaonna éigeandála' },
      { action: 'Leathnú ionaid fuaraithe', outcomeLabel: 'Freastal' },
      { action: 'Córas rabhaidh amháin', outcomeLabel: 'Clúdach rabhaidh' },
    ],
  },

  'building-thermal-resilience': {
    baselineLabel: 'Tithe a bhfuil teocht inmheánach os cionn 30°C acu ar laethanta buaice',
    baselineNote: 'Stoc tithíochta réamh-1990, Andalucía',
    intro:
      'Tógadh cuid mhór de stoc tithíochta Andalucía sula raibh caighdeáin foirgníochta theirmigh ann. Ar laethanta an-te, sáraíonn teocht inmheánach foirgneamh níos sine go rialta na leibhéil a mheastar sábháilte do dhaonra scothaosta.',
    ingredients: {
      hazard: [
        { name: 'Teocht inmheánach uasta', why: 'An neamhchosaint a théann i bhfeidhm i ndáiríre ar dhaonra, seachas tomhais lasmuigh amháin.' },
        { name: 'Minicíocht tonn teasa', why: 'Fágann eachtraí níos minice níos lú ama chun infheistíochtaí athchóirithe iad féin a íoc ar ais.' },
      ],
      exposure: [
        { name: 'Tithe tógtha roimh 1990', why: 'Aithníonn sé stoc a tógadh sula raibh caighdeáin theirmeacha ann.' },
        { name: 'Teaghlaigh gan slánú', why: 'Táscaire díreach ar riachtanas athchóirithe.' },
      ],
      vulnerability: [
        { name: 'Sciar úinéirí ísealioncaim', why: 'Costas athchóirithe an bac is mó ar na teaghlaigh is leochailí.' },
        { name: 'Tithe ar an urlár uachtarach nó drochaerálaithe', why: 'Cuireann suíomh laistigh d\'fhoirgneamh le riosca teirmeach neamhspleách ar ioncam.' },
      ],
      adaptation: [
        { name: 'Tithe athchóirithe', why: 'Rianaíonn sé glacadh feabhsúcháin slánaithe, scátha, agus aerála.' },
        { name: 'Foirgnimh atá comhlíontach le caighdeán teirmeach nua', why: 'Tomhaiseann sé comhlíonadh caighdeán foirgníochta réigiúnach athbhreithnithe.' },
      ],
    },
    actions: [
      { name: 'Fóirdheontas athchóirithe réigiúnach', type: 'Beartas Poiblí' },
      { name: 'Caighdeán foirgníochta teirmeach nua', type: 'Rialáil' },
      { name: 'Tionscadal treorach athchóirithe le scáth seachtrach', type: 'Bonneagar' },
    ],
    results: [
      { label: 'Tithe os cionn 30°C laistigh' },
      { label: 'Tithe athchóirithe' },
      { label: 'Foirgnimh atá comhlíontach le caighdeán nua' },
    ],
    insight: {
      text: 'Bhí úsáid an fhóirdheontais dírithe i measc úinéirí a bhí gar don tairseach ioncaim cheana féin; fuair na teaghlaigh is boichte, ar cíosóirí iad go minic, an tairbhe is lú go dtí seo.',
      uncertainty:
        'Faightear sonraí teocht inmheánach ó phainéal 1,200 teach le braiteoirí, seachas ón stoc iomlán, agus b\'fhéidir nach ngeiniúnach do thithe tuaithe.',
    },
    related: [
      { action: 'Fóirdheontas athchóirithe', outcomeLabel: 'Tithe athchóirithe' },
      { action: 'Tionscadal treorach scátha', outcomeLabel: 'Teocht inmheánach uasta' },
      { action: 'Caighdeán foirgníochta nua', outcomeLabel: 'Foirgnimh chomhlíontacha' },
    ],
  },

  'water-use-efficiency': {
    baselineLabel: 'Sciar caillteanais i ngréasán uisce',
    baselineNote: 'Fóntas Uisce Réigiúnach Thessaly, 2023',
    intro:
      'Caillfear beagnach an tríú cuid d\'uisce cóireáilte i ngréasán dáileacháin Thessaly sula sroicheann sé úsáideoirí, go díreach nuair a ardaíonn éileamh go géar le linn triomaigh agus a thiteann leibhéil taiscumar.',
    ingredients: {
      hazard: [
        { name: 'Innéacs Caighdeánaithe Báistí', why: 'Tomhas caighdeánach ar dhiall báistí ón ngnáthchaighdeán.' },
        { name: 'Leibhéal stoic taiscumar', why: 'Táscaire díreach ar chúlchiste atá fágtha sula gcuirtear srianta úsáide i bhfeidhm.' },
      ],
      exposure: [
        { name: 'Daonra faoi shrian úsáide', why: 'Comhaireamh na ndaonraí faoi shrianta gníomhacha.' },
        { name: 'Éileamh bardasach', why: 'Sainíonn sé an bonnlíne ar chóir do bhearta éifeachtúlachta a laghdú.' },
      ],
      vulnerability: [
        { name: 'Bardais aon-fhoinse', why: 'Níl aon chosaint ag bardais gan foinse chúltaca má theipeann ar an bpríomhfhoinse.' },
        { name: 'Aois an ghréasáin', why: 'Cailleann gréasáin píobán níos sine níos mó uisce trí sceitheadh.' },
      ],
      adaptation: [
        { name: 'Sciar caillteanais gréasáin', why: 'Rianaíonn sé uisce neamh-inmhuirir a chaill roimh shroicheadh an sconna.' },
        { name: 'Clúdach méadar uisce cliste', why: 'Cumasaíonn sé brath sceite agus praghsáil bunaithe ar éileamh.' },
      ],
    },
    actions: [
      { name: 'Brath sceite agus athsholáthar píobáin', type: 'Bonneagar' },
      { name: 'Suiteáil méadar uisce cliste', type: 'Bonneagar' },
      { name: 'Praghsáil chéimniúil le linn triomaigh', type: 'Beartas Poiblí' },
    ],
    results: [
      { label: 'Sciar caillteanais gréasáin' },
      { label: 'Clúdach méadar uisce cliste' },
      { label: 'Éileamh piocach séasúrach' },
    ],
    insight: {
      text: 'Tháinig laghdú caillteanais roimh laghdú éilimh; thug athsholáthar píobáin torthaí níos tapúla ná athchóiriú táillí, atá anois ina chéad séasúr iomlán.',
      uncertainty: 'Ní choigeartaítear sonraí éilimh don aimsir; d\'fhéadfadh cuid den laghdú léiriú a dhéanamh ar 2023 níos boige seachas an t-athchóiriú táillí féin.',
    },
    related: [
      { action: 'Suiteáil méadar uisce cliste', outcomeLabel: 'Sciar caillteanais gréasáin' },
      { action: 'Athsholáthar píobáin amháin', outcomeLabel: 'Sciar caillteanais gréasáin' },
      { action: 'Praghsáil chéimniúil le linn triomaigh', outcomeLabel: 'Éileamh piocach séasúrach' },
    ],
  },

  'agricultural-drought-resilience': {
    baselineLabel: 'Limistéar uisciúcháin faoi uisciúchán easnamhach',
    baselineNote: 'Alentejo, séasúr fáis 2024',
    intro:
      'Braitheann feirmeacha Alentejo go trom ar uisciúchán ó thaiscumair a thit faoi bhun 40% acmhainne trí bliana as an gcúig bliana is déanaí, ag brú uisciúchán easnamhach ar sciar méadaitheach de thalamh saothraithe.',
    ingredients: {
      hazard: [
        { name: 'Míonna tirime as a chéile', why: 'Carnann strus uisce talmhaíochta le fad, seachas leis an easpa báistí amháin.' },
        { name: 'Easnamh taise ithreach', why: 'Baint níos dírí le strus barr ná easpa báistí amháin.' },
      ],
      exposure: [
        { name: 'Limistéar uisciúcháin talmhaíochta', why: 'Sainíonn sé an limistéar atá i mbaol nuair a shrianadh dáileadh uisce.' },
        { name: 'Feirmeacha ag brath ar aonfhoinse', why: 'Comhthiomsaíonn sé riosca má shrianadh an fhoinse sin.' },
      ],
      vulnerability: [
        { name: 'Sciar feirmeacha beaga', why: 'Tá easpa caipitil ag feirmeacha beaga chun infheistiú i mbearta éifeachtúlachta.' },
        { name: 'Sciar barr uisce-dhian', why: 'Cinneann meascán barr leochaileacht táirgeachta ar shrianta dáileacháin.' },
      ],
      adaptation: [
        { name: 'Clúdach uisciúcháin braon ar bhraon', why: 'An beart is bunúsaí chun éileamh uisce talmhaíochta a laghdú gan táirgeadh a laghdú.' },
        { name: 'Glacadh cineálacha atá frithsheasmhach ar thriomach', why: 'Laghdaíonn sé íogaireacht bharr ar strus uisce go díreach.' },
      ],
    },
    actions: [
      { name: 'Fóirdheontas aistrithe go huisciúchán braon ar bhraon', type: 'Beartas Poiblí' },
      { name: 'Trialacha cineálacha frithsheasmhach ar thriomach', type: 'Talmhaíocht' },
      { name: 'Gréasán braiteoirí taise ithreach', type: 'Faireachán' },
    ],
    results: [
      { label: 'Úsáid uisce in aghaidh an heicteáir' },
      { label: 'Clúdach uisciúcháin braon ar bhraon' },
      { label: 'Athraitheacht fómhair i mblianta triomaigh' },
    ],
    insight: {
      text: 'Bhain feirmeacha a d\'aistrigh go huisciúchán braon ar bhraon sula raibh cineálacha frithsheasmhach ar thriomach acu an sábháil comhcheangailte uisce is mó amach; is cosúil go neartaíonn an dá bheart a chéile seachas ionadú a dhéanamh.',
      uncertainty: 'Meastar athraitheacht fómhair ó shampla 280 feirm cláraithe sa chlár fóirdheontas, nach mbeadh ionadaíoch b\'fhéidir d\'fheirmeacha neamhrannpháirteacha.',
    },
    related: [
      { action: 'Aistriú go huisciúchán braon ar bhraon', outcomeLabel: 'Úsáid uisce in aghaidh an heicteáir' },
      { action: 'Cineálacha frithsheasmhach ar thriomach', outcomeLabel: 'Athraitheacht fómhair' },
      { action: 'Faireachán taise ithreach', outcomeLabel: 'Úsáid uisce in aghaidh an heicteáir' },
    ],
  },

  'increase-water-reuse': {
    baselineLabel: 'Fuíolluisce cóireáilte athúsáidte',
    baselineNote: 'Réigiún Murcia, 2024, uisciúchán den chuid is mó',
    intro:
      'Athúsáideann Murcia níos mó fuíolluisce cóireáilte cheana féin ná an chuid is mó den Eoraip, ach tá acmhainn athúsáide buailte le plá mar go bhfásann éileamh níos tapúla ná mar is féidir plandaí cóireála a leathnú.',
    ingredients: {
      hazard: [
        { name: 'Easnamh báistí ilbhliantúil', why: 'Cinneann sé an brú ar fhoinsí neamhthraidisiúnta.' },
        { name: 'Treocht insreabhadh taiscumar', why: 'Léiríonn treocht laghdaitheach go mbeidh ar athúsáid cuid mhéadaitheach den éileamh a chlúdach.' },
      ],
      exposure: [
        { name: 'Éileamh clúdaithe ag uisce athúsáidte', why: 'Léiríonn sé cé mhéad soláthar reatha a bhraitheann ar athúsáid cheana féin.' },
        { name: 'Úsáideoirí uisce athúsáidte talmhaíochta', why: 'Comhthiomsú spleáchais i measc úsáideoirí uisciúcháin.' },
      ],
      vulnerability: [
        { name: 'Corrlach acmhainne plandaí cóireála', why: 'Ciallaíonn corrlach beag nach féidir le hacmhainn athúsáide fás éilimh eile a shú.' },
        { name: 'Leochaileacht ar chostas dísaltrúcháin', why: 'Is é an phríomhfhoinse chúltaca an ceann is costasaí agus is fuinnimh dhéine chomh maith.' },
      ],
      adaptation: [
        { name: 'Fuíolluisce cóireáilte athúsáidte', why: 'Tomhas díreach ar sholáthar neamhthraidisiúnta a chuireann in ionad éilimh uisce úir.' },
        { name: 'Acmhainn bonneagair athúsáide', why: 'Rianaíonn sé an bhfuil acmhainn cóireála ag coinneáil suas le héileamh.' },
      ],
    },
    actions: [
      { name: 'Leathnú planda cóireála treasach', type: 'Bonneagar' },
      { name: 'Gréasán dáileacháin uisce athúsáidte', type: 'Bonneagar' },
      { name: 'Dreasacht athúsáide talmhaíochta', type: 'Beartas Poiblí' },
    ],
    results: [
      { label: 'Fuíolluisce cóireáilte athúsáidte' },
      { label: 'Éileamh uisce úir díláithrithe' },
      { label: 'Corrlach acmhainne cóireála' },
    ],
    insight: {
      text: 'Leanann méideanna athúsáide ag fás, ach is é an corrlach acmhainne laghdaitheach an rud le faireachán air; gan leathnú tuilleadh plandaí cóireála, ba cheart go stopfadh fás athúsáide laistigh de dhá go trí shéasúr.',
      uncertainty: 'Samhaltaítear corrlach acmhainne bunaithe ar shonraí a chuir oibreoirí ar fáil agus níor iniúchadh go neamhspleách iad ó 2023.',
    },
    related: [
      { action: 'Leathnú gréasán athúsáide', outcomeLabel: 'Fuíolluisce cóireáilte athúsáidte' },
      { action: 'Leathnú planda cóireála', outcomeLabel: 'Corrlach acmhainne' },
      { action: 'Dreasacht athúsáide talmhaíochta', outcomeLabel: 'Éileamh uisce úir díláithrithe' },
    ],
  },

  'diversify-crops': {
    baselineLabel: 'Talamh saothraithe i monashaothrú buan',
    baselineNote: 'Íseal-tír Veinéis, 2024',
    intro:
      'Fanann beagnach leath de thalamh saothraithe Íseal-tír Veinéis i sealbhaíocht arbhar Indiach bhuan, córas atá ag éirí níos leochailí ar strus teasa agus uisce samhraidh araon sna blianta céanna.',
    ingredients: {
      hazard: [
        { name: 'Laethanta strus teasa sa séasúr fáis', why: 'Cúisíonn sé caillteanas fómhair go díreach do bharra atá íogair ar theas.' },
        { name: 'Easnamh báistí samhraidh', why: 'Cuireann sé le strus teasa sa tréimhse fáis chriticiúil céanna.' },
      ],
      exposure: [
        { name: 'Limistéar i monashealbhaíocht', why: 'Comhthiomsaíonn rogha barr dírithe riosca aeráide.' },
        { name: 'Ioncam talmhaíochta ag brath ar bharr amháin', why: 'Léiríonn neamhchosaint airgeadais leochaileacht agranómach.' },
      ],
      vulnerability: [
        { name: 'Sciar feirmeacha beaga', why: 'Tá acmhainn níos ísle ag feirmeacha beaga chun costas aistrithe éagsúlaithe a chlúdach.' },
        { name: 'Rochtain ar mhargaí do bharra eile', why: 'Ní bhíonn éagsúlú fiúntach ach amháin má tá ceannaitheoir ann do bharr nua.' },
      ],
      adaptation: [
        { name: 'Limistéar i sealbhaíocht éagsúlaithe', why: 'Rianaíonn sé glacadh na cleachtais oiriúnaithe bunúsaí.' },
        { name: 'Feirmeacha a bhfuil dara barr ioncaim acu', why: 'Tomhas níos dírí ar riosca laghdaithe bainte amach ná limistéar amháin.' },
      ],
    },
    actions: [
      { name: 'Seirbhís comhairleach éagsúlaithe', type: 'Comhairle' },
      { name: 'Forbairt margaí do bharra eile', type: 'Margadh' },
      { name: 'Fóirdheontas aistrithe éagsúlaithe', type: 'Beartas Poiblí' },
    ],
    results: [
      { label: 'Limistéar i sealbhaíocht éagsúlaithe' },
      { label: 'Feirmeacha a bhfuil dara barr ioncaim acu' },
      { label: 'Caillteanas fómhair i mblianta strus teasa' },
    ],
    insight: {
      text: 'Bhain feirmeacha éagsúlaithe le comhairleoireacht feabhsú seasmhachta fómhair thart ar dhá oiread i gcomparáid le feirmeacha a fuair fóirdheontas amháin; is cosúil go bhfuil rochtain ar chomhairle agranómach níos tábhachtaí ná méid an fhóirdheontais.',
      uncertainty: 'Cuireann sonraí caillteanais fómhair painéal beag feirmeacha éagsúlaithe i gcomparáid le meáin réigiúnacha, gan grúpa rialaithe comhoiriúnach.',
    },
    related: [
      { action: 'Seirbhís comhairleach amháin', outcomeLabel: 'Limistéar i sealbhaíocht éagsúlaithe' },
      { action: 'Forbairt margaí', outcomeLabel: 'Dara barr ioncaim' },
      { action: 'Fóirdheontas aistrithe', outcomeLabel: 'Caillteanas fómhair i mblianta strus teasa' },
    ],
  },

  'soil-water-management': {
    baselineLabel: 'Talamh saothraithe le barra clúdaigh',
    baselineNote: 'An Vallúin, 2024',
    intro:
      'Tá ábhar orgánach ithreach laghdaithe le déanaí thar chuid mhór de thalamh talmhaíochta na Vallúine, ag laghdú cumas ithreach uisce a choinneáil le linn tréimhsí triomaigh agus báistí troime araon.',
    ingredients: {
      hazard: [
        { name: 'Innéacs déine báistí', why: 'Cinneann sé cé mhéad uisce a chaithfidh ithir a ionsú thar am gearr.' },
        { name: 'Laethanta tirime as a chéile', why: 'Sainíonn sé an gné tirim de dhúshlán coinneála uisce ithreach.' },
      ],
      exposure: [
        { name: 'Talamh saothraithe a bhfuil struchtúr ithreach lagaithe', why: 'Aithníonn sé ithir is lú in ann an dá fhoirceann a mhaolú.' },
        { name: 'Fánaí atá tugtha do chreimeadh', why: 'Cuireann sé le caillteanas coinneála uisce trí chaillteanas ithreach táirgiúil.' },
      ],
      vulnerability: [
        { name: 'Ábhar orgánach ithreach, feirmeacha is leochailí', why: 'Is dócha go gcarnóidh feirmeacha ag tosú leis an ithir is boichte riosca.' },
        { name: 'Sciar treabhadh buan', why: 'Is é treabhadh an príomhthiománaí díghrádaithe ithreach seasta.' },
      ],
      adaptation: [
        { name: 'Clúdach barr clúdaigh', why: 'Rianaíonn sé an cleachtas is dírí bainteach le hathbhunú cumas coinneála uisce ithreach.' },
        { name: 'Limistéar le treabhadh laghdaithe nó gan treabhadh', why: 'Tomhaiseann sé glacadh cleachtais breise bainistíochta ithreach.' },
      ],
    },
    actions: [
      { name: 'Fóirdheontas barr clúdaigh', type: 'Beartas Poiblí' },
      { name: 'Tacaíocht aistrithe go feirmeoireacht gan treabhadh', type: 'Beartas Poiblí' },
      { name: 'Gréasán faireacháin ithreach', type: 'Faireachán' },
    ],
    results: [
      { label: 'Talamh saothraithe le barra clúdaigh' },
      { label: 'Ábhar orgánach ithreach, feirmeacha faireachán' },
      { label: 'Sreabhadh dromchla tar éis báistí troime' },
    ],
    insight: {
      text: 'Níor tháinig laghdú sreabha dromchla intomhaiste go dtí an tríú séasúr tar éis glacadh barr clúdaigh, nuair a tháinig biseach suntasach ar ábhar orgánach; is cosúil go leanann tairbhí athrú cleachtais faoi mhoill de thart ar dhá bhliain.',
      uncertainty: 'Déantar ábhar orgánach ithreach a shampláil go bliantúil ó shampla faireacháin de 400 feirm; déantar meáin réigiúnacha a eastóscadh ón sampla seo.',
    },
    related: [
      { action: 'Fóirdheontas barr clúdaigh', outcomeLabel: 'Clúdach barr clúdaigh' },
      { action: 'Aistriú go feirmeoireacht gan treabhadh', outcomeLabel: 'Sreabhadh dromchla tar éis báistí troime' },
      { action: 'Gréasán faireacháin ithreach', outcomeLabel: 'Ábhar orgánach ithreach' },
    ],
  },

  'farmer-early-warning-insurance': {
    baselineLabel: 'Feirmeacha atá cumhdaithe ag árachas innéacs aeráide',
    baselineNote: 'Apulia, 2024',
    intro:
      'Fanann rátaí glactha árachais fómhair innéacs aeráide íseal in Apulia, in ainneoin leochaileacht mhéadaithe ar thriomach agus reo déanach araon, ag fágáil go leor feirmeacha leochaileach go hairgeadais do dhroch-shéasúr amháin.',
    ingredients: {
      hazard: [
        { name: 'Iontaofacht réamhaisnéise séasúracha', why: 'Cinneann sé cé mhéad rabhaidh atá luathrabhadh in ann a thairiscint i ndáiríre.' },
        { name: 'Minicíocht eachtraí comhcheangailte teasa-triomaigh', why: 'Go díreach an meascán riosca a bhfuil táirgí árachais praghsáilte ina choinne.' },
      ],
      exposure: [
        { name: 'Limistéar saothraithe neamhárachaithe', why: 'Tomhas díreach ar neamhchosaint airgeadais do dhroch-shéasúr amháin.' },
        { name: 'Feirmeacha gan síntiús réamhaisnéise', why: 'Aithníonn sé feirmeacha lasmuigh de líonra faisnéise luathrabhaidh.' },
      ],
      vulnerability: [
        { name: 'Cóimheas fiacha-le-hioncam feirmeacha', why: 'Cinneann sé cé mhéad a d\'fhéadfadh droch-shéasúr amháin viosachtacht feirme a bhagairt.' },
        { name: 'Sciar feirmeacha beaga', why: 'De ghnáth is lú acmhainn feirmeacha beaga féin-árachas a dhéanamh trí choigilteas.' },
      ],
      adaptation: [
        { name: 'Ráta glactha árachais', why: 'Rianaíonn sé glacadh an phríomhbheart athléimneachta airgeadais.' },
        { name: 'Síntiúsóirí réamhaisnéise séasúracha', why: 'Tomhaiseann sé clúdach na seirbhíse comhairleach luathrabhaidh.' },
      ],
    },
    actions: [
      { name: 'Fóirdheontas árachais innéacs aeráide', type: 'Beartas Poiblí' },
      { name: 'Seirbhís comhairleach réamhaisnéise séasúracha', type: 'Luathrabhadh' },
      { name: 'Clár feasachta trí chomharchumainn', type: 'Comhairle' },
    ],
    results: [
      { label: 'Ráta glactha árachais' },
      { label: 'Síntiúsóirí réamhaisnéise' },
      { label: 'Limistéar saothraithe neamhárachaithe' },
    ],
    insight: {
      text: 'D\'fhás glacadh árachais níos tapúla mar gheall ar fheasacht trí chomharchumainn ná mar gheall ar an bhfóirdheontas féin; bhí feirmeoirí níos dóchúla árachas a ghlacadh tar éis dóibh cloisteáil faoi chomharsa a fuair éileamh.',
      uncertainty: 'Soláthraíonn árachóirí sonraí glactha go neamhspleách; ba cheart comparáidí trasréigiúnach a mheas mar threoir seachas beacht.',
    },
    related: [
      { action: 'Seirbhís comhairleach réamhaisnéise', outcomeLabel: 'Síntiúsóirí réamhaisnéise' },
      { action: 'Feasacht trí chomharchumainn', outcomeLabel: 'Ráta glactha árachais' },
      { action: 'Fóirdheontas árachais amháin', outcomeLabel: 'Ráta glactha árachais' },
    ],
  },

  'reduce-fuel-load': {
    baselineLabel: 'Limistéar foraoise le hualach breosla ard',
    baselineNote: "Provence-Alpes-Côte d'Azur, 2024",
    intro:
      'D\'fhág féarach agus foraoiseacht ag laghdú thar na scórtha bliain limistéir fhairsinge foraoise Provence le hualach breosla dlúth, leanúnach, rud a ligeann do thinte leathadh níos tapúla agus dó níos déine.',
    ingredients: {
      hazard: [
        { name: 'Innéacs meitéareolaíoch riosca tine', why: 'Comhcheanglaíonn sé teocht, taise, agus gaoth i dtomhas laethúil caighdeánach guais tine.' },
        { name: 'Ábhar taise breosla', why: 'Fachtóir fisiceach díreach ar cé chomh héasca is a lasann fásra agus a leathnaíonn tine.' },
      ],
      exposure: [
        { name: 'Limistéar foraoise ar imeall uirbeach-fhiáin', why: 'Áit a n-imíonn breosla agus foirgníocht le chéile, is é seo an bhfuil an t-iarmhairtí is airde ann do lasadh tine.' },
        { name: 'Limistéar neamhchóireáilte le hualach breosla ard', why: 'Sainíonn sé scóip an tasc laghdaithe breosla atá fágtha.' },
      ],
      vulnerability: [
        { name: 'Ráta tréigean talún', why: 'Is é talamh talmhaíochta tréigthe an phríomhthiománaí ualach breosla a charnadh.' },
        { name: 'Pobail le bóthar rochtana amháin', why: 'Déanann rochtain teoranta aslonnaithe iarmhairtí tine tapa níos measa.' },
      ],
      adaptation: [
        { name: 'Fad gréasán chrios briste tine', why: 'Rianaíonn sé an phríomhbheart fisiceach a mhoillíonn leathadh tine.' },
        { name: 'Limistéar dó rialaithe/féarach', why: 'Tomhaiseann sé laghdú gníomhach breosla thar chriosanna éighníomhacha.' },
      ],
    },
    actions: [
      { name: 'Leathnú gréasán chrios briste tine', type: 'Bainistíocht Talún' },
      { name: 'Clár féarach rialaithe', type: 'Bainistíocht Talún' },
      { name: 'Tionscadal treorach dó rialaithe', type: 'Bainistíocht Talún' },
    ],
    results: [
      { label: 'Limistéar foraoise le hualach breosla ard' },
      { label: 'Fad gréasán chrios briste tine' },
      { label: 'Limistéar féarach rialaithe' },
    ],
    insight: {
      text: 'Laghdaigh criosanna briste tine in éineacht le féarach rialaithe ualach breosla thart ar 40% níos tapúla ná criosanna amháin, cé gur mhoilligh fás limistéir féaraigh nuair a bhí an talamh is inrochtana san áireamh cheana féin.',
      uncertainty: 'Meastar ualach breosla trí thomhais LiDAR tréimhsiúla, thart ar gach dhá bhliain; déantar dul chun cinn bliantúil a idirshuíomh idir dátaí tomhais.',
    },
    related: [
      { action: 'Clár dó rialaithe', outcomeLabel: 'Limistéar le hualach breosla ard' },
      { action: 'Leathnú chrios briste tine', outcomeLabel: 'Fad gréasán chrios briste' },
      { action: 'Féarach rialaithe', outcomeLabel: 'Limistéar féarach rialaithe' },
    ],
  },

  'wildfire-detection-response': {
    baselineLabel: 'Meán-am go dtí an chéad idirghabháil',
    baselineNote: 'Limistéir ardriosca, Andalucía, 2024',
    intro:
      'Tá meán-am freagartha i limistéir ardriosca laghdaithe go mór ó tugadh isteach gréasán braite satailíte agus ceamara, ach fanann bearnaí clúdaigh i limistéir foraoise iargúlta fós.',
    ingredients: {
      hazard: [
        { name: 'Innéacs meitéareolaíoch riosca tine', why: 'Is iad laethanta ardriosca an uair a bhfuil brath tapa is tábhachtaí.' },
        { name: 'Dlús eachtraí stairiúla tine', why: 'Cinneann sé cá bhfuil an fháil is fearr ar infheistíocht braite.' },
      ],
      exposure: [
        { name: 'Limistéar foraoise gan clúdach ceamara', why: 'Aistríonn bearnaí braite go díreach go freagairt níos moille.' },
        { name: 'Pobail le hama freagartha os cionn 20 nóiméad', why: 'Aithníonn sé daonra is leochailí ar fhreagairt tosaigh mall.' },
      ],
      vulnerability: [
        { name: 'Limistéir le bóthar rochtana amháin', why: 'Cuireann sé moill ar theacht foirne braite agus aslonnú araon.' },
        { name: 'Criosanna freagartha ag brath ar oibrithe deonacha', why: 'Tá acmhainn freagartha níos ísle nuair atá foirne gairmiúla níos faide ar shiúl.' },
      ],
      adaptation: [
        { name: 'Clúdach gréasán braite', why: 'Rianaíonn sé sciar na foraoise ardriosca faoi fhaireachán gníomhach.' },
        { name: 'Meán-am go dtí an chéad idirghabháil', why: 'An toradh ba cheart infheistíocht braite a fheabhsú.' },
      ],
    },
    actions: [
      { name: 'Gréasán braite satailíte agus ceamara', type: 'Faireachán' },
      { name: 'Bunáit héileacaptair breise le haghaidh freagartha tapa', type: 'Freagairt' },
      { name: 'Leathnú oiliúna foirne deonacha', type: 'Ullmhacht' },
    ],
    results: [
      { label: 'Meán-am go dtí an chéad idirghabháil' },
      { label: 'Clúdach gréasán braite' },
      { label: 'Limistéar dóite in aghaidh eachtra tine' },
    ],
    insight: {
      text: 'Bhí an laghdú limistéir dóite in aghaidh eachtra ba mhó i limistéir a fuair clúdach ceamara agus bunáit héileacaptair níos gaire araon; léirigh braith amháin gan gaireacht freagartha níos tapúla tionchar níos lú.',
      uncertainty: 'Tá limistéar dóite in aghaidh eachtra tine íogair d\'athraitheacht meitéareolaíoch bliantúil; laghdaíonn smúdáil ilbhliantúil an torann seo ach ní chuireann sé deireadh leis go hiomlán.',
    },
    related: [
      { action: 'Gréasán braite ceamara', outcomeLabel: 'Clúdach braite' },
      { action: 'Bunáit héileacaptair a chur leis', outcomeLabel: 'Am go dtí an chéad idirghabháil' },
      { action: 'Oiliúint foirne deonacha', outcomeLabel: 'Limistéar dóite in aghaidh eachtra' },
    ],
  },

  'community-wildfire-preparedness': {
    baselineLabel: 'Tithe le crios cosanta glanta',
    baselineNote: 'Imeall Uirbeach-Fhiáin, Attica',
    intro:
      'Níl crios cosanta glanta fós ag an gcuid is mó de thithe ar imeall uirbeach-fhiáin Attica, agus níor chleacht go leor pobal riamh bealach aslonnaithe.',
    ingredients: {
      hazard: [
        { name: 'Innéacs meitéareolaíoch riosca tine', why: 'Sainíonn sé cé chomh minic is a bhíonn coinníollacha caithfidh pobail a bheith ullamh dóibh.' },
        { name: 'Achar leata splanc', why: 'Cinneann sé cé chomh fada ó thosach tine a fhanann teach leochaileach.' },
      ],
      exposure: [
        { name: 'Tithe ar imeall uirbeach-fhiáin', why: 'Daonra a bhfuil an cás oiriúnaithe seo dírithe go sonrach ar a chosaint.' },
        { name: 'Pobail le bealach aslonnaithe amháin', why: 'Comhthiomsaíonn sé iarmhairtí má chuirtear bac ar an mbealach sin.' },
      ],
      vulnerability: [
        { name: 'Teaghlaigh gan phlean tine', why: 'Is é easpa plean an táscaire is láidre d\'aslonnú moillithe.' },
        { name: 'Daonra scothaosta nó nach bhfuil chomh soghluaiste', why: 'Cuireann aslonnú níos moille le hiarmhairtí tine thapa.' },
      ],
      adaptation: [
        { name: 'Comhlíonadh crios cosanta', why: 'An príomhbheart ar leibhéal an tí a laghdaíonn riosca lasadh ó splancanna.' },
        { name: 'Teaghlaigh le plean aslonnaithe cleachtaithe', why: 'Rianaíonn sé ullmhacht ar leibhéal an phobail seachas an crios fisiceach amháin.' },
      ],
    },
    actions: [
      { name: 'Clár fóirdheontas agus cigireachta crios cosanta', type: 'Beartas Poiblí' },
      { name: 'Cleachtaí aslonnaithe pobail', type: 'Ullmhacht' },
      { name: 'Gréasán teagmhálaithe bhriogáid dóiteáin comharsanachta', type: 'Pobal' },
    ],
    results: [
      { label: 'Comhlíonadh crios cosanta' },
      { label: 'Teaghlaigh le plean aslonnaithe' },
      { label: 'Foirgnimh scriosta in aghaidh eachtra' },
    ],
    insight: {
      text: 'Bhain ceantair a raibh teagmhálaí gníomhach briogáid dóiteáin acu ráta comhlíontachta thart ar 50% níos airde amach ná iad siúd a bhí ag brath ar an gclár fóirdheontas amháin; is cosúil go bhfuil teagmháil áitiúil iontaofa níos tábhachtaí ná oibleagáid chigireachta.',
      uncertainty:
        'Tagann sonraí foirgneamh scriosta ó líon beag eachtraí thar thrí shéasúr agus tá siad íogair don áit bheacht ina raibh na tinte seo.',
    },
    related: [
      { action: 'Gréasán teagmhálaithe briogáid dóiteáin', outcomeLabel: 'Comhlíonadh crios cosanta' },
      { action: 'Cleachtaí aslonnaithe', outcomeLabel: 'Teaghlaigh le plean' },
      { action: 'Clár fóirdheontas agus cigireachta', outcomeLabel: 'Foirgnimh scriosta in aghaidh eachtra' },
    ],
  },

  'reduce-erosion-exposure': {
    baselineLabel: 'Cladach a chúlaíonn níos mó ná méadar in aghaidh na bliana',
    baselineNote: 'Cósta Zeeland, 2024',
    intro:
      'Cúlaíonn beagnach an tríú cuid de chladach oscailte Zeeland anois níos mó ná méadar in aghaidh na bliana, agus tá sciar méadaitheach de bhonneagar cósta ag dul isteach i gcrios maolánach creimthe a bunaíodh na scórtha bliain ó shin.',
    ingredients: {
      hazard: [
        { name: 'Ráta cúlú cladaigh', why: 'Tomhas fisiceach díreach ar ghuais creimthe.' },
        { name: 'Minicíocht bhorradh na stoirme', why: 'Athraíonn stoirmeacha creimeadh de réir a chéile go caillteanas tobann.' },
      ],
      exposure: [
        { name: 'Maoin sa chrios maolánach creimthe', why: 'Maoin agus bonneagar atá i mbaol laistigh den chrios cúlaithe réamh-mheasta.' },
        { name: 'Daonra i limistéir chósta ísle', why: 'Daonra leochaileach ar chreimeadh agus ar thuile mara araon.' },
      ],
      vulnerability: [
        { name: 'Spleáchas ar bhóthar rochtana amháin', why: 'Bíonn bealaí aslonnaithe agus soláthair teoranta ag pobail chósta go minic.' },
        { name: 'Geilleagar áitiúil ag brath ar thurasóireacht', why: 'Bagraíonn creimeadh mealltacht na trá a bhfuil an geilleagar áitiúil ag brath uirthi.' },
      ],
      adaptation: [
        { name: 'Méid athlíonta gainimh', why: 'An príomhbheart a úsáidtear chun creimeadh a fhritháireamh ar an gcladach seo.' },
        { name: 'Cladach faoi chrios maolánach bainistithe', why: 'Rianaíonn sé sciar cladaigh a bhfuil plean bainistíochta creimthe foirmiúil aige.' },
      ],
    },
    actions: [
      { name: 'Clár athlíonta gainimh', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Neartú dumhcha', type: 'Bonneagar' },
      { name: 'Athchóiriú criosaithe crios maolánach cósta', type: 'Beartas Poiblí' },
    ],
    results: [
      { label: 'Cladach ag cúlú níos mó ná 1m/bliain' },
      { label: 'Cladach faoi chrios maolánach bainistithe' },
      { label: 'Maoin sa chrios maolánach creimthe' },
    ],
    insight: {
      text: 'Léiríonn stráicí a bhain leas as athlíonadh gainimh agus neartú dumhcha araon go bhfuil creimeadh cobhsaithe, agus stráicí athlíonta amháin ag leanúint ar aghaidh ag cúlú, cé go bhfuil siad níos moille.',
      uncertainty: 'Tomhaistear rátaí cúlaithe trí shuirbhé bliantúil aeir; d\'fhéadfadh iarmhairtí stoirme figiúr bliana amháin a shaobhadh go sealadach.',
    },
    related: [
      { action: 'Neartú dumhcha', outcomeLabel: 'Ráta cúlú cladaigh' },
      { action: 'Athchóiriú criosaithe crios maolánach', outcomeLabel: 'Cladach faoi chrios maolánach bainistithe' },
      { action: 'Athlíonadh gainimh', outcomeLabel: 'Maoin sa chrios maolánach creimthe' },
    ],
  },

  'strengthen-coastal-defences': {
    baselineLabel: 'Cladach a bhfuil cosaint tuile mara leordhóthanach acu',
    baselineNote: 'Cósta Apulia, 2024',
    intro:
      'Comhlíonann rud beag os cionn leath de chladach tógtha Apulia caighdeán réigiúnach athbhreithnithe cosanta tuile mara anois tar éis sraith tuiltí cósta damáisteacha le deich mbliana anuas.',
    ingredients: {
      hazard: [
        { name: 'Airde tuile, eachtra tagartha', why: 'Sainíonn sé an tairseach fisiceach a bhfuil cosaint cósta deartha di.' },
        { name: 'Treocht ardaithe leibhéal na farraige', why: 'Ardaíonn sé go leanúnach an leibhéal tagartha ar cheart do chosaint a shárú.' },
      ],
      exposure: [
        { name: 'Maoin taobh thiar de chosaint neamhleor', why: 'Maoin a fhanann leochaileach in ainneoin cosaint reatha ach neamhleor.' },
        { name: 'Bonneagar ríthábhachtach i gcrios tuile mara', why: 'Cruthaíonn calafoirt agus gréasáin leictreachais/uisce iarmhairtí thar dhamáiste díreach.' },
      ],
      vulnerability: [
        { name: 'Struchtúir cosanta innealtóireachta sean', why: 'Is minic a dearadh cladaigh níos sine do chaighdeán stairiúil níos ísle.' },
        { name: 'Beagán maoláin nádúrtha fágtha', why: 'Áit a n-imíonn dumhcha nó riasca, iompraíonn cosaint innealtóireachta an t-ualach ina n-aonar.' },
      ],
      adaptation: [
        { name: 'Cladach a chomhlíonann caighdeán cosanta', why: 'An príomhthoradh a bhfuil an cás oiriúnaithe seo tógtha ina thimpeall.' },
        { name: 'Fad cosanta hibrideach', why: 'Rianaíonn sé glacadh an chur chuige chomhcheangailte innealtóireachta-bunaithe ar an dúlra a fheidhmíonn is fearr le linn eachtraí foircneacha.' },
      ],
    },
    actions: [
      { name: 'Neartú cladaigh', type: 'Bonneagar' },
      { name: 'Athbhunú cósta beo agus riasc', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Nuachóiriú struchtúr cosanta tuile mara', type: 'Bonneagar' },
    ],
    results: [
      { label: 'Cladach a chomhlíonann caighdeán tuile' },
      { label: 'Fad cosanta hibrideach' },
      { label: 'Maoin taobh thiar de chosaint neamhleor' },
    ],
    insight: {
      text: 'D\'fheidhmigh stráicí hibrideacha níos fearr le linn eachtra tuile mara 2023 i gcomparáid le stráicí innealtóireachta amháin a raibh neamhchosaint chomhchosúil acu, ag neartú an cháis chun athbhunú riasc a chomhcheangal le bonneagar crua seachas ceann amháin a roghnú.',
      uncertainty: 'Tá comparáid feidhmíochta bunaithe ar eachtra stoirme amháin; teastaíonn tuilleadh eachtraí sula measfar an buntáiste hibrideach a bheith staitistiúil láidir.',
    },
    related: [
      { action: 'Nuachóiriú struchtúr cosanta', outcomeLabel: 'Cladach a chomhlíonann caighdeán' },
      { action: 'Athbhunú riasc', outcomeLabel: 'Fad cosanta hibrideach' },
      { action: 'Neartú cladaigh', outcomeLabel: 'Maoin taobh thiar de chosaint neamhleor' },
    ],
  },

  'managed-retreat-planning': {
    baselineLabel: 'Teaghlaigh i gcrios cúlaithe ardriosca',
    baselineNote: 'Stráice Cósta Deilte an Ebro, 2024',
    intro:
      'Meastar go mbeidh stráice ainmnithe de chósta Deilte an Ebro faoi leibhéal tuile rialta laistigh de 30 bliain faoi shraith réigiúnach glactha ardaithe leibhéal na farraige, ag cothú an chéad phróiseas cúlaithe bainistithe pleanáilte foirmiúil dá leithéid sa tír.',
    ingredients: {
      hazard: [
        { name: 'Ardú leibhéal na farraige réamh-mheasta thar 30 bliain', why: 'Sainíonn sé an raon ama pleanála agus an raon geografach cúlaithe.' },
        { name: 'Minicíocht tuilte cur isteach', why: 'Comhartha luath, inbhraite ar athrú tairsí sa chrios cúlaithe.' },
      ],
      exposure: [
        { name: 'Teaghlaigh sa chrios cúlaithe réamh-mheasta', why: 'Daonra ar cheart don phróiseas pleanála seo tacú leis.' },
        { name: 'Bonneagar poiblí sa chrios cúlaithe', why: 'Bóithre, fóntais, agus scoileanna a bheidh le hathlonnú nó le dianscaoileadh chomh maith.' },
      ],
      vulnerability: [
        { name: 'Úinéirí gan choigilteas athlonnaithe', why: 'Cinneann acmhainn airgeadais an bhfuil cúlú deonach nó éigeantach.' },
        { name: 'Áitreabh ilghlúine', why: 'Bíonn costais neamhairgeadais athlonnaithe níos airde ag teaghlaigh is fréamhaithe.' },
      ],
      adaptation: [
        { name: 'Teaghlaigh cláraithe sa chlár athlonnaithe', why: 'Rianaíonn sé glacadh deonach ar an bpríomhionstraim beartais.' },
        { name: 'Plean úsáide talún glactha do thalamh cósta scaoilte', why: 'Cinneann sé an leanann todhchaí soiléir, pleanáilte an cúlú.' },
      ],
    },
    actions: [
      { name: 'Seoladh próiseas pleanála cúlaithe bainistithe', type: 'Beartas Poiblí' },
      { name: 'Clár cúitimh dheonach le haghaidh athlonnaithe', type: 'Beartas Poiblí' },
      { name: 'Plean athnádúraithe talún scaoilte', type: 'Réiteach Bunaithe ar an Dúlra' },
    ],
    results: [
      { label: 'Teaghlaigh cláraithe' },
      { label: 'Minicíocht tuilte cur isteach' },
      { label: 'Talamh scaoilte faoi phlean athnádúraithe' },
    ],
    insight: {
      text: 'Tá clárú ag méadú go seasta ach fanann sé i bhfad taobh thiar de sciar na dteaghlach is leochailí a shainaigh an réamhaisnéis; tugann pleanálaithe faoi deara go bhfuil leibhéal cúitimh, seachas dearcadh riosca, ina bpríomhbhac ar ghlacadh níos tapúla anois.',
      uncertainty:
        'Is é seo an chéad chlár cúlaithe bainistithe dá leithéid sa tír; fanann sonraí comparáideacha ar thorthaí fadtéarmacha do theaghlaigh athlonnaithe teoranta.',
    },
    related: [
      { action: 'Criosaithe crios maolánach cósta', outcomeLabel: 'Teaghlaigh cláraithe' },
      { action: 'Athnádúrú talún scaoilte', outcomeLabel: 'Talamh faoi phlean athnádúraithe' },
      { action: 'Clár cúitimh athlonnaithe', outcomeLabel: 'Teaghlaigh cláraithe' },
    ],
  },

  'urban-green-infrastructure': {
    baselineLabel: 'Clúdach dromchla neamhthréscaoilteach',
    baselineNote: 'Lárionad Ceantair Cathrach München, 2024',
    intro:
      'Fanann lárionad chathair München go mór tarramhacadaim, rud a shrianann draenáil nádúrtha agus fuarú éighníomhach araon, go díreach nuair a éiríonn tonnta teasa samhraidh agus báisteach throm níos minice.',
    ingredients: {
      hazard: [
        { name: 'Minicíocht eachtraí comhcheangailte teasa-tuile tobainn', why: 'Tá cathracha ag tabhairt aghaidh anois ar an dá ghuais sa séasúr céanna, uaireanta an tseachtain chéanna.' },
        { name: 'Sreabhadh piocach uisce báistí', why: 'Sainíonn sé an t-ualach draenála a chaithfidh bonneagar glas a láimhseáil.' },
      ],
      exposure: [
        { name: 'Clúdach dromchla neamhthréscaoilteach', why: 'Fachtóir díreach sreafa dromchla agus coinneála teasa.' },
        { name: 'Daonra i gceantair le glaise íseal', why: 'Aithníonn sé daonra gan tairbhí comhcheangailte fuaraithe agus draenála.' },
      ],
      vulnerability: [
        { name: 'Ceantair faoi bhun tairseach spás glas', why: 'Comharthaíonn sé cá bhfuil an bhearna cáilíocht saoil-athléimneachta is mó.' },
        { name: 'Criosanna a bhfuil riosca ró-shreabhadh séarach comhcheangailte acu', why: 'Cuireann gréasáin draenála níos sine le neamhchosaint sreafa.' },
      ],
      adaptation: [
        { name: 'Limistéar bonneagair ghlais', why: 'Rianaíonn sé limistéar comhcheangailte páirceanna, díonta glasa, agus díoga glasa.' },
        { name: 'Aistriú go dromchlaí tréscaoilteacha', why: 'Tomhaiseann sé laghdú díreach ar limistéar neamhthréscaoilteach a chuireann leis an dá ghuais.' },
      ],
    },
    actions: [
      { name: 'Oibleagáid díon glas d\'fhoirgníocht nua', type: 'Rialáil' },
      { name: 'Clár díoga glasa', type: 'Réiteach Bunaithe ar an Dúlra' },
      { name: 'Athchóiriú dromchla tréscaoilteach', type: 'Bonneagar' },
    ],
    results: [
      { label: 'Clúdach dromchla neamhthréscaoilteach' },
      { label: 'Limistéar bonneagair ghlais' },
      { label: 'Sreabhadh piocach uisce báistí' },
    ],
    insight: {
      text: 'Tá an laghdú sreafa dromchla dírithe i gceantair a chomhcheangail díoga glasa le dromchla tréscaoilteach; léirigh díonta glasa féin, cé gur tairbheach dá fuarú, tionchar níos lú draenála.',
      uncertainty: 'Samhaltaítear sonraí sreafa trí insamhaltóireacht hidreolaíoch calabraithe in aghaidh fosciar de phointí sceite faireacháin, seachas iad a thomhas ar fud na cathrach.',
    },
    related: [
      { action: 'Clár díoga glasa', outcomeLabel: 'Sreabhadh piocach uisce báistí' },
      { action: 'Athchóiriú dromchla tréscaoilteach', outcomeLabel: 'Clúdach dromchla neamhthréscaoilteach' },
      { action: 'Oibleagáid díon glas', outcomeLabel: 'Limistéar bonneagair ghlais' },
    ],
  },

  'critical-infrastructure-resilience': {
    baselineLabel: 'Fostáisiúin i gcrios riosca tuile',
    baselineNote: 'Gréasán Ceantair Cathrach Thessaloniki, 2024',
    intro:
      'Tá cuid shuntasach d\'fhostáisiúin agus stáisiúin chaidéalaithe Thessaloniki suite i limistéir riosca tuile léarscáilithe, ag cruthú bealach teipe comhcheangailte ina bhféadfadh tuile leictreachas agus uisce a chur as gnó ag an am céanna.',
    ingredients: {
      hazard: [
        { name: 'Forluí guaiseacha comhcheangailte', why: 'Is é an riosca sonrach teip comhuaineach idir dhá chóras, seachas ceann amháin nó eile.' },
        { name: 'Minicíocht gaoithe foircneacha agus tuile', why: 'An dá chineál guais is dóichí a chuireann isteach ar bhonneagar go comhuaineach.' },
      ],
      exposure: [
        { name: 'Áiseanna ríthábhachtach i gcrios guaise', why: 'Fostáisiúin, stáisiúin chaidéalaithe, agus stórais atá suite laistigh de chriosanna riosca léarscáilithe.' },
        { name: 'Daonra a bhfreastalaíonn áiseanna aon-phointe teipe orthu', why: 'Léiríonn sé cé mhéad daonra atá ag brath ar bhonneagar gan acmhainn iomarcach.' },
      ],
      vulnerability: [
        { name: 'Áiseanna gan chumhacht chúltaca', why: 'Cinneann sé an dtiontaíonn teip ar leithligh ina briseadh seirbhíse níos leithne.' },
        { name: 'Sciar bonneagair sean', why: 'Bíonn áiseanna níos sine de ghnáth níos lú athléimneach ar ualach comhcheangailte.' },
      ],
      adaptation: [
        { name: 'Áiseanna ríthábhachtach neartaithe nó athlonnaithe', why: 'Tomhas díreach ar neamhchosaint laghdaithe do na háiseanna a bhfuil na hiarmhairtí is airde acu.' },
        { name: 'Áiseanna a bhfuil cumhacht chúltaca nó acmhainn iomarcach acu', why: 'Rianaíonn sé beart a theorannaíonn scála teipe cascáideach.' },
      ],
    },
    actions: [
      { name: 'Clár cosanta tuile fostáisiúin', type: 'Bonneagar' },
      { name: 'Cumhacht chúltaca, stáisiúin chaidéalaithe', type: 'Bonneagar' },
      { name: 'Athlonnú áiseanna ríthábhachtach, 2 áis', type: 'Bonneagar' },
    ],
    results: [
      { label: 'Fostáisiúin i gcrios riosca tuile' },
      { label: 'Áiseanna a bhfuil cumhacht chúltaca acu' },
      { label: 'Imeachtaí teip comhcheangailte in aghaidh na bliana' },
    ],
    insight: {
      text: 'Thug suiteáil cumhachta cúltaca an laghdú is tapúla ar imeachtaí teip comhcheangailte; tógann cosaint fostáisiún aonair níos faide agus déantar í trí chlár ilbhliantúil.',
      uncertainty: 'Faightear comhairimh imeachtaí teip comhcheangailte ó logaí teagmhas oibreoirí, ar dócha nach gcuntasaíonn siad go leordhóthanach briseadh gearr, féin-réitithe.',
    },
    related: [
      { action: 'Cosaint tuile fostáisiúin', outcomeLabel: 'Fostáisiúin i gcrios riosca' },
      { action: 'Suiteáil cumhachta cúltaca', outcomeLabel: 'Áiseanna a bhfuil cumhacht chúltaca acu' },
      { action: 'Athlonnú áiseanna ríthábhachtach', outcomeLabel: 'Imeachtaí teip comhcheangailte' },
    ],
  },

  'integrated-urban-risk-governance': {
    baselineLabel: 'Ranna a bhfuil clár riosca aeráide roinnte acu',
    baselineNote: 'Ceantar Cathrach Lyon, 2024',
    intro:
      'Coinníodh faisnéis riosca aeráide i gceantar cathrach Lyon go stairiúil i sileo ar leithligh iompair, uisce, sláinte, agus pleanála uirbeach, rud a mhoilligh freagairt chomhordaithe ar imeachtaí comhcheangailte.',
    ingredients: {
      hazard: [
        { name: 'Minicíocht imeachtaí ilghuais', why: 'Tá bearnaí rialachais is tábhachtaí nuair a chaithfidh ranna éagsúla freagairt ag an am céanna.' },
        { name: 'Am freagartha trasrannach, tástáilte trí chleachtaí', why: 'Tomhas díreach ar cháilíocht chomhordaithe iarbhír na struchtúr rialachais reatha.' },
      ],
      exposure: [
        { name: 'Daonra a bhfreastalaíonn criosanna freagartha neamhchomhordaithe orthu', why: 'Áit nach dtagann teorainneacha riaracháin le geografaíocht imeachta comhcheangailte.' },
        { name: 'Ranna gan sonraí riosca roinnte', why: 'Sainíonn sé méid na bearna comhordaithe a bhfuil an cás oiriúnaithe seo ag tabhairt aghaidh air.' },
      ],
      vulnerability: [
        { name: 'Criosanna riosca forluiteacha thar theorainneacha rannacha', why: 'Míníonn sé cén fáth nach mbeireann pleanáil roinne aonair ar riosca comhcheangailte.' },
        { name: 'Easpa prótacal ceannaireachta oibríochtaí comhpháirteach', why: 'Bearna rialachais bheacht agus inchóireáilte, seachas fadhb chumais ghinearálta.' },
      ],
      adaptation: [
        { name: 'Ranna a bhfuil clár riosca aeráide roinnte acu', why: 'An príomhbheart struchtúrach rialachais chomhtháite.' },
        { name: 'Cleachtaí freagartha ilghuais chomhpháirteach curtha i gcrích', why: 'Rianaíonn sé an aistríonn sonraí roinnte go comhordú cleachtaithe i ndáiríre.' },
      ],
    },
    actions: [
      { name: 'Ardán sonraí riosca aeráide comhpháirteach', type: 'Rialachas' },
      { name: 'Glacadh prótacal ceannaireachta oibríochtaí comhpháirteach', type: 'Rialachas' },
      { name: 'Cleachtaí freagartha trasrannach', type: 'Ullmhacht' },
    ],
    results: [
      { label: 'Ranna a bhfuil clár riosca roinnte acu' },
      { label: 'Am freagartha trasrannach, cleachtaí' },
      { label: 'Cleachtaí comhpháirteach curtha i gcrích in aghaidh na bliana' },
    ],
    insight: {
      text: 'Tháinig feabhas is mó ar am freagartha tástáilte trí chleachtaí tar éis glacadh an phrótacail ceannaireachta comhpháirteach, seachas roinnt sonraí amháin; bhí comhordú cleachtaithe go hiarbhír níos tábhachtaí ná forbhreathnú roinnte amháin.',
      uncertainty: 'Faightear sonraí ama freagartha ó chleachtaí sceidealaithe, nach léireodh comhordú faoi bhrú imeachta iarbhír ar chor ar bith.',
    },
    related: [
      { action: 'Ardán sonraí riosca roinnte', outcomeLabel: 'Ranna a bhfuil clár roinnte acu' },
      { action: 'Cleachtaí freagartha comhpháirteach', outcomeLabel: 'Am freagartha, cleachtaí' },
      { action: 'Prótacal ceannaireachta oibríochtaí', outcomeLabel: 'Am freagartha, cleachtaí' },
    ],
  },
}
