"use client";

import { Box } from "@navikt/ds-react";
import { lazy, type ReactNode, Suspense, useState } from "react";
import { useProjectXmas } from "./ProjectXmasProvider";
import residentStyles from "./ResidentScene.module.css";

function UnavailableScene() {
    return null;
}

const ResidentScene = lazy(() =>
    import("./ResidentScene")
        .then((module) => ({ default: module.ResidentScene }))
        .catch(() => ({ default: UnavailableScene })),
);

export function ProjectXmasCard({ children }: Readonly<{ children: ReactNode }>) {
    const [card, setCard] = useState<HTMLDivElement | null>(null);
    const xmas = useProjectXmas();
    return (
        <Box
            ref={setCard}
            paddingInline={{ xs: "space-16", md: "space-32" }}
            paddingBlock={{ xs: "space-16", md: "space-24" }}
            borderRadius={{ lg: "8" }}
            maxWidth={{ lg: "800px" }}
            className={`search-container bg-brand-green-subtle ${residentStyles.surface}`}
        >
            {children}
            {card && xmas?.scene && (
                <Suspense fallback={null}>
                    <ResidentScene key={`resident-${xmas.scene.day}`} day={xmas.scene.day} card={card} />
                </Suspense>
            )}
        </Box>
    );
}
