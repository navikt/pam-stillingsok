# Rampenisse – forfra og bakfra

Dette er to nye kameravinkler av samme figur, tegnet for å supplere profilversjonen.

## Filer

- `rampenisse-forfra.svg` og `rampenisse-bakfra.svg`: statiske, redigerbare SVG-er.
- `rampenisse-forfra-gange.svg` og `rampenisse-bakfra-gange.svg`: gåsyklus på stedet.
- `rampenisse-forfra-demo.svg`: går mot betrakteren med gradvis større figur og lavere plassering.
- `rampenisse-bakfra-demo.svg`: går fra betrakteren med gradvis mindre figur og høyere plassering.
- `rampenisse-forfra-bakfra.gif`: sammenlignbar forhåndsvisning av begge gåsyklusene.

## Bevegelse og bruk

Alle animerte SVG-er spiller fire sykluser à 1,2 sekunder og stopper etter 4,8 sekunder. Ved `prefers-reduced-motion: reduce` vises figuren statisk. GIF-en er bare en forhåndsvisning og kan ikke lese denne innstillingen.

Begge vinklene har gjennomsiktig bakgrunn, SVG-grupper med navngitte ID-er og `data-part`, og ingen eksterne filer eller kodeavhengigheter. `left` og `right` viser til venstre og høyre på skjermen, ikke anatomisk side. Det er separate grupper for lår, legger, føtter, overarmer, underarmer, hender, kropp, hode og lue.

Gange rett mot og fra kameraet er illustrert med vekslende løft, forkorting og størrelsesendring av lemmer, samt armsving og lett kroppssvai. Dette er en stilisert 2D-animasjon, ikke en 3D-modell. Bakfiguren har eget bakhode, rygg, krage og hæler; den er ikke en speilet frontfigur.

Bruk profilfigurene for venstre/høyre, frontfiguren for bevegelse mot betrakteren og bakfiguren for bevegelse fra betrakteren. Hold forflytning over nettsiden i en egen omsluttende gruppe eller komponent. Et bytte mellom kameravinklene er foreløpig et direkte bytte; naturlige vendinger krever mellompositurer.

SVG-ene kan brukes som vanlige bilder for ferdig avspilling. Ved inline-bruk i React kan CSS flyttes til CSS Modules, og title/description bør få unike ID-er for hver instans. Bruk tom alt-tekst når figuren bare er dekorasjon. Gjentatte inline-instanser trenger også unike gruppe-ID-er eller komponentlokale klasser for animasjonene.

Ingen nettlesertest er kjørt i dette miljøet. SVG-struktur, referanser og animerte positurer er kontrollert, og forhåndsvisningen er rendret fra de samme positurene som keyframes bruker. Test den innebygde CSS-avspillingen i nettleserne dere støtter før integrasjon.
