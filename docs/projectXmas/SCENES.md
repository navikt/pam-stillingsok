# projectXmas – 24 nissestreker

Dette er produksjonsbeskrivelsen for 1.–24. desember 2026. Hver scene varer 4,8 sekunder og ender i et rolig, men forståelig stillbilde. De sju kakeslagene er et valgt utvalg for denne kalenderen, ikke en påstand om én fasit for alle familier.

## Les før implementering

- Følg `IMPLEMENTATION.md` for layout, styring, tilgjengelighet og tester.
- `scenes.json` inneholder samme tidslinjer og eksakte sluttposisjoner. `assets.json` knytter asset-ID til fil og navngitte SVG-grupper.
- Alle posisjoner er lokale scenekoordinater. Desktop: 420 × 128. Mobil: 288 × 88. X/Y angir assetets bunnanker, ikke øvre venstre hjørne.
- Karakterenes bunnanker er (160, 448) i viewBox 320 × 480. Rekvisitter bruker nederste midtpunkt i sin viewBox. Høyde er renderhøyde for hele viewBox.
- `finalActors` er rekkefølgen bakfra og frem. Tidslinjen kan endre tegnerekkefølge for et grep eller en maske, men skal ende som oppgitt.
- `storyboards/day-XX.svg` er stillbilder av sluttkomposisjonen. Løsne hender, hode og rekvisitter til egne grupper der beatene krever det.
- Sluttbildet brukes direkte ved redusert bevegelse, ved stopp og når dagens animasjon allerede er vist.

## Kalenderoversikt

| Dato | Scene | Liten replikk |
|---|---|---|
| 1. desember | Første arbeidsdag | Han hadde visst egen nøkkel. |
| 2. desember | En meter jul, takk | Julelenke: 1. Nisse: 0. |
| 3. desember | Planen er under kontroll | Bare en liten liste. |
| 4. desember | Pepperkaken stikker av | Den første søkeren til kakeboksen. |
| 5. desember | Krumkake med lydtest | Hallooo? Er det noen kaker her? |
| 6. desember | Sirupsnippens fire retninger | Oppskriften sa: snu én gang. |
| 7. desember | Kakearkitekten | Bærekraftig. Helt til noen smaker. |
| 8. desember | Fattigmann, rik på mel | Oppskriften nevnte ikke skjegg. |
| 9. desember | Den strenge kakekontrollen | Smaken skal vurderes nøye. |
| 10. desember | Smultring på hjul | Bakverk med fremdrift. |
| 11. desember | Sju slag. Én kontrollør. | Kvalitetskontrollen tok litt av. |
| 12. desember | Julehandelen er i gang | Han skulle bare ha én ting. |
| 13. desember | Lucia med serveringsbrett | Lysende innsats. Litt skeiv servering. |
| 14. desember | Handlelista har egen handleliste | Planleggingen er ferdig. Snart. |
| 15. desember | Den eneste ledige vogna | Vogna var større på bildet. |
| 16. desember | Gaven pakket seg selv | Til: nissen. Fra: nissen. |
| 17. desember | Teipen vil også være med | Slipper aldri taket. |
| 18. desember | Pakkepost i motbakke | Alt under kontroll. Nesten. |
| 19. desember | Treet var mindre ute | Det så mindre ut i skogen. |
| 20. desember | Stjerna fant toppen | Stjerna fant riktig topp. |
| 21. desember | Julevask med glittergaranti | Nå er det rent. Der borte. |
| 22. desember | Årets familiebilde | Alle kom med. Nesten. |
| 23. desember | Lille julaften: skjea er borte | Den lå på et veldig lurt sted. |
| 24. desember | Endelig julefred | Kaputt. Glad. Sammen. |

## 01. desember – Første arbeidsdag

Nissen har flyttet inn i en liten dør med en altfor stor kasse julepynt.

**Replikk / tilgjengelig tekst:** «Han hadde visst egen nøkkel.»

**Assets:** `assets/props/crate.svg`, `assets/characters/elf-front.svg`, `assets/characters/elf-pull.svg`, `assets/characters/elf-wave.svg`, `assets/props/tiny-door.svg`

### Desktop – tidslinje

- **0–0.8 s:** Start med nissen skjult bak en maske som følger døråpningen. Kassen står 16 px til høyre for sin sluttplass.
- **0.8–2.2 s:** La nissen titte ut 12 px fra døren. Flytt så hele figuren 14 px mot sluttplassen; bytt til frontpositur først når kroppen er synlig.
- **2.2–3.7 s:** Han prøver å dra kassen 16 px til venstre. Kassen flytter bare 4 px, mens nissen lener seg 6 grader frem. Stopp og bytt til vinkepositur.
- **3.7–4.8 s:** Kassen glir de siste 12 px på plass. Nissen vinker én gang med høyre arm, og alt stopper.

### Mobil – egen koreografi

- **0–0.6 s:** Vis dør, kasse og toppen av lua.
- **0.6–1.8 s:** Nissen løftes 12 px ut av dørmasken.
- **1.8–3.5 s:** Kassen vipper 6 grader og lander; nissen ser rett frem.
- **3.5–4.8 s:** Én kort vinkebevegelse, så finalActors.

### Sluttbilde / redusert bevegelse

