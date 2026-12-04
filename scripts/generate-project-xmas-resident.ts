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
    12: { "upper-body": -7, "near-upper-arm": -10 },
    13: { head: -3 },
    17: { "left-upper-arm": -40, "left-forearm": -20 },
    20: { "upper-body": -16, "near-upper-arm": -10, "near-forearm": 18 },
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

function officeWrapScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-9)",
        "near-shin": "translate(0 52) rotate(4)",
        "near-foot": "translate(0 52) rotate(4)",
        "far-thigh": "translate(149 327.3) rotate(9)",
        "far-shin": "translate(0 52) rotate(-4)",
        "far-foot": "translate(0 52) rotate(-4)",
        "far-upper-arm": "translate(164 244) rotate(28)",
        "far-forearm": "translate(0 40) rotate(-95)",
        "near-upper-arm": "translate(150 244) rotate(-70)",
        "near-forearm": "translate(0 40) rotate(-5)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        if (part === "near-forearm") {
            for (const child of node.children) {
                if (child instanceof Element) {
                    articulate(child);
                }
            }
            const cheer = htmlToDOM(
                `<g data-part="tape-cheer">${node.children.map((child) => serialize(child as DOMNode)).join("")}<g data-part="tape-dispenser" transform="translate(0 62) rotate(-90) scale(.8)" stroke="#473A3B" stroke-width="4" stroke-linejoin="round"><path d="M-30 4 H30 L24 32 H-24 Z" fill="#D94B50"/><circle cx="0" cy="0" r="20" fill="#EDE6D3"/><circle cx="0" cy="0" r="9" fill="#C58E63"/><path d="M-30 4 Q-50 14 -46 40 L-38 38 Q-42 18 -26 12 Z" fill="#DDE6EA" opacity=".85"/></g></g>`,
                { xmlMode: true },
            ).filter((child) => child instanceof Element);
            node.children = cheer as typeof node.children;
            return;
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
    }
    articulate(elf);
    const bow = (x: number, y: number, color: string, s = 1) =>
        `<g data-part="office-bow"><path d="M${x} ${y} C${x - 6 * s} ${y - 6 * s} ${x - 8 * s} ${y + 1 * s} ${x} ${y} Z M${x} ${y} C${x + 6 * s} ${y - 6 * s} ${x + 8 * s} ${y + 1 * s} ${x} ${y} Z M${x} ${y} L${x - 3 * s} ${y + 5 * s} M${x} ${y} L${x + 3 * s} ${y + 5 * s}" fill="${color}" stroke="#473A3B" stroke-width="1" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="${1.4 * s}" fill="${color}" stroke="#473A3B" stroke-width="1"/></g>`;
    const elfScale = 0.2;
    const footX = 192;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-office-wrap-scene>
        <defs>
            <pattern id="px-wrap-dots" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#D94B50"/><circle cx="3" cy="3" r="1.1" fill="#FFF4DF"/></pattern>
            <pattern id="px-wrap-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#315B54"/><rect width="2.2" height="6" fill="#E5B85E"/></pattern>
            <pattern id="px-wrap-gold" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#E5B85E"/><path d="M3.5 1.6 L4.1 3 L5.5 3.5 L4.1 4 L3.5 5.4 L2.9 4 L1.5 3.5 L2.9 3 Z" fill="#D94B50"/></pattern>
        </defs>
        <path data-part="office-floor" d="M0 127.4 H228" stroke="#C9B8A6" stroke-width="1.2"/>
        <g data-part="wrapped-office" stroke="#473A3B" stroke-width="1" stroke-linejoin="round">
            <g data-part="wrapped-clock">
                <circle cx="118" cy="32" r="9" fill="url(#px-wrap-stripes)"/>
                <path d="M118 23 V41 M109 32 H127" stroke="#D94B50" stroke-width="2"/>
                ${bow(118, 23, "#D94B50", 0.7)}
            </g>
            <g data-part="wrapped-cabinet">
                <rect x="6" y="72" width="26" height="55.4" rx="1.5" fill="url(#px-wrap-gold)"/>
                <path d="M19 72 V127.4 M6 98 H32" stroke="#315B54" stroke-width="2.6"/>
                <path d="M9 72 Q7 60 15.5 54.5 L22.5 54.5 Q31 60 29 72 Z" fill="url(#px-wrap-dots)"/>
                <path d="M19 54.5 Q14 46 17.5 40 Q23 45 19 54.5 Z M19 54 Q24 48 27 47 Q26 53 19 54 Z" fill="#47766A"/>
                ${bow(19, 55, "#E5B85E", 0.6)}
                ${bow(19, 72, "#315B54", 0.8)}
            </g>
            <g data-part="wrapped-desk">
                <rect x="42" y="95" width="24" height="32.4" fill="url(#px-wrap-dots)"/>
                <rect x="124" y="95" width="5" height="32.4" fill="url(#px-wrap-dots)"/>
                <rect x="38" y="88" width="94" height="7" rx="1" fill="url(#px-wrap-dots)"/>
                <path d="M54 88 V127.4 M38 91.5 H132" stroke="#E5B85E" stroke-width="2.4"/>
            </g>
            <g data-part="wrapped-monitor">
                <rect x="79" y="81" width="6" height="7" fill="url(#px-wrap-gold)"/>
                <rect x="64" y="56" width="36" height="26" rx="2" fill="url(#px-wrap-gold)"/>
                <path d="M82 56 V82 M64 69 H100" stroke="#D94B50" stroke-width="2.6"/>
                ${bow(82, 56, "#D94B50")}
            </g>
            <g data-part="wrapped-mug">
                <path d="M118 80 Q124 80 124 83.5 Q124 87 118 87" fill="none" stroke="#473A3B" stroke-width="1.6"/>
                <rect x="107" y="77" width="11" height="11" rx="1.5" fill="url(#px-wrap-stripes)"/>
                ${bow(112.5, 77, "#D94B50", 0.55)}
            </g>
            <g data-part="wrapped-chair">
                <path d="M137 124 H165" stroke-width="2"/>
                <circle cx="138.5" cy="125.6" r="1.8" fill="#473A3B"/><circle cx="151" cy="125.6" r="1.8" fill="#473A3B"/><circle cx="163.5" cy="125.6" r="1.8" fill="#473A3B"/>
                <rect x="149" y="104" width="4" height="20" fill="url(#px-wrap-stripes)"/>
                <rect x="152" y="73" width="10" height="28" rx="3" fill="url(#px-wrap-stripes)"/>
                <rect x="137" y="99" width="27" height="6" rx="2" fill="url(#px-wrap-stripes)"/>
                <path d="M157 73 V101" stroke="#D94B50" stroke-width="2"/>
                ${bow(157, 73, "#D94B50", 0.8)}
            </g>
        </g>
        <g data-part="empty-rolls" stroke="#473A3B" stroke-width="1" stroke-linejoin="round">
            <rect x="203" y="121.6" width="14" height="5.8" rx="1" fill="#C58E63"/>
            <ellipse cx="217" cy="124.5" rx="1.6" ry="2.9" fill="#8C5A3C"/>
            <rect x="219" y="113" width="6" height="14.4" fill="#C58E63"/>
            <ellipse cx="222" cy="113" rx="3" ry="1.2" fill="#8C5A3C"/>
            <path d="M172 125 L177 122 L178 126 Z M196 126 L201 124 L200 127 Z" fill="url(#px-wrap-dots)"/>
        </g>
        <g data-part="proud-elf" transform="translate(${footX + 157 * elfScale} ${127.4 - 459 * elfScale}) scale(${-elfScale} ${elfScale})">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
        <path data-part="hat-tape" d="M${footX - 4} 44 L${footX + 3} 47 L${footX + 2} 49.4 L${footX - 5} 46.4 Z" fill="#DDE6EA" stroke="#9FB3BB" stroke-width=".6" opacity=".9"/>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing office wrap composition");
    }
    return root;
}

function hiringScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-9)",
        "near-shin": "translate(0 52) rotate(4)",
        "near-foot": "translate(0 52) rotate(4)",
        "far-thigh": "translate(149 327.3) rotate(9)",
        "far-shin": "translate(0 52) rotate(-4)",
        "far-foot": "translate(0 52) rotate(-4)",
        "far-upper-arm": "translate(164 244) rotate(14)",
        "far-forearm": "translate(0 40) rotate(-24)",
        "near-upper-arm": "translate(150 244) rotate(-40)",
        "near-forearm": "translate(0 40) rotate(-40)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        if (part === "near-forearm") {
            for (const child of node.children) {
                if (child instanceof Element) {
                    articulate(child);
                }
            }
            const held = htmlToDOM(
                `<g data-part="stamp-slam"><g data-part="job-stamp" transform="rotate(80 0 48)" stroke="#473A3B" stroke-width="4" stroke-linejoin="round"><circle cx="0" cy="42" r="10" fill="#D94B50"/><path d="M-6 50 H6 L5 76 H-5 Z" fill="#875037"/><rect x="-24" y="76" width="48" height="12" rx="3" fill="#315B54"/><rect x="-22" y="88" width="44" height="7" rx="2" fill="#4F9D69"/></g>${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            ).filter((child) => child instanceof Element);
            node.children = held as typeof node.children;
            return;
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
    }
    articulate(elf);
    const elfScale = 0.2;
    const footX = 198;
    const cv = (x: number, y: number, angle: number) =>
        `<g transform="translate(${x} ${y}) rotate(${angle})"><rect x="-4.5" y="-6" width="9" height="12" rx="1" fill="#FFFDF4"/><circle cx="-1.6" cy="-3" r="1.3" fill="#C9D3D8" stroke="none"/><path d="M.6 -3.4 H2.6 M-2.8 0 H2.8 M-2.8 2.6 H1.6" stroke="#9FB3BB" stroke-width=".7"/></g>`;
    const accessories = [
        `<path d="M0 -21 L-1.6 -19 L0 -13 L1.6 -19 Z" fill="#D94B50"/>${cv(14, -18, 12)}`,
        `<path d="M-7.6 -31 Q-7.6 -38.6 0 -38.6 Q7.6 -38.6 7.6 -31 Z" fill="#E5B85E"/><path d="M-9.4 -31 H9.4" stroke-width="1.6"/><path d="M-9.4 -31 H9.4" stroke="#E5B85E" stroke-width=".7"/>${cv(14, -17, 6)}`,
        `<circle cx="-2.6" cy="-29" r="2.2" fill="#DDF0F4" fill-opacity=".7"/><circle cx="2.6" cy="-29" r="2.2" fill="#DDF0F4" fill-opacity=".7"/><path d="M-.4 -29 H.4" /><rect x="9" y="-12" width="10" height="7.5" rx="1.2" fill="#875037"/><path d="M12 -12 Q14 -15 16 -12" fill="none"/>`,
        `<path d="M0 -21.2 L-3.4 -23.2 V-19.2 Z M0 -21.2 L3.4 -23.2 V-19.2 Z" fill="#5DA9D6"/>${cv(14, -18, -8)}`,
        `<path d="M-6.6 -32.4 Q-2 -44 9 -40 Q4 -37.6 5.6 -32.4 Z" fill="#D94B50"/><circle cx="9.6" cy="-40" r="2" fill="#FFFDF4"/><path d="M-7.4 -32 H6.6" stroke="#FFF4DF" stroke-width="2.6"/>${cv(14, -18, 16)}`,
    ];
    const cookie = (x: number, index: number) =>
        `<g transform="translate(${x} 127.4)"><g data-part="cookie-hop"><g stroke="#473A3B" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"><path d="M-3.4 -22.4 L-11 -20 Q-14.6 -17.4 -11.6 -14.6 L-5.2 -14 L-6.6 -2.6 Q-7 .4 -4 .4 L-1.4 .4 L0 -6.4 L1.4 .4 L4 .4 Q7 .4 6.6 -2.6 L5.2 -14 L11.6 -14.6 Q14.6 -17.4 11 -20 L3.4 -22.4 Z" fill="#B9773F"/><circle cx="0" cy="-29" r="7" fill="#B9773F"/><path d="M-10.6 -19.2 Q-9.6 -17 -10.8 -15.2 M10.6 -19.2 Q9.6 -17 10.8 -15.2 M-6 -3.8 Q-3.6 -2.8 -1.4 -3.8 M1.4 -3.8 Q3.6 -2.8 6 -3.8" fill="none" stroke="#FFFDF4" stroke-width=".9"/><circle cx="-2.4" cy="-30" r=".9" fill="#473A3B" stroke="none"/><circle cx="2.4" cy="-30" r=".9" fill="#473A3B" stroke="none"/><path d="M-2.6 -26.6 Q0 -24.4 2.6 -26.6" fill="none" stroke="#FFFDF4" stroke-width=".9"/><circle cx="0" cy="-16.6" r="1.3" fill="${index % 2 ? "#4F9D69" : "#D94B50"}" stroke-width=".6"/><circle cx="0" cy="-11.6" r="1.3" fill="${index % 2 ? "#D94B50" : "#4F9D69"}" stroke-width=".6"/>${accessories[index]}</g></g></g>`;
    const queue = [128, 103, 78, 53, 28].map((x, i) => cookie(x, i)).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-hiring-scene>
        <g data-part="hiring-desk" stroke="#473A3B" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">
            <rect x="146" y="101.6" width="42" height="4" rx="1" fill="#875037"/>
            <rect x="149" y="105.6" width="36" height="21.8" fill="#A8693F"/>
            <circle cx="167" cy="116.4" r="6.4" fill="#4F9D69"/>
            <path d="M163.8 116.6 L166.2 119 L170.4 113.8" fill="none" stroke="#FFFDF4" stroke-width="1.6"/>
            <g data-part="hired-cvs"><rect x="150" y="98.8" width="14" height="2.8" rx=".6" fill="#FFFDF4"/><rect x="151" y="96.4" width="13" height="2.4" rx=".6" fill="#FFFDF4" transform="rotate(-3 157 97.6)"/></g>
            <rect x="171" y="100.4" width="16" height="1.2" fill="#FFFDF4"/>
        </g>
        <g data-part="approved-mark" stroke="#473A3B" stroke-width=".8" stroke-linejoin="round">
            <circle cx="176" cy="92" r="4.6" fill="#4F9D69"/>
            <path d="M173.8 92.2 L175.4 93.8 L178.4 90.2" fill="none" stroke="#FFFDF4" stroke-width="1.2" stroke-linecap="round"/>
        </g>
        <g data-part="hiring-elf" transform="translate(${footX + 157 * elfScale} ${127.4 - 459 * elfScale}) scale(${-elfScale} ${elfScale})">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
        <g data-part="cookie-queue">${queue}</g>
        <path data-part="hiring-sparkle" d="M146 78 L147 81 L150 82 L147 83 L146 86 L145 83 L142 82 L145 81 Z M220 84 L220.7 86 L222.7 86.7 L220.7 87.4 L220 89.4 L219.3 87.4 L217.3 86.7 L219.3 86 Z" fill="#E5B85E" stroke="#473A3B" stroke-width=".6"/>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing hiring composition");
    }
    return root;
}

type Point2 = readonly [number, number];
type Cubic = readonly [Point2, Point2, Point2, Point2];

function paperChain(segments: readonly Cubic[], spacing: number, offset = 0): string {
    const colors = [
        ["#D94B50", "#B93040"],
        ["#315B54", "#203F3D"],
        ["#E5B85E", "#C58E63"],
        ["#FFF4DF", "#C58E63"],
    ];
    const samples: { x: number; y: number; length: number }[] = [];
    let length = 0;
    for (const [a, b, c, d] of segments) {
        for (let step = samples.length === 0 ? 0 : 1; step <= 80; step += 1) {
            const t = step / 80;
            const u = 1 - t;
            const x = u ** 3 * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t ** 3 * d[0];
            const y = u ** 3 * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t ** 3 * d[1];
            const previous = samples.at(-1);
            length += previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
            samples.push({ x, y, length });
        }
    }
    const links: string[] = [];
    for (let index = 0; index * spacing <= length; index += 1) {
        const target = index * spacing;
        const at = samples.findIndex((sample) => sample.length >= target);
        const here = samples[Math.max(at, 1)];
        const before = samples[Math.max(at, 1) - 1];
        const angle = (Math.atan2(here.y - before.y, here.x - before.x) * 180) / Math.PI;
        const [color, edge] = colors[(index + offset) % colors.length];
        const transform = `translate(${here.x.toFixed(2)} ${here.y.toFixed(2)}) rotate(${angle.toFixed(1)})`;
        links.push(
            index % 2 === 0
                ? `<ellipse transform="${transform}" rx="${(spacing * 0.62).toFixed(2)}" ry="${(spacing * 0.4).toFixed(2)}" fill="none" stroke="${color}" stroke-width="${(spacing * 0.26).toFixed(2)}"/>`
                : `<ellipse transform="${transform}" rx="${(spacing * 0.62).toFixed(2)}" ry="${(spacing * 0.16).toFixed(2)}" fill="${color}" stroke="${edge}" stroke-width=".6"/>`,
        );
    }
    return links.join("");
}

function gingerbreadScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-6)",
        "near-shin": "translate(0 52) rotate(4)",
        "near-foot": "translate(0 52) rotate(2)",
        "far-thigh": "translate(149 327.3) rotate(5)",
        "far-shin": "translate(0 52) rotate(-3)",
        "far-foot": "translate(0 52) rotate(-2)",
        "far-upper-arm": "translate(164 244) rotate(-15)",
        "far-forearm": "translate(0 40) rotate(-70)",
        "near-upper-arm": "translate(150 244) rotate(-80)",
        "near-forearm": "translate(0 40) rotate(-25)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
        if (part === "near-forearm") {
            for (const child of node.children) {
                if (child instanceof Element) {
                    articulate(child);
                }
            }
            const wrapper = htmlToDOM(
                `<g data-part="icing-squeeze">${node.children.map((child) => serialize(child as DOMNode)).join("")}<g data-part="held-icing-bag" transform="translate(2 52) rotate(120) scale(.9)"><path d="M-12 -8 L40 -3 L46 0 L40 3 L-12 8 Q-18 0 -12 -8 Z" fill="#FFFDF4" stroke="#473A3B" stroke-width="3"/><path d="M-12 -8 Q-20 0 -12 8" fill="none" stroke="#D94B50" stroke-width="5"/></g></g>`,
                { xmlMode: true },
            )[0];
            if (wrapper instanceof Element) {
                node.children = [wrapper];
            }
        }
    }
    articulate(elf);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-gingerbread-scene>
        <g data-part="melis-spill" fill="#FFFDF4" stroke="#D9CDB7" stroke-width=".8">
            <path d="M0 127.4 Q2 119 12 118 Q22 112 34 117 Q44 116 48 127.4 Z"/>
            <path d="M28 117 Q34 108 40 112 Q44 104 46 110" fill="none" stroke="#FFFDF4" stroke-width="3" stroke-linecap="round"/>
            <path d="M44 127.4 Q50 123 60 124 Q72 122 78 127.4 Z"/>
            <path d="M124 127.4 Q132 123 142 124 Q150 122 156 127.4 Z"/>
            <circle cx="36" cy="117" r="1.1"/><circle cx="48" cy="120" r=".9"/><circle cx="160" cy="124" r="1"/><circle cx="118" cy="122" r=".8"/><circle cx="52" cy="118" r=".9"/><circle cx="166" cy="126" r=".8"/><circle cx="56" cy="110" r=".7"/>
        </g>
        <g data-part="melis-bag" stroke="#473A3B" stroke-width="1.2" stroke-linejoin="round" transform="translate(0 -6) rotate(72 18 120)">
            <path d="M8 108 H28 L30 126 H6 Z" fill="#F4F1EA"/>
            <path d="M8 108 L10 104 H26 L28 108" fill="#E1D9C9"/>
            <path d="M10 116 H26" stroke="#80A395" stroke-width="2.4"/>
        </g>
        <g data-part="melis-puff" fill="#FFFFFF" stroke="#D9CDB7" stroke-width=".6" opacity=".9">
            <circle cx="34" cy="114" r="3"/><circle cx="39" cy="111" r="2.2"/><circle cx="42" cy="115" r="1.6"/>
        </g>
        <g data-part="gingerbread-house" stroke="#473A3B" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
            <path d="M110 40 V20 H120 V50 Z" fill="#AD704A"/>
            <path d="M108 20 Q115 15 122 20 Q119 24 115 22 Q111 25 108 20 Z" fill="#FFFDF4" stroke="#D9CDB7" stroke-width=".8"/>
            <path d="M54 74 L91 38 L128 74 V127.4 H54 Z" fill="#C58E63"/>
            <circle cx="91" cy="60" r="6" fill="#E5B85E"/>
            <path d="M85 60 H97 M91 54 V66" fill="none" stroke="#FFFDF4" stroke-width="1.2"/>
            <path d="M54 82 Q58 87 62 82 Q66 87 70 82 Q74 87 78 82 Q82 87 86 82 Q90 87 94 82 Q98 87 102 82 Q106 87 110 82 Q114 87 118 82 Q122 87 126 82" fill="none" stroke="#FFFDF4" stroke-width="1.6"/>
            <path d="M91 22 L38 74 Q36 82 44 82 L91 36 Z" fill="#8F5536"/>
            <path d="M91 22 L144 74 Q146 82 138 82 L91 36 Z" fill="#8F5536"/>
            <path d="M89 26 L42 72 M93 26 L140 72" fill="none" stroke="#AD704A" stroke-width="3"/>
            <path d="M44 82 Q45 87 49 84 Q51 89 55 82 Q58 86 61 77 Q64 80 67 71 Q70 75 73 65 Q76 69 79 59 Q82 63 85 53 Q88 56 91 36" fill="none" stroke="#FFFDF4" stroke-width="1.8"/>
            <path d="M91 36 Q94 56 97 53 Q100 63 103 59 Q106 69 109 65 Q112 75 115 71" fill="none" stroke="#FFFDF4" stroke-width="1.8"/>
            <g data-part="nonstop" stroke="none">
                <circle cx="52" cy="70" r="2.3" fill="#D94B50"/><circle cx="62" cy="60" r="2.3" fill="#E5B85E"/><circle cx="72" cy="50" r="2.3" fill="#4F7FC4"/><circle cx="82" cy="40" r="2.3" fill="#315B54"/>
                <circle cx="100" cy="40" r="2.3" fill="#D94B50"/><circle cx="110" cy="50" r="2.3" fill="#E5B85E"/><circle cx="120" cy="60" r="2.3" fill="#4F7FC4"/><circle cx="130" cy="70" r="2.3" fill="#315B54"/>
                <circle cx="120" cy="96" r="2" fill="#4F7FC4"/><circle cx="62" cy="96" r="2" fill="#D94B50"/>
            </g>
            <g data-part="chocolate" fill="#5A3324" stroke="#3B2018" stroke-width=".8">
                <rect x="64.5" y="70" width="5" height="5" rx=".8" transform="rotate(45 67 72.5)"/>
                <rect x="112.5" y="70" width="5" height="5" rx=".8" transform="rotate(45 115 72.5)"/>
                <rect x="88.5" y="41" width="5" height="5" rx=".8" transform="rotate(45 91 43.5)"/>
            </g>
            <path d="M58 92 H70 V104 H58 Z M112 92 H124 V104 H112 Z" fill="#E5B85E"/>
            <path d="M64 92 V104 M58 98 H70 M118 92 V104 M112 98 H124" fill="none" stroke="#FFFDF4" stroke-width="1.4"/>
            <path d="M82 127.4 V111 Q91 101 100 111 V127.4 Z" fill="#5A3324"/>
            <circle cx="96" cy="119" r="1" fill="#E5B85E"/>
            <g data-part="nav-icing" fill="none" stroke="#FFFDF4" stroke-width="1.5">
                <path d="M81 98 V91 L86 98 V91"/>
                <path d="M93.4 96 A2.2 2.2 0 1 1 89 96 A2.2 2.2 0 1 1 93.4 96 M93.4 93.6 V98"/>
                <path d="M95.6 93.8 L97.9 98 L100.2 93.8"/>
            </g>
            <path data-part="fresh-icing" pathLength="1" d="M137 82 Q134 87 133 77 Q130 81 127 71 Q124 75 121 65 Q118 69 115 71" fill="none" stroke="#FFFDF4" stroke-width="2"/>
        </g>
        <g data-part="ground-nonstop" stroke="none">
            <circle cx="40" cy="126" r="1.8" fill="#4F7FC4"/><circle cx="66" cy="126" r="1.8" fill="#E5B85E"/><circle cx="140" cy="126" r="1.8" fill="#D94B50"/>
            <rect x="26" y="122" width="12" height="5" rx="1" fill="#5A3324" stroke="#3B2018" stroke-width=".8"/>
            <path d="M30 122 V127 M34 122 V127" stroke="#3B2018" stroke-width=".6"/>
        </g>
        <g data-part="gingerbread-elf" transform="translate(201 31) scale(-.21 .21)">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing gingerbread composition");
    }
    return root;
}

function snowmanScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-4)",
        "near-shin": "translate(0 52) rotate(2)",
        "near-foot": "translate(0 52) rotate(2)",
        "far-thigh": "translate(149 327.3) rotate(4)",
        "far-shin": "translate(0 52) rotate(-2)",
        "far-foot": "translate(0 52) rotate(-2)",
        "far-upper-arm": "translate(164 244) rotate(10)",
        "far-forearm": "translate(0 40) rotate(-10)",
        "near-upper-arm": "translate(150 244) rotate(-95)",
        "near-forearm": "translate(0 40) rotate(-45)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
        if (part === "near-forearm") {
            for (const child of node.children) {
                if (child instanceof Element) {
                    articulate(child);
                }
            }
            const wrapper = htmlToDOM(
                `<g data-part="snowman-cheer">${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (wrapper instanceof Element) {
                node.children = [wrapper];
            }
        }
    }
    articulate(elf);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-snowman-scene>
        <g data-part="dream-bubble">
            <g data-part="dream-trail" fill="#FFFFFF" stroke="#80A395" stroke-width="1">
                <circle cx="76" cy="38" r="2"/><circle cx="68" cy="34" r="3"/><circle cx="58" cy="30" r="4"/>
            </g>
            <g data-part="dream-cloud">
                <path d="M10 34 Q2 30 6 22 Q4 12 14 11 Q18 3 28 6 Q36 0 44 6 Q54 4 56 13 Q64 17 58 26 Q62 35 52 38 Q46 46 36 41 Q28 47 20 41 Q10 44 10 34 Z" fill="#FFFFFF" stroke="#80A395" stroke-width="1.2" stroke-linejoin="round"/>
                <g data-part="dream-sun">
                    <circle cx="18" cy="18" r="5" fill="#E5B85E" stroke="#C9963A" stroke-width=".8"/>
                    <path d="M18 9.5 V11.5 M18 24.5 V26.5 M9.5 18 H11.5 M24.5 18 H26.5 M12 12 L13.4 13.4 M22.6 22.6 L24 24 M24 12 L22.6 13.4 M12 24 L13.4 22.6" stroke="#E5B85E" stroke-width="1.2" stroke-linecap="round"/>
                </g>
                <g data-part="dream-ice-cream" stroke="#473A3B" stroke-width=".9" stroke-linejoin="round">
                    <path d="M28 22 L31.5 36 L35 22 Z" fill="#E1B98C"/>
                    <path d="M29.5 24.5 L33.5 28 M33.5 24.5 L30 29" stroke="#C58E63" stroke-width=".6"/>
                    <circle cx="31.5" cy="19.5" r="3.8" fill="#F4CAC4"/>
                    <circle cx="31.5" cy="14.5" r="3.2" fill="#FFFDF4"/>
                    <circle cx="32" cy="11" r="1.1" fill="#D94B50"/>
                </g>
                <g data-part="dream-briefcase" stroke="#473A3B" stroke-width=".9" stroke-linejoin="round">
                    <path d="M42 22 V19.5 Q42 18 43.5 18 H47.5 Q49 18 49 19.5 V22" fill="none"/>
                    <rect x="39" y="22" width="13" height="10" rx="1.5" fill="#875037"/>
                    <path d="M39 26 H52" stroke="#5A3324"/>
                    <rect x="44.3" y="25" width="2.4" height="2.2" rx=".4" fill="#E5B85E" stroke-width=".5"/>
                </g>
            </g>
        </g>
        <g data-part="snow-ground" fill="#FFFFFF" stroke="#C9DDE3" stroke-width="1">
            <path d="M56 127.4 Q62 118 80 117 Q96 114 112 117 Q128 118 132 127.4 Z"/>
            <path d="M140 127.4 Q146 119 154 119 Q162 119 166 127.4 Z"/>
        </g>
        <g data-part="snow-shovel" stroke="#473A3B" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" transform="translate(10 0) rotate(14 144 120)">
            <path d="M144 121 V88" stroke="#875037" stroke-width="2.2"/>
            <path d="M140 88 H148" stroke="#875037" stroke-width="2.2"/>
            <path d="M138 120 H150 L149 128 H139 Z" fill="#D94B50"/>
        </g>
        <g data-part="big-snowman" stroke="#80A395" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
            <path data-part="snowman-left-arm" d="M76 70 L58 58 M64 62 L60 54 M60 59 L53 59" fill="none" stroke="#6B4228" stroke-width="2"/>
            <g data-part="snowman-wave">
                <path d="M108 70 L124 56 M118 61 L120 53 M121 58 L128 58" fill="none" stroke="#6B4228" stroke-width="2"/>
            </g>
            <circle data-part="snow-ball" cx="92" cy="104" r="23" fill="#FFFFFF"/>
            <path d="M74 112 Q80 122 92 124" fill="none" stroke="#D4E9ED" stroke-width="3"/>
            <circle data-part="snow-ball" cx="92" cy="72" r="17" fill="#FFFFFF"/>
            <path d="M78 78 Q82 86 90 88" fill="none" stroke="#D4E9ED" stroke-width="2.4"/>
            <circle data-part="snow-ball" cx="92" cy="43" r="14" fill="#FFFFFF"/>
            <g stroke="none" fill="#2E2A2B">
                <circle cx="92" cy="70" r="2"/><circle cx="92" cy="78" r="2"/>
                <circle cx="92" cy="98" r="2.3"/><circle cx="92" cy="108" r="2.3"/>
                <circle cx="86" cy="40" r="1.6"/><circle cx="96" cy="40" r="1.6"/>
                <circle cx="85" cy="50" r=".9"/><circle cx="88" cy="52" r=".9"/><circle cx="92" cy="52.8" r=".9"/><circle cx="96" cy="52" r=".9"/><circle cx="99" cy="50" r=".9"/>
            </g>
            <circle cx="85.4" cy="39.4" r=".5" fill="#FFFFFF" stroke="none"/><circle cx="95.4" cy="39.4" r=".5" fill="#FFFFFF" stroke="none"/>
            <path d="M83 36 Q86 34 89 35.5 M94 35.5 Q97 34 100 36" fill="none" stroke="#2E2A2B" stroke-width="1"/>
            <path d="M91 44 L76 47 L91 47.5 Z" fill="#E8833A" stroke="#C0612A" stroke-width=".8"/>
            <path d="M84 45.6 L85 47 M80 46.4 L81 47.2" stroke="#C0612A" stroke-width=".6"/>
            <g data-part="snowman-scarf" stroke="#8E2F35" stroke-width=".9">
                <path d="M78 56 Q92 62 106 56 L106 61 Q92 67 78 61 Z" fill="#D94B50"/>
                <path d="M100 59 L106 78 L111 76 L104 58 Z" fill="#D94B50"/>
                <path d="M83 58 V63 M90 60 V65 M97 60 V65 M104 66 L109 64" stroke="#FFFDF4" stroke-width="1.4"/>
            </g>
            <g data-part="snowman-hat" stroke="#473A3B" stroke-width="1.2">
                <path d="M79 33 Q82 14 98 8 Q112 6 118 18 Q112 14 106 16 Q104 24 105 33 Z" fill="#D94B50"/>
                <path d="M77 31 Q92 26 107 31 L107 36 Q92 31 77 36 Z" fill="#FFFDF4"/>
                <g data-part="snowman-pompom"><circle cx="119" cy="20" r="4" fill="#FFFDF4"/></g>
            </g>
        </g>
        <g data-part="snowman-elf" transform="translate(203 53.6) scale(-.16 .16)">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing snowman composition");
    }
    return root;
}

function giftTowerScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-55)",
        "near-shin": "translate(0 52) rotate(70)",
        "near-foot": "translate(0 52) rotate(-10)",
        "far-thigh": "translate(149 327.3) rotate(2)",
        "far-shin": "translate(0 52) rotate(-2)",
        "far-foot": "translate(0 52)",
        "far-upper-arm": "translate(164 244) rotate(100)",
        "far-forearm": "translate(0 40) rotate(25)",
        "near-upper-arm": "translate(150 244) rotate(-100)",
        "near-forearm": "translate(0 40) rotate(-25)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
    }
    articulate(elf);
    function box(x: number, y: number, w: number, h: number, angle: number, fill: string, ribbon: string): string {
        const cx = x + w / 2;
        return `<g data-part="tower-gift" transform="rotate(${angle} ${cx} ${y + h})">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${fill}"/>
            <path d="M${cx - 2} ${y} H${cx + 2} V${y + h} H${cx - 2} Z" fill="${ribbon}"/>
        </g>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-gift-tower-scene>
        <g data-part="fallen-gift" stroke="#473A3B" stroke-width="1.2" stroke-linejoin="round" transform="rotate(-18 62 127)">
            <rect x="52" y="113" width="20" height="14" rx="1.5" fill="#4F7FC4"/>
            <path d="M60 113 H64 V127 H60 Z" fill="#E5B85E"/>
            <path d="M62 113 Q54 104 57 110 Q58 113 62 113 Q70 104 67 110 Q66 113 62 113 Z" fill="#E5B85E"/>
        </g>
        <path data-part="loose-ribbon" d="M74 126 Q80 120 84 126 Q88 131 92 125" fill="none" stroke="#D94B50" stroke-width="1.6" stroke-linecap="round"/>
        <g data-part="gift-tower" stroke="#473A3B" stroke-width="1.2" stroke-linejoin="round">
            ${box(94, 107.4, 46, 20, 0, "#D94B50", "#E5B85E")}
            <g data-part="tower-sway">
                ${box(101, 91.4, 34, 16, -4, "#315B54", "#D94B50")}
                ${box(96, 79.4, 40, 12, 3, "#E5B85E", "#D94B50")}
                ${box(105, 67.4, 26, 12, -5, "#4F7FC4", "#FFFDF4")}
                ${box(108, 59.4, 24, 8, 6, "#D94B50", "#FFFDF4")}
                <path d="M117 59 Q111 53 113 57 Q114 59.4 120 59.4 Q126 53 124 57 Q123 59.4 120 59.4" fill="#E5B85E" transform="rotate(6 120 67.4)"/>
                <g data-part="elf-wobble">
                    <g data-part="balancing-elf" transform="translate(99.6 -.3) scale(.13)">
                        ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
                    </g>
                </g>
            </g>
        </g>
        <g data-part="wobble-lines" fill="none" stroke="#80A395" stroke-width="1.2" stroke-linecap="round">
            <path d="M103 32 Q99 38 103 44 M97 34 Q93 39 97 44"/>
            <path d="M139 32 Q143 38 139 44 M145 34 Q149 39 145 44"/>
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing gift tower composition");
    }
    return root;
}

