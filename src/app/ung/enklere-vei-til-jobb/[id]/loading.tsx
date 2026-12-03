"use client";

import { ChevronLeftIcon } from "@navikt/aksel-icons";
import { Bleed, Box, Skeleton, VStack } from "@navikt/ds-react";
import { PageBlock } from "@navikt/ds-react/Page";
import { useSearchParams } from "next/navigation";
import { AkselNextLink } from "@/app/_common/components/AkselNextLink";
import { RESULT_PATH } from "@/features/ung/enklere-vei-til-jobb/domain/selectionParams";
import { hasSelectionParams } from "@/features/ung/enklere-vei-til-jobb/server/local/onboardingDefinition";
import styles from "./ArticlePage.module.css";

export default function Loading() {
    const searchParams = useSearchParams();
    const returnsToResults = hasSelectionParams(new URLSearchParams(searchParams));

    return (
        <>
            <PageBlock width="text" gutters>
                <AkselNextLink href={returnsToResults ? `${RESULT_PATH}?${searchParams}` : "/ung/enklere-vei-til-jobb"}>
                    <ChevronLeftIcon aria-hidden fontSize="1.6rem" />
                    {returnsToResults ? "Tilbake til resultater" : "Tilbake til Enklere vei til jobb"}
                </AkselNextLink>
            </PageBlock>
            <Bleed marginInline="full" asChild>
                <Box as="div" className={styles.background}>
                    <PageBlock width="text" gutters>
                        <VStack
                            gap={{ xs: "space-24", md: "space-32" }}
                            paddingBlock={{ xs: "space-24", md: "space-32" }}
                            minHeight="100vh"
                            aria-busy
                        >
                            <VStack gap="space-12">
                                <Skeleton variant="text" height="3.25rem" width="80%" />
                                <Skeleton variant="text" height="1.75rem" />
                                <Skeleton variant="text" height="1.75rem" width="60%" />
                            </VStack>
                            <VStack gap="space-8">
                                <Skeleton variant="text" />
                                <Skeleton variant="text" />
                                <Skeleton variant="text" width="70%" />
                            </VStack>
                        </VStack>
                    </PageBlock>
                </Box>
            </Bleed>
        </>
    );
}
