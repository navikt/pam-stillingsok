# projectXmas – implementeringskontrakt

## Leveransen og avgrensningen

Dette er en asset- og produksjonspakke, ikke en ferdig implementert Next.js-feature. Copilot skal bygge alle 24 scener i det eksisterende repoet. `SCENES.md` beskriver fortellingen, og `scenes.json` har variantspesifikke tidslinjer og eksakte sluttkomposisjoner. Storyboardene er statiske referanser, ikke ferdige animasjoner. Gamle SVG-animasjoner er referanse for figurens bevegelse, ikke en sceneavspiller.

Prioritet ved konflikt: eksisterende repo-instruksjoner og brukerens føringer, deretter denne kontrakten, deretter dagsspesifikasjonen. Rapporter faktiske konflikter; ikke improviser endringer i søkefunksjonaliteten.

## Hvor scenen får plass

Bildene i `reference/desktop.png` og `reference/mobile.png` viser dagens side. Mobilbildet viser en CSS-viewport på 393 px; selve bildefilen er større. Ikke bruk skjermbildepiksler som CSS-koordinater.

Plasser en egen scenecontainer **nederst inne i det lysegrønne søkekortet, etter både Filter og Julejobb/hurtigfiltre**, i normal dokumentflyt. Bruk samme plass på desktop og mobil. Det er et bevisst lite tillegg i høyden; eksisterende blank plass til høyre for knappene er ikke pålitelig ved zoom, annen tekst eller flere filtre.

| Egenskap | Romslig scene | Kompakt scene |
|---|---|---|
| Egen logisk viewBox | 420 × 128 | 288 × 88 |
| Maks scenevidde | 420 CSS-px | 288 CSS-px |
| Scenehøyde ved full størrelse | 128 CSS-px | 88 CSS-px |
| Figur, vanlig høyde | 96 viewBox-enheter | 64 viewBox-enheter |
| Valg av variant | Containerens innvendige bredde minst 480 px | Containerens innvendige bredde under 480 px |
| Plassering | Sentrert i eget scenefelt | Sentrert i eget scenefelt |
| Kontroller | Rad under scenen | Rad under scenen; kan brytes |

- Velg variant etter **containerbredde**, ikke skjermbredden alene. Bruk container queries hvis repoets støttede nettlesere tillater det; ellers ResizeObserver med én observer på scenefeltet.
- Under 288 px innvendig bredde: la SVG-en skaleres proporsjonalt ned. Kontrollene beholder leselig størrelse og får bryte linjen. Ingen horisontal scrolling.
- Reserver plass mens dagens assets lastes. Sceneområdet skal ikke endre høyde under avspilling. Kontrollraden får naturlig høyde og skal ikke klippes ved zoom eller større tekst.
- Scenen skal ikke være fixed, sticky eller et overlay over siden. Ingen z-index over input, dropdown, filtre, treff, annonser eller navigasjon. `overflow: clip` eller tilsvarende bare på **sceneflaten**, aldri på hele søkekortet, knapper eller feltets dropdown.
- Absolutt posisjonering kan brukes inne i sceneflaten. Rotpunkt og koordinater ligger lokalt i SVG-viewBox; ingen globale dokumentkoordinater eller querySelector mot Aksel-internstruktur.
- Sceneoverflaten er dekorativ og slipper pekerhendelser gjennom. Kontroller ligger i et eget interaktivt element utenfor denne overflaten.
- Når nissen skjules, kan hele scenefeltet fjernes etter brukerens handling. Gjenåpning skjer fra en liten tilgjengelig knapp på samme sted. Dette er en eksplisitt brukerhandling, ikke en uventet layoutendring under avspilling.
- Dag 1–24 har sin egen mobile `finalActors`-liste og tidslinje. Ikke presenter desktop-scenen som et uleselig miniatyrbilde på mobil.

## Figur, assets og koordinater

`assets.json` har 10 statiske figurpositurer og 49 rekvisitter. Alle nye filer er ekte SVG-vektorer, med gjennomsiktig bakgrunn, uten skript, rasterbilder, fonter eller eksterne ressurser. De tidligere leverte filene ligger uendret i `reference/previous/`.

Noen scener har også `connectors`: tau med fra-/til-aktør og navngitt feste i `attachments`. Tegn en rolig kurve mellom festene med oppgitt `sag`, og oppdater endene fra aktørenes faktiske transformasjoner under bevegelse. Dette er en enkel SVG-path, ikke en manglende bildefil.

`finalActors` angir sluttstillingen, fra bakerst til fremst. Hver aktør har:

