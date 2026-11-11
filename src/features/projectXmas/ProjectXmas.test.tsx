import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SearchCombobox from "@/app/stillinger/(sok)/_components/searchBox/SearchCombobox";
import { PREFERENCE_KEY } from "./config";
import { ProjectXmasCard } from "./ProjectXmasCard";
import { ProjectXmasProvider } from "./ProjectXmasProvider";
import { ProjectXmasSettings } from "./ProjectXmasSettings";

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
                <ProjectXmasSettings />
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

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-01T12:00:00Z"));
    vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
    );
    sessionStorage.clear();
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

    it("toggles the setting with Space without moving focus and preserves the opt-out on remount", async () => {
        const user = userEvent.setup();
        const view = render(<Calendar />);
        const toggle = screen.getByRole("checkbox", { name: "Vis julepynt" });
        expect(toggle).toBeChecked();
        toggle.focus();
        await user.keyboard(" ");
        expect(toggle).not.toBeChecked();
        expect(toggle).toHaveFocus();
        expect(view.container.querySelector("[data-project-xmas]")).toBeNull();
        expect(sessionStorage.getItem(PREFERENCE_KEY)).toBe("true");
        view.unmount();
        const remounted = render(<Calendar />);
        expect(screen.getByRole("checkbox", { name: "Vis julepynt" })).not.toBeChecked();
        expect(remounted.container.querySelector("[data-project-xmas]")).toBeNull();
        await user.click(screen.getByRole("checkbox", { name: "Vis julepynt" }));
        expect(remounted.container.querySelector("[data-project-xmas]")).toBeInTheDocument();
    });

    it("loads neither decorations nor settings with the feature flag off", () => {
        const { container } = render(<Calendar enabled={false} />);
        expect(container.querySelector("[data-project-xmas]")).toBeNull();
        expect(screen.queryByRole("checkbox", { name: "Vis julepynt" })).not.toBeInTheDocument();
        expect(screen.getByRole("combobox", { name: "Sted, yrke eller søkeord" })).toBeInTheDocument();
    });

    it("keeps the opt-out in memory when writing to storage fails", async () => {
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new Error("Storage disabled");
        });
        const user = userEvent.setup();
        const view = render(<Calendar />);
        await user.click(screen.getByRole("checkbox", { name: "Vis julepynt" }));
        view.rerender(<Calendar />);
        expect(screen.getByRole("checkbox", { name: "Vis julepynt" })).not.toBeChecked();
        expect(view.container.querySelector("[data-project-xmas]")).toBeNull();
    });

    it("hides the calendar after the campaign when the tab becomes visible", () => {
        const { container } = render(<Calendar />);
        expect(container.querySelector("[data-project-xmas]")).toBeInTheDocument();
        act(() => {
            vi.setSystemTime(new Date("2026-12-24T23:00:00Z"));
            document.dispatchEvent(new Event("visibilitychange"));
        });
        expect(container.querySelector("[data-project-xmas]")).toBeNull();
    });

    it("selects the next Oslo day without changing focus in search", () => {
        const { container } = render(<Calendar />);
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
