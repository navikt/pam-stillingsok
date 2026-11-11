export function ChimneyElfArt({ prefix }: { prefix: string }) {
    return (
        <svg
            xmlns={"http://www.w3.org/2000/svg"}
            viewBox={"-8 0 136 150"}
            preserveAspectRatio={"xMidYMax meet"}
            aria-hidden={"true"}
            focusable={"false"}
            data-chimney-scene={""}
        >
            <g stroke={"#473A3B"} strokeWidth={"2.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                <path d={"M26 85 H94 V147 H26 Z"} fill={"#AD704A"}></path>
                <path d={"M94 85 L104 80 V140 L94 147 Z"} fill={"#875037"}></path>
                <path d={"M16 80 L28 72 H93 L104 80 V91 H16 Z"} fill={"#C58E63"}></path>
                <ellipse cx={"60"} cy={"82"} rx={"34"} ry={"9"} fill={"#473A3B"} stroke={"#875037"}></ellipse>
                <path data-part={"chimney-elf-body"} d={"M44 97 V84 Q59 76 77 85 V98 Z"} fill={"#D94B50"}></path>
                <g data-part={"chimney-legs"}>
                    <g transform={"translate(48 86)"}>
                        <g data-part={"chimney-left-leg"}>
                            <g transform={"rotate(190) scale(.48) translate(-177 -326)"}>
                                <g
                                    id={`${prefix}-px-elf-wave-right-leg`}
                                    data-part={"right-leg"}
                                    data-pivot={"177 326"}
                                >
                                    <path
                                        d={"M160 325 L188 320 L194 364 L204 404 Q189 416 177 407 L166 368 Z"}
                                        fill={"#FFF4DF"}
                                    ></path>
                                    <path
                                        d={
                                            "M163 340 L190 335 L192 348 L165 353 Z M168 368 L195 361 L198 374 L172 381 Z M175 393 L201 386 L204 401 L179 408 Z"
                                        }
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <path
                                        d={"M160 325 L188 320 L194 364 L204 404 Q189 416 177 407 L166 368 Z"}
                                        fill={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-wave-right-boot`}
                                        data-part={"right-boot"}
                                        data-pivot={"191 405"}
                                    >
                                        <path
                                            d={
                                                "M177 401 Q192 410 203 399 L212 417 Q224 427 235 412 Q239 404 242 411 Q250 430 233 443 Q225 450 211 447 L186 440 Q176 437 177 425 Z"
                                            }
                                            fill={"#315B54"}
                                        ></path>
                                        <path
                                            d={"M183 431 L214 440 Q229 444 240 430"}
                                            fill={"none"}
                                            stroke={"#203F3D"}
                                            strokeWidth={"4"}
                                        ></path>
                                        <path
                                            d={"M176 400 Q191 408 203 398 L208 410 Q194 420 178 413 Z"}
                                            fill={"#47766A"}
                                        ></path>
                                        <path
                                            d={"M216 431 Q225 435 232 429"}
                                            fill={"none"}
                                            stroke={"#80A395"}
                                            strokeWidth={"3"}
                                        ></path>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                    <g transform={"translate(73 86)"}>
                        <g data-part={"chimney-right-leg"}>
                            <g transform={"rotate(170) scale(.48) translate(-143 -326)"}>
                                <g id={`${prefix}-px-elf-wave-left-leg`} data-part={"left-leg"} data-pivot={"143 326"}>
                                    <path
                                        d={"M127 320 L156 324 L144 405 Q133 416 114 404 L122 365 Z"}
                                        fill={"#FFF4DF"}
                                    ></path>
                                    <path
                                        d={
                                            "M125 338 L153 343 L151 355 L123 350 Z M121 366 L149 370 L147 382 L119 378 Z M116 393 L145 396 L144 405 Q132 414 114 404 Z"
                                        }
                                        fill={"#CE3F48"}
                                        stroke={"none"}
                                    ></path>
                                    <path
                                        d={"M127 320 L156 324 L144 405 Q133 416 114 404 L122 365 Z"}
                                        fill={"none"}
                                    ></path>
                                    <g
                                        id={`${prefix}-px-elf-wave-left-boot`}
                                        data-part={"left-boot"}
                                        data-pivot={"130 404"}
                                    >
                                        <path
                                            d={
                                                "M112 399 Q128 407 145 401 L148 427 Q149 439 136 444 L105 452 Q86 455 74 443 Q61 431 71 419 Q74 416 77 423 Q84 437 98 424 Z"
                                            }
                                            fill={"#315B54"}
                                        ></path>
                                        <path
                                            d={"M75 437 Q89 449 106 445 L136 436"}
                                            fill={"none"}
                                            stroke={"#203F3D"}
                                            strokeWidth={"4"}
                                        ></path>
                                        <path
                                            d={"M111 399 Q127 407 145 401 L146 413 Q127 419 108 410 Z"}
                                            fill={"#47766A"}
                                        ></path>
                                        <path
                                            d={"M91 434 Q96 435 101 432"}
                                            fill={"none"}
                                            stroke={"#80A395"}
                                            strokeWidth={"3"}
                                        ></path>
                                    </g>
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
                <g data-part={"chimney-front"}>
                    <path d={"M26 96 H94 V147 H26 Z"} fill={"#AD704A"}></path>
                    <path
                        d={"M26 113 H94 M26 131 H94 M60 100 V113 M42 113 V131 M76 113 V131 M60 131 V147"}
                        fill={"none"}
                        stroke={"#FFF4DF"}
                        strokeWidth={"2"}
                    ></path>
                    <path d={"M16 90 Q60 98 104 90 V101 Q60 109 16 101 Z"} fill={"#C58E63"}></path>
                    <path d={"M26 147 H94"} stroke={"#875037"}></path>
                </g>
            </g>
        </svg>
    );
}
