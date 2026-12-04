"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Day } from "./calendar";
import { isSafe, type Rectangle } from "./geometry";
import { ProjectXmasFilterStack } from "./ProjectXmasFilterStack";
import { useProjectXmas } from "./ProjectXmasProvider";
import styles from "./ResidentScene.module.css";
import { residentCalendar } from "./residentCalendar";
import { SceneArt } from "./SceneArt.generated";
import { SnowballScene, snowballReleaseAngle } from "./SnowballScene";
import { getSnowballGeometry, type SnowballGeometry } from "./snowballMotion";

const protectedContent =
    "a, button, input, textarea, select, label, h1, h2, h3, p, [role='combobox'], [role='button'], [role='listbox'], [role='dialog']";

function rectangle(x: number, y: number, width: number, height: number): Rectangle {
    return { left: x, top: y, right: x + width, bottom: y + height, width, height };
}

export function ResidentScene({ day, card }: Readonly<{ day: Day; card: HTMLElement }>) {
    const xmas = useProjectXmas();
    const layers = useRef(new Map<string, HTMLDivElement>());
    const scene = residentCalendar.find((entry) => entry.day === day);
    const prefix = useId();
    const [compact, setCompact] = useState(false);
    const [snowball, setSnowball] = useState<SnowballGeometry | null>(null);

    useEffect(() => {
        if (!scene || typeof ResizeObserver === "undefined") {
            return;
        }
        let cancelled = false;
        let scheduled = 0;
        let stack: HTMLElement | null = null;
        if (scene.frame === "gift") {
            card.style.setProperty("--resident-window-color", getComputedStyle(card).backgroundColor);
            card.dataset.xmasWrapped = "true";
        }
        const observer = new ResizeObserver(schedule);
        function schedule() {
            cancelAnimationFrame(scheduled);
            scheduled = requestAnimationFrame(measure);
        }
        function measure() {
            if (cancelled || !scene) {
                return;
            }
            const desktop = matchMedia("(min-width: 1024px)").matches;
            setCompact(!desktop);
            const cardRect = card.getBoundingClientRect();
            if (cardRect.bottom < 0 || cardRect.top > window.innerHeight) {
                return;
            }
            const viewport = document.documentElement.clientWidth;
            stack = day === 2 ? card.querySelector<HTMLElement>("[data-xmas-stack]") : null;
            const input = card.querySelector<HTMLInputElement>(".search-combobox-input");
            const regions = [card.closest("main") ?? card, ...document.querySelectorAll("header")];
            // Only content near the card can overlap the decoration or the snowball's flight.
            const bandTop = cardRect.top - 240;
            const nearby = [
                ...regions.flatMap((region) => [...region.querySelectorAll<HTMLElement>(protectedContent)]),
                ...document.querySelectorAll<HTMLElement>(
                    "[data-project-xmas-preview] select, [data-project-xmas-preview] label",
                ),
            ].filter((element) => {
                const rect = element.getBoundingClientRect();
                return rect.bottom >= bandTop && rect.top <= cardRect.bottom;
            });
            const content = [
                ...new Set([
                    ...nearby,
                    ...document.querySelectorAll<HTMLElement>("[role='listbox'], [role='dialog'], dialog[open]"),
                ]),
            ].filter((element) => !stack?.contains(element) && element.getBoundingClientRect().width > 0);
            content.forEach((element) => {
                observer.observe(element);
            });
            const protectedRects = content.map((element) => element.getBoundingClientRect());
            const visiblePopup = content.some(
                (element) =>
                    element.matches("[role='listbox'], [role='dialog'], dialog[open]") &&
                    element.getBoundingClientRect().height > 0,
            );
            if (stack) {
                observer.observe(stack);
                let visible = false;
                if (desktop) {
                    const bounds = stack.getBoundingClientRect();
                    stack.style.setProperty("--xmas-stack-x", `${cardRect.width - bounds.width - 64}px`);
                    stack.style.setProperty("--xmas-stack-y", `${-bounds.height}px`);
                    let buttons = [...stack.querySelectorAll("button")].map((element) =>
                        element.getBoundingClientRect(),
                    );
                    if (buttons.length > 0) {
                        const bottom = Math.max(...buttons.map((button) => button.bottom));
                        stack.style.setProperty("--xmas-stack-y", `${-bounds.height + cardRect.top - bottom}px`);
                        buttons = [...stack.querySelectorAll("button")].map((element) =>
                            element.getBoundingClientRect(),
                        );
                        const left = Math.min(...buttons.map((button) => button.left));
                        const top = Math.min(...buttons.map((button) => button.top));
                        const right = Math.max(...buttons.map((button) => button.right));
                        const proposed = rectangle(left, top, right - left, cardRect.top - top);
                        visible = !visiblePopup && isSafe(proposed, protectedRects, viewport);
                        if (visible) {
                            protectedRects.push(...buttons);
                        }
                    }
                }
                stack.dataset.visible = String(visible);
                if (!visible && stack.contains(document.activeElement)) {
                    input?.focus({ preventScroll: true });
                }
            }
            for (const [id, layer] of layers.current) {
                let bounds: Rectangle;
                let omit = false;
                if (id.startsWith("edge-")) {
                    const edge = id.slice(5);
                    const thickness =
                        scene.frame === "lights" ? (desktop ? 20 : 10) : !desktop || scene.frame === "yarn" ? 4 : 8;
                    bounds =
                        edge === "top"
                            ? rectangle(
                                  cardRect.left,
                                  cardRect.top - (scene.frame === "lights" ? thickness * 0.3 : 0),
                                  cardRect.width,
                                  thickness,
                              )
                            : edge === "bottom"
                              ? rectangle(cardRect.left, cardRect.bottom - thickness, cardRect.width, thickness)
                              : edge === "left"
                                ? rectangle(cardRect.left, cardRect.top, thickness, cardRect.height)
                                : rectangle(cardRect.right - thickness, cardRect.top, thickness, cardRect.height);
                    omit =
                        (!desktop && scene.frame === "paper" && ["top", "right"].includes(edge)) ||
                        (scene.frame === "lights" && edge !== "top") ||
                        (scene.frame === "yarn" && ["left", "bottom"].includes(edge));
                } else {
                    let width = desktop ? scene.width : scene.compactWidth;
                    let height = desktop ? scene.height : scene.compactHeight;
                    let left =
                        day === 2 && desktop
                            ? cardRect.left + cardRect.width * 0.45 - width / 2
                            : cardRect.right - width - 24;
                    if (day >= 23) {
                        if (!desktop && viewport < 359) {
                            width = 52;
                            height = 32.5;
                        }
                        left = desktop
                            ? cardRect.right - width - 64
                            : cardRect.left + cardRect.width * (viewport < 359 ? 0.7 : 0.65) - width / 2;
                    }
                    bounds = rectangle(left, cardRect.top - height * scene.contact, width, height);
                    if (!isSafe(bounds, protectedRects, viewport)) {
                        // When the card sits close to the header, place the figure in the widest free gap of the header row.
                        const row = protectedRects
                            .filter(
                                (rect) =>
                                    rect.bottom > bounds.top && rect.top < cardRect.top && rect.width < viewport / 2,
                            )
                            .sort((a, b) => a.left - b.left);
                        const gaps: [number, number][] = [];
                        let cursor = 0;
                        for (const rect of [...row, { left: viewport, right: viewport }]) {
                            if (rect.left > cursor) {
                                gaps.push([cursor, rect.left]);
                            }
                            cursor = Math.max(cursor, rect.right);
                        }
                        const preferred = bounds.left + width / 2;
                        const candidates = gaps
                            .map(([start, end]) => [Math.max(start, cardRect.left), Math.min(end, cardRect.right)])
                            .map(([start, end]) => ({ start, end, scale: Math.min(1, (end - start - 24) / width) }))
                            .filter(({ scale }) => scale >= 0.6)
                            .map(({ start, end, scale }) =>
                                rectangle(
                                    (start + end - width * scale) / 2,
                                    cardRect.top - height * scale * scene.contact,
                                    width * scale,
                                    height * scale,
                                ),
                            )
                            .filter((candidate) => isSafe(candidate, protectedRects, viewport))
                            .sort(
                                (a, b) =>
                                    b.width - a.width ||
                                    Math.abs(a.left + a.width / 2 - preferred) -
                                        Math.abs(b.left + b.width / 2 - preferred),
                            );
                        if (candidates[0]) {
                            bounds = candidates[0];
                        }
                    }
                    if (!isSafe(bounds, protectedRects, viewport)) {
                        const fallback = rectangle(
                            cardRect.right - (desktop ? 64 : 40) - 24,
                            cardRect.top - (desktop ? 96 : 60) * scene.contact,
                            desktop ? 64 : 40,
                            desktop ? 96 : 60,
                        );
                        if (isSafe(fallback, protectedRects, viewport)) {
                            bounds = fallback;
                        }
                    }
                }
                for (const [name, value] of Object.entries({
                    x: bounds.left - cardRect.left,
                    y: bounds.top - cardRect.top,
                    width: bounds.width,
                    height: bounds.height,
                })) {
                    layer.style.setProperty(`--resident-${name}`, `${value}px`);
                }
                layer.dataset.visible = String(!omit && !visiblePopup && isSafe(bounds, protectedRects, viewport));
            }
            if (day === 17) {
                const figure = layers.current.get("figure");
                const arm = figure?.querySelector<SVGGElement>('[data-part="right-arm"]');
                const ball = figure?.querySelector<SVGGElement>('[data-part="held-prop"]');
                let next: SnowballGeometry | null = null;
                if (figure?.dataset.visible === "true" && arm && ball) {
                    const baseline = arm.getAttribute("transform") ?? "";
                    arm.setAttribute("transform", `rotate(${snowballReleaseAngle} 190 244)`);
                    const release = ball.getBoundingClientRect();
                    arm.setAttribute("transform", baseline);
                    next = getSnowballGeometry(
                        cardRect,
                        { x: release.left + release.width / 2, y: release.top + release.height / 2 },
                        protectedRects,
                        { width: viewport, height: window.innerHeight },
                    );
                }
                setSnowball((previous) => (JSON.stringify(previous) === JSON.stringify(next) ? previous : next));
            }
        }
        observer.observe(card);
        const mutations = new MutationObserver((records) => {
            if (
                records.some(
                    (record) => !(record.target instanceof Element) || !record.target.closest("[data-resident-piece]"),
                )
            ) {
                schedule();
            }
        });
        mutations.observe(document.body, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["aria-expanded", "open"],
        });
        window.addEventListener("resize", schedule);
        window.addEventListener("scroll", schedule, { passive: true, capture: true });
        document.fonts?.addEventListener("loadingdone", schedule);
        document.fonts?.ready.then(() => {
            if (!cancelled) {
                schedule();
            }
        });
        measure();
        return () => {
            cancelled = true;
            cancelAnimationFrame(scheduled);
            observer.disconnect();
            mutations.disconnect();
            window.removeEventListener("resize", schedule);
            window.removeEventListener("scroll", schedule, true);
            document.fonts?.removeEventListener("loadingdone", schedule);
            delete card.dataset.xmasWrapped;
            card.style.removeProperty("--resident-window-color");
            if (stack) {
                stack.dataset.visible = "false";
                stack.style.removeProperty("--xmas-stack-x");
                stack.style.removeProperty("--xmas-stack-y");
            }
        };
    }, [scene, day, card]);

    if (!scene) {
        return null;
    }
    return createPortal(
        <>
            <div aria-hidden="true" data-project-xmas={day} data-resident-scene={day} data-placement="card-top-end">
                <div
                    ref={(element) => {
                        if (element) {
                            layers.current.set("figure", element);
                        } else {
                            layers.current.delete("figure");
                        }
                    }}
                    data-resident-piece="figure"
                    data-motion={scene.motion}
                    data-reduced-motion={xmas?.reducedMotion ?? true}
                    className={`${styles.piece} ${styles[scene.motion] ?? ""}`}
                >
                    <SceneArt day={day} prefix={prefix} compact={compact} />
                </div>
                {day === 17 && (
                    <SnowballScene card={card} geometry={snowball} reducedMotion={xmas?.reducedMotion ?? true} />
                )}
                {scene.frame &&
                    ["top", "bottom", "left", "right"].map((edge) => (
                        <div
                            key={edge}
                            ref={(element) => {
                                if (element) {
                                    layers.current.set(`edge-${edge}`, element);
                                } else {
                                    layers.current.delete(`edge-${edge}`);
                                }
                            }}
                            data-resident-piece={`edge-${edge}`}
                            className={`${styles.edge} ${styles[scene.frame ?? ""]}`}
                        />
                    ))}
            </div>
            {day === 2 && <ProjectXmasFilterStack />}
        </>,
        card,
    );
}