Nissen har flyttet inn i en liten dør med en altfor stor kasse julepynt.

Se `storyboards/day-01.svg` (desktop) og `storyboards/mobile-01.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Han hadde visst egen nøkkel.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 02. desember – En meter jul, takk

Nissen har dratt en julelenke rundt seg selv og står med et lys på lua.

**Replikk / tilgjengelig tekst:** «Julelenke: 1. Nisse: 0.»

**Assets:** `assets/characters/elf-front.svg`, `assets/characters/elf-pull.svg`, `assets/props/garland.svg`

### Desktop – tidslinje

- **0–0.8 s:** Nissen står 16 px til venstre for sluttplassen og holder lenkas venstre ende i near-hand. Den andre enden ligger 32 px til høyre.
- **0.8–2.2 s:** Han tar to korte steg, totalt 16 px mot høyre. Hold grepet låst til hånden og la ledningen følge en rolig kurve.
- **2.2–3.7 s:** Lenka følger etter litt for ivrig. Legg én dekorativ bue foran magen og la én pære ende ved lua. Kroppen roteres -8 og tilbake til 0 grader.
- **3.7–4.8 s:** Slipp grepet. Bruk garland som rolig bue foran kroppen på sluttplassen; alle lys er jevnt tent.

### Mobil – egen koreografi

- **0–0.6 s:** Nissen holder en kort lenke.
- **0.6–1.8 s:** Lenkas ender trekkes 8 px nærmere hverandre.
- **1.8–3.5 s:** Buen legger seg foran magen; én pære kommer ved lua.
- **3.5–4.8 s:** Nissen nikker én gang. Ingen videre blinking eller bevegelse.

### Sluttbilde / redusert bevegelse

Nissen har dratt en julelenke rundt seg selv og står med et lys på lua.

Se `storyboards/day-02.svg` (desktop) og `storyboards/mobile-02.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Julelenke: 1. Nisse: 0.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 03. desember – Planen er under kontroll

En huskeliste ruller ut til nissens føtter mens blyanten er klar til en svært optimistisk avkrysning.

**Replikk / tilgjengelig tekst:** «Bare en liten liste.»

**Assets:** `assets/props/checklist.svg`, `assets/characters/elf-front.svg`, `assets/props/pencil.svg`

### Desktop – tidslinje

- **0–0.8 s:** Vis listen som en kort lapp: maskert høyde 22 px. Nissen løfter blyanten mot første rute.
- **0.8–2.2 s:** Øk maskens høyde til 78 px, forankret i listens topp. Listen bølger som helhet bare 3 grader.
- **2.2–3.7 s:** Blyanten følger nedover 25 px. Nissen følger med hodet, og må ta et lite steg bakover på 6 px.
- **3.7–4.8 s:** Blyanten stopper over første tomme rute. Listen ligger helt utrullet; nissen har ikke krysset av noe.

### Mobil – egen koreografi

- **0–0.6 s:** Kort liste og blyant klare.
- **0.6–1.8 s:** Avslør listen fra topp til bunn over 1,2 sekunder.
- **1.8–3.5 s:** Blyanten synker 12 px mens nissen heller hodet.
- **3.5–4.8 s:** Sluttbilde med urørt første rute.

### Sluttbilde / redusert bevegelse

En huskeliste ruller ut til nissens føtter mens blyanten er klar til en svært optimistisk avkrysning.

Se `storyboards/day-03.svg` (desktop) og `storyboards/mobile-03.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Bare en liten liste.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 04. desember – Pepperkaken stikker av

En pepperkakemann har rømt fra bakebordet og står seirende ved siden av kjevla.

**Replikk / tilgjengelig tekst:** «Den første søkeren til kakeboksen.»

**Assets:** `assets/props/cookie-pepperkake.svg`, `assets/props/dough.svg`, `assets/characters/elf-bake.svg`, `assets/characters/elf-front.svg`, `assets/props/rolling-pin.svg`, `assets/props/table.svg`, `assets/props/tray.svg`

### Desktop – tidslinje

- **0–0.8 s:** Pepperkaken ligger på deigen, midt på bordet. Nissen holder kjevla vannrett ved near-hand.
- **0.8–2.2 s:** Kjevla rulles 10 px frem og tilbake to ganger. Pepperkakemannen vippes opp fra 90 til 0 grader.
- **2.2–3.7 s:** Kaken hopper fra bordhøyde til sluttplassen: parabel med 13 px topphøyde. Nissen stopper kjevla og vrir hodet 8 grader etter kaken.
- **3.7–4.8 s:** Kaken vipper 8 grader som en liten hilsen og står stille. Kjevla legges på bordet.

### Mobil – egen koreografi

- **0–0.6 s:** Pepperkaken ligger på brettet.
- **0.6–1.8 s:** Kaken reiser seg med en rotasjon fra 90 til 0 grader.
- **1.8–3.5 s:** Ett hopp på 16 px fra brett til sluttplass.
- **3.5–4.8 s:** Kaken nikker, nissen stopper.

### Sluttbilde / redusert bevegelse

En pepperkakemann har rømt fra bakebordet og står seirende ved siden av kjevla.

Se `storyboards/day-04.svg` (desktop) og `storyboards/mobile-04.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Den første søkeren til kakeboksen.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 05. desember – Krumkake med lydtest

