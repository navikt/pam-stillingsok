import type { LadderGeometry } from "./geometry";

type Limb = Readonly<{
    tip: SVGGraphicsElement;
    joints: readonly SVGGraphicsElement[];
    point: DOMPoint;
    side: "left" | "right";
    hand: boolean;
}>;

export function createLadderMotion(root: SVGSVGElement, geometry: LadderGeometry) {
    const ladder = root.querySelector<SVGGElement>("[data-ladder-frame]");
    const poses = [...root.querySelectorAll<SVGGElement>("[data-climber]")];
    const lights = root.querySelector<SVGGElement>("[data-lights]");
    if (!ladder || !lights || poses.length !== 2 || typeof ladder.getScreenCTM !== "function") {
        return null;
    }
    const baselines = new Map(
        poses.flatMap((pose) =>
            [...pose.querySelectorAll<SVGGElement>("[data-part]")].map(
                (part) => [part, part.getAttribute("transform") ?? ""] as const,
            ),
        ),
    );
    const rigs = poses.map((pose) => {
        const limbs: Limb[] = [];
        for (const side of ["left", "right"] as const) {
            for (const hand of [false, true]) {
                const tip = pose.querySelector<SVGGraphicsElement>(`[data-part="${side}-${hand ? "hand" : "foot"}"]`);
                const upper = pose.querySelector<SVGGraphicsElement>(
                    `[data-part="${side}-${hand ? "upper-arm" : "thigh"}"]`,
                );
                const lower = pose.querySelector<SVGGraphicsElement>(
                    `[data-part="${side}-${hand ? "forearm" : "shin"}"]`,
                );
                if (!tip || !upper || !lower) {
                    return null;
                }
                limbs.push({
                    tip,
                    joints: hand ? [lower, upper] : [tip, lower, upper],
                    point: new DOMPoint(0, hand ? 45 : 24),
                    side,
                    hand,
                });
            }
        }
        return limbs;
    });
    if (rigs.some((rig) => rig === null)) {
        return null;
    }

    function pin(limb: Limb, target: DOMPoint): boolean {
        for (let attempt = 0; attempt < 40; attempt++) {
            for (const joint of limb.joints) {
                const matrix = joint.getScreenCTM();
                const tipMatrix = limb.tip.getScreenCTM();
                if (!matrix || !tipMatrix) {
                    return false;
                }
                const localTarget = target.matrixTransform(matrix.inverse());
                const localTip = limb.point.matrixTransform(tipMatrix).matrixTransform(matrix.inverse());
                const angle =
                    ((Math.atan2(localTarget.y, localTarget.x) - Math.atan2(localTip.y, localTip.x)) * 180) / Math.PI;
                joint.setAttribute("transform", `${joint.getAttribute("transform") ?? ""} rotate(${angle})`);
            }
        }
        const matrix = limb.tip.getScreenCTM();
        if (!matrix) {
            return false;
        }
        const contact = limb.point.matrixTransform(matrix);
        return Math.hypot(contact.x - target.x, contact.y - target.y) < 1;
    }

    return {
        render(elapsed: number): boolean {
            const phase = Math.max(0, Math.min(4, ((elapsed - 300) / 1800) * 4));
            const step = Math.min(3, Math.floor(phase));
            const moving = phase === 4 ? 1 : Math.min(1, (phase - step) / 0.75);
            const leftRung = 218 - 44 * (step + Math.min(1, moving * 2));
            const rightRung = 196 - 44 * (step + Math.max(0, moving * 2 - 1));
            const averageRung = (leftRung + rightRung) / 2;
            const y = ((averageRung - 232) / 224) * geometry.length;
            const scale = geometry.length / 800;
            const poseIndex = step % 2;
            for (const [part, baseline] of baselines) {
                part.setAttribute("transform", baseline);
            }
            poses.forEach((pose, index) => {
                pose.setAttribute("visibility", elapsed < 2100 && index === poseIndex ? "visible" : "hidden");
                pose.setAttribute("transform", `translate(0 ${y}) scale(${scale}) translate(-160 -360)`);
            });
            const matrix = ladder.getScreenCTM();
            const rig = rigs[poseIndex];
            if (!matrix || !rig) {
                return false;
            }
            if (elapsed < 2100) {
                for (const limb of rig) {
                    const rung = limb.side === "left" ? leftRung : rightRung;
                    const targetRung = limb.hand ? Math.max(20, rung - 44) : rung;
                    const target = new DOMPoint(
                        (limb.side === "left" ? -1 : 1) * (limb.hand ? 8.5 : 6),
                        ((targetRung - 232) / 224) * geometry.length,
                    ).matrixTransform(matrix);
                    if (!pin(limb, target)) {
                        return false;
                    }
                }
            }
            const reveal = Math.min(1, Math.max(0, (elapsed - 2100) / 700));
            lights.setAttribute("opacity", String(reveal));
            const clip = root.querySelector<SVGRectElement>("[data-light-reveal]");
            clip?.setAttribute("width", String(180 * reveal));
            for (const [index, bulb] of [...lights.querySelectorAll("[data-part='bulb']")].entries()) {
                const start = index === 5 ? 3200 : 2800;
                const progress = Math.min(1, Math.max(0, (elapsed - start) / (4800 - start)));
                bulb.setAttribute(
                    "opacity",
                    String(elapsed < start ? 1 : 0.65 + 0.35 * Math.cos(progress * Math.PI * 2)),
                );
            }
            return true;
        },
    };
}
