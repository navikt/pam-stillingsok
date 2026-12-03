import { ArrowRightIcon } from "@navikt/aksel-icons";
import { BodyLong, BodyShort, Heading, HStack, VStack } from "@navikt/ds-react";
import { InlineSkyraFeedbackCard } from "@/app/_common/feedback/inline-skyra/InlineSkyraFeedbackCard";

const skyraSlug = "arbeids-og-velferdsetaten-nav/enklere-vei-for-unge-inline";

export function EnklereVeiTilJobbFeedbackCard() {
    return (
        <InlineSkyraFeedbackCard
            skyraSlug={skyraSlug}
            paddingBlock={{ xs: "space-24 space-28", xl: "space-24 space-28" }}
            paddingInline="space-20"
        >
            <VStack gap="space-2" align="start">
                <Heading size="small" as="span" align="start" spacing>
                    Hva synes du om arbeidsplassen ung?
                </Heading>
                <VStack gap="space-12">
                    <BodyLong size="small" align="start">
                        Er det noe du liker, savner eller synes er vanskelig? Svarene dine er helt anonyme.
                    </BodyLong>
                    <HStack align="center" gap="space-4">
                        <BodyShort size="small" align="start">
                            Gi tilbakemelding
                        </BodyShort>
                        <ArrowRightIcon aria-hidden fontSize="1.5rem" />
                    </HStack>
                </VStack>
            </VStack>
        </InlineSkyraFeedbackCard>
    );
}
