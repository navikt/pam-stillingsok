import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

const UNG_ARTICLE_URLS = [
    "https://arbeidsplassen.nav.no/ung/artikler/5-tips-til-deg-som-skal-soke-sommerjobb",
    "https://arbeidsplassen.nav.no/ung/artikler/blitt-ghosta-av-arbeidsgiver-hva-na",
    "https://arbeidsplassen.nav.no/ung/artikler/far-du-avslag-pa-jobbsoknader-dette-kan-du-gjore",
    "https://arbeidsplassen.nav.no/ung/artikler/husk-dette-nar-du-bruker-ki-i-soknaden-din",
    "https://arbeidsplassen.nav.no/ung/artikler/superrask-soknad-sok-pa-jobben",
    "https://arbeidsplassen.nav.no/ung/artikler/uten-jobberfaring",
];

describe("innholdssitemap", () => {
    it("inkluderer alle ung-artikler med fullstendige, unike URL-er", () => {
        const urls = sitemap().map(({ url }) => url);

        expect(urls).toEqual(expect.arrayContaining(UNG_ARTICLE_URLS));
        expect(new Set(urls).size).toBe(urls.length);
    });
});