- `id`: unik identitet **innenfor scenen**, bruk denne når tidslinjen nevner en navngitt aktør.
- `assetId`: nøkkel i `assets.json`, ikke en filbane som skal gjettes.
- `x`, `y`: plassering av assetets bunnanker i scenens viewBox.
- `height`: rendret høyde av **hele asset-viewBoxen**, ikke bare synlige piksler.
- `rotation`: grader rundt bunnankeret, med klokka positivt.

Transformasjon: flytt til `(x, y)`, roter, skaler med `height / asset.viewBox.height`, og flytt deretter med negativt lokalt bunnanker. For nissene er ankeret `(160, 448)` i viewBox `320 × 480`; det er tilsiktet at lufta nederst ikke regnes som en fot. Rekvisitter bruker hele viewBoxens nederste midtpunkt. Ikke bland prosentkoordinater og disse koordinatene.

`attachments` for statiske figurer angir håndgrep i figurens **samlede viewBox-koordinater** i denne posituren. Dette er utgangspunktet for en rekvisitt, ikke en verdi som fortsatt er korrekt etter at armen animeres. Under armbevegelse skal rekvisitten enten være barn av riktig hånd-/underarmsgruppe med lokal offset, eller få grepet beregnet fra samme transformhierarki. Unngå visuell glidning mellom hånd og rekvisitt.

Figurpositurene:

| Asset-ID | Bruk |
|---|---|
| `elf-front`, `elf-back` | Front, bakside, blikk og korte reaksjoner |
| `elf-profile-right`, `elf-profile-left` | Gange høyre/venstre |
| `elf-wave` | Hilsen og familiebilde |
| `elf-carry` | Brett og gaver foran kroppen |
| `elf-pull` | Len bakover og dra en last; vendt mot høyre, lasten til høyre |
| `elf-bake` | Arbeid ved bord, kjevling og røring |
| `elf-reach` | Begge hender opp |
| `elf-rest` | Sittende, lukkede øyne, rolig julaften |

Bruk profilgåsyklusen som grunnlag for gange. Skilj mellom figurenes egne kroppsbevegelser, retning/speiling og forflytning over scenen; disse skal ligge i forskjellige grupper. Profilsyklusen var laget for omtrent 100 figur-viewBox-enheter per sekund. Ved 96 px figurhøyde er det rundt 20 scenepx per sekund. Korte flyttinger i scenene kan derfor ikke gjenbruke en hurtig gåloop uten å tilpasse fase og hastighet.

Hendene, hodet og rekvisittene trenger ofte små dagsspesifikke poseringer. Bruk `data-part` og manifestets `parts` som utgangspunkt. Noen props har bare én samlet gruppe; splitt dem i egne navngitte JSX/SVG-grupper når tidslinjen krever at eksempelvis én lyspære eller én glitterstjerne beveger seg. Behold originalfilen som designreferanse.

De gamle SVG-ene har egen innebygd autoplay-CSS med fire sykluser. **Ikke monter dem som selvkjørende bilder inni en ny sceneavspiller.** Gjenbruk keyframes i modul-CSS, styr avspillingen samlet og gjør alle instans-ID-er unike. De nye figurfilene er statiske og passer som utgangspunkt for dette.

Ved flere nisser i samme scene skal title/desc, masker, clipPath og andre ID-er få unik instansprefiks, for eksempel med React useId. Ikke bruk globale CSS-selectorer som `#head` på siden. Hvis repoet allerede har en SVG/React-pipeline, bruk den. Ellers kan Copilot konvertere nødvendige lokale SVG-er til komponenter ved implementering; ikke legg inn runtime-eval, innerHTML eller en ny animasjonsmotor.

## Dagens scene og levetid

- Kampanjeår: **2026**. Vis funksjonen kun 1.–24. desember dette året, beregnet i `Europe/Oslo`. Slå av automatisk 25. desember. Året skal være én eksplisitt konfigurasjonsverdi.
- Lucia skal alltid være 13. desember. Ingen flytting til nærmeste helg eller annen dato.
- Bruk en testbar datofunksjon med eksplisitt `now`; ikke spre `new Date()` rundt i komponentene.
- Featureflagget kan slå av hele funksjonen. Ha en trygg standard uten scene hvis dato, assetmanifest eller sceneoppslag er ugyldig.
- Unngå server/client-datoforskjeller og cached HTML med feil dag. Bruk repoets etablerte løsning; render en stabil plassholder eller la serveren gi en eksplisitt dato med passende cachepolicy. Ikke skjul hydration-feil med suppressHydrationWarning.
- Hvis fanen står åpen over midnatt: bytt scene når siden blir synlig igjen eller ved én timer til neste Oslo-dato. Rydd timeren ved unmount. Dagens bytte skal ikke flytte fokus eller starte en ny animasjon mens brukeren skriver.
- Utviklingsvisning skal kunne velge 1–24 uten å endre systemklokka. Bruk en test-/Storybook-prop eller intern debugroute. Ikke legg en offentlig prod-parameter som endrer søke-URL og havner i analyse/lagrede søk.

