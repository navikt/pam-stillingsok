# 17. desember – Teipen vant

Nissen er ferdig med gavene. Dessverre er han selv teipet fast til gavepapiret.

## Utførelse

- Desktopanker: `card-bottom-end` (se PLASSERING.md). Start med maks 128 × 80 CSS-px; ved input bruk maks 80 × 50. Tilpass ned eller velg færre deler dersom det ikke finnes plass.
- Mobil: Hode og én diagonal teipbit ved hjørnet. Start med maks 76 × 48 CSS-px.
- Assetreferanse: `assets/scenes/day-17.svg`. Dette er et ferdig statisk komposisjonseksempel, ikke en scenecontainer med egen høyde.
- Delassets: `assets/source/props/paper-roll.svg`, `assets/pilot/elf-peek.svg`, `assets/source/props/tape-strip.svg`, `assets/source/props/tape-roll.svg`.
- Lag mobilkomposisjonen med de beskrevne delene; ikke bare skaler ned alle detaljene i desktopbildet.
- Vis sluttbildet direkte. Ingen bevegelse, innflyging, blinking eller loop.
- Sluttbildet blir stående til dagens scene skjules eller siden forlates. Ingen bildetekst eller avspillingsrad i produktet.
- Pynt er dekorativ, uten tabbstopp og uten pekertreff. Aldri dekk tekst eller kontroller.

## Sjekk

Test denne dagen med ingen treff, mange treff, lang label, flere chips og åpen autocomplete. Bekreft samme søkekorthøyde og treffposisjon med featuren av/på. Hvis korrekt plassering ikke er mulig: bruk enklere mobilutgave, ellers skjul. Ikke flytt innhold for å få plass.

Kompakt mobilreferanse: `assets/scenes/day-17-mobile.svg`. Bruk denne fremfor å miniatyrisere hele desktopkomposisjonen.
