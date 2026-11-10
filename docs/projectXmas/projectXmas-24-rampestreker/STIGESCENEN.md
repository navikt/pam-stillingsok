# 6. desember – Nattarbeid med stige

## Historien

Nissen klatrer opp fra kanten over resultatområdet, fester en liten lyslenke ved søkefeltet, napper i ledningen og får den siste pæren til å virke. Til slutt ser han fornøyd ut over kanten. Dette er den eneste dagen med helkroppsbevegelse.

## Assets

- `assets/new/straight-ladder.svg`: rett stige, 64 × 240 viewBox. Ikke bruk den gamle gardintrappen som en lang skrå veggstige.
- `assets/new/elf-climb-a.svg` og `elf-climb-b.svg`: to bakfra-poser som referanse. Synkroniser hånd/fot mot trinn; unngå at en stiv stående figur bare glir opp.
- `assets/new/light-string.svg`: seks pærer, hver med data-part=bulb, og wire. ID-er må prefikses ved inline gjenbruk.
- `assets/source/characters/elf-reach.svg`: valgfri feste-pose på toppen.
- `assets/pilot/elf-peek.svg`: sluttpose.

## Geometri – basert på den røde streken i referansebildet

Toppen ligger like utenfor søkefeltets høyre kant. Foten ligger på den øvre kanten av resultatområdet, videre mot høyre. Stigen heller innover mot feltet. Den skal ikke gå inn i sorteringskontrollen, filter, treffantall, input eller Lagre søk.

Finn topAnchor og bottomAnchor fra komponentrefs. Stigehøyden er avstanden mellom dem. Rotasjonen følger vektoren fra fot til topp; skaler stigen langs lengden. Kontroller hele stigens bredde pluss nissen og 8 px klaring. Bruk lokal wrapper/CSS Modules og Web Animations API for beregnede transforms; ikke inline React style-objekter.

Lyslenken er kort (ca. 110–150 px), henger grunt og festes i ledig område ved toppen av feltet. Ikke strekk den over hele labelen eller langs hele inputfeltet. Hvis dette området ikke er ledig, flytt både sluttfigur og lenke til søkekortets øvre ytterkant; utelat klatringen hvis banen ikke kan følge med dit trygt.

## Tidslinje – maks 4,8 sekunder totalt

| Tid | Handling |
|---|---|
| 0–0,3 s | Stigen er synlig. Nissen står med hendene på nederste trygge trinn. Ingen innflyging. |
| 0,3–2,1 s | Nissen tar fire tydelige trinn opp. Veksle klatrepose per steg; liten pause når foten lander. Hender og føtter følger trinnene. |
| 2,1–2,8 s | Nissen fester den korte lenken. Vis wire og pærer fra festepunktet utover. Bruk rekke-pose dersom tilgjengelig; ellers kort pause før bytte til hode. |
| 2,8–4,8 s | Pærene gjør én langsom, myk dimming og opplysning. Én pære tenner litt senere. Ingen helsvart av/på-blinking. |
| Etter 4,8 s | Alt er helt stille. Lys på jevnt nivå. Hode ved kanten. Stigen kan stå igjen dersom trygg; ellers fjernes den. |

Spill maks én gang per dato per nettleserøkt, først når både start og slutt er synlige og plass er verifisert. Ved lagringsfeil skal siden fungere uten kast; en komponentlokal sperre hindrer replay på rerender. Ingen lyd. Ingen loop eller konstant blinking. Skip replay ved tilbakeknapp/remount når øktmarkør allerede er satt.

## Fallback

- Mobil, reduced motion, utrygg korridor, delvis synlig bane, åpnet autocomplete, avbrutt sekvens: vis statisk hode og jevnt lys på et trygt anker, eller skjul.
- Endring til reduced motion under avspilling avslutter umiddelbart i statisk tilstand.
- Lenke og figurer er dekorative. Ingen nye produktknapper for animasjon; bruk eksisterende avvalg for julepynt.
- Demoens Spill eksempel-knapp er kun for utvikling og skal ikke kopieres til produktet.

## Detaljen som gjør dette troverdig

Stigen må faktisk lande på de to kantene. Føttene må lande på trinn, og hendene må gripe en stigevange eller et trinn. Bedre å vise sluttbildet enn å la figuren flyte opp en tilfeldig diagonal. Demoen viser timing og omtrentlige posisjoner; siste kontaktjustering må gjøres i ekte layout.
