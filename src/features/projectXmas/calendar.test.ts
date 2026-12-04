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

    it("attaches the Lucia crown to the head, not to an unrelated hand", () => {
        const lucia = new DOMParser().parseFromString(readSceneAsset(13, false), "image/svg+xml");
        expect(lucia.querySelector('[data-part="head"] [data-part="held-prop"] ellipse')).not.toBeNull();
        expect(lucia.querySelector('[data-part="right-hand"] [data-part="held-prop"] circle')).not.toBeNull();
        expect(lucia.querySelector('[data-part="hat"]')?.children).toHaveLength(0);
    });

    it("lets the day 18 elf hold a lit coil that is plugged into a power strip", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(18, compact), "image/svg+xml");
            expect(svg.querySelector("[data-string-lights-scene]")).not.toBeNull();
            expect(svg.querySelectorAll('[data-part="scene-lights"] [data-part="light-bulb"]').length).toBeGreaterThan(
                4,
            );
            expect(svg.querySelector('[data-part="power-strip"]')).not.toBeNull();
            expect(svg.querySelector('[data-part="plug-spark"]')).not.toBeNull();
        }
    });

    it("lets the day 19 elf stamp CVs for a queue of job-seeking gingerbread men", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(19, compact), "image/svg+xml");
            expect(svg.querySelector("[data-hiring-scene]")).not.toBeNull();
            expect(svg.querySelectorAll('[data-part="cookie-queue"] [data-part="cookie-hop"]')).toHaveLength(5);
            expect(
                svg.querySelector('[data-part="near-forearm"] [data-part="stamp-slam"] [data-part="job-stamp"]'),
            ).not.toBeNull();
            expect(svg.querySelector('[data-part="hiring-desk"]')).not.toBeNull();
        }
    });

    it("keeps the day 7 elf proudly showing off a fully gift-wrapped office in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(7, compact), "image/svg+xml");
            const office = svg.querySelector('[data-part="wrapped-office"]');
            for (const item of ["clock", "cabinet", "desk", "monitor", "mug", "chair"]) {
                expect(office?.querySelector(`[data-part="wrapped-${item}"]`)).not.toBeNull();
            }
            expect(svg.querySelectorAll("pattern")).toHaveLength(3);
            expect(svg.querySelectorAll('[data-part="office-bow"]').length).toBeGreaterThanOrEqual(6);
            const elf = svg.querySelector('[data-part="proud-elf"]');
            expect(elf?.querySelector('[data-part="head"] path')).not.toBeNull();
            const cheer = elf?.querySelector('[data-part="tape-cheer"]');
            expect(cheer?.getAttribute("transform")).toBeNull();
            expect(cheer?.querySelector('[data-part="tape-dispenser"] circle')).not.toBeNull();
            expect(svg.querySelector('[data-part="empty-rolls"] rect')).not.toBeNull();
        }
    });

    it("keeps the day 8 elf searching a sack full of jobs with a saved job ad in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(8, compact), "image/svg+xml");
            const jobs = svg.querySelector('[data-part="sack-jobs"]');
            expect(jobs?.getAttribute("transform")).toBeNull();
            for (const job of ["paintbrush", "wrench", "laptop", "chef-hat", "hard-hat"]) {
                expect(jobs?.querySelector(`[data-part="job-${job}"] path`)).not.toBeNull();
            }
            expect(svg.querySelector('[data-part="job-stethoscope"] circle')).not.toBeNull();
            expect(svg.querySelector('[data-part="sack-search-icon"] circle')).not.toBeNull();
            expect(svg.querySelector('[data-part="job-card-float"]')?.getAttribute("transform")).toBeNull();
            expect(svg.querySelector('[data-part="job-card"] [data-part="saved-heart"]')).not.toBeNull();
            const sweep = svg.querySelector('[data-part="searching-elf"] [data-part="magnifier-sweep"]');
            expect(sweep?.getAttribute("transform")).toBeNull();
            expect(sweep?.querySelector('[data-part="magnifier"] circle')).not.toBeNull();
        }
    });

    it("keeps the day 9 elf, tangled paper chain and glue spill together in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(9, compact), "image/svg+xml");
            expect(svg.querySelectorAll('[data-part="chain-heap"] ellipse').length).toBeGreaterThan(50);
            expect(svg.querySelector('[data-part="paper-chain"] ellipse')).not.toBeNull();
            expect(svg.querySelector('[data-part="near-hand"] [data-part="held-glue"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="glue-squeeze"] [data-part="near-hand"]')).not.toBeNull();
            expect(svg.querySelector('[data-part="glue-puddle"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="glue-drop"]')).not.toBeNull();
            expect(svg.querySelector('[data-part="new-link"] ellipse')).not.toBeNull();
            expect(svg.querySelector('[data-part="glue-chain-elf"] [data-part="head"] path')).not.toBeNull();
        }
    });

    it("keeps the day 11 elf on the sled, sliding down a self-made snow hill in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(11, compact), "image/svg+xml");
            const slide = svg.querySelector('[data-part="sled-slide"]');
            expect(svg.querySelector('[data-part="snow-hill"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="snow-shovel"] path')).not.toBeNull();
            expect(slide?.getAttribute("transform")).toBeNull();
            expect(slide?.querySelector('[data-part="downhill-sled"] path')).not.toBeNull();
            expect(slide?.querySelector('[data-part="sled-elf"] [data-part="head"] path')).not.toBeNull();
            expect(slide?.querySelector('[data-part="sled-cheer"] [data-part="near-hand"]')).not.toBeNull();
            expect(slide?.querySelectorAll('[data-part="snow-spray"] circle')).toHaveLength(4);
        }
    });

    it("keeps the day 16 elf piping icing on a Nav gingerbread house with melis mess in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(16, compact), "image/svg+xml");
            const house = svg.querySelector('[data-part="gingerbread-house"]');
            expect(house?.querySelectorAll('[data-part="nav-icing"] path')).toHaveLength(3);
            expect(house?.querySelectorAll('[data-part="nonstop"] circle').length).toBeGreaterThan(4);
            expect(house?.querySelectorAll('[data-part="chocolate"] rect').length).toBeGreaterThan(0);
            expect(house?.querySelector('[data-part="fresh-icing"]')?.getAttribute("pathLength")).toBe("1");
            expect(svg.querySelectorAll('[data-part="melis-spill"] path').length).toBeGreaterThan(1);
            expect(svg.querySelector('[data-part="melis-bag"] path')).not.toBeNull();
            const elf = svg.querySelector('[data-part="gingerbread-elf"]');
            expect(elf?.querySelector('[data-part="head"] path')).not.toBeNull();
            expect(elf?.querySelector('[data-part="icing-squeeze"] [data-part="held-icing-bag"] path')).not.toBeNull();
            expect(svg.querySelector("text")).toBeNull();
        }
    });

    it("keeps the day 5 giant snowman, dream bubble and proud elf together in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(5, compact), "image/svg+xml");
            const snowman = svg.querySelector('[data-part="big-snowman"]');
            expect(snowman?.querySelectorAll('[data-part="snow-ball"]')).toHaveLength(3);
            expect(snowman?.querySelector('[data-part="snowman-hat"] [data-part="snowman-pompom"]')).not.toBeNull();
            expect(snowman?.querySelector('[data-part="snowman-wave"]')?.getAttribute("transform")).toBeNull();
            const dream = svg.querySelector('[data-part="dream-bubble"]');
            expect(dream?.querySelectorAll('[data-part="dream-trail"] circle')).toHaveLength(3);
            for (const part of ["dream-sun", "dream-ice-cream", "dream-briefcase"]) {
                expect(dream?.querySelector(`[data-part="dream-cloud"] [data-part="${part}"]`)).not.toBeNull();
            }
            const elf = svg.querySelector('[data-part="snowman-elf"]');
            expect(elf?.querySelector('[data-part="head"] path')).not.toBeNull();
            expect(elf?.querySelector('[data-part="snowman-cheer"] [data-part="near-hand"]')).not.toBeNull();
            expect(svg.querySelector("text")).toBeNull();
        }
    });

    it("keeps the day 21 elf balancing on top of a swaying gift tower in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(21, compact), "image/svg+xml");
            const tower = svg.querySelector('[data-part="gift-tower"]');
            const sway = tower?.querySelector('[data-part="tower-sway"]');
            expect(tower?.querySelectorAll('[data-part="tower-gift"]')).toHaveLength(5);
            expect(sway?.getAttribute("transform")).toBeNull();
            expect(sway?.querySelectorAll('[data-part="tower-gift"]')).toHaveLength(4);
            const wobble = sway?.querySelector('[data-part="elf-wobble"]');
            expect(wobble?.getAttribute("transform")).toBeNull();
            expect(wobble?.querySelector('[data-part="balancing-elf"] [data-part="head"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="fallen-gift"] rect')).not.toBeNull();
        }
    });

    it("keeps the day 22 elf on a wobbly step ladder reaching the star towards the tree top in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(22, compact), "image/svg+xml");
            expect(svg.querySelector('[data-part="christmas-tree"] path')).not.toBeNull();
            const wobble = svg.querySelector('[data-part="ladder-wobble"]');
            expect(wobble?.getAttribute("transform")).toBeNull();
            expect(wobble?.querySelector('[data-part="step-ladder"] path')).not.toBeNull();
            const elf = wobble?.querySelector('[data-part="ladder-elf"]');
            expect(elf?.querySelector('[data-part="head"] path')).not.toBeNull();
            expect(elf?.querySelector('[data-part="star-reach"] [data-part="held-star"] path')).not.toBeNull();
            expect(svg.querySelectorAll('[data-part="star-sparkle"] path')).toHaveLength(2);
        }
    });

    it("keeps the day 14 elf hauling a freshly cut tree home from the forest in both static assets", () => {
        for (const compact of [false, true]) {
            const svg = new DOMParser().parseFromString(readSceneAsset(14, compact), "image/svg+xml");
            expect(svg.querySelector('[data-part="forest"] path')).not.toBeNull();
            expect(svg.querySelector('[data-part="forest-stump"] ellipse')).not.toBeNull();
            const tree = svg.querySelector('[data-part="dragged-tree"]');
            expect(tree?.getAttribute("transform")).toBeNull();
            expect(tree?.querySelector('[data-part="bullfinch"] circle')).not.toBeNull();
            expect(tree?.querySelectorAll("circle[r='6'], circle[r='7']")).toHaveLength(0);
            expect(svg.querySelector('[data-part="haul-rope"]')).not.toBeNull();
            const trudge = svg.querySelector('[data-part="elf-trudge"]');
            expect(trudge?.getAttribute("transform")).toBeNull();
            expect(trudge?.querySelector('[data-part="hauling-elf"] [data-part="head"] path')).not.toBeNull();
            expect(trudge?.querySelector('[data-part="rope-grip"]')).not.toBeNull();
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
