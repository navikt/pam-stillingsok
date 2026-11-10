# 6. desember – Nattarbeid med stige

Nissen klatrer fra kanten over resultatområdet til søkefeltet, henger opp en lyslenke og oppdager én vrang pære.

## Utførelse

- Desktopanker: `ladder-corridor` (se PLASSERING.md). Start med maks 128 × 80 CSS-px; ved input bruk maks 80 × 50. Tilpass ned eller velg færre deler dersom det ikke finnes plass.
- Mobil: Statisk hode ved øvre kortkant og en kort lyslenke. Ingen lang stige på mobil. Start med maks 76 × 48 CSS-px.
- Assetreferanse: `assets/scenes/day-06.svg`. Dette er et ferdig statisk komposisjonseksempel, ikke en scenecontainer med egen høyde.
- Delassets: `assets/new/straight-ladder.svg`, `assets/new/light-string.svg`, `assets/new/elf-climb-a.svg`.
- Lag mobilkomposisjonen med de beskrevne delene; ikke bare skaler ned alle detaljene i desktopbildet.
- Se STIGESCENEN.md for tidslinje, klatreposer, lys og kollisjonssjekk. Statisk sluttbilde ved redusert bevegelse.
- Sluttbildet blir stående til dagens scene skjules eller siden forlates. Ingen bildetekst eller avspillingsrad i produktet.
- Pynt er dekorativ, uten tabbstopp og uten pekertreff. Aldri dekk tekst eller kontroller.

## Sjekk

Test denne dagen med ingen treff, mange treff, lang label, flere chips og åpen autocomplete. Bekreft samme søkekorthøyde og treffposisjon med featuren av/på. Hvis korrekt plassering ikke er mulig: bruk enklere mobilutgave, ellers skjul. Ikke flytt innhold for å få plass.

Kompakt mobilreferanse: `assets/scenes/day-06-mobile.svg`. Bruk denne fremfor å miniatyrisere hele desktopkomposisjonen.
