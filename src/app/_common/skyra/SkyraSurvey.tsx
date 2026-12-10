"use client";

import { BodyShort, Button, Loader, Popover } from "@navikt/ds-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSkyra } from "@/app/_common/hooks/useSkyra";

type SkyraSurveyProps = {
    buttonText: string;
    buttonVariant?: "primary" | "secondary" | "tertiary";
    buttonSize?: "medium" | "small";
    skyraSlug: string;
    asLink?: boolean;
};

export default function SkyraSurvey({
    buttonText,
    skyraSlug,
    buttonVariant = "tertiary",
    buttonSize = "medium",
    asLink = false,
}: SkyraSurveyProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const skyraSurveyRef = useRef<HTMLElement>(null);
    const popoverContentRef = useRef<HTMLDivElement>(null);
    const [openState, setOpenState] = useState<boolean>(false);

    const status = useSkyra({
        skyraSurveyRef,
        openState,
        setOpenState,
    });

    const isLoading = status === "loading";
    const isError = status === "error";

    const anchorEl = buttonRef.current ?? undefined;

    const wasOpenRef = useRef(false);

    // Flytter automatisk tastaturfokus inn i popoveren, og gjenoppretter det hvis undersøkelsen lukker seg selv
    useEffect(() => {
        if (openState) {
            if (popoverContentRef.current) {
                popoverContentRef.current.focus({ preventScroll: true });
            }
        } else if (wasOpenRef.current) {
            if (document.activeElement === document.body || !document.activeElement) {
                buttonRef.current?.focus({ preventScroll: true });
            }
        }
        wasOpenRef.current = openState;
    }, [openState]);

    return (
        <>
            <Button
                ref={buttonRef}
                onClick={() => setOpenState((prev) => !prev)}
                aria-expanded={openState}
                variant={buttonVariant}
                size={buttonSize}
                className={asLink ? "skyra-link-button" : undefined}
            >
                {asLink ? <span className="skyra-link-text">{buttonText}</span> : buttonText}
            </Button>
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
                            style={{ outline: "none" }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.stopPropagation();
                                }
                            }}
                        >
                            {isLoading && <Loader title="Laster undersøkelsen" />}
                            {isError && (
                                <BodyShort size="small">Kunne ikke laste undersøkelsen. Prøv igjen senere.</BodyShort>
                            )}
                            <skyra-survey ref={skyraSurveyRef} slug={skyraSlug} />
                        </Popover.Content>
                    </Popover>,
                    document.body,
                )}
        </>
    );
}
