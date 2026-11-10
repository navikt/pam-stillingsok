# Oppgave: Forenkle eksisterende projectXmas

Les eksisterende implementasjon og repoets instruksjoner først. Gjør endringen lokalt. Bruk eksisterende assets og filene i denne pilotmappen. Ikke bygg en ny søkeside.

## Problem og mål

Dagens feature har en egen scene med stor høyde, bildetekst og avspillingsknapper som dytter søketreff ned. Fjern dette sceneområdet og gjenopprett søkekortets opprinnelige avstander. Nissen skal være små rampestreker knyttet til eksisterende kanter. Siden skal ha identisk layout med featuren av og på.

Denne instruksen overstyrer tidligere krav om sceneområde, minimumshøyde, lang tidslinje og avspillingsrad. Implementer bare disse tre pilotvariantene nå. Behold tidligere 24 scener som inaktivt materiale; ikke slett originalassets eller aktiver gamle scener automatisk som fallback.

## Pilotvarianter

| ID | Handling | Desktop | Mobil |
| --- | --- | --- | --- |
| cookies | Halvspist pepperkake og små smuler. Ingen animasjon. | Langs øvre kant av søkekortet, i ledig område mot høyre. | Et kort spor på øvre kant av kortet, mellom logo og meny dersom det er plass. |
| wrap | Lite diagonalt gavepapir med sløyfe. Ingen animasjon. | Nederste høyre hjørne av søkekortet, omtrent 54 px. | Samme hjørne, omtrent 38 px. |
| peek | Hode/lue og hender titter over kanten. | Over høyre ende av inputrammen, uten å dekke label, lagreknapp eller input. Omtrent 34 × 40 px. | Midt over søkekortets øvre kant, i ledig område mellom logo og meny. Ikke press figuren inn ved inputlabelen. |

Tallene er startverdier, ikke krav som skal overstyre faktisk layout. Referansene i previews viser plassering. Cookies bruker crumb-trail.svg og cookie-bitten.svg, wrap bruker wrapped-corner.svg, peek bruker elf-peek.svg.

## Layout og integrasjon

- Ingen ny høyde, padding, margin, spacer, gridrad eller aspect-ratio for pynten. Resultatliste, treffantall og søkekort skal beholde posisjonen.
- Bruk eksisterende komponenter og komponentstyrte ankere/refs. En egnet eksisterende wrapper kan få position: relative, dekor får position: absolute. Unngå hardkodede koordinater relativt til viewport og globale querySelector-søk etter Aksel-internals.
- Dekorlaget skal ha pointer-events: none og aria-hidden=true. SVG som brukes via img får tom alt. Ingen tabindex. Ingen titler eller beskrivelser skal annonseres for dekorasjon.
- Pynt må ikke dekke tekst, label, fokusmarkering, input, klikkflater eller meny. Autocomplete og popovers skal ligge over pynten. Ikke løs clipping ved å endre overflow på store deler av siden.
- Sjekk ledig plass ved responsiv layout og endret tekststørrelse. Skjul dekorasjonen dersom det ikke finnes trygg plass. Ikke krymp søk, tekst eller knapper for å få plass.
- Bruk enkle CSS-ankere først. Hvis kollisjonssjekk trengs: mål relevante refs ved størrelse-/layoutendringer med ResizeObserver, rydd opp og unngå måling per animasjonsframe. Endret font/reflow må håndteres. Ikke lag en observer-loop som stadig skjuler og viser samme pynt.
- Kopier aldri hele søkekortet fra skissene. De er forenklede designreferanser, ikke fungerende Aksel-komponenter.

## Bevegelse og kontroll

- Cookies og wrap er helt statiske. Peek fungerer også statisk.
- Eventuell peek-bevegelse: ett diskret løft på ca. 6 px over ca. 1 sekund, så helt i ro. Ingen loop, hopping, skalering eller vandring. Klipp lokalt slik at skjult del ikke ligger over input.
- Ved prefers-reduced-motion: vis endelig statisk tilstand direkte. Stopp eventuell pågående bevegelse om preferansen endres.
- Fjern gammel bildetekst, Spill av og den store kontrollraden. Kontroller rundt forhåndsvisningen er kun demonstrasjonsverktøy og skal ikke inn i produktet.
- Behold en tilgjengelig mulighet til å slå av julepynten via en passende eksisterende meny/innstilling. Bruk Aksel der det passer. Ikke skap en ny stor innstillingsblokk ved søket. Respekter eventuell eksisterende lagret preferanse.
- Ikke endre søkeverdi, fokus, filtrering, treff eller navigasjon som del av rampestreken.

## Avgrensning og kode

- Eksponer de tre variantene i eksisterende dev-/Storybook-oppsett for vurdering. Hold dem bak featureflag. Ikke publiser alle 24 dager eller endre dato-/tidssonelogikken uten behov. Eksisterende desember-/årsgrense og avvalg skal respekteres. Ingen gamle scener som automatisk fallback i denne piloten.
- TypeScript med strenge typer, type fremfor interface, presise unions, readonly der relevant, ingen any. Alle if/else bruker krøllparenteser. Bruk CSS Modules, ingen inline React styles eller CSS-in-JS. Ingen nye avhengigheter for dette.
- Bruk eksterne SVG-bilder for statisk dekor hvis det passer eksisterende oppsett. Ved inline SVG: gi mask/clipPath/title unike ID-er per instans.
- Bare valgt variant skal lastes/renderes. Ikke last alle gamle animasjoner for denne piloten. Unngå memoisering uten målt behov; isoler eventuell animasjonskode hvis den ellers øker søkesidens bundle unødvendig.

## Akseptanse og verifisering

1. Sammenlign feature av/på for hver variant ved 320, 393, 768 og 1280 px. Mål søkekortets høyde og toppen av treffområdet: samme verdier, med maks 1 px avrundingsavvik. Ingen horisontal overflow.
2. Verifiser lang label, mange valgte søkechips, tekstzoom/reflow og åpen autocomplete. Dekor skjules hvis den ikke får trygg plass. Viktig innhold skal forbli synlig.
3. Vitest + Testing Library: minst én test som dokumenterer tilgjengelig atferd. Finn søkefeltet med eksisterende tilgjengelig rolle/navn, skriv med tastatur og verifiser uendret søkeatferd med dekor aktivert. Dekor legger ikke til tabbstopp. Test også av/på-kontrollens rolle og tastaturbetjening hvis den endres.
4. Verifiser reduced motion, lagret avvalg og featureflag av. Test layout i repoets eksisterende nettlesertestoppsett; jsdom kan ikke bevise visuell kollisjonsfrihet.
5. Vis skjermbilder av alle tre piloter på desktop og mobil før utvidelse til resten av desember.

Oppsummer endringene, hvilke tester som faktisk ble kjørt, og eventuelle gjenværende begrensninger. Ikke kall dette ferdig produksjonsklart uten integrasjonstest i den virkelige siden.