Nissen har oppdaget at krumkaka fungerer som en svært liten ropert.

**Replikk / tilgjengelig tekst:** «Hallooo? Er det noen kaker her?»

**Assets:** `assets/props/cookie-krumkake.svg`, `assets/characters/elf-carry.svg`, `assets/props/table.svg`, `assets/props/tray.svg`

### Desktop – tidslinje

- **0–0.8 s:** Krumkaka ligger på brettet. Nissen står ved siden av.
- **0.8–2.2 s:** Løft krumkaka fra brettet til 5 px foran munnen. Den brede åpningen peker mot høyre, så roter hele rekvisitten 70 grader.
- **2.2–3.7 s:** Nissen lener seg 3 grader frem. Tegn to korte lydstreker uten tekst, som øker fra 2 til 7 px og forsvinner én gang. Ingen lydavspilling.
- **3.7–4.8 s:** Nissen senker roperten 4 px og blir stående med den som i sluttbildet.

### Mobil – egen koreografi

- **0–0.6 s:** Hold krumkaka 6 px under munnen.
- **0.6–1.8 s:** Løft den mot munnen.
- **1.8–3.5 s:** To korte lydstreker én gang.
- **3.5–4.8 s:** Senker 2 px og stopper.

### Sluttbilde / redusert bevegelse

Nissen har oppdaget at krumkaka fungerer som en svært liten ropert.

Se `storyboards/day-05.svg` (desktop) og `storyboards/mobile-05.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Hallooo? Er det noen kaker her?
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 06. desember – Sirupsnippens fire retninger

En sirupsnipp snurrer som et kompass, og nissen mister oversikten over hvilken vei som er opp.

**Replikk / tilgjengelig tekst:** «Oppskriften sa: snu én gang.»

**Assets:** `assets/props/cookie-sirupsnipp.svg`, `assets/characters/elf-bake.svg`, `assets/characters/elf-front.svg`, `assets/props/table.svg`, `assets/props/tray.svg`

### Desktop – tidslinje

- **0–0.8 s:** Kaken er midt på brettet, med ett hjørne rett opp.
- **0.8–2.2 s:** Nissen gir den et lite dytt. Roter kaken 270 grader med jevn bevegelse.
- **2.2–3.7 s:** Kaken tar en ekstra kvart omdreining og stopper med samme orientering som den startet. Nissens hode følger 8 grader etter.
- **3.7–4.8 s:** Nissen peker på samme hjørne som før. Kaken og hodet går til sine slutttransformer.

### Mobil – egen koreografi

- **0–0.6 s:** Nissen peker mot kaken.
- **0.6–1.8 s:** Sirupsnippen dreies én hel runde.
- **1.8–3.5 s:** Hodet heller 6 grader, som om ingenting ble klarere.
- **3.5–4.8 s:** Alt tilbake til sluttstillingen.

### Sluttbilde / redusert bevegelse

En sirupsnipp snurrer som et kompass, og nissen mister oversikten over hvilken vei som er opp.

Se `storyboards/day-06.svg` (desktop) og `storyboards/mobile-06.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Oppskriften sa: snu én gang.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 07. desember – Kakearkitekten

Nissen bygger et ustøtt sandkaketårn; øverste kake blir et lite tak på hodet.

**Replikk / tilgjengelig tekst:** «Bærekraftig. Helt til noen smaker.»

**Assets:** `assets/props/cookie-sandkake.svg`, `assets/characters/elf-front.svg`, `assets/characters/elf-reach.svg`

### Desktop – tidslinje

- **0–0.8 s:** Tre sandkaker står stablet ved x=219, med 17 px mellom bunnpunktene. Nissen strekker seg mot øverste.
- **0.8–2.2 s:** Roter øverste kake -7 og +7 grader rundt kontaktpunktet to ganger. De to nederste står stille.
- **2.2–3.7 s:** Øverste kake hopper i en bue fra tårnet til lua; toppunkt 12 px over begge endepunktene. Ingen kollisjon med scenegrensen.
- **3.7–4.8 s:** Kaken blir liggende på lua ved hat-cookie. Nissen senker armene til frontpositur.

### Mobil – egen koreografi

- **0–0.6 s:** To kaker er stablet ved base.
- **0.6–1.8 s:** Øverste kake vipper to ganger.
- **1.8–3.5 s:** Den flytter seg i en kort bue til lua.
- **3.5–4.8 s:** Nissen står med kakehatt og én kake ved siden av.

### Sluttbilde / redusert bevegelse

Nissen bygger et ustøtt sandkaketårn; øverste kake blir et lite tak på hodet.