## Avspillingsmodell

Tilstander som diskriminert union: loading, ready, playing, settled, hidden og unavailable. Implementer faktisk overgangslogikk, ikke uavhengige boolske flagg som kan motsi hverandre.

1. Første rendring viser en stabil stillkomposisjon. Animasjonen skal aldri være nødvendig for å forstå nissestreken.
2. Én valgfri automatisk avspilling per dato per fane, **maks 4,8 sekunder**. Autoplay skal kunne slås av med konfigurasjon og være av ved reduced motion.
3. Start autoplay bare når scenen er synlig og fokus ikke er i input, combobox, textbox, dialog eller et åpent filterpanel. Hvis brukeren allerede arbeider i skjemaet, hopp over autoplay og la «Spill av» være tilgjengelig. Ikke start et forsinket overraskelsesinnslag etter at brukeren har skrevet ferdig.
4. Oppbevar sett-status over søk, navigasjon tilbake og filterendringer, eksempelvis via et stabilt feature-nivå og best-effort sessionStorage med nøkkel `projectXmas:2026:YYYY-MM-DD`. Ingen backend, konto eller samtykkeavhengig sporing er nødvendig for scenen. Håndter utilgjengelig storage med try/catch og minnefallback. Ikke les eller lagre søkeord eller persondata.
5. «Spill av» starter scenen fra definert starttilstand og får label «Stopp» mens den går. «Stopp» går direkte til finalActors. Ingen fokusendring når scenen avsluttes.
6. «Skjul nissen» stopper animasjon og fjerner scenen. Oppbevar valget for fanen. Sørg for at fokus flyttes til erstatningsknappen «Vis nissen» når den opprinnelige knappen fjernes; ikke la fokus falle tilbake til body.
7. Navigasjon, skjult fane, fokus i søkefelt eller bytte av mobil/desktop-variant avbryter til rolig sluttbilde. Avbryt alle timers/Animation-objekter/rAF og rydd observers. Avspilling skal ikke fortsette i bakgrunnen.
8. Endring til reduced motion mens animasjonen spiller skal umiddelbart vise sluttbildet. «Spill av» kan fortsatt vise/tilbakestille stillbildet, men skal ikke overstyre brukerens systempreferanse.
9. Bruk én felles tidsbase på 0–4800 ms. Alle scener ender deterministisk i sin beskrevne sluttstilling; ikke bruk tilfeldige partikkelbaner eller uavhengige setInterval-looper.

## Tilgjengelighet og opplevelse

- SVG-scenen er dekorativ: aria-hidden og focusable=false ved innbygging. Unngå at hver kake og hånd blir et eget skjermleserobjekt.
- Tilby én tekstlig beskrivelse: «Dagens nissestrek, 13. desember: ...». Bruk scenens description/caption i en tilgjengelig tekst ved kontrollene, synlig eller med repoets etablerte visuelt-skjult-mønster.
- Ingen aria-live for automatisk pynt eller datoendringer. Ingen lyd, strober, risting av hele søkesiden eller kontinuerlige lyssløyfer.
- Ekte Aksel-knapper der repoet bruker Aksel, med tydelige navn, synlig fokus og gode treffområder. Ingen klikkbare div-er eller tastaturfeller.
- Søkefelt, forslag, Filter, Julejobb, sortering, treff og favoritter skal virke og leses som før. Ingen endring av ekte tekster, tellere, annonser, formverdier, URL-parametre eller lenkemål for humorens skyld.
- Alt morsomt skjer i nissens egen scene. Ikke lag falske stillingsannonser, feilmeldinger, varsler eller innloggingsdialoger.
- Redusert bevegelse skal få fullverdige morsomme stillbilder, ikke bare en tom flate.

## Kodevalg

