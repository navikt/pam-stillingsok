# Rampenisse – profil og gåsyklus

- `rampenisse-profil.svg`: statisk profil i en stegpositur, med separate vektorgrupper.
- `rampenisse-gange.svg`: gåsyklus på stedet. Fire runder på 1,2 sekunder; stopper etter 4,8 sekunder.
- `rampenisse-gange-demo.svg`: samme figur som går mot høyre over en transparent flate. Stopper etter 4,8 sekunder.
- `rampenisse-gange.gif`: forhåndsvisning frem og tilbake. GIF-en er til demonstrasjon; bruk SVG på nettsiden.

## Bevegelse

Beina er delt i lår, legger og sko. Knærne beregnes fra fotplasseringen. Føttene holder bakken i standfasen, armene svinger motsatt av beina, og hode og lue har små følgebevegelser.

SVG-ene har gjennomsiktig bakgrunn, interne CSS-keyframes og ingen eksterne avhengigheter. Begge animerte SVG-er viser en statisk positur ved `prefers-reduced-motion: reduce`. GIF kan ikke lese denne innstillingen.

Gruppenavnene `near-*` og `far-*` betyr nærmest og lengst fra betrakteren. Delene har `data-part` og egne ID-er. Rotasjoner og flytting er lagt inn i transform-attributter for stillbildet, og i keyframes for animasjonen.

## Videre bruk

Figuren ser mot høyre. Speil en omsluttende gruppe for å gå mot venstre. La speiling, forflytning og selve gåsyklusen ligge på ulike grupper, slik at transformasjonene ikke overskriver hverandre. Gåsyklusen er laget for omtrent 100 viewBox-enheter per sekund; skaler farten sammen med figuren for å unngå at føttene sklir.

Ved inline-bruk i React bør CSS flyttes til CSS Modules, og ID-er til title/desc få unike verdier per instans. Ved bruk som vanlig bilde kan nettleseren spille av den innebygde animasjonen, men React har ikke direkte tilgang til kroppsdelene inni bildet. Bruk tom alt-tekst når figuren bare er dekorasjon.

Denne versjonen viser rettlinjet gange. GIF-en skifter retning ved en enkel speiling etter en pause; en tegnet snuanimasjon og trekkeposituren med julelenke er egne neste steg.
