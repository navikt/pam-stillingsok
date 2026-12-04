import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import SearchCombobox from "@/app/stillinger/(sok)/_components/searchBox/SearchCombobox";
import { ProjectXmasCard } from "./ProjectXmasCard";
import { ProjectXmasProvider } from "./ProjectXmasProvider";

const replace = vi.fn();
vi.mock("@/app/_common/umami", () => ({ track: vi.fn() }));
vi.mock("next/navigation", () => ({
    useSearchParams: () => new URLSearchParams(),
    useRouter: () => ({ replace, push: vi.fn() }),
    usePathname: () => "/stillinger",
}));

function SearchContent() {
    return (
        <>
            <header />
            <main>
                <ProjectXmasCard>
                    <SearchCombobox options={[]} />
                </ProjectXmasCard>
            </main>
        </>
    );
}

function Calendar({ enabled = true }: { enabled?: boolean }) {
    return (
        <ProjectXmasProvider enabled={enabled} allowPreview={false}>
            <SearchContent />
        </ProjectXmasProvider>
    );
}

// Warm the lazy chunk so the first waitFor does not time out on slow CI runners.
beforeAll(async () => {
    await import("./ResidentScene");
});

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-01T12:00:00Z"));
    vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
    );
    replace.mockClear();
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("the calendar in the existing search", () => {
    it.each([1, 6, 15, 23])("keeps day %i decoration owned by the search card", async (day) => {
        vi.setSystemTime(new Date(`2026-12-${String(day).padStart(2, "0")}T12:00:00Z`));
        vi.stubGlobal(
            "matchMedia",
            vi.fn((query: string) => ({
                matches: query === "(min-width: 1024px)",
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            })),
        );
        const { container } = render(<Calendar />);
        await waitFor(() => {
            const decoration = container.querySelector("[data-project-xmas]");
            expect(decoration).toHaveAttribute("data-project-xmas", String(day));
            expect(decoration?.parentElement).toHaveClass("search-container");
        });
    });

    it.each([1, 6, 13, 24])("keeps keyboard search unchanged with day %i enabled", async (day) => {
        vi.setSystemTime(new Date(`2026-12-${String(day).padStart(2, "0")}T12:00:00Z`));
        const user = userEvent.setup();
        const { container } = render(<Calendar />);
        const input = screen.getByRole("combobox", { name: "Sted, yrke eller søkeord" });
        await user.tab();
        expect(input).toHaveFocus();
        await user.keyboard("utvikler{Enter}");
        await waitFor(() => expect(replace).toHaveBeenCalled());
        const url = new URL(replace.mock.calls[0][0], "http://localhost");
        expect(url.pathname).toBe("/stillinger");
        expect(url.searchParams.getAll("q")).toEqual(["utvikler"]);
        expect(input).toHaveFocus();

        const decoration = container.querySelector("[data-project-xmas]");
        expect(decoration).toHaveAttribute("aria-hidden", "true");
        expect(decoration?.querySelector("a, button, input, [tabindex]")).toBeNull();
        expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("loads no decorations with the feature flag off", () => {
        const { container } = render(<Calendar enabled={false} />);
        expect(container.querySelector("[data-project-xmas]")).toBeNull();
        expect(screen.getByRole("combobox", { name: "Sted, yrke eller søkeord" })).toBeInTheDocument();
    });

    it("hides the calendar after the campaign when the tab becomes visible", async () => {
        const { container } = render(<Calendar />);
        await waitFor(() => expect(container.querySelector("[data-project-xmas]")).toBeInTheDocument());
        act(() => {
            vi.setSystemTime(new Date("2026-12-24T23:00:00Z"));
            document.dispatchEvent(new Event("visibilitychange"));
        });
        expect(container.querySelector("[data-project-xmas]")).toBeNull();
    });

    it("selects the next Oslo day without changing focus in search", async () => {
        const { container } = render(<Calendar />);
        await waitFor(() => expect(container.querySelector("[data-project-xmas]")).toBeInTheDocument());
        const input = screen.getByRole("combobox", { name: "Sted, yrke eller søkeord" });
        act(() => input.focus());
        act(() => {
            vi.setSystemTime(new Date("2026-12-01T23:00:00Z"));
            document.dispatchEvent(new Event("visibilitychange"));
        });
        expect(container.querySelector("[data-project-xmas]")).toHaveAttribute("data-project-xmas", "2");
        expect(input).toHaveFocus();
    });
});