function treeStarScene(): Element {
    const elf = readArt("elf-bake", true);
    const tree = readArt("tree");
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-4)",
        "near-shin": "translate(0 52) rotate(2)",
        "near-foot": "translate(0 52) rotate(8)",
        "far-thigh": "translate(149 327.3) rotate(6)",
        "far-shin": "translate(0 52) rotate(-4)",
        "far-foot": "translate(0 52) rotate(6)",
        "far-upper-arm": "translate(164 244) rotate(-20)",
        "far-forearm": "translate(0 40) rotate(-50)",
        "near-upper-arm": "translate(150 244) rotate(-122)",
        "near-forearm": "translate(0 40) rotate(-12)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
        if (part === "near-forearm") {
            for (const child of node.children) {
                if (child instanceof Element) {
                    articulate(child);
                }
            }
            const wrapper = htmlToDOM(
                `<g data-part="star-reach">${node.children.map((child) => serialize(child as DOMNode)).join("")}<g data-part="held-star" transform="translate(-4 90) rotate(150)"><path d="M0.0 -48.0 L11.8 -16.2 L45.7 -14.8 L19.0 6.2 L28.2 38.8 L0.0 20.0 L-28.2 38.8 L-19.0 6.2 L-45.7 -14.8 L-11.8 -16.2 Z" fill="#E5B85E" stroke="#473A3B" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="0" r="8" fill="#FFFDF4"/></g></g>`,
                { xmlMode: true },
            )[0];
            if (wrapper instanceof Element) {
                node.children = [wrapper];
            }
        }
    }
    articulate(elf);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-tree-star-scene><g transform="translate(34 0)">
        <g data-part="christmas-tree" transform="translate(14 34.4) scale(.6)">
            ${tree.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
        <path data-part="tree-garland" d="M46 78 Q62 84 80 76 M34 104 Q58 112 90 100" fill="none" stroke="#E5B85E" stroke-width="1.4" stroke-linecap="round"/>
        <g data-part="tree-baubles" stroke="#473A3B" stroke-width=".8">
            <circle cx="70" cy="90" r="2.6" fill="#4F7FC4"/><circle cx="48" cy="96" r="2.4" fill="#D94B50"/><circle cx="62" cy="62" r="2.2" fill="#E5B85E"/>
        </g>
        <g data-part="fallen-bauble" stroke="#473A3B" stroke-width=".8">
            <circle cx="132" cy="124.6" r="2.8" fill="#4F7FC4"/>
            <path d="M131 121.4 H133" stroke-width="1.4"/>
        </g>
        <g data-part="ladder-wobble">
            <g data-part="step-ladder" transform="rotate(4 96 127.4)" stroke="#473A3B" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M104 62 L124 124" stroke="#875037" stroke-width="2.6"/>
                <path d="M86 127.4 L93 60 M106 127.4 L101 60" stroke="#C58E63" stroke-width="2.6"/>
                <path d="M88 112 H104 M89.5 98 H102.5 M91 84 H101.5 M92.5 70 H101" stroke="#C58E63" stroke-width="2.2"/>
                <path d="M91 60 H103" stroke="#875037" stroke-width="3"/>
            </g>
            <g data-part="ladder-elf" transform="rotate(-8 97 70)">
                <g transform="translate(119 5.7) scale(-.14 .14)">
                    ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
                </g>
            </g>
        </g>
        <g data-part="ladder-gap" fill="none" stroke="#80A395" stroke-width="1.2" stroke-linecap="round">
            <path d="M120 127 Q124 125 128 127"/>
            <path d="M112 118 Q110 122 112 126 M80 118 Q82 122 80 126"/>
        </g>
        <g data-part="star-sparkle" fill="#E5B85E" stroke="none">
            <path d="M62 26 L63 29 L66 30 L63 31 L62 34 L61 31 L58 30 L61 29 Z"/>
            <path d="M52 34 L52.7 36 L54.7 36.7 L52.7 37.4 L52 39.4 L51.3 37.4 L49.3 36.7 L51.3 36 Z"/>
        </g>
    </g></svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing tree star composition");
    }
    return root;
}

function treeHaulScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-28)",
        "near-shin": "translate(0 52) rotate(22)",
        "near-foot": "translate(0 52) rotate(6)",
        "far-thigh": "translate(149 327.3) rotate(24)",
        "far-shin": "translate(0 52) rotate(12)",
        "far-foot": "translate(0 52) rotate(-4)",
        "far-upper-arm": "translate(164 244) rotate(55)",
        "far-forearm": "translate(0 40) rotate(10)",
        "near-upper-arm": "translate(150 244) rotate(58)",
        "near-forearm": "translate(0 40) rotate(8)",
    };
    const lean = 12;
    const elfScale = 0.2;
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const turn = ([px, py]: number[], deg: number) => [
        px * Math.cos(rad(deg)) - py * Math.sin(rad(deg)),
        px * Math.sin(rad(deg)) + py * Math.cos(rad(deg)),
    ];
    const elbow = turn([0, 40], 58);
    const wrist = turn([0, 46], 66);
    const place = (lx: number, ly: number) =>
        turn([149.4 + lx * elfScale - 180, 35.6 + ly * elfScale - 127.4], lean).map(
            (v, i) => v + (i === 0 ? 180 : 127.4),
        );
    const [handX, handY] = place(150 + elbow[0] + wrist[0], 244 + elbow[1] + wrist[1]);
    const [shoulderX, shoulderY] = place(158, 236);
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
    }
    articulate(elf);
    const pine = (x: number, s: number) =>
        `<path d="M${x} ${127.4 - 40 * s} L${x + 10 * s} ${127.4 - 22 * s} H${x + 5 * s} L${x + 14 * s} ${127.4 - 6 * s} H${x - 14 * s} L${x - 5 * s} ${127.4 - 22 * s} H${x - 10 * s} Z" fill="#CFE3D8" stroke="#A9C9BB" stroke-width="1" stroke-linejoin="round"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-tree-haul-scene>
        <g data-part="forest">
            ${pine(14, 1.6)}${pine(36, 1.2)}${pine(52, 0.9)}
            <path d="M5 64 Q14 60 23 64 M27 82 Q36 78 45 82" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <path data-part="snow-ground" d="M0 127.4 Q40 122 90 124 Q150 121 228 125 V130 H0 Z" fill="#FFFFFF" stroke="#C9DDE3" stroke-width="1"/>
        <path data-part="drag-trail" d="M0 125.6 Q30 123.6 70 124.6" fill="none" stroke="#C9DDE3" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 3"/>
        <g data-part="dragged-tree">
            <g transform="translate(66 128.3) scale(.55 .38) rotate(-90)" stroke="#473A3B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M71 121 H89 V155 H71 Z" fill="#875037"/>
                <path d="M80 7 L112 52 H99 L134 94 H116 L154 136 H6 L44 94 H26 L61 52 H48 Z" fill="#315B54"/>
                <path d="M80 21 L60 49 M69 66 L48 89 M55 109 L33 128 M88 30 L101 47 M92 70 L113 90 M100 112 L128 130" stroke="#47766A" stroke-width="6"/>
            </g>
            <ellipse cx="151.8" cy="97.8" rx="1.8" ry="3.6" fill="#E6B98C" stroke="#473A3B" stroke-width="1"/>
            <ellipse cx="151.8" cy="97.8" rx=".7" ry="1.5" fill="none" stroke="#B8875F" stroke-width=".6"/>
            <path d="M80 104 Q86 100 92 104 M100 92 Q108 88 114 92 M110 112 Q118 108 124 112" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
            <g data-part="bullfinch">
                <g stroke="#473A3B" stroke-width=".9" stroke-linejoin="round">
                    <path d="M101 79 L95 77 L96 81 Z" fill="#473A3B"/>
                    <ellipse cx="106" cy="79" rx="6.5" ry="5.5" fill="#8C9AA3"/>
                    <path d="M106 84.5 Q100 84 101 79 Q104 76 109 78 Q112 81 106 84.5 Z" fill="#E0605A"/>
                    <circle cx="110.5" cy="74.5" r="3.6" fill="#E0605A"/>
                    <path d="M108 72 Q110.5 70 113.5 72.5 L112 74 Q110 72.5 108.2 73.6 Z" fill="#2E2A2B"/>
                    <path d="M113.8 74.6 L116 75.4 L113.6 76.4 Z" fill="#2E2A2B"/>
                </g>
                <circle cx="111.6" cy="74.6" r=".6" fill="#2E2A2B"/>
            </g>
            <g data-part="tree-snow-puff" fill="#FFFFFF" stroke="#C9DDE3" stroke-width=".6">
                <circle cx="66" cy="118" r="2.4"/><circle cx="61" cy="114" r="1.8"/><circle cx="58" cy="120" r="1.4"/>
            </g>
        </g>
        <path data-part="haul-rope" d="M151.8 97.8 Q${((151.8 + shoulderX) / 2).toFixed(1)} ${(shoulderY + 4).toFixed(1)} ${shoulderX.toFixed(1)} ${shoulderY.toFixed(1)}" fill="none" stroke="#C58E63" stroke-width="1.8" stroke-linecap="round"/>
        <g data-part="frosty-breath" fill="#FFFFFF" stroke="#C9DDE3" stroke-width=".7">
            <circle cx="210.5" cy="76" r="1.6"/><circle cx="215" cy="73.5" r="2.3"/><circle cx="220.5" cy="75" r="1.8"/>
        </g>
        <g data-part="forest-stump" stroke="#473A3B" stroke-width="1" stroke-linejoin="round">
            <path d="M42 121 L35 112 L38 109.6 L45.4 118.6 Z" fill="#C9D3D8"/>
            <path d="M35 112 L32 108.4 L35 106 L38 109.6 Z" fill="#D94B50"/>
            <path d="M38 127.4 V119 H48 V127.4" fill="#875037"/>
            <ellipse cx="43" cy="119" rx="5" ry="1.8" fill="#E6B98C"/>
        </g>
        <g data-part="elf-trudge">
            <g data-part="hauling-elf" transform="rotate(${lean} 180 127.4) translate(149.4 35.6) scale(${elfScale})">
                ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
            </g>
            <path data-part="rope-grip" d="M${shoulderX.toFixed(1)} ${shoulderY.toFixed(1)} Q${((shoulderX + handX) / 2).toFixed(1)} ${(Math.min(shoulderY, handY) - 1).toFixed(1)} ${handX.toFixed(1)} ${handY.toFixed(1)}" fill="none" stroke="#C58E63" stroke-width="1.8" stroke-linecap="round"/>
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing tree haul composition");
    }
    return root;
}

function jobSackScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-9)",
        "near-shin": "translate(0 52) rotate(4)",
        "near-foot": "translate(0 52) rotate(4)",
        "far-thigh": "translate(149 327.3) rotate(9)",
        "far-shin": "translate(0 52) rotate(-4)",
        "far-foot": "translate(0 52) rotate(-4)",
        "far-upper-arm": "translate(164 244) rotate(28)",
        "far-forearm": "translate(0 40) rotate(-95)",
        "near-upper-arm": "translate(150 244) rotate(-125)",
        "near-forearm": "translate(0 40) rotate(-10)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        if (part === "near-forearm") {
            for (const child of node.children) {
                if (child instanceof Element) {
                    articulate(child);
                }
            }
            const held = htmlToDOM(
                `<g data-part="magnifier-sweep"><g data-part="magnifier" stroke="#473A3B" stroke-width="4" stroke-linejoin="round"><path d="M-7 44 H7 L6 108 H-6 Z" fill="#875037"/><circle cx="0" cy="150" r="44" fill="#DDF0F4" fill-opacity=".75"/><circle cx="0" cy="150" r="44" fill="none" stroke="#E5B85E" stroke-width="10"/><circle cx="0" cy="150" r="44" fill="none"/><path d="M-20 128 Q-4 116 14 124" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/></g>${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            ).filter((child) => child instanceof Element);
            node.children = held as typeof node.children;
            return;
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
    }
    articulate(elf);
    const elfScale = 0.2;
    const footX = 196;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-job-sack-scene>
        <path data-part="sack-shadow" d="M50 127.4 Q95 122 142 127.4" fill="none" stroke="#C9B8A6" stroke-width="1.2"/>
        <g data-part="job-sack" stroke="#473A3B" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">
            <ellipse cx="95" cy="78" rx="28" ry="6" fill="#8E2B33"/>
            <g data-part="sack-jobs">
                <g data-part="job-paintbrush"><path d="M62 82 L46 60" stroke="#875037" stroke-width="3"/><path d="M46 60 L42 53 Q40 48 44 47 Q48 47 49 52 L50 58 Z" fill="#315B54"/><path d="M46 62 L50 59" stroke="#C9D3D8" stroke-width="3"/></g>
                <g data-part="job-wrench"><path d="M124 82 L141 58" stroke="#9FB3BB" stroke-width="3.4"/><path d="M137 57 Q138 50 145 50 L142 55 L146 58 L150 54 Q150 61 143 62 Z" fill="#C9D3D8"/></g>
                <g data-part="job-laptop" transform="rotate(14 116 70)"><rect x="104" y="55" width="24" height="16" rx="1.5" fill="#315B54"/><rect x="107" y="58" width="18" height="10" fill="#DDE6EA" stroke="none"/><path d="M109 61 H121 M109 64 H117" stroke="#9FB3BB" stroke-width="1"/><path d="M101 71 H131 L128 75 H104 Z" fill="#9FB3BB"/></g>
                <g data-part="job-chef-hat"><path d="M86 78 V66 Q79 63 82 56 Q85 50 92 53 Q96 46 103 52 Q110 51 109 59 Q108 64 104 66 V78 Z" fill="#FFFDF4"/><path d="M86 70 H104" stroke="#D5D5CB"/></g>
                <g data-part="job-hard-hat"><path d="M66 77 Q65 61 77 60 Q89 60 89 75 Z" fill="#E5B85E"/><path d="M77 60 V73" stroke="#C99A3E" stroke-width="1.6"/><path d="M61 76 H93" stroke-width="3.2"/><path d="M61 76 H93" stroke="#E5B85E" stroke-width="1.6"/></g>
            </g>
            <path d="M58 127.4 Q46 104 64 82 Q95 90 126 82 Q144 104 132 127.4 Z" fill="#D94B50"/>
            <path d="M120 88 Q132 104 128 124" fill="none" stroke="#B93040" stroke-width="3" opacity=".7"/>
            <path d="M65 81 Q95 92 125 81" fill="none" stroke="#FFF4DF" stroke-width="5"/>
            <path d="M65 81 Q95 92 125 81" fill="none" stroke="#473A3B" stroke-width="1" transform="translate(0 2.6)"/>
            <g data-part="job-stethoscope" fill="none"><path d="M70 82 Q62 94 68 104 Q74 110 72 116" stroke="#473A3B" stroke-width="1.6"/><circle cx="72" cy="118" r="3" fill="#C9D3D8"/></g>
            <g data-part="sack-search-icon" fill="none" stroke="#FFF4DF" stroke-width="3.2"><circle cx="97" cy="104" r="8"/><path d="M103 110 L109 116"/></g>
        </g>
        <g data-part="job-card-float">
            <g data-part="job-card" transform="translate(0 -12) rotate(-10 140 46)" stroke="#473A3B" stroke-width="1" stroke-linejoin="round">
                <rect x="128" y="30" width="26" height="32" rx="2.5" fill="#FFFDF4"/>
                <circle cx="135" cy="38" r="4" fill="#315B54"/>
                <path d="M133 38.6 L134.6 40 L137.4 36.4" fill="none" stroke="#FFFDF4" stroke-width="1.2"/>
                <path d="M132 47 H150 M132 51 H147 M132 55 H144" stroke="#C9D3D8" stroke-width="1.6" stroke-linecap="round"/>
                <path data-part="saved-heart" d="M148 33.6 Q148 31.4 150 31.4 Q151.4 31.4 151.8 32.8 Q152.2 31.4 153.6 31.4 Q155.6 31.4 155.6 33.6 Q155.6 36 151.8 38.8 Q148 36 148 33.6 Z" fill="#D94B50"/>
            </g>
            <path data-part="card-sparkle" d="M122 16 L123 19 L126 20 L123 21 L122 24 L121 21 L118 20 L121 19 Z M124 48 L124.7 50 L126.7 50.7 L124.7 51.4 L124 53.4 L123.3 51.4 L121.3 50.7 L123.3 50 Z" fill="#E5B85E"/>
        </g>
        <g data-part="searching-elf" transform="translate(${footX + 157 * elfScale} ${127.4 - 459 * elfScale}) scale(${-elfScale} ${elfScale})">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing job sack composition");
    }
    return root;
}

