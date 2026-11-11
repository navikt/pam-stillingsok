import type { Day } from "./calendar";

export type ResidentScene = Readonly<{
    day: Day;
    pose: string;
    tool: string;
    motion: "carry" | "work" | "peek" | "rest" | "chimney" | "tree" | "sled" | "checklist" | "throw";
    frame?: "paper" | "yarn" | "lights" | "gift" | "icing";
    width: number;
    height: number;
    compactWidth: number;
    compactHeight: number;
    contact: number;
}>;

function scene(
    day: Day,
    pose: string,
    tool: string,
    motion: ResidentScene["motion"],
    options: Partial<Omit<ResidentScene, "day" | "pose" | "tool" | "motion">> = {},
): ResidentScene {
    return {
        day,
        pose,
        tool,
        motion,
        width: 144,
        height: 112,
        compactWidth: 108,
        compactHeight: 80,
        contact: 0.98,
        ...options,
    };
}

const wide = { width: 196, height: 116, compactWidth: 112, compactHeight: 68 };
const approved = { width: 144, height: 90, compactWidth: 76, compactHeight: 47.5, contact: 0.9 };

export const residentCalendar: readonly ResidentScene[] = [
    scene(1, "elf-carry", "move-box", "carry"),
    scene(2, "elf-pull", "packing-label", "carry"),
    scene(3, "elf-reach", "paint-roller", "work"),
    scene(4, "elf-pull", "paper-tail", "work", { frame: "paper" }),
    scene(5, "elf-wave", "chimney", "chimney", { width: 88, height: 104, compactWidth: 58, compactHeight: 72 }),
    scene(6, "elf-reach", "light-string", "work", { frame: "lights" }),
    scene(7, "elf-reach", "toilet-roll", "tree", { width: 152 }),
    scene(8, "elf-reach", "glue-tube", "work"),
    scene(9, "elf-bake", "rolling-pin", "work"),
    scene(10, "elf-pull", "sled", "sled", wide),
    scene(11, "elf-front", "broom", "work"),
    scene(12, "elf-pull", "yarn-ball", "work", { frame: "yarn" }),
    scene(13, "elf-front", "lucia-crown", "peek"),
    scene(14, "elf-reach", "ribbon-tails", "work"),
    scene(15, "elf-rest", "pencil", "checklist", wide),
    scene(16, "elf-front", "sticky-plan", "carry"),
    scene(17, "elf-wave", "snowball", "throw", {
        width: 72,
        height: 104,
        compactWidth: 48,
        compactHeight: 72,
        contact: 0.99,
    }),
    scene(18, "elf-front", "plug", "work", { frame: "lights" }),
    scene(19, "elf-bake", "sponge", "work"),
    scene(20, "elf-pull", "ribbon-tails", "work", { frame: "gift" }),
    scene(21, "elf-back", "candy-dots", "work", { frame: "icing" }),
    scene(22, "elf-bake", "broom", "work"),
    scene(23, "elf-front", "gift", "peek", approved),
    scene(24, "elf-rest", "light-string", "rest", approved),
];
