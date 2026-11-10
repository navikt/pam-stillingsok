# 9. desember – Syv slag – seks og en smule

Syv små plasser på et brett: pepperkake, krumkake, sirupsnipp, sandkake, fattigmann, berlinerkrans og smultring. Den siste er spist. En smule får telle som nummer syv.

## Utførelse

- Desktopanker: `card-top-end` (se PLASSERING.md). Start med maks 128 × 80 CSS-px; ved input bruk maks 80 × 50. Tilpass ned eller velg færre deler dersom det ikke finnes plass.
- Mobil: Brett med tre synlige kaker og en smule. Hele utvalget vises i desktopreferansen. Start med maks 76 × 48 CSS-px.
- Assetreferanse: `assets/scenes/day-09.svg`. Dette er et ferdig statisk komposisjonseksempel, ikke en scenecontainer med egen høyde.
- Delassets: `assets/new/long-tray.svg`, `assets/source/props/cookie-pepperkake.svg`, `assets/source/props/cookie-krumkake.svg`, `assets/source/props/cookie-sirupsnipp.svg`, `assets/source/props/cookie-sandkake.svg`, `assets/source/props/cookie-fattigmann.svg`, `assets/source/props/cookie-berlinerkrans.svg`, `assets/pilot/crumb-trail.svg`.
- Lag mobilkomposisjonen med de beskrevne delene; ikke bare skaler ned alle detaljene i desktopbildet.
- Vis sluttbildet direkte. Ingen bevegelse, innflyging, blinking eller loop.
- Sluttbildet blir stående til dagens scene skjules eller siden forlates. Ingen bildetekst eller avspillingsrad i produktet.
- Pynt er dekorativ, uten tabbstopp og uten pekertreff. Aldri dekk tekst eller kontroller.

## Sjekk

Test denne dagen med ingen treff, mange treff, lang label, flere chips og åpen autocomplete. Bekreft samme søkekorthøyde og treffposisjon med featuren av/på. Hvis korrekt plassering ikke er mulig: bruk enklere mobilutgave, ellers skjul. Ikke flytt innhold for å få plass.

Kompakt mobilreferanse: `assets/scenes/day-09-mobile.svg`. Bruk denne fremfor å miniatyrisere hele desktopkomposisjonen.