function stringLightsScene(): Element {
    const elf = readArt("elf-bake", true);
    const transforms: Record<string, string> = {
        "near-thigh": "translate(157 327.3) rotate(-9)",
        "near-shin": "translate(0 52) rotate(4)",
        "near-foot": "translate(0 52) rotate(4)",
        "far-thigh": "translate(149 327.3) rotate(9)",
        "far-shin": "translate(0 52) rotate(-4)",
        "far-foot": "translate(0 52) rotate(-4)",
        "far-upper-arm": "translate(164 244) rotate(14)",
        "far-forearm": "translate(0 40) rotate(-24)",
        "near-upper-arm": "translate(150 244) rotate(-100)",
        "near-forearm": "translate(0 40) rotate(-20)",
    };
    function articulate(node: Element) {
        delete node.attribs.id;
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
    }
    articulate(elf);
    const elfScale = 0.2;
    const footX = 160;
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const turn = ([px, py]: number[], deg: number) => [
        px * Math.cos(rad(deg)) - py * Math.sin(rad(deg)),
        px * Math.sin(rad(deg)) + py * Math.cos(rad(deg)),
    ];
    const elbow = turn([0, 40], -100);
    const wrist = turn([0, 48], -120);
    const handX = footX + 157 * elfScale - (150 + elbow[0] + wrist[0]) * elfScale;
    const handY = 127.4 - 459 * elfScale + (244 + elbow[1] + wrist[1]) * elfScale;
    const colors = ["#D94B50", "#E5B85E", "#4F9D69", "#5DA9D6"];
    const bulb = (x: number, y: number, angle: number, index: number) => {
        const color = colors[index % colors.length];
        return `<g data-part="light-bulb" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle}) scale(.85)" stroke="#473A3B" stroke-width=".7" stroke-linejoin="round"><circle cx="0" cy="5.4" r="5.2" fill="${color}" fill-opacity=".28" stroke="none"/><rect x="-1.5" y="-.6" width="3" height="2.4" rx=".5" fill="#315B54"/><path d="M0 1.6 C2.6 1.6 2.8 6 0 8.4 C-2.8 6 -2.6 1.6 0 1.6 Z" fill="${color}"/><path d="M-.9 3.4 Q-1.1 4.8 -.4 5.8" fill="none" stroke="#FFFDF4" stroke-width=".7"/></g>`;
    };
    const cx = handX;
    const cy = handY + 13;
    const coilBulbs = [
        [cx - 9.5, cy - 3, 28],
        [cx + 7.5, cy + 4, -30],
        [cx - 4, cy + 11, 10],
        [cx + 9, cy - 6, -40],
    ]
        .map(([x, y, a], i) => bulb(x, y, a, i))
        .join("");
    const dropBulbs = [
        [cx - 18, cy + 18, 30],
        [cx - 34, 124, 12],
    ]
        .map(([x, y, a], i) => bulb(x, y, a, i + 1))
        .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-string-lights-scene>
        <g data-part="power-strip" stroke="#473A3B" stroke-width="1" stroke-linejoin="round" stroke-linecap="round">
            <path d="M224 124.6 Q228 126 226 127.4" fill="none" stroke="#315B54" stroke-width="1.4"/>
            <rect x="190" y="120.4" width="34" height="7" rx="2" fill="#FFFDF4"/>
            <circle cx="208" cy="123.9" r="1.6" fill="#C9D3D8"/>
            <circle cx="216" cy="123.9" r="1.6" fill="#C9D3D8"/>
            <rect x="219.6" y="121.8" width="3" height="4.2" rx=".6" fill="#D94B50"/>
            <path d="M${(cx + 8).toFixed(1)} ${(cy + 12).toFixed(1)} C${(cx + 30).toFixed(1)} ${(cy + 30).toFixed(1)} 186 98 199 113" fill="none" stroke="#315B54" stroke-width="1.6"/>
            <rect x="195.6" y="112" width="7" height="9" rx="1.4" fill="#315B54"/>
            <path d="M197.4 116 H200.8" stroke="#6E8F89" stroke-width=".8"/>
        </g>
        <g data-part="plug-spark" fill="#E5B85E" stroke="#473A3B" stroke-width=".7" stroke-linejoin="round">
            <path d="M208 103 L209.6 107.4 L214 109 L209.6 110.6 L208 115 L206.4 110.6 L202 109 L206.4 107.4 Z"/>
            <path d="M188 106 L189 108.6 L191.6 109.6 L189 110.6 L188 113.2 L187 110.6 L184.4 109.6 L187 108.6 Z"/>
            <path d="M213 99 L216 101 L214 102.4 L218 104.6" fill="none" stroke="#E5B85E" stroke-width="1.4"/>
        </g>
        <g data-part="proud-elf" transform="translate(${footX + 157 * elfScale} ${127.4 - 459 * elfScale}) scale(${-elfScale} ${elfScale})">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
        <g data-part="scene-lights">
            <g data-part="light-coil" fill="none" stroke="#315B54" stroke-width="1.5">
                <ellipse cx="${cx.toFixed(1)}" cy="${(cy + 1).toFixed(1)}" rx="9" ry="12" transform="rotate(-12 ${cx.toFixed(1)} ${cy.toFixed(1)})"/>
                <ellipse cx="${(cx + 1).toFixed(1)}" cy="${(cy + 2).toFixed(1)}" rx="10" ry="11" transform="rotate(14 ${cx.toFixed(1)} ${cy.toFixed(1)})"/>
                <ellipse cx="${(cx - 1).toFixed(1)}" cy="${cy.toFixed(1)}" rx="8" ry="12.5"/>
                <path d="M${(cx - 6).toFixed(1)} ${(cy + 10).toFixed(1)} C${(cx - 14).toFixed(1)} ${(cy + 22).toFixed(1)} ${(cx - 30).toFixed(1)} 122 ${(cx - 50).toFixed(1)} 127.4" stroke-width="1.6"/>
                ${coilBulbs}
                ${dropBulbs}
            </g>
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing string lights composition");
    }
    return root;
}

