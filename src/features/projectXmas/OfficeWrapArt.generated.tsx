export function OfficeWrapElfArt({ prefix }: { prefix: string }) {
    return (
        <svg
            xmlns={"http://www.w3.org/2000/svg"}
            viewBox={"0 0 228 130"}
            preserveAspectRatio={"xMidYMax meet"}
            aria-hidden={"true"}
            focusable={"false"}
            data-office-wrap-scene={""}
        >
            <defs>
                <pattern id={`${prefix}-px-wrap-dots`} width={"6"} height={"6"} patternUnits={"userSpaceOnUse"}>
                    <rect width={"6"} height={"6"} fill={"#D94B50"}></rect>
                    <circle cx={"3"} cy={"3"} r={"1.1"} fill={"#FFF4DF"}></circle>
                </pattern>
                <pattern
                    id={`${prefix}-px-wrap-stripes`}
                    width={"6"}
                    height={"6"}
                    patternUnits={"userSpaceOnUse"}
                    patternTransform={"rotate(45)"}
                >
                    <rect width={"6"} height={"6"} fill={"#315B54"}></rect>
                    <rect width={"2.2"} height={"6"} fill={"#E5B85E"}></rect>
                </pattern>
                <pattern id={`${prefix}-px-wrap-gold`} width={"7"} height={"7"} patternUnits={"userSpaceOnUse"}>
                    <rect width={"7"} height={"7"} fill={"#E5B85E"}></rect>
                    <path
                        d={"M3.5 1.6 L4.1 3 L5.5 3.5 L4.1 4 L3.5 5.4 L2.9 4 L1.5 3.5 L2.9 3 Z"}
                        fill={"#D94B50"}
                    ></path>
                </pattern>
            </defs>
            <path data-part={"office-floor"} d={"M0 127.4 H228"} stroke={"#C9B8A6"} strokeWidth={"1.2"}></path>
            <g data-part={"wrapped-office"} stroke={"#473A3B"} strokeWidth={"1"} strokeLinejoin={"round"}>
                <g data-part={"wrapped-clock"}>
                    <circle cx={"118"} cy={"32"} r={"9"} fill={`url(#${prefix}-px-wrap-stripes)`}></circle>
                    <path d={"M118 23 V41 M109 32 H127"} stroke={"#D94B50"} strokeWidth={"2"}></path>
                    <g data-part={"office-bow"}>
                        <path
                            d={
                                "M118 23 C113.8 18.8 112.4 23.7 118 23 Z M118 23 C122.2 18.8 123.6 23.7 118 23 Z M118 23 L115.9 26.5 M118 23 L120.1 26.5"
                            }
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                            strokeLinejoin={"round"}
                        ></path>
                        <circle
                            cx={"118"}
                            cy={"23"}
                            r={"0.9799999999999999"}
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                        ></circle>
                    </g>
                </g>
                <g data-part={"wrapped-cabinet"}>
                    <rect
                        x={"6"}
                        y={"72"}
                        width={"26"}
                        height={"55.4"}
                        rx={"1.5"}
                        fill={`url(#${prefix}-px-wrap-gold)`}
                    ></rect>
                    <path d={"M19 72 V127.4 M6 98 H32"} stroke={"#315B54"} strokeWidth={"2.6"}></path>
                    <path
                        d={"M9 72 Q7 60 15.5 54.5 L22.5 54.5 Q31 60 29 72 Z"}
                        fill={`url(#${prefix}-px-wrap-dots)`}
                    ></path>
                    <path
                        d={"M19 54.5 Q14 46 17.5 40 Q23 45 19 54.5 Z M19 54 Q24 48 27 47 Q26 53 19 54 Z"}
                        fill={"#47766A"}
                    ></path>
                    <g data-part={"office-bow"}>
                        <path
                            d={
                                "M19 55 C15.4 51.4 14.2 55.6 19 55 Z M19 55 C22.6 51.4 23.8 55.6 19 55 Z M19 55 L17.2 58 M19 55 L20.8 58"
                            }
                            fill={"#E5B85E"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                            strokeLinejoin={"round"}
                        ></path>
                        <circle
                            cx={"19"}
                            cy={"55"}
                            r={"0.84"}
                            fill={"#E5B85E"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                        ></circle>
                    </g>
                    <g data-part={"office-bow"}>
                        <path
                            d={
                                "M19 72 C14.2 67.2 12.6 72.8 19 72 Z M19 72 C23.8 67.2 25.4 72.8 19 72 Z M19 72 L16.6 76 M19 72 L21.4 76"
                            }
                            fill={"#315B54"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                            strokeLinejoin={"round"}
                        ></path>
                        <circle
                            cx={"19"}
                            cy={"72"}
                            r={"1.1199999999999999"}
                            fill={"#315B54"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                        ></circle>
                    </g>
                </g>
                <g data-part={"wrapped-desk"}>
                    <rect x={"42"} y={"95"} width={"24"} height={"32.4"} fill={`url(#${prefix}-px-wrap-dots)`}></rect>
                    <rect x={"124"} y={"95"} width={"5"} height={"32.4"} fill={`url(#${prefix}-px-wrap-dots)`}></rect>
                    <rect
                        x={"38"}
                        y={"88"}
                        width={"94"}
                        height={"7"}
                        rx={"1"}
                        fill={`url(#${prefix}-px-wrap-dots)`}
                    ></rect>
                    <path d={"M54 88 V127.4 M38 91.5 H132"} stroke={"#E5B85E"} strokeWidth={"2.4"}></path>
                </g>
                <g data-part={"wrapped-monitor"}>
                    <rect x={"79"} y={"81"} width={"6"} height={"7"} fill={`url(#${prefix}-px-wrap-gold)`}></rect>
                    <rect
                        x={"64"}
                        y={"56"}
                        width={"36"}
                        height={"26"}
                        rx={"2"}
                        fill={`url(#${prefix}-px-wrap-gold)`}
                    ></rect>
                    <path d={"M82 56 V82 M64 69 H100"} stroke={"#D94B50"} strokeWidth={"2.6"}></path>
                    <g data-part={"office-bow"}>
                        <path
                            d={"M82 56 C76 50 74 57 82 56 Z M82 56 C88 50 90 57 82 56 Z M82 56 L79 61 M82 56 L85 61"}
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                            strokeLinejoin={"round"}
                        ></path>
                        <circle
                            cx={"82"}
                            cy={"56"}
                            r={"1.4"}
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                        ></circle>
                    </g>
                </g>
                <g data-part={"wrapped-mug"}>
                    <path
                        d={"M118 80 Q124 80 124 83.5 Q124 87 118 87"}
                        fill={"none"}
                        stroke={"#473A3B"}
                        strokeWidth={"1.6"}
                    ></path>
                    <rect
                        x={"107"}
                        y={"77"}
                        width={"11"}
                        height={"11"}
                        rx={"1.5"}
                        fill={`url(#${prefix}-px-wrap-stripes)`}
                    ></rect>
                    <g data-part={"office-bow"}>
                        <path
                            d={
                                "M112.5 77 C109.2 73.7 108.1 77.55 112.5 77 Z M112.5 77 C115.8 73.7 116.9 77.55 112.5 77 Z M112.5 77 L110.85 79.75 M112.5 77 L114.15 79.75"
                            }
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                            strokeLinejoin={"round"}
                        ></path>
                        <circle
                            cx={"112.5"}
                            cy={"77"}
                            r={"0.77"}
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                        ></circle>
                    </g>
                </g>
                <g data-part={"wrapped-chair"}>
                    <path d={"M137 124 H165"} strokeWidth={"2"}></path>
                    <circle cx={"138.5"} cy={"125.6"} r={"1.8"} fill={"#473A3B"}></circle>
                    <circle cx={"151"} cy={"125.6"} r={"1.8"} fill={"#473A3B"}></circle>
                    <circle cx={"163.5"} cy={"125.6"} r={"1.8"} fill={"#473A3B"}></circle>
                    <rect x={"149"} y={"104"} width={"4"} height={"20"} fill={`url(#${prefix}-px-wrap-stripes)`}></rect>
                    <rect
                        x={"152"}
                        y={"73"}
                        width={"10"}
                        height={"28"}
                        rx={"3"}
                        fill={`url(#${prefix}-px-wrap-stripes)`}
                    ></rect>
                    <rect
                        x={"137"}
                        y={"99"}
                        width={"27"}
                        height={"6"}
                        rx={"2"}
                        fill={`url(#${prefix}-px-wrap-stripes)`}
                    ></rect>
                    <path d={"M157 73 V101"} stroke={"#D94B50"} strokeWidth={"2"}></path>
                    <g data-part={"office-bow"}>
                        <path
                            d={
                                "M157 73 C152.2 68.2 150.6 73.8 157 73 Z M157 73 C161.8 68.2 163.4 73.8 157 73 Z M157 73 L154.6 77 M157 73 L159.4 77"
                            }
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                            strokeLinejoin={"round"}
                        ></path>
                        <circle
                            cx={"157"}
                            cy={"73"}
                            r={"1.1199999999999999"}
                            fill={"#D94B50"}
                            stroke={"#473A3B"}
                            strokeWidth={"1"}
                        ></circle>
                    </g>
                </g>
            </g>
            <g data-part={"empty-rolls"} stroke={"#473A3B"} strokeWidth={"1"} strokeLinejoin={"round"}>
                <rect x={"203"} y={"121.6"} width={"14"} height={"5.8"} rx={"1"} fill={"#C58E63"}></rect>
                <ellipse cx={"217"} cy={"124.5"} rx={"1.6"} ry={"2.9"} fill={"#8C5A3C"}></ellipse>
                <rect x={"219"} y={"113"} width={"6"} height={"14.4"} fill={"#C58E63"}></rect>
                <ellipse cx={"222"} cy={"113"} rx={"3"} ry={"1.2"} fill={"#8C5A3C"}></ellipse>
                <path
                    d={"M172 125 L177 122 L178 126 Z M196 126 L201 124 L200 127 Z"}
                    fill={`url(#${prefix}-px-wrap-dots)`}
                ></path>
            </g>
            <g data-part={"proud-elf"} transform={"translate(223.4 35.599999999999994) scale(-0.2 0.2)"}>
                <g stroke={"#473A3B"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                    <g transform={"translate(149 327.3) rotate(9)"} data-part={"far-thigh"}>
                        <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#E3D2B7"}></path>
                        <path
                            d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                            fill={"#B63844"}
                            stroke={"none"}
                        ></path>
                        <g transform={"translate(0 52) rotate(-4)"} data-part={"far-shin"}>
                            <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#E3D2B7"}></path>
                            <path
                                d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                fill={"#B63844"}
                                stroke={"none"}
                            ></path>
                            <g transform={"translate(0 52) rotate(-4)"} data-part={"far-foot"}>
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
                    <g transform={"translate(157 327.3) rotate(-9)"} data-part={"near-thigh"}>
                        <path d={"M-10 -5 Q0 -10 10 -5 L10 52 Q0 61 -10 52 Z"} fill={"#FFF4DF"}></path>
                        <path
                            d={"M-10 6 H10 V18 H-10 Z M-10 34 H10 V46 H-10 Z"}
                            fill={"#CE3F48"}
                            stroke={"none"}
                        ></path>
                        <g transform={"translate(0 52) rotate(4)"} data-part={"near-shin"}>
                            <path d={"M-10 -3 Q0 -8 10 -3 L9 51 Q0 57 -9 51 Z"} fill={"#FFF4DF"}></path>
                            <path
                                d={"M-10 7 H10 V19 H-10 Z M-9.5 34 H9.5 V46 H-9.5 Z"}
                                fill={"#CE3F48"}
                                stroke={"none"}
                            ></path>
                            <g transform={"translate(0 52) rotate(4)"} data-part={"near-foot"}>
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
                    <g transform={"translate(0.0000 2.3000)"} data-part={"upper-body"}>
                        <g transform={"translate(164 244) rotate(28)"} data-part={"far-upper-arm"}>
                            <path d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"} fill={"#BA3844"}></path>
                            <path d={"M-5 4 V28"} fill={"none"} stroke={"#CD5756"} strokeWidth={"4"}></path>
                            <g transform={"translate(0 40) rotate(-95)"} data-part={"far-forearm"}>
                                <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#BA3844"}></path>
                                <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                <g data-part={"far-hand"}>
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
                        <g data-part={"torso"}>
                            <path
                                d={"M133 232 Q152 220 172 233 Q188 259 187 304 L181 331 Q154 341 125 329 L129 279 Z"}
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
                            <path d={"M126 313 Q154 321 184 313 L181 331 Q153 340 124 329 Z"} fill={"#FFF4DF"}></path>
                            <path d={"M127 292 Q156 299 187 289 L186 306 Q155 316 126 307 Z"} fill={"#315B54"}></path>
                            <path d={"M177 292 L188 289 L187 306 L176 310 Z"} fill={"#E5B85E"}></path>
                            <path d={"M181 296 L185 295 L184 303 L180 304 Z"} fill={"#315B54"} stroke={"none"}></path>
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
                        <g transform={"rotate(0.0000 151.0000 228.0000)"} data-part={"head"}>
                            <path
                                d={
                                    "M126 146 Q137 124 168 129 Q196 130 202 154 L204 170 Q208 175 219 179 Q226 182 222 188 Q218 192 208 191 L208 199 Q216 204 208 209 Q204 223 187 227 Q164 234 145 219 Q125 202 123 180 Z"
                                }
                                fill={"#F6C7A6"}
                            ></path>
                            <path
                                d={"M130 155 Q125 187 144 209 Q160 229 182 228 Q160 233 144 219 Q125 204 123 180 Z"}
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
                            <g data-part={"face"}>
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
                                <circle cx={"194"} cy={"176"} r={"1.2"} fill={"#FFFFFF"} stroke={"none"}></circle>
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
                            </g>
                            <g transform={"rotate(-1.1293 164.0000 135.0000)"} data-part={"hat"}>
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
                                <g transform={"rotate(-3.5648 91.0000 106.0000)"} data-part={"pompom"}>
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
                        <g transform={"translate(150 244) rotate(-70)"} data-part={"near-upper-arm"}>
                            <path d={"M-11 0 Q0 -13 11 0 L10 40 Q0 48 -10 40 Z"} fill={"#D94B50"}></path>
                            <path d={"M-5 4 V28"} fill={"none"} stroke={"#EE7370"} strokeWidth={"4"}></path>
                            <g transform={"translate(0 40) rotate(-5)"} data-part={"near-forearm"}>
                                <g data-part={"tape-cheer"}>
                                    <path d={"M-10 -3 Q0 -8 10 -3 L9 32 L-9 32 Z"} fill={"#D94B50"}></path>
                                    <path d={"M-10 26 H10 L9 38 H-9 Z"} fill={"#FFF4DF"}></path>
                                    <g data-part={"near-hand"}>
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
                                    <g
                                        data-part={"tape-dispenser"}
                                        transform={"translate(0 62) rotate(-90) scale(.8)"}
                                        stroke={"#473A3B"}
                                        strokeWidth={"4"}
                                        strokeLinejoin={"round"}
                                    >
                                        <path d={"M-30 4 H30 L24 32 H-24 Z"} fill={"#D94B50"}></path>
                                        <circle cx={"0"} cy={"0"} r={"20"} fill={"#EDE6D3"}></circle>
                                        <circle cx={"0"} cy={"0"} r={"9"} fill={"#C58E63"}></circle>
                                        <path
                                            d={"M-30 4 Q-50 14 -46 40 L-38 38 Q-42 18 -26 12 Z"}
                                            fill={"#DDE6EA"}
                                            opacity={".85"}
                                        ></path>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
            <path
                data-part={"hat-tape"}
                d={"M188 44 L195 47 L194 49.4 L187 46.4 Z"}
                fill={"#DDE6EA"}
                stroke={"#9FB3BB"}
                strokeWidth={".6"}
                opacity={".9"}
            ></path>
        </svg>
    );
}
