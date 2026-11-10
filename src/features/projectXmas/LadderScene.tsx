"use client";

import { type JSX, useEffect, useId, useRef, useState } from "react";
import { CAMPAIGN_YEAR } from "./config";
import type { LadderGeometry } from "./geometry";
import { Drawing0, Drawing1, Drawing2 } from "./LadderArt.generated";
import { createLadderMotion } from "./ladderMotion";
import styles from "./ProjectXmasDecoration.module.css";

const played = new Set<string>();

export function claimLadderPlayback(date: string): boolean {
    const key = `projectXmas:${CAMPAIGN_YEAR}:${date}:ladder`;
    if (played.has(key)) {
        return false;
    }
    played.add(key);
    try {
        if (sessionStorage.getItem(key) === "true") {
            return false;
        }
        sessionStorage.setItem(key, "true");
    } catch {
        return true;
    }
    return true;
}

export default function LadderScene({
    geometry,
    date,
    reducedMotion,
}: Readonly<{ geometry: LadderGeometry; date: string; reducedMotion: boolean }>): JSX.Element | null {
    const root = useRef<SVGSVGElement>(null);
    const prefix = useId();
    const [active, setActive] = useState(false);

    useEffect(() => {
        if (reducedMotion || document.hidden) {
            return;
        }
        const svg = root.current;
        const motion = svg ? createLadderMotion(svg, geometry) : null;
        if (!motion) {
            return;
        }
        const started = performance.now();
        let frame = 0;
        let stopped = false;
        let claimed = false;
        function finish() {
            stopped = true;
            cancelAnimationFrame(frame);
            setActive(false);
        }
        function render(now: number) {
            if (stopped) {
                return;
            }
            if (!claimed) {
                claimed = claimLadderPlayback(date);
                if (!claimed) {
                    finish();
                    return;
                }
                setActive(true);
            }
            const elapsed = now - started;
            if (elapsed >= 4800 || !motion?.render(elapsed)) {
                finish();
                return;
            }
            frame = requestAnimationFrame(render);
        }
        frame = requestAnimationFrame(render);
        const timer = setTimeout(finish, 4800);
        document.addEventListener("visibilitychange", finish);
        window.addEventListener("pagehide", finish);
        return () => {
            stopped = true;
            cancelAnimationFrame(frame);
            clearTimeout(timer);
            document.removeEventListener("visibilitychange", finish);
            window.removeEventListener("pagehide", finish);
        };
    }, [date, geometry, reducedMotion]);

    return (
        <svg
            ref={root}
            className={styles.ladder}
            aria-hidden="true"
            focusable="false"
            data-xmas-ladder
            visibility={active && !reducedMotion ? "visible" : "hidden"}
        >
            <defs>
                <clipPath id={`${prefix}-light-reveal`}>
                    <rect data-light-reveal width={0} height={40} />
                </clipPath>
            </defs>
            <g
                data-ladder-frame
                transform={`translate(${geometry.bottom.x} ${geometry.bottom.y}) rotate(${geometry.angle})`}
            >
                <image
                    href="/projectXmas/ladder/straight-ladder.svg"
                    x={-16}
                    y={(-geometry.length * 232) / 224}
                    width={32}
                    height={(geometry.length * 240) / 224}
                    preserveAspectRatio="none"
                />
                <g data-climber>
                    <Drawing0 prefix={`${prefix}-a`} />
                </g>
                <g data-climber visibility="hidden">
                    <Drawing1 prefix={`${prefix}-b`} />
                </g>
            </g>
            <g
                data-lights
                transform={`translate(${geometry.top.x - 132} ${geometry.top.y - 28}) scale(${128 / 180})`}
                clipPath={`url(#${prefix}-light-reveal)`}
                opacity={0}
            >
                <Drawing2 prefix={`${prefix}-lights`} />
            </g>
        </svg>
    );
}