function sledHillScene(): Element {
    const elf = readArt("elf-rest", true);
    const sled = readArt("sled");
    const transforms: Record<string, string> = {
        head: "rotate(-8 151 228)",
        "near-thigh": "translate(157 355) rotate(-44)",
        "near-shin": "translate(0 52) rotate(4)",
        "near-foot": "translate(0 52) rotate(-70)",
        "far-thigh": "translate(149 355) rotate(-48)",
        "far-shin": "translate(0 52) rotate(8)",
        "far-foot": "translate(0 52) rotate(-70)",
        "far-upper-arm": "translate(164 244) rotate(-20)",
        "far-forearm": "translate(0 40) rotate(-60)",
        "near-upper-arm": "translate(150 244) rotate(150)",
        "near-forearm": "translate(0 40) rotate(-20)",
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
                    child.attribs.d = "M181 201 Q194 197 207 202 Q203 216 192 216 Q183 214 181 201 Z";
                    child.attribs.fill = "#7A2E35";
                } else if (child.attribs.d.startsWith("M182 203")) {
                    child.attribs.d = "M184 203 Q194 200 205 204";
                    child.attribs.fill = "none";
                    child.attribs.stroke = "#FFFDF4";
                    child.attribs["stroke-width"] = "2.5";
                }
            }
        }
        for (const child of node.children) {
            if (child instanceof Element) {
                articulate(child);
            }
        }
        if (part === "near-upper-arm") {
            const wrapper = htmlToDOM(
                `<g data-part="sled-cheer">${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (wrapper instanceof Element) {
                node.children = [wrapper];
            }
        }
    }
    articulate(elf);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-sled-hill-scene>
        <g data-part="snow-hill" stroke="#B9C7C1" stroke-width="1.4" stroke-linejoin="round">
            <path d="M-4 127.4 C4 86 22 50 50 48 C70 47 84 64 104 88 C122 110 140 124 176 127.4 Z" fill="#FFFDF4"/>
            <path d="M24 66 Q36 56 50 55" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
            <path d="M58 52 C72 56 86 72 104 94 C120 113 138 123 166 126" fill="none" stroke="#D4E9ED" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g data-part="hill-footprints" fill="#D4E9ED" stroke="none">
            <ellipse cx="10" cy="104" rx="2.2" ry="1.2" transform="rotate(-55 10 104)"/>
            <ellipse cx="16" cy="90" rx="2.2" ry="1.2" transform="rotate(-55 16 90)"/>
            <ellipse cx="22" cy="78" rx="2.2" ry="1.2" transform="rotate(-50 22 78)"/>
            <ellipse cx="30" cy="66" rx="2.2" ry="1.2" transform="rotate(-40 30 66)"/>
        </g>
        <g data-part="snow-shovel" stroke="#473A3B" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
            <path d="M40 50 L33 25" stroke="#875037" stroke-width="2.4"/>
            <path d="M30.5 24 H36.5" stroke="#875037" stroke-width="2.4"/>
            <path d="M37 45 L45 43 L48 53 L41 56 Z" fill="#D94B50"/>
        </g>
        <g data-part="sled-slide">
            <g transform="translate(146 120.5) rotate(13)">
                <g data-part="snow-spray" fill="#FFFDF4" stroke="#B9C7C1" stroke-width=".8">
                    <circle cx="-21" cy="-3" r="3"/>
                    <circle cx="-26" cy="-8" r="2.2"/>
                    <circle cx="-22" cy="-12" r="1.5"/>
                    <circle cx="-30" cy="-2" r="1.7"/>
                </g>
                <g data-part="downhill-sled" transform="translate(-19.6 -30.7) scale(.24)">
                    ${sled.children.map((child) => serialize(child as DOMNode)).join("")}
                </g>
                <g data-part="sled-elf" transform="translate(-6 -15) rotate(-26) scale(.2) translate(-153 -355)">
                    ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
                </g>
            </g>
        </g>
        <g data-part="speed-lines" fill="none" stroke="#80A395" stroke-width="1.2" stroke-linecap="round">
            <path d="M104 84 L112 92"/>
            <path d="M110 96 L117 102"/>
        </g>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing sled hill composition");
    }
    return root;
}

function glueChainScene(): Element {
    const elf = readArt("elf-rest", true);
    const glue = readArt("glue-tube");
    const transforms: Record<string, string> = {
        head: "rotate(12 151 228)",
        "near-thigh": "translate(157 355) rotate(-44)",
        "near-shin": "translate(0 52) rotate(4)",
        "near-foot": "translate(0 52) rotate(-70)",
        "far-thigh": "translate(149 355) rotate(-112)",
        "far-shin": "translate(0 52) rotate(187)",
        "far-foot": "translate(0 52) rotate(-70)",
        "far-upper-arm": "translate(164 244) rotate(-80)",
        "far-forearm": "translate(0 40) rotate(-10)",
        "near-upper-arm": "translate(150 244) rotate(-30)",
        "near-forearm": "translate(0 40) rotate(-85)",
    };
    function articulate(node: Element) {
        const part = node.attribs["data-part"];
        if (transforms[part]) {
            node.attribs.transform = transforms[part];
        }
        if (part === "near-hand") {
            const tube = htmlToDOM(
                `<g data-part="held-glue" transform="translate(2 46) rotate(-100) scale(.55) translate(-64 -48)">${glue.children.map((child) => serialize(child as DOMNode)).join("")}<path data-part="glue-ooze" d="M46 -1 Q40 -12 47 -18 Q53 -11 49 -1 Z" fill="#FFFDF4" stroke="#B9C7C1" stroke-width="2"/></g>`,
                { xmlMode: true },
            )[0];
            if (tube instanceof Element) {
                node.children.push(tube);
            }
        }
        if (part === "face") {
            for (const child of node.children) {
                if (child instanceof Element && child.name === "path" && child.attribs.d.startsWith("M179 178")) {
                    child.attribs.d = "M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z";
                    child.attribs.fill = "#FFFDF4";
                    child.attribs["stroke-width"] = "2.4";
                }
                if (child instanceof Element && child.name === "path" && child.attribs.d.startsWith("M179 163")) {
                    child.attribs.d = "M177 160 Q188 150 199 158";
                }
            }
            node.children.push(
                ...htmlToDOM(
                    '<ellipse cx="190" cy="178" rx="3.8" ry="5.5" fill="#473A3B" stroke="none"/><circle cx="191" cy="176" r="1.2" fill="#FFFFFF" stroke="none"/><path d="M206 202 Q212 204 214 199" fill="none" stroke="#473A3B" stroke-width="2.4"/>',
                    { xmlMode: true },
                ).filter((child): child is Element => child instanceof Element),
            );
        }
        for (const child of node.children) {
            if (child instanceof Element && child.attribs["data-part"] !== "held-glue") {
                articulate(child);
            }
        }
        if (part === "near-forearm") {
            for (const child of node.children) {
                if (child instanceof Element) {
                    articulate(child);
                }
            }
            const wrapper = htmlToDOM(
                `<g data-part="glue-squeeze">${node.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
                { xmlMode: true },
            )[0];
            if (wrapper instanceof Element) {
                node.children = [wrapper];
            }
        }
    }
    articulate(elf);
    const coil = (cx: number, cy: number, rx: number, ry: number, tilt: number): Cubic[] => {
        const k = 0.5523;
        const cos = Math.cos((tilt * Math.PI) / 180);
        const sin = Math.sin((tilt * Math.PI) / 180);
        const at = (x: number, y: number): Point2 => [cx + x * cos - y * sin, cy + x * sin + y * cos];
        return [
            [at(rx, 0), at(rx, ry * k), at(rx * k, ry), at(0, ry)],
            [at(0, ry), at(-rx * k, ry), at(-rx, ry * k), at(-rx, 0)],
            [at(-rx, 0), at(-rx, -ry * k), at(-rx * k, -ry), at(0, -ry)],
            [at(0, -ry), at(rx * k, -ry), at(rx, -ry * k), at(rx, 0)],
        ];
    };
    const heap = (
        [
            [38, 72, 9, 5, -12, 0],
            [24, 92, 12, 7, -18, 1],
            [18, 101, 9, 6, 35, 2],
            [46, 101, 10, 6, -30, 1],
            [46, 94, 13, 7, 14, 3],
            [34, 82, 11, 6, 6, 2],
            [14, 112, 12, 8, 10, 0],
            [36, 108, 15, 8, -6, 2],
            [60, 110, 13, 8, 20, 1],
            [24, 120, 15, 6, 0, 3],
            [52, 121, 16, 6, -4, 0],
        ] as const
    )
        .map(([cx, cy, rx, ry, tilt, offset]) => paperChain(coil(cx, cy, rx, ry, tilt), 5, offset))
        .join("");
    const spill = paperChain(
        [
            [
                [38, 66],
                [32, 52],
                [20, 58],
                [24, 68],
            ],
            [
                [66, 116],
                [78, 128],
                [104, 128],
                [124, 120],
            ],
            [
                [124, 120],
                [134, 114],
                [128, 106],
                [131, 97],
            ],
        ],
        6,
    );
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 228 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false" data-glue-chain-scene>
        <g data-part="chain-heap">${heap}</g>
        <g data-part="glue-puddle">
            <path d="M114 127 Q111 121 121 120 Q126 116 133 119 Q138 116 142 121 Q148 122 146 127 Z" fill="#FFFDF4" stroke="#B9C7C1" stroke-width="1"/>
            <ellipse cx="126" cy="122.5" rx="3" ry="1" fill="#FFFFFF" stroke="none"/>
        </g>
        <g data-part="paper-chain">${spill}</g>
        <g data-part="glue-chain-elf" transform="translate(200 14.6) scale(-.28 .28)">
            ${elf.children.map((child) => serialize(child as DOMNode)).join("")}
        </g>
        <g data-part="new-link"><ellipse transform="translate(129 93) rotate(-70)" rx="3.7" ry="2.4" fill="none" stroke="#D94B50" stroke-width="1.6"/></g>
        <path data-part="glue-strand" d="M133.6 101.5 Q133 106 134.2 109" fill="none" stroke="#FFFDF4" stroke-width="1.4" stroke-linecap="round"/>
        <path data-part="glue-drop" d="M134 108 Q131 113 134 115 Q137 113 134 108 Z" fill="#FFFDF4" stroke="#B9C7C1" stroke-width=".8"/>
    </svg>`;
    const root = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    if (!(root instanceof Element)) {
        throw new Error("Missing glue chain composition");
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
    if (scene.day === 20) {
        decorations.push(await grounded("ribbon-bow", 50, 36));
    }
    if (scene.day === 20) {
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
            const grip = day === 3 ? [84, 88] : [80, 45];
            const scale = day === 3 ? 1.8 : 1.3;
            const drawing = htmlToDOM(
                `<g data-part="held-prop" fill="${tool.attribs.fill ?? "none"}" transform="${day === 17 ? "translate(268 178) scale(.8) translate(-50 -48)" : `translate(0 43) scale(${scale}) translate(${-grip[0]} ${-grip[1]})`}">${tool.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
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
        if (day === 13 && part === "head") {
            const accessory = tool;
            const drawing = htmlToDOM(
                `<g data-part="held-prop" fill="none" transform="translate(80 3)">${accessory.children.map((child) => serialize(child as DOMNode)).join("")}</g>`,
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
        residentCalendar.flatMap((scene) => [...(scene.frame === "gift" ? ["wrapping-pattern"] : [])]),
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
        if (scene.day === 5) {
            const art = snowmanScene();
            writeFileSync(
                "src/features/projectXmas/SnowmanArt.generated.tsx",
                `export function SnowmanElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-05${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 21) {
            const art = giftTowerScene();
            writeFileSync(
                "src/features/projectXmas/GiftTowerArt.generated.tsx",
                `export function GiftTowerElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-21${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 22) {
            const art = treeStarScene();
            writeFileSync(
                "src/features/projectXmas/TreeStarArt.generated.tsx",
                `export function TreeStarElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-22${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 14) {
            const art = treeHaulScene();
            writeFileSync(
                "src/features/projectXmas/TreeHaulArt.generated.tsx",
                `export function TreeHaulElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-14${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 8) {
            const art = jobSackScene();
            writeFileSync(
                "src/features/projectXmas/JobSackArt.generated.tsx",
                `export function JobSackElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-08${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 18) {
            const art = stringLightsScene();
            writeFileSync(
                "src/features/projectXmas/StringLightsArt.generated.tsx",
                `export function StringLightsElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-18${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 16) {
            const art = gingerbreadScene();
            writeFileSync(
                "src/features/projectXmas/GingerbreadArt.generated.tsx",
                `export function GingerbreadElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-16${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 11) {
            const art = sledHillScene();
            writeFileSync(
                "src/features/projectXmas/SledHillArt.generated.tsx",
                `export function SledHillElfArt({prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-11${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 9) {
            const art = glueChainScene();
            writeFileSync(
                "src/features/projectXmas/GlueChainArt.generated.tsx",
                `export function GlueChainElfArt({prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-09${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 7) {
            const art = officeWrapScene();
            writeFileSync(
                "src/features/projectXmas/OfficeWrapArt.generated.tsx",
                `export function OfficeWrapElfArt({prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-07${compact ? "-mobile" : ""}.svg`), serialize(art));
            }
            continue;
        }
        if (scene.day === 19) {
            const art = hiringScene();
            writeFileSync(
                "src/features/projectXmas/HiringArt.generated.tsx",
                `export function HiringElfArt({prefix: _prefix}:{prefix:string}) {return ${jsx(art)};}\n`,
            );
            for (const compact of [false, true]) {
                art.attribs["data-compact"] = String(compact);
                writeFileSync(resolve(scenes, `day-19${compact ? "-mobile" : ""}.svg`), serialize(art));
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
            import { HiringElfArt } from "./HiringArt.generated";
            import { OfficeWrapElfArt } from "./OfficeWrapArt.generated";
            import { GlueChainElfArt } from "./GlueChainArt.generated";
            import { SledHillElfArt } from "./SledHillArt.generated";
            import { GingerbreadElfArt } from "./GingerbreadArt.generated";
import { StringLightsElfArt } from "./StringLightsArt.generated";
            import { JobSackElfArt } from "./JobSackArt.generated";
            import { TreeHaulElfArt } from "./TreeHaulArt.generated";
            import { TreeStarElfArt } from "./TreeStarArt.generated";
            import { GiftTowerElfArt } from "./GiftTowerArt.generated";
            import { SnowmanElfArt } from "./SnowmanArt.generated";
            import { SledElfArt } from "./SledArt.generated";
            import { ChecklistElfArt } from "./ChecklistArt.generated";
            import { SnowballElfArt } from "./SnowballArt.generated";
            export function SceneArt({day,prefix,compact}:Readonly<{day:Day;prefix:string;compact:boolean}>) {
                switch(day) {
                    case 19: return <HiringElfArt prefix={prefix}/>;
                    case 7: return <OfficeWrapElfArt prefix={prefix}/>;
                    case 9: return <GlueChainElfArt prefix={prefix}/>;
                    case 11: return <SledHillElfArt prefix={prefix}/>;
                    case 16: return <GingerbreadElfArt prefix={prefix}/>;
        case 18: return <StringLightsElfArt prefix={prefix}/>;
                    case 8: return <JobSackElfArt prefix={prefix}/>;
                    case 14: return <TreeHaulElfArt prefix={prefix}/>;
                    case 22: return <TreeStarElfArt prefix={prefix}/>;
                    case 21: return <GiftTowerElfArt prefix={prefix}/>;
                    case 5: return <SnowmanElfArt prefix={prefix}/>;
                    case 10: return <SledElfArt prefix={prefix}/>;
                    case 15: return <ChecklistElfArt prefix={prefix}/>;
                    case 17: return <SnowballElfArt prefix={prefix}/>;
                    ${cases.join("\n")}
                }
            }\n`,
    );
}
