import type { Day } from "./calendar";

export type ResidentScene = Readonly<{
    day: Day;
    pose: string;
    tool: string;
    motion:
        | "carry"
        | "work"
        | "peek"
        | "rest"
        | "hire"
        | "wrap"
        | "sled"
        | "checklist"
        | "throw"
        | "chain"
        | "slide"
        | "bake"
        | "snowman"
        | "tower"
        | "ladder"
        | "haul"
        | "jobs"
        | "lights-on";
    frame?: "paper" | "yarn" | "lights" | "gift";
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
    scene(4, "elf-reach", "light-string", "work", { frame: "lights" }),
    scene(5, "elf-bake", "gift", "jobs", wide),
    scene(6, "elf-pull", "paper-tail", "work", { frame: "paper" }),
    scene(7, "elf-bake", "gift", "wrap", wide),
    scene(8, "elf-bake", "snowball", "snowman", wide),
    scene(9, "elf-rest", "glue-tube", "chain", wide),
    scene(10, "elf-pull", "sled", "sled", wide),
    scene(11, "elf-rest", "sled", "slide", wide),
    scene(12, "elf-pull", "yarn-ball", "work", { frame: "yarn" }),
    scene(13, "elf-front", "lucia-crown", "peek"),
    scene(14, "elf-bake", "tree", "haul", wide),
    scene(15, "elf-rest", "pencil", "checklist", wide),
    scene(16, "elf-bake", "cookie-pepperkake", "bake", wide),
    scene(17, "elf-wave", "snowball", "throw", {
        width: 72,
        height: 104,
        compactWidth: 48,
        compactHeight: 72,
        contact: 0.99,
    }),
    scene(18, "elf-bake", "light-string", "lights-on", { ...wide, frame: "lights" }),
    scene(19, "elf-bake", "gift", "hire", wide),
    scene(20, "elf-pull", "ribbon-tails", "work", { frame: "gift" }),
    scene(21, "elf-bake", "gift", "tower", wide),
    scene(22, "elf-bake", "tree", "ladder", wide),
    scene(23, "elf-front", "gift", "peek", approved),
    scene(24, "elf-rest", "light-string", "rest", approved),
];
