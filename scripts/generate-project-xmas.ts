import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import type { DOMNode } from "html-react-parser";
import { attributesToProps, Element, htmlToDOM } from "html-react-parser";
import { z } from "zod";

const source = resolve("docs/projectXmas/projectXmas-24-rampestreker");
const parsed = z
    .object({
        scenes: z
            .array(
                z.object({
                    day: z.number().int().min(1).max(24),
                    desktopAnchor: z.enum(["input-end", "card-top-end", "card-bottom-end", "ladder-corridor"]),
                    motion: z.enum(["none", "ladder-once"]),
                    sceneAsset: z.string().regex(/^assets\/scenes\/day-\d{2}\.svg$/),
                    mobileSceneAsset: z.string().regex(/^assets\/scenes\/day-\d{2}-mobile\.svg$/),
                }),
            )
            .length(24)
            .refine((scenes) => new Set(scenes.map(({ day }) => day)).size === 24),
    })
    .safeParse(JSON.parse(readFileSync(resolve(source, "scenes.json"), "utf8")));

if (!parsed.success) {
    throw new Error("Invalid projectXmas calendar", { cause: parsed.error });
}
mkdirSync("public/projectXmas/scenes", { recursive: true });
mkdirSync("public/projectXmas/ladder", { recursive: true });
const scenes = parsed.data.scenes.map((scene) => {
    if ((scene.day === 6) !== (scene.motion === "ladder-once")) {
        throw new Error("Only day 6 may animate");
    }
    for (const asset of [scene.sceneAsset, scene.mobileSceneAsset]) {
        const svg = readFileSync(resolve(source, asset), "utf8");
        if (/<(?:script|image|foreignObject|animate|style)\b|(?:href|onload)=/i.test(svg)) {
            throw new Error(`Unsupported static SVG: ${asset}`);
        }
        copyFileSync(resolve(source, asset), resolve("public/projectXmas/scenes", basename(asset)));
    }
    return { day: scene.day, anchor: scene.desktopAnchor, kind: scene.motion === "none" ? "static" : "ladder-once" };
});
for (const asset of ["straight-ladder"]) {
    copyFileSync(resolve(source, `assets/new/${asset}.svg`), resolve(`public/projectXmas/ladder/${asset}.svg`));
}
function jsx(node: DOMNode): string {
    if (!(node instanceof Element) || node.name === "title") {
        return "";
    }
    const props = attributesToProps(node.attribs);
    const attributes = Object.entries(props)
        .map(([name, value]) => {
            const content =
                typeof value === "string" && name === "id" ? `\`\${prefix}-${value}\`` : JSON.stringify(value);
            return `${name}={${content}}`;
        })
        .join(" ");
    return `<${node.name} ${attributes}>${node.children.map((child) => jsx(child as DOMNode)).join("")}</${node.name}>`;
}
const drawings = ["elf-climb-a", "elf-climb-b", "light-string"].map((asset, index) => {
    const svg = htmlToDOM(readFileSync(resolve(source, `assets/new/${asset}.svg`), "utf8"), { xmlMode: true }).find(
        (node) => node instanceof Element && node.name === "svg",
    );
    if (!(svg instanceof Element)) {
        throw new Error(`Missing ladder art: ${asset}`);
    }
    return `export function Drawing${index}({prefix}:{prefix:string}) {return <g id={prefix}>${svg.children.map((child) => jsx(child as DOMNode)).join("")}</g>;}`;
});
writeFileSync("src/features/projectXmas/LadderArt.generated.tsx", drawings.join("\n"));
writeFileSync(
    "src/features/projectXmas/calendar.generated.ts",
    `import type { Scene } from "./calendar";\nexport const calendar = ${JSON.stringify(scenes, null, 4)} as const satisfies readonly Scene[];\n`,
);
