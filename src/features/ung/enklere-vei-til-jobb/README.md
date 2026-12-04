# Enklere vei til jobb

Enklere vei til jobb hjelper unge med å finne artikler om jobbsøking ut fra alder, erfaring og mål.
Dette dokumentet samler kodekart, beslutninger, Shared Content-kontrakter og gjenstående arbeid.

## Status

Dev og prod leser Shared Content fra produksjons-API-et. Rutene er alltid aktive.
Startsiden og artiklene kan indekseres. Filtrerte resultater har `noindex, follow`, og artiklene
har canonical uten veiviservalg. Et eget sitemap henter artikkeladressene fra Shared Content.
Sitemapet følger API-ets paginering og feiler ved API-feil eller dupliserte artikkel-ID-er.
Inngangen fra `/ung` håndteres separat.

Løsningen består av:

- en lokal trestegsveiviser for alder, erfaring og mål
- svaralternativer fra Drupal-taxonomy
- server-side filtrering av Shared Content-artikler
- lokale artikkelsider med strukturerte Paragraph-blokker
- artikkelquizer fra Drupal Webform
- en miljøstyrt lenke til en publisert jobbquiz-artikkel
- Umami-sporing av bruk og aktiv lesetid

Følgende deler fra spiken er fjernet:

- den hardkodede jobbquizen og `/jobbquiz`-ruta
- lokale termtabeller og lokal matching av live-artikler
- FAQ-resultatmodellen og tilhørende mockinnhold
- Qbrick-støtte i denne featuren
- komplette staging-responser som test-fixtures

## Ruter

| Rute | Innhold |
|---|---|
| `/ung/enklere-vei-til-jobb` | Trestegsveiviseren |
| `/ung/enklere-vei-til-jobb/resultat` | Filtrerte artikler og jobbquiz-CTA |
| `/ung/enklere-vei-til-jobb/[id]` | Artikkel og eventuell Webform-quiz |

Rutene ligger i `src/app/ung/enklere-vei-til-jobb`.

## Kom i gang

