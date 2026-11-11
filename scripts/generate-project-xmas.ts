import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { DOMNode } from "html-react-parser";
import { Element, htmlToDOM } from "html-react-parser";
import { generateResidentScenes } from "./generate-project-xmas-resident";

const source = resolve("src/features/projectXmas/art-source");
const scenes = resolve("src/features/projectXmas/__fixtures__/scenes");

function escapeXml(value: string): string {
    return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function serialize(node: DOMNode): string {
    if (node instanceof Element) {
        const attributes = Object.entries(node.attribs)
            .map(([name, value]) => `${name}="${escapeXml(value)}"`)
            .join(" ");
        return `<${node.name}${attributes ? ` ${attributes}` : ""}>${node.children.map((child) => serialize(child as DOMNode)).join("")}</${node.name}>`;
    }
    return node.type === "text" ? escapeXml(node.data) : "";
}

function giftBoxScene(svg: string, compact: boolean): string {
    const [elf, peek, gift] = ["characters/elf-front.svg", "characters/elf-peek.svg", "props/gift.svg"].map((asset) => {
        const root = htmlToDOM(readFileSync(resolve(source, asset), "utf8"), { xmlMode: true }).find(
            (node) => node instanceof Element && node.name === "svg",
        );
        const drawing =
            root instanceof Element
                ? root.children.find((node) => node instanceof Element && node.name === "g")
                : undefined;
        if (!(drawing instanceof Element)) {
            throw new Error(`Missing gift-box art: ${asset}`);
        }
        return drawing;
    });
    const body = elf.children.find((node) => node instanceof Element && node.attribs["data-part"] === "upper-body");
    const hands = peek.children.find((node) => node instanceof Element && node.attribs.id === "edge-hands");
    const bow = gift.children.find((node) => node instanceof Element && node.attribs["data-part"] === "bow");
    if (!body || !hands || !bow) {
        throw new Error("Missing gift-box elf, hands or bow");
    }
    const original = htmlToDOM(svg, { xmlMode: true }).find((node) => node instanceof Element && node.name === "svg");
    const title =
        original instanceof Element
            ? original.children.find((node) => node instanceof Element && node.name === "title")
            : undefined;
    const lid = compact
        ? ""
        : `<g data-part="gift-lid" transform="translate(110 36.6) rotate(30) scale(0.34)" stroke-width="3.2">
        <rect x="16" y="46" width="128" height="52" rx="4" fill="#B93040"/>
        <path d="M72 46 H89 V98 H72 Z" fill="#E5B85E" stroke="none"/>
        ${serialize(bow as DOMNode)}
    </g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" role="img">
        ${title ? serialize(title as DOMNode) : ""}
        <defs><clipPath id="gift-box-elf-clip"><rect x="38" y="0" width="75" height="90"/></clipPath></defs>
        <g transform="translate(${compact ? 8 : 0} 0)" stroke="#473A3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <g data-part="open-gift-box">
                <path data-part="box-back" d="M40 62 L47 54 H111 V83 L104 89.2 H40 Z" fill="#B93040"/>
                <path d="M40 62 L47 56 H109 L104 64 Z" fill="#8F2F39"/>
                <g data-part="box-elf" clip-path="url(#gift-box-elf-clip)">
                    <g transform="translate(30 1.5) scale(0.24)" stroke-width="3.2">${serialize(body as DOMNode)}</g>
                </g>
                <g data-part="box-front">
                    <path d="M104 64 L111 56 V83 L104 89.2 Z" fill="#B93040"/>
                    <rect x="40" y="64" width="64" height="25.2" fill="#D94B50"/>
                    <path d="M68 64 H78 V89.2 H68 Z" fill="#E5B85E" stroke="none"/>
                    <rect data-part="box-rim" x="38.5" y="60" width="67" height="5" rx="1" fill="#B93040"/>
                </g>
                <g data-part="box-hands" transform="translate(30 4) scale(0.24)">${serialize(hands as DOMNode)}</g>
            </g>
${lid}
        </g>
    </svg>`;
}

function hammockScene(compact: boolean): string {
    const [elf, cookie] = ["characters/elf-rest.svg", "props/cookie-pepperkake.svg"].map((asset) => {
        const root = htmlToDOM(readFileSync(resolve(source, asset), "utf8"), { xmlMode: true }).find(
            (node) => node instanceof Element && node.name === "svg",
        );
        const drawing =
            root instanceof Element
                ? root.children.find((node) => node instanceof Element && node.name === "g")
                : undefined;
        if (!(drawing instanceof Element)) {
            throw new Error(`Missing hammock art: ${asset}`);
        }
        return drawing;
    });
    const upperBody = elf.children.find(
        (node) => node instanceof Element && node.attribs["data-part"] === "upper-body",
    );
    const head =
        upperBody instanceof Element
            ? upperBody.children.find((node) => node instanceof Element && node.attribs["data-part"] === "head")
            : undefined;
    if (!head) {
        throw new Error("Missing resting elf head");
    }
    const posts = [false, true]
        .map(
            (
                right,
            ) => `<g data-part="candy-cane-post" transform="translate(${right ? 160 : 0} 0) scale(${right ? -1 : 1} 1)">
            <path d="M9 85 V47 Q9 37 18 37 Q27 37 27 47 V51 Q27 53 24 53 Q21 53 21 51 V47 Q21 43 18 43 Q15 43 15 47 V85 Z" fill="#FFF4DF"/>
            <path d="M9.7 54 L14.3 49 V55 L9.7 60 Z M9.7 67 L14.3 62 V68 L9.7 73 Z M9.7 80 L14.3 75 V81 L9.7 85 Z M10 43 Q11 39 15 38 L18 42 Q14 42 14 46 Z M21 38 Q25 40 26 44 L21 47 Q21 44 18 43 Z M21.7 48 H26.3 V51 Q24 53 21.7 51 Z" fill="#D94B50" stroke="none"/>
            <path d="M7 86 Q12 83 17 86 L19 89.3 H5 Z" fill="#B93040"/>
        </g>`,
        )
        .join("");
    const bulbs = [
        [38, 68],
        [58, 78],
        [80, 82],
        [102, 78],
        [122, 68],
    ]
        .filter((_, index) => !compact || index % 2 === 0)
        .map(
            ([x, y]) => `<g data-part="bulb" transform="translate(${x} ${y})">
            <circle cy="3.5" r="4.3" fill="url(#hammock-bulb-glow)" stroke="none"/>
            <path d="M0 0 V2" stroke="#315B54" stroke-width="1"/>
            <circle cy="3.5" r="2.4" fill="#FFF2A6" stroke="#B69244" stroke-width="0.7"/>
            <path d="M-1 3 L-0.6 2.3" stroke="#FFFDF4" stroke-width="0.8"/>
        </g>`,
        )
        .join("");
    const needles = compact
        ? ""
        : `<path data-part="garland-detail" d="M28 56 L34 62 M29 61 L34 62 L34 57 M39 63 L45 69 M39 68 L45 69 L45 64 M51 70 L57 75 M51 75 L57 75 L57 71 M65 75 L71 79 M65 80 L71 79 L72 75 M79 77 L83 81 M78 81 L83 81 L85 77 M94 75 L91 80 M96 80 L91 80 L90 76 M108 70 L103 76 M110 75 L103 76 L103 71 M121 62 L116 69 M122 67 L116 69 L116 64 M133 55 L128 62 M134 60 L128 62 L128 57" fill="none" stroke="#80A395" stroke-width="0.8"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" aria-hidden="true" focusable="false">
        <defs><radialGradient id="hammock-bulb-glow"><stop stop-color="#FFE58A" stop-opacity="0.6"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient></defs>
        <g stroke="#473A3B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
            ${posts}
            <g data-part="garland-hammock">
                <path d="M23 50 Q80 91 137 50 L136 57 Q80 106 24 57 Z" fill="#47766A"/>
                <path d="M23 50 Q80 91 137 50" fill="none" stroke="#315B54" stroke-width="2"/>
            </g>
            <g data-part="reclining-elf">
                <g data-part="crossed-legs" transform="translate(22.5 0) scale(0.75 1)">
                    <g data-part="far-leg">
                        <path d="M89 66 L107 53 Q109 52 112 54 L126 63 L122 69 L108 61 L94 75 Z" fill="#E3D2B7"/>
                        <path d="M96 62 L101 58 L106 65 L101 68 Z M114 56 L119 59 L115 65 L110 62 Z" fill="#B63844" stroke="none"/>
                        <path d="M122 61 L127 62 Q134 59 134 54 Q132 50 135 48 Q140 47 141 52 Q143 62 133 67 L125 70 L121 67 Z" fill="#284A46"/>
                    </g>
                    <g data-part="near-leg">
                        <path d="M91 70 L110 66 L125 52 L130 57 L114 74 Q104 79 94 77 Z" fill="#FFF4DF"/>
                        <path d="M98 68 L104 67 L107 75 L101 77 Z M115 61 L119 57 L124 61 L120 65 Z" fill="#CE3F48" stroke="none"/>
                        <path d="M124 52 L129 54 Q137 49 137 44 Q137 40 133 42 Q130 41 132 38 Q138 33 142 39 Q147 48 137 58 L130 62 L126 59 Z" fill="#315B54"/>
                        <path d="M132 55 Q141 47 140 42" fill="none" stroke="#80A395" stroke-width="0.8"/>
                    </g>
                </g>
                <path d="M51 57 L58 55 L62 61 L57 65 Z" fill="#F6C7A6"/>
                <g data-part="reclining-torso">
                    <path d="M54 58 Q65 53 78 58 Q89 62 95 69 L93 77 Q74 83 60 71 L52 64 Z" fill="#D94B50"/>
                    <path d="M60 69 Q74 77 91 74 L93 77 Q74 83 60 71 Z" fill="#B93040" stroke="none"/>
                    <path d="M85 62 Q90 65 96 67 L94 76 Q89 78 85 77 Z" fill="#FFF4DF"/>
                    <path d="M85 64 L91 66 L90 76 L85 77 Z" fill="#315B54"/>
                    <path d="M86 67 L90 68 L89 72 L85 71 Z" fill="#E5B85E" stroke-width="0.7"/>
                    <path d="M54 57 L63 59 L58 66 L53 63 Z" fill="#FFF4DF"/>
                </g>
                <g transform="translate(53 59) rotate(-20) scale(0.23) translate(-158 -225)" stroke-width="3.2">${serialize(head as DOMNode)}</g>
                <g data-part="resting-arm">
                    <path d="M57 61 Q59 70 66 70 L74 64 L78 69 Q68 78 62 75 Q54 73 53 65 Z" fill="#D94B50"/>
                    <path d="M73 64 L76 62 L81 67 L78 70 Z" fill="#FFF4DF"/>
                    <path d="M76 62 Q77 59 80 60 L84 62 Q86 65 82 67 L79 67 Z" fill="#F6C7A6"/>
                    <path d="M80 62 L82 64" fill="none" stroke="#C78170" stroke-width="0.7"/>
                </g>
                <g data-part="gingerbread" transform="translate(73 49) rotate(15 10 10) scale(0.12)">${serialize(cookie)}</g>
            </g>
            <path data-part="garland-front" d="M23 53 Q80 105 137 53" fill="none" stroke="#315B54" stroke-width="2.5"/>
${needles}
            <path d="M22 51 L18 48 M22 51 L18 54 M138 51 L142 48 M138 51 L142 54" fill="none" stroke="#E5B85E" stroke-width="1.2"/>
            ${bulbs}
        </g>
    </svg>`;
}

async function generateProjectXmas() {
    mkdirSync(scenes, { recursive: true });
    for (const compact of [false, true]) {
        const suffix = compact ? "-mobile" : "";
        const svg = readFileSync(resolve(source, `scenes/day-23${suffix}.svg`), "utf8");
        writeFileSync(resolve(scenes, `day-23${suffix}.svg`), giftBoxScene(svg, compact));
        writeFileSync(resolve(scenes, `day-24${suffix}.svg`), hammockScene(compact));
    }
    await generateResidentScenes();
}

generateProjectXmas().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
});
