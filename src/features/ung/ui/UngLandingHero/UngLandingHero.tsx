import { ArrowRightIcon } from "@navikt/aksel-icons";
import { BodyLong, BodyShort, Box, Heading, VStack } from "@navikt/ds-react";
import { PageBlock } from "@navikt/ds-react/Page";
import { useId } from "react";
import { NextButtonLink } from "@/app/_common/components/NextButtonLink/NextButtonLink";
import { TickleFigure } from "./TickleFigure";
import styles from "./UngLandingHero.module.css";

const ENKLERE_VEI_PATH = "/ung/enklere-vei-til-jobb";

// Figuren kjører langs RIDE_PATH (speilet som offset-path i CSS) og stopper i endepunktet, der banen fortsetter.
const RIDE_PATH = "M-700 300 C-400 300 -120 290 0 200 C120 110 260 60 480 60 C640 60 770 85 860 135";
const ROAD_PATH = `${RIDE_PATH} C950 185 1040 340 1170 340 C1300 340 1330 200 1420 200 C1500 200 1550 240 1600 260 C1650 280 1800 300 2600 300`;

export function UngLandingHero() {
    const headingId = useId();
    const roadMaskId = useId();

    return (
        <section className={styles.hero} aria-labelledby={headingId}>
            <PageBlock width="2xl" gutters className={styles.content}>
                <VStack gap="space-24" align="start" className={styles.text}>
                    <Box
                        background="raised"
                        borderRadius="full"
                        paddingBlock="space-4"
                        paddingInline="space-12"
                        className={styles.pill}
                    >
                        <BodyShort size="small" weight="semibold">
                            For deg som er ung og vil jobbe
                        </BodyShort>
                    </Box>
                    <Heading id={headingId} level="1" size="xlarge" className={styles.heading}>
                        Veien til jobb starter her
                    </Heading>
                    <BodyLong size="large">
                        Er du ung og skal søke jobb? Svar på tre enkle spørsmål og få hjelp med jobbsøkerprosessen.
                    </BodyLong>
                    <NextButtonLink
                        href={ENKLERE_VEI_PATH}
                        className={styles.cta}
                        icon={<ArrowRightIcon aria-hidden />}
                        iconPosition="right"
                        tracking={[
                            "Klikk - Ung CTA",
                            {
                                ctaId: "enklere-vei-til-jobb",
                                ctaLabel: "Kom i gang",
                                location: "hero",
                                href: ENKLERE_VEI_PATH,
                            },
                        ]}
                    >
                        Kom i gang
                    </NextButtonLink>
                </VStack>
            </PageBlock>

            <div className={styles["track-area"]} aria-hidden="true">
                <div className={styles.track}>
                    <svg
                        className={styles.road}
                        aria-hidden="true"
                        width="1600"
                        height="400"
                        viewBox="0 0 1600 400"
                        fill="none"
                    >
                        <mask id={roadMaskId} maskUnits="userSpaceOnUse" x="-800" y="0" width="3500" height="400">
                            <path className={styles["road-reveal"]} d={ROAD_PATH} pathLength={1} />
                        </mask>
                        <path className={styles["road-line"]} d={ROAD_PATH} mask={`url(#${roadMaskId})`} />
                    </svg>
                    <div className={styles.rider}>
                        <TickleFigure />
                    </div>
                </div>
            </div>
        </section>
    );
}
