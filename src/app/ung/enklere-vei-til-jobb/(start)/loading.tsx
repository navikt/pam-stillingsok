"use client";

import { BodyLong, FormProgress, Heading, HGrid, Label, Skeleton, VStack } from "@navikt/ds-react";
import { PageBlock } from "@navikt/ds-react/Page";
import { onboardingDefinition } from "@/features/ung/enklere-vei-til-jobb/server/local/onboardingDefinition";

export default function Loading() {
    const { steps } = onboardingDefinition;
    const [firstStep] = steps;

    return (
        <PageBlock width="text" gutters className="mt-responsive mb-responsive">
            <VStack gap={{ xs: "space-24", md: "space-40" }} aria-busy>
                <VStack gap="space-12">
                    <Heading level="1" size="xlarge">
                        {onboardingDefinition.title}
                    </Heading>
                    <BodyLong size="large">{onboardingDefinition.intro}</BodyLong>
                </VStack>

                <FormProgress totalSteps={steps.length} activeStep={1} interactiveSteps={false}>
                    {steps.map((step) => (
                        <FormProgress.Step key={step.id}>{step.title}</FormProgress.Step>
                    ))}
                </FormProgress>

                <VStack gap="space-24">
                    <Heading level="2" size="large">
                        {firstStep.title}
                    </Heading>
                    <VStack gap="space-8">
                        <Label as="p">{firstStep.questions[0].title}</Label>
                        <VStack gap="space-12">
                            <Skeleton variant="rounded" height="3.625rem" />
                            <Skeleton variant="rounded" height="3.625rem" />
                        </VStack>
                    </VStack>
                </VStack>

                <VStack gap="space-40">
                    <HGrid columns={{ xs: 1, sm: "6rem" }}>
                        <Skeleton variant="rounded" height="3rem" />
                    </HGrid>
                    <Skeleton variant="text" width="5.5rem" />
                </VStack>
            </VStack>
        </PageBlock>
    );
}
