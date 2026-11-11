"use client";

import { PlusIcon, SnowIcon } from "@navikt/aksel-icons";
import { Button, HStack } from "@navikt/ds-react";
import { track } from "@/app/_common/umami";
import useQuery from "@/app/stillinger/(sok)/_components/QueryProvider";
import { QueryNames } from "@/app/stillinger/(sok)/_utils/QueryNames";

export type PromotedFilter = Readonly<{
    queryName: string;
    value: string;
    label: string;
}>;

export function PromotedSearchFilterButton({ queryName, value, label }: PromotedFilter) {
    const query = useQuery();
    return (
        <Button
            variant="secondary"
            size="small"
            icon={queryName === QueryNames.IS_XMAS_JOB ? <SnowIcon aria-hidden="true" /> : undefined}
            aria-label={`Legg til filteret ${label}`}
            onClick={() => {
                document.querySelector<HTMLInputElement>(".search-combobox-input")?.focus({ preventScroll: true });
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
    );
}
