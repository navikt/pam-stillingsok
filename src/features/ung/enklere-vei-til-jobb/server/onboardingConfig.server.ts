import "server-only";
import { z } from "zod";
import type { SharedContentResult } from "@/features/ung/enklere-vei-til-jobb/server/sharedContentResult";

// Drupal har ikke noe felt som markerer «Om tjenesten»-artikkelen, så bildekortet peker på den med fast ID.
export const ABOUT_SERVICE_ARTICLE_ID = "3cae8466-c629-4d57-9b56-7addb82248f2";
// «Om tjenesten» er også et mål i taxonomy, men skjules som valg fordi bildekortet på resultatsida dekker det.
export const ABOUT_SERVICE_GOAL_ID = "65c6f322-8391-433c-9ede-44be59b32e6b";

export function getJobQuizArticleId(): SharedContentResult<string | undefined> {
    const configuredValue = process.env.JOB_QUIZ_ARTICLE_ID;
    if (configuredValue === undefined || configuredValue === "") {
        return { ok: true, data: undefined };
    }

    const parsed = z.uuid().safeParse(configuredValue);
    if (!parsed.success) {
        return {
            ok: false,
            error: {
                type: "configuration",
                message: "JOB_QUIZ_ARTICLE_ID må være en gyldig UUID",
            },
        };
    }
    return { ok: true, data: parsed.data };
}
