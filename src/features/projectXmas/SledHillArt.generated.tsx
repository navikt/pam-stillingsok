export function SledHillElfArt({ prefix }: { prefix: string }) {
    return (
        <svg
            xmlns={"http://www.w3.org/2000/svg"}
            viewBox={"0 0 228 130"}
            preserveAspectRatio={"xMidYMax meet"}
            aria-hidden={"true"}
            focusable={"false"}
            data-sled-hill-scene={""}
        >
            <g data-part={"snow-hill"} stroke={"#B9C7C1"} strokeWidth={"1.4"} strokeLinejoin={"round"}>
                <path
                    d={"M-4 127.4 C4 86 22 50 50 48 C70 47 84 64 104 88 C122 110 140 124 176 127.4 Z"}
                    fill={"#FFFDF4"}
                ></path>
                <path
                    d={"M24 66 Q36 56 50 55"}
                    fill={"none"}
                    stroke={"#FFFFFF"}
                    strokeWidth={"3"}
                    strokeLinecap={"round"}
                ></path>
                <path
                    d={"M58 52 C72 56 86 72 104 94 C120 113 138 123 166 126"}
                    fill={"none"}
                    stroke={"#D4E9ED"}
                    strokeWidth={"2.2"}
                    strokeLinecap={"round"}
                ></path>
            </g>
            <g data-part={"hill-footprints"} fill={"#D4E9ED"} stroke={"none"}>
                <ellipse cx={"10"} cy={"104"} rx={"2.2"} ry={"1.2"} transform={"rotate(-55 10 104)"}></ellipse>
                <ellipse cx={"16"} cy={"90"} rx={"2.2"} ry={"1.2"} transform={"rotate(-55 16 90)"}></ellipse>
                <ellipse cx={"22"} cy={"78"} rx={"2.2"} ry={"1.2"} transform={"rotate(-50 22 78)"}></ellipse>
                <ellipse cx={"30"} cy={"66"} rx={"2.2"} ry={"1.2"} transform={"rotate(-40 30 66)"}></ellipse>
            </g>
            <g
                data-part={"snow-shovel"}
                stroke={"#473A3B"}
                strokeWidth={"1.3"}
                strokeLinejoin={"round"}
                strokeLinecap={"round"}
            >
                <path d={"M40 50 L33 25"} stroke={"#875037"} strokeWidth={"2.4"}></path>
                <path d={"M30.5 24 H36.5"} stroke={"#875037"} strokeWidth={"2.4"}></path>
                <path d={"M37 45 L45 43 L48 53 L41 56 Z"} fill={"#D94B50"}></path>
            </g>
            <g data-part={"sled-slide"}>
                <g transform={"translate(146 120.5) rotate(13)"}>
                    <g data-part={"snow-spray"} fill={"#FFFDF4"} stroke={"#B9C7C1"} strokeWidth={".8"}>
                        <circle cx={"-21"} cy={"-3"} r={"3"}></circle>
                        <circle cx={"-26"} cy={"-8"} r={"2.2"}></circle>
                        <circle cx={"-22"} cy={"-12"} r={"1.5"}></circle>
                        <circle cx={"-30"} cy={"-2"} r={"1.7"}></circle>
                    </g>
                    <g data-part={"downhill-sled"} transform={"translate(-19.6 -30.7) scale(.24)"}>
                        <g stroke={"#473A3B"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <path d={"M18 73 H140 V90 H18 Z"} fill={"#C58E63"}></path>
                            <path
                                d={"M37 92 V120 M117 92 V120 M11 128 H130 Q153 128 149 104"}
                                fill={"none"}
                                stroke={"#875037"}
                                strokeWidth={"8"}
                            ></path>
                            <path d={"M24 66 H134"} stroke={"#E1B98C"} strokeWidth={"4"}></path>
                        </g>
                    </g>
                    <g
                        data-part={"sled-elf"}
                        transform={"translate(-6 -15) rotate(-26) scale(.2) translate(-153 -355)"}
                    >
                        <g
                            id={`${prefix}-px-elf-rest-profile-character`}
                            stroke={"#473A3B"}
                            strokeWidth={"3.2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                        >
                            <g
                                id={`${prefix}-px-elf-rest-far-thigh`}
                                transform={"translate(149 355) rotate(-48)"}
                                data-part={"far-thigh"}
                            >
                                <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                                <path
                                    d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                    fill={"#B63844"}
                                    stroke={"none"}
                                ></path>
                                <g
                                    id={`${prefix}-px-elf-rest-far-shin`}
                                    transform={"translate(0 52) rotate(8)"}
                                    data-part={"far-shin"}
                                >
                                    <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                                    <path
                                        d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                        fill={"#B63844"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-rest-far-foot`}
                                        transform={"translate(0 52) rotate(-70)"}
                                        data-part={"far-foot"}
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
                                id={`${prefix}-px-elf-rest-near-thigh`}
                                transform={"translate(157 355) rotate(-44)"}
                                data-part={"near-thigh"}
                            >
                                <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                                <path
                                    d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                                    fill={"#CE3F48"}
                                    stroke={"none"}
                                ></path>
                                <g
                                    id={`${prefix}-px-elf-rest-near-shin`}
                                    transform={"translate(0 52) rotate(4)"}
                                    data-part={"near-shin"}
                                >
                                    <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                                    <path
                                        d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-rest-near-foot`}
                                        transform={"translate(0 52) rotate(-70)"}
                                        data-part={"near-foot"}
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
                                id={`${prefix}-px-elf-rest-upper-body`}
                                transform={"translate(0 30)"}
                                data-part={"upper-body"}
                            >
                                <g
                                    id={`${prefix}-px-elf-rest-far-upper-arm`}
                                    transform={"translate(164 244) rotate(-20)"}
                                    data-part={"far-upper-arm"}
                                >
                                    <path d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"} fill={"#BA3844"}></path>
                                    <path d={"M-5 4 V28"} fill={"none"} stroke={"#CD5756"} strokeWidth={"4"}></path>
                                    <g
                                        id={`${prefix}-px-elf-rest-far-forearm`}
                                        transform={"translate(0 40) rotate(-60)"}
                                        data-part={"far-forearm"}
                                    >
                                        <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                        <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                        <g id={`${prefix}-px-elf-rest-far-hand`} data-part={"far-hand"}>
                                            <path
                                                d={"M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"}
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
                                <g id={`${prefix}-px-elf-rest-torso`} data-part={"torso"}>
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
                                    <path d={"M144 214 L168 213 L170 235 Q157 246 143 234 Z"} fill={"#F6C7A6"}></path>
                                    <path
                                        d={"M144 218 Q155 225 168 220 V228 Q155 235 144 227 Z"}
                                        fill={"#DDA184"}
                                        stroke={"none"}
                                    ></path>
                                    <path
                                        d={"M141 229 Q155 241 169 230 L179 239 L163 254 L150 241 L139 250 L129 238 Z"}
                                        fill={"#FFF4DF"}
                                    ></path>
                                    <circle cx={"180"} cy={"266"} r={"3"} fill={"#E5B85E"} strokeWidth={"2"}></circle>
                                    <circle cx={"182"} cy={"280"} r={"3"} fill={"#E5B85E"} strokeWidth={"2"}></circle>
                                </g>
                                <g
                                    id={`${prefix}-px-elf-rest-head`}
                                    transform={"rotate(-8 151 228)"}
                                    data-part={"head"}
                                >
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
                                            d={"M181 201 Q194 197 207 202 Q203 216 192 216 Q183 214 181 201 Z"}
                                            fill={"#7A2E35"}
                                            strokeWidth={"2.4"}
                                        ></path>
                                        <path
                                            d={"M184 203 Q194 200 205 204"}
                                            fill={"none"}
                                            stroke={"#FFFDF4"}
                                            strokeWidth={"2.5"}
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
                                <g
                                    id={`${prefix}-px-elf-rest-near-upper-arm`}
                                    transform={"translate(150 244) rotate(150)"}
                                    data-part={"near-upper-arm"}
                                >
                                    <g data-part={"sled-cheer"}>
                                        <path d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"} fill={"#D94B50"}></path>
                                        <path d={"M-5 4 V28"} fill={"none"} stroke={"#EE7370"} strokeWidth={"4"}></path>
                                        <g
                                            id={`${prefix}-px-elf-rest-near-forearm`}
                                            transform={"translate(0 40) rotate(-20)"}
                                            data-part={"near-forearm"}
                                        >
                                            <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#D94B50"}></path>
                                            <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                            <g id={`${prefix}-px-elf-rest-near-hand`} data-part={"near-hand"}>
                                                <path
                                                    d={"M-8 38 L8 38 Q13 44 10 51 Q7 57 0 55 L-8 52 Q-11 47 -8 38 Z"}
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
                </g>
            </g>
            <g data-part={"speed-lines"} fill={"none"} stroke={"#80A395"} strokeWidth={"1.2"} strokeLinecap={"round"}>
                <path d={"M104 84 L112 92"}></path>
                <path d={"M110 96 L117 102"}></path>
            </g>
        </svg>
    );
}
