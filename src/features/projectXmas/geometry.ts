export type Rectangle = Readonly<{
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
}>;
export type Point = Readonly<{ x: number; y: number }>;

function intersects(decoration: Rectangle, content: Rectangle, clearance = 8): boolean {
    return (
        content.width > 0 &&
        content.height > 0 &&
        decoration.left < content.right + clearance &&
        decoration.right > content.left - clearance &&
        decoration.top < content.bottom + clearance &&
        decoration.bottom > content.top - clearance
    );
}

export function isSafe(
    bounds: Rectangle,
    protectedRects: readonly Rectangle[],
    viewportWidth: number,
    clearance = 8,
): boolean {
    return (
        bounds.width > 0 &&
        bounds.height > 0 &&
        bounds.left >= 0 &&
        bounds.right <= viewportWidth &&
        !protectedRects.some((rect) => intersects(bounds, rect, clearance))
    );
}
