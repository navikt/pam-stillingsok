# projectXmas – 24 små rampestreker

Denne pakken viderefører den statiske pynten som nå fungerer i søkesiden. Den erstatter den tidligere kalenderens krav om egne sceneområder og store animasjoner. Eksisterende implementasjon skal justeres, ikke bygges på nytt.

## Start her

1. Pakk hele mappen ut i prosjektet, for eksempel `design/projectXmas-24-rampestreker/`.
2. Åpne `examples/index.html` lokalt for å se alle 24 SVG-komposisjonene. Ingen server eller installasjon trengs.
3. Åpne `examples/day-06-ladder.html` for å prøve stige- og lyseksempelet. Dette er en isolert bevegelsesreferanse med en forenklet søkeside.
4. Gi Copilot innholdet i `COPILOT-PROMPT.md` og pek på denne mappen.

## Innhold

- `KALENDER.md`: rask oversikt over alle dagene.
- `specs/day-01.md`–`day-24.md`: historie, desktopanker, mobilvariant, assets og verifisering per dag.
- `PLASSERING.md`: konkrete regler for ankere, kollisjoner og responsiv plassering.
- `STIGESCENEN.md`: hele tidslinjen for dag 6 og mobil-/UU-fallback.
- `assets/scenes/`: 48 ferdig sammensatte, transparente SVG-eksempler: desktop og kompakt mobil for hver dag.
- `assets/source/`: opprinnelige figurer og rekvisitter samlet for enkel tilgang.
- `assets/pilot/`: de fire assets fra den lille piloten.
- `assets/new/`: nye rekvisitter, rett stige, kort lyslenke og to klatreposer.
- `scenes.json`: designoversikt og filreferanser; ikke ferdig produksjonskonfigurasjon.
- `examples/`: lokal gallerioversikt og animasjonseksempel.
- `contact-sheet.png`: samlet visuell oversikt.

Dette er assets, designreferanser og utførbare demoer. Ingen kode i det faktiske nettstedet er endret. Animasjonens eksempelkoordinater gjelder bare demoen. Bruk aldri disse som faste sidekoordinater i produksjon.

## Designvalg og fallgruver

De fleste dagene viser resultatet av en rampestrek. Bruk små, samlede motiver og la mange dager fungere uten synlig nisse. Behold gjenkjennelig figur og palett. Bruk den eksisterende nissestørrelsen som visuell referanse; test alle nye komposisjoner i faktisk størrelse. Hvis humoren blir uleselig, fjern rekvisitter fremfor å gjøre hele scenen stor.

Dag 6 gir bevegelse uten å bli et nytt innholdsområde. Alternativet er det statiske sluttbildet med hode og lys, som også er mobilens standard. Syv kakeslag er et valgt tradisjonelt utvalg, ikke en påstand om én obligatorisk liste.
