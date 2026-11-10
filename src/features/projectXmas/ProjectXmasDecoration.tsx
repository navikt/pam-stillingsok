"use client";

import Image from "next/image";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { type Scene, sceneAsset } from "./calendar";
import { getLadderGeometry, isSafe, type LadderGeometry } from "./geometry";
import styles from "./ProjectXmasDecoration.module.css";

function UnavailableLadder() {
    return null;
}

const LadderScene = lazy(() => import("./LadderScene").catch(() => ({ default: UnavailableLadder })));
const protectedContent =
    "a, button, input, textarea, select, label, h1, h2, h3, p, [role='combobox'], [role='button'], [role='listbox'], [role='dialog']";

type DecorationProps = Readonly<{
    scene: Scene;
    card: HTMLElement;
    header: HTMLElement | null;
    inputAnchor: HTMLElement | null;
    results: HTMLElement | null;
    reducedMotion: boolean;
    date: string | null;
}>;

export function ProjectXmasDecoration({
    scene,
    card,
    header,
    inputAnchor,
    results,
    reducedMotion,
    date,
}: DecorationProps) {
    const [desktop, setDesktop] = useState(false);
    const [compact, setCompact] = useState(false);
    const [decoration, setDecoration] = useState<HTMLDivElement | null>(null);
    const [safe, setSafe] = useState(false);
    const [failedAsset, setFailedAsset] = useState<string | null>(null);
    const [ladder, setLadder] = useState<LadderGeometry | null>(null);
    const [interrupted, setInterrupted] = useState(false);
    const previousGeometry = useRef<LadderGeometry | null>(null);
    const useInput = desktop && !compact && scene.anchor === "input-end";
    const target = useInput ? inputAnchor : card;
    const mobile = !desktop || compact || scene.kind === "ladder-once";
    const asset = sceneAsset(scene.day, mobile);
    const anchor = useInput ? "input-end" : mobile ? "card-top-center" : scene.anchor;

    useEffect(() => {
        const media = matchMedia("(min-width: 1024px)");
        function updateDesktop() {
            setDesktop(media.matches);
            setCompact(false);
        }
        updateDesktop();
        media.addEventListener("change", updateDesktop);
        return () => media.removeEventListener("change", updateDesktop);
    }, []);

    useEffect(() => {
        if (!decoration || !target || !header || typeof ResizeObserver === "undefined") {
            setSafe(false);
            return;
        }
        const observer = new ResizeObserver(measure);
        let cancelled = false;
        function measure() {
            if (!decoration || !header) {
                return;
            }
            const content = [
                ...card.querySelectorAll<HTMLElement>(protectedContent),
                ...header.querySelectorAll<HTMLElement>(protectedContent),
                ...(results?.querySelectorAll<HTMLElement>(protectedContent) ?? []),
            ];
            for (const element of content) {
                observer.observe(element);
            }
            const bounds = decoration.getBoundingClientRect();
            const protectedRects = content.map((element) => element.getBoundingClientRect());
            const visible = isSafe(bounds, protectedRects, document.documentElement.clientWidth);
            setSafe(visible);
            if (!visible && desktop && !compact && bounds.width > 0) {
                setCompact(true);
            }
            const busy =
                Boolean(card.querySelector('[aria-expanded="true"], [role="listbox"]')) ||
                Boolean(results?.querySelector('[aria-expanded="true"]')) ||
                Boolean(document.querySelector('dialog[open], [role="dialog"]:not([aria-hidden="true"])')) ||
                Boolean(
                    document.activeElement?.closest(
                        'input, textarea, select, [role="combobox"], [contenteditable="true"]',
                    ),
                ) ||
                card.contains(document.activeElement);
            const nextLadder =
                scene.kind === "ladder-once" && desktop && !reducedMotion && !busy && inputAnchor && results
                    ? getLadderGeometry(
                          card.getBoundingClientRect(),
                          inputAnchor.getBoundingClientRect(),
                          results.getBoundingClientRect(),
                          protectedRects,
                          { width: document.documentElement.clientWidth, height: window.innerHeight },
                      )
                    : null;
            const unchanged = JSON.stringify(previousGeometry.current) === JSON.stringify(nextLadder);
            if (previousGeometry.current && !unchanged) {
                setInterrupted(true);
            }
            previousGeometry.current = nextLadder;
            setLadder((previous) => (unchanged ? previous : nextLadder));
        }
        function interrupt() {
            setInterrupted(true);
            setLadder(null);
            measure();
        }
        observer.observe(card);
        observer.observe(header);
        observer.observe(target);
        observer.observe(decoration);
        if (results) {
            observer.observe(results);
        }
        const mutations = new MutationObserver((records) => {
            if (
                records.every(
                    (record) =>
                        record.target instanceof Element &&
                        (record.target.closest("[data-project-xmas], [data-xmas-ladder]") ||
                            (record.type === "childList" &&
                                record.addedNodes.length + record.removedNodes.length > 0 &&
                                [...record.addedNodes, ...record.removedNodes].every(
                                    (node) =>
                                        node instanceof Element &&
                                        node.matches("[data-project-xmas], [data-xmas-ladder]"),
                                ))),
                )
            ) {
                return;
            }
            setInterrupted(true);
            measure();
        });
        mutations.observe(card, {
            childList: true,
            characterData: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["aria-expanded"],
        });
        mutations.observe(header, { childList: true, characterData: true, subtree: true });
        if (results) {
            mutations.observe(results, { childList: true, characterData: true, subtree: true });
        }
        window.addEventListener("resize", interrupt);
        window.addEventListener("scroll", interrupt, { passive: true, capture: true });
        document.addEventListener("focusin", interrupt);
        document.fonts?.addEventListener("loadingdone", interrupt);
        document.fonts?.ready.then(() => {
            if (!cancelled) {
                measure();
            }
        });
        measure();
        return () => {
            cancelled = true;
            observer.disconnect();
            mutations.disconnect();
            window.removeEventListener("resize", interrupt);
            window.removeEventListener("scroll", interrupt, true);
            document.removeEventListener("focusin", interrupt);
            document.fonts?.removeEventListener("loadingdone", interrupt);
        };
    }, [card, header, target, decoration, results, inputAnchor, desktop, compact, reducedMotion, scene.kind]);

    if (!target) {
        return null;
    }
    return (
        <>
            {createPortal(
                <div
                    ref={setDecoration}
                    aria-hidden="true"
                    data-project-xmas={scene.day}
                    data-compact={mobile}
                    data-placement={anchor}
                    className={`${styles.decoration} ${styles[anchor]} ${mobile ? styles.mobile : styles.desktop} ${safe && failedAsset !== asset ? styles.safe : ""}`}
                >
                    <Image
                        key={asset}
                        src={asset}
                        width={mobile ? 76 : useInput ? 80 : 128}
                        height={mobile ? 48 : useInput ? 50 : 80}
                        alt=""
                        unoptimized
                        onError={() => setFailedAsset(asset)}
                    />
                </div>,
                target,
            )}
            {scene.kind === "ladder-once" &&
                ladder &&
                !interrupted &&
                date &&
                createPortal(
                    <Suspense fallback={null}>
                        <LadderScene geometry={ladder} date={date} reducedMotion={reducedMotion} />
                    </Suspense>,
                    card,
                )}
        </>
    );
}
