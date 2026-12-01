import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateMetadata as articleMetadata } from "./artikkel/[id]/page";
import { generateMetadata as startMetadata } from "./page";

const ARTICLE_ID = "55555555-5555-4555-8555-555555555555";

describe("metadata for Enklere vei til jobb", () => {
    beforeEach(() => {
        vi.stubEnv("SHARED_CONTENT_SOURCE", "live");
        vi.stubEnv("SHARED_CONTENT_API_URL", "https://cms.karriereveiledning.no");
        vi.stubEnv("SHARED_CONTENT_API_KEY", "test-key");
        vi.stubEnv("SHARED_CONTENT_GOALS_PARENT_ID", "813d0e38-b09b-4362-bd0c-6b978cc16ecb");
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
    });

    it("gir artikkelen samme canonical med og uten veiviservalg og sporing", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn<typeof fetch>().mockImplementation(async (input) => {
                const vocabulary = new URL(String(input)).pathname.split("/taxonomy_term/")[1];
                if (vocabulary) {
                    return new Response(
                        JSON.stringify({
                            data: [
                                {
                                    type: `taxonomy_term--${vocabulary}`,
                                    id: ARTICLE_ID,
                                    attributes: { name: "Alternativ", weight: 0 },
                                },
                            ],
                        }),
                        { headers: { "content-type": "application/vnd.api+json" } },
                    );
                }
                return new Response(
                    JSON.stringify({
                        data: {
                            type: "node--shared_content",
                            id: ARTICLE_ID,
                            attributes: {
                                title: "Slik søker du jobb",
                                field_sc_intro: { value: "<p>Råd til deg som søker jobb.</p>" },
                            },
                            relationships: { field_sc_content: { data: [] } },
                        },
                    }),
                    { headers: { "content-type": "application/vnd.api+json" } },
                );
            }),
        );

        for (const searchParams of [{}, { age: `age:${ARTICLE_ID}` }, { fbclid: "tracking" }]) {
            await expect(
                articleMetadata({
                    params: Promise.resolve({ id: ARTICLE_ID }),
                    searchParams: Promise.resolve(searchParams),
                }),
            ).resolves.toMatchObject({
                title: "Slik søker du jobb",
                description: "Råd til deg som søker jobb.",
                alternates: { canonical: `/ung/enklere-vei-til-jobb/artikkel/${ARTICLE_ID}` },
                robots: { index: true, follow: true },
            });
        }
    });

    it("holder feilsider utenfor søkeindeksen når Shared Content ikke svarer", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn<typeof fetch>().mockImplementation(async () => new Response(null, { status: 503 })),
        );

        const [start, article] = await Promise.all([
            startMetadata(),
            articleMetadata({
                params: Promise.resolve({ id: ARTICLE_ID }),
                searchParams: Promise.resolve({}),
            }),
        ]);

        expect(start.robots).toMatchObject({ index: false });
        expect(article.robots).toMatchObject({ index: false });
        expect(article.alternates).toBeUndefined();
    });
});
