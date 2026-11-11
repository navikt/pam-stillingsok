"use client";

import useQuery from "@/app/stillinger/(sok)/_components/QueryProvider";
import {
    type PromotedFilter,
    PromotedSearchFilterButton,
} from "@/app/stillinger/(sok)/_components/searchBox/PromotedSearchFilterButton";
import { QueryNames } from "@/app/stillinger/(sok)/_utils/QueryNames";
import styles from "./ResidentScene.module.css";

const filters: readonly PromotedFilter[] = [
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
            {available.map((filter) => (
                <PromotedSearchFilterButton key={filter.queryName} {...filter} />
            ))}
        </div>
    );
}
