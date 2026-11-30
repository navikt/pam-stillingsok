"use client";

import { ArrowRightIcon } from "@navikt/aksel-icons";
import { BodyLong, BodyShort, Box, Heading, HStack, Loader, Popover, VStack } from "@navikt/ds-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSkyra } from "@/app/_common/hooks/useSkyra";
import styles from "./InlineSkyraFeedbackCard.module.css";

export type InlineSkyraFeedbackCardProps = {
    skyraSlug: string;
    title: ReactNode;
    description: string;
    align?: "start" | "center";
    backgroundColor?: string;
};

const supportedBackgroundColors = new Set(["bg-brand-green-subtle", "bg-brand-blue-subtle", "bg-brand-peach-subtle"]);

export function InlineSkyraFeedbackCard({
    skyraSlug,
    title,
    description,
    align = "start",
    backgroundColor,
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
            <Box asChild padding="space-16" borderRadius="8">
                <button
                    type="button"
                    ref={buttonRef}
                    onClick={() => setOpenState((prev) => !prev)}
                    aria-expanded={openState}
                    className={`${styles.card} ${cardBackgroundColor}`}
                >
                    {align === "center" ? (
                        <VStack gap="space-2" align="center">
                            <Heading size="small" as="span" align="center">
                                {title}
                            </Heading>
                            <BodyLong as="span" align="center">
                                {description}
                            </BodyLong>
                        </VStack>
                    ) : (
                        <HStack justify="space-between" gap="space-16" wrap={false}>
                            <VStack gap="space-2" align="start">
                                <Heading size="small" as="span" align="start">
                                    {title}
                                </Heading>
                                <BodyLong as="span" align="start">
                                    {description}
                                </BodyLong>
                            </VStack>
                            <ArrowRightIcon aria-hidden="true" fontSize="1.5rem" className="flex-shrink-0" />
                        </HStack>
                    )}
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
