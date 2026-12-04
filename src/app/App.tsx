import { Footer, SkipLink } from "@navikt/arbeidsplassen-react";
import { Page } from "@navikt/ds-react";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import CookieBanner from "@/app/_common/cookie-banner/CookieBanner";
import GoogleTranslateWorkaroundInitializer from "@/app/_common/googleTranslateWorkaround/googleTranslateWorkaroundInitializer";
import Header from "@/app/_common/header/Header";
import AnalyticsInitializer from "@/app/_common/umami/AnalyticsInitializer";
import { ProjectXmasProvider } from "@/features/projectXmas/ProjectXmasProvider";
import Axe from "./_common/axe/Axe";

type AppProps = {
    children: ReactNode;
};
async function App({ children }: AppProps) {
    const nonce = (await headers()).get("x-nonce");
    return (
        <div id="app">
            <SkipLink href="#main-content" />
            <GoogleTranslateWorkaroundInitializer />
            <AnalyticsInitializer nonce={nonce} />
            <CookieBanner />

            <ProjectXmasProvider
                enabled={process.env.PROJECT_XMAS_ENABLED === "true"}
                allowPreview={process.env.NODE_ENV === "development"}
            >
                <Page contentBlockPadding="none" as="div" footer={<Footer />}>
                    <Axe />
                    <Header />

                    <main id="main-content">{children}</main>
                </Page>
            </ProjectXmasProvider>
        </div>
    );
}

export default App;
