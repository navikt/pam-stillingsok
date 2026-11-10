import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getScene, sceneAsset } from "./calendar";
import { calendar } from "./calendar.generated";
import { getLadderGeometry, isSafe } from "./geometry";

describe("24-day calendar", () => {
    it("registers exactly 24 days, with motion only on day 6", () => {
        expect(calendar.map(({ day }) => day)).toEqual(Array.from({ length: 24 }, (_, index) => index + 1));
        expect(calendar.filter(({ kind }) => kind === "ladder-once").map(({ day }) => day)).toEqual([6]);
    });

    it.each(calendar)("provides separate static desktop and compact assets for day $day", ({ day }) => {
        expect(getScene(day)).not.toBeNull();
        const desktop = readFileSync(`public${sceneAsset(day, false)}`, "utf8");
        const mobile = readFileSync(`public${sceneAsset(day, true)}`, "utf8");
        expect(desktop).not.toEqual(mobile);
        for (const svg of [desktop, mobile]) {
            expect(svg).toContain("<svg");
            expect(svg).not.toMatch(/<(?:script|image|animate|style|foreignObject)\b|(?:href|onload)=/i);
        }
    });
});

function rect(left: number, top: number, width: number, height: number) {
    return { left, top, width, height, right: left + width, bottom: top + height };
}

describe("decoration clearance", () => {
    const card = rect(100, 160, 600, 240);
    const input = rect(120, 240, 560, 48);
    const results = rect(100, 440, 1000, 60);
    const viewport = { width: 1280, height: 900 };

    it("checks the entire climbing corridor and rejects an obstacle between clear endpoints", () => {
        const safe = getLadderGeometry(card, input, results, [input], viewport);
        expect(safe).not.toBeNull();
        expect(getLadderGeometry(card, input, results, [input, rect(760, 340, 20, 20)], viewport)).toBeNull();
    });

    it("rejects offscreen, reflowed and missing geometry", () => {
        expect(getLadderGeometry(card, input, results, [], { width: 768, height: 900 })).toBeNull();
        expect(getLadderGeometry(card, input, results, [], { width: 1280, height: 400 })).toBeNull();
        expect(getLadderGeometry(rect(0, 0, 288, 200), input, results, [], viewport)).toBeNull();
        expect(getLadderGeometry(card, rect(0, 0, 0, 0), results, [], viewport)).toBeNull();
    });

    it("requires 8px clearance and never permits horizontal overflow", () => {
        const decoration = rect(20, 20, 76, 48);
        expect(isSafe(decoration, [rect(104, 20, 40, 48)], 320)).toBe(true);
        expect(isSafe(decoration, [rect(103, 20, 40, 48)], 320)).toBe(false);
        expect(isSafe(rect(280, 20, 76, 48), [], 320)).toBe(false);
    });
});