Se `storyboards/day-07.svg` (desktop) og `storyboards/mobile-07.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Bærekraftig. Helt til noen smaker.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 08. desember – Fattigmann, rik på mel

Nissen har fått et lite melskjegg etter en overivrig bakeøkt.

**Replikk / tilgjengelig tekst:** «Oppskriften nevnte ikke skjegg.»

**Assets:** `assets/props/cookie-fattigmann.svg`, `assets/characters/elf-bake.svg`, `assets/characters/elf-front.svg`, `assets/props/flour-cloud.svg`, `assets/props/mixing-bowl.svg`, `assets/props/spoon.svg`, `assets/props/table.svg`

### Desktop – tidslinje

- **0–0.8 s:** Bollen er rolig. En fattigmann ligger ved siden av. Start beard usynlig.
- **0.8–2.2 s:** Nissen rører tre små sirkler med hånden eller en skje. Bollen vipper maksimalt 3 grader.
- **2.2–3.7 s:** Én melpuff vokser fra skala 0,3 til 1 over 250 ms og synker til skala 0,45 ved nissens hake. Ingen fullskjermseffekt.
- **3.7–4.8 s:** Bytt puffen til den lille beard-komposisjonen. Nissen stanser og ser fornøyd ut.

### Mobil – egen koreografi

- **0–0.6 s:** Vis nissen og kaken.
- **0.6–1.8 s:** En liten melpuff kommer fra kaken.
- **1.8–3.5 s:** Puffen krymper til et melskjegg ved haka.
- **3.5–4.8 s:** Stillbilde.

### Sluttbilde / redusert bevegelse

Nissen har fått et lite melskjegg etter en overivrig bakeøkt.

Se `storyboards/day-08.svg` (desktop) og `storyboards/mobile-08.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Oppskriften nevnte ikke skjegg.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 09. desember – Den strenge kakekontrollen

En berlinerkrans brukes som monokkel under svært alvorlig kvalitetskontroll.

**Replikk / tilgjengelig tekst:** «Smaken skal vurderes nøye.»

**Assets:** `assets/props/cookie-berlinerkrans.svg`, `assets/characters/elf-front.svg`, `assets/props/tray.svg`

### Desktop – tidslinje

- **0–0.8 s:** Kaken ligger på brettet. Nissen er frontvendt.
- **0.8–2.2 s:** Flytt kaken mot høyre øye på skjermen og skaler fra 25 til 17 px høyde.
- **2.2–3.7 s:** Nissen heller hodet 5 grader først én vei, så motsatt. La kaken følge hodet via felles forelder.
- **3.7–4.8 s:** Hodet rettes opp. Kaken blir foran øyet; ingen bit forsvinner.

### Mobil – egen koreografi

- **0–0.6 s:** Kaken begynner ved hånden.
- **0.6–1.8 s:** Den løftes foran øyet.
- **1.8–3.5 s:** Hodet heller 4 grader og retter seg.
- **3.5–4.8 s:** Monokkelen blir på plass.

### Sluttbilde / redusert bevegelse

En berlinerkrans brukes som monokkel under svært alvorlig kvalitetskontroll.

Se `storyboards/day-09.svg` (desktop) og `storyboards/mobile-09.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Smaken skal vurderes nøye.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 10. desember – Smultring på hjul

En smultring har rullet inn i skoen til nissen og parkerer der.

**Replikk / tilgjengelig tekst:** «Bakverk med fremdrift.»

**Assets:** `assets/props/cookie-smultring.svg`, `assets/props/cookie-tin.svg`, `assets/characters/elf-front.svg`

### Desktop – tidslinje

- **0–0.8 s:** Smultringen ligger 46 px til høyre for sluttplassen. Boksen er tom og rolig.
- **0.8–2.2 s:** Rull smultringen 46 px mot venstre. Bruk rotasjon lik tilbakelagt vei delt på hjulradius, ikke tilfeldig antall runder.
- **2.2–3.7 s:** Smultringen treffer skoen; flytt den 3 px tilbake og frem én gang. Nissen løfter foten 3 px, men gir opp.
- **3.7–4.8 s:** Kaken parkerer lent mot skoen i sluttkomposisjonen.

### Mobil – egen koreografi

- **0–0.6 s:** Kaken starter 24 px til høyre.
- **0.6–1.8 s:** Rull den inn mot skoen.
- **1.8–3.5 s:** Et lite tilbakesprett på 2 px.
- **3.5–4.8 s:** Parkert.

### Sluttbilde / redusert bevegelse

En smultring har rullet inn i skoen til nissen og parkerer der.

Se `storyboards/day-10.svg` (desktop) og `storyboards/mobile-10.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Bakverk med fremdrift.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 11. desember – Sju slag. Én kontrollør.

Nissen viser frem en kakeboks som bare inneholder smuler.

**Replikk / tilgjengelig tekst:** «Kvalitetskontrollen tok litt av.»

**Assets:** `assets/props/cookie-tin.svg`, `assets/props/crumbs.svg`, `assets/characters/elf-front.svg`, `assets/props/tin-lid.svg`

### Desktop – tidslinje

- **0–0.8 s:** Lokk dekker boksen. Nissen holder begge hender ved boksen.
- **0.8–2.2 s:** Løft lokket 20 px og legg det ved sin sluttplass med rotasjon 25 grader.
- **2.2–3.7 s:** Avslør bare smuler i boksen. Nissens hode går 4 px ned og opp. Ingen endring i nissens kroppsform.
- **3.7–4.8 s:** Nissen står som om alt er helt normalt. Smulene og lokket blir liggende.

### Mobil – egen koreografi

- **0–0.6 s:** Boksen er foran nissen; innsiden er skjult av en liten maske.
- **0.6–1.8 s:** Åpne masken fra topp til bunn.
- **1.8–3.5 s:** Avslør tre smuler, og la nissen se ned.
- **3.5–4.8 s:** Stillbilde av svært grundig kvalitetskontroll.

