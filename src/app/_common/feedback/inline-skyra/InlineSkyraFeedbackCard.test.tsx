import { EventEmitter } from "node:events";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SkyraApi } from "@/app/_common/skyra/skyraRuntime";
import type { SkyraSurveyEventName } from "@/app/_common/skyra/skyraTypes";
import { InlineSkyraFeedbackCard } from "./InlineSkyraFeedbackCard";

function renderCard(backgroundColor?: string) {
    const backgroundProps = backgroundColor === undefined ? {} : { backgroundColor };

    return render(
        <InlineSkyraFeedbackCard skyraSlug="test-slug" {...backgroundProps}>
            Skyra tilbakemelding
        </InlineSkyraFeedbackCard>,
    );
}

function expectBackgroundColor(expectedBackgroundColor: string) {
    const card = screen.getByRole("button", { name: /Skyra tilbakemelding/ });
    const backgroundClasses = card.className.split(" ").filter((className) => className.startsWith("bg-brand-"));

    expect(backgroundClasses).toEqual([expectedBackgroundColor]);
}

describe("InlineSkyraFeedbackCard", () => {
    it("bruker oppgitt bakgrunnsfarge for card når den er støttet", () => {
        renderCard("bg-brand-green-subtle");

        expectBackgroundColor("bg-brand-green-subtle");
    });

    it.each(["bg-brand-unknown", "red", ""])(
        "faller tilbake til bg-brand-peach-subtle ved ugyldig bakgrunnsfarge %s",
        (backgroundColor) => {
            renderCard(backgroundColor);

            expectBackgroundColor("bg-brand-peach-subtle");
        },
    );
});

describe("InlineSkyraFeedbackCard survey lifecycle", () => {
    const reload = vi.fn();
    const events = new EventEmitter();
    const skyra: SkyraApi = {
        setConsent: vi.fn(),
        reload,
        on: events.on.bind(events),
        off: events.off.bind(events),
    };

    beforeEach(() => {
        vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "Date"] });
        reload.mockClear();
        events.removeAllListeners();
        vi.stubGlobal("skyra", skyra);
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    async function openSurvey(eventName: SkyraSurveyEventName = "surveyRejected") {
        const user = userEvent.setup();
        const { unmount } = renderCard();
        const trigger = screen.getByRole("button", { name: /Skyra tilbakemelding/ });
        await user.click(trigger);

        const survey = document.querySelector("skyra-survey");
        if (!survey) {
            throw new Error("Survey element was not mounted");
        }

        const closeButton = document.createElement("button");
        closeButton.textContent = "Lukk undersøkelsen";
        closeButton.addEventListener("click", () => {
            events.emit(eventName, { slug: "test-slug" });
        });
        survey.append(closeButton);

        act(() => vi.advanceTimersByTime(150));

        return { user, trigger, survey, unmount };
    }

    it.each<SkyraSurveyEventName>(["surveyRejected", "surveyCompleted"])(
        "lukker popup-undersøkelsen og flytter fokus tilbake uten reload når Skyra sender %s",
        async (eventName) => {
            const { user, trigger, survey } = await openSurvey(eventName);

            await user.click(screen.getByRole("button", { name: "Lukk undersøkelsen" }));
            act(() => vi.advanceTimersByTime(3000));

            expect(trigger).toHaveAttribute("aria-expanded", "false");
            expect(trigger).toHaveFocus();
            expect(survey).not.toBeInTheDocument();
            expect(reload).not.toHaveBeenCalled();
        },
    );

    it("lukker popoveren uten reload når Skyra tømmer undersøkelsen uten å sende en hendelse", async () => {
        const { trigger, survey } = await openSurvey();
        expect(trigger).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByRole("button", { name: "Lukk undersøkelsen" })).toBeVisible();

        survey.replaceChildren();
        act(() => vi.advanceTimersByTime(150));

        expect(trigger).toHaveAttribute("aria-expanded", "false");
        expect(survey).not.toBeInTheDocument();

        act(() => vi.advanceTimersByTime(3000));

        expect(reload).not.toHaveBeenCalled();
    });

    it("holder siste kortet åpent inntil Skyra melder at undersøkelsen er avsluttet", async () => {
        const { user, trigger, survey } = await openSurvey("surveyCompleted");
        const thankYou = document.createElement("p");
        thankYou.textContent = "Takk for tilbakemeldingen";
        survey.prepend(thankYou);

        act(() => vi.advanceTimersByTime(3000));

        expect(screen.getByText("Takk for tilbakemeldingen")).toBeVisible();
        expect(trigger).toHaveAttribute("aria-expanded", "true");
        expect(reload).not.toHaveBeenCalled();

        await user.click(screen.getByRole("button", { name: "Lukk undersøkelsen" }));

        expect(trigger).toHaveAttribute("aria-expanded", "false");
    });

    it("fjerner Skyra-abonnementene når popoveren lukkes og når kortet fjernes", async () => {
        const { user, trigger, unmount } = await openSurvey();
        await user.keyboard("{Escape}");
        expect(trigger).toHaveAttribute("aria-expanded", "false");
        expect(events.listenerCount("surveyCompleted")).toBe(0);
        expect(events.listenerCount("surveyRejected")).toBe(0);

        await user.click(trigger);
        expect(events.listenerCount("surveyCompleted")).toBe(1);
        expect(events.listenerCount("surveyRejected")).toBe(1);

        unmount();
        expect(events.listenerCount("surveyCompleted")).toBe(0);
        expect(events.listenerCount("surveyRejected")).toBe(0);
    });

    it("ignorerer fullføringshendelser fra andre undersøkelser", async () => {
        const { trigger } = await openSurvey();

        act(() => events.emit("surveyCompleted", { slug: "another-survey" }));

        expect(trigger).toHaveAttribute("aria-expanded", "true");
        expect(reload).not.toHaveBeenCalled();
    });

    it("abonnerer når Skyra lastes etter at popoveren er åpnet", async () => {
        vi.stubGlobal("skyra", undefined);
        const user = userEvent.setup();
        renderCard();
        const trigger = screen.getByRole("button", { name: /Skyra tilbakemelding/ });
        await user.click(trigger);

        vi.stubGlobal("skyra", skyra);
        act(() => vi.advanceTimersByTime(150));
        act(() => events.emit("surveyCompleted", { slug: "test-slug" }));

        expect(trigger).toHaveAttribute("aria-expanded", "false");
        expect(reload).not.toHaveBeenCalled();
    });

    it("prøver oppstart på nytt én gang og viser feil når undersøkelsen aldri vises", async () => {
        const user = userEvent.setup();
        renderCard();
        await user.click(screen.getByRole("button", { name: /Skyra tilbakemelding/ }));

        act(() => vi.advanceTimersByTime(10_050));

        expect(screen.getByText("Kunne ikke laste undersøkelsen. Prøv igjen senere.")).toBeVisible();
        expect(reload).toHaveBeenCalledTimes(1);
    });
});
