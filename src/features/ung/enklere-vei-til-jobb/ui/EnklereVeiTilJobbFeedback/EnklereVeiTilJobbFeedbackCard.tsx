import { ArrowRightIcon } from "@navikt/aksel-icons";
import { BodyLong, BodyShort, Box, Heading, HStack, Spacer, VStack } from "@navikt/ds-react";
import { InlineSkyraFeedbackCard } from "@/app/_common/feedback/inline-skyra/InlineSkyraFeedbackCard";
import { FigureLookingLeft } from "./FigureLookingLeft";

const skyraSlug = "arbeids-og-velferdsetaten-nav/enklere-vei-for-unge-inline";

export function EnklereVeiTilJobbFeedbackCard() {
    return (
        <InlineSkyraFeedbackCard skyraSlug={skyraSlug} paddingBlock="space-24 space-0" paddingInline="space-20">
            <VStack gap="space-2">
                <Heading size="small" as="span" align="start" spacing>
                    Hva synes du om Arbeidsplassen Ung?
                </Heading>
                <VStack gap="space-12">
                    <BodyLong size="small" align="start">
                        Er det noe du liker, savner eller synes er vanskelig? Svarene dine er helt anonyme.
                    </BodyLong>
                    <HStack width="100%" align="end">
                        <HStack align="start" gap="space-4" paddingBlock="space-0 space-20">
                            <BodyShort size="small" align="start">
                                Gi tilbakemelding
                            </BodyShort>
                            <ArrowRightIcon aria-hidden fontSize="1.5rem" />
                        </HStack>
                        <Spacer />
                        <Box flexShrink="0" paddingInline={{ xs: "space-0 space-0", sm: "space-0 space-32" }}>
                            <FigureLookingLeft className="block" />
                        </Box>
                    </HStack>
                </VStack>
            </VStack>
        </InlineSkyraFeedbackCard>
    );
}
