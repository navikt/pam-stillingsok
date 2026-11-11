import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SnowballElfArt } from "./SnowballArt.generated";
import { SnowballScene } from "./SnowballScene";
import { getSnowballGeometry, type SnowballGeometry, snowballPoint } from "./snowballMotion";

const cardRect = new DOMRect(240, 588, 800, 228);
const start = { x: 196, y: 747 };
const viewport = { width: 1280, height: 1000 };
const geometry = getSnowballGeometry(cardRect, start, [], viewport) as SnowballGeometry;

function fixture(reducedMotion = false) {
    const card = document.createElement("div");
    document.body.append(card);
    return {
        card,
        ...render(
            <>
                <input aria-label="Search" />
                <SnowballElfArt prefix="test" />
                <SnowballScene card={card} geometry={geometry} reducedMotion={reducedMotion} />
            </>,
            { container: card },
        ),
    };
}

beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(document, "hidden", "get").mockReturnValue(false);
});

afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
});

describe("December 17 snowball", () => {
    it("routes around the heading and preview controls, falling back when no clear route or corner exists", () => {
        const heading = new DOMRect(272, 612, 243, 40);
        const preview = new DOMRect(16, 504, 352, 32);
        const safe = getSnowballGeometry(cardRect, start, [heading, preview], viewport);
        expect(safe?.animate).toBe(true);
        if (safe) {
            expect(snowballPoint(safe, 0)).toEqual({ x: start.x - cardRect.left, y: start.y - cardRect.top });
            expect(snowballPoint(safe, 1)).toEqual(safe.end);
        }
        const blocked = getSnowballGeometry(cardRect, start, [new DOMRect(400, 0, 100, 1000)], viewport);
        expect(blocked?.animate).toBe(false);
        expect(getSnowballGeometry(cardRect, start, [new DOMRect(980, 588, 60, 60)], viewport)).toBeNull();
    });

    it("winds up an articulated arm, releases its ball and leaves one persistent splat after a single throw", () => {
        const view = fixture();
        const scene = view.card.querySelector("[data-snowball-scene]");
        const ball = view.card.querySelector("[data-snowball-flight]");
        const held = view.card.querySelector('[data-part="held-prop"]');
        const arm = view.card.querySelector('[data-part="right-arm"]');
        act(() => vi.advanceTimersByTime(800));
        expect(scene).toHaveAttribute("data-phase", "windup");
        expect(arm?.getAttribute("transform")).not.toBe("rotate(0 190 244)");
        expect(held).toHaveAttribute("visibility", "visible");
        act(() => vi.advanceTimersByTime(700));
        expect(scene).toHaveAttribute("data-phase", "flight");
        expect(held).toHaveAttribute("visibility", "hidden");
        expect(ball).toHaveAttribute("visibility", "visible");
        expect(ball).toHaveAttribute("transform", expect.stringContaining("translate("));
        act(() => vi.advanceTimersByTime(1500));
        expect(scene).toHaveAttribute("data-phase", "settled");
        expect(ball).toHaveAttribute("visibility", "hidden");
        expect(view.card.querySelector("[data-snowball-splat]")).toHaveAttribute("opacity", "1");
        fireEvent(window, new Event("resize"));
        act(() => vi.advanceTimersByTime(5000));
        expect(scene).toHaveAttribute("data-phase", "settled");
        view.unmount();
        expect(vi.getTimerCount()).toBe(0);
    });

    it("shows the static final pose without scheduling motion when reduced motion is requested", () => {
        const view = fixture(true);
        expect(view.card.querySelector("[data-snowball-scene]")).toHaveAttribute("data-phase", "settled");
        expect(view.card.querySelector('[data-part="held-prop"]')).toHaveAttribute("visibility", "hidden");
        expect(view.card.querySelector("[data-snowball-splat]")).toHaveAttribute("opacity", "1");
        expect(vi.getTimerCount()).toBe(0);
    });

    it("settles immediately when search receives focus, retaining focus and cancelling every animation frame", () => {
        const request = vi.spyOn(window, "requestAnimationFrame");
        const view = fixture();
        act(() => vi.advanceTimersByTime(1500));
        expect(view.card.querySelector("[data-snowball-scene]")).toHaveAttribute("data-phase", "flight");
        const input = view.getByRole("textbox", { name: "Search" });
        act(() => input.focus());
        expect(input).toHaveFocus();
        expect(view.card.querySelector("[data-snowball-scene]")).toHaveAttribute("data-phase", "settled");
        expect(view.card.querySelector("[data-snowball-flight]")).toHaveAttribute("visibility", "hidden");
        const requests = request.mock.calls.length;
        act(() => vi.advanceTimersByTime(1000));
        expect(request).toHaveBeenCalledTimes(requests);
        view.unmount();
    });
});
