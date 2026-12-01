import { PageBlock } from "@navikt/ds-react/Page";
import type { Metadata } from "next";
import { cache } from "react";
import { appLogger } from "@/app/_common/logging/appLogger";
import { onboardingDefinition } from "@/features/ung/enklere-vei-til-jobb/server/local/onboardingDefinition";
import { loadStartPage } from "@/features/ung/enklere-vei-til-jobb/server/onboardingPageLoaders.server";
import { OnboardingDataError } from "@/features/ung/enklere-vei-til-jobb/ui/OnboardingDataError";
import { OnboardingWizard } from "@/features/ung/enklere-vei-til-jobb/ui/OnboardingWizard";

const loadPage = cache(loadStartPage);

export async function generateMetadata(): Promise<Metadata> {
    const result = await loadPage();

    return {
        title: onboardingDefinition.title,
        description: onboardingDefinition.intro,
        alternates: { canonical: "/ung/enklere-vei-til-jobb" },
        robots: { index: result.type === "success", follow: true },
    };
}

export default async function Page() {
    const result = await loadPage();
    if (result.type === "source-error") {
        appLogger.error("Shared Content-kilden er ikke konfigurert", { errorType: result.errorType });
    }
    if (result.type === "module-error") {
        appLogger.error("Kunne ikke hente onboarding fra Shared Content", { errorType: result.errorType });
    }
    if (result.type !== "success") {
        return (
            <PageBlock width="text" gutters className="mt-responsive mb-responsive">
                <OnboardingDataError
                    title="Vi kan ikke vise spørsmålene akkurat nå"
                    message="Prøv igjen senere, eller gå tilbake til ung-sida."
                />
            </PageBlock>
        );
    }

    return (
        <PageBlock width="text" gutters className="mt-responsive mb-responsive">
            <OnboardingWizard module={result.module} />
        </PageBlock>
    );
}