1. Kjør appen med mock-data (se [Kjør lokalt](#kjør-lokalt)). Du trenger ingen API-nøkkel.
2. Les en rute, for eksempel `resultat/page.tsx`. Rutene henter data bare gjennom
   `server/onboardingPageLoaders.server.ts`.
3. Les loaderne. De velger datakilde og returnerer et resultat der
   `type` forteller ruta om den skal vise innhold, 404 eller feilside.
4. Datakilden velges i `server/sharedContentSource.server.ts`. Mock-kilden ligger i `server/mock/`,
   live-kilden i `server/liveSharedContentSource.server.ts` med Drupal-koden i `server/drupal/`.
5. Domenetypene i `domain/` er det UI-et i `ui/` bygger på. UI-et kjenner ikke Drupal.

Mock-kilden bruker den samme `buildOnboardingModule()` som live-kilden. Test-taxonomy ligger i
`server/mock/mockOnboardingTaxonomy.ts`, resultatartikler i `mockResults.ts` og artikkelen med alle
blokktyper i `mockArticle.ts`.

## Arkitektur og dataflyt

```text
Next.js-rute
  → onboardingPageLoaders.server.ts
  → SharedContentSource
      ├── mockSharedContentSource
      └── liveSharedContentSource
            ├── lokal onboarding-struktur
            └── Drupal JSON:API
                  ├── taxonomy for svaralternativer
                  ├── filtrert artikkelsamling
                  ├── artikkel med Paragraph-innhold
                  └── Webform-YAML for artikkelquiz
  → intern domenemodell
  → Aksel-komponenter
```

`SharedContentSource` holder transport, Drupal-typer og konfigurasjon ute av rutene og UI-et.
Live-feil faller aldri skjult tilbake til mock.

## Beslutninger

### Veiviser og URL

- Tittel, spørsmålstekster, steg og kontrolltyper ligger i
  `server/local/onboardingDefinition.ts`.
- Svaralternativene hentes fra taxonomy. UUID-en er svar-ID, `name` er etikett, og `weight`
  bestemmer rekkefølgen.
- Alder og erfaring er enkeltvalg. Mål er flervalg.
- Valgene lagres i URL-en som `<spørsmåls-id>=<dimensjon>:<term-uuid>`, for eksempel
  `goals=audiences:<uuid>`. Kodingen ligger i `domain/selectionParams.ts`.
- URL-parseren begrenser antall verdier og lengde, validerer formatet og kontrollerer ID-ene mot
  den hentede modulen.
- URL-en kan deles. Spørsmålene skal derfor ikke inneholde fritekst eller sensitive opplysninger.

### Taxonomy og filtrering

| Dimensjon | Vokabular | Filterfelt |
|---|---|---|
| Alder | `shared_content_age` | `field_sc_age.id` |
| Erfaring | `shared_content_experience` | `field_sc_experience.id` |
| Mål | `situations` | `field_sc_audiences.id` |

Mål filtreres på parent-UUID-en i `SHARED_CONTENT_GOALS_PARENT_ID`, siden `situations` også brukes
av annet innhold. Drupal får ett `IN`-filter per dimensjon. Verdier innenfor samme dimensjon
kombineres med OR, mens dimensjonene kombineres med AND.

Mål skal fortsatt ligge i `situations` og avgrenses med parent-konfigurasjonen. Det skal ikke
opprettes et eget vokabular for denne featuren.

Appen sender bare UUID-er som finnes i den hentede onboarding-modulen. Filtrering er ikke
tilgangskontroll. API-nøkkelen og `field_sc_available_to` bestemmer hvilket innhold appen kan hente.

### Artikler og resultat

- Resultatsida viser filtre, artikkelkort, jobbquiz-CTA og et hardkodet «Om tjenesten»-kort.
  Kortet lenker til artikkelen med ID `ABOUT_SERVICE_ARTICLE_ID` i `onboardingConfig.server.ts`, med valgene i URL-en. Artikkelen vises ikke som vanlig kort i resultatlista,
  og målet `ABOUT_SERVICE_GOAL_ID` skjules fra målvalget i onboarding og filteret.
- Artiklene sorteres på mål: laveste `weight`, deretter `name`, blant valgte mål. Uten valgte mål
  brukes alle mål i modulen. Artikler uten mål havner sist, og lik plassering beholder Drupals
  rekkefølge. Mål-termene hentes med `include=field_sc_audiences` og
  `fields[taxonomy_term--situations]=name,weight`.
- Samlingen hentes med maks 50 ressurser per side og kontrollerte `links.next`-lenker.
- `meta.count` sammenlignes med antall hentede artikler. Avvik logges, men vises ikke i UI-et.
  Telleren kan inkludere innhold som tilgangskontrollen fjerner fra svaret, og brukes derfor ikke
  som fullstendighetskrav i sitemapet. Se [Drupals pagineringsregler](https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/pagination).
- Teaserbilde foretrekkes. SEO-bilde brukes som reserve.
- En artikkel åpnes på `/ung/enklere-vei-til-jobb/[id]`.
- Lenker til andre Enklere vei-artikler i artikkelteksten og quiz-svarene får valgene lagt til
  på serveren (`articleLinks.server.ts`), så tilbakelenken på neste artikkel går til resultatsida.
  Redaktørene legger inn lenkene uten valg, ofte som absolutte prod-URL-er.
- Ukjente Paragraph-typer hoppes over med en strukturert advarsel. Kjente typer med ugyldig
  kontrakt avvises.

### Artikkelinnhold

Frontend mapper råfeltene til egne domenetyper og Aksel-komponenter. Sanitert HTML brukes bare i
avgrensede tekstfelt.

Støttede Paragraph-typer:

| JSON:API-type | Visning |
|---|---|
| `paragraph--lpp_html` | Sanitert riktekst |
| `paragraph--tip_heading` | Nummerert overskrift |
| `paragraph--accordion` | Aksel ExpansionCard per element. `primary` nummereres, `secondary` vises i beige boks |
| `paragraph--title_text_image` | Tittel, tekst og valgfritt bilde |
| `paragraph--video` | Vimeo med klikk-for-å-laste |
| `paragraph--lpp_spacer` | Vertikal avstand |

Accordion, Title/Text/Image, tip heading og video støtter redaktørstyrt H2, H3 eller H4. Manglende
nivå blir H2. Tomme valgfrie overskrifter rendres ikke.

### Artikkelquiz og jobbquiz

Artikkelquizer hentes fra Drupal Webform. YAML-en parses med størrelsesgrenser, behandles som
`unknown` og valideres før bruk.

Quizen støtter:

- flat spørsmålsliste med hvit bakgrunn
- grupper fra `fieldset`
- seksjonstittel fra `#title`
- tema fra `content-group--rose`, `content-group--peach`, `content-group--mint` eller
  `content-group--lavender`
- quiz med fasit og selvevalueringsquiz uten fasit

Ukjent eller manglende tema gir nøytral bakgrunn. Flere forskjellige støttede tema på samme
seksjon avvises som ugyldig kontrakt.

`JOB_QUIZ_ARTICLE_ID` peker på en vanlig Shared Content-artikkel med Webform-quiz. Resultatsida
viser CTA-en bare når artikkelen er publisert og tilgjengelig for miljøets API-nøkkel.

### Vimeo

En Vimeo-video må bruke HTTPS og en støttet `vimeo.com`- eller `player.vimeo.com`-sti med numerisk
video-ID. Frontend bygger iframe-URL-en fra den validerte ID-en.

- Formatet er 9:16-portrett.
- Ingen Vimeo-ressurser lastes før brukeren starter videoen.
- Embed-URL-en bruker `dnt=1` og `autoplay=1`.
- Posterbildet kommer fra Drupals fil-proxy, ikke fra Vimeo. Rekkefølge: redaktørens preview-bilde
  (`field_video_preview_image`), deretter media-thumbnailen, deretter gradient-placeholder.
- Preview-bildet er dekorativt (`alt=""`). Redaktører bør laste opp 9:16, minst 1080 × 1920. Andre
  formater beskjæres midtstilt.
- Et preview-bilde som er satt, men ikke kan brukes, gir fallback og én warn med `blockId`.
- YouTube støttes ikke.
- Personvernsvurderingen for denne løsningen ble godkjent 14. oktober 2026.

### Sikkerhet og personvern

- API-nøkkelen leses bare i server-only kode og sendes i `api-key`-headeren.
- API-responser starter som `unknown` og valideres med Zod `safeParse()`.
- Klienten krever HTTPS, bruker fem sekunders standard-timeout og avviser redirects.
- `links.next` må beholde origin og forventet path.
- HTML saniteres før rendering.
- URL-er valideres mot tillatte protokoller og hosts.
- Logger inneholder ikke API-nøkkel, rå payload, HTML, valgte svar eller komplette URL-er.
- Umami-eventet «Valg - Enklere vei til jobb» og server-traces mot Drupal inneholder UUID-ene til
  valgte svar. Det er greit fordi valgene er faste taxonomy-termer uten fritekst eller
  personopplysninger.

🔴 Rød sone: Endringer i URL-validering, Drupal-filter, HTML-sanitering, API-nøkkel eller
host-tillatelser må gjennomgås grundig.

## Logging og overvåking

Hvert kall til Shared Content går gjennom `instrument()` i `drupalClient.server.ts` og gir to
Prometheus-metrikker med `operation` (for eksempel `collection`, `article`, `webform`):

- `shared_content_requests_total` med `result`: `success` eller feiltypen fra
  `sharedContentResult.ts`, blant annet `timeout`, `network`, `http` og `invalid-contract`
- `shared_content_request_duration_seconds`, responstid inkludert parsing

Feil logges i to lag med `appLogger`:

- `liveSharedContentSource.server.ts` logger `warn` «Shared Content-kall feilet» med `operation`,
  `errorType`, HTTP-status og stier til kontraktfeil.
- Rutene logger `error` når brukeren får en feilside, med `errorType`.

Ukjente blokktyper, videoer som ikke støttes og avvik i `meta.count` logges som `warn` uten at
brukeren får feil.

Uventede feil som fanges av `error.tsx`, sendes til Nais APM med `captureException`. Nais APM
måler i tillegg sidelasting, navigasjon og fetch i nettleseren. Serverkall til Drupal får traces
gjennom OpenTelemetry (`src/instrumentation.ts`).

Vi har ingen egne alerts for featuren. Følg med manuelt i Grafana på `shared_content_requests_total`
fordelt på `result` og `shared_content_request_duration_seconds` per `operation`, og søk i loggene
etter «Shared Content-kall feilet».

## Drupal JSON:API-kontrakt

Drupal returnerer en ressursgraf:

- hovedressursen ligger i `data`
- attributter ligger i `attributes`
- relasjoner ligger i `relationships`
- komplette relaterte ressurser ligger i `included`

Ressurser slås opp med kombinasjonen `type` og `id`. Rekkefølgen skal alltid leses fra relasjonen,
ikke fra plasseringen i `included`.

Viktige endepunkter:

```text
GET /jsonapi/node/shared_content
GET /jsonapi/node/shared_content/{uuid}
GET /jsonapi/taxonomy_term/shared_content_age
GET /jsonapi/taxonomy_term/shared_content_experience
GET /jsonapi/taxonomy_term/situations
```

Artikkelkallet inkluderer bare relasjonene UI-et trenger, blant annet Paragraphs, accordion-
elementer, bilder, videomedia, preview-bilde og thumbnail. Samlinger og artikler bruker `no-store`. Taxonomy
revalideres hver time.

## Konfigurasjon

| Variabel | Bruk |
|---|---|
| `SHARED_CONTENT_SOURCE` | Velger `mock` eller `live` |
| `SHARED_CONTENT_API_URL` | HTTPS-origin til Shared Content |
| `SHARED_CONTENT_API_KEY` | Server-side API-nøkkel |
| `SHARED_CONTENT_GOALS_PARENT_ID` | Parent-UUID for mål i `situations` |
| `JOB_QUIZ_ARTICLE_ID` | Valgfri UUID til jobbquiz-artikkelen |
| `SHARED_CONTENT_TIMEOUT_MS` | Valgfri timeout, maksimalt 30 sekunder |

Dev og prod er konfigurert i `.nais/dev.yml` og `.nais/prod.yml` med live-kilden,
`https://cms.karriereveiledning.no/`, mål-parent-UUID-en, jobbquiz-artikkelens UUID og prod-hostene
i `shared_content_hosts`. Dev bruker produksjonsinnhold fordi staging ikke vedlikeholdes i takt
med prod. Klienten gjør bare GET-kall. Dev-secreten må derfor også ha en API-nøkkel som gir
tilgang til produksjons-API-et.

Funksjonen har ikke featureflagg. Ved behov for rollback brukes en tidligere release.

Secreten må finnes i `prod-gcp` for `teampam` og inneholde nøkkelen
`SHARED_CONTENT_API_KEY`. Nais injiserer secreten `enklere-vei-til-jobb`; secret-navnet alene
oppretter ikke miljøvariabelen hvis nøkkelen har et annet navn. Ikke legg secret-verdien i Git.
`SHARED_CONTENT_ONBOARDING_ARTICLE_ID` brukes ikke lenger og skal ikke konfigureres.

## Kjør lokalt

Mock-kilden krever ingen Shared Content-konfigurasjon:

```bash
pnpm dev
```

Åpne `http://localhost:3003/ung/enklere-vei-til-jobb`.

For å bruke Shared Content setter du `SHARED_CONTENT_SOURCE=live` og de nødvendige
`SHARED_CONTENT_*`-variablene i miljøet før appen startes.

## Kontroller Shared Content med probe-scriptet

`scripts/probe-shared-content.ts` er et manuelt diagnoseverktøy mot et ekte Shared Content-miljø.
Appen trenger ikke scriptet for å kjøre, bygge eller deploye. Det skal heller ikke brukes som
health check eller erstatning for automatiserte tester.

Bruk scriptet når:

- et nytt miljø kobles til
- taxonomy, artikkelfelter eller relasjoner er endret
- onboarding-valg eller filtrering gir uventede resultater
- du vil skille API-, tilgangs- og innholdsfeil fra feil i UI-et

### Konfigurer lokalt

Legg verdiene i `.env.local`, som er ignorert av Git:

```dotenv
SHARED_CONTENT_API_KEY=<api-nøkkel>
SHARED_CONTENT_GOALS_PARENT_ID=<uuid-til-jobbsøk-for-unge>

# Valgfri. Staging brukes som standard.
SHARED_CONTENT_API_URL=https://cms.staging.karriereveiledning.no

# Valgfri. Aktiverer kontroll av én artikkel med full include.
SHARED_CONTENT_PROBE_ARTICLE_ID=<artikkel-uuid>
```

Probe-scriptet bruker staging hvis `SHARED_CONTENT_API_URL` mangler. For en prod-probe må du
eksplisitt sette `SHARED_CONTENT_API_URL=https://cms.karriereveiledning.no/`.

API-nøkkelen skal hentes fra godkjent secret-kilde. Ikke skriv den i terminalkommandoen, logger,
dokumentasjon eller commit-historikk.

Kjør:

```bash
pnpm probe:shared-content
```

Bruk package-scriptet, ikke `tsx scripts/probe-shared-content.ts` direkte. Scriptet importerer
server-only-kode, og package-scriptet setter `NODE_OPTIONS=--conditions=react-server` slik at disse
importene fungerer utenfor Next.js.

### Dette kontrollerer scriptet

1. `.env.local` lastes. Manglende `SHARED_CONTENT_API_URL` får staging som standard.
2. Den samme server-only-klienten som appen bruker, validerer URL, API-nøkkel, timeout og
   `SHARED_CONTENT_GOALS_PARENT_ID`.
3. De tre taxonomy-vokabularene hentes. `situations` avgrenses med parent-UUID-en.
4. En ufiltrert artikkelsamling sammenlignes med en samling filtrert på første aldersterm.
5. Hvis `SHARED_CONTENT_PROBE_ARTICLE_ID` er satt, hentes artikkelen med samme `include` som appen.
6. Den lokale veiviserstrukturen kombineres med live taxonomy gjennom
   `buildOnboardingModule()`.

Artikkelkontrollen skriver bare ressurstype, ID, feltnavn, relasjonsnavn og antall inkluderte
ressurser. Den skriver ikke artikkeltekst, HTML eller API-nøkkel. Taxonomy-kontrollen skriver
termnavn, UUID og vekt fordi dette er data utvikleren skal kontrollere.

Scriptet bruker produksjonskoden for transport, paginering, Zod-validering og filterbygging. Det
oppdager derfor kontraktbrudd som en separat `curl`-kommando kan overse. Ulempen er at kjøringen
gjør flere ekte API-kall mot det valgte miljøet.

Exit-kode `0` betyr at alle aktiverte kontroller passerte. Exit-kode `1` betyr manglende eller
ugyldig konfigurasjon, transportfeil, kontraktfeil eller at en kontroll ikke kunne fullføres.
Les den første konkrete feilmeldingen over sluttsammendraget.

## Mappestruktur

```text
enklere-vei-til-jobb/
├── domain/            # Domenetyper, URL-koding og validering
├── server/            # Loadere, valg av datakilde, config, HTML-sanitering og URL-sjekk
│   ├── drupal/        # JSON:API-klient, Zod-kontrakter og adaptere
│   ├── local/         # Lokal onboarding-struktur
│   └── mock/          # Lokal datakilde for utvikling og tester
├── ui/                # Veiviser, resultater, artikler og quizer
└── README.md
```

## Videreutvikling

Spørsmåls-ID-er er del av URL-kontrakten. Ved endringer i veiviseren må
`onboardingDefinition.ts`, filterdimensjonene og URL-testene oppdateres sammen.

En ny artikkelblokk krever Zod-kontrakt i `server/drupal/jsonApi.ts`, domenetype i
`domain/article.ts`, mapping i `articleMapper.server.ts`, rendering i `ArticleContent.tsx` og
tilhørende tester.

Endringer i artikkelquizen må dekke parseren i `webformQuiz.server.ts`, domenet og komponentene i
`ui/ArticleQuiz/`. Behold støtte for flate quizer så lenge Shared Content publiserer dem.

## Gjenstående arbeid

Redaksjonell og operativ oppfølging:

- bekreft språkstrategi og norske taxonomy-etiketter
- avklar rate limit, retry-policy og driftsgrenser
- kontroller om ingress-, referrer- eller analyseverktøy lagrer resultat-URL-en
- gjennomfør smoke-test

Mulige forbedringer etter første iterasjon:

- vise `meta.count` i UI-et hvis produktet trenger treffantall
- hente flere deler av veiviserstrukturen fra API-et hvis redaktørstyring blir et krav
- støtte flere Paragraph- eller Webform-typer når API-kontrakten er avklart

## Verifisering

```bash
pnpm test src/features/ung/enklere-vei-til-jobb
pnpm compileTS
pnpm lint
pnpm build
```

Ved endringer i flyten bør den også testes med tastatur, mobilbredde, desktop, 200 % zoom, delt
resultat-URL og direkte artikkelbesøk uten veiviservalg.

## Ekstern referanse

[utdanningno/kvno-shared-content-example](https://github.com/utdanningno/kvno-shared-content-example)
viser grunnleggende bruk av Shared Content og Drupal JSON:API. Repoet er et lærings- og
kontraktseksempel, ikke en produksjonsklient.
