import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { type Day, getScene } from "./calendar";
import { isSafe } from "./geometry";
import { residentCalendar } from "./residentCalendar";

function readSceneAsset(day: Day, compact: boolean): string {
    return readFileSync(
        `src/features/projectXmas/__fixtures__/scenes/day-${String(day).padStart(2, "0")}${compact ? "-mobile" : ""}.svg`,
        "utf8",
    );
}

describe("24-day calendar", () => {
    it("uses the same 24 deterministic scenes for rendering and calendar lookup", () => {
        expect(residentCalendar.map(({ day }) => day)).toEqual(Array.from({ length: 24 }, (_, index) => index + 1));
        for (const scene of residentCalendar) {
            expect(getScene(scene.day)).toBe(scene);
        }
    });

    it.each(residentCalendar)("provides static desktop and compact assets for day $day", ({ day }) => {
        expect(getScene(day)).not.toBeNull();
        const desktop = readSceneAsset(day, false);
        const mobile = readSceneAsset(day, true);
        if (day !== 2 && day !== 6) {
            expect(desktop).not.toEqual(mobile);
        }
        if (desktop.includes('data-part="head"')) {
            const compact = new DOMParser().parseFromString(mobile, "image/svg+xml");
            expect(compact.querySelector('[data-part="head"] path')).not.toBeNull();
        }
        for (const svg of [desktop, mobile]) {
            expect(svg).toContain("<svg");
            expect(svg).not.toMatch(/<(?:script|image|animate|style|foreignObject)\b|(?:href|onload)=/i);
        }
    });

    it("puts the day 23 elf behind one box front, with gripping hands in front and a desktop-only lid", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(23, compact), "image/svg+xml");
            const elf = svg.querySelector('[data-part="box-elf"]');
            const front = svg.querySelector('[data-part="box-front"]');
            const hands = svg.querySelector('[data-part="box-hands"]');
            expect(svg.querySelectorAll('[data-part="open-gift-box"]')).toHaveLength(1);
            expect(elf?.querySelector('[data-part="head"]')).not.toBeNull();
            expect(elf?.getAttribute("clip-path")).toBe("url(#gift-box-elf-clip)");
            expect(elf?.compareDocumentPosition(front as Node)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
            expect(front?.compareDocumentPosition(hands as Node)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
            expect(hands?.querySelectorAll("path")).toHaveLength(3);
            expect(svg.querySelectorAll('[data-part="gift-lid"]')).toHaveLength(compact ? 0 : 1);
            expect(svg.querySelector('[data-part="gift-lid"] [data-part="bow"]') !== null).toBe(!compact);
            expect(svg.querySelector("image, animate, text, script")).toBeNull();
        }
    });

    it("attaches the Lucia crown to the head and tangled wire to the torso, not to an unrelated hand", () => {
        const lucia = new DOMParser().parseFromString(readSceneAsset(13, false), "image/svg+xml");
        const lights = new DOMParser().parseFromString(readSceneAsset(18, false), "image/svg+xml");
        expect(lucia.querySelector('[data-part="head"] [data-part="held-prop"] ellipse')).not.toBeNull();
        expect(lucia.querySelector('[data-part="right-hand"] [data-part="held-prop"] circle')).not.toBeNull();
        expect(lucia.querySelector('[data-part="hat"]')?.children).toHaveLength(0);
        expect(lights.querySelector('[data-part="body"] [data-part="held-prop"] path')).not.toBeNull();
    });

    it("puts the upside-down elf legs behind a single chimney front in both day 5 assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(5, compact), "image/svg+xml");
            const legs = svg.querySelector('[data-part="chimney-legs"]');
            const front = svg.querySelector('[data-part="chimney-front"]');
            expect(svg.querySelectorAll("[data-chimney-scene]")).toHaveLength(1);
            expect(legs?.querySelector('[data-part="left-boot"] path')).not.toBeNull();
            expect(legs?.querySelector('[data-part="right-boot"] path')).not.toBeNull();
            expect(legs?.compareDocumentPosition(front as Node)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
            expect(svg.querySelector('[data-part="head"], [data-part="held-prop"]')).toBeNull();
        }
    });

    it("keeps the day 7 elf, held roll and wrapped tree in one composition on mobile and desktop", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(7, compact), "image/svg+xml");
            expect(svg.querySelector('[data-part="decorated-tree"]')).not.toBeNull();
            expect(svg.querySelectorAll('[data-part="toilet-paper-garlands"] path')).toHaveLength(4);
            expect(svg.querySelector('[data-part="right-hand"] [data-part="held-toilet-roll"] ellipse')).not.toBeNull();
            expect(svg.querySelector('[data-part="tree-laugh"] [data-part="head"]')).not.toBeNull();
            expect(svg.querySelector('[data-part="face"] ellipse[cx="140"]')).toBeNull();
            expect(svg.querySelector('[data-part="left-foot"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="right-foot"] path')).not.toBeNull();
        }
    });

    it("keeps the day 10 pulling pose, rope and three gifts together in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(10, compact), "image/svg+xml");
            expect(svg.querySelector('[data-part="sled-elf"] [data-part="head"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="sled-rope"]')).not.toBeNull();
            expect(svg.querySelector('[data-part="gift-sled"] path')).not.toBeNull();
            expect(svg.querySelectorAll('[data-part="sled-cargo"] [data-part="sled-gift"]')).toHaveLength(3);
            expect(svg.querySelector('[data-part="sled-near-thigh"] [data-part="near-foot"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="sled-far-thigh"] [data-part="far-foot"] path')).not.toBeNull();
            const ids = [...svg.querySelectorAll("[id]")].map((element) => element.id);
            expect(new Set(ids).size).toBe(ids.length);
        }
    });

    it("keeps the seated day 15 elf, held pencil and checked scrolling list in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(15, compact), "image/svg+xml");
            expect(svg.querySelector('[data-part="long-checklist"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="near-hand"] [data-part="held-pencil"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="checklist-window"]')?.getAttribute("overflow")).toBe("hidden");
            expect(svg.querySelector('[data-part="checklist-items"]')?.getAttribute("transform")).toBe(
                "translate(0 -20)",
            );
            expect(svg.querySelectorAll('[data-part^="checklist-tick-"]')).toHaveLength(3);
            expect(svg.querySelector('[data-part="near-foot"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="far-foot"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="checklist-elf"] [data-part="head"] path')).not.toBeNull();
        }
    });

    it("keeps the reclining elf and hammock on mobile while simplifying the garland and steady bulbs", () => {
        const [desktop, mobile] = [false, true].map((compact) =>
            new DOMParser().parseFromString(readSceneAsset(24, compact), "image/svg+xml"),
        );
        for (const svg of [desktop, mobile]) {
            expect(svg.querySelectorAll('[data-part="candy-cane-post"]')).toHaveLength(2);
            expect(svg.querySelector('[data-part="garland-hammock"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="reclining-torso"] path')).not.toBeNull();
            expect(svg.querySelectorAll('[data-part="crossed-legs"] > g')).toHaveLength(2);
            expect(
                svg.querySelector('[data-part="head"] [data-part="face"] path[d="M179 178 Q188 185 197 177"]'),
            ).not.toBeNull();
            expect(svg.querySelector('[data-part="gingerbread"] path')).not.toBeNull();
            expect(
                svg.querySelector(
                    '[data-part="upper-body"], [data-part="far-thigh"], text, animate, animateTransform, set, style',
                ),
            ).toBeNull();
        }
        expect(mobile.querySelectorAll('[data-part="bulb"]').length).toBeGreaterThan(0);
        expect(mobile.querySelectorAll('[data-part="bulb"]').length).toBeLessThan(
            desktop.querySelectorAll('[data-part="bulb"]').length,
        );
        expect(desktop.querySelector('[data-part="garland-detail"]')).not.toBeNull();
        expect(mobile.querySelector('[data-part="garland-detail"]')).toBeNull();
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
