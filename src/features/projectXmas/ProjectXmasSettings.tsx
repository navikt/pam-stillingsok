"use client";

import { Switch } from "@navikt/ds-react";
import { useProjectXmas } from "./ProjectXmasProvider";

export function ProjectXmasSettings() {
    const xmas = useProjectXmas();
    if (!xmas?.available) {
        return null;
    }
    return (
        <Switch checked={!xmas.hidden} onChange={(event) => xmas.setHidden(!event.target.checked)}>
            Vis julepynt
        </Switch>
    );
}
