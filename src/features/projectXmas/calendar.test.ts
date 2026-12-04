import { describe, expect, it } from "vitest";
import { getScene } from "./calendar";
import { isSafe } from "./geometry";
import { residentCalendar } from "./residentCalendar";

describe("24-day calendar", () => {
    it("uses the same 24 deterministic scenes for rendering and calendar lookup", () => {
        expect(residentCalendar.map(({ day }) => day)).toEqual(Array.from({ length: 24 }, (_, index) => index + 1));
        for (const scene of residentCalendar) {
            expect(getScene(scene.day)).toBe(scene);
        }
    });
});

function rect(left: number, top: number, width: number, height: number) {
    return { left, top, width, height, right: left + width, bottom: top + height };
}

describe("decoration clearance", () => {
    it("requires 8px clearance and never permits horizontal overflow", () => {
        const decoration = rect(20, 20, 76, 48);
        expect(isSafe(decoration, [rect(104, 20, 40, 48)], 320)).toBe(true);
        expect(isSafe(decoration, [rect(103, 20, 40, 48)], 320)).toBe(false);
        expect(isSafe(rect(280, 20, 76, 48), [], 320)).toBe(false);
    });
});
