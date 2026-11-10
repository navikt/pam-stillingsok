"use client";

import { Box, Select } from "@navikt/ds-react";
import { type ReactNode, useEffect } from "react";
import { parseDay } from "./calendar";
import { calendar } from "./calendar.generated";
import { useProjectXmas } from "./ProjectXmasProvider";

export function ProjectXmasPreview({ children }: Readonly<{ children: ReactNode }>) {
    const xmas = useProjectXmas();
    const setPreview = xmas?.setPreview;
    useEffect(() => {
        setPreview?.(1);
        return () => setPreview?.(null);
    }, [setPreview]);

    return (
        <>
            {children}
            <Box paddingInline="space-16" paddingBlock="space-8">
                <Select
                    label="Julepynt (kun forhåndsvisning)"
                    size="small"
                    value={xmas?.preview ?? "off"}
                    onChange={(event) => {
                        xmas?.setPreview(parseDay(Number(event.target.value)) ?? "off");
                    }}
                >
                    <option value="off">Av</option>
                    {calendar.map(({ day }) => (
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
        </>
    );
}
