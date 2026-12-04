import { describe, expect, it } from "vitest";
import { parseDay } from "./calendar";
import { getCampaignDate } from "./config";

describe("campaign boundaries in Oslo", () => {
    it.each([
        ["2026-11-30T22:59:59Z", null],
        ["2026-11-30T23:00:00Z", "2026-12-01"],
        ["2026-12-12T23:00:00Z", "2026-12-13"],
        ["2026-12-24T22:59:59Z", "2026-12-24"],
        ["2026-12-24T23:00:00Z", null],
        ["2027-12-01T12:00:00Z", null],
        ["invalid", null],
    ])("%s returns %s", (now, expected) => {
        expect(getCampaignDate(new Date(now))).toBe(expected);
    });

    it.each([undefined, "day-24", "unknown", {}, 0, 25, 1.5, "6", NaN])("rejects invalid dev day %j", (value) => {
        expect(parseDay(value)).toBeNull();
    });
});
