import { describe, expect, it } from "vitest";
import { buildSiteMapGroups } from "./buildSiteMap";

const UNG_ARTICLE_PATHS = [
    "/ung/artikler/5-tips-til-deg-som-skal-soke-sommerjobb",
    "/ung/artikler/blitt-ghosta-av-arbeidsgiver-hva-na",
    "/ung/artikler/far-du-avslag-pa-jobbsoknader-dette-kan-du-gjore",
    "/ung/artikler/husk-dette-nar-du-bruker-ki-i-soknaden-din",
    "/ung/artikler/superrask-soknad-sok-pa-jobben",
    "/ung/artikler/uten-jobberfaring",
];

describe("nettstedkart for ung-artikler", () => {
    it("plasserer alle eksisterende ung-artikler i ung-gruppen", async () => {
        const groups = await buildSiteMapGroups();
        const ungGroup = groups.find(({ id }) => id === "ung");

        expect(ungGroup?.entries.map(({ href }) => href)).toEqual(expect.arrayContaining(UNG_ARTICLE_PATHS));
    });
});