### Sluttbilde / redusert bevegelse

Nissen viser frem en kakeboks som bare inneholder smuler.

Se `storyboards/day-11.svg` (desktop) og `storyboards/mobile-11.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Kvalitetskontrollen tok litt av.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 12. desember – Julehandelen er i gang

Nissen balanserer to handleposer og en gave som til slutt havner på hodet.

**Replikk / tilgjengelig tekst:** «Han skulle bare ha én ting.»

**Assets:** `assets/characters/elf-front.svg`, `assets/props/gift.svg`, `assets/props/shopping-bag.svg`

### Desktop – tidslinje

- **0–0.8 s:** Posene står på bakken. Gaven ligger på høyre pose.
- **0.8–2.2 s:** Nissen løfter posene 5 px; de svinger med motsatt fase, maksimalt 7 grader.
- **2.2–3.7 s:** Gaven hopper 13 px opp og lander på lua. Posene faller rolig de 5 px tilbake.
- **3.7–4.8 s:** Nissen står stille med pakken på hodet, begge hender opptatt.

### Mobil – egen koreografi

- **0–0.6 s:** To poser står ved siden av nissen.
- **0.6–1.8 s:** Løft begge 4 px.
- **1.8–3.5 s:** Én pose heller 6 grader; nissen heller motsatt for balanse.
- **3.5–4.8 s:** Begge poser tilbake på bakken. Ingen ekstra gave på mobil.

### Sluttbilde / redusert bevegelse

Nissen balanserer to handleposer og en gave som til slutt havner på hodet.

Se `storyboards/day-12.svg` (desktop) og `storyboards/mobile-12.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Han skulle bare ha én ting.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 13. desember – Lucia med serveringsbrett

Luciakrona har sklidd ned fra lua og landet på brettet sammen med en lussekatt.

**Replikk / tilgjengelig tekst:** «Lysende innsats. Litt skeiv servering.»

**Assets:** `assets/characters/elf-carry.svg`, `assets/props/lucia-crown.svg`, `assets/props/lussekatt.svg`, `assets/props/tray.svg`

### Desktop – tidslinje

- **0–0.8 s:** Krona balanserer på lua, og lussekatt ligger på brettet. Lysene er elektriske og jevnt tent.
- **0.8–2.2 s:** Nissen tar ett kort steg på 12 px; brettet holdes vannrett og lussekatt følger brettet.
- **2.2–3.7 s:** Krona heller 12 grader, glir av lua og følger en bue til brettet. Nissen bøyer armene for å fange den, maksimalt 8 grader.
- **3.7–4.8 s:** Krona står på brettet ved siden av bakverket. Nissen retter ryggen, som om dette var planen.

### Mobil – egen koreografi

- **0–0.6 s:** Krona er 10 px over lua. Nissen holder et kort brett.
- **0.6–1.8 s:** Krona vipper 10 grader.
- **1.8–3.5 s:** Den faller 22 px ned på brettet, uten sprett eller blink.
- **3.5–4.8 s:** Rolig sluttbilde med både krone og lussekatt på brettet.

### Sluttbilde / redusert bevegelse

Luciakrona har sklidd ned fra lua og landet på brettet sammen med en lussekatt.

Se `storyboards/day-13.svg` (desktop) og `storyboards/mobile-13.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Lysende innsats. Litt skeiv servering.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 14. desember – Handlelista har egen handleliste

Nissen finner stadig en ny lapp bak den forrige og ender omringet av tre planer.

**Replikk / tilgjengelig tekst:** «Planleggingen er ferdig. Snart.»

**Assets:** `assets/props/checklist.svg`, `assets/characters/elf-front.svg`, `assets/props/pencil.svg`, `assets/props/sticky-notes.svg`

### Desktop – tidslinje

- **0–0.8 s:** Vis bare hovedlisten. Notatene og blyanten er skjult bak den.
- **0.8–2.2 s:** Trekk to notater ut fra listen med 150 ms mellomrom. Flytt dem til venstre for nissen.
- **2.2–3.7 s:** Blyanten dukker opp til høyre. Nissen vrir hodet mot listen, så mot notatene.
- **3.7–4.8 s:** Nissen løfter én hånd 4 px, gir opp og går til frontstillingen. Alle lapper ligger rolig.

### Mobil – egen koreografi

- **0–0.6 s:** Én liste.
- **0.6–1.8 s:** Ett notat trekkes ut bak den.
- **1.8–3.5 s:** Notatet folder seg til sticky-notes-paret.
- **3.5–4.8 s:** Nissen ser fra listen til lappene og stopper.

### Sluttbilde / redusert bevegelse

Nissen finner stadig en ny lapp bak den forrige og ender omringet av tre planer.

Se `storyboards/day-14.svg` (desktop) og `storyboards/mobile-14.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Planleggingen er ferdig. Snart.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 15. desember – Den eneste ledige vogna

En bitteliten handlevogn er lastet med en uforholdsmessig stor gave.

**Replikk / tilgjengelig tekst:** «Vogna var større på bildet.»

**Assets:** `assets/characters/elf-carry.svg`, `assets/characters/elf-profile-right.svg`, `assets/props/gift.svg`, `assets/props/shopping-cart.svg`

### Desktop – tidslinje

