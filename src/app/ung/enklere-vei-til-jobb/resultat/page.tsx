import ungFemPaaGata from "@images/ung-fem-paa-gata.jpg";
import { BodyLong, Heading, VStack } from "@navikt/ds-react";
import { PageBlock } from "@navikt/ds-react/Page";
import type { Metadata } from "next";
import { Suspense } from "react";
import ImageLinkCard from "@/app/_common/components/ImageLinkCard";
import { NextButtonLink } from "@/app/_common/components/NextButtonLink/NextButtonLink";
import { appLogger } from "@/app/_common/logging/appLogger";
import { type PageSearchParams, toUrlSearchParams } from "@/app/_common/searchParams/searchParams";
import { trackingEvent } from "@/app/_common/umami/trackingEvent";
import {
    loadResultsPage,
    type ResultsContentLoadResult,
} from "@/features/ung/enklere-vei-til-jobb/server/onboardingPageLoaders.server";
import { EnklereVeiTilJobbFeedbackCard } from "@/features/ung/enklere-vei-til-jobb/ui/EnklereVeiTilJobbFeedback/EnklereVeiTilJobbFeedbackCard";
import { OnboardingDataError } from "@/features/ung/enklere-vei-til-jobb/ui/OnboardingDataError";
import { ResultContent } from "@/features/ung/enklere-vei-til-jobb/ui/ResultContent";
import { ResultFilters } from "@/features/ung/enklere-vei-til-jobb/ui/ResultFilters";
import { ResultPendingContent, ResultPendingProvider } from "@/features/ung/enklere-vei-til-jobb/ui/ResultPending";
import { ResultContentSkeleton } from "@/features/ung/enklere-vei-til-jobb/ui/ResultSkeletons";

export const metadata: Metadata = {
    title: "Hjelp til å søke jobb",
    description: "Er du ung og skal søke jobb? Her kan du få hjelp til jobbsøkerprosessen.",
    robots: {
        index: false,
        follow: true,
    },
};

type ResultPageProps = Readonly<{
    searchParams: Promise<PageSearchParams>;
}>;

export default async function Page({ searchParams }: ResultPageProps) {
    const page = await loadResultsPage(toUrlSearchParams(await searchParams));
    if (page.type === "source-error") {
        appLogger.error("Shared Content-kilden er ikke konfigurert", { errorType: page.errorType });
        return <ResultPageError />;
    }
    if (page.type === "module-error") {
        appLogger.error("Kunne ikke hente onboarding fra Shared Content", { errorType: page.errorType });
        return <ResultPageError />;
    }
    if (page.type === "invalid-selection") {
        return (
            <PageBlock width="text" gutters className="mt-responsive mb-responsive">
                <OnboardingDataError
                    title="Lenken inneholder ugyldige valg"
                    message="Start på nytt for å velge innhold som passer deg."
                />
            </PageBlock>
        );
    }
    return (
        <PageBlock width="text" gutters className="mt-responsive mb-responsive">
            <ResultPendingProvider>
                <VStack gap={{ xs: "space-24", md: "space-32" }}>
                    <Heading level="1" size="xlarge">
                        {page.module.resultTitle}
                    </Heading>
                    <ResultFilters module={page.module} selection={page.selection} />
                    <ResultPendingContent>
                        <Suspense fallback={<ResultContentSkeleton />}>
                            <ResultPageContent content={page.content} />
                        </Suspense>
                    </ResultPendingContent>
                    <EnklereVeiTilJobbFeedbackCard />
                    <ImageLinkCard
                        href={page.aboutServiceHref}
                        image={ungFemPaaGata}
                        alt=""
                        title="Om tjenesten"
                        description="Dette verktøyet på arbeidsplassen.no er et samarbeidsprosjekt med Nav og Karriereveiledning.no / Direktoratet for høyere utdanning og kompetanse."
                        color="tertiary"
                        className="image-link-card-radius-4"
                    />
                </VStack>
            </ResultPendingProvider>
        </PageBlock>
    );
}

async function ResultPageContent({ content }: Readonly<{ content: Promise<ResultsContentLoadResult> }>) {
    const loaded = await content;
    if (loaded.type === "results-error") {
        appLogger.error("Kunne ikke hente resultater fra Shared Content", { errorType: loaded.errorType });
        return (
            <OnboardingDataError
                title="Vi kan ikke vise innholdet akkurat nå"
                message="Prøv igjen senere, eller gå tilbake til ung-sida."
                headingLevel="2"
            />
        );
    }
    if (loaded.jobQuizArticle.type === "error") {
        appLogger.error("Kunne ikke kontrollere om jobbquizen er publisert", {
            errorType: loaded.jobQuizArticle.errorType,
        });
    }

    return (
        <>
            {loaded.jobQuizArticle.type === "available" && (
                <NextButtonLink
                    href={loaded.jobQuizArticle.href}
                    variant="secondary"
                    tracking={trackingEvent("Klikk - Enklere vei til jobb", {
                        action: "åpne-jobbquiz",
                        location: "resultater",
                        elementId: "jobbquiz",
                        elementLabel: "Hva kan du om jobbsøking?",
                    })}
                >
                    Hva kan du om jobbsøking?
                </NextButtonLink>
            )}
            <BodyLong size="large">{loaded.result.intro}</BodyLong>
            {loaded.result.sections.length > 0 ? (
                <ResultContent result={loaded.result} />
            ) : (
                <OnboardingDataError
                    title="Vi fant ikke innhold for valgene dine"
                    message="Juster valgene og prøv igjen."
                    headingLevel="2"
                />
            )}
        </>
    );
}

function ResultPageError() {
    return (
        <PageBlock width="text" gutters className="mt-responsive mb-responsive">
            <OnboardingDataError
                title="Vi kan ikke vise innholdet akkurat nå"
                message="Prøv igjen senere, eller gå tilbake til ung-sida."
            />
        </PageBlock>
    );
}
