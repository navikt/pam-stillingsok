"use client";

import { useEffect, useRef } from "react";
import styles from "./ResidentScene.module.css";
import { SnowballSplatArt } from "./SnowballArt.generated";
import { type SnowballGeometry, snowballPoint } from "./snowballMotion";

export const snowballReleaseAngle = -20;

export function SnowballScene({
    card,
    geometry,
    reducedMotion,
}: Readonly<{ card: HTMLElement; geometry: SnowballGeometry | null; reducedMotion: boolean }>) {
    const root = useRef<SVGSVGElement>(null);
    const played = useRef(false);

    useEffect(() => {
        const svg = root.current;
        const elf = card.querySelector<SVGSVGElement>("[data-snowball-elf]");
        const arm = elf?.querySelector<SVGGElement>('[data-part="right-arm"]');
        const handBall = elf?.querySelector<SVGGElement>('[data-part="held-prop"]');
        const head = elf?.querySelector<SVGGElement>('[data-part="head"]');
        const ball = svg?.querySelector<SVGGElement>("[data-snowball-flight]");
        const splat = svg?.querySelector<SVGGElement>("[data-snowball-splat]");
        const burst = svg?.querySelector<SVGGElement>("[data-snowball-burst]");
        if (!svg || !geometry || !arm || !handBall || !head || !ball || !splat || !burst) {
            return;
        }
        const headBaseline = head.getAttribute("transform") ?? "";
        let frame = 0;
        let stopped = false;
        let started: number | null = null;
        function settle() {
            stopped = true;
            cancelAnimationFrame(frame);
            arm?.setAttribute("transform", "rotate(-12 190 244)");
            head?.setAttribute("transform", headBaseline);
            handBall?.setAttribute("visibility", "hidden");
            ball?.setAttribute("visibility", "hidden");
            burst?.setAttribute("opacity", "0");
            splat?.setAttribute("transform", "scale(1)");
            splat?.setAttribute("opacity", "1");
            if (svg) {
                svg.dataset.phase = "settled";
            }
        }
        function interrupt() {
            if (!stopped) {
                played.current = true;
                settle();
            }
        }
        function onFocus() {
            if (card.contains(document.activeElement)) {
                interrupt();
            }
        }
        function render(now: number) {
            if (stopped || !svg || !geometry || !arm || !handBall || !head || !ball || !splat || !burst) {
                return;
            }
            started ??= now;
            played.current = true;
            const elapsed = now - started;
            const release = 1150;
            const impact = 2050;
            splat.setAttribute("opacity", elapsed >= impact ? "1" : "0");
            handBall.setAttribute("visibility", elapsed < release ? "visible" : "hidden");
            ball.setAttribute("visibility", elapsed >= release && elapsed < impact ? "visible" : "hidden");
            if (elapsed < release) {
                svg.dataset.phase = "windup";
                const windup = Math.max(0, Math.min(1, (elapsed - 350) / 550));
                const throwProgress = Math.max(0, (elapsed - 900) / 250);
                const angle = 38 * Math.sin((windup * Math.PI) / 2) + (snowballReleaseAngle - 38) * throwProgress ** 2;
                arm.setAttribute("transform", `rotate(${angle} 190 244)`);
                head.setAttribute("transform", `${headBaseline} rotate(${-windup * 6} 160 228)`);
            } else if (elapsed < impact) {
                svg.dataset.phase = "flight";
                const progress = (elapsed - release) / (impact - release);
                const point = snowballPoint(geometry, progress);
                ball.setAttribute("transform", `translate(${point.x} ${point.y})`);
                const recovery = Math.min(1, (elapsed - release) / 450);
                arm.setAttribute(
                    "transform",
                    `rotate(${snowballReleaseAngle + (-12 - snowballReleaseAngle) * recovery} 190 244)`,
                );
                head.setAttribute("transform", `${headBaseline} rotate(${-6 * (1 - recovery)} 160 228)`);
            } else {
                svg.dataset.phase = "impact";
                const progress = Math.min(1, (elapsed - impact) / 450);
                const scale = 1 + Math.sin(progress * Math.PI * 2) * (1 - progress) * 0.25;
                splat.setAttribute("transform", `scale(${scale})`);
                burst.setAttribute("opacity", String(1 - progress));
                burst.setAttribute("transform", `scale(${((0.5 + progress) * geometry.width) / 100})`);
            }
            if (elapsed >= 2700) {
                settle();
                return;
            }
            frame = requestAnimationFrame(render);
        }
        if (
            reducedMotion ||
            !geometry.animate ||
            played.current ||
            document.hidden ||
            card.contains(document.activeElement)
        ) {
            settle();
        } else {
            frame = requestAnimationFrame(render);
        }
        document.addEventListener("visibilitychange", interrupt);
        document.addEventListener("focusin", onFocus);
        window.addEventListener("pagehide", interrupt);
        window.addEventListener("resize", interrupt);
        window.addEventListener("scroll", interrupt, { passive: true, capture: true });
        return () => {
            settle();
            document.removeEventListener("visibilitychange", interrupt);
            document.removeEventListener("focusin", onFocus);
            window.removeEventListener("pagehide", interrupt);
            window.removeEventListener("resize", interrupt);
            window.removeEventListener("scroll", interrupt, true);
        };
    }, [card, geometry, reducedMotion]);

    if (!geometry) {
        return null;
    }
    return (
        <svg
            ref={root}
            className={styles.snowball}
            aria-hidden="true"
            focusable="false"
            data-snowball-scene
            data-can-animate={geometry.animate}
        >
            <g data-snowball-flight visibility="hidden">
                <circle r="7" fill="#FFFDF4" stroke="#CDDCD6" strokeWidth="1" />
                <path d="M-4 2 Q-1 6 3 4" fill="none" stroke="#DEE8E2" strokeWidth="1" />
            </g>
            <g transform={`translate(${geometry.end.x} ${geometry.end.y})`}>
                <g data-snowball-splat opacity={reducedMotion || !geometry.animate ? 1 : 0}>
                    <g transform={`scale(${geometry.width / 160} ${geometry.height / 100}) translate(-80 -50)`}>
                        <SnowballSplatArt />
                    </g>
                </g>
                <g data-snowball-burst opacity="0" fill="#FFFDF4" stroke="#CDDCD6" strokeWidth="1">
                    <circle cx="-24" cy="-10" r="3" />
                    <circle cx="19" cy="-20" r="2" />
                    <circle cx="29" cy="4" r="3" />
                    <circle cx="-13" cy="22" r="2" />
                </g>
            </g>
        </svg>
    );
}
