# projectXmas – små rampestreker

Tre statiske pilotvarianter er integrert i det eksisterende søkekortet bak featureflag. De gamle 24 scenene er inaktive.

Start med `COPILOT-PROMPT.md`. Legg denne mappen ved siden av eksisterende projectXmas-assets. Den nye instruksen erstatter kravet om egen scene, reservert høyde og avspillingsrad. Behold tidligere filer som arkiv og kilde til videre arbeid.

## Lokal pilot

```bash
PROJECT_XMAS_ENABLED=true PROJECT_XMAS_VARIANT=peek pnpm dev
```

`PROJECT_XMAS_ENABLED` er av som standard. `PROJECT_XMAS_VARIANT` velger `cookies`, `wrap` eller `peek` på `/stillinger`. Manglende eller ugyldig variant gir ingen pynt, ikke en gammel scene som fallback.

Vanlig visning gjelder bare 1.–24. desember 2026 i Europe/Oslo. Varianten endres ikke automatisk fra dag til dag. `/dev/project-xmas` bruker samme søkeside med en variantvelger nederst. Denne ruten krever flagget og development-modus; bare her kan datogrensen overstyres.

Avvalg finnes under **Visning** i desktopfiltrene og **Filter → Visning** på mobil. Valget lagres i sessionStorage for fanen. Implementasjonen ligger i `src/features/projectXmas/`, og bare SVG-ene for valgt variant lastes fra `public/projectXmas/`.

## Innhold

- `assets/`: fire transparente SVG-filer.
- `previews/`: desktop- og mobilskisser for tre varianter og en referanse uten pynt, både SVG og PNG.
- `mobile-comparison.png`: de tre mobilforslagene samlet.
- `pilot.json`: oversikt over varianter og prinsipper; designmetadata, ikke et ferdig runtime-format.

## De tre forslagene

1. **Kakesmuler på kanten:** En halvspist pepperkake og noen smuler avslører at nissen allerede har vært innom. Statisk.
2. **Innpakket hjørne:** Nissen har begynt å pakke inn hele søkekortet, men kom bare til ett hjørne. Statisk.
3. **Nissen titter frem:** Bare lue, ansikt og hender er synlige. På desktop titter han over høyre del av søkefeltet. På mobil bruker han ledig plass midt over søkekortet. Valgfri, kort bevegelse én gang.

Skissene er forenklede designreferanser. Bruk nettstedets eksisterende komponenter, innhold, typografi og avstander. Ikke kopier den forenklede navigasjonen eller skjemalogikken fra skissene.

## Videre retning

La de fleste av de 24 dagene vise spor etter rampestreken. Bruk gange og stige på noen få dager når det faktisk finnes ledig plass. En stige skal aldri krysse treff, knapper eller søkefelt; mobil kan vise bare nissens hode og toppen av stigen. Utvid først etter vurdering av piloten i ekte layout.
