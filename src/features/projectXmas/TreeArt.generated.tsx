export function TreeElfArt({ prefix }: { prefix: string }) {
    return (
        <svg
            xmlns={"http://www.w3.org/2000/svg"}
            viewBox={"0 0 196 126"}
            preserveAspectRatio={"xMidYMax meet"}
            aria-hidden={"true"}
            focusable={"false"}
            data-tree-scene={""}
        >
            <g data-part={"decorated-tree"} transform={"translate(79 14.5) scale(.7)"}>
                <g stroke={"#473A3B"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                    <path d={"M71 121 H89 V155 H71 Z"} fill={"#875037"}></path>
                    <path
                        d={"M80 7 L112 52 H99 L134 94 H116 L154 136 H6 L44 94 H26 L61 52 H48 Z"}
                        fill={"#315B54"}
                    ></path>
                    <path d={"M80 21 L60 49 M69 66 L48 89 M55 109 L33 128"} stroke={"#47766A"} strokeWidth={"6"}></path>
                    <circle cx={"94"} cy={"63"} r={"6"} fill={"#D94B50"}></circle>
                    <circle cx={"59"} cy={"105"} r={"7"} fill={"#E5B85E"}></circle>
                    <circle cx={"110"} cy={"119"} r={"7"} fill={"#D94B50"}></circle>
                </g>
                <g
                    data-part={"toilet-paper-garlands"}
                    fill={"#FFFDF4"}
                    stroke={"#D5D5CB"}
                    strokeWidth={"1.5"}
                    strokeLinejoin={"round"}
                >
                    <path d={"M58 39 Q78 50 107 49 L112 59 Q82 65 54 49 Z"}></path>
                    <path d={"M37 78 Q77 96 128 80 L136 91 Q80 109 30 88 Z"}></path>
                    <path d={"M19 118 Q80 138 140 121 L150 132 Q79 148 9 132 Z"}></path>
                    <path
                        d={"M79 50 L76 59 M87 91 L87 101 M63 130 L61 142"}
                        fill={"none"}
                        strokeDasharray={"2 3"}
                    ></path>
                </g>
            </g>
            <path
                data-part={"paper-tail"}
                d={"M69 78 C88 80 82 102 101 104 L100 111 C78 107 80 87 66 85 Z"}
                fill={"#FFFDF4"}
                stroke={"#D5D5CB"}
                strokeWidth={"1"}
            ></path>
            <g data-part={"tree-elf"} transform={"translate(6 24.7) scale(.22)"}>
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
                                <g id={`${prefix}-px-elf-reach-left-sole`} opacity={"0.35000"} data-part={"left-sole"}>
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
                    >
                        <g data-part={"tree-laugh"}>
                            <g
                                id={`${prefix}-px-elf-reach-left-upper-arm`}
                                transform={"translate(124 244) rotate(35)"}
                                data-part={"left-upper-arm"}
                            >
                                <path d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"} fill={"#D94B50"}></path>
                                <path d={"M-4 5 V27"} fill={"none"} stroke={"#EE7370"} strokeWidth={"4"}></path>
                                <g
                                    id={`${prefix}-px-elf-reach-left-forearm`}
                                    transform={"translate(0 39) rotate(-55)"}
                                    data-part={"left-forearm"}
                                >
                                    <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                    <g id={`${prefix}-px-elf-reach-left-hand`} data-part={"left-hand"}>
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
                                transform={"translate(195 244) rotate(-100)"}
                                data-part={"right-upper-arm"}
                            >
                                <path d={"M-11 0 Q0 -12 11 0 L10 39 Q0 47 -10 39 Z"} fill={"#D94B50"}></path>
                                <path d={"M-4 5 V27"} fill={"none"} stroke={"#EE7370"} strokeWidth={"4"}></path>
                                <g
                                    id={`${prefix}-px-elf-reach-right-forearm`}
                                    transform={"translate(0 39) rotate(20)"}
                                    data-part={"right-forearm"}
                                >
                                    <path d={"M-10 -3 Q0 -7 10 -3 L9 29 L-9 29 Z"} fill={"#D94B50"}></path>
                                    <path d={"M-10 25 H10 L9 37 H-9 Z"} fill={"#FFF4DF"}></path>
                                    <g id={`${prefix}-px-elf-reach-right-hand`} data-part={"right-hand"}>
                                        <g
                                            data-part={"held-toilet-roll"}
                                            transform={"translate(0 43) scale(.55) translate(-60 -50)"}
                                        >
                                            <g
                                                stroke={"#473A3B"}
                                                strokeWidth={"2.5"}
                                                strokeLinecap={"round"}
                                                strokeLinejoin={"round"}
                                            >
                                                <path
                                                    d={"M22 25 Q55 2 91 22 L109 61 Q75 83 40 66 Z"}
                                                    fill={"#FFFDF4"}
                                                ></path>
                                                <ellipse
                                                    cx={"95"}
                                                    cy={"42"}
                                                    rx={"19"}
                                                    ry={"23"}
                                                    fill={"#EEE8D9"}
                                                ></ellipse>
                                                <ellipse
                                                    cx={"95"}
                                                    cy={"42"}
                                                    rx={"7"}
                                                    ry={"10"}
                                                    fill={"#B39470"}
                                                ></ellipse>
                                                <path d={"M22 25 L12 84 Q47 72 70 96 V60"} fill={"#FFFDF4"}></path>
                                                <path
                                                    d={"M24 66 L59 72"}
                                                    stroke={"#D5D5CB"}
                                                    strokeDasharray={"4 4"}
                                                ></path>
                                            </g>
                                        </g>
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
                                <path d={"M130 252 L124 291"} fill={"none"} stroke={"#EE7370"} strokeWidth={"5"}></path>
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
                                <rect x={"150"} y={"294"} width={"24"} height={"21"} rx={"4"} fill={"#E5B85E"}></rect>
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
                                <circle cx={"159"} cy={"263"} r={"3.3"} fill={"#E5B85E"} strokeWidth={"2"}></circle>
                                <circle cx={"160"} cy={"279"} r={"3.3"} fill={"#E5B85E"} strokeWidth={"2"}></circle>
                                <path d={"M144 214 L176 214 L178 234 Q161 249 142 233 Z"} fill={"#F6C7A6"}></path>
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
                                transform={"rotate(-5 160 228)"}
                                data-part={"head"}
                                data-pivot={"160 228"}
                            >
                                <g id={`${prefix}-px-elf-reach-ears`} data-part={"ears"}>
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
                                <g id={`${prefix}-px-elf-reach-face`} data-part={"face"}>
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
                                        d={"M127 177 Q136 187 145 176"}
                                        fill={"none"}
                                        strokeWidth={"3.2"}
                                        stroke={"#473A3B"}
                                    ></path>
                                    <path
                                        d={"M175 174 Q184 184 193 172"}
                                        fill={"none"}
                                        strokeWidth={"3.2"}
                                        stroke={"#473A3B"}
                                    ></path>
                                    <path
                                        d={"M156 181 Q151 188 154 192 Q161 197 167 190"}
                                        fill={"#EDA98D"}
                                        stroke={"#C78170"}
                                        strokeWidth={"2.5"}
                                    ></path>
                                    <path
                                        d={"M143 202 Q162 212 182 196 Q178 214 162 215 Q151 214 143 202 Z"}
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
    );
}
