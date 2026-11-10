"use client";

import { Box } from "@navikt/ds-react";
import { type ReactNode, useState } from "react";
import { ProjectXmasDecoration } from "./ProjectXmasDecoration";
import styles from "./ProjectXmasDecoration.module.css";
import { useProjectXmas } from "./ProjectXmasProvider";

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
            className={`search-container bg-brand-green-subtle ${styles.card}`}
        >
            {children}
            {card && xmas?.scene && (
                <ProjectXmasDecoration
                    key={xmas.scene.day}
                    scene={xmas.scene}
                    card={card}
                    header={xmas.header}
                    inputAnchor={xmas.inputAnchor}
                    results={xmas.results}
                    reducedMotion={xmas.reducedMotion}
                    date={xmas.date}
                />
            )}
        </Box>
    );
}