- **0–0.8 s:** Vogn og gave er 16 px til venstre for sluttplassen. Nissen holder håndtaket.
- **0.8–2.2 s:** Dytt vogna 16 px mot høyre. Gaven heller -4 og +4 grader rundt bunnen.
- **2.2–3.7 s:** Vogna stopper. Gaven fortsetter 3 px, tipper 8 grader, men nissen tar den igjen ved å løfte hendene.
- **3.7–4.8 s:** Gaven retter seg. Nissen og vogna står stille med den overdimensjonerte lasten.

### Mobil – egen koreografi

- **0–0.6 s:** Lastet vogn ved nissen.
- **0.6–1.8 s:** Flytt vogna 8 px.
- **1.8–3.5 s:** Gaven heller 7 grader og rettes opp.
- **3.5–4.8 s:** Stillbilde.

### Sluttbilde / redusert bevegelse

En bitteliten handlevogn er lastet med en uforholdsmessig stor gave.

Se `storyboards/day-15.svg` (desktop) og `storyboards/mobile-15.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Vogna var større på bildet.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 16. desember – Gaven pakket seg selv

Nissen har pakket inn sin egen overkropp og står igjen som en gave med lue og bein.

**Replikk / tilgjengelig tekst:** «Til: nissen. Fra: nissen.»

**Assets:** `assets/characters/elf-front.svg`, `assets/props/gift-wrap-body.svg`, `assets/props/paper-roll.svg`, `assets/props/ribbon.svg`

### Desktop – tidslinje

- **0–0.8 s:** Gavepapiret står ved siden av. Gift-wrap-body er maskert fra venstre.
- **0.8–2.2 s:** Papiret rulles mot nissen, 24 px. Avslør wrap-body fra venstre til høyre over magen.
- **2.2–3.7 s:** Nissen løfter hendene, men de forsvinner bak gavepapiret. En sløyfe spretter 6 px opp og lander på lua.
- **3.7–4.8 s:** Begge armer skjules bak wrap-body. Hode og bein er synlige; nissen gjør ett kort hodenikk og stopper.

### Mobil – egen koreografi

- **0–0.6 s:** Papirrull og nisse.
- **0.6–1.8 s:** Avslør gavepapiret over kroppen.
- **1.8–3.5 s:** Hendene forsvinner bak pakken.
- **3.5–4.8 s:** Nissen nikker. Sløyfe på lua utelates.

### Sluttbilde / redusert bevegelse

Nissen har pakket inn sin egen overkropp og står igjen som en gave med lue og bein.

Se `storyboards/day-16.svg` (desktop) og `storyboards/mobile-16.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Til: nissen. Fra: nissen.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 17. desember – Teipen vil også være med

En teiprull følger etter nissen fordi enden sitter fast under skoen.

**Replikk / tilgjengelig tekst:** «Slipper aldri taket.»

**Assets:** `assets/characters/elf-profile-right.svg`, `assets/props/tape-roll.svg`, `assets/props/tape-strip.svg`

### Desktop – tidslinje

- **0–0.8 s:** Teiprullen er 22 px nærmere nissen enn i sluttbildet. Enden av stripen er festet til bakre sko.
- **0.8–2.2 s:** Nissen går 20 px mot høyre. Forleng stripen mellom sko og rull; skaler bare strimmelens x-akse.
- **2.2–3.7 s:** Rullen rykker 7 px mot nissen. Han stopper og løfter samme sko 4 px, så rullen løftes 2 px.
- **3.7–4.8 s:** Sko og rull senkes igjen. Stripen ligger slapt på bakken.

### Mobil – egen koreografi

- **0–0.6 s:** En teipende sitter under skoen.
- **0.6–1.8 s:** Nissen flyttes 10 px; stripen strekkes.
- **1.8–3.5 s:** Rullen følger 5 px etter.
- **3.5–4.8 s:** Begge stopper.

### Sluttbilde / redusert bevegelse

En teiprull følger etter nissen fordi enden sitter fast under skoen.

Se `storyboards/day-17.svg` (desktop) og `storyboards/mobile-17.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Slipper aldri taket.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 18. desember – Pakkepost i motbakke

Nissen drar en kjelke full av gaver som gir et lite napp tilbake.

**Replikk / tilgjengelig tekst:** «Alt under kontroll. Nesten.»

**Assets:** `assets/characters/elf-pull.svg`, `assets/props/gift.svg`, `assets/props/ribbon.svg`, `assets/props/sack.svg`, `assets/props/sled.svg`

### Desktop – tidslinje

- **0–0.8 s:** Nissen står til venstre for kjelken og vender mot den. Et enkelt SVG-tau går fra near-hand til sled.tow; ribbon er bare knuten.
- **0.8–2.2 s:** Nissen tar to små baklengssteg, totalt 12 px til venstre. Len overkroppen ytterligere 4 grader mot venstre. Kjelken følger 8 px.
- **2.2–3.7 s:** Kjelken glir de siste 4 px og gir nissen et lite napp mot høyre på 3 px. Gaver heller maksimalt 4 grader.
- **3.7–4.8 s:** Tauet blir litt slakt. Alle aktører tilbake til sluttankrene.

### Mobil – egen koreografi

- **0–0.6 s:** Nissen og gavekjelken står med et kort tau mellom seg.
- **0.6–1.8 s:** Nissen trekker 6 px bakover.
- **1.8–3.5 s:** Kjelken følger og napper 2 px tilbake.
- **3.5–4.8 s:** Stopp. Sekken og knutesløyfen utelates.

### Sluttbilde / redusert bevegelse

Nissen drar en kjelke full av gaver som gir et lite napp tilbake.

Se `storyboards/day-18.svg` (desktop) og `storyboards/mobile-18.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Alt under kontroll. Nesten.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 19. desember – Treet var mindre ute

