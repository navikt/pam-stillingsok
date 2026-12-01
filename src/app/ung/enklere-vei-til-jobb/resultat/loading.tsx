import { Heading, VStack } from "@navikt/ds-react";
import { PageBlock } from "@navikt/ds-react/Page";
import { onboardingDefinition } from "@/features/ung/enklere-vei-til-jobb/server/local/onboardingDefinition";
import { ResultContentSkeleton, ResultFiltersSkeleton } from "@/features/ung/enklere-vei-til-jobb/ui/ResultSkeletons";

export default function Loading() {
    return (
        <PageBlock width="text" gutters className="mt-responsive mb-responsive">
            <VStack gap={{ xs: "space-24", md: "space-32" }} aria-busy>
                <Heading level="1" size="xlarge">
                    {onboardingDefinition.resultTitle}
                </Heading>
                <ResultFiltersSkeleton />
                <ResultContentSkeleton />
            </VStack>
        </PageBlock>
    );
}
