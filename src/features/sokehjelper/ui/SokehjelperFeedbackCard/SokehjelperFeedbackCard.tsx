"use client";

import { ArrowRightIcon } from "@navikt/aksel-icons";
import { BodyLong, Heading, HStack, VStack } from "@navikt/ds-react";
import { InlineSkyraFeedbackCard } from "@/app/_common/feedback/inline-skyra/InlineSkyraFeedbackCard";

const skyraSlug = "arbeids-og-velferdsetaten-nav/veiviser-ab-test-tilbakemelding";

export function SokehjelperFeedbackCard() {
    return (
        <InlineSkyraFeedbackCard skyraSlug={skyraSlug}>
            <HStack justify="space-between" gap="space-16" wrap={false}>
                <VStack gap="space-2" align="start">
                    <Heading size="small" as="span" align="start">
                        Hva synes du om vår nye veiviser? 👋
                    </Heading>
                    <BodyLong as="span" align="start">
                        Vi prøver å gjøre det enklere å finne jobb. Har du lyst til å dele din opplevelse med oss?
                    </BodyLong>
                </VStack>
                <ArrowRightIcon aria-hidden="true" fontSize="1.5rem" className="flex-shrink-0" />
            </HStack>
        </InlineSkyraFeedbackCard>
    );
}
