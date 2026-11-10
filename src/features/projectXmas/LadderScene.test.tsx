import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LadderGeometry } from "./geometry";
import LadderScene, { claimLadderPlayback } from "./LadderScene";

const motion = vi.hoisted(() => ({ render: vi.fn(() => true) }));
const createMotion = vi.hoisted(() => vi.fn());
vi.mock("./ladderMotion", () => ({ createLadderMotion: createMotion }));

const geometry: LadderGeometry = {
    top: { x: 620, y: 80 },
    bottom: { x: 668, y: 280 },
    length: 206,
    angle: -13.5,
    corridor: { left: 580, right: 708, top: 8, bottom: 288, width: 128, height: 280 },
};

beforeEach(() => {
    vi.useFakeTimers();
    sessionStorage.clear();
    createMotion.mockReturnValue(motion);
    motion.render.mockReturnValue(true);
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
});
afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
});

describe("guarded one-shot ladder", () => {
    it("does not animate with reduced motion or missing rig refs", () => {
        const reduced = render(<LadderScene geometry={geometry} date="reduce" reducedMotion />);
        expect(vi.getTimerCount()).toBe(0);
        reduced.unmount();
        createMotion.mockReturnValue(null);
        render(<LadderScene geometry={geometry} date="missing" reducedMotion={false} />);
        expect(vi.getTimerCount()).toBe(0);
    });

    it("finishes within 4800ms, cleans up and cannot replay on remount", () => {
        const view = render(<LadderScene geometry={geometry} date="once" reducedMotion={false} />);
        act(() => vi.advanceTimersByTime(20));
        expect(view.container.querySelector("svg")).toHaveAttribute("visibility", "visible");
        act(() => vi.advanceTimersByTime(4800));
        expect(view.container.querySelector("svg")).toHaveAttribute("visibility", "hidden");
        view.unmount();
        expect(vi.getTimerCount()).toBe(0);
        const remounted = render(<LadderScene geometry={geometry} date="once" reducedMotion={false} />);
        act(() => vi.advanceTimersByTime(20));
        expect(remounted.container.querySelector("svg")).toHaveAttribute("visibility", "hidden");
    });

    it("settles on visibility or reduced-motion changes and cancels all work on unmount", () => {
        const view = render(<LadderScene geometry={geometry} date="interrupt" reducedMotion={false} />);
        act(() => vi.advanceTimersByTime(20));
        fireEvent(document, new Event("visibilitychange"));
        expect(view.container.querySelector("svg")).toHaveAttribute("visibility", "hidden");
        view.rerender(<LadderScene geometry={geometry} date="interrupt-reduce" reducedMotion={false} />);
        act(() => vi.advanceTimersByTime(20));
        view.rerender(<LadderScene geometry={geometry} date="interrupt-reduce" reducedMotion />);
        expect(view.container.querySelector("svg")).toHaveAttribute("visibility", "hidden");
        view.unmount();
        expect(vi.getTimerCount()).toBe(0);
    });

    it("uses a memory guard when storage fails and respects a stored session marker", () => {
        sessionStorage.setItem("projectXmas:2026:stored:ladder", "true");
        expect(claimLadderPlayback("stored")).toBe(false);
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new Error("blocked");
        });
        expect(claimLadderPlayback("blocked")).toBe(true);
        expect(claimLadderPlayback("blocked")).toBe(false);
    });

    it("abandons motion rather than displaying a floating limb when contact cannot be solved", () => {
        motion.render.mockReturnValue(false);
        const view = render(<LadderScene geometry={geometry} date="contact" reducedMotion={false} />);
        act(() => vi.advanceTimersByTime(20));
        expect(view.container.querySelector("svg")).toHaveAttribute("visibility", "hidden");
        view.unmount();
        expect(vi.getTimerCount()).toBe(0);
    });
});
