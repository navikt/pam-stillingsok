"use client";

import { createContext, type ReactNode, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { type Day, getScene, parseDay, type Scene } from "./calendar";
import { getCampaignDate, PREFERENCE_KEY, readHiddenPreference } from "./config";

type PreviewDay = Day | "off";
type ProjectXmasContextValue = Readonly<{
    available: boolean;
    scene: Scene | null;
    date: string | null;
    hidden: boolean;
    setHidden: (hidden: boolean) => void;
    header: HTMLElement | null;
    setHeader: (element: HTMLElement | null) => void;
    inputAnchor: HTMLElement | null;
    setInputAnchor: (element: HTMLElement | null) => void;
    results: HTMLElement | null;
    setResults: (element: HTMLElement | null) => void;
    preview: PreviewDay | null;
    setPreview: (day: PreviewDay | null) => void;
    reducedMotion: boolean;
    setPreviewReducedMotion: (value: boolean) => void;
}>;

const ProjectXmasContext = createContext<ProjectXmasContextValue | null>(null);

function subscribeToHydration() {
    return () => {};
}

export function useProjectXmas() {
    const context = useContext(ProjectXmasContext);
    const hydrated = useSyncExternalStore(
        subscribeToHydration,
        () => true,
        () => false,
    );
    if (!context) {
        return null;
    }
    return {
        ...context,
        available: hydrated && context.available,
        scene: hydrated ? context.scene : null,
    };
}

export function ProjectXmasProvider({
    enabled,
    allowPreview,
    children,
}: Readonly<{
    enabled: boolean;
    allowPreview: boolean;
    children: ReactNode;
}>) {
    const [activeDate, setActiveDate] = useState<string | null>(null);
    const [hidden, updateHidden] = useState(true);
    const [header, setHeader] = useState<HTMLElement | null>(null);
    const [inputAnchor, setInputAnchor] = useState<HTMLElement | null>(null);
    const [results, setResults] = useState<HTMLElement | null>(null);
    const [preview, setPreview] = useState<PreviewDay | null>(null);
    const [systemReducedMotion, setSystemReducedMotion] = useState(true);
    const [previewReducedMotion, setPreviewReducedMotion] = useState(false);

    useEffect(() => {
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        function refresh() {
            setSystemReducedMotion(preference.matches);
        }
        refresh();
        preference.addEventListener("change", refresh);
        return () => preference.removeEventListener("change", refresh);
    }, []);

    useEffect(() => {
        if (!enabled) {
            return;
        }
        updateHidden(readHiddenPreference());
        let timer: ReturnType<typeof setTimeout>;
        function refreshDate() {
            clearTimeout(timer);
            const now = new Date();
            setActiveDate(getCampaignDate(now));
            const nextBoundary = new Date(now);
            nextBoundary.setUTCHours(23, 0, 0, 0);
            if (nextBoundary.getTime() <= now.getTime()) {
                nextBoundary.setUTCDate(nextBoundary.getUTCDate() + 1);
            }
            timer = setTimeout(refreshDate, nextBoundary.getTime() - now.getTime());
        }
        function onVisibilityChange() {
            if (!document.hidden) {
                refreshDate();
            }
        }
        refreshDate();
        document.addEventListener("visibilitychange", onVisibilityChange);
        return () => {
            clearTimeout(timer);
            document.removeEventListener("visibilitychange", onVisibilityChange);
        };
    }, [enabled]);

    const previewDay = allowPreview ? preview : null;
    const day = previewDay === "off" ? null : parseDay(previewDay ?? Number(activeDate?.slice(-2)));
    const scene = day === null ? null : getScene(day);
    const available = enabled && scene !== null && (previewDay !== null || activeDate !== null);

    function setHidden(value: boolean) {
        updateHidden(value);
        try {
            sessionStorage.setItem(PREFERENCE_KEY, JSON.stringify(value));
        } catch {
            return;
        }
    }

    return (
        <ProjectXmasContext.Provider
            value={{
                available,
                scene: available && !hidden ? scene : null,
                date: previewDay && previewDay !== "off" ? `preview-${previewDay}` : activeDate,
                hidden,
                setHidden,
                header,
                setHeader,
                inputAnchor,
                setInputAnchor,
                results,
                setResults,
                preview: previewDay,
                setPreview,
                reducedMotion: systemReducedMotion || (allowPreview && previewReducedMotion),
                setPreviewReducedMotion,
            }}
        >
            {children}
        </ProjectXmasContext.Provider>
    );
}
