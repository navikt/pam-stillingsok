# Kontroller av leveransen

## Integrasjonstest 21. desember 2026

- `pnpm test src/features/projectXmas 'src/app/stillinger/(sok)/_components/searchBox/PromotedSearchFilters.test.tsx' 'src/app/stillinger/(sok)/_components/filters/FiltersMobile.test.tsx' src/app/_common/header/Header.test.ts`: 50 tester bestått.
- `pnpm compileTS`: bestått.
- Biome på de endrede TypeScript-/CSS-filene: bestått. Eksisterende varsel om konfigurasjonsskjema 2.6.3 mot CLI 2.6.4.
- `pnpm stylelint src/features/projectXmas/ProjectXmasDecoration.module.css`: bestått.
- Playwright MCP mot lokal Next.js-server: alle tre varianter sammenlignet med av ved 320, 393, 768 og 1280 px. Ingen forskjell i korthøyde eller toppen av treffområdet.
- Syv valgte søkeord, samme bredder og 100/200/400 % rottekststørrelse: 48 sammenligninger bestått, uten ekstra overflow fra pynten. Dette er en tekst-/reflow-test, ikke ekte nettleserzoom.
- Lang label skjuler desktopnissen; vanlig label viser den igjen. Ved 320 px skjules nissen for å unngå headeren. Cookies og wrap er synlige med standardtekst.
- Åpen autocomplete og søk med tastatur fungerer. Søkeordet havner i eksisterende `q`, og fokus blir i søkefeltet.
- Avvalg med mellomromstasten, bevart fokus og avvalg etter reload er kontrollert. Begge filtermenyene er prøvd. Reduced motion før og etter bytte gir ingen animasjoner; alle variantene er statiske.
- `/stillinger` med konfigurert `peek`: av/på sammenlignet ved alle fire bredder, 0 px forskjell. Ingen hydration-feil etter rettingen for strømmede filterkomponenter.
- Skjermbilder av alle tre varianter ved 1280 og 393 px er lagret som sesjonsartefakter, ikke lagt til i repoet.

### Begrensninger

Treffinnholdet har eksisterende horisontal overflow ved 320 px uten filtre, også med pynt av (scrollbredde 325 px). Forstørret tekst gir også overflow med pynt av. Piloten endrer ikke disse forholdene. Full akseptanse om en side uten overflow er derfor ikke oppfylt.

Featureflag av og datogrenser er testet i Vitest; serverflagget ble ikke slått av under nettlesersjekken. Produksjonsbygg, Safari/Firefox og ekte 200/400 % nettleserzoom er ikke kjørt. Dette er en lokalt integrasjonstestet pilot, ikke en produksjonsgodkjenning.

## Tidligere kontroller av assetpakken

- Alle 12 SVG-filer er XML-parset og har unike ID-er internt i hver fil.
- Alle åtte skisser er rendret til PNG og mobiloversikten samt desktop med nisse er visuelt kontrollert.
- Grunnlayouten i SVG-skissen er identisk for hver variant og av-versjonen på samme enhet.
- JavaScript i den interaktive forhåndsvisningen har bestått node --check.
