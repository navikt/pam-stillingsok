"use client";

import { BodyShort, Box, type BoxProps, Loader, Popover } from "@navikt/ds-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSkyra } from "@/app/_common/hooks/useSkyra";
import styles from "./InlineSkyraFeedbackCard.module.css";

export type InlineSkyraFeedbackCardProps = Pick<
    BoxProps,
    "padding" | "paddingInline" | "paddingBlock" | "borderRadius"
> & {
    skyraSlug: string;
    children: ReactNode;
    backgroundColor?: string;
};

const supportedBackgroundColors = new Set(["bg-brand-green-subtle", "bg-brand-blue-subtle", "bg-brand-peach-subtle"]);

export function InlineSkyraFeedbackCard({
    skyraSlug,
    children,
    backgroundColor,
    padding = "space-16",
    paddingInline,
    paddingBlock,
    borderRadius = "8",
}: InlineSkyraFeedbackCardProps) {
    const skyraSurveyRef = useRef<HTMLElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const popoverContentRef = useRef<HTMLDivElement>(null);
    const wasPopoverOpenRef = useRef<boolean>(false);

    const [openState, setOpenState] = useState<boolean>(false);

    const status = useSkyra({ skyraSurveyRef, openState, setOpenState });

    const anchorEl = buttonRef.current ?? undefined;
    const cardBackgroundColor =
        backgroundColor && supportedBackgroundColors.has(backgroundColor) ? backgroundColor : "bg-brand-peach-subtle";

    // Flytter fokus inn i popoveren ved åpning, og tilbake til kortet ved lukking
    useEffect(() => {
        if (openState) {
            popoverContentRef.current?.focus({ preventScroll: true });
        } else if (wasPopoverOpenRef.current && (document.activeElement === document.body || !document.activeElement)) {
            buttonRef.current?.focus({ preventScroll: true });
        }
        wasPopoverOpenRef.current = openState;
    }, [openState]);

    return (
        <>
            <Box
                asChild
                padding={padding}
                paddingInline={paddingInline}
                paddingBlock={paddingBlock}
                borderRadius={borderRadius}
            >
                <button
                    type="button"
                    ref={buttonRef}
                    onClick={() => setOpenState((prev) => !prev)}
                    aria-expanded={openState}
                    className={`${styles.card} ${cardBackgroundColor}`}
                >
                    {children}
                </button>
            </Box>
            {openState &&
                anchorEl &&
                createPortal(
                    <Popover
                        placement="top"
                        open={openState}
                        onClose={() => {
                            setOpenState(false);
                            buttonRef.current?.focus({ preventScroll: true });
                        }}
                        anchorEl={anchorEl}
                    >
                        <Popover.Content
                            ref={popoverContentRef}
                            tabIndex={-1}
                            className="skyra-popover-content"
                            onKeyDown={(e) => {
                                // Hindrer at Enter/Mellomrom i skjemaet stenger popoveren
                                if (e.key === "Enter" || e.key === " ") {
                                    e.stopPropagation();
                                }
                            }}
                        >
                            {status === "loading" && <Loader title="Laster undersøkelsen" />}
                            {status === "error" && (
                                <BodyShort size="small">Kunne ikke laste undersøkelsen. Prøv igjen senere.</BodyShort>
                            )}
                            <skyra-survey ref={skyraSurveyRef} slug={skyraSlug} inline />
                        </Popover.Content>
                    </Popover>,
                    document.body,
                )}
        </>
    );
}
