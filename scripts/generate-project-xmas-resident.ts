import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { attributesToProps, type DOMNode, Element, htmlToDOM } from "html-react-parser";
import sharp from "sharp";
import { type ResidentScene, residentCalendar } from "../src/features/projectXmas/residentCalendar";

const source = resolve("src/features/projectXmas/art-source");
const scenes = resolve("src/features/projectXmas/__fixtures__/scenes");
const workingPoses: Readonly<Record<number, Readonly<Record<string, number>>>> = {
    1: { "upper-body": -5 },
    2: { "upper-body": -14, "near-forearm": -18 },
    3: { "upper-body": -8, "right-upper-arm": -24, "right-forearm": 20 },
    4: { "upper-body": -10, "near-forearm": -18 },
    8: { "upper-body": 14, "right-upper-arm": -30, "right-forearm": 20 },
    9: { "upper-body": 12, "near-upper-arm": 12, "near-forearm": -25 },
    11: { "upper-body": 15, "right-upper-arm": -15 },
    12: { "upper-body": -7, "near-upper-arm": -10 },
    13: { head: -3 },
    14: { "upper-body": 12, "right-upper-arm": -20 },
    16: { head: -10, "right-upper-arm": 30, "right-forearm": 15 },
    17: { "left-upper-arm": -40, "left-forearm": -20 },
    18: { "upper-body": -8, "right-upper-arm": 25, "right-forearm": -15 },
    19: { "upper-body": 20, "near-upper-arm": -20, "near-forearm": 20 },
    20: { "upper-body": -16, "near-upper-arm": -10, "near-forearm": 18 },
    21: { "upper-body": 8, "right-upper-arm": -85, "right-forearm": -25 },
    22: { "upper-body": 30, "near-upper-arm": -15, "near-forearm": -20 },
};

function serialize(node: DOMNode): string {
    if (!(node instanceof Element)) {
        return "";
    }
    const attributes = Object.entries(node.attribs)
        .map(([name, value]) => `${name}="${value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"`)
        .join(" ");
    return `<${node.name} ${attributes}>${node.children.map((child) => serialize(child as DOMNode)).join("")}</${node.name}>`;
}

function readArt(name: string, character = false): Element {
    const path = `${character ? "characters" : "props"}/${name}.svg`;
    const text = readFileSync(resolve(source, path), "utf8");
    if (/<(?:script|image|foreignObject|animate|style)\b|(?:href|onload)=/i.test(text)) {
        throw new Error(`Unsupported resident art: ${name}`);
    }
    const root = htmlToDOM(text, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error(`Missing resident art: ${name}`);
    }
    root.children = root.children.filter((node) => node instanceof Element && node.name !== "title");
    delete root.attribs["aria-labelledby"];
    return root;
}

