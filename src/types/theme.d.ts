import type {} from "@navikt/core/react/types/theme";

declare module "@navikt/ds-react/types/theme" {
    export interface CustomAkselColor {
        ung: never;
    }
}
declare module "react" {
    interface HTMLAttributes {
        /**
         * Styler Aksel LinkCard
         * Oppdaterer tokens for bakgrunn, tekst og border-radius
         */
        "data-ung-link-card"?: "blue" | "raised" | "bar" | "baz";
    }
}
