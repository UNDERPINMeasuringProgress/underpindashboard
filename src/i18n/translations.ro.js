// Romanian texts for the dashboard parts that were added after the original
// translation pass (Overview key figures, finance cards and tables, Map,
// Compare, Alerts, indicator metadata, case data panel). Merged last in
// translations.js, so it fills the gaps of the Romanian base dictionary.
// Placeholders such as {year} are filled by t(path, vars).

export const RO_TRANSLATIONS = {
  RO: {
    recipe: {
      data: {
        title: 'De unde provin aceste date?',
        intro:
          'Fiecare tip de factor de risc folosește un alt tip de set de date. Acest tabel arată sursa, scara spațială și acoperirea temporală utilizate, astfel încât să puteți verifica sau reutiliza datele.',
        variable: 'Variabilă:',
        scale: 'Scară spațială:',
        period: 'Acoperire temporală:',
        note: 'Cifrele din acest studiu de caz sunt exemple ilustrative. Seturile de date marcate „Active în tabloul de bord” sunt încărcate în tabloul de bord UNDERPIN; seturile „Sursă de referință” sunt surse deschise recomandate, încă neîncărcate; valorile „Raportate de proprietarul cazului” provin din monitorizarea proprie a acestuia.',
        status: {
          live: 'Active în tabloul de bord',
          reference: 'Sursă de referință',
          reported: 'Raportate de proprietarul cazului',
        },
      },
    },
    criteriaForm: {
      indicators: {
        air_temperature: 'Temperatura la 2 m',
        precipitation: 'Precipitații totale',
        soil_moisture: 'Apa din sol, stratul 1 (volumetric)',
        financial_absorption: 'Capacitatea de absorbție financiară a dezastrelor (%)',
      },
    },
    dashboard: {
      overview: {
        indicatorMetadata: {
          financial_absorption: {
            definition:
              'Proporția din pierderile economice totale cauzate de dezastrele climatice care este acoperită de asigurări: pierderi asigurate împărțite la pierderile economice totale, în procente.',
            purpose:
              'Arată cât de bine poate o regiune să absoarbă șocul financiar al unui dezastru și unde se află lipsurile de asigurare și de protecție, pe tip de pericol.',
            type: 'Indicator rafinat de rezultat al adaptării (mai mare este mai bine)',
            unit: '%',
            geographicScale: 'Regională (NUTS-2 / NUTS-3)',
            dataSource: 'EM-DAT (CRED / UCLouvain): daunele asigurate și daunele totale ale evenimentelor dezastruoase.',
            methodology:
              'Pentru fiecare regiune, pericol și an al evenimentului: suma pierderilor asigurate (EUR) împărțită la suma pierderilor economice totale (EUR), înmulțită cu 100. Sunt folosite doar evenimentele care raportează ambele valori, iar anii fără un astfel de eveniment nu au valoare.',
          },
          air_temperature: {
            definition:
              'Variabila ERA5-Land „Temperatura la 2 m”: temperatura aerului la 2 m deasupra suprafeței, mediată pe regiune.',
            purpose:
              'Urmărește încălzirea pe termen lung și expunerea la căldură, astfel încât nevoile de adaptare să poată fi comparate între regiuni.',
            type: 'Indicator de pericol',
            unit: '°C',
            geographicScale: 'Regională (regiuni-pilot)',
            dataSource: 'Serviciul Copernicus pentru schimbări climatice (C3S), „ERA5-Land, date lunare medii din 1950 până în prezent”',
            methodology:
              'Media ponderată după suprafață a temperaturii lunare la 2 m (convertită din K în °C) pe celulele de uscat din regiune, apoi media iunie–august (vară) pentru fiecare an.',
          },
          precipitation: {
            definition:
              'Variabila ERA5-Land „Precipitații totale”: apa lichidă și înghețată acumulată (ploaie și zăpadă) care cade la suprafață, mediată pe regiune și afișată pe an.',
            purpose:
              'Arată cât de multă apă primește o regiune și cum se schimbă aceasta, pentru a observa tendințele de uscare și a compara expunerea la secetă.',
            type: 'Indicator de pericol',
            unit: 'mm pe an',
            geographicScale: 'Regională (regiuni-pilot)',
            dataSource: 'Serviciul Copernicus pentru schimbări climatice (C3S), „ERA5-Land, date lunare medii din 1950 până în prezent”',
            methodology:
              'Media ponderată după suprafață, pe celulele de uscat, a precipitațiilor lunare totale (convertite din m în mm), însumate pe lunile fiecărui an (anual) sau iunie–august (vară).',
          },
          soil_moisture: {
            definition:
              'Variabila ERA5-Land „Apa din sol, stratul 1 (volumetric)”: volumul de apă din stratul 1 al solului (0–7 cm) ca fracțiune din volumul solului, mediat pe regiune.',
            purpose:
              'Arată cât de uscat este solul, un semnal timpuriu al stresului de secetă agricolă și ecologică.',
            type: 'Indicator de pericol',
            unit: 'm³/m³',
            geographicScale: 'Regională (regiuni-pilot)',
            dataSource: 'Serviciul Copernicus pentru schimbări climatice (C3S), „ERA5-Land, date lunare medii din 1950 până în prezent”',
            methodology:
              'Media ponderată după suprafață, pe celulele de uscat, a „Apei din sol, stratul 1 (volumetric)” lunare; medii anuale și iunie–august.',
          },
        },
        live: {
          loading: 'Se încarcă datele…',
          unavailable: 'Aceste date nu au fost încă generate. Rulați fluxul de date (vezi data-pipeline/) și reîncărcați pagina.',
          noData: 'Nu există date pentru această regiune și perioadă.',
          testData: 'Date de test: aceste valori sunt sintetice și arată doar cum funcționează indicatorul. Nu sunt pierderi reale.',
          noCopernicus: 'Pentru acest indicator nu sunt încă conectate date Copernicus. Alegeți Val de căldură, apoi Temperatura la 2 m, pentru a vedea datele Copernicus.',
          latestAnnualMean: 'Ultima medie anuală',
          stats: {
            change: {
              title: 'Schimbare față de medie',
              sub: '{year} comparat cu media {from}–{to}',
            },
            rank: {
              title: 'Loc în clasamentul record',
              value: 'Locul {rank} din {total}',
              sub: {
                high: 'Locul printre cei mai calzi ani din {from} (1 = cel mai cald)',
                low: 'Locul printre cei mai secetoși ani din {from} (1 = cel mai secetos)',
              },
            },
            extreme: {
              title: { high: 'Cel mai cald an', low: 'Cel mai secetos an' },
              generic: { high: 'Anul cu valoarea cea mai mare', low: 'Anul cu valoarea cea mai mică' },
            },
            trend: {
              title: 'Tendință pe deceniu',
              sub: 'Tendință liniară, {from}–{to}',
            },
          },
          latest: {
            air_temperature: 'Ultima medie de vară (iunie–august)',
            precipitation: 'Ultimul total anual',
            soil_moisture: 'Ultima medie anuală',
            financial_absorption: 'Ultimul an cu pierderi',
          },
          trend: 'Tendință',
          decade: 'deceniu',
        },
        finance: {
          countryTitle: 'Vedere pe țări: toate țările din date',
          countryNone: 'Nu există evenimente cu pierderi asigurate și totale pentru acest pericol și această perioadă în nicio țară.',
          countryNote:
            'Toate țările cu evenimente în EM-DAT care raportează ambele valori, nu doar regiunile-pilot. Țările cu un singur eveniment apar estompate: ponderea lor se bazează pe un singur eveniment. Sumele sunt în USD, așa cum au fost raportate.',
          sortBy: 'Sortare după',
          sortTotal: 'Pierderi totale',
          sortShare: 'Pondere asigurată (cea mai mică prima)',
          colCountry: 'Țara',
          colEvents: 'Evenimente',
          oneEvent: '1 eveniment',
          tableTitle: 'Evenimentele dezastruoase din spatele cifrelor',
          total: 'Pierderi economice totale',
          insured: 'Pierderi asigurate',
          events: 'Evenimente',
          eventsNote: 'cu ambele valori ale pierderilor raportate',
          period: '{from}–{to}',
          share: '{pct}% din pierderile totale au fost asigurate',
          noEvents: 'Nu există evenimente dezastruoase cu pierderi raportate pentru această regiune, acest pericol și această perioadă. Încercați „Interval personalizat” pentru toți anii.',
          colYear: 'An',
          colRegion: 'Regiune',
          colTotal: 'Pierderi totale',
          colInsured: 'Asigurat',
          colShare: 'Pondere asigurată',
          note:
            'Sursă: EM-DAT, CRED / UCLouvain. Sumele sunt în USD, așa cum au fost raportate (neajustate la inflație). Un eveniment este atribuit unei regiuni atunci când locurile afectate o includ, iar întreaga lui pierdere este contabilizată pentru regiune, deci evenimentele mari care ating mai multe regiuni pot supraestima pierderile unei regiuni.',
        },
      },
      map: {
        live: {
          regionsToggle: 'Regiuni-pilot',
          countriesToggle: 'Țări',
          countriesMissing: 'Limitele țărilor nu au fost încă descărcate. Rulați data-pipeline/fetch_country_boundaries.py, apoi reîncărcați pagina.',
          countryLegend: 'Ponderea asigurată a pierderilor, {from}–{to}',
          countryNoEvents: 'Nu există evenimente cu pierderi asigurate și totale',
          countryNote:
            'Sursă: EM-DAT, CRED / UCLouvain. Fiecare țară este colorată după ponderea pierderilor sale din dezastre care a fost asigurată, pe perioada aleasă. Țările cu un singur eveniment se bazează pe un singur eveniment. Limite: © EuroGeographics, Eurostat (GISCO). Imagini: © Esri, Maxar, Earthstar Geographics.',
          insuredWord: 'asigurat',
          eventWord: 'eveniment',
          eventsWord: 'evenimente',
          boundariesMissing: 'Limitele regiunilor nu au fost încă descărcate. Rulați data-pipeline/fetch_boundaries.py și reîncărcați pagina.',
          boundariesCredit: 'Limite administrative: © EuroGeographics, Eurostat (GISCO). Imagini: © Esri, Maxar, Earthstar Geographics.',
        },
      },
      compare: {
        live: {
          intro: 'Comparați cum s-au schimbat cele 12 regiuni-pilot, folosind datele Copernicus. Alegeți indicatorul și perioada pe pagina Prezentare generală și bifați regiunile pe care doriți să le vedeți.',
          clickHint: 'faceți clic pe o linie pentru a o evidenția',
          regionsLabel: 'Regiuni',
          source: 'Sursă: Serviciul Copernicus pentru schimbări climatice (ERA5-Land)',
          showAll: 'Arată toate',
          hideAll: 'Ascunde toate',
          nothingSelected: 'Nicio regiune selectată. Bifați cel puțin o regiune mai sus.',
        },
      },
      alerts: {
        live: {
          groups: { warnings: 'Avertismente', watch: 'De urmărit', updates: 'Actualizări' },
          none: 'Nu au fost găsite condiții neobișnuite în ultimul an de date.',
          suspect:
            'Unele alerte sunt ascunse deoarece aproape fiecare regiune arată același record în același an, ceea ce indică de obicei o problemă de date. Verificați datele pentru: {indicators}.',
          heat: {
            title: 'Vară foarte caldă în {region}',
            text: 'Vara {year} a avut în medie {value} °C, cu {delta} °C peste media {from}–{to}.',
          },
          heatRecord: {
            title: 'Cea mai caldă vară înregistrată în {region}',
            text: 'Vara {year} a avut în medie {value} °C, cea mai caldă de când încep aceste date, în {from}.',
          },
          dry: {
            title: 'Precipitații mult sub medie în {region}',
            text: 'Anul {year} a adus {value} mm, cu {pct}% mai puțin decât media {from}–{to}.',
          },
          dryRecord: {
            title: 'Cel mai secetos an înregistrat în {region}',
            text: 'Anul {year} a adus {value} mm, cel mai puțin din {from}.',
          },
          wet: {
            title: 'An neobișnuit de ploios în {region}',
            text: 'Anul {year} a adus {value} mm, cu {pct}% mai mult decât media {from}–{to}.',
          },
          soil: {
            title: 'Sol foarte uscat în {region}',
            text: 'Umiditatea solului din vara {year} ({value} m³/m³) s-a aflat printre cei mai uscați {pct}% dintre ani din {from}.',
          },
          soilRecord: {
            title: 'Cel mai uscat sol de vară înregistrat în {region}',
            text: 'Umiditatea solului din vara {year} ({value} m³/m³) a fost cea mai mică din {from}.',
          },
          compound: {
            title: 'Condiții calde și uscate în {region}',
            text: 'Vara {year} a fost cu {delta} °C peste medie, iar umiditatea solului s-a aflat printre cei mai uscați {pct}% dintre ani.',
          },
          finLow: {
            title: 'Pondere asigurată scăzută: {hazard} în {region}',
            text: 'Doar {pct}% din pierderile a {n} evenimente înregistrate ({period}) au fost asigurate.',
          },
          finLowOne: {
            title: 'Pondere asigurată foarte scăzută: {hazard} în {region}',
            text: 'Doar {pct}% din pierderile evenimentului din {to} au fost asigurate (pe baza unui singur eveniment).',
          },
          finGap: {
            title: 'Pierderi mari neasigurate: {hazard} în {region}',
            text: '{uninsured} din {total} pierderi provenite din {n} evenimente ({period}) nu au fost asigurate.',
          },
          finUpdated: {
            title: 'Datele despre pierderile din dezastre au fost procesate',
            text: 'Evenimentele EM-DAT până în {year} au fost procesate la {date}.',
          },
          dataUpdated: {
            title: 'Datele Copernicus au fost procesate',
            text: 'Datele acoperă acum până în {year} și au fost procesate ultima dată la {date}.',
          },
        },
      },
    },
  },
}
