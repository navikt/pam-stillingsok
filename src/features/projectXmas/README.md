# projectXmas

24 rampenissescener på søkekortets øvre kant. Ingen ekstra høyde i layouten.

## Aktivering og forhåndsvisning

Kjør fra repo-roten, med de vanlige lokale søkeavhengighetene startet:

```bash
PROJECT_XMAS_ENABLED=true pnpm dev
```

Åpne [forhåndsvisningen](http://localhost:3003/dev/project-xmas) for å velge dag og
redusert bevegelse. Ruten krever development-modus og flagget over.

På `/stillinger` vises dagens scene bare 1.–24. desember 2026 i `Europe/Oslo`.
`PROJECT_XMAS_ENABLED` er av med mindre verdien er nøyaktig `true`.
År og datogrenser ligger i [config.ts](config.ts).

Pynten forsvinner automatisk etter 24. desember.

## Skru av i produksjon

Sett `PROJECT_XMAS_ENABLED=false` i `.env.production` og deploy. Da laster ikke
scenekoden. Søkekortet ser ut som før.

## Kode og bilder

| Fil | Ansvar |
| --- | --- |
| `ProjectXmasProvider.tsx` | Flagg, dato, avvalg og redusert bevegelse |
| `residentCalendar.ts` | Alle 24 dagers størrelse, bevegelse og innramming |
| `ProjectXmasCard.tsx` | Søkekortet og utsatt lasting av scenekoden |
| `ResidentScene.tsx` | Plassering og kollisjonssjekk mot innhold og kontroller |
| `ProjectXmasFilterStack.tsx` | Ekstra, fungerende filterknapper bare 2. desember |
| `SnowballScene.tsx` og `snowballMotion.ts` | Kastet og snøballflekken 17. desember |
| `*Art.generated.tsx` | Genererte SVG-komponenter |
| `art-source/` | Redigerbare SVG-kilder som generatorene bruker |
| `__fixtures__/scenes/` | 48 statiske SVG-er som generatorene bygger videre på, ikke public-filer |

Featuren finner selv søkefeltet, hovedinnholdet, headerne og åpne dialoger.
Scenene lastes først når pynten er aktiv. Feilet lasting utelater pynten uten å
stoppe søket. Animasjonene er korte og endelige; redusert bevegelse gir statiske scener.
Dekorasjonen er skjult for skjermlesere. De interaktive ekstraknappene er ikke det.
Det vanlige Julejobb-filteret beholder plasseringen og oppførselen sin.

Bare én fil i `public/projectXmas/props/` brukes av nettsiden:
`wrapping-pattern.svg`. Selve figurene rendres som inline SVG.

## Endre og generere scener

Endre SVG-kildene i `art-source/` eller generatorene, ikke
`*Art.generated.tsx` eller testdataene for hånd:

```bash
pnpm exec tsx scripts/generate-project-xmas.ts
pnpm exec biome check --write src/features/projectXmas
```

Hovedgeneratoren lager de godkjente komposisjonene for 23. og 24. desember og
kjører deretter `generate-project-xmas-resident.ts` for resten. Den skriver
SVG-komponenter, statiske testdata og de to public-teksturene.

Kildetegningene ligger i [`art-source/`](art-source/), fordelt på `characters/`,
`props/` og `scenes/`. Bare SVG-ene generatorene bruker er beholdt.
`scenes/` inneholder utgangspunktet for gaveboksen 23. desember.
Generatorene trenger ingen eksterne designpakker eller dokumentasjonsbilder.

```bash
pnpm test src/features/projectXmas 'src/app/stillinger/(sok)/_components/searchBox'
pnpm compileTS
pnpm exec biome check src/features/projectXmas scripts/generate-project-xmas.ts scripts/generate-project-xmas-resident.ts
pnpm exec stylelint src/features/projectXmas/ResidentScene.module.css
```

## Fjerne featuren helt

To eksisterende UI-filer har direkte koblinger til featuren:

1. `src/app/App.tsx`: fjern provider og import, men behold innholdet i den.
2. `src/app/stillinger/(sok)/_components/searchBox/SearchBox.tsx`: erstatt
   `ProjectXmasCard` med vanlig Aksel `Box`. Behold samme padding, radius,
   maksbredden og klassene `search-container bg-brand-green-subtle` fra
   `ProjectXmasCard.tsx`, men ikke scenehåndteringen.

Slett deretter denne featuremappen, `src/app/dev/project-xmas/`,
`scripts/generate-project-xmas.ts`, `scripts/generate-project-xmas-resident.ts`
og `public/projectXmas/`. Fjern flagget fra miljøene der det er satt.

Behold det vanlige Julejobb-filteret og søkets ordinære `xmasJob`-filter. De har
ingen featureavhengighet.
Kjør testene og TypeScript-kompileringen etter at integrasjonene er fjernet.
