"use client";

import { HStack } from "@navikt/ds-react";
import useQuery from "@/app/stillinger/(sok)/_components/QueryProvider";
import { QueryNames } from "@/app/stillinger/(sok)/_utils/QueryNames";
import { PromotedSearchFilterButton } from "./PromotedSearchFilterButton";

export default function PromotedSearchFilters() {
    const query = useQuery();
    if (query.has(QueryNames.IS_XMAS_JOB, "true")) {
        return null;
    }
    return (
        <div>
            <HStack gap="space-8">
                <PromotedSearchFilterButton queryName={QueryNames.IS_XMAS_JOB} value="true" label="Julejobb" />
            </HStack>
        </div>
    );
}