- Følg eksisterende prosjektstruktur og Next.js App Router-oppsett. Navn: `projectXmas`.
- TypeScript strict; `type`, aldri `interface`/`any`. Presise unions for dag, scene-ID, aktørtype og avspillingsstatus; readonly der data er uforanderlige.
- CSS Modules. Ingen inline React-style eller CSS-in-JS. Statiske SVG-presentasjonsattributter og transform-attributter er lov for de lokale vektorkoordinatene. La scenenes CSS-klasser representere posering, variant og avspilling; ikke sett vilkårlige stilstrenger fra JSON.
- Valider ukjente datakilder med repoets Zod, inkludert eventuell debuginput og sessionStorage. Manifestene kan valideres ved build/test og deretter behandles som betrodde typed data. Skill ugyldig scene, manglende asset og feil dato med navngitte feiltyper. Fall tilbake til ingen scene eller statisk scene etter feiltype.
- Alle if/else/else if bruker klammer.
- Gjenbruk eksisterende avhengigheter. React + CSS/SVG er tilstrekkelig utgangspunkt. Ikke legg til GSAP, Lottie, Rive eller en spillmotor uten en konkret begrunnelse.
- Last dagens scene og nødvendige assets ved behov. Bruk et eksplisitt scene-ID-til-import-kart; ikke bygg vilkårlige importbaner fra brukerinput.
- Ikke last alle legacy-GIF-er, alle storyboarder eller alle 24 scener i initial klientbundle. `reference/` og `storyboards/` er utviklingsmateriale.
- Animer helst transform og opacity. Maks fem glitterelementer i scene 21, én melpuff i scene 8. Ikke trigge React-rendring for hvert avtrykk i hver SVG-gruppe hvis CSS kan gjøre det.
- Memoisering er bare relevant hvis profilering viser gjentatte tunge SVG-renderinger ved søk/filterendringer. En stabil komponentplassering, rene props og oppdeling per scene er første tiltak.

## Testplan som skal implementeres i repoet

Bruk repoets Vitest + Testing Library og etablerte nettlesertester. Ta med minst én faktisk test av tilgjengelig atferd med rolle og tastatur, ikke bare snapshots.

1. Alle 24 scenedager finnes én gang, alle asset-ID-er finnes, ingen frame/tidslinje går utenfor 0–4800 ms, mobil/desktop ender i finalActors.
2. Datofunksjon: 30. november, 1. desember, 13. desember, 24. desember, 25. desember og feil kampanjeår. Test eksplisitt 2026-11-30T22:59:59Z og 2026-11-30T23:00:00Z som byttet til 1. desember i Oslo.
3. Finn «Spill av» med getByRole('button', ...). Tab til knappen og start med Enter/Space. «Stopp» vises, og etter stopp er scenen settled uten fokusflytting. Dette er en tilgjengelighetstest.
4. «Skjul nissen» via tastatur erstattes av «Vis nissen», med forutsigbart fokus. Skjult tilstand består gjennom filterendring og tilbake-navigasjon i samme fane.
5. Reduced motion før mount og slått på under avspilling: ingen aktive bevegelsesanimasjoner; tekstalternativ og stillbilde finnes.
6. Sett-status ved reload/filteroppdatering; storage som kaster feil; feil/ukjent JSON; manglende dag og asset. Ingen synlig undefined, NaN eller krasj.
7. Scene avbrytes ved unmount, document.hidden, fokus i søk og breakpointbytte. Ingen hengende timers eller ny autoplay etter en filteroppdatering.
8. Nettlesertest med 320, 393 og 1280 CSS-px, samt 200/400 % zoom eller tilsvarende reflow-test. Sceneflaten holder innholdet inne, men søkets dropdown og knappers fokusrammer er ikke klippet.
9. Åpne combobox og filterpanel, skriv et søkeord, bruk Julejobb, sortering og favoritt. Funksjonen skal ha samme oppførsel med feature av/på. Ikke send test-søkeord til ekstra analyse.
10. Gjennomgå alle 24 dager visuelt i begge varianter. Prioriter håndgrep, masker, riktig lagdeling og at sluttbildet stemmer med beskrivelsen. Storyboardene viser komposisjon, ikke at bevegelsen allerede er testet.

## Gjennomføringsrekkefølge

1. Les repoet. Kartlegg søkekort, komponentplassering, featureflags, SVG-pipeline, UU-mønstre og tester. Lag en kort konkret plan, og fortsett med implementeringen.
2. Bygg sceneflate, datovalg, kontrollknapper, redusert bevegelse og avspillingslivssyklus. Koble til alle statiske sluttbilder først.
3. Implementer delte bevegelser og scene 1, 4, 13 og 24 som representative prøver. Kontroller desktop/mobil og håndgrep.
4. Implementer deretter de resterende **20 scenene**. Det første utvalget er en milepæl, ikke ferdig leveranse.
5. Bygg intern dagvelger/Storybook-story med mobil/desktop og reduced-motion-kontroll. Test alle 24.
6. Kjør relevante tester og rapporter konkret hva som er implementert og hva som er verifisert. Ikke meld «ferdig» dersom bare ett utvalg av scenene er laget.
