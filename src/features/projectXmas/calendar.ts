import { z } from "zod";
import { calendar } from "./calendar.generated";

export const daySchema = z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
    z.literal(16),
    z.literal(17),
    z.literal(18),
    z.literal(19),
    z.literal(20),
    z.literal(21),
    z.literal(22),
    z.literal(23),
    z.literal(24),
]);
export type Day = z.infer<typeof daySchema>;
export type Scene = Readonly<{
    day: Day;
    anchor: "input-end" | "card-top-end" | "card-bottom-end" | "ladder-corridor";
}> &
    (Readonly<{ kind: "static" }> | Readonly<{ kind: "ladder-once"; day: 6 }>);

export function parseDay(value: unknown): Day | null {
    const parsed = daySchema.safeParse(value);
    return parsed.success ? parsed.data : null;
}

export function getScene(day: Day): Scene | null {
    return calendar.find((scene) => scene.day === day) ?? null;
}

export function sceneAsset(day: Day, compact: boolean): string {
    return `/projectXmas/scenes/day-${String(day).padStart(2, "0")}${compact ? "-mobile" : ""}.svg`;
}
