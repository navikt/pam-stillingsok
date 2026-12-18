import { MagnifyingGlassIcon } from "@navikt/aksel-icons";
import { FigureHoliday } from "@navikt/arbeidsplassen-react";
import { BodyLong, Button, Heading, HStack, Show } from "@navikt/ds-react";
import Link from "next/link";
import { track } from "@/app/_common/umami";

export function HomeHero() {
    return (
        <HStack gap="space-80" align="center">
            <div className="flex-3">
                <Heading size="xlarge" level="1" spacing className="jumbo-h1">
                    Alle ledige jobber, <br />
                    samlet på én plass
                </Heading>

                <BodyLong size="large" spacing>
                    Å lete etter jobb skal være enkelt. Fra deltid til direktør, finn jobben som passer for deg.
                </BodyLong>

                <HStack gap="space-16" className="mb-16">
                    <Button
                        variant="primary"
                        as={Link}
                        href="/stillinger"
                        prefetch={false}
                        icon={<MagnifyingGlassIcon aria-hidden="true" />}
                        onClick={() => {
                            track("Klikk - Forside CTA", {
                                location: "hero",
                                href: "/stillinger",
                                ctaLabel: `Søk etter jobber`,
                                ctaId: "sok-etter-jobber",
                            });
                        }}
                    >
                        Søk etter jobber
                    </Button>
                </HStack>
            </div>

            <Show above="lg">
                <FigureHoliday />
            </Show>
        </HStack>
    );
}
