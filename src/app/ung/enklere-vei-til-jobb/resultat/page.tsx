import ungFemPaaGata from "@images/ung-fem-paa-gata.jpg";
import { BodyLong, Heading, VStack } from "@navikt/ds-react";
import { PageBlock } from "@navikt/ds-react/Page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ImageLinkCard from "@/app/_common/components/ImageLinkCard";
import { NextButtonLink } from "@/app/_common/components/NextButtonLink/NextButtonLink";
import { appLogger } from "@/app/_common/logging/appLogger";
import { type PageSearchParams, toUrlSearchParams } from "@/app/_common/searchParams/searchParams";
import { trackingEvent } from "@/app/_common/umami/trackingEvent";
import { loadResultsPage } from "@/features/ung/enklere-vei-til-jobb/server/onboardingPageLoaders.server";
import { OnboardingDataError } from "@/features/ung/enklere-vei-til-jobb/ui/OnboardingDataError";
import { ResultContent } from "@/features/ung/enklere-vei-til-jobb/ui/ResultContent";
import { ResultFilters } from "@/features/ung/enklere-vei-til-jobb/ui/ResultFilters";
import { ResultPendingContent, ResultPendingProvider } from "@/features/ung/enklere-vei-til-jobb/ui/ResultPending";

export const metadata: Metadata = {
    title: "Hjelp til å søke jobb",
    description: "Er du ung og skal søke jobb? Her kan du få hjelp til jobbsøkerprosessen.",
    robots: {
        index: false,
        follow: false,
    },
};

type ResultPageProps = Readonly<{
    searchParams: Promise<PageSearchParams>;
}>;

export default async function Page({ searchParams }: ResultPageProps) {
    const page = await loadResultsPage(toUrlSearchParams(await searchParams));
    if (page.type === "not-found") {
        notFound();
    }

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
    if (page.type === "results-error") {
        appLogger.error("Kunne ikke hente resultater fra Shared Content", { errorType: page.errorType });
        return <ResultPageError />;
    }
    if (page.jobQuizArticle.type === "error") {
        appLogger.error("Kunne ikke kontrollere om jobbquizen er publisert", {
            errorType: page.jobQuizArticle.errorType,
        });
    }

    return (
        <PageBlock width="text" gutters className="mt-responsive mb-responsive">
            <ResultPendingProvider>
                <VStack gap={{ xs: "space-24", md: "space-32" }}>
                    <Heading level="1" size="xlarge">
                        {page.result.title}
                    </Heading>
                    <ResultFilters module={page.module} selection={page.selection} />
                    <ResultPendingContent>
                        {page.jobQuizArticle.type === "available" && (
                            <NextButtonLink
                                href={page.jobQuizArticle.href}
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
                        <BodyLong size="large">{page.result.intro}</BodyLong>
                        {page.result.sections.length > 0 ? (
                            <ResultContent result={page.result} />
                        ) : (
                            <OnboardingDataError
                                title="Vi fant ikke innhold for valgene dine"
                                message="Juster valgene og prøv igjen."
                                headingLevel="2"
                            />
                        )}
                    </ResultPendingContent>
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
