import { isSafe, type Point, type Rectangle } from "./geometry";

export type SnowballGeometry = Readonly<{
    start: Point;
    control1: Point;
    control2: Point;
    end: Point;
    width: number;
    height: number;
    animate: boolean;
    launch?: Readonly<{ control1: Point; control2: Point; end: Point }>;
}>;

export function snowballPoint(geometry: SnowballGeometry, progress: number): Point {
    const launching = geometry.launch && progress < 0.35;
    const start = launching ? geometry.start : (geometry.launch?.end ?? geometry.start);
    const control1 = launching ? geometry.launch.control1 : geometry.control1;
    const control2 = launching ? geometry.launch.control2 : geometry.control2;
    const end = launching ? geometry.launch.end : geometry.end;
    const adjusted = geometry.launch ? (launching ? progress / 0.35 : (progress - 0.35) / 0.65) : progress;
    const t = Math.max(0, Math.min(1, adjusted));
    const inverse = 1 - t;
    function coordinate(axis: "x" | "y") {
        return (
            inverse ** 3 * start[axis] +
            3 * inverse ** 2 * t * control1[axis] +
            3 * inverse * t ** 2 * control2[axis] +
            t ** 3 * end[axis]
        );
    }
    return { x: coordinate("x"), y: coordinate("y") };
}

export function getSnowballGeometry(
    card: Rectangle,
    start: Point,
    protectedRects: readonly Rectangle[],
    viewport: Readonly<{ width: number; height: number }>,
): SnowballGeometry | null {
    const width = card.width < 480 ? 44 : 60;
    const height = width * 0.7;
    const end = { x: card.right - width / 2 - 8, y: card.top + height / 2 + 4 };
    const splat = {
        left: end.x - width / 2,
        top: end.y - height / 2,
        right: end.x + width / 2,
        bottom: end.y + height / 2,
        width,
        height,
    };
    if (!isSafe(splat, protectedRects, viewport.width)) {
        return null;
    }
    const local = (point: Point) => ({ x: point.x - card.left, y: point.y - card.top });
    const launch =
        start.x < card.left
            ? {
                  control1: local({ x: Math.max(16, start.x - 48), y: start.y - 96 }),
                  control2: { x: -52, y: -24 },
                  end: { x: -24, y: -24 },
              }
            : undefined;
    const geometry: SnowballGeometry = {
        start: local(start),
        control1: launch ? { x: card.width * 0.3, y: -24 } : local({ x: Math.max(16, start.x - 80), y: card.top - 32 }),
        control2: local({ x: end.x - Math.min(150, card.width * 0.25), y: card.top - 64 }),
        end: local(end),
        width,
        height,
        animate: false,
        launch,
    };
    if (start.y < 16 || start.y > viewport.height - 16 || end.y > viewport.height - 24) {
        return geometry;
    }
    const arcs = [24, 32, 48, 64, 80].map((lift) => ({
        ...geometry,
        control1: { ...geometry.control1, y: launch ? -24 : -lift },
        control2: { ...geometry.control2, y: -lift },
    }));
    // When the elf stands in the header row (below desktop), drop the ball under the header controls instead.
    const drops = launch
        ? []
        : [24, 0].flatMap((reach) =>
              [0, 4, -4].map((dip) => ({
                  ...geometry,
                  control1: { x: geometry.start.x + reach, y: dip },
                  control2: { x: geometry.end.x - 96 + reach, y: dip },
              })),
          );
    for (const proposed of [...arcs, ...drops]) {
        let safe = true;
        let previous = start;
        for (let step = 0; step <= 80; step++) {
            const point = snowballPoint(proposed, step / 80);
            const x = point.x + card.left;
            const y = point.y + card.top;
            const left = Math.min(previous.x, x) - 7;
            const top = Math.min(previous.y, y) - 7;
            const right = Math.max(previous.x, x) + 7;
            const bottom = Math.max(previous.y, y) + 7;
            if (
                top < 0 ||
                !isSafe(
                    { left, top, right, bottom, width: right - left, height: bottom - top },
                    protectedRects,
                    viewport.width,
                    4,
                )
            ) {
                safe = false;
                break;
            }
            previous = { x, y };
        }
        if (safe) {
            return { ...proposed, animate: true };
        }
    }
    return geometry;
}
