import jobbsokerImg from "@images/jobbsoker.jpg";
import parisImg from "@images/paris.jpg";
import studentsImg from "@images/students.jpg";
import { BodyLong, Heading, HGrid, List } from "@navikt/ds-react";
import { ListItem } from "@navikt/ds-react/List";
import { PageBlock } from "@navikt/ds-react/Page";
import ArticleBleedImage from "@/app/_common/article/ArticleBleedImage";
import ArticleWrapper from "@/app/_common/article/ArticleWrapper";
import { AkselNextLink } from "@/app/_common/components/AkselNextLink";
import ImageLinkCard from "@/app/_common/components/ImageLinkCard";
import type { PageInfo } from "@/app/(artikler)/pageInfoTypes";

type Props = {
    readonly meta: PageInfo;
};

export default function TipsTilJobbsoknaden({ meta }: Props) {
    return (
        <>
            <ArticleWrapper lang={meta.language}>
                <Heading size="xlarge" level="1" spacing>
                    {meta.title}
                </Heading>

                <BodyLong size="large" spacing>
                    Det er ikke så vanskelig. Her får du våre tips om hvordan skrive søknaden slik at en arbeidsgiver
                    får lyst til å møte akkurat deg.
                </BodyLong>

                <ArticleBleedImage
                    src={studentsImg}
                    alt="3 blide studenter som sitter med mobil og pc og snakker sammen utenfor skolen"
                />

                <Heading size="large" level="2" spacing>
                    Slik skriver du en god jobbsøknad
                </Heading>
                <BodyLong spacing>
                    Målet med søknaden er å bli kalt inn til intervju. Her får du våre tips slik at en arbeidsgiver får
                    lyst til å møte akkurat deg.
                </BodyLong>

                <Heading size="medium" level="3" spacing>
                    Søknaden er et svar på annonsen
                </Heading>
                <List className="mb-8">
                    <ListItem>Les annonsen nøye og svar direkte på stillingsannonsen.</ListItem>
                    <ListItem>
                        Du må vise at nettopp du er rett person for jobben. Hvilke egenskaper og erfaring har du som er
                        viktige? Få frem dine sterke sider.
                    </ListItem>
                    <ListItem>
                        I en kort avslutning forteller du hvordan du kan kontaktes, når du kan starte i jobben, og at du
                        ser frem til å presentere deg i et intervju.
                    </ListItem>
                </List>

                <Heading size="medium" level="3" spacing>
                    Flere tips
                </Heading>
                <List className="mb-12">
                    <ListItem>
                        Dersom du ønsker å ta kontakt med arbeidsgiver i forkant, må du planlegge hva du skal spørre om.
                        Husk å ikke spør om ting som jobbannonsen svarer på.
                    </ListItem>
                    <ListItem>Søknaden skal være kort og målrettet.</ListItem>
                    <ListItem>
                        Søknaden må se ryddig ut, uten skrivefeil og bør helst ikke være lenger enn en side.
                    </ListItem>
                    <ListItem>Fokusér på hva du kan og begrunn med eksempler.</ListItem>
                    <ListItem>
                        Når søknaden og CV-en er sendt, må du være tilgjengelig på telefon og sjekke e-posten din ofte.
                    </ListItem>
                    <ListItem>Skriv en ny søknad til hver jobb du søker.</ListItem>
                    <ListItem>
                        Har du ikke hørt noe to-tre uker etter søknadsfristen, bør du kontakte arbeidsgiveren og høre
                        hvor langt de er kommet i prosessen.
                    </ListItem>
                </List>

                <iframe
                    title="Video om Jobbsøknad"
                    src="https://video.qbrick.com/play2/embed/qbrick-player?accountId=763558&mediaId=e020fd8e-da07-4465-95d9-c361c164d881&configId=qbrick-player&pageStyling=adaptive&autoplay=false&repeat=false&sharing=true&download=false&volume"
                    allow="fullscreen"
                    className="video mb-12"
                    aria-label="Video om jobbsøknad"
                />

                <Heading size="large" level="2" spacing>
                    Åpen søknad
                </Heading>
                <BodyLong className="mb-12">
                    Er det steder du kunne tenke deg å jobbe? Du kan sende en jobbsøknad selv om arbeidsgiveren ikke har
                    lyst ut noen ledige stillinger. Dette kalles en åpen søknad. En åpen søknad er lik en vanlig søknad,
                    men vær tydelig på hvorfor du ønsker å jobbe akkurat der.
                </BodyLong>

                <Heading size="large" level="2" spacing>
                    Superrask søknad på arbeidsplassen.no
                </Heading>
                <BodyLong spacing>
                    En enda enklere måte å søke på? Sjekk annonser med superrask søknad. Disse annonsene finner du
                    enkelt i{" "}
                    <AkselNextLink inlineText href="/stillinger?hasSuperraskSoknad=true&v=6">
                        et eget søk på arbeidsplassen.no.
                    </AkselNextLink>{" "}
                </BodyLong>
                <BodyLong spacing>
                    Når du bruker superrask søknad, trenger du ikke legge ved CV eller lang søknadstekst. Du legger inn
                    kontaktinformasjon og svarer enkelt ut de kvalifikasjonene arbeidsgiver ser etter. Så svarer du på
                    noen korte spørsmål som arbeidsgiver har lagt inn. En superkort søknad, med andre ord.
                </BodyLong>

                <BodyLong>Lykke til med jobbsøkingen.</BodyLong>
            </ArticleWrapper>
            <PageBlock as="section" gutters width="lg" className="mb-12">
                <Heading size="large" level="2" spacing>
                    Vidare lesning
                </Heading>
                <HGrid gap="space-24" columns={{ sm: 1, md: 2 }}>
                    <ImageLinkCard
                        href="/superrask-soknad-person"
                        image={jobbsokerImg}
                        alt="En person som skriver på mobilen sin."
                        title="Superrask søknad"
                        description="En enklere måte å komme i kontakt med bedrifter."
                        color="secondary"
                    />
                    <ImageLinkCard
                        image={parisImg}
                        alt="Bilde av Eiffeltårnet"
                        title="Jobbe i utlandet"
                        description="Den Europeiske Jobbmobilitetsportslen (EURES) er et tilbud til deg som ønsker å finne en jobb i EU-/EØS-området og Sveits."
                        href="/jobbe-i-utlandet"
                        color="tertiary"
                    />
                </HGrid>
            </PageBlock>
        </>
    );
}