function jsx(node: DOMNode): string {
    if (!(node instanceof Element)) {
        return "";
    }
    const attributes = Object.entries(attributesToProps(node.attribs))
        .map(
            ([name, value]) =>
                `${name}={${name === "id" ? `\`\${prefix}-${value}\`` : typeof value === "string" && value.startsWith("url(#") ? `\`url(#\${prefix}-${value.slice(5, -1)})\`` : JSON.stringify(value)}}`,
        )
        .join(" ");
    return `<${node.name} ${attributes}>${node.children.map((child) => jsx(child as DOMNode)).join("")}</${node.name}>`;
}

function checklistScene(): Element {
    const elf = readArt("elf-rest", true);
    const pencil = readArt("pencil");
    const transforms: Record<string, string> = {
        head: "rotate(15 151 228)",
        "near-thigh": "translate(157 355) rotate(-78)",
        "near-shin": "translate(0 52) rotate(160)",
        "near-foot": "translate(0 52) rotate(-82)",
        "far-thigh": "translate(149 355) rotate(-112)",
        "far-shin": "translate(0 52) rotate(187)",
        "far-foot": "translate(0 52) rotate(-75)",
        "far-upper-arm": "translate(164 244) rotate(-110)",
        "far-forearm": "translate(0 40) rotate(90)",
        "near-upper-arm": "translate(164 244)",
        "near-forearm": "translate(0 40)",
    };
    function articulate(node: Element) {
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        if (part === "near-hand") {
            const heldPencil = htmlToDOM(
                `<g data-part="held-pencil" transform="translate(0 46) rotate(-30) scale(.5) translate(-82 -74)">${pencil.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (heldPencil instanceof Element) {
                node.children.unshift(heldPencil);
            }
        }
        if (part === "face") {
            for (const child of node.children) {
                if (child instanceof Element && child.name === "path" && child.attribs.d.startsWith("M179 178")) {
                    child.attribs.d = "M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z";
                    child.attribs.fill = "#FFFDF4";
                    child.attribs["stroke-width"] = "2.4";
                }
            }
            node.children.push(
                ...htmlToDOM(
                    '<ellipse cx="193" cy="180" rx="3.8" ry="5.5" fill="#473A3B" stroke="none"/><circle cx="194" cy="178" r="1.2" fill="#FFFFFF" stroke="none"/>',
                    { xmlMode: true },
                ).filter((child): child is Element => child instanceof Element),
            );
        }
        for (const child of node.children) {
            if (child instanceof Element && child.attribs["data-part"] !== "held-pencil") {
                articulate(child);
            }
        }
        const wrappers: Record<string, [string, string]> = {
            "near-upper-arm": ["checklist-upper", "rotate(-23.675876)"],
            "near-forearm": ["checklist-forearm", "rotate(-33.14773)"],
            head: ["checklist-head", "rotate(0 151 228)"],
        };
        if (wrappers[part]) {
            const [name, transform] = wrappers[part];
            const wrapper = htmlToDOM(
                `<g data-part="${name}" transform="${transform}">${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (wrapper instanceof Element) {
                node.children = [wrapper];
            }
        }
    }
    articulate(elf);
    const rows = [0, 10, 20]
        .map(
            (y, index) => `<g transform="translate(0 ${y})">
                <rect x="4" y="12" width="10" height="10" rx="1" fill="none" stroke="#9B9B88" stroke-width="1"/>
                <path d="M17 14 H25 M17 18 H23" fill="none" stroke="#9B9B88" stroke-width="1.2" stroke-linecap="round"/>
                <path data-part="checklist-tick-${index + 1}" d="M5 17 L8 20 L14 12" pathLength="1" fill="none" stroke="#315B54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="0"/>
            </g>`,
        )
        .join("");
    const tailRows = [
        [118, 120.5, 0.55],
        [137, 116, 0.8],
        [160, 110, 1],
        [184, 104, 1],
        [202, 106, 1],
    ]
        .map(
            (
                [x, y, scale],
                index,
            ) => `<g transform="translate(${x} ${y}) rotate(90) scale(${scale})" fill="none" stroke="#9B9B88" stroke-width=".8">
                <rect width="3.2" height="3.2" rx=".4"/>
                <path d="M5 1 H10 M5 3 H8"/>
                ${index % 2 === 0 ? '<path d="M.5 1.5 L1.5 2.5 L3 .5" stroke="#315B54" stroke-linecap="round" stroke-linejoin="round"/>' : ""}
            </g>`,
        )
        .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-checklist-scene>
        <g data-part="long-checklist" stroke="#9E8E75" stroke-width="1.4" stroke-linejoin="round">
            <path d="M67 91 Q81 85 98 91 L98 111 Q113 125 137 116 L173 104 Q197 98 217 109 L217 124 Q196 114 177 121 Q144 133 116 127 Q97 125 94 119 L65 119 Q61 112 67 91 Z" fill="#FFF4DF"/>
            ${tailRows}
            <path data-part="checklist-curl" d="M206 111 Q220 104 223 115 Q226 127 214 127 H201 Q212 123 206 111 Z" fill="#E1CFB2"/>
            <path d="M214 112 Q222 115 217 121" fill="none"/>
        </g>
        <svg data-part="checklist-window" x="66" y="94" width="28" height="24" viewBox="0 0 28 24" overflow="hidden" aria-hidden="true" focusable="false">
            <g data-part="checklist-items" transform="translate(0 -20)">${rows}</g>
        </svg>
        <g data-part="checklist-elf" transform="translate(8 14.6) scale(.28)">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing seated checklist composition");
    }
    return root;
}

function sledScene(): Element {
    const elf = readArt("elf-pull", true);
    const transforms: Record<string, string> = {
        "upper-body": "rotate(18 157 325)",
        "near-upper-arm": "translate(150 244) rotate(60)",
        "near-forearm": "translate(0 40) rotate(-35)",
        "far-upper-arm": "translate(164 244) rotate(65)",
        "far-forearm": "translate(0 40) rotate(-40)",
        "near-thigh": "translate(157 327.3) rotate(-20)",
        "near-shin": "translate(0 52) rotate(20)",
        "near-foot": "translate(0 52)",
        "far-thigh": "translate(149 329.1) rotate(25)",
        "far-shin": "translate(0 52) rotate(-25)",
        "far-foot": "translate(0 52)",
    };
    function articulate(node: Element) {
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        if (part === "face") {
            for (const child of node.children) {
                if (!(child instanceof Element) || child.name !== "path") {
                    continue;
                }
                if (child.attribs.d.startsWith("M179 202")) {
                    child.attribs.d = "M181 203 Q193 199 207 203 L205 211 Q191 215 181 209 Z";
                    child.attribs.fill = "#FFFDF4";
                } else if (child.attribs.d.startsWith("M182 203")) {
                    child.attribs.d = "M190 203 V211 M197 203 V211";
                    child.attribs.fill = "none";
                    child.attribs.stroke = "#473A3B";
                    child.attribs["stroke-width"] = "1.5";
                }
            }
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
        node.children = node.children.map((child) => {
            if (!(child instanceof Element) || !["near-thigh", "far-thigh"].includes(child.attribs["data-part"])) {
                return child;
            }
            const wrapper = htmlToDOM(`<g data-part="sled-${child.attribs["data-part"]}">${serialize(child)}</g>`, {
                xmlMode: true,
            })[0];
            return wrapper instanceof Element ? wrapper : child;
        });
        if (part === "head") {
            const animated = htmlToDOM(
                `<g data-part="sled-${part}">${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (animated instanceof Element) {
                node.children = [animated];
            }
        }
    }
    articulate(elf);
    function gift(colors: Record<string, string>): string {
        const art = readArt("gift");
        function recolor(node: Element) {
            delete node.attribs.id;
            if (colors[node.attribs.fill]) {
                node.attribs.fill = colors[node.attribs.fill];
            }
            for (const child of node.children) {
                if (child instanceof Element) {
                    recolor(child);
                }
            }
        }
        recolor(art);
        return art.children.map((child) => serialize(child as DOMNode)).join("");
    }
    const sled = readArt("sled");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-sled-scene>
        <g data-part="sled-haul">
            <path data-part="sled-rope" d="M59 88 Q52 88 56 92 Q59 94 63 90 L102 111" fill="none" stroke="#C58E63" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <g data-part="gift-sled" transform="translate(190 48.2) scale(-.6 .6)">
                ${sled.children.map((child) => serialize(child as DOMNode)).join("")}
            </g>
            <g data-part="sled-cargo">
                <g data-part="sled-gift" transform="translate(104 52) scale(.26)">${gift({})}</g>
                <g data-part="sled-gift" transform="translate(138 49) scale(.28)">${gift({ "#D94B50": "#315B54", "#B93040": "#284A46", "#E5B85E": "#FFF4DF" })}</g>
                <g data-part="sled-gift" transform="translate(120 29) scale(.24)">${gift({ "#D94B50": "#E5B85E", "#B93040": "#C58E63", "#E5B85E": "#CE3F48" })}</g>
            </g>
            <g data-part="sled-elf" transform="translate(84 22.2) scale(-.23 .23)">
                ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
            </g>
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing gift-sled composition");
    }
    return root;
}

