# Plassering uten å flytte søkeinnhold

## Felles kontrakt

- Ingen reserverte scenehøyder, ekstra padding/margin, spacere eller kontrollrad. Samme søkekort og treffposisjon med featuren av og på.
- Dekorlaget er absolutt posisjonert, `aria-hidden`, uten pekertreff. Ved bruk av img: tom alt. Ingen fokusbare dekorative elementer.
- Behold tekst, treffantall, filter, lagring, input og eksisterende fokusmarkeringer urørt. Søkefeltets nedtrekksliste skal alltid vinne over pynten.
- Delkomponenter eier ankrene. Bruk refs/wrappere dere kontrollerer, ikke skjøre DOM-søk i Aksel-internals.
- Pynt kan berøre en dekorativ kant, men må ha klaring til tekst, klikkflate og fokusmarkering. Hold normalt minst 8 CSS-px til beskyttede flater.
- Ingen global `overflow: hidden` som klipper dropdown eller fokus. Lokal klipping av nisse bak en kant er greit.
- Ingen horisontal scrolling. Hvis pynten ikke passer: kompakt variant, så skjul. Ikke flytt innholdet.

## Ankertyper

| Anker | Desktop | Mobil |
|---|---|---|
| input-end | Kort motiv over høyre del av inputrammen. Bunn på øvre ramme, klar av label og Lagre søk. | Flytt normalt til søkekortets øvre kant i ledig midtfelt. |
| card-top-end | Motiv på øvre ytterkant av grønt søkekort, mot høyre, over eventuell Lagre søk. | Ledig område mellom logo og meny, over kortet, kun hvis geometri tillater det. |
| card-bottom-end | Lite motiv ved nedre høyre ytterhjørne. Gavepapir kan ligge innenfor tomt hjørne; andre props står utenfor i eksisterende luft. | Bare hjørnet dersom det er ledig. Kortvariant/skjul hvis filter eller neste seksjon kommer for nær. |
| ladder-corridor | Se STIGESCENEN.md. Bruk virkelig ledig korridor til høyre for input og over resultatområdet. | Ingen full stige. Kort statisk lyslenke og nissehode på trygg ytterkant. |

## Geometri

Bruk `getBoundingClientRect()` for kort/input/resultatanker og beskyttede elementer. Konverter til dekorrotens koordinater med forskjellen mellom rectene. Skrollverdier må ikke blandes med viewport-koordinater. Roten følger samme sideinnhold; bruk ikke position: fixed.

Observer størrelsesendringer, fontinnlasting og relevante stateendringer (chips, feil, reflow). Beregn på nytt etter layout, ikke hver frame. Avbryt aktiv bevegelse ved resize, scrolling som gjør banen utrygg, eller åpnet autocomplete; vis trygg sluttvariant eller skjul. Rydd opp observers og animasjoner ved unmount.

Startstørrelser i dagsfilene er grenser, ikke et påbud. Mål faktiske renderte dekorgrenser og hele banens korridor mot beskyttede rektangler. Ikke test bare start- og sluttpunkt.

## Mobil og zoom

Se mobilinstruksen per dag. Sett sammen færre delassets, ikke en miniatyr av et helt teater. Prøv 320/393/768 px, 200 % tekst og reflow tilsvarende 400 % zoom. Dersom det ikke finnes ledig areal, er ingen pynt det korrekte resultatet. Ingen viktig informasjon går tapt.
