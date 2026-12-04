"use client";

import { Box, Select } from "@navikt/ds-react";
import { type ReactNode, useEffect } from "react";
import { parseDay } from "./calendar";
import { useProjectXmas } from "./ProjectXmasProvider";
import styles from "./ResidentScene.module.css";
import { residentCalendar } from "./residentCalendar";

export function ProjectXmasPreview({ children }: Readonly<{ children: ReactNode }>) {
    const xmas = useProjectXmas();
    const setPreview = xmas?.setPreview;
    useEffect(() => {
        setPreview?.(1);
        return () => setPreview?.(null);
    }, [setPreview]);

    return (
        <>
            <Box
                data-project-xmas-preview
                className={styles.preview}
                background="default"
                borderColor="neutral-subtle"
                borderWidth="1"
                borderRadius="8"
                shadow="dialog"
                paddingInline="space-16"
                paddingBlock="space-12"
                maxWidth={{ xs: "12rem", md: "24rem" }}
            >
                <Select
                    label="Julepynt (kun forhåndsvisning)"
                    size="small"
                    value={xmas?.preview ?? "off"}
                    onChange={(event) => {
                        xmas?.setPreview(parseDay(Number(event.target.value)) ?? "off");
                    }}
                >
                    <option value="off">Av</option>
                    {residentCalendar.map(({ day }) => (
                        <option key={day} value={day}>
                            {day}. desember
                        </option>
                    ))}
                </Select>
                <Select
                    label="Bevegelse (kun forhåndsvisning)"
                    size="small"
                    onChange={(event) => xmas?.setPreviewReducedMotion(event.target.value === "reduced")}
                >
                    <option value="system">Følg systeminnstillingen</option>
                    <option value="reduced">Redusert bevegelse</option>
                </Select>
            </Box>
            {children}
        </>
    );
}