function treeScene(): Element {
    const elf = readArt("elf-reach", true);
    const roll = readArt("toilet-roll");
    function decorate(node: Element) {
        const part = node.attribs["data-part"];
        const transforms: Record<string, string> = {
            "left-upper-arm": "translate(124 244) rotate(35)",
            "left-forearm": "translate(0 39) rotate(-55)",
            "right-upper-arm": "translate(195 244) rotate(-100)",
            "right-forearm": "translate(0 39) rotate(20)",
            head: "rotate(-5 160 228)",
        };
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        if (part === "right-hand") {
            const heldRoll = htmlToDOM(
                `<g data-part="held-toilet-roll" transform="translate(0 43) scale(.55) translate(-60 -50)">${roll.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (heldRoll instanceof Element) {
                node.children.unshift(heldRoll);
            }
        }
        if (part === "face") {
            node.children = node.children.filter(
                (child) => !(child instanceof Element) || !["140", "188", "141", "189"].includes(child.attribs.cx),
            );
            for (const child of node.children) {
                if (!(child instanceof Element) || child.name !== "path") {
                    continue;
                }
                if (child.attribs.d.startsWith("M127 180") || child.attribs.d.startsWith("M174 176")) {
                    child.attribs.d = child.attribs.d.startsWith("M127")
                        ? "M127 177 Q136 187 145 176"
                        : "M175 174 Q184 184 193 172";
                    child.attribs.fill = "none";
                    child.attribs.stroke = "#473A3B";
                    child.attribs["stroke-width"] = "3.2";
                }
            }
        }
        for (const child of node.children) {
            if (child instanceof Element && child.attribs["data-part"] !== "held-toilet-roll") {
                decorate(child);
            }
        }
        if (part === "upper-body") {
            const wrapper = htmlToDOM(
                `<g data-part="tree-laugh">${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (wrapper instanceof Element) {
                node.children = [wrapper];
            }
        }
    }
    decorate(elf);
    const tree = readArt("tree");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 196 126" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-tree-scene>
        <g data-part="decorated-tree" transform="translate(79 14.5) scale(.7)">
            ${tree.children.map((child) => serialize(child as DOMNode)).join("")}
            <g data-part="toilet-paper-garlands" fill="#FFFDF4" stroke="#D5D5CB" stroke-width="1.5" stroke-linejoin="round">
                <path d="M58 39 Q78 50 107 49 L112 59 Q82 65 54 49 Z"/>
                <path d="M37 78 Q77 96 128 80 L136 91 Q80 109 30 88 Z"/>
                <path d="M19 118 Q80 138 140 121 L150 132 Q79 148 9 132 Z"/>
                <path d="M79 50 L76 59 M87 91 L87 101 M63 130 L61 142" fill="none" stroke-dasharray="2 3"/>
            </g>
        </g>
        <path data-part="paper-tail" d="M69 78 C88 80 82 102 101 104 L100 111 C78 107 80 87 66 85 Z" fill="#FFFDF4" stroke="#D5D5CB" stroke-width="1"/>
        <g data-part="tree-elf" transform="translate(6 24.7) scale(.22)">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing toilet-paper tree composition");
    }
    return root;
}

function chimneyScene(): Element {
    const elf = readArt("elf-wave", true);
    const character = elf.children.find((node) => node instanceof Element && node.name === "g");
    const legs = ["right-leg", "left-leg"].map((name) =>
        character instanceof Element
            ? character.children.find((node) => node instanceof Element && node.attribs["data-part"] === name)
            : undefined,
    );
    if (legs.some((leg) => !(leg instanceof Element))) {
        throw new Error("Missing chimney elf legs");
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 0 136 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-chimney-scene>
        <g stroke="#473A3B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M26 85 H94 V147 H26 Z" fill="#AD704A"/>
            <path d="M94 85 L104 80 V140 L94 147 Z" fill="#875037"/>
            <path d="M16 80 L28 72 H93 L104 80 V91 H16 Z" fill="#C58E63"/>
            <ellipse cx="60" cy="82" rx="34" ry="9" fill="#473A3B" stroke="#875037"/>
            <path data-part="chimney-elf-body" d="M44 97 V84 Q59 76 77 85 V98 Z" fill="#D94B50"/>
            <g data-part="chimney-legs">
                <g transform="translate(48 86)">
                    <g data-part="chimney-left-leg">
                        <g transform="rotate(190) scale(.48) translate(-177 -326)">${serialize(legs[0] as Element)}</g>
                    </g>
                </g>
                <g transform="translate(73 86)">
                    <g data-part="chimney-right-leg">
                        <g transform="rotate(170) scale(.48) translate(-143 -326)">${serialize(legs[1] as Element)}</g>
                    </g>
                </g>
            </g>
            <g data-part="chimney-front">
                <path d="M26 96 H94 V147 H26 Z" fill="#AD704A"/>
                <path d="M26 113 H94 M26 131 H94 M60 100 V113 M42 113 V131 M76 113 V131 M60 131 V147" fill="none" stroke="#FFF4DF" stroke-width="2"/>
                <path d="M16 90 Q60 98 104 90 V101 Q60 109 16 101 Z" fill="#C58E63"/>
                <path d="M26 147 H94" stroke="#875037"/>
            </g>
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing chimney composition");
    }
    return root;
}

function addMotion(node: Element, resting = false): void {
    for (const child of node.children) {
        if (child instanceof Element) {
            addMotion(child, resting);
        }
    }
    const part = node.attribs["data-part"];
    const name =
        part === "head"
            ? "head"
            : ["right-forearm", "near-forearm"].includes(part)
              ? "work"
              : part === "upper-body"
                ? "body"
                : resting && part === "reclining-torso"
                  ? "breath"
                  : null;
    if (name) {
        const wrapper = htmlToDOM(
            `<g data-motion-part="${name}">${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
            { xmlMode: true },
        )[0];
        if (wrapper instanceof Element) {
            node.children = [wrapper];
        }
    }
}

function filteredArt(elf: Element, omitted: string[], heldOnly = false): string {
    const copy = htmlToDOM(serialize(elf), { xmlMode: true })[0];
    if (!(copy instanceof Element)) {
        throw new Error("Missing articulated elf");
    }
    function filter(node: Element, held = false) {
        const inside = held || node.attribs["data-part"] === "held-prop";
        node.children = node.children.filter(
            (child) =>
                child instanceof Element &&
                !omitted.includes(child.attribs["data-part"]) &&
                (!heldOnly || inside || ["g", "svg", "defs"].includes(child.name)),
        );
        for (const child of node.children) {
            if (child instanceof Element) {
                filter(child, inside);
            }
        }
    }
    filter(copy);
    return serialize(copy);
}

async function paintedBounds(art: string) {
    const { info } = await sharp(
        Buffer.from(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 300 300" width="1500" height="1500">${art}</svg>`,
        ),
    )
        .trim({ background: "#00000000", threshold: 1 })
        .toBuffer({ resolveWithObject: true });
    if (info.trimOffsetLeft === undefined || info.trimOffsetTop === undefined) {
        throw new Error("Missing painted bounds");
    }
    const left = -info.trimOffsetLeft / 5 - 100;
    const top = -info.trimOffsetTop / 5 - 100;
    return {
        left,
        top,
        width: info.width / 5,
        height: info.height / 5,
        right: left + info.width / 5,
        bottom: top + info.height / 5,
    };
}

async function cardEdgeScene(scene: ResidentScene, elf: Element): Promise<Element> {
    elf.attribs["aria-hidden"] = "true";
    elf.attribs.focusable = "false";
    const body = await paintedBounds(filteredArt(elf, ["held-prop"]));
    const feet = await paintedBounds(filteredArt(elf, ["upper-body"]));
    let bounds = await paintedBounds(serialize(elf));
    for (let attempt = 0; bounds.bottom > feet.bottom + 0.4 && attempt < 6; attempt++) {
        function shrink(node: Element) {
            if (node.attribs["data-part"] === "held-prop") {
                node.attribs.transform = node.attribs.transform.replace(
                    /scale\(([\d.]+)\)/,
                    (_, value: string) => `scale(${Number(value) * 0.85})`,
                );
            }
            for (const child of node.children) {
                if (child instanceof Element) {
                    shrink(child);
                }
            }
        }
        shrink(elf);
        bounds = await paintedBounds(serialize(elf));
    }
    const scale = 108 / (feet.bottom - body.top);
    const x = 10 - bounds.left * scale;
    const y = 127.4 - feet.bottom * scale;
    const groundX = Math.min(148, Math.max(98, x + body.right * scale + 10));
    const decorations: string[] = [];
    async function grounded(name: string, width: number, height: number) {
        const prop = readArt(name);
        const drawing = prop.children.map((child) => serialize(child as DOMNode)).join("");
        const box = await paintedBounds(`<g fill="none">${drawing}</g>`);
        const size = Math.min(width / box.width, height / box.height);
        return `<g data-grounded-prop="${name}" fill="none" transform="translate(${groundX - box.left * size} ${127.4 - box.bottom * size}) scale(${size})">${drawing}</g>`;
    }
    if (scene.day === 3) {
        decorations.push(await grounded("paint-can", 30, 34));
    }
    if (scene.day === 4) {
        decorations.push(await grounded("toilet-roll", 42, 34));
    }
    if (scene.day === 8 || scene.day === 14) {
        decorations.push(await grounded("gift", 44, 44));
        if (scene.day === 8) {
            decorations.push(`<g data-part="gift-face" transform="translate(${groundX} 0)" stroke="#473A3B" stroke-width="1">
                <ellipse cx="14" cy="111" rx="4" ry="5" fill="#FFFDF4"/><ellipse cx="26" cy="111" rx="4" ry="5" fill="#FFFDF4"/>
                <circle cx="15" cy="112" r="1.7" fill="#473A3B"/><circle cx="25" cy="112" r="1.7" fill="#473A3B"/>
                <path d="M12 120 Q17 113 20 119 Q23 113 29 120 Q24 124 20 121 Q16 124 12 120" fill="#473A3B"/>
            </g>`);
        }
    }
    if (scene.day === 20) {
        decorations.push(await grounded("ribbon-bow", 50, 36));
    }
    if ([9, 11, 19, 22].includes(scene.day)) {
        const tool = await paintedBounds(filteredArt(elf, [], true));
        const left = Math.max(8, x + tool.left * scale - 3);
        const right = Math.min(185, x + tool.right * scale + 3);
        const top = Math.min(122, y + tool.bottom * scale);
        if (scene.day === 9 || scene.day === 19) {
            decorations.push(`<g data-grounded-prop="workbench" stroke="#875037" stroke-width="2" stroke-linecap="round">
                <path d="M${left + 4} ${top + 3} V127.4 M${right - 4} ${top + 3} V127.4"/>
                <rect x="${left}" y="${top}" width="${right - left}" height="3" rx="1" fill="#C58E63"/>
                <path d="M${left + 3} ${top - 1} Q${(left + right) / 2} ${top - 6} ${right - 3} ${top - 1}" fill="${scene.day === 9 ? "#E1B98C" : "#D4E9ED"}" stroke="${scene.day === 9 ? "#C58E63" : "#80A395"}"/>
            </g>`);
        } else {
            decorations.push(
                `<path data-grounded-prop="sweeping-pile" d="M${left} 127.4 Q${left + 3} ${top - 1} ${(left + right) / 2} ${top} Q${right - 2} ${top - 3} ${right} 127.4 Z" fill="${scene.day === 11 ? "#FFFDF4" : "#E1B98C"}" stroke="${scene.day === 11 ? "#CDDCD6" : "#C58E63"}" stroke-width="1"/>`,
            );
        }
    }
    if (scene.day === 14 || scene.day === 20) {
        const tool = await paintedBounds(filteredArt(elf, [], true));
        decorations.unshift(
            `<path data-part="attached-ribbon" d="M${x + tool.right * scale - 2} ${y + tool.bottom * scale - 2} Q${groundX - 10} 113 ${groundX + 8} 115" fill="none" stroke="#D94B50" stroke-width="2"/>`,
        );
    }
    addMotion(elf);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 196 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-card-edge-art="${scene.day}">
        ${decorations.join("")}
        <g data-part="edge-elf" transform="translate(${x} ${y}) scale(${scale})">${serialize(elf)}</g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error(`Missing card-edge scene ${scene.day}`);
    }
    return root;
}