Nissen blir nesten borte bak et juletre, og en julekule havner ved føttene hans.

**Replikk / tilgjengelig tekst:** «Det så mindre ut i skogen.»

**Assets:** `assets/props/bauble.svg`, `assets/characters/elf-front.svg`, `assets/props/tree.svg`

### Desktop – tidslinje

- **0–0.8 s:** Treet starter 18 px til høyre for sluttplassen. Nissen står bak kanten på treet.
- **0.8–2.2 s:** Treet trekkes 18 px mot venstre; nissen blir bare delvis synlig. Treet vipper maksimalt 3 grader.
- **2.2–3.7 s:** En julekule fra nederste gren faller 18 px og ruller 10 px til venstre. Bruk én løs bauble; ikke fjern detaljene i tree-filen.
- **3.7–4.8 s:** Nissen titter ut 7 px fra treets venstre kant. Julekula blir liggende.

### Mobil – egen koreografi

- **0–0.6 s:** Treet er foran halve nissen.
- **0.6–1.8 s:** Treet vippes 3 grader.
- **1.8–3.5 s:** Julekula faller 10 px og ruller 6 px.
- **3.5–4.8 s:** Nissen titter frem.

### Sluttbilde / redusert bevegelse

Nissen blir nesten borte bak et juletre, og en julekule havner ved føttene hans.

Se `storyboards/day-19.svg` (desktop) og `storyboards/mobile-19.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Det så mindre ut i skogen.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 20. desember – Stjerna fant toppen

Toppstjerna har havnet på nisselua mens treet fremdeles mangler den.

**Replikk / tilgjengelig tekst:** «Stjerna fant riktig topp.»

**Assets:** `assets/characters/elf-reach.svg`, `assets/props/ladder.svg`, `assets/props/star.svg`, `assets/props/tree.svg`

### Desktop – tidslinje

- **0–0.8 s:** Stjerna holdes mellom hendene. Gardintrappa står ved treet som rekvisitt; ingen faktisk klatring er nødvendig.
- **0.8–2.2 s:** Nissen løfter stjerna 14 px og strekker begge armer opp. Hodet heller 4 grader mot treet.
- **2.2–3.7 s:** Stjerna glipper, flytter seg 12 px mot nissen og lander på luespissen i sluttposisjonen.
- **3.7–4.8 s:** Armene senkes 8 grader, og nissen blir stående svært fornøyd med løsningen.

### Mobil – egen koreografi

- **0–0.6 s:** Stjerna er mellom hendene.
- **0.6–1.8 s:** Nissen strekker seg opp.
- **1.8–3.5 s:** Stjerna lander på lua.
- **3.5–4.8 s:** Rolig sluttbilde. Trappa utelates.

### Sluttbilde / redusert bevegelse

Toppstjerna har havnet på nisselua mens treet fremdeles mangler den.

Se `storyboards/day-20.svg` (desktop) og `storyboards/mobile-20.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Stjerna fant riktig topp.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 21. desember – Julevask med glittergaranti

Nissen har feid bort glitteret, men det sitter nå på ham selv.

**Replikk / tilgjengelig tekst:** «Nå er det rent. Der borte.»

**Assets:** `assets/props/broom.svg`, `assets/characters/elf-bake.svg`, `assets/characters/elf-front.svg`, `assets/props/sparkles.svg`

### Desktop – tidslinje

- **0–0.8 s:** Fem glitterstjerner ligger i en liten haug på bakken. Kostens skaft er ved near-hand.
- **0.8–2.2 s:** Kosten feier én gang 18 px mot høyre. Glitteret følger kosten 12 px.
- **2.2–3.7 s:** Fem stjerner løftes i lave buer og ender på lue og jakke. Bruk sparkles som opptil fem separate kopier eller splitt stjernene i komponenten.
- **3.7–4.8 s:** Kosten hviler på bakken. Glitteret er statisk pynt på nissen; ingen blinking.

### Mobil – egen koreografi

- **0–0.6 s:** Tre stjerner ved kosten.
- **0.6–1.8 s:** Én sveip på 10 px.
- **1.8–3.5 s:** Stjernene havner på nissen.
- **3.5–4.8 s:** Stopp.

### Sluttbilde / redusert bevegelse

Nissen har feid bort glitteret, men det sitter nå på ham selv.

