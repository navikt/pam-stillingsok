import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { appLogger } from "@/app/_common/logging/appLogger";
import sitemap from "./sitemap";

const API_URL = "https://cms.karriereveiledning.no";
const FIRST_ID = "11111111-1111-4111-8111-111111111111";
const SECOND_ID = "22222222-2222-4222-8222-222222222222";

function collectionResponse(ids: readonly string[], next?: string, count?: number): Response {
    return new Response(
        JSON.stringify({
            data: ids.map((id) => ({ type: "node--shared_content", id, attributes: {} })),
            included: [],
            ...(next && { links: { next: { href: next } } }),
            ...(count === undefined ? {} : { meta: { count } }),
        }),
        { headers: { "content-type": "application/vnd.api+json" } },
    );
}

describe("Shared Content-sitemap", () => {
    beforeEach(() => {
        vi.stubEnv("SHARED_CONTENT_API_URL", API_URL);
        vi.stubEnv("SHARED_CONTENT_API_KEY", "test-key");
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it("lister startsiden og alle artikkelsider uten veiviservalg på tvers av API-sider", async () => {
        vi.stubGlobal(
            "fetch",
            vi
                .fn<typeof fetch>()
                .mockResolvedValueOnce(
                    collectionResponse([FIRST_ID], `${API_URL}/jsonapi/node/shared_content?page[offset]=1`, 2),
                )
                .mockResolvedValueOnce(collectionResponse([SECOND_ID])),
        );

        await expect(sitemap()).resolves.toEqual([
            { url: "https://arbeidsplassen.nav.no/ung/enklere-vei-til-jobb" },
            { url: `https://arbeidsplassen.nav.no/ung/enklere-vei-til-jobb/artikkel/${FIRST_ID}` },
            { url: `https://arbeidsplassen.nav.no/ung/enklere-vei-til-jobb/artikkel/${SECOND_ID}` },
        ]);
    });

    it("feiler ved API-feil i stedet for å publisere et ufullstendig sitemap", async () => {
        vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 })));

        await expect(sitemap()).rejects.toThrow("Kunne ikke hente Shared Content-sitemap");
    });

    it("lister tilgjengelige artikler selv om meta.count også teller utilgjengelig innhold", async () => {
        vi.spyOn(appLogger, "warn").mockImplementation(() => {});
        vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(collectionResponse([FIRST_ID], undefined, 4)));

        await expect(sitemap()).resolves.toEqual([
            { url: "https://arbeidsplassen.nav.no/ung/enklere-vei-til-jobb" },
            { url: `https://arbeidsplassen.nav.no/ung/enklere-vei-til-jobb/artikkel/${FIRST_ID}` },
        ]);
    });

    it("avviser overlappende API-sider selv om radantallet stemmer med meta.count", async () => {
        vi.stubGlobal(
            "fetch",
            vi
                .fn<typeof fetch>()
                .mockResolvedValueOnce(
                    collectionResponse([FIRST_ID], `${API_URL}/jsonapi/node/shared_content?page[offset]=1`, 2),
                )
                .mockResolvedValueOnce(collectionResponse([FIRST_ID])),
        );

        await expect(sitemap()).rejects.toThrow("dupliserte artikkel-ID-er");
    });
});
