# 15. desember – Handlelisten rømmer

En lang handleliste har rullet ut over kanten. Nissen prøver å holde den fast med en kakeboks.

## Utførelse

- Desktopanker: `card-bottom-end` (se PLASSERING.md). Start med maks 128 × 80 CSS-px; ved input bruk maks 80 × 50. Tilpass ned eller velg færre deler dersom det ikke finnes plass.
- Mobil: Kort papirflik på ytterkanten; ingen tekst som må kunne leses. Start med maks 76 × 48 CSS-px.
- Assetreferanse: `assets/scenes/day-15.svg`. Dette er et ferdig statisk komposisjonseksempel, ikke en scenecontainer med egen høyde.
- Delassets: `assets/source/props/checklist.svg`, `assets/new/receipt.svg`, `assets/source/props/cookie-tin.svg`.
- Lag mobilkomposisjonen med de beskrevne delene; ikke bare skaler ned alle detaljene i desktopbildet.
- Vis sluttbildet direkte. Ingen bevegelse, innflyging, blinking eller loop.
- Sluttbildet blir stående til dagens scene skjules eller siden forlates. Ingen bildetekst eller avspillingsrad i produktet.
- Pynt er dekorativ, uten tabbstopp og uten pekertreff. Aldri dekk tekst eller kontroller.

## Sjekk

Test denne dagen med ingen treff, mange treff, lang label, flere chips og åpen autocomplete. Bekreft samme søkekorthøyde og treffposisjon med featuren av/på. Hvis korrekt plassering ikke er mulig: bruk enklere mobilutgave, ellers skjul. Ikke flytt innhold for å få plass.

Kompakt mobilreferanse: `assets/scenes/day-15-mobile.svg`. Bruk denne fremfor å miniatyrisere hele desktopkomposisjonen.