Se `storyboards/day-21.svg` (desktop) og `storyboards/mobile-21.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Nå er det rent. Der borte.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 22. desember – Årets familiebilde

Familien har stilt opp, men bildet viser bare fotografens røde nisselue.

**Replikk / tilgjengelig tekst:** «Alle kom med. Nesten.»

**Assets:** `assets/props/camera.svg`, `assets/characters/elf-front.svg`, `assets/characters/elf-wave.svg`, `assets/props/photo-red.svg`

### Desktop – tidslinje

- **0–0.8 s:** Familien står klar. Bildet er skjult bak kameraet. Kameraet står til venstre og linsen peker mot gruppen.
- **0.8–2.2 s:** Den voksne nissen bøyer hodet mot kameraet, og lua dekker linsen. De små nissene står rolig.
- **2.2–3.7 s:** Kameraet gjør én liten rotasjon på 2 grader som utløsermarkering, uten lysblink eller lyd. Vis deretter fotoet med rød flate.
- **3.7–4.8 s:** Alle går til sluttpositurene. Fotoet står ved siden av familien; ett barn vinker én gang.

### Mobil – egen koreografi

- **0–0.6 s:** Én voksen og ett barn står klare.
- **0.6–1.8 s:** Den voksnes lue passerer foran linsen.
- **1.8–3.5 s:** Et helt rødt foto dukker frem.
- **3.5–4.8 s:** Barnet vinker kort, så rolig sluttbilde.

### Sluttbilde / redusert bevegelse

Familien har stilt opp, men bildet viser bare fotografens røde nisselue.

Se `storyboards/day-22.svg` (desktop) og `storyboards/mobile-22.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Alle kom med. Nesten.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 23. desember – Lille julaften: skjea er borte

Nissen finner grøtskjea stukket opp bak sin egen lue.

**Replikk / tilgjengelig tekst:** «Den lå på et veldig lurt sted.»

**Assets:** `assets/props/almond.svg`, `assets/characters/elf-front.svg`, `assets/props/porridge.svg`, `assets/props/spoon.svg`, `assets/props/table.svg`

### Desktop – tidslinje

- **0–0.8 s:** Grøten står klar. Skjea er skjult bak lua med bare øverste 3 px synlig.
- **0.8–2.2 s:** Nissen leter ved bordet: se 6 grader til høyre og 6 grader til venstre. Skjea følger hodet.
- **2.2–3.7 s:** Når nissen retter hodet, sklir skjea 8 px opp og blir tydelig synlig. Én hånd løftes mot lua.
- **3.7–4.8 s:** Nissen stopper med skjea stikkende frem, og ser lettet ut. Mandelen ligger fortsatt ved bollen.

### Mobil – egen koreografi

- **0–0.6 s:** Grøt og nisse, skje nesten skjult.
- **0.6–1.8 s:** Hodet heller én gang til hver side.
- **1.8–3.5 s:** Skjea kommer 6 px frem fra lua.
- **3.5–4.8 s:** Nissen nikker; mandelen utelates.

### Sluttbilde / redusert bevegelse

Nissen finner grøtskjea stukket opp bak sin egen lue.

Se `storyboards/day-23.svg` (desktop) og `storyboards/mobile-23.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Den lå på et veldig lurt sted.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.

## 24. desember – Endelig julefred

Nissen har sunket ned i godstolen, med familien tett ved og julearbeidet endelig ferdig.

**Replikk / tilgjengelig tekst:** «Kaputt. Glad. Sammen.»

**Assets:** `assets/props/armchair.svg`, `assets/props/blanket.svg`, `assets/characters/elf-front.svg`, `assets/characters/elf-rest.svg`, `assets/characters/elf-wave.svg`, `assets/props/gift.svg`, `assets/props/mug.svg`, `assets/props/tree.svg`, `assets/props/warm-glow.svg`

### Desktop – tidslinje

- **0–0.8 s:** Familien og treet er allerede på plass. Nissen er sittende, 5 px over sin sluttposisjon. Pleddet er litt lavere, koppen står rolig.
- **0.8–2.2 s:** Nissen synker sakte 5 px ned i stolen. Armene senkes 4 grader og skuldrene slipper litt ned. Ingen gangsyklus her.
- **2.2–3.7 s:** Familien flyttes 3 px nærmere stolen. Pleddet løftes 4 px opp over knærne. Nissen har lukkede øyne og et lite smil.
- **3.7–4.8 s:** En siste rolig utpust som 1 px bevegelse i overkroppen. Deretter full ro, uten pusteloop, glitring eller blink.

### Mobil – egen koreografi

- **0–0.6 s:** Nissen sitter 3 px over sluttplassen, ett familiemedlem står ved siden av.
- **0.6–1.8 s:** Synk rolig 3 px ned.
- **1.8–3.5 s:** Familien flyttes 2 px nærmere stolen.
- **3.5–4.8 s:** Helt rolig sluttbilde. Ingen tre, kopp, glød eller pledd på mobil.

### Sluttbilde / redusert bevegelse

Nissen har sunket ned i godstolen, med familien tett ved og julearbeidet endelig ferdig.

Se `storyboards/day-24.svg` (desktop) og `storyboards/mobile-24.svg` (mobil). Bruk `finalActors` i `scenes.json` for eksakte posisjoner, størrelser og tegnerekkefølge.

### Dagsspesifikk kontroll

- Humoren skal kunne forstås fra sluttbildet: Kaputt. Glad. Sammen.
- Sluttilstanden skal være identisk etter naturlig slutt, «Stopp» og redusert bevegelse.
- Mobilvarianten skal utelate rekvisitter som ikke finnes i dens `finalActors`, med mindre tidslinjen eksplisitt sier at en rekvisitt er midlertidig.
