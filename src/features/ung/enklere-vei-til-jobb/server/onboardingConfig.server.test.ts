import { afterEach, describe, expect, it, vi } from "vitest";
import { getJobQuizArticleId } from "@/features/ung/enklere-vei-til-jobb/server/onboardingConfig.server";

describe("getJobQuizArticleId", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("returnerer konfigurert UUID", () => {
        vi.stubEnv("JOB_QUIZ_ARTICLE_ID", "e8cbb6a9-8db5-487b-8738-02245a1e9a30");

        expect(getJobQuizArticleId()).toEqual({
            ok: true,
            data: "e8cbb6a9-8db5-487b-8738-02245a1e9a30",
        });
    });

    it("returnerer undefined når variabelen mangler", () => {
        vi.stubEnv("JOB_QUIZ_ARTICLE_ID", "");

        expect(getJobQuizArticleId()).toEqual({ ok: true, data: undefined });
    });

    it("avviser ugyldig UUID", () => {
        vi.stubEnv("JOB_QUIZ_ARTICLE_ID", "ikke-en-uuid");

        expect(getJobQuizArticleId()).toMatchObject({
            ok: false,
            error: { type: "configuration" },
        });
    });
});
