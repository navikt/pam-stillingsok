import { BodyLong, Box, Heading } from "@navikt/ds-react";
import { PageBlock } from "@navikt/ds-react/Page";
import JobbKort from "@/features/ung/ui/JobbKort";
import { UngLandingHero } from "@/features/ung/ui/UngLandingHero/UngLandingHero";

export default function UngMainPage() {
    return (
        <Box background="soft" data-color="ung">
            <UngLandingHero />

            <Box asChild paddingBlock="space-0 space-64">
                <PageBlock as="section" width="2xl" gutters aria-labelledby="populaere-jobbsok">
                    <Heading id="populaere-jobbsok" level="2" size="large" spacing>
                        Populære jobbsøk
                    </Heading>
                    <BodyLong size="large" spacing>
                        Utforsk ledige stillinger som unge ser etter akkurat nå.
                    </BodyLong>
                    <JobbKort />
                </PageBlock>
            </Box>
        </Box>
    );
}