function pose(node: Element, day: number, tool: Element): void {
    const part = node.attribs["data-part"];
    if (day === 13 && part === "hat") {
        node.children = [];
    }
    if (part) {
        node.attribs["data-pivot"] ??= part === "head" ? "160 228" : part === "upper-body" ? "159 325" : "0 0";
        const rotation = workingPoses[day]?.[part] ?? (part === "head" ? ((day % 5) - 2) * 5 : 0);
        if (rotation) {
            node.attribs.transform = `${node.attribs.transform ?? ""} rotate(${rotation} ${node.attribs["data-pivot"]})`;
        }
        if (["right-hand", "near-hand"].includes(part) && day !== 13) {
            const grip =
                day === 3 ? [84, 88] : day === 8 ? [65, 60] : day === 9 ? [80, 80] : day === 21 ? [20, 20] : [80, 45];
            const scale = day === 3 ? 1.8 : day === 11 || day === 19 || day === 22 ? 0.75 : 1.3;
            if (day === 16) {
                for (const group of tool.children) {
                    if (group instanceof Element) {
                        group.children = group.children.filter(
                            (child) => child instanceof Element && child.attribs.fill !== "#F4CAC4",
                        );
                        for (const child of group.children) {
                            if (child instanceof Element && child.attribs.d?.includes("M90")) {
                                child.attribs.d = child.attribs.d.split(" M90")[0];
                            }
                        }
                    }
                }
            }
            if (day === 21) {
                for (const group of tool.children) {
                    if (group instanceof Element) {
                        group.children = group.children.filter((child) => child instanceof Element).slice(0, 2);
                    }
                }
            }
            const drawing = htmlToDOM(
                `<g data-part="held-prop" fill="${tool.attribs.fill ?? "none"}" transform="${day === 17 ? "translate(268 178) scale(.8) translate(-50 -48)" : `translate(0 43) ${day === 9 ? "rotate(55)" : ""} scale(${scale}) translate(${-grip[0]} ${-grip[1]})`}">${tool.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (drawing instanceof Element) {
                node.children.unshift(drawing);
            }
        }
        if (day === 13 && part === "right-hand") {
            const bun = readArt("lussekatt");
            const held = htmlToDOM(
                `<g data-part="held-prop" fill="none" transform="translate(0 43) scale(.7) translate(-80 -80)">${bun.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (held instanceof Element) {
                node.children.unshift(held);
            }
        }
        if ((day === 13 && part === "head") || (day === 18 && part === "body")) {
            const accessory = day === 13 ? tool : readArt("tangled-wire");
            const drawing = htmlToDOM(
                `<g data-part="held-prop" fill="none" transform="${day === 13 ? "translate(80 3)" : "translate(85 255) scale(.9)"}">${accessory.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (drawing instanceof Element) {
                node.children.push(drawing);
            }
        }
    }
    for (const child of node.children) {
        if (child instanceof Element && child.attribs["data-part"] !== "held-prop") {
            pose(child, day, tool);
        }
    }
}

export async function generateResidentScenes(): Promise<void> {
    mkdirSync(scenes, { recursive: true });
    mkdirSync("public/projectXmas/props", { recursive: true });
    const names = new Set(
        residentCalendar.flatMap((scene) => [
            ...(scene.frame === "gift" ? ["wrapping-pattern"] : scene.frame === "icing" ? ["icing-edge"] : []),
        ]),
    );
    for (const name of names) {
        writeFileSync(`public/projectXmas/props/${name}.svg`, serialize(readArt(name)));
    }
    const cases: string[] = [];
    for (const scene of residentCalendar) {
        if (scene.day >= 23) {
            const variants = [false, true].map((compact) => {
                const text = readFileSync(resolve(scenes, `day-${scene.day}${compact ? "-mobile" : ""}.svg`), "utf8");
                const root = htmlToDOM(text, { xmlMode: true }).find(
                    (node) => node instanceof Element && node.name === "svg",
                );
                if (!(root instanceof Element)) {
                    throw new Error(`Missing approved scene ${scene.day}`);
                }
                root.attribs["aria-hidden"] = "true";
                root.attribs.focusable = "false";
                delete root.attribs.role;
                root.children = root.children.filter((node) => node instanceof Element && node.name !== "title");
                addMotion(root, scene.day === 24);
                return jsx(root);
            });
            cases.push(`case ${scene.day}: return compact ? (${variants[1]}) : (${variants[0]});`);
            continue;
        }
        if (scene.day === 15) {
            const art = checklistScene();
            writeFileSync(
                "src/features/projectXmas/ChecklistArt.generated.tsx",
                `export function ChecklistElfArt({prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-15${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 10) {
            const art = sledScene();
            writeFileSync(
                "src/features/projectXmas/SledArt.generated.tsx",
                `export function SledElfArt({prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-10${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 7) {
            const art = treeScene();
            writeFileSync(
                "src/features/projectXmas/TreeArt.generated.tsx",
                `export function TreeElfArt({prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-07${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 5) {
            const art = chimneyScene();
            writeFileSync(
                "src/features/projectXmas/ChimneyArt.generated.tsx",
                `export function ChimneyElfArt({prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-05${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        const elf = readArt(scene.pose, true);
        pose(elf, scene.day, readArt(scene.tool));
        elf.attribs.x = "19";
        elf.attribs.y = "2";
        elf.attribs.width = "62";
        elf.attribs.height = "90";
        elf.attribs.overflow = "visible";
        const original = serialize(elf);
        const art = original;
        const expanded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 300 300" width="1500" height="1500">${art}</svg>`;
        const { info } = await sharp(Buffer.from(expanded))
            .trim({ background: "#00000000", threshold: 1 })
            .toBuffer({ resolveWithObject: true });
        if (info.trimOffsetLeft === undefined || info.trimOffsetTop === undefined) {
            throw new Error(`Missing painted bounds for day ${scene.day}`);
        }
        const bounds = [
            -info.trimOffsetLeft / 5 - 101,
            -info.trimOffsetTop / 5 - 101,
            info.width / 5 + 2,
            info.height / 5 + 2,
        ];
        if (scene.day === 17) {
            elf.attribs["aria-hidden"] = "true";
            writeFileSync(
                "src/features/projectXmas/SnowballArt.generated.tsx",
                `export function SnowballElfArt({prefix}:{prefix:string}) {return <svg viewBox="${bounds.join(" ")}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-snowball-elf>${jsx(elf)}</svg>;}\nexport function SnowballSplatArt() {return <g>${readArt(
                    "snow-splat",
                )
                    .children.map((child) => jsx(child as DOMNode))
                    .join("")}</g>;}\n`,
            );
        } else {
            const composition = await cardEdgeScene(scene, elf);
            cases.push(`case ${scene.day}: return ${jsx(composition)};`);
            for (const compact of [false, true]) {
                composition.attribs["data-compact"] = String(compact);
                writeFileSync(
                    resolve(scenes, `day-${String(scene.day).padStart(2, "0")}${compact ? "-mobile" : ""}.svg`),
                    serialize(composition),
                );
            }
            continue;
        }
        for (const compact of [false, true]) {
            const hat = compact ? ' data-compact="true"' : "";
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bounds.join(" ")}" preserveAspectRatio="xMidYMax meet" aria-hidden="true"${hat}><g data-pose="${scene.pose}" data-day="${scene.day}">${art}</g></svg>`;
            writeFileSync(
                resolve(scenes, `day-${String(scene.day).padStart(2, "0")}${compact ? "-mobile" : ""}.svg`),
                svg,
            );
        }
    }
    writeFileSync(
        "src/features/projectXmas/SceneArt.generated.tsx",
        `import type { Day } from "./calendar";
            import { ChimneyElfArt } from "./ChimneyArt.generated";
            import { TreeElfArt } from "./TreeArt.generated";
            import { SledElfArt } from "./SledArt.generated";
            import { ChecklistElfArt } from "./ChecklistArt.generated";
            import { SnowballElfArt } from "./SnowballArt.generated";
            export function SceneArt({day,prefix,compact}:Readonly<{day:Day;prefix:string;compact:boolean}>) {
                switch(day) {
                    case 5: return <ChimneyElfArt prefix={prefix}/>;
                    case 7: return <TreeElfArt prefix={prefix}/>;
                    case 10: return <SledElfArt prefix={prefix}/>;
                    case 15: return <ChecklistElfArt prefix={prefix}/>;
                    case 17: return <SnowballElfArt prefix={prefix}/>;
                    ${cases.join("\n")}
                }
            }\n`,
    );
}
