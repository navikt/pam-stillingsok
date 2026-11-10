# Implementer projectXmas: 24 diskrete rampestreker

Les denne mappen og repoets AGENTS.md. Bruk dagens fungerende statiske implementasjon som utgangspunkt. Ikke bygg ny søkeside eller gjeninnfør sceneblokken. Denne spesifikasjonen erstatter tidligere 24-dagers animasjonsplan og pilotens begrensning til tre dager.

## Utfør

1. Kartlegg dagens assets, ankerplassering, featureflag, dato og avvalg. Behold det som fungerer.
2. Les KALENDER.md, PLASSERING.md og alle specs/day-XX.md. Registrer 24 forskjellige dager med de spesifiserte motivene. Dagens komposisjon finnes i assets/scenes/day-XX.svg. Bruk delassets for de enklere mobilvariantene.
3. Vis 23 dager direkte som statiske sluttbilder. Ingen autoplay, fade-in eller looper på disse dagene.
4. Dag 6: følg STIGESCENEN.md. Gjennomfør bare når hele korridoren er trygg. Ellers statisk sluttvariant. Ikke kopier absolutte demo-koordinater inn i søkesiden.
5. Legg utviklerstyrt dagvalg 1–24 og redusert-bevegelse-forhåndsvisning i Storybook/devverktøy, ikke i produksjons-UI.
6. Kjør eksisterende relevante tester og lag nødvendige integrasjonstester før du rapporterer resultat.

## Absolutte rammer

Ingen ny høyde, scenecontainer i dokumentflyt, ekstra padding, bildetekst eller avspillingsrad. Søkeresultatene må ha identisk plassering med pynt av/på. Pynt skal aldri endre input, filter, treff, fokus eller navigation. Ikke skjul viktig innhold for å vise julepynt. Bruk Aksel der reelle kontroller trengs, bevar dagens tilgjengelige avvalg.

Dato styres etter Europe/Oslo, 1.–24. desember, bare konfigurert kampanjeår. Utenfor perioden: ingen pynt. Unngå hydration mismatch rundt midnatt; server og klient må bruke samme referansedato, eller dekor må først velges på klient. Utvikleroverstyring må være eksplisitt og utilgjengelig i ordinær produksjonsflyt. Avklar kampanjeår fra eksisterende konfigurasjon; ikke anta at den skal gjentas hvert år.

## Kodekrav

Next.js 16, TypeScript med strenge typer. Bruk type, aldri any. Alle if/else har krøllparenteser. Bruk readonly og diskriminert union for static/ladder-once. Håndter null refs, manglende assets og lagringsfeil eksplisitt. Bruk CSS Modules; ingen inline React styles eller CSS-in-JS. Ingen nye animasjonsavhengigheter. Web Animations API er tilstrekkelig hvis beregnede transforms trengs. Ikke muter Aksel-internals.

scenes.json er designmetadata. Lag typesikker applikasjonskonfigurasjon, eller valider ukjent JSON med repoets Zod før bruk og ha tydelig feiltyper/fallback. Ikke cast vilkårlig JSON til en sikker type.

Statisk SVG brukes helst via img med alt="" innen aria-hidden dekorlag. Kun valgt dags assets skal lastes. Eksempel-/kontaktark og originalassets som ikke brukes må ikke pakkes i klientbundle. Lazy-load kode for stigescenen hvis den ellers øker basisbundle; ikke legg til useMemo/useCallback uten konkret behov.

## Tester

- Vitest + Testing Library: minst én rolle-/tastaturtest. Søkefeltet finnes med sitt tilgjengelige navn, kan fokuseres og skrives i med julepynt aktiv, og eksisterende søkehandling virker. Dekor gir ingen ekstra tabbstopp. Test avvalg hvis det endres.
- Datotester: 30. november, 1./13./24./25. desember og Oslo-midnatt som har annen UTC-dato. Test feil kampanjeår og ugyldig devdag.
- Dagregistrering: nøyaktig 24 unike dager, eksisterende assets og bare dag 6 med motion. Test reduced motion og avbrudd/cleanup.
- Eksisterende nettlesertestoppsett: mål søkekortets høyde og treffområdets top med av/på ved 320, 393, 768 og 1280 px. Maks 1 px avrundingsavvik, ingen horisontal overflow.
- Visuell gjennomgang av alle 24: ingen treff, lange labels, flere chips, tekstzoom, åpen autocomplete. Stigen testes også ved resize/scroll under avspilling, manglende refs og trang korridor. jsdom kan ikke bevise layout.

Rapporter endrede filer, tester som faktisk er kjørt og uavklarte visuelle begrensninger. Ikke kall løsningen ferdig før alle 24 er kontrollert i den ekte søkesiden.
