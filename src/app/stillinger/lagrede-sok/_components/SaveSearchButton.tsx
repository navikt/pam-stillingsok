"use client";
import { FloppydiskIcon } from "@navikt/aksel-icons";
import { Button, type ButtonProps } from "@navikt/ds-react";
import { track } from "@/app/_common/umami";
import useQuery from "@/app/stillinger/(sok)/_components/QueryProvider";
import { getSavedSearchFilterKeys } from "@/app/stillinger/(sok)/_components/searchBox/searchParamsUtils";
import { useSaveSearchFlow } from "./SaveSearchFlowProvider";

interface SaveSearchButtonProps extends ButtonProps {}

/**
 * Displays the "Save search" button and triggers the shared save-search flow.
 */
function SaveSearchButton({ size }: SaveSearchButtonProps) {
    const query = useQuery();
    const saveSearchFlow = useSaveSearchFlow();

    function handleClick(): void {
        track("Klikk - Lagre søk", {
            filterKeys: getSavedSearchFilterKeys(query.urlSearchParams),
        });

        saveSearchFlow?.triggerSaveSearch();
    }

    return (
        <Button
            variant="tertiary"
            size={size}
            icon={<FloppydiskIcon aria-hidden="true" />}
            type="button"
            onClick={handleClick}
        >
            Lagre søk
        </Button>
    );
}

export default SaveSearchButton;
