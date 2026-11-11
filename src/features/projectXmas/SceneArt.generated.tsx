import { ChecklistElfArt } from "./ChecklistArt.generated";
import { ChimneyElfArt } from "./ChimneyArt.generated";
import type { Day } from "./calendar";
import { SledElfArt } from "./SledArt.generated";
import { SnowballElfArt } from "./SnowballArt.generated";
import { TreeElfArt } from "./TreeArt.generated";
export function SceneArt({ day, prefix, compact }: Readonly<{ day: Day; prefix: string; compact: boolean }>) {
    switch (day) {
        case 5:
            return <ChimneyElfArt prefix={prefix} />;
        case 7:
            return <TreeElfArt prefix={prefix} />;
        case 10:
            return <SledElfArt prefix={prefix} />;
        case 15:
            return <ChecklistElfArt prefix={prefix} />;
        case 17:
            return <SnowballElfArt prefix={prefix} />;
        case 1:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"1"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-27.73164556962024 9.010126582278502) scale(1.3670886075949367)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-carry-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-carry-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-carry-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-carry-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-carry-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-carry-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-carry-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-carry-upper-body`}
                                    transform={"translate(0.0000 2.3000) rotate(-5 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-carry-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-72)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-carry-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-carry-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-carry-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-carry-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000) rotate(-5 160 228)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-carry-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-carry-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-carry-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-carry-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-72)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-carry-near-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-carry-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M27 40 H130 V93 H27 Z"}
                                                                    fill={"#D1AB72"}
                                                                ></path>
                                                                <path
                                                                    d={
                                                                        "M27 40 L9 22 H63 L78 40 L96 22 H150 L130 40 M78 40 V93"
                                                                    }
                                                                    fill={"#E8C99A"}
                                                                ></path>
                                                                <path d={"M48 65 H68 M48 72 H65"}></path>
                                                                <path
                                                                    d={"M94 52 V84"}
                                                                    stroke={"#FFF4DF"}
                                                                    strokeWidth={"10"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 2:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"2"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-11.1367292225201 2.027345844504026) scale(1.447721179624665)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-pull-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-pull-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-upper-body`}
                                    transform={"rotate(-12 157 325) rotate(-14 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-68)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-pull-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-pull-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-68)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-near-forearm`}
                                                transform={"translate(0 40) rotate(8) rotate(-18 0 0)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M20 20 H128 L145 43 L128 66 H20 Z"}
                                                                    fill={"#FFF4DF"}
                                                                ></path>
                                                                <circle cx={"130"} cy={"43"} r={"4"}></circle>
                                                                <path
                                                                    d={"M34 33 H94 M34 47 H82"}
                                                                    stroke={"#B8A68B"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 3:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"3"}
                >
                    <g
                        data-grounded-prop={"paint-can"}
                        fill={"none"}
                        transform={"translate(91.26797385620915 97.07320261437908) scale(0.32679738562091504)"}
                    >
                        <g stroke={"#473A3B"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <path d={"M43 25 H110 V83 Q77 100 43 83 Z"} fill={"#D94B50"}></path>
                            <ellipse cx={"77"} cy={"25"} rx={"34"} ry={"10"} fill={"#E5B85E"}></ellipse>
                            <path
                                d={"M43 38 Q10 25 35 77 M59 26 V51 Q65 60 68 50 V31"}
                                stroke={"#E5B85E"}
                                strokeWidth={"7"}
                            ></path>
                        </g>
                    </g>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-29.052369077306743 10.78154613466333) scale(1.3466334164588531)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-reach-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-reach-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-upper-body`}
                                    transform={"translate(0.00000 2.20000) rotate(-8 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-upper-arm`}
                                            transform={"translate(124 244) rotate(150)"}
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-forearm`}
                                                transform={"translate(0 39) rotate(0)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-upper-arm`}
                                            transform={"translate(195 244) rotate(-150) rotate(-24 0 0)"}
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-forearm`}
                                                transform={"translate(0 39) rotate(0) rotate(20 0 0)"}
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-reach-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.8) translate(-84 -88)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path d={"M100 37 H130 V59 H84 V88"}></path>
                                                                <rect
                                                                    x={"26"}
                                                                    y={"16"}
                                                                    width={"84"}
                                                                    height={"31"}
                                                                    rx={"8"}
                                                                    fill={"#E5B85E"}
                                                                ></rect>
                                                                <rect
                                                                    x={"77"}
                                                                    y={"75"}
                                                                    width={"15"}
                                                                    height={"24"}
                                                                    rx={"5"}
                                                                    fill={"#875037"}
                                                                ></rect>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-reach-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(5 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-reach-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-reach-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-reach-hat-tip`}
                                                        data-part={"hat-tip"}
                                                        data-pivot={"175 83"}
                                                    >
                                                        <path
                                                            d={
                                                                "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                            }
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                            }
                                                            fill={"#B93040"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                            fill={"none"}
                                                            stroke={"#F17C75"}
                                                            strokeWidth={"7"}
                                                        ></path>
                                                        <path
                                                            d={"M188 87 Q181 96 182 108"}
                                                            fill={"none"}
                                                            stroke={"#B93040"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                        <g
                                                            id={`${prefix}-px-elf-reach-pompom`}
                                                            data-part={"pompom"}
                                                            data-pivot={"247 111"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                }
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <path
                                                                d={"M251 132 Q259 131 260 124"}
                                                                fill={"none"}
                                                                stroke={"#DECCB1"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                        }
                                                        fill={"#FFF4DF"}
                                                    ></path>
                                                    <path
                                                        d={"M114 141 Q157 131 202 139"}
                                                        fill={"none"}
                                                        stroke={"#E1CFB2"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 4:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"4"}
                >
                    <g
                        data-grounded-prop={"toilet-roll"}
                        fill={"none"}
                        transform={"translate(93.8093023255814 88.89302325581396) scale(0.3953488372093023)"}
                    >
                        <g stroke={"#473A3B"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <path d={"M22 25 Q55 2 91 22 L109 61 Q75 83 40 66 Z"} fill={"#FFFDF4"}></path>
                            <ellipse cx={"95"} cy={"42"} rx={"19"} ry={"23"} fill={"#EEE8D9"}></ellipse>
                            <ellipse cx={"95"} cy={"42"} rx={"7"} ry={"10"} fill={"#B39470"}></ellipse>
                            <path d={"M22 25 L12 84 Q47 72 70 96 V60"} fill={"#FFFDF4"}></path>
                            <path d={"M24 66 L59 72"} stroke={"#D5D5CB"} strokeDasharray={"4 4"}></path>
                        </g>
                    </g>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-19.907692307692297 7.492307692307705) scale(1.3846153846153846)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-pull-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-pull-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-upper-body`}
                                    transform={"rotate(-12 157 325) rotate(-10 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-68)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-pull-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000) rotate(10 160 228)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-pull-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-68)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-near-forearm`}
                                                transform={"translate(0 40) rotate(8) rotate(-18 0 0)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={
                                                                        "M10 0 H48 Q24 43 54 70 Q72 89 46 115 L17 106 Q41 85 23 66 Q-1 41 10 0 Z"
                                                                    }
                                                                    fill={"#FFFDF4"}
                                                                    stroke={"#D8D9D0"}
                                                                ></path>
                                                                <path
                                                                    d={"M14 35 L42 38 M26 76 L60 84"}
                                                                    stroke={"#D8D9D0"}
                                                                    strokeDasharray={"4 4"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 6:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"6"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-34.05970149253733 11.071641791044783) scale(1.3432835820895523)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-reach-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-reach-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-upper-body`}
                                    transform={"translate(0.00000 2.20000)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-upper-arm`}
                                            transform={"translate(124 244) rotate(150)"}
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-forearm`}
                                                transform={"translate(0 39) rotate(0)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-upper-arm`}
                                            transform={"translate(195 244) rotate(-150)"}
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-forearm`}
                                                transform={"translate(0 39) rotate(0)"}
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-reach-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M4 8 Q90 35 176 8"}
                                                                    fill={"none"}
                                                                    stroke={"#315B54"}
                                                                ></path>
                                                                <g id={`${prefix}-bulb-0`} data-part={"bulb"}>
                                                                    <path d={"M16 11 v5"}></path>
                                                                    <ellipse
                                                                        cx={"16"}
                                                                        cy={"19"}
                                                                        rx={"4"}
                                                                        ry={"6"}
                                                                        fill={"#D94B50"}
                                                                    ></ellipse>
                                                                </g>
                                                                <g id={`${prefix}-bulb-1`} data-part={"bulb"}>
                                                                    <path d={"M45 18 v5"}></path>
                                                                    <ellipse
                                                                        cx={"45"}
                                                                        cy={"26"}
                                                                        rx={"4"}
                                                                        ry={"6"}
                                                                        fill={"#E5B85E"}
                                                                    ></ellipse>
                                                                </g>
                                                                <g id={`${prefix}-bulb-2`} data-part={"bulb"}>
                                                                    <path d={"M75 21 v5"}></path>
                                                                    <ellipse
                                                                        cx={"75"}
                                                                        cy={"29"}
                                                                        rx={"4"}
                                                                        ry={"6"}
                                                                        fill={"#47766A"}
                                                                    ></ellipse>
                                                                </g>
                                                                <g id={`${prefix}-bulb-3`} data-part={"bulb"}>
                                                                    <path d={"M105 21 v5"}></path>
                                                                    <ellipse
                                                                        cx={"105"}
                                                                        cy={"29"}
                                                                        rx={"4"}
                                                                        ry={"6"}
                                                                        fill={"#E5B85E"}
                                                                    ></ellipse>
                                                                </g>
                                                                <g id={`${prefix}-bulb-4`} data-part={"bulb"}>
                                                                    <path d={"M135 18 v5"}></path>
                                                                    <ellipse
                                                                        cx={"135"}
                                                                        cy={"26"}
                                                                        rx={"4"}
                                                                        ry={"6"}
                                                                        fill={"#D94B50"}
                                                                    ></ellipse>
                                                                </g>
                                                                <g id={`${prefix}-bulb-5`} data-part={"bulb"}>
                                                                    <path d={"M165 11 v5"}></path>
                                                                    <ellipse
                                                                        cx={"165"}
                                                                        cy={"19"}
                                                                        rx={"4"}
                                                                        ry={"6"}
                                                                        fill={"#E5B85E"}
                                                                    ></ellipse>
                                                                </g>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-reach-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(-5 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-reach-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-reach-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-reach-hat-tip`}
                                                        data-part={"hat-tip"}
                                                        data-pivot={"175 83"}
                                                    >
                                                        <path
                                                            d={
                                                                "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                            }
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                            }
                                                            fill={"#B93040"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                            fill={"none"}
                                                            stroke={"#F17C75"}
                                                            strokeWidth={"7"}
                                                        ></path>
                                                        <path
                                                            d={"M188 87 Q181 96 182 108"}
                                                            fill={"none"}
                                                            stroke={"#B93040"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                        <g
                                                            id={`${prefix}-px-elf-reach-pompom`}
                                                            data-part={"pompom"}
                                                            data-pivot={"247 111"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                }
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <path
                                                                d={"M251 132 Q259 131 260 124"}
                                                                fill={"none"}
                                                                stroke={"#DECCB1"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                        }
                                                        fill={"#FFF4DF"}
                                                    ></path>
                                                    <path
                                                        d={"M114 141 Q157 131 202 139"}
                                                        fill={"none"}
                                                        stroke={"#E1CFB2"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 8:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"8"}
                >
                    <g
                        data-grounded-prop={"gift"}
                        fill={"none"}
                        transform={"translate(93.2503748125937 78.71634182908545) scale(0.3298350824587706)"}
                    >
                        <g stroke={"#473A3B"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <g id={`${prefix}-part-box`} data-part={"box"}>
                                <rect x={"22"} y={"61"} width={"116"} height={"85"} rx={"5"} fill={"#D94B50"}></rect>
                                <rect x={"16"} y={"46"} width={"128"} height={"23"} rx={"4"} fill={"#B93040"}></rect>
                                <path d={"M72 46 H89 V146 H72 Z"} fill={"#E5B85E"}></path>
                            </g>
                            <g id={`${prefix}-part-bow`} data-part={"bow"}>
                                <path
                                    d={"M80 48 Q22 47 38 22 Q51 2 80 48 Q109 2 123 24 Q136 48 80 48 Z"}
                                    fill={"#E5B85E"}
                                ></path>
                            </g>
                        </g>
                    </g>
                    <g data-part={"gift-face"} transform={"translate(98 0)"} stroke={"#473A3B"} strokeWidth={"1"}>
                        <ellipse cx={"14"} cy={"111"} rx={"4"} ry={"5"} fill={"#FFFDF4"}></ellipse>
                        <ellipse cx={"26"} cy={"111"} rx={"4"} ry={"5"} fill={"#FFFDF4"}></ellipse>
                        <circle cx={"15"} cy={"112"} r={"1.7"} fill={"#473A3B"}></circle>
                        <circle cx={"25"} cy={"112"} r={"1.7"} fill={"#473A3B"}></circle>
                        <path
                            d={"M12 120 Q17 113 20 119 Q23 113 29 120 Q24 124 20 121 Q16 124 12 120"}
                            fill={"#473A3B"}
                        ></path>
                    </g>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-46.81250000000001 5.61875000000002) scale(1.40625)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-reach-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-reach-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-upper-body`}
                                    transform={"translate(0.00000 2.20000) rotate(14 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-upper-arm`}
                                            transform={"translate(124 244) rotate(150)"}
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-forearm`}
                                                transform={"translate(0 39) rotate(0)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-upper-arm`}
                                            transform={"translate(195 244) rotate(-150) rotate(-30 0 0)"}
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-forearm`}
                                                transform={"translate(0 39) rotate(0) rotate(20 0 0)"}
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-reach-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-65 -60)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M38 16 L104 30 L88 85 L25 70 Z"}
                                                                    fill={"#FFF4DF"}
                                                                ></path>
                                                                <path
                                                                    d={"M47 19 L100 31 L93 52 L40 39 Z"}
                                                                    fill={"#D94B50"}
                                                                ></path>
                                                                <path
                                                                    d={"M39 13 L47 0 L78 7 L76 22"}
                                                                    fill={"#315B54"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-reach-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(5 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-reach-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-reach-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-reach-hat-tip`}
                                                        data-part={"hat-tip"}
                                                        data-pivot={"175 83"}
                                                    >
                                                        <path
                                                            d={
                                                                "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                            }
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                            }
                                                            fill={"#B93040"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                            fill={"none"}
                                                            stroke={"#F17C75"}
                                                            strokeWidth={"7"}
                                                        ></path>
                                                        <path
                                                            d={"M188 87 Q181 96 182 108"}
                                                            fill={"none"}
                                                            stroke={"#B93040"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                        <g
                                                            id={`${prefix}-px-elf-reach-pompom`}
                                                            data-part={"pompom"}
                                                            data-pivot={"247 111"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                }
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <path
                                                                d={"M251 132 Q259 131 260 124"}
                                                                fill={"none"}
                                                                stroke={"#DECCB1"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                        }
                                                        fill={"#FFF4DF"}
                                                    ></path>
                                                    <path
                                                        d={"M114 141 Q157 131 202 139"}
                                                        fill={"none"}
                                                        stroke={"#E1CFB2"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 9:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"9"}
                >
                    <g data-grounded-prop={"workbench"} stroke={"#875037"} strokeWidth={"2"} strokeLinecap={"round"}>
                        <path
                            d={
                                "M14.264483627204044 105.64433249370276 V127.4 M60.143576826196494 105.64433249370276 V127.4"
                            }
                        ></path>
                        <rect
                            x={"10.264483627204044"}
                            y={"102.64433249370276"}
                            width={"53.87909319899245"}
                            height={"3"}
                            rx={"1"}
                            fill={"#C58E63"}
                        ></rect>
                        <path
                            d={
                                "M13.264483627204044 101.64433249370276 Q37.20403022670027 96.64433249370276 61.143576826196494 101.64433249370276"
                            }
                            fill={"#E1B98C"}
                            stroke={"#C58E63"}
                        ></path>
                    </g>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-44.680100755667496 9.606549118387903) scale(1.3602015113350128)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-bake-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-bake-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-bake-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-bake-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-bake-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-bake-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-bake-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-bake-upper-body`}
                                    transform={"translate(0.0000 2.3000) rotate(12 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-bake-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-50)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-bake-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-bake-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-bake-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-bake-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000) rotate(10 160 228)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-bake-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-bake-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-bake-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-bake-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-50) rotate(12 0 0)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-bake-near-forearm`}
                                                transform={"translate(0 40) rotate(8) rotate(-25 0 0)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-bake-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={
                                                                "translate(0 43) rotate(55) scale(1.3) translate(-80 -80)"
                                                            }
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"3.2"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <g transform={"rotate(-20 80 80)"}>
                                                                    <path
                                                                        d={"M10 73 H150 V89 H10 Z"}
                                                                        fill={"#875037"}
                                                                    ></path>
                                                                    <rect
                                                                        x={"31"}
                                                                        y={"56"}
                                                                        width={"98"}
                                                                        height={"48"}
                                                                        rx={"12"}
                                                                        fill={"#C58E63"}
                                                                    ></rect>
                                                                    <path
                                                                        d={"M44 67 H113"}
                                                                        stroke={"#DEB48C"}
                                                                        strokeWidth={"5"}
                                                                    ></path>
                                                                </g>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 11:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"11"}
                >
                    <path
                        data-grounded-prop={"sweeping-pile"}
                        d={
                            "M28.214285714285722 127.4 Q31.214285714285722 117.0326530612245 40.58163265306123 118.0326530612245 Q50.94897959183673 115.0326530612245 52.94897959183673 127.4 Z"
                        }
                        fill={"#FFFDF4"}
                        stroke={"#CDDCD6"}
                        strokeWidth={"1"}
                    ></path>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-43.72448979591837 8.104081632653063) scale(1.3775510204081634)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-front-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-front-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-upper-body`}
                                    transform={"translate(0.00000 2.20000) rotate(15 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-front-left-upper-arm`}
                                            transform={
                                                "translate(124.00000 244.00000) rotate(9.00000) scale(1.00000 0.94000)"
                                            }
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-forearm`}
                                                transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-right-upper-arm`}
                                            transform={
                                                "translate(195.00000 244.00000) rotate(-5.00000) scale(1.00000 0.94000) rotate(-15 0 0)"
                                            }
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-forearm`}
                                                transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-front-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={
                                                                "translate(0 43)  scale(0.75) translate(-80 -45)"
                                                            }
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"3.2"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M93 14 L69 105"}
                                                                    stroke={"#875037"}
                                                                    strokeWidth={"10"}
                                                                ></path>
                                                                <path
                                                                    d={"M47 95 L92 105 L111 151 L20 134 Z"}
                                                                    fill={"#E5B85E"}
                                                                ></path>
                                                                <path
                                                                    d={
                                                                        "M49 111 L37 134 M65 117 L59 139 M81 120 L83 145"
                                                                    }
                                                                    stroke={"#B88D3E"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-front-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(-5 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-front-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-front-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-front-hat-tip`}
                                                        data-part={"hat-tip"}
                                                        data-pivot={"175 83"}
                                                    >
                                                        <path
                                                            d={
                                                                "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                            }
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                            }
                                                            fill={"#B93040"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                            fill={"none"}
                                                            stroke={"#F17C75"}
                                                            strokeWidth={"7"}
                                                        ></path>
                                                        <path
                                                            d={"M188 87 Q181 96 182 108"}
                                                            fill={"none"}
                                                            stroke={"#B93040"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                        <g
                                                            id={`${prefix}-px-elf-front-pompom`}
                                                            data-part={"pompom"}
                                                            data-pivot={"247 111"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                }
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <path
                                                                d={"M251 132 Q259 131 260 124"}
                                                                fill={"none"}
                                                                stroke={"#DECCB1"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                        }
                                                        fill={"#FFF4DF"}
                                                    ></path>
                                                    <path
                                                        d={"M114 141 Q157 131 202 139"}
                                                        fill={"none"}
                                                        stroke={"#E1CFB2"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 12:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"12"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-17.21038961038962 5.935064935064943) scale(1.4025974025974026)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-pull-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-pull-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-upper-body`}
                                    transform={"rotate(-12 157 325) rotate(-7 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-68)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-pull-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-pull-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-68) rotate(-10 0 0)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-near-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <circle
                                                                    cx={"81"}
                                                                    cy={"48"}
                                                                    r={"37"}
                                                                    fill={"#D94B50"}
                                                                ></circle>
                                                                <path
                                                                    d={
                                                                        "M55 23 Q105 29 109 68 M45 43 Q85 42 105 77 M53 69 Q78 29 103 20 M58 81 Q86 44 117 39 M47 59 Q91 71 120 51 M112 75 Q140 98 153 69"
                                                                    }
                                                                    stroke={"#F1AAA4"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 13:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"13"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-51.864077669902926 -23.9398058252427) scale(1.7475728155339807)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-front-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-front-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-upper-body`}
                                    transform={"translate(0.00000 2.20000)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-front-left-upper-arm`}
                                            transform={
                                                "translate(124.00000 244.00000) rotate(9.00000) scale(1.00000 0.94000)"
                                            }
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-forearm`}
                                                transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-right-upper-arm`}
                                            transform={
                                                "translate(195.00000 244.00000) rotate(-5.00000) scale(1.00000 0.94000)"
                                            }
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-forearm`}
                                                transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-front-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43) scale(.7) translate(-80 -80)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"3.2"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={
                                                                        "M110 45 C133 22 91 9 72 29 C51 48 74 69 91 85 C120 114 93 147 60 132 C27 116 48 90 66 105"
                                                                    }
                                                                    fill={"none"}
                                                                    stroke={"#A77A39"}
                                                                    strokeWidth={"30"}
                                                                ></path>
                                                                <path
                                                                    d={
                                                                        "M110 45 C133 22 91 9 72 29 C51 48 74 69 91 85 C120 114 93 147 60 132 C27 116 48 90 66 105"
                                                                    }
                                                                    fill={"none"}
                                                                    stroke={"#E9BD57"}
                                                                    strokeWidth={"23"}
                                                                ></path>
                                                                <circle
                                                                    cx={"107"}
                                                                    cy={"35"}
                                                                    r={"6"}
                                                                    fill={"#694332"}
                                                                    stroke={"none"}
                                                                ></circle>
                                                                <circle
                                                                    cx={"58"}
                                                                    cy={"115"}
                                                                    r={"6"}
                                                                    fill={"#694332"}
                                                                    stroke={"none"}
                                                                ></circle>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-front-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(-3 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-front-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-front-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                ></g>
                                                <g data-part={"held-prop"} fill={"none"} transform={"translate(80 3)"}>
                                                    <g
                                                        stroke={"#473A3B"}
                                                        strokeWidth={"3.2"}
                                                        strokeLinecap={"round"}
                                                        strokeLinejoin={"round"}
                                                    >
                                                        <ellipse
                                                            cx={"80"}
                                                            cy={"116"}
                                                            rx={"67"}
                                                            ry={"24"}
                                                            fill={"#315B54"}
                                                        ></ellipse>
                                                        <g>
                                                            <path d={"M20 72 H32 V115 H20 Z"} fill={"#FFF4DF"}></path>
                                                            <ellipse
                                                                cx={"26"}
                                                                cy={"66"}
                                                                rx={"5"}
                                                                ry={"9"}
                                                                fill={"#E5B85E"}
                                                                stroke={"none"}
                                                            ></ellipse>
                                                        </g>
                                                        <g>
                                                            <path d={"M47 54 H59 V115 H47 Z"} fill={"#FFF4DF"}></path>
                                                            <ellipse
                                                                cx={"53"}
                                                                cy={"48"}
                                                                rx={"5"}
                                                                ry={"9"}
                                                                fill={"#E5B85E"}
                                                                stroke={"none"}
                                                            ></ellipse>
                                                        </g>
                                                        <g>
                                                            <path d={"M74 41 H86 V115 H74 Z"} fill={"#FFF4DF"}></path>
                                                            <ellipse
                                                                cx={"80"}
                                                                cy={"35"}
                                                                rx={"5"}
                                                                ry={"9"}
                                                                fill={"#E5B85E"}
                                                                stroke={"none"}
                                                            ></ellipse>
                                                        </g>
                                                        <g>
                                                            <path
                                                                d={"M101 54 H113 V115 H101 Z"}
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <ellipse
                                                                cx={"107"}
                                                                cy={"48"}
                                                                rx={"5"}
                                                                ry={"9"}
                                                                fill={"#E5B85E"}
                                                                stroke={"none"}
                                                            ></ellipse>
                                                        </g>
                                                        <g>
                                                            <path
                                                                d={"M128 72 H140 V115 H128 Z"}
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <ellipse
                                                                cx={"134"}
                                                                cy={"66"}
                                                                rx={"5"}
                                                                ry={"9"}
                                                                fill={"#E5B85E"}
                                                                stroke={"none"}
                                                            ></ellipse>
                                                        </g>
                                                        <path
                                                            d={"M20 121 Q80 143 140 121"}
                                                            fill={"none"}
                                                            stroke={"#47766A"}
                                                            strokeWidth={"9"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 14:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"14"}
                >
                    <path
                        data-part={"attached-ribbon"}
                        d={"M67.65445026178014 74.50994764397907 Q88 113 106 115"}
                        fill={"none"}
                        stroke={"#D94B50"}
                        strokeWidth={"2"}
                    ></path>
                    <g
                        data-grounded-prop={"gift"}
                        fill={"none"}
                        transform={"translate(93.2503748125937 78.71634182908545) scale(0.3298350824587706)"}
                    >
                        <g stroke={"#473A3B"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <g id={`${prefix}-part-box`} data-part={"box"}>
                                <rect x={"22"} y={"61"} width={"116"} height={"85"} rx={"5"} fill={"#D94B50"}></rect>
                                <rect x={"16"} y={"46"} width={"128"} height={"23"} rx={"4"} fill={"#B93040"}></rect>
                                <path d={"M72 46 H89 V146 H72 Z"} fill={"#E5B85E"}></path>
                            </g>
                            <g id={`${prefix}-part-bow`} data-part={"bow"}>
                                <path
                                    d={"M80 48 Q22 47 38 22 Q51 2 80 48 Q109 2 123 24 Q136 48 80 48 Z"}
                                    fill={"#E5B85E"}
                                ></path>
                            </g>
                        </g>
                    </g>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-45.413612565445014 4.981151832460739) scale(1.4136125654450262)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-reach-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-reach-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-reach-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-reach-upper-body`}
                                    transform={"translate(0.00000 2.20000) rotate(12 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-reach-left-upper-arm`}
                                            transform={"translate(124 244) rotate(150)"}
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-left-forearm`}
                                                transform={"translate(0 39) rotate(0)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-right-upper-arm`}
                                            transform={"translate(195 244) rotate(-150) rotate(-20 0 0)"}
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-reach-right-forearm`}
                                                transform={"translate(0 39) rotate(0)"}
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-reach-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M6 10 Q50 45 110 10 L122 30 Q60 70 6 34 Z"}
                                                                    fill={"#D94B50"}
                                                                ></path>
                                                                <path
                                                                    d={"M107 17 L151 72 L128 65 L117 89 L91 25"}
                                                                    fill={"#E5B85E"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-reach-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-reach-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(10 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-reach-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-reach-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-reach-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-reach-hat-tip`}
                                                        data-part={"hat-tip"}
                                                        data-pivot={"175 83"}
                                                    >
                                                        <path
                                                            d={
                                                                "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                            }
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                            }
                                                            fill={"#B93040"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                            fill={"none"}
                                                            stroke={"#F17C75"}
                                                            strokeWidth={"7"}
                                                        ></path>
                                                        <path
                                                            d={"M188 87 Q181 96 182 108"}
                                                            fill={"none"}
                                                            stroke={"#B93040"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                        <g
                                                            id={`${prefix}-px-elf-reach-pompom`}
                                                            data-part={"pompom"}
                                                            data-pivot={"247 111"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                }
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <path
                                                                d={"M251 132 Q259 131 260 124"}
                                                                fill={"none"}
                                                                stroke={"#DECCB1"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                        }
                                                        fill={"#FFF4DF"}
                                                    ></path>
                                                    <path
                                                        d={"M114 141 Q157 131 202 139"}
                                                        fill={"none"}
                                                        stroke={"#E1CFB2"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 16:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"16"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-29.126550868486333 11.360297766749397) scale(1.3399503722084367)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-front-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-front-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-upper-body`}
                                    transform={"translate(0.00000 2.20000)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-front-left-upper-arm`}
                                            transform={
                                                "translate(124.00000 244.00000) rotate(9.00000) scale(1.00000 0.94000)"
                                            }
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-forearm`}
                                                transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-right-upper-arm`}
                                            transform={
                                                "translate(195.00000 244.00000) rotate(-5.00000) scale(1.00000 0.94000) rotate(30 0 0)"
                                            }
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-forearm`}
                                                transform={
                                                    "translate(0.00000 39.00000) scale(1.00000 1.04255) rotate(15 0 0)"
                                                }
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-front-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M5 10 L70 5 L76 76 L11 81 Z"}
                                                                    fill={"#F8E7A8"}
                                                                ></path>
                                                                <path
                                                                    d={
                                                                        "M17 27 H23 V33 H17 Z M32 29 H59 M19 42 H25 V48 H19 Z M34 44 H61 M21 57 H27 V63 H21 Z M36 59 H61"
                                                                    }
                                                                    stroke={"#987A55"}
                                                                ></path>
                                                                <path
                                                                    d={"M17 27 L22 32 L29 21"}
                                                                    stroke={"#315B54"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-front-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(-10 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-front-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-front-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-front-hat-tip`}
                                                        data-part={"hat-tip"}
                                                        data-pivot={"175 83"}
                                                    >
                                                        <path
                                                            d={
                                                                "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                            }
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                            }
                                                            fill={"#B93040"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                            fill={"none"}
                                                            stroke={"#F17C75"}
                                                            strokeWidth={"7"}
                                                        ></path>
                                                        <path
                                                            d={"M188 87 Q181 96 182 108"}
                                                            fill={"none"}
                                                            stroke={"#B93040"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                        <g
                                                            id={`${prefix}-px-elf-front-pompom`}
                                                            data-part={"pompom"}
                                                            data-pivot={"247 111"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                }
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <path
                                                                d={"M251 132 Q259 131 260 124"}
                                                                fill={"none"}
                                                                stroke={"#DECCB1"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                        }
                                                        fill={"#FFF4DF"}
                                                    ></path>
                                                    <path
                                                        d={"M114 141 Q157 131 202 139"}
                                                        fill={"none"}
                                                        stroke={"#E1CFB2"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 18:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"18"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-34.1695760598504 10.78154613466333) scale(1.3466334164588531)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-front-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-front-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-sole`}
                                                opacity={"0.35000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-front-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-front-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L15 10 Q25 16 21 26 Q18 34 0 34 Q-18 34 -21 26 Q-25 16 -15 10 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-19 26 Q0 34 19 26"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3.5"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M-11 19 Q-5 16 0 17"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-19 26 Q0 31 19 26 Q18 34 0 35 Q-18 34 -19 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-front-upper-body`}
                                    transform={"translate(0.00000 2.20000) rotate(-8 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-front-left-upper-arm`}
                                            transform={
                                                "translate(124.00000 244.00000) rotate(9.00000) scale(1.00000 0.94000)"
                                            }
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-left-forearm`}
                                                transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-right-upper-arm`}
                                            transform={
                                                "translate(195.00000 244.00000) rotate(-5.00000) scale(1.00000 0.94000) rotate(25 0 0)"
                                            }
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-front-right-forearm`}
                                                transform={
                                                    "translate(0.00000 39.00000) scale(1.00000 1.04255) rotate(-15 0 0)"
                                                }
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-front-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M70 15 V34 M94 15 V34"}
                                                                    strokeWidth={"6"}
                                                                ></path>
                                                                <path
                                                                    d={"M59 32 H105 V60 Q81 84 59 60 Z"}
                                                                    fill={"#315B54"}
                                                                ></path>
                                                                <path
                                                                    d={"M81 77 Q77 98 34 95"}
                                                                    stroke={"#315B54"}
                                                                    strokeWidth={"4"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-front-body`} data-part={"body"} data-pivot={"159 325"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 252 L124 291"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <rect
                                                x={"150"}
                                                y={"294"}
                                                width={"24"}
                                                height={"21"}
                                                rx={"4"}
                                                fill={"#E5B85E"}
                                            ></rect>
                                            <rect
                                                x={"157"}
                                                y={"300"}
                                                width={"10"}
                                                height={"9"}
                                                rx={"1.5"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></rect>
                                            <path d={"M164 303 L171 303"} stroke={"#E5B85E"} strokeWidth={"3"}></path>
                                            <path
                                                d={"M160 252 L160 284"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.5"}
                                            ></path>
                                            <circle
                                                cx={"159"}
                                                cy={"263"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"160"}
                                                cy={"279"}
                                                r={"3.3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <path
                                                d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <g
                                                data-part={"held-prop"}
                                                fill={"none"}
                                                transform={"translate(85 255) scale(.9)"}
                                            >
                                                <g
                                                    stroke={"#473A3B"}
                                                    strokeWidth={"2"}
                                                    strokeLinecap={"round"}
                                                    strokeLinejoin={"round"}
                                                >
                                                    <path
                                                        d={
                                                            "M5 50 C20 -10 70 95 105 20 S10 8 40 60 S115 95 132 30 S65 15 80 70 S150 83 152 44"
                                                        }
                                                        fill={"none"}
                                                        stroke={"#315B54"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"41"}
                                                        cy={"60"}
                                                        rx={"6"}
                                                        ry={"9"}
                                                        fill={"#E5B85E"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"105"}
                                                        cy={"20"}
                                                        rx={"6"}
                                                        ry={"9"}
                                                        fill={"#D94B50"}
                                                    ></ellipse>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-front-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(5 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <g
                                                    id={`${prefix}-px-elf-front-ears`}
                                                    data-part={"ears"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M105 177 L97 165 L109 170"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M215 175 L223 162 L211 168"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                </g>
                                                <path
                                                    d={
                                                        "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <ellipse
                                                        cx={"126"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"196"}
                                                        cy={"190"}
                                                        rx={"11"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M128 167 Q136 160 145 164"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M174 160 Q184 153 191 159"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                        }
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"140"}
                                                        cy={"180"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <ellipse
                                                        cx={"188"}
                                                        cy={"178"}
                                                        rx={"3.4"}
                                                        ry={"5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"141"}
                                                        cy={"178"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <circle
                                                        cx={"189"}
                                                        cy={"176"}
                                                        r={"1.1"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <path
                                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                        fill={"#EDA98D"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.5"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                        <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                        <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                        <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                        <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-front-hat`}
                                                    transform={
                                                        "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                    }
                                                    data-part={"hat"}
                                                    data-pivot={"160 138"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-front-hat-tip`}
                                                        data-part={"hat-tip"}
                                                        data-pivot={"175 83"}
                                                    >
                                                        <path
                                                            d={
                                                                "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                            }
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                            }
                                                            fill={"#B93040"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                            fill={"none"}
                                                            stroke={"#F17C75"}
                                                            strokeWidth={"7"}
                                                        ></path>
                                                        <path
                                                            d={"M188 87 Q181 96 182 108"}
                                                            fill={"none"}
                                                            stroke={"#B93040"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                        <g
                                                            id={`${prefix}-px-elf-front-pompom`}
                                                            data-part={"pompom"}
                                                            data-pivot={"247 111"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                }
                                                                fill={"#FFF4DF"}
                                                            ></path>
                                                            <path
                                                                d={"M251 132 Q259 131 260 124"}
                                                                fill={"none"}
                                                                stroke={"#DECCB1"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                        }
                                                        fill={"#FFF4DF"}
                                                    ></path>
                                                    <path
                                                        d={"M114 141 Q157 131 202 139"}
                                                        fill={"none"}
                                                        stroke={"#E1CFB2"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 19:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"19"}
                >
                    <g data-grounded-prop={"workbench"} stroke={"#875037"} strokeWidth={"2"} strokeLinecap={"round"}>
                        <path
                            d={
                                "M28.302325581395365 105.56279069767443 V127.4 M52.255813953488385 105.56279069767443 V127.4"
                            }
                        ></path>
                        <rect
                            x={"24.302325581395365"}
                            y={"102.56279069767443"}
                            width={"31.95348837209302"}
                            height={"3"}
                            rx={"1"}
                            fill={"#C58E63"}
                        ></rect>
                        <path
                            d={
                                "M27.302325581395365 101.56279069767443 Q40.279069767441875 96.56279069767443 53.255813953488385 101.56279069767443"
                            }
                            fill={"#D4E9ED"}
                            stroke={"#80A395"}
                        ></path>
                    </g>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-46.09302325581395 6.562790697674416) scale(1.3953488372093026)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-bake-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-bake-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-bake-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-bake-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-bake-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-bake-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-bake-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-bake-upper-body`}
                                    transform={"translate(0.0000 2.3000) rotate(20 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-bake-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-50)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-bake-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-bake-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-bake-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-bake-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000) rotate(10 160 228)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-bake-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-bake-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-bake-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-bake-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-50) rotate(-20 0 0)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-bake-near-forearm`}
                                                transform={"translate(0 40) rotate(8) rotate(20 0 0)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-bake-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={
                                                                "translate(0 43)  scale(0.75) translate(-80 -45)"
                                                            }
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M16 26 Q73 5 141 24 L134 64 Q80 89 12 62 Z"}
                                                                    fill={"#E5B85E"}
                                                                ></path>
                                                                <path
                                                                    d={"M12 62 Q80 89 134 64 L134 78 Q80 99 12 76 Z"}
                                                                    fill={"#47766A"}
                                                                ></path>
                                                                <circle
                                                                    cx={"38"}
                                                                    cy={"42"}
                                                                    r={"3"}
                                                                    fill={"#B98C39"}
                                                                    stroke={"none"}
                                                                ></circle>
                                                                <circle
                                                                    cx={"78"}
                                                                    cy={"32"}
                                                                    r={"4"}
                                                                    fill={"#B98C39"}
                                                                    stroke={"none"}
                                                                ></circle>
                                                                <circle
                                                                    cx={"115"}
                                                                    cy={"46"}
                                                                    r={"3"}
                                                                    fill={"#B98C39"}
                                                                    stroke={"none"}
                                                                ></circle>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 20:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"20"}
                >
                    <path
                        data-part={"attached-ribbon"}
                        d={"M98.20454545454548 95.63863636363637 Q94.68181818181819 113 112.68181818181819 115"}
                        fill={"none"}
                        stroke={"#D94B50"}
                        strokeWidth={"2"}
                    ></path>
                    <g
                        data-grounded-prop={"ribbon-bow"}
                        fill={"none"}
                        transform={"translate(99.1007784264665 89.40305810397555) scale(0.38226299694189597)"}
                    >
                        <g stroke={"#473A3B"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <path
                                d={"M80 43 Q15 -9 16 30 Q18 63 80 43 Q145 -9 144 30 Q142 63 80 43 Z"}
                                fill={"#D94B50"}
                            ></path>
                            <path
                                d={"M73 45 L38 92 L63 86 L75 98 L85 50 L116 96 L120 77 L143 78 L89 43"}
                                fill={"#D94B50"}
                            ></path>
                            <ellipse cx={"82"} cy={"44"} rx={"12"} ry={"10"} fill={"#E5B85E"}></ellipse>
                        </g>
                    </g>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-5.340909090909092 -5.452272727272714) scale(1.5340909090909092)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-pull-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-pull-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-pull-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-pull-upper-body`}
                                    transform={"rotate(-12 157 325) rotate(-16 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-pull-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-68)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-pull-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000) rotate(-10 160 228)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-pull-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-pull-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-pull-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-68) rotate(-10 0 0)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-pull-near-forearm`}
                                                transform={"translate(0 40) rotate(8) rotate(18 0 0)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-pull-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-80 -45)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M6 10 Q50 45 110 10 L122 30 Q60 70 6 34 Z"}
                                                                    fill={"#D94B50"}
                                                                ></path>
                                                                <path
                                                                    d={"M107 17 L151 72 L128 65 L117 89 L91 25"}
                                                                    fill={"#E5B85E"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 21:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"21"}
                >
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-34.55000000000001 10.759999999999991) scale(1.3500000000000003)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-back-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-back-left-thigh`}
                                    transform={"translate(135.00000 327.20000) scale(1.00000 0.93000)"}
                                    data-part={"left-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-back-left-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 0.92473)"}
                                        data-part={"left-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-back-left-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.16279)"}
                                            data-part={"left-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -3 Q0 1 12 -3 L16 16 Q19 26 12 30 Q0 35 -12 30 Q-19 27 -16 16 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-12 19 Q0 23 12 19 L13 26 Q0 32 -13 26 Z"}
                                                fill={"#203F3D"}
                                            ></path>
                                            <path d={"M-12 -4 Q0 0 12 -4 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path d={"M0 11 V21"} stroke={"#80A395"} strokeWidth={"2.4"}></path>
                                            <g
                                                id={`${prefix}-px-elf-back-left-sole`}
                                                opacity={"0.80000"}
                                                data-part={"left-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-12 17 Q0 13 12 17 L13 26 Q0 34 -13 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                                <path
                                                    d={"M-7 20 L7 20 M-7 25 L7 25"}
                                                    stroke={"#9C7E58"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-back-right-thigh`}
                                    transform={"translate(184.00000 327.20000) scale(1.00000 1.00000)"}
                                    data-part={"right-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-11 -5 Q0 -10 11 -5 L10 44 Q0 51 -10 44 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-11 8 H11 V20 H-11 Z M-10 34 H10 V44 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-back-right-shin`}
                                        transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                        data-part={"right-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 44 Q0 50 -9 44 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 8 H10 V20 H-10 Z M-9.5 33 H9.5 V44 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-back-right-foot`}
                                            transform={"translate(0.00000 44.00000) scale(1.00000 1.00000)"}
                                            data-part={"right-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -3 Q0 1 12 -3 L16 16 Q19 26 12 30 Q0 35 -12 30 Q-19 27 -16 16 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-12 19 Q0 23 12 19 L13 26 Q0 32 -13 26 Z"}
                                                fill={"#203F3D"}
                                            ></path>
                                            <path d={"M-12 -4 Q0 0 12 -4 L14 7 Q0 13 -14 7 Z"} fill={"#47766A"}></path>
                                            <path d={"M0 11 V21"} stroke={"#80A395"} strokeWidth={"2.4"}></path>
                                            <g
                                                id={`${prefix}-px-elf-back-right-sole`}
                                                opacity={"0.00000"}
                                                data-part={"right-sole"}
                                                data-pivot={"0 0"}
                                            >
                                                <path
                                                    d={"M-12 17 Q0 13 12 17 L13 26 Q0 34 -13 26 Z"}
                                                    fill={"#D1AF7F"}
                                                    stroke={"#203F3D"}
                                                    strokeWidth={"2"}
                                                ></path>
                                                <path
                                                    d={"M-7 20 L7 20 M-7 25 L7 25"}
                                                    stroke={"#9C7E58"}
                                                    strokeWidth={"2"}
                                                ></path>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-back-upper-body`}
                                    transform={"translate(0.00000 2.20000) rotate(8 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-back-left-upper-arm`}
                                            transform={
                                                "translate(124.00000 244.00000) rotate(9.00000) scale(1.00000 0.94000)"
                                            }
                                            data-part={"left-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-back-left-forearm`}
                                                transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                data-part={"left-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                                <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-back-left-hand`}
                                                    data-part={"left-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"}
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={"M6 39 Q0 40 1 47"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2.2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-back-right-upper-arm`}
                                            transform={
                                                "translate(195.00000 244.00000) rotate(-5.00000) scale(1.00000 0.94000) rotate(-85 0 0)"
                                            }
                                            data-part={"right-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-4 5 V27"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-back-right-forearm`}
                                                transform={
                                                    "translate(0.00000 39.00000) scale(1.00000 1.04255) rotate(-25 0 0)"
                                                }
                                                data-part={"right-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-back-right-hand`}
                                                        data-part={"right-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={"translate(0 43)  scale(1.3) translate(-20 -20)"}
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"2.5"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <circle
                                                                    cx={"20"}
                                                                    cy={"20"}
                                                                    r={"9"}
                                                                    fill={"#D94B50"}
                                                                ></circle>
                                                                <path
                                                                    d={"M15 15 L25 25"}
                                                                    stroke={"#FFF4DF"}
                                                                    strokeWidth={"4"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-back-body`} data-part={"body"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q183 336 157 332 Q135 339 113 326 L121 263 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M187 245 Q185 281 192 317 Q174 326 158 322 L157 332 Q185 339 204 323 L197 240 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M130 253 L124 288"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"5"}
                                            ></path>
                                            <path
                                                d={"M159 247 L158 290 M158 309 L157 326"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"2.4"}
                                            ></path>
                                            <path
                                                d={
                                                    "M116 310 Q139 317 157 314 Q179 318 202 309 L204 323 Q183 336 158 332 L158 325 L153 332 Q133 338 113 326 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M137 295 L136 310 M182 296 L183 310"}
                                                fill={"none"}
                                                stroke={"#E5B85E"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path
                                                d={"M144 214 L176 214 L178 235 Q161 245 142 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q160 229 176 218 V227 Q161 239 144 229 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M137 229 Q160 245 181 228 L195 236 Q179 254 158 253 Q139 253 125 237 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M140 238 Q160 250 181 237"}
                                                fill={"none"}
                                                stroke={"#E1CFB2"}
                                                strokeWidth={"2.6"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-back-head`}
                                            transform={
                                                "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000) rotate(-5 160 228)"
                                            }
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M95 160 Q98 173 108 178 M223 158 Q223 171 213 177"}
                                                    fill={"none"}
                                                    stroke={"#D7977D"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M112 149 Q117 124 159 125 Q202 124 209 149 L211 181 Q208 207 183 223 Q160 236 138 221 Q111 203 109 177 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M201 151 Q208 187 183 207 Q159 225 139 216 L144 226 L154 223 L164 229 L174 222 L182 223 Q209 209 214 181 L209 149 Z"
                                                    }
                                                    fill={"#694332"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M126 165 Q121 186 134 197 M144 163 Q136 189 150 207 M164 160 Q158 183 168 204 M186 162 Q184 186 179 195"
                                                    }
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M137 214 L145 225 L154 222 L164 229 L174 222 L182 224 L190 215"}
                                                    fill={"#875037"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-back-hat-direction`}
                                                    transform={"translate(320 0) scale(-1 1)"}
                                                >
                                                    <g
                                                        id={`${prefix}-px-elf-back-hat`}
                                                        transform={
                                                            "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                        }
                                                        data-part={"hat"}
                                                        data-pivot={"160 138"}
                                                    >
                                                        <g
                                                            id={`${prefix}-px-elf-back-hat-tip`}
                                                            data-part={"hat-tip"}
                                                            data-pivot={"175 83"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                                }
                                                                fill={"#D94B50"}
                                                            ></path>
                                                            <path
                                                                d={
                                                                    "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                                }
                                                                fill={"#B93040"}
                                                                stroke={"none"}
                                                            ></path>
                                                            <path
                                                                d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                                fill={"none"}
                                                                stroke={"#F17C75"}
                                                                strokeWidth={"7"}
                                                            ></path>
                                                            <path
                                                                d={"M188 87 Q181 96 182 108"}
                                                                fill={"none"}
                                                                stroke={"#B93040"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                            <g
                                                                id={`${prefix}-px-elf-back-pompom`}
                                                                data-part={"pompom"}
                                                                data-pivot={"247 111"}
                                                            >
                                                                <path
                                                                    d={
                                                                        "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                    }
                                                                    fill={"#FFF4DF"}
                                                                ></path>
                                                                <path
                                                                    d={"M251 132 Q259 131 260 124"}
                                                                    fill={"none"}
                                                                    stroke={"#DECCB1"}
                                                                    strokeWidth={"3"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M114 141 Q157 131 202 139"}
                                                            fill={"none"}
                                                            stroke={"#E1CFB2"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 22:
            return (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 196 130"}
                    preserveAspectRatio={"xMidYMax meet"}
                    aria-hidden={"true"}
                    focusable={"false"}
                    data-card-edge-art={"22"}
                >
                    <path
                        data-grounded-prop={"sweeping-pile"}
                        d={
                            "M39.881889763779554 127.4 Q42.881889763779554 111.37637795275592 54.92913385826775 112.37637795275592 Q67.97637795275594 109.37637795275592 69.97637795275594 127.4 Z"
                        }
                        fill={"#E1B98C"}
                        stroke={"#C58E63"}
                        strokeWidth={"1"}
                    ></path>
                    <g
                        data-part={"edge-elf"}
                        transform={"translate(-46.9763779527559 4.659842519685043) scale(1.4173228346456694)"}
                    >
                        <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            viewBox={"0 0 320 480"}
                            width={"62"}
                            height={"90"}
                            role={"img"}
                            x={"19"}
                            y={"2"}
                            overflow={"visible"}
                            aria-hidden={"true"}
                            focusable={"false"}
                        >
                            <g
                                id={`${prefix}-px-elf-bake-profile-character`}
                                stroke={"#473A3B"}
                                strokeWidth={"3.2"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                            >
                                <g
                                    id={`${prefix}-px-elf-bake-far-thigh`}
                                    transform={"translate(149.0000 327.3000) rotate(-9.6297)"}
                                    data-part={"far-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-bake-far-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(48.5927)"}
                                        data-part={"far-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#B63844"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-bake-far-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(-38.9630)"}
                                            data-part={"far-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#284A46"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#3D655B"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-bake-near-thigh`}
                                    transform={"translate(157.0000 327.3000) rotate(-40.1281)"}
                                    data-part={"near-thigh"}
                                    data-pivot={"0 0"}
                                >
                                    <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-bake-near-shin`}
                                        transform={"translate(0.0000 52.0000) rotate(37.3879)"}
                                        data-part={"near-shin"}
                                        data-pivot={"0 0"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                        <path
                                            d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                            fill={"#CE3F48"}
                                            stroke={"none"}
                                        ></path>
                                        <g
                                            id={`${prefix}-px-elf-bake-near-foot`}
                                            transform={"translate(0.0000 52.0000) rotate(2.7403)"}
                                            data-part={"near-foot"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={
                                                    "M-12 -4 Q0 0 12 -4 L17 9 Q29 19 39 6 Q43 0 45 6 Q48 21 35 26 Q23 32 9 28 L-11 25 Q-16 23 -15 15 Z"
                                                }
                                                fill={"#315B54"}
                                            ></path>
                                            <path
                                                d={"M-10 20 L14 24 Q33 29 42 18"}
                                                fill={"none"}
                                                stroke={"#203F3D"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <path d={"M-12 -5 Q0 0 12 -5 L14 5 Q1 11 -13 5 Z"} fill={"#47766A"}></path>
                                            <path
                                                d={"M18 20 Q26 22 31 18"}
                                                fill={"none"}
                                                stroke={"#80A395"}
                                                strokeWidth={"2.8"}
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-bake-upper-body`}
                                    transform={"translate(0.0000 2.3000) rotate(30 159 325)"}
                                    data-part={"upper-body"}
                                    data-pivot={"159 325"}
                                >
                                    <g data-motion-part={"body"}>
                                        <g
                                            id={`${prefix}-px-elf-bake-far-upper-arm`}
                                            transform={"translate(164 244) rotate(-50)"}
                                            data-part={"far-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#BA3844"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#CD5756"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-bake-far-forearm`}
                                                transform={"translate(0 40) rotate(8)"}
                                                data-part={"far-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                <g
                                                    id={`${prefix}-px-elf-bake-far-hand`}
                                                    data-part={"far-hand"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                        }
                                                        fill={"#E3AD90"}
                                                    ></path>
                                                    <path
                                                        d={"M6 40 Q0 42 2 48"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                </g>
                                            </g>
                                        </g>
                                        <g id={`${prefix}-px-elf-bake-torso`} data-part={"torso"} data-pivot={"0 0"}>
                                            <path
                                                d={
                                                    "M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M132 239 Q139 271 136 307 L136 329 L125 329 L129 279 Z"}
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M175 256 Q180 273 179 286"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <path
                                                d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"}
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <path
                                                d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"}
                                                fill={"#315B54"}
                                            ></path>
                                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                                            <path
                                                d={"M181 296 L185 295 L184 303 L180 304 Z"}
                                                fill={"#315B54"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"}
                                                fill={"#F6C7A6"}
                                            ></path>
                                            <path
                                                d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                                fill={"#DDA184"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={
                                                    "M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"
                                                }
                                                fill={"#FFF4DF"}
                                            ></path>
                                            <circle
                                                cx={"180"}
                                                cy={"266"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                            <circle
                                                cx={"182"}
                                                cy={"280"}
                                                r={"3"}
                                                fill={"#E5B85E"}
                                                strokeWidth={"2"}
                                            ></circle>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-bake-head`}
                                            transform={"rotate(0.0000 151.0000 228.0000)"}
                                            data-part={"head"}
                                            data-pivot={"160 228"}
                                        >
                                            <g data-motion-part={"head"}>
                                                <path
                                                    d={
                                                        "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                                    }
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                                    }
                                                    fill={"#E9AD90"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                                    }
                                                    fill={"#875037"}
                                                ></path>
                                                <path
                                                    d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                                    fill={"none"}
                                                    stroke={"#AE7050"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M133 178 L122 164 L135 170"}
                                                    fill={"none"}
                                                    stroke={"#C78170"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-bake-face`}
                                                    data-part={"face"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={"M179 163 Q188 156 197 162"}
                                                        fill={"none"}
                                                        stroke={"#694332"}
                                                        strokeWidth={"4"}
                                                    ></path>
                                                    <path
                                                        d={"M178 177 Q185 166 196 173 L198 181 Q189 189 179 182 Z"}
                                                        fill={"#FFFDF4"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <ellipse
                                                        cx={"193"}
                                                        cy={"178"}
                                                        rx={"3.8"}
                                                        ry={"5.5"}
                                                        fill={"#473A3B"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <circle
                                                        cx={"194"}
                                                        cy={"176"}
                                                        r={"1.2"}
                                                        fill={"#FFFFFF"}
                                                        stroke={"none"}
                                                    ></circle>
                                                    <ellipse
                                                        cx={"173"}
                                                        cy={"193"}
                                                        rx={"12"}
                                                        ry={"8"}
                                                        fill={"#E88D82"}
                                                        stroke={"none"}
                                                    ></ellipse>
                                                    <path
                                                        d={"M200 187 Q207 191 212 187"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"
                                                        }
                                                        fill={"#7B4141"}
                                                        strokeWidth={"2.4"}
                                                    ></path>
                                                    <path
                                                        d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                        fill={"#FFFDF4"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M176 203 Q177 199 180 199"}
                                                        fill={"none"}
                                                        stroke={"#C78170"}
                                                        strokeWidth={"2"}
                                                    ></path>
                                                    <g fill={"#B96F60"} stroke={"none"}>
                                                        <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                        <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                        <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                                    </g>
                                                </g>
                                                <g
                                                    id={`${prefix}-px-elf-bake-hat`}
                                                    transform={"rotate(-1.1293 164.0000 135.0000)"}
                                                    data-part={"hat"}
                                                    data-pivot={"0 0"}
                                                >
                                                    <path
                                                        d={
                                                            "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                        }
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                        }
                                                        fill={"#B93040"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                        fill={"none"}
                                                        stroke={"#F17C75"}
                                                        strokeWidth={"6"}
                                                    ></path>
                                                    <path
                                                        d={"M130 72 Q140 55 155 49"}
                                                        fill={"none"}
                                                        stroke={"#B93040"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g
                                                        id={`${prefix}-px-elf-bake-pompom`}
                                                        transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                        data-part={"pompom"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <path
                                                            d={
                                                                "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M94 129 Q102 126 102 120"}
                                                            fill={"none"}
                                                            stroke={"#DECCB1"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                                <path
                                                    d={
                                                        "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M127 140 Q163 131 200 141"}
                                                    fill={"none"}
                                                    stroke={"#E1CFB2"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-bake-near-upper-arm`}
                                            transform={"translate(150 244) rotate(-50) rotate(-15 0 0)"}
                                            data-part={"near-upper-arm"}
                                            data-pivot={"0 0"}
                                        >
                                            <path
                                                d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"}
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={"M-5 4 V28"}
                                                fill={"none"}
                                                stroke={"#EE7370"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-bake-near-forearm`}
                                                transform={"translate(0 40) rotate(8) rotate(-20 0 0)"}
                                                data-part={"near-forearm"}
                                                data-pivot={"0 0"}
                                            >
                                                <g data-motion-part={"work"}>
                                                    <path
                                                        d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g
                                                        id={`${prefix}-px-elf-bake-near-hand`}
                                                        data-part={"near-hand"}
                                                        data-pivot={"0 0"}
                                                    >
                                                        <g
                                                            data-part={"held-prop"}
                                                            fill={"none"}
                                                            transform={
                                                                "translate(0 43)  scale(0.75) translate(-80 -45)"
                                                            }
                                                        >
                                                            <g
                                                                stroke={"#473A3B"}
                                                                strokeWidth={"3.2"}
                                                                strokeLinecap={"round"}
                                                                strokeLinejoin={"round"}
                                                            >
                                                                <path
                                                                    d={"M93 14 L69 105"}
                                                                    stroke={"#875037"}
                                                                    strokeWidth={"10"}
                                                                ></path>
                                                                <path
                                                                    d={"M47 95 L92 105 L111 151 L20 134 Z"}
                                                                    fill={"#E5B85E"}
                                                                ></path>
                                                                <path
                                                                    d={
                                                                        "M49 111 L37 134 M65 117 L59 139 M81 120 L83 145"
                                                                    }
                                                                    stroke={"#B88D3E"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 40 Q0 42 2 48"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </g>
                </svg>
            );
        case 23:
            return compact ? (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 160 100"}
                    aria-hidden={"true"}
                    focusable={"false"}
                >
                    <defs>
                        <clipPath id={`${prefix}-gift-box-elf-clip`}>
                            <rect x={"38"} y={"0"} width={"75"} height={"90"}></rect>
                        </clipPath>
                    </defs>
                    <g
                        transform={"translate(8 0)"}
                        stroke={"#473A3B"}
                        strokeWidth={"1.6"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                    >
                        <g data-part={"open-gift-box"}>
                            <path
                                data-part={"box-back"}
                                d={"M40 62 L47 54 H111 V83 L104 89.2 H40 Z"}
                                fill={"#B93040"}
                            ></path>
                            <path d={"M40 62 L47 56 H109 L104 64 Z"} fill={"#8F2F39"}></path>
                            <g data-part={"box-elf"} clipPath={`url(#${prefix}-gift-box-elf-clip)`}>
                                <g transform={"translate(30 1.5) scale(0.24)"} strokeWidth={"3.2"}>
                                    <g
                                        id={`${prefix}-px-elf-front-upper-body`}
                                        transform={"translate(0.00000 2.20000)"}
                                        data-part={"upper-body"}
                                    >
                                        <g data-motion-part={"body"}>
                                            <g
                                                id={`${prefix}-px-elf-front-left-upper-arm`}
                                                transform={
                                                    "translate(124.00000 244.00000) rotate(9.00000) scale(1.00000 0.94000)"
                                                }
                                                data-part={"left-upper-arm"}
                                            >
                                                <path
                                                    d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                    fill={"#D94B50"}
                                                ></path>
                                                <path
                                                    d={"M-4 5 V27"}
                                                    fill={"none"}
                                                    stroke={"#EE7370"}
                                                    strokeWidth={"4"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-left-forearm`}
                                                    transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                    data-part={"left-forearm"}
                                                >
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g id={`${prefix}-px-elf-front-left-hand`} data-part={"left-hand"}>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                            <g
                                                id={`${prefix}-px-elf-front-right-upper-arm`}
                                                transform={
                                                    "translate(195.00000 244.00000) rotate(-5.00000) scale(1.00000 0.94000)"
                                                }
                                                data-part={"right-upper-arm"}
                                            >
                                                <path
                                                    d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                    fill={"#D94B50"}
                                                ></path>
                                                <path
                                                    d={"M-4 5 V27"}
                                                    fill={"none"}
                                                    stroke={"#EE7370"}
                                                    strokeWidth={"4"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-right-forearm`}
                                                    transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                    data-part={"right-forearm"}
                                                >
                                                    <g data-motion-part={"work"}>
                                                        <path
                                                            d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                        <g
                                                            id={`${prefix}-px-elf-front-right-hand`}
                                                            data-part={"right-hand"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                                }
                                                                fill={"#F6C7A6"}
                                                            ></path>
                                                            <path
                                                                d={"M6 39 Q0 40 1 47"}
                                                                fill={"none"}
                                                                stroke={"#C78170"}
                                                                strokeWidth={"2.2"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <g
                                                id={`${prefix}-px-elf-front-body`}
                                                data-part={"body"}
                                                data-pivot={"159 325"}
                                            >
                                                <path
                                                    d={
                                                        "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                    }
                                                    fill={"#D94B50"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                    }
                                                    fill={"#B93040"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={"M130 252 L124 291"}
                                                    fill={"none"}
                                                    stroke={"#EE7370"}
                                                    strokeWidth={"5"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                    fill={"#315B54"}
                                                ></path>
                                                <rect
                                                    x={"150"}
                                                    y={"294"}
                                                    width={"24"}
                                                    height={"21"}
                                                    rx={"4"}
                                                    fill={"#E5B85E"}
                                                ></rect>
                                                <rect
                                                    x={"157"}
                                                    y={"300"}
                                                    width={"10"}
                                                    height={"9"}
                                                    rx={"1.5"}
                                                    fill={"#315B54"}
                                                    stroke={"none"}
                                                ></rect>
                                                <path
                                                    d={"M164 303 L171 303"}
                                                    stroke={"#E5B85E"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M160 252 L160 284"}
                                                    fill={"none"}
                                                    stroke={"#B93040"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <circle
                                                    cx={"159"}
                                                    cy={"263"}
                                                    r={"3.3"}
                                                    fill={"#E5B85E"}
                                                    strokeWidth={"2"}
                                                ></circle>
                                                <circle
                                                    cx={"160"}
                                                    cy={"279"}
                                                    r={"3.3"}
                                                    fill={"#E5B85E"}
                                                    strokeWidth={"2"}
                                                ></circle>
                                                <path
                                                    d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                    fill={"#DDA184"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                    fill={"#FFF4DF"}
                                                ></path>
                                            </g>
                                            <g
                                                id={`${prefix}-px-elf-front-head`}
                                                transform={
                                                    "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000)"
                                                }
                                                data-part={"head"}
                                                data-pivot={"160 228"}
                                            >
                                                <g data-motion-part={"head"}>
                                                    <g id={`${prefix}-px-elf-front-ears`} data-part={"ears"}>
                                                        <path
                                                            d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M105 177 L97 165 L109 170"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.5"}
                                                        ></path>
                                                        <path
                                                            d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M215 175 L223 162 L211 168"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.5"}
                                                        ></path>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                        }
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                        }
                                                        fill={"#E9AD90"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                        }
                                                        fill={"#875037"}
                                                    ></path>
                                                    <path
                                                        d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                        fill={"none"}
                                                        stroke={"#AE7050"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g id={`${prefix}-px-elf-front-face`} data-part={"face"}>
                                                        <ellipse
                                                            cx={"126"}
                                                            cy={"193"}
                                                            rx={"12"}
                                                            ry={"8"}
                                                            fill={"#E88D82"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <ellipse
                                                            cx={"196"}
                                                            cy={"190"}
                                                            rx={"11"}
                                                            ry={"8"}
                                                            fill={"#E88D82"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <path
                                                            d={"M128 167 Q136 160 145 164"}
                                                            fill={"none"}
                                                            stroke={"#694332"}
                                                            strokeWidth={"4"}
                                                        ></path>
                                                        <path
                                                            d={"M174 160 Q184 153 191 159"}
                                                            fill={"none"}
                                                            stroke={"#694332"}
                                                            strokeWidth={"4"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                            }
                                                            fill={"#FFFDF4"}
                                                            strokeWidth={"2.4"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                            }
                                                            fill={"#FFFDF4"}
                                                            strokeWidth={"2.4"}
                                                        ></path>
                                                        <ellipse
                                                            cx={"140"}
                                                            cy={"180"}
                                                            rx={"3.4"}
                                                            ry={"5"}
                                                            fill={"#473A3B"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <ellipse
                                                            cx={"188"}
                                                            cy={"178"}
                                                            rx={"3.4"}
                                                            ry={"5"}
                                                            fill={"#473A3B"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <circle
                                                            cx={"141"}
                                                            cy={"178"}
                                                            r={"1.1"}
                                                            fill={"#FFFFFF"}
                                                            stroke={"none"}
                                                        ></circle>
                                                        <circle
                                                            cx={"189"}
                                                            cy={"176"}
                                                            r={"1.1"}
                                                            fill={"#FFFFFF"}
                                                            stroke={"none"}
                                                        ></circle>
                                                        <path
                                                            d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                            fill={"#EDA98D"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.5"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                            }
                                                            fill={"#7B4141"}
                                                            strokeWidth={"2.4"}
                                                        ></path>
                                                        <path
                                                            d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                            fill={"#FFFDF4"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                        <g fill={"#B96F60"} stroke={"none"}>
                                                            <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                            <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                            <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                            <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                            <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                            <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                        </g>
                                                    </g>
                                                    <g
                                                        id={`${prefix}-px-elf-front-hat`}
                                                        transform={
                                                            "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                        }
                                                        data-part={"hat"}
                                                        data-pivot={"160 138"}
                                                    >
                                                        <g
                                                            id={`${prefix}-px-elf-front-hat-tip`}
                                                            data-part={"hat-tip"}
                                                            data-pivot={"175 83"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                                }
                                                                fill={"#D94B50"}
                                                            ></path>
                                                            <path
                                                                d={
                                                                    "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                                }
                                                                fill={"#B93040"}
                                                                stroke={"none"}
                                                            ></path>
                                                            <path
                                                                d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                                fill={"none"}
                                                                stroke={"#F17C75"}
                                                                strokeWidth={"7"}
                                                            ></path>
                                                            <path
                                                                d={"M188 87 Q181 96 182 108"}
                                                                fill={"none"}
                                                                stroke={"#B93040"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                            <g
                                                                id={`${prefix}-px-elf-front-pompom`}
                                                                data-part={"pompom"}
                                                                data-pivot={"247 111"}
                                                            >
                                                                <path
                                                                    d={
                                                                        "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                    }
                                                                    fill={"#FFF4DF"}
                                                                ></path>
                                                                <path
                                                                    d={"M251 132 Q259 131 260 124"}
                                                                    fill={"none"}
                                                                    stroke={"#DECCB1"}
                                                                    strokeWidth={"3"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M114 141 Q157 131 202 139"}
                                                            fill={"none"}
                                                            stroke={"#E1CFB2"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                            <g data-part={"box-front"}>
                                <path d={"M104 64 L111 56 V83 L104 89.2 Z"} fill={"#B93040"}></path>
                                <rect x={"40"} y={"64"} width={"64"} height={"25.2"} fill={"#D94B50"}></rect>
                                <path d={"M68 64 H78 V89.2 H68 Z"} fill={"#E5B85E"} stroke={"none"}></path>
                                <rect
                                    data-part={"box-rim"}
                                    x={"38.5"}
                                    y={"60"}
                                    width={"67"}
                                    height={"5"}
                                    rx={"1"}
                                    fill={"#B93040"}
                                ></rect>
                            </g>
                            <g data-part={"box-hands"} transform={"translate(30 4) scale(0.24)"}>
                                <g id={`${prefix}-edge-hands`} fill={"#F6C7A6"} stroke={"#473A3B"} strokeWidth={"3.2"}>
                                    <path
                                        d={
                                            "M108 237 Q106 227 114 228 Q119 220 124 228 Q133 225 135 235 L134 245 H110 Z"
                                        }
                                    ></path>
                                    <path
                                        d={
                                            "M187 235 Q187 226 194 228 Q200 220 205 228 Q213 226 215 236 L213 245 H189 Z"
                                        }
                                    ></path>
                                    <path
                                        d={"M118 233 V241 M125 233 V241 M196 233 V241 M204 233 V241"}
                                        stroke={"#C78170"}
                                        strokeWidth={"2"}
                                    ></path>
                                </g>
                            </g>
                        </g>
                    </g>
                </svg>
            ) : (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 160 100"}
                    aria-hidden={"true"}
                    focusable={"false"}
                >
                    <defs>
                        <clipPath id={`${prefix}-gift-box-elf-clip`}>
                            <rect x={"38"} y={"0"} width={"75"} height={"90"}></rect>
                        </clipPath>
                    </defs>
                    <g
                        transform={"translate(0 0)"}
                        stroke={"#473A3B"}
                        strokeWidth={"1.6"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                    >
                        <g data-part={"open-gift-box"}>
                            <path
                                data-part={"box-back"}
                                d={"M40 62 L47 54 H111 V83 L104 89.2 H40 Z"}
                                fill={"#B93040"}
                            ></path>
                            <path d={"M40 62 L47 56 H109 L104 64 Z"} fill={"#8F2F39"}></path>
                            <g data-part={"box-elf"} clipPath={`url(#${prefix}-gift-box-elf-clip)`}>
                                <g transform={"translate(30 1.5) scale(0.24)"} strokeWidth={"3.2"}>
                                    <g
                                        id={`${prefix}-px-elf-front-upper-body`}
                                        transform={"translate(0.00000 2.20000)"}
                                        data-part={"upper-body"}
                                    >
                                        <g data-motion-part={"body"}>
                                            <g
                                                id={`${prefix}-px-elf-front-left-upper-arm`}
                                                transform={
                                                    "translate(124.00000 244.00000) rotate(9.00000) scale(1.00000 0.94000)"
                                                }
                                                data-part={"left-upper-arm"}
                                            >
                                                <path
                                                    d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                    fill={"#D94B50"}
                                                ></path>
                                                <path
                                                    d={"M-4 5 V27"}
                                                    fill={"none"}
                                                    stroke={"#EE7370"}
                                                    strokeWidth={"4"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-left-forearm`}
                                                    transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                    data-part={"left-forearm"}
                                                >
                                                    <path
                                                        d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                        fill={"#D94B50"}
                                                    ></path>
                                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                    <g id={`${prefix}-px-elf-front-left-hand`} data-part={"left-hand"}>
                                                        <path
                                                            d={
                                                                "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                            }
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M6 39 Q0 40 1 47"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.2"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                            <g
                                                id={`${prefix}-px-elf-front-right-upper-arm`}
                                                transform={
                                                    "translate(195.00000 244.00000) rotate(-5.00000) scale(1.00000 0.94000)"
                                                }
                                                data-part={"right-upper-arm"}
                                            >
                                                <path
                                                    d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"}
                                                    fill={"#D94B50"}
                                                ></path>
                                                <path
                                                    d={"M-4 5 V27"}
                                                    fill={"none"}
                                                    stroke={"#EE7370"}
                                                    strokeWidth={"4"}
                                                ></path>
                                                <g
                                                    id={`${prefix}-px-elf-front-right-forearm`}
                                                    transform={"translate(0.00000 39.00000) scale(1.00000 1.04255)"}
                                                    data-part={"right-forearm"}
                                                >
                                                    <g data-motion-part={"work"}>
                                                        <path
                                                            d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"}
                                                            fill={"#D94B50"}
                                                        ></path>
                                                        <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                                        <g
                                                            id={`${prefix}-px-elf-front-right-hand`}
                                                            data-part={"right-hand"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M-8 36 H8 Q12 42 10 50 Q6 57 -2 54 L-8 51 Q-12 45 -8 36 Z"
                                                                }
                                                                fill={"#F6C7A6"}
                                                            ></path>
                                                            <path
                                                                d={"M6 39 Q0 40 1 47"}
                                                                fill={"none"}
                                                                stroke={"#C78170"}
                                                                strokeWidth={"2.2"}
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <g
                                                id={`${prefix}-px-elf-front-body`}
                                                data-part={"body"}
                                                data-pivot={"159 325"}
                                            >
                                                <path
                                                    d={
                                                        "M130 230 Q145 221 162 224 Q184 223 197 236 L204 323 Q185 339 157 331 Q135 343 113 326 L121 263 Z"
                                                    }
                                                    fill={"#D94B50"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M187 245 Q185 281 192 317 Q174 326 158 322 L157 331 Q185 339 204 323 L197 240 Z"
                                                    }
                                                    fill={"#B93040"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={"M130 252 L124 291"}
                                                    fill={"none"}
                                                    stroke={"#EE7370"}
                                                    strokeWidth={"5"}
                                                ></path>
                                                <path
                                                    d={
                                                        "M116 310 Q138 318 157 309 Q178 317 202 309 L204 323 Q183 338 157 330 Q134 342 113 326 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M119 291 Q160 301 201 290 L202 306 Q160 317 117 307 Z"}
                                                    fill={"#315B54"}
                                                ></path>
                                                <rect
                                                    x={"150"}
                                                    y={"294"}
                                                    width={"24"}
                                                    height={"21"}
                                                    rx={"4"}
                                                    fill={"#E5B85E"}
                                                ></rect>
                                                <rect
                                                    x={"157"}
                                                    y={"300"}
                                                    width={"10"}
                                                    height={"9"}
                                                    rx={"1.5"}
                                                    fill={"#315B54"}
                                                    stroke={"none"}
                                                ></rect>
                                                <path
                                                    d={"M164 303 L171 303"}
                                                    stroke={"#E5B85E"}
                                                    strokeWidth={"3"}
                                                ></path>
                                                <path
                                                    d={"M160 252 L160 284"}
                                                    fill={"none"}
                                                    stroke={"#B93040"}
                                                    strokeWidth={"2.5"}
                                                ></path>
                                                <circle
                                                    cx={"159"}
                                                    cy={"263"}
                                                    r={"3.3"}
                                                    fill={"#E5B85E"}
                                                    strokeWidth={"2"}
                                                ></circle>
                                                <circle
                                                    cx={"160"}
                                                    cy={"279"}
                                                    r={"3.3"}
                                                    fill={"#E5B85E"}
                                                    strokeWidth={"2"}
                                                ></circle>
                                                <path
                                                    d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"}
                                                    fill={"#F6C7A6"}
                                                ></path>
                                                <path
                                                    d={"M144 219 Q160 229 176 219 L176 227 Q161 239 144 229 Z"}
                                                    fill={"#DDA184"}
                                                    stroke={"none"}
                                                ></path>
                                                <path
                                                    d={"M139 227 Q147 238 159 240 L145 256 Q130 250 125 237 Z"}
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M179 227 Q173 237 159 240 L176 254 Q190 246 194 235 Z"}
                                                    fill={"#FFF4DF"}
                                                ></path>
                                            </g>
                                            <g
                                                id={`${prefix}-px-elf-front-head`}
                                                transform={
                                                    "translate(160.00000 226.00000) rotate(-0.00000) translate(-160.00000 -226.00000)"
                                                }
                                                data-part={"head"}
                                                data-pivot={"160 228"}
                                            >
                                                <g data-motion-part={"head"}>
                                                    <g id={`${prefix}-px-elf-front-ears`} data-part={"ears"}>
                                                        <path
                                                            d={"M114 165 Q104 157 88 153 Q87 175 106 187 L116 182 Z"}
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M105 177 L97 165 L109 170"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.5"}
                                                        ></path>
                                                        <path
                                                            d={"M204 163 Q217 154 231 150 Q234 173 214 184 L204 180 Z"}
                                                            fill={"#F6C7A6"}
                                                        ></path>
                                                        <path
                                                            d={"M215 175 L223 162 L211 168"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.5"}
                                                        ></path>
                                                    </g>
                                                    <path
                                                        d={
                                                            "M110 149 Q112 126 158 125 Q205 123 210 151 L211 178 Q209 210 182 224 Q163 235 143 224 Q114 214 109 187 Z"
                                                        }
                                                        fill={"#F6C7A6"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M201 148 Q215 183 193 209 Q176 230 150 225 Q167 235 184 224 Q212 211 214 180 L210 151 Z"
                                                        }
                                                        fill={"#E9AD90"}
                                                        stroke={"none"}
                                                    ></path>
                                                    <path
                                                        d={
                                                            "M109 173 Q99 151 113 136 Q131 117 157 124 Q182 117 206 137 Q218 149 209 170 L202 152 Q191 159 181 144 Q173 158 159 151 Q146 162 137 149 Q126 158 119 151 L117 174 Z"
                                                        }
                                                        fill={"#875037"}
                                                    ></path>
                                                    <path
                                                        d={"M128 140 Q140 134 147 139 M165 137 Q177 131 186 139"}
                                                        fill={"none"}
                                                        stroke={"#AE7050"}
                                                        strokeWidth={"3"}
                                                    ></path>
                                                    <g id={`${prefix}-px-elf-front-face`} data-part={"face"}>
                                                        <ellipse
                                                            cx={"126"}
                                                            cy={"193"}
                                                            rx={"12"}
                                                            ry={"8"}
                                                            fill={"#E88D82"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <ellipse
                                                            cx={"196"}
                                                            cy={"190"}
                                                            rx={"11"}
                                                            ry={"8"}
                                                            fill={"#E88D82"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <path
                                                            d={"M128 167 Q136 160 145 164"}
                                                            fill={"none"}
                                                            stroke={"#694332"}
                                                            strokeWidth={"4"}
                                                        ></path>
                                                        <path
                                                            d={"M174 160 Q184 153 191 159"}
                                                            fill={"none"}
                                                            stroke={"#694332"}
                                                            strokeWidth={"4"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M127 180 Q132 169 143 175 Q147 179 145 185 Q135 190 128 185 Z"
                                                            }
                                                            fill={"#FFFDF4"}
                                                            strokeWidth={"2.4"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M174 176 Q182 167 191 173 Q195 177 193 183 Q183 188 176 182 Z"
                                                            }
                                                            fill={"#FFFDF4"}
                                                            strokeWidth={"2.4"}
                                                        ></path>
                                                        <ellipse
                                                            cx={"140"}
                                                            cy={"180"}
                                                            rx={"3.4"}
                                                            ry={"5"}
                                                            fill={"#473A3B"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <ellipse
                                                            cx={"188"}
                                                            cy={"178"}
                                                            rx={"3.4"}
                                                            ry={"5"}
                                                            fill={"#473A3B"}
                                                            stroke={"none"}
                                                        ></ellipse>
                                                        <circle
                                                            cx={"141"}
                                                            cy={"178"}
                                                            r={"1.1"}
                                                            fill={"#FFFFFF"}
                                                            stroke={"none"}
                                                        ></circle>
                                                        <circle
                                                            cx={"189"}
                                                            cy={"176"}
                                                            r={"1.1"}
                                                            fill={"#FFFFFF"}
                                                            stroke={"none"}
                                                        ></circle>
                                                        <path
                                                            d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                                            fill={"#EDA98D"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2.5"}
                                                        ></path>
                                                        <path
                                                            d={
                                                                "M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"
                                                            }
                                                            fill={"#7B4141"}
                                                            strokeWidth={"2.4"}
                                                        ></path>
                                                        <path
                                                            d={"M146 203 Q163 210 179 199 L176 205 Q162 213 150 207 Z"}
                                                            fill={"#FFFDF4"}
                                                            stroke={"none"}
                                                        ></path>
                                                        <path
                                                            d={"M140 203 Q141 199 144 199 M179 195 Q183 193 186 196"}
                                                            fill={"none"}
                                                            stroke={"#C78170"}
                                                            strokeWidth={"2"}
                                                        ></path>
                                                        <g fill={"#B96F60"} stroke={"none"}>
                                                            <circle cx={"121"} cy={"189"} r={"1.4"}></circle>
                                                            <circle cx={"127"} cy={"191"} r={"1.4"}></circle>
                                                            <circle cx={"132"} cy={"188"} r={"1.3"}></circle>
                                                            <circle cx={"191"} cy={"187"} r={"1.3"}></circle>
                                                            <circle cx={"197"} cy={"190"} r={"1.4"}></circle>
                                                            <circle cx={"202"} cy={"186"} r={"1.3"}></circle>
                                                        </g>
                                                    </g>
                                                    <g
                                                        id={`${prefix}-px-elf-front-hat`}
                                                        transform={
                                                            "translate(160.00000 139.00000) rotate(-0.71914) translate(-160.00000 -139.00000)"
                                                        }
                                                        data-part={"hat"}
                                                        data-pivot={"160 138"}
                                                    >
                                                        <g
                                                            id={`${prefix}-px-elf-front-hat-tip`}
                                                            data-part={"hat-tip"}
                                                            data-pivot={"175 83"}
                                                        >
                                                            <path
                                                                d={
                                                                    "M108 135 Q106 96 129 58 Q148 23 182 24 Q222 23 245 54 Q265 80 254 111 L237 114 Q243 95 228 86 Q211 75 196 90 Q188 103 207 133 Z"
                                                                }
                                                                fill={"#D94B50"}
                                                            ></path>
                                                            <path
                                                                d={
                                                                    "M182 24 Q219 37 222 61 Q222 75 211 82 Q223 80 233 90 Q241 100 237 114 L254 111 Q265 80 245 54 Q222 23 182 24 Z"
                                                                }
                                                                fill={"#B93040"}
                                                                stroke={"none"}
                                                            ></path>
                                                            <path
                                                                d={"M124 116 Q125 80 149 53 Q161 40 175 38"}
                                                                fill={"none"}
                                                                stroke={"#F17C75"}
                                                                strokeWidth={"7"}
                                                            ></path>
                                                            <path
                                                                d={"M188 87 Q181 96 182 108"}
                                                                fill={"none"}
                                                                stroke={"#B93040"}
                                                                strokeWidth={"3"}
                                                            ></path>
                                                            <g
                                                                id={`${prefix}-px-elf-front-pompom`}
                                                                data-part={"pompom"}
                                                                data-pivot={"247 111"}
                                                            >
                                                                <path
                                                                    d={
                                                                        "M237 108 Q241 102 247 106 Q255 102 259 109 Q267 109 266 117 Q271 123 265 129 Q264 137 256 137 Q250 143 244 138 Q234 140 233 131 Q226 127 230 120 Q227 112 237 108 Z"
                                                                    }
                                                                    fill={"#FFF4DF"}
                                                                ></path>
                                                                <path
                                                                    d={"M251 132 Q259 131 260 124"}
                                                                    fill={"none"}
                                                                    stroke={"#DECCB1"}
                                                                    strokeWidth={"3"}
                                                                ></path>
                                                            </g>
                                                        </g>
                                                        <path
                                                            d={
                                                                "M110 128 Q158 115 208 128 Q214 130 213 138 L211 148 Q158 136 109 150 Q103 146 104 139 Q104 131 110 128 Z"
                                                            }
                                                            fill={"#FFF4DF"}
                                                        ></path>
                                                        <path
                                                            d={"M114 141 Q157 131 202 139"}
                                                            fill={"none"}
                                                            stroke={"#E1CFB2"}
                                                            strokeWidth={"3"}
                                                        ></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                            <g data-part={"box-front"}>
                                <path d={"M104 64 L111 56 V83 L104 89.2 Z"} fill={"#B93040"}></path>
                                <rect x={"40"} y={"64"} width={"64"} height={"25.2"} fill={"#D94B50"}></rect>
                                <path d={"M68 64 H78 V89.2 H68 Z"} fill={"#E5B85E"} stroke={"none"}></path>
                                <rect
                                    data-part={"box-rim"}
                                    x={"38.5"}
                                    y={"60"}
                                    width={"67"}
                                    height={"5"}
                                    rx={"1"}
                                    fill={"#B93040"}
                                ></rect>
                            </g>
                            <g data-part={"box-hands"} transform={"translate(30 4) scale(0.24)"}>
                                <g id={`${prefix}-edge-hands`} fill={"#F6C7A6"} stroke={"#473A3B"} strokeWidth={"3.2"}>
                                    <path
                                        d={
                                            "M108 237 Q106 227 114 228 Q119 220 124 228 Q133 225 135 235 L134 245 H110 Z"
                                        }
                                    ></path>
                                    <path
                                        d={
                                            "M187 235 Q187 226 194 228 Q200 220 205 228 Q213 226 215 236 L213 245 H189 Z"
                                        }
                                    ></path>
                                    <path
                                        d={"M118 233 V241 M125 233 V241 M196 233 V241 M204 233 V241"}
                                        stroke={"#C78170"}
                                        strokeWidth={"2"}
                                    ></path>
                                </g>
                            </g>
                        </g>
                        <g
                            data-part={"gift-lid"}
                            transform={"translate(110 36.6) rotate(30) scale(0.34)"}
                            strokeWidth={"3.2"}
                        >
                            <rect x={"16"} y={"46"} width={"128"} height={"52"} rx={"4"} fill={"#B93040"}></rect>
                            <path d={"M72 46 H89 V98 H72 Z"} fill={"#E5B85E"} stroke={"none"}></path>
                            <g id={`${prefix}-part-bow`} data-part={"bow"}>
                                <path
                                    d={"M80 48 Q22 47 38 22 Q51 2 80 48 Q109 2 123 24 Q136 48 80 48 Z"}
                                    fill={"#E5B85E"}
                                ></path>
                            </g>
                        </g>
                    </g>
                </svg>
            );
        case 24:
            return compact ? (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 160 100"}
                    aria-hidden={"true"}
                    focusable={"false"}
                >
                    <defs>
                        <radialGradient id={`${prefix}-hammock-bulb-glow`}>
                            <stop stopColor={"#FFE58A"} stopOpacity={"0.6"}></stop>
                            <stop offset={"1"} stopColor={"#FFE58A"} stopOpacity={"0"}></stop>
                        </radialGradient>
                    </defs>
                    <g stroke={"#473A3B"} strokeWidth={"1.4"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                        <g data-part={"candy-cane-post"} transform={"translate(0 0) scale(1 1)"}>
                            <path
                                d={
                                    "M9 85 V47 Q9 37 18 37 Q27 37 27 47 V51 Q27 53 24 53 Q21 53 21 51 V47 Q21 43 18 43 Q15 43 15 47 V85 Z"
                                }
                                fill={"#FFF4DF"}
                            ></path>
                            <path
                                d={
                                    "M9.7 54 L14.3 49 V55 L9.7 60 Z M9.7 67 L14.3 62 V68 L9.7 73 Z M9.7 80 L14.3 75 V81 L9.7 85 Z M10 43 Q11 39 15 38 L18 42 Q14 42 14 46 Z M21 38 Q25 40 26 44 L21 47 Q21 44 18 43 Z M21.7 48 H26.3 V51 Q24 53 21.7 51 Z"
                                }
                                fill={"#D94B50"}
                                stroke={"none"}
                            ></path>
                            <path d={"M7 86 Q12 83 17 86 L19 89.3 H5 Z"} fill={"#B93040"}></path>
                        </g>
                        <g data-part={"candy-cane-post"} transform={"translate(160 0) scale(-1 1)"}>
                            <path
                                d={
                                    "M9 85 V47 Q9 37 18 37 Q27 37 27 47 V51 Q27 53 24 53 Q21 53 21 51 V47 Q21 43 18 43 Q15 43 15 47 V85 Z"
                                }
                                fill={"#FFF4DF"}
                            ></path>
                            <path
                                d={
                                    "M9.7 54 L14.3 49 V55 L9.7 60 Z M9.7 67 L14.3 62 V68 L9.7 73 Z M9.7 80 L14.3 75 V81 L9.7 85 Z M10 43 Q11 39 15 38 L18 42 Q14 42 14 46 Z M21 38 Q25 40 26 44 L21 47 Q21 44 18 43 Z M21.7 48 H26.3 V51 Q24 53 21.7 51 Z"
                                }
                                fill={"#D94B50"}
                                stroke={"none"}
                            ></path>
                            <path d={"M7 86 Q12 83 17 86 L19 89.3 H5 Z"} fill={"#B93040"}></path>
                        </g>
                        <g data-part={"garland-hammock"}>
                            <path d={"M23 50 Q80 91 137 50 L136 57 Q80 106 24 57 Z"} fill={"#47766A"}></path>
                            <path d={"M23 50 Q80 91 137 50"} fill={"none"} stroke={"#315B54"} strokeWidth={"2"}></path>
                        </g>
                        <g data-part={"reclining-elf"}>
                            <g data-part={"crossed-legs"} transform={"translate(22.5 0) scale(0.75 1)"}>
                                <g data-part={"far-leg"}>
                                    <path
                                        d={"M89 66 L107 53 Q109 52 112 54 L126 63 L122 69 L108 61 L94 75 Z"}
                                        fill={"#E3D2B7"}
                                    ></path>
                                    <path
                                        d={"M96 62 L101 58 L106 65 L101 68 Z M114 56 L119 59 L115 65 L110 62 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <path
                                        d={
                                            "M122 61 L127 62 Q134 59 134 54 Q132 50 135 48 Q140 47 141 52 Q143 62 133 67 L125 70 L121 67 Z"
                                        }
                                        fill={"#284A46"}
                                    ></path>
                                </g>
                                <g data-part={"near-leg"}>
                                    <path
                                        d={"M91 70 L110 66 L125 52 L130 57 L114 74 Q104 79 94 77 Z"}
                                        fill={"#FFF4DF"}
                                    ></path>
                                    <path
                                        d={"M98 68 L104 67 L107 75 L101 77 Z M115 61 L119 57 L124 61 L120 65 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <path
                                        d={
                                            "M124 52 L129 54 Q137 49 137 44 Q137 40 133 42 Q130 41 132 38 Q138 33 142 39 Q147 48 137 58 L130 62 L126 59 Z"
                                        }
                                        fill={"#315B54"}
                                    ></path>
                                    <path
                                        d={"M132 55 Q141 47 140 42"}
                                        fill={"none"}
                                        stroke={"#80A395"}
                                        strokeWidth={"0.8"}
                                    ></path>
                                </g>
                            </g>
                            <path d={"M51 57 L58 55 L62 61 L57 65 Z"} fill={"#F6C7A6"}></path>
                            <g data-part={"reclining-torso"}>
                                <g data-motion-part={"breath"}>
                                    <path
                                        d={"M54 58 Q65 53 78 58 Q89 62 95 69 L93 77 Q74 83 60 71 L52 64 Z"}
                                        fill={"#D94B50"}
                                    ></path>
                                    <path
                                        d={"M60 69 Q74 77 91 74 L93 77 Q74 83 60 71 Z"}
                                        fill={"#B93040"}
                                        stroke={"none"}
                                    ></path>
                                    <path d={"M85 62 Q90 65 96 67 L94 76 Q89 78 85 77 Z"} fill={"#FFF4DF"}></path>
                                    <path d={"M85 64 L91 66 L90 76 L85 77 Z"} fill={"#315B54"}></path>
                                    <path
                                        d={"M86 67 L90 68 L89 72 L85 71 Z"}
                                        fill={"#E5B85E"}
                                        strokeWidth={"0.7"}
                                    ></path>
                                    <path d={"M54 57 L63 59 L58 66 L53 63 Z"} fill={"#FFF4DF"}></path>
                                </g>
                            </g>
                            <g
                                transform={"translate(53 59) rotate(-20) scale(0.23) translate(-158 -225)"}
                                strokeWidth={"3.2"}
                            >
                                <g
                                    id={`${prefix}-px-elf-rest-head`}
                                    transform={"rotate(0.0000 151.0000 228.0000)"}
                                    data-part={"head"}
                                >
                                    <g data-motion-part={"head"}>
                                        <path
                                            d={
                                                "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                            }
                                            fill={"#F6C7A6"}
                                        ></path>
                                        <path
                                            d={
                                                "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                            }
                                            fill={"#E9AD90"}
                                            stroke={"none"}
                                        ></path>
                                        <path
                                            d={
                                                "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                            }
                                            fill={"#875037"}
                                        ></path>
                                        <path
                                            d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                            fill={"none"}
                                            stroke={"#AE7050"}
                                            strokeWidth={"3"}
                                        ></path>
                                        <path
                                            d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                            fill={"#F6C7A6"}
                                        ></path>
                                        <path
                                            d={"M133 178 L122 164 L135 170"}
                                            fill={"none"}
                                            stroke={"#C78170"}
                                            strokeWidth={"2.5"}
                                        ></path>
                                        <g id={`${prefix}-px-elf-rest-face`} data-part={"face"}>
                                            <path
                                                d={"M179 163 Q188 156 197 162"}
                                                fill={"none"}
                                                stroke={"#694332"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <ellipse
                                                cx={"173"}
                                                cy={"193"}
                                                rx={"12"}
                                                ry={"8"}
                                                fill={"#E88D82"}
                                                stroke={"none"}
                                            ></ellipse>
                                            <path
                                                d={"M200 187 Q207 191 212 187"}
                                                fill={"none"}
                                                stroke={"#C78170"}
                                                strokeWidth={"2"}
                                            ></path>
                                            <path
                                                d={"M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"}
                                                fill={"#7B4141"}
                                                strokeWidth={"2.4"}
                                            ></path>
                                            <path
                                                d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                fill={"#FFFDF4"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M176 203 Q177 199 180 199"}
                                                fill={"none"}
                                                stroke={"#C78170"}
                                                strokeWidth={"2"}
                                            ></path>
                                            <g fill={"#B96F60"} stroke={"none"}>
                                                <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                            </g>
                                            <path
                                                d={"M179 178 Q188 185 197 177"}
                                                fill={"none"}
                                                stroke={"#473A3B"}
                                                strokeWidth={"3"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-rest-hat`}
                                            transform={"rotate(-1.1293 164.0000 135.0000)"}
                                            data-part={"hat"}
                                        >
                                            <path
                                                d={
                                                    "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                fill={"none"}
                                                stroke={"#F17C75"}
                                                strokeWidth={"6"}
                                            ></path>
                                            <path
                                                d={"M130 72 Q140 55 155 49"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-rest-pompom`}
                                                transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                data-part={"pompom"}
                                            >
                                                <path
                                                    d={
                                                        "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M94 129 Q102 126 102 120"}
                                                    fill={"none"}
                                                    stroke={"#DECCB1"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <path
                                            d={
                                                "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                            }
                                            fill={"#FFF4DF"}
                                        ></path>
                                        <path
                                            d={"M127 140 Q163 131 200 141"}
                                            fill={"none"}
                                            stroke={"#E1CFB2"}
                                            strokeWidth={"3"}
                                        ></path>
                                    </g>
                                </g>
                            </g>
                            <g data-part={"resting-arm"}>
                                <path
                                    d={"M57 61 Q59 70 66 70 L74 64 L78 69 Q68 78 62 75 Q54 73 53 65 Z"}
                                    fill={"#D94B50"}
                                ></path>
                                <path d={"M73 64 L76 62 L81 67 L78 70 Z"} fill={"#FFF4DF"}></path>
                                <path d={"M76 62 Q77 59 80 60 L84 62 Q86 65 82 67 L79 67 Z"} fill={"#F6C7A6"}></path>
                                <path d={"M80 62 L82 64"} fill={"none"} stroke={"#C78170"} strokeWidth={"0.7"}></path>
                            </g>
                            <g data-part={"gingerbread"} transform={"translate(73 49) rotate(15 10 10) scale(0.12)"}>
                                <g
                                    stroke={"#473A3B"}
                                    strokeWidth={"3.2"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                >
                                    <path
                                        d={
                                            "M59 51 C30 20 72 -3 91 14 Q116 34 99 52 L131 62 Q146 71 136 83 Q129 89 113 81 L104 77 L110 111 L125 137 Q130 153 113 154 Q104 154 96 140 L80 116 L65 141 Q55 158 42 151 Q32 145 40 131 L52 109 L57 77 L40 84 Q21 91 18 76 Q17 66 29 62 Z"
                                        }
                                        fill={"#AD704A"}
                                    ></path>
                                    <circle cx={"70"} cy={"32"} r={"3"} fill={"#FFF4DF"} stroke={"none"}></circle>
                                    <circle cx={"88"} cy={"32"} r={"3"} fill={"#FFF4DF"} stroke={"none"}></circle>
                                    <path
                                        d={"M69 43 Q79 52 91 43 M61 73 H99 M56 119 L65 125 M97 125 L106 119"}
                                        fill={"none"}
                                        stroke={"#FFF4DF"}
                                        strokeWidth={"4"}
                                    ></path>
                                    <circle cx={"79"} cy={"84"} r={"4"} fill={"#D94B50"}></circle>
                                    <circle cx={"79"} cy={"100"} r={"4"} fill={"#47766A"}></circle>
                                </g>
                            </g>
                        </g>
                        <path
                            data-part={"garland-front"}
                            d={"M23 53 Q80 105 137 53"}
                            fill={"none"}
                            stroke={"#315B54"}
                            strokeWidth={"2.5"}
                        ></path>
                        <path
                            d={"M22 51 L18 48 M22 51 L18 54 M138 51 L142 48 M138 51 L142 54"}
                            fill={"none"}
                            stroke={"#E5B85E"}
                            strokeWidth={"1.2"}
                        ></path>
                        <g data-part={"bulb"} transform={"translate(38 68)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                        <g data-part={"bulb"} transform={"translate(80 82)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                        <g data-part={"bulb"} transform={"translate(122 68)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                    </g>
                </svg>
            ) : (
                <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    viewBox={"0 0 160 100"}
                    aria-hidden={"true"}
                    focusable={"false"}
                >
                    <defs>
                        <radialGradient id={`${prefix}-hammock-bulb-glow`}>
                            <stop stopColor={"#FFE58A"} stopOpacity={"0.6"}></stop>
                            <stop offset={"1"} stopColor={"#FFE58A"} stopOpacity={"0"}></stop>
                        </radialGradient>
                    </defs>
                    <g stroke={"#473A3B"} strokeWidth={"1.4"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                        <g data-part={"candy-cane-post"} transform={"translate(0 0) scale(1 1)"}>
                            <path
                                d={
                                    "M9 85 V47 Q9 37 18 37 Q27 37 27 47 V51 Q27 53 24 53 Q21 53 21 51 V47 Q21 43 18 43 Q15 43 15 47 V85 Z"
                                }
                                fill={"#FFF4DF"}
                            ></path>
                            <path
                                d={
                                    "M9.7 54 L14.3 49 V55 L9.7 60 Z M9.7 67 L14.3 62 V68 L9.7 73 Z M9.7 80 L14.3 75 V81 L9.7 85 Z M10 43 Q11 39 15 38 L18 42 Q14 42 14 46 Z M21 38 Q25 40 26 44 L21 47 Q21 44 18 43 Z M21.7 48 H26.3 V51 Q24 53 21.7 51 Z"
                                }
                                fill={"#D94B50"}
                                stroke={"none"}
                            ></path>
                            <path d={"M7 86 Q12 83 17 86 L19 89.3 H5 Z"} fill={"#B93040"}></path>
                        </g>
                        <g data-part={"candy-cane-post"} transform={"translate(160 0) scale(-1 1)"}>
                            <path
                                d={
                                    "M9 85 V47 Q9 37 18 37 Q27 37 27 47 V51 Q27 53 24 53 Q21 53 21 51 V47 Q21 43 18 43 Q15 43 15 47 V85 Z"
                                }
                                fill={"#FFF4DF"}
                            ></path>
                            <path
                                d={
                                    "M9.7 54 L14.3 49 V55 L9.7 60 Z M9.7 67 L14.3 62 V68 L9.7 73 Z M9.7 80 L14.3 75 V81 L9.7 85 Z M10 43 Q11 39 15 38 L18 42 Q14 42 14 46 Z M21 38 Q25 40 26 44 L21 47 Q21 44 18 43 Z M21.7 48 H26.3 V51 Q24 53 21.7 51 Z"
                                }
                                fill={"#D94B50"}
                                stroke={"none"}
                            ></path>
                            <path d={"M7 86 Q12 83 17 86 L19 89.3 H5 Z"} fill={"#B93040"}></path>
                        </g>
                        <g data-part={"garland-hammock"}>
                            <path d={"M23 50 Q80 91 137 50 L136 57 Q80 106 24 57 Z"} fill={"#47766A"}></path>
                            <path d={"M23 50 Q80 91 137 50"} fill={"none"} stroke={"#315B54"} strokeWidth={"2"}></path>
                        </g>
                        <g data-part={"reclining-elf"}>
                            <g data-part={"crossed-legs"} transform={"translate(22.5 0) scale(0.75 1)"}>
                                <g data-part={"far-leg"}>
                                    <path
                                        d={"M89 66 L107 53 Q109 52 112 54 L126 63 L122 69 L108 61 L94 75 Z"}
                                        fill={"#E3D2B7"}
                                    ></path>
                                    <path
                                        d={"M96 62 L101 58 L106 65 L101 68 Z M114 56 L119 59 L115 65 L110 62 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <path
                                        d={
                                            "M122 61 L127 62 Q134 59 134 54 Q132 50 135 48 Q140 47 141 52 Q143 62 133 67 L125 70 L121 67 Z"
                                        }
                                        fill={"#284A46"}
                                    ></path>
                                </g>
                                <g data-part={"near-leg"}>
                                    <path
                                        d={"M91 70 L110 66 L125 52 L130 57 L114 74 Q104 79 94 77 Z"}
                                        fill={"#FFF4DF"}
                                    ></path>
                                    <path
                                        d={"M98 68 L104 67 L107 75 L101 77 Z M115 61 L119 57 L124 61 L120 65 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <path
                                        d={
                                            "M124 52 L129 54 Q137 49 137 44 Q137 40 133 42 Q130 41 132 38 Q138 33 142 39 Q147 48 137 58 L130 62 L126 59 Z"
                                        }
                                        fill={"#315B54"}
                                    ></path>
                                    <path
                                        d={"M132 55 Q141 47 140 42"}
                                        fill={"none"}
                                        stroke={"#80A395"}
                                        strokeWidth={"0.8"}
                                    ></path>
                                </g>
                            </g>
                            <path d={"M51 57 L58 55 L62 61 L57 65 Z"} fill={"#F6C7A6"}></path>
                            <g data-part={"reclining-torso"}>
                                <g data-motion-part={"breath"}>
                                    <path
                                        d={"M54 58 Q65 53 78 58 Q89 62 95 69 L93 77 Q74 83 60 71 L52 64 Z"}
                                        fill={"#D94B50"}
                                    ></path>
                                    <path
                                        d={"M60 69 Q74 77 91 74 L93 77 Q74 83 60 71 Z"}
                                        fill={"#B93040"}
                                        stroke={"none"}
                                    ></path>
                                    <path d={"M85 62 Q90 65 96 67 L94 76 Q89 78 85 77 Z"} fill={"#FFF4DF"}></path>
                                    <path d={"M85 64 L91 66 L90 76 L85 77 Z"} fill={"#315B54"}></path>
                                    <path
                                        d={"M86 67 L90 68 L89 72 L85 71 Z"}
                                        fill={"#E5B85E"}
                                        strokeWidth={"0.7"}
                                    ></path>
                                    <path d={"M54 57 L63 59 L58 66 L53 63 Z"} fill={"#FFF4DF"}></path>
                                </g>
                            </g>
                            <g
                                transform={"translate(53 59) rotate(-20) scale(0.23) translate(-158 -225)"}
                                strokeWidth={"3.2"}
                            >
                                <g
                                    id={`${prefix}-px-elf-rest-head`}
                                    transform={"rotate(0.0000 151.0000 228.0000)"}
                                    data-part={"head"}
                                >
                                    <g data-motion-part={"head"}>
                                        <path
                                            d={
                                                "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                            }
                                            fill={"#F6C7A6"}
                                        ></path>
                                        <path
                                            d={
                                                "M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"
                                            }
                                            fill={"#E9AD90"}
                                            stroke={"none"}
                                        ></path>
                                        <path
                                            d={
                                                "M123 179 Q113 163 121 145 Q131 125 160 127 Q183 123 198 141 L201 155 Q189 159 180 146 Q173 159 160 149 Q154 160 143 155 L137 179 Z"
                                            }
                                            fill={"#875037"}
                                        ></path>
                                        <path
                                            d={"M133 142 Q142 134 153 139 M168 138 Q180 134 188 141"}
                                            fill={"none"}
                                            stroke={"#AE7050"}
                                            strokeWidth={"3"}
                                        ></path>
                                        <path
                                            d={"M143 169 Q129 158 112 153 Q110 175 132 187 Q142 188 143 178 Z"}
                                            fill={"#F6C7A6"}
                                        ></path>
                                        <path
                                            d={"M133 178 L122 164 L135 170"}
                                            fill={"none"}
                                            stroke={"#C78170"}
                                            strokeWidth={"2.5"}
                                        ></path>
                                        <g id={`${prefix}-px-elf-rest-face`} data-part={"face"}>
                                            <path
                                                d={"M179 163 Q188 156 197 162"}
                                                fill={"none"}
                                                stroke={"#694332"}
                                                strokeWidth={"4"}
                                            ></path>
                                            <ellipse
                                                cx={"173"}
                                                cy={"193"}
                                                rx={"12"}
                                                ry={"8"}
                                                fill={"#E88D82"}
                                                stroke={"none"}
                                            ></ellipse>
                                            <path
                                                d={"M200 187 Q207 191 212 187"}
                                                fill={"none"}
                                                stroke={"#C78170"}
                                                strokeWidth={"2"}
                                            ></path>
                                            <path
                                                d={"M179 202 Q192 208 208 199 Q205 213 194 215 Q184 214 179 202 Z"}
                                                fill={"#7B4141"}
                                                strokeWidth={"2.4"}
                                            ></path>
                                            <path
                                                d={"M182 203 Q193 207 205 202 L202 207 Q192 212 185 206 Z"}
                                                fill={"#FFFDF4"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M176 203 Q177 199 180 199"}
                                                fill={"none"}
                                                stroke={"#C78170"}
                                                strokeWidth={"2"}
                                            ></path>
                                            <g fill={"#B96F60"} stroke={"none"}>
                                                <circle cx={"167"} cy={"190"} r={"1.4"}></circle>
                                                <circle cx={"173"} cy={"193"} r={"1.4"}></circle>
                                                <circle cx={"178"} cy={"189"} r={"1.3"}></circle>
                                            </g>
                                            <path
                                                d={"M179 178 Q188 185 197 177"}
                                                fill={"none"}
                                                stroke={"#473A3B"}
                                                strokeWidth={"3"}
                                            ></path>
                                        </g>
                                        <g
                                            id={`${prefix}-px-elf-rest-hat`}
                                            transform={"rotate(-1.1293 164.0000 135.0000)"}
                                            data-part={"hat"}
                                        >
                                            <path
                                                d={
                                                    "M122 136 Q114 103 127 77 Q137 56 155 49 Q127 42 109 65 Q96 82 101 106 L84 114 Q68 82 86 55 Q111 16 150 24 Q182 28 197 65 Q205 88 205 138 Z"
                                                }
                                                fill={"#D94B50"}
                                            ></path>
                                            <path
                                                d={
                                                    "M150 24 Q181 37 184 71 Q186 100 196 132 L205 138 Q205 88 197 65 Q182 28 150 24 Z"
                                                }
                                                fill={"#B93040"}
                                                stroke={"none"}
                                            ></path>
                                            <path
                                                d={"M88 92 Q85 64 108 44 Q126 30 144 34"}
                                                fill={"none"}
                                                stroke={"#F17C75"}
                                                strokeWidth={"6"}
                                            ></path>
                                            <path
                                                d={"M130 72 Q140 55 155 49"}
                                                fill={"none"}
                                                stroke={"#B93040"}
                                                strokeWidth={"3"}
                                            ></path>
                                            <g
                                                id={`${prefix}-px-elf-rest-pompom`}
                                                transform={"rotate(-3.5648 91.0000 106.0000)"}
                                                data-part={"pompom"}
                                            >
                                                <path
                                                    d={
                                                        "M81 105 Q86 99 93 103 Q100 101 104 108 Q112 110 109 117 Q112 125 105 129 Q102 137 94 134 Q86 139 81 132 Q72 133 71 125 Q64 120 70 113 Q70 105 81 105 Z"
                                                    }
                                                    fill={"#FFF4DF"}
                                                ></path>
                                                <path
                                                    d={"M94 129 Q102 126 102 120"}
                                                    fill={"none"}
                                                    stroke={"#DECCB1"}
                                                    strokeWidth={"3"}
                                                ></path>
                                            </g>
                                        </g>
                                        <path
                                            d={
                                                "M123 128 Q161 118 204 130 Q211 132 209 141 L207 150 Q163 138 121 149 Q115 143 117 136 Q118 130 123 128 Z"
                                            }
                                            fill={"#FFF4DF"}
                                        ></path>
                                        <path
                                            d={"M127 140 Q163 131 200 141"}
                                            fill={"none"}
                                            stroke={"#E1CFB2"}
                                            strokeWidth={"3"}
                                        ></path>
                                    </g>
                                </g>
                            </g>
                            <g data-part={"resting-arm"}>
                                <path
                                    d={"M57 61 Q59 70 66 70 L74 64 L78 69 Q68 78 62 75 Q54 73 53 65 Z"}
                                    fill={"#D94B50"}
                                ></path>
                                <path d={"M73 64 L76 62 L81 67 L78 70 Z"} fill={"#FFF4DF"}></path>
                                <path d={"M76 62 Q77 59 80 60 L84 62 Q86 65 82 67 L79 67 Z"} fill={"#F6C7A6"}></path>
                                <path d={"M80 62 L82 64"} fill={"none"} stroke={"#C78170"} strokeWidth={"0.7"}></path>
                            </g>
                            <g data-part={"gingerbread"} transform={"translate(73 49) rotate(15 10 10) scale(0.12)"}>
                                <g
                                    stroke={"#473A3B"}
                                    strokeWidth={"3.2"}
                                    strokeLinecap={"round"}
                                    strokeLinejoin={"round"}
                                >
                                    <path
                                        d={
                                            "M59 51 C30 20 72 -3 91 14 Q116 34 99 52 L131 62 Q146 71 136 83 Q129 89 113 81 L104 77 L110 111 L125 137 Q130 153 113 154 Q104 154 96 140 L80 116 L65 141 Q55 158 42 151 Q32 145 40 131 L52 109 L57 77 L40 84 Q21 91 18 76 Q17 66 29 62 Z"
                                        }
                                        fill={"#AD704A"}
                                    ></path>
                                    <circle cx={"70"} cy={"32"} r={"3"} fill={"#FFF4DF"} stroke={"none"}></circle>
                                    <circle cx={"88"} cy={"32"} r={"3"} fill={"#FFF4DF"} stroke={"none"}></circle>
                                    <path
                                        d={"M69 43 Q79 52 91 43 M61 73 H99 M56 119 L65 125 M97 125 L106 119"}
                                        fill={"none"}
                                        stroke={"#FFF4DF"}
                                        strokeWidth={"4"}
                                    ></path>
                                    <circle cx={"79"} cy={"84"} r={"4"} fill={"#D94B50"}></circle>
                                    <circle cx={"79"} cy={"100"} r={"4"} fill={"#47766A"}></circle>
                                </g>
                            </g>
                        </g>
                        <path
                            data-part={"garland-front"}
                            d={"M23 53 Q80 105 137 53"}
                            fill={"none"}
                            stroke={"#315B54"}
                            strokeWidth={"2.5"}
                        ></path>
                        <path
                            data-part={"garland-detail"}
                            d={
                                "M28 56 L34 62 M29 61 L34 62 L34 57 M39 63 L45 69 M39 68 L45 69 L45 64 M51 70 L57 75 M51 75 L57 75 L57 71 M65 75 L71 79 M65 80 L71 79 L72 75 M79 77 L83 81 M78 81 L83 81 L85 77 M94 75 L91 80 M96 80 L91 80 L90 76 M108 70 L103 76 M110 75 L103 76 L103 71 M121 62 L116 69 M122 67 L116 69 L116 64 M133 55 L128 62 M134 60 L128 62 L128 57"
                            }
                            fill={"none"}
                            stroke={"#80A395"}
                            strokeWidth={"0.8"}
                        ></path>
                        <path
                            d={"M22 51 L18 48 M22 51 L18 54 M138 51 L142 48 M138 51 L142 54"}
                            fill={"none"}
                            stroke={"#E5B85E"}
                            strokeWidth={"1.2"}
                        ></path>
                        <g data-part={"bulb"} transform={"translate(38 68)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                        <g data-part={"bulb"} transform={"translate(58 78)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                        <g data-part={"bulb"} transform={"translate(80 82)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                        <g data-part={"bulb"} transform={"translate(102 78)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                        <g data-part={"bulb"} transform={"translate(122 68)"}>
                            <circle
                                cy={"3.5"}
                                r={"4.3"}
                                fill={`url(#${prefix}-hammock-bulb-glow)`}
                                stroke={"none"}
                            ></circle>
                            <path d={"M0 0 V2"} stroke={"#315B54"} strokeWidth={"1"}></path>
                            <circle
                                cy={"3.5"}
                                r={"2.4"}
                                fill={"#FFF2A6"}
                                stroke={"#B69244"}
                                strokeWidth={"0.7"}
                            ></circle>
                            <path d={"M-1 3 L-0.6 2.3"} stroke={"#FFFDF4"} strokeWidth={"0.8"}></path>
                        </g>
                    </g>
                </svg>
            );
    }
}
