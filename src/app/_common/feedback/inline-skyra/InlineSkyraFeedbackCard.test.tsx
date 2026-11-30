import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InlineSkyraFeedbackCard } from "./InlineSkyraFeedbackCard";

function renderCard(backgroundColor?: string) {
    const backgroundProps = backgroundColor === undefined ? {} : { backgroundColor };

    return render(
        <InlineSkyraFeedbackCard
            skyraSlug="test-slug"
            title="Feedback"
            description="Beskrivelse"
            {...backgroundProps}
        />,
    );
}

function expectBackgroundColor(expectedBackgroundColor: string) {
    const card = screen.getByRole("button", { name: /Feedback/ });
    const backgroundClasses = card.className.split(" ").filter((className) => className.startsWith("bg-brand-"));

    expect(backgroundClasses).toEqual([expectedBackgroundColor]);
}

describe("InlineSkyraFeedbackCard", () => {
    it("uses a supported background color override", () => {
        renderCard("bg-brand-green-subtle");

        expectBackgroundColor("bg-brand-green-subtle");
    });

    it.each(["bg-brand-unknown", "red", ""])("falls back to peach for invalid background %s", (backgroundColor) => {
        renderCard(backgroundColor);

        expectBackgroundColor("bg-brand-peach-subtle");
    });

    it("falls back to peach when no background color is provided", () => {
        renderCard();

        expectBackgroundColor("bg-brand-peach-subtle");
    });
});
