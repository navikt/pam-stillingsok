import { type RefObject, useEffect, useRef, useState } from "react";
import { isSkyraSurveyRendered } from "@/app/_common/skyra/skyraDom";
import type { SkyraApi } from "@/app/_common/skyra/skyraRuntime";
import type { SkyraStatus, SkyraSurveyEvent } from "@/app/_common/skyra/skyraTypes";

type UseSkyraParams = {
    skyraSurveyRef: RefObject<HTMLElement | null>;
    openState: boolean;
    setOpenState: (value: boolean) => void;
};

const POLL_MS = 150;
const RELOAD_AFTER_MS = 3000;
const MAX_WAIT_MS = 10_000;

export function useSkyra({ skyraSurveyRef, openState, setOpenState }: UseSkyraParams): SkyraStatus {
    const [status, setStatus] = useState<SkyraStatus>("idle");
    const hasBeenReadyRef = useRef<boolean>(false);

    useEffect(() => {
        if (!openState) {
            setStatus("idle");
            hasBeenReadyRef.current = false;
            return;
        }

        setStatus("loading");

        const surveySlug = skyraSurveyRef.current?.getAttribute("slug");
        const startedAt = Date.now();
        let reloaded = false;
        let subscribedSkyra: SkyraApi | undefined;

        function closeSurvey() {
            window.clearInterval(pollId);
            setOpenState(false);
        }

        function onSurveyFinished(event: SkyraSurveyEvent) {
            if (event.slug === surveySlug) {
                closeSurvey();
            }
        }

        function subscribeToSurveyEvents() {
            if (!subscribedSkyra && window.skyra) {
                subscribedSkyra = window.skyra;
                subscribedSkyra.on("surveyCompleted", onSurveyFinished);
                subscribedSkyra.on("surveyRejected", onSurveyFinished);
            }
        }

        const pollId = window.setInterval(() => {
            subscribeToSurveyEvents();

            if (isSkyraSurveyRendered(skyraSurveyRef.current)) {
                hasBeenReadyRef.current = true;
                setStatus("ready");
                return;
            }

            if (hasBeenReadyRef.current) {
                closeSurvey();
                return;
            }

            const elapsed = Date.now() - startedAt;

            // Skyra kan ha fullført oppstart før elementet ble lagt til DOM-en.
            // Én reload() restarter pipelinen slik at elementet blir oppdaget.
            if (!reloaded && elapsed >= RELOAD_AFTER_MS) {
                reloaded = true;
                subscribedSkyra?.reload?.();
            }

            if (elapsed >= MAX_WAIT_MS) {
                setStatus("error");
                window.clearInterval(pollId);
            }
        }, POLL_MS);

        subscribeToSurveyEvents();

        return () => {
            window.clearInterval(pollId);
            subscribedSkyra?.off("surveyCompleted", onSurveyFinished);
            subscribedSkyra?.off("surveyRejected", onSurveyFinished);
        };
    }, [openState, skyraSurveyRef, setOpenState]);

    return status;
}
