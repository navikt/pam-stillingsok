"use client";

import { PlusIcon, SnowIcon } from "@navikt/aksel-icons";
import { Button, HStack } from "@navikt/ds-react";
import { track } from "@/app/_common/umami";
import useQuery from "@/app/stillinger/(sok)/_components/QueryProvider";
import { QueryNames } from "@/app/stillinger/(sok)/_utils/QueryNames";
import styles from "./ResidentScene.module.css";

type StackFilter = Readonly<{
    queryName: string;
    value: string;
    label: string;
}>;

const filters: readonly StackFilter[] = [
    { queryName: QueryNames.IS_XMAS_JOB, value: "true", label: "Julejobb" },
    { queryName: QueryNames.HAS_SUPERRASK_SOKNAD, value: "true", label: "Superrask søknad" },
];

export function ProjectXmasFilterStack() {
    const query = useQuery();
    const available = filters.filter((filter) => !query.has(filter.queryName, filter.value));
    if (available.length === 0) {
        return null;
    }
    return (
        <div data-xmas-stack data-visible="false" className={styles["filter-stack"]}>
            {available.map(({ queryName, value, label }) => (
                <Button
                    key={queryName}
                    variant="secondary"
                    size="small"
                    icon={queryName === QueryNames.IS_XMAS_JOB ? <SnowIcon aria-hidden="true" /> : undefined}
                    aria-label={`Legg til filteret ${label}`}
                    onClick={() => {
                        document
                            .querySelector<HTMLInputElement>(".search-combobox-input")
                            ?.focus({ preventScroll: true });
                        query.set(queryName, value);
                        track("Søk - la til filter", {
                            filterGroup: label,
                            filterSource: "prioritert-filter",
                        });
                    }}
                >
                    <HStack as="span" align="center" gap="space-4">
                        <span>{label}</span>
                        <PlusIcon aria-hidden="true" />
                    </HStack>
                </Button>
            ))}
        </div>
    );
}
