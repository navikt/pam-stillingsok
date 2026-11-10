export type Rectangle = Readonly<{
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
}>;
export type Point = Readonly<{ x: number; y: number }>;
export type LadderGeometry = Readonly<{
    top: Point;
    bottom: Point;
    length: number;
    angle: number;
    corridor: Rectangle;
}>;

export function intersects(decoration: Rectangle, content: Rectangle, clearance = 8): boolean {
    return (
        content.width > 0 &&
        content.height > 0 &&
        decoration.left < content.right + clearance &&
        decoration.right > content.left - clearance &&
        decoration.top < content.bottom + clearance &&
        decoration.bottom > content.top - clearance
    );
}

export function isSafe(bounds: Rectangle, protectedRects: readonly Rectangle[], viewportWidth: number): boolean {
    return (
        bounds.width > 0 &&
        bounds.height > 0 &&
        bounds.left >= 0 &&
        bounds.right <= viewportWidth &&
        !protectedRects.some((rect) => intersects(bounds, rect))
    );
}

export function getLadderGeometry(
    card: Rectangle,
    input: Rectangle,
    results: Rectangle,
    protectedRects: readonly Rectangle[],
    viewport: Readonly<{ width: number; height: number }>,
): LadderGeometry | null {
    const top = { x: input.right + 48, y: input.top - 8 };
    const bottom = { x: top.x + 48, y: results.top - 16 };
    const length = Math.hypot(bottom.x - top.x, bottom.y - top.y);
    const halfWidth = Math.max(40, length * 0.2 + 8);
    const headroom = Math.max(72, length * 0.45);
    top.x += halfWidth - 40;
    bottom.x += halfWidth - 40;
    const corridor = {
        left: top.x - halfWidth,
        right: bottom.x + halfWidth,
        top: top.y - headroom,
        bottom: bottom.y + 8,
        width: bottom.x - top.x + halfWidth * 2,
        height: bottom.y - top.y + headroom + 8,
    };
    const lights = { left: top.x - 132, right: top.x - 4, top: top.y - 28, bottom: top.y, width: 128, height: 28 };
    if (
        input.width <= 0 ||
        results.width <= 0 ||
        card.width < 480 ||
        bottom.y <= top.y ||
        length < 120 ||
        length > 320 ||
        corridor.top < 0 ||
        corridor.bottom > viewport.height ||
        !isSafe(corridor, protectedRects, viewport.width) ||
        !isSafe(lights, protectedRects, viewport.width)
    ) {
        return null;
    }
    return {
        top: { x: top.x - card.left, y: top.y - card.top },
        bottom: { x: bottom.x - card.left, y: bottom.y - card.top },
        length,
        angle: (-Math.atan2(bottom.x - top.x, bottom.y - top.y) * 180) / Math.PI,
        corridor,
    };
}
