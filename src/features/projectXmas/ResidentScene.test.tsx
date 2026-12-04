import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import PromotedSearchFilters from "@/app/stillinger/(sok)/_components/searchBox/PromotedSearchFilters";
import { ProjectXmasCard } from "./ProjectXmasCard";
import { ProjectXmasProvider } from "./ProjectXmasProvider";

const replace = vi.fn();
const disconnect = vi.fn();
let searchParams = "";
vi.mock("@/app/_common/umami", () => ({ track: vi.fn() }));
vi.mock("next/navigation", () => ({
    useSearchParams: () => new URLSearchParams(searchParams),
    useRouter: () => ({ replace, push: vi.fn() }),
    usePathname: () => "/stillinger",
}));

function Content() {
    return (
        <main>
            <ProjectXmasCard>
                <div data-test-input>
                    <input aria-label="Search" className="search-combobox-input" />
                </div>
                <PromotedSearchFilters />
            </ProjectXmasCard>
        </main>
    );
}

async function renderFixture(enabled = true) {
    const view = render(<Fixture enabled={enabled} />);
    if (enabled) {
        await waitFor(() => expect(view.container.querySelector("[data-resident-scene]")).not.toBeNull());
    }
    return view;
}

function Fixture({ enabled = true }: Readonly<{ enabled?: boolean }>) {
    return (
        <ProjectXmasProvider enabled={enabled} allowPreview={false}>
            <Content />
        </ProjectXmasProvider>
    );
}

// Warm the lazy chunk so the first waitFor does not time out on slow CI runners.
beforeAll(async () => {
    await import("./ResidentScene");
});

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-02T12:00:00Z"));
    searchParams = "";
    replace.mockClear();
    disconnect.mockClear();
    vi.stubGlobal(
        "ResizeObserver",
        class {
            observe() {}
            disconnect = disconnect;
        },
    );
    vi.stubGlobal("matchMedia", (query: string) => ({
        matches: query === "(min-width: 1024px)",
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    }));
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(1280);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
        if (this.classList.contains("search-container")) {
            return new DOMRect(200, 300, 800, 240);
        }
        if (this.matches("input, [data-test-input]")) {
            return new DOMRect(232, 380, 736, 48);
        }
        if (this.matches("[role='dialog']")) {
            return new DOMRect(200, 300, 800, 240);
        }
        if (this.matches("[data-test-obstacle]")) {
            return new DOMRect(800, 180, 200, 120);
        }
        if (this.matches("[data-xmas-stack]")) {
            return new DOMRect(
                200 + Number.parseFloat(this.style.getPropertyValue("--xmas-stack-x") || "0"),
                300 + Number.parseFloat(this.style.getPropertyValue("--xmas-stack-y") || "0"),
                224,
                112,
            );
        }
        if (this.tagName === "BUTTON") {
            const second = this.textContent?.includes("Superrask") ?? false;
            const stack = this.closest("[data-xmas-stack]")?.getBoundingClientRect();
            return stack
                ? new DOMRect(stack.left + (second ? 24 : 0), stack.top + (second ? 72 : 0), second ? 200 : 147, 40)
                : new DOMRect(232, 448, 147, 40);
        }
        return new DOMRect();
    });
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("resident scenes and real filters", () => {
    it("keeps the ordinary shortcut and its focus while extra day-2 copies appear and disappear", async () => {
        const view = await renderFixture();
        const [ordinary, copy] = screen.getAllByRole("button", { name: "Legg til filteret Julejobb" });
        const stack = view.container.querySelector("[data-xmas-stack]");
        expect(stack).toHaveAttribute("data-visible", "true");
        expect(stack).toContainElement(copy);
        expect(stack).not.toContainElement(ordinary);
        expect(ordinary.getBoundingClientRect().top).toBe(448);
        act(() => ordinary.focus());
        fireEvent(window, new Event("resize"));
        act(() => {
            vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
            document.dispatchEvent(new Event("visibilitychange"));
        });
        expect(screen.getByRole("button", { name: "Legg til filteret Julejobb" })).toBe(ordinary);
        expect(ordinary).toHaveFocus();
        expect(view.container.querySelector("[data-xmas-stack]")).toBeNull();
        expect(screen.queryByRole("button", { name: "Legg til filteret Superrask søknad" })).toBeNull();
        view.unmount();
        expect(disconnect).toHaveBeenCalled();
    });

    it("uses the existing handler and selected state for the extra Superrask copy", async () => {
        searchParams = "county=03";
        const user = userEvent.setup();
        const view = await renderFixture();
        const button = screen.getByRole("button", { name: "Legg til filteret Superrask søknad" });
        expect(button.closest('[aria-hidden="true"]')).toBeNull();
        act(() => button.focus());
        await user.keyboard("{Enter}");
        expect(new URL(replace.mock.calls[0][0], "http://localhost").searchParams.get("hasSuperraskSoknad")).toBe(
            "true",
        );
        expect(new URL(replace.mock.calls[0][0], "http://localhost").searchParams.get("county")).toBe("03");
        expect(screen.getByRole("textbox", { name: "Search" })).toHaveFocus();
        searchParams = "hasSuperraskSoknad=true";
        view.rerender(<Fixture />);
        expect(screen.queryByRole("button", { name: "Legg til filteret Superrask søknad" })).toBeNull();
        expect(screen.getAllByRole("button", { name: "Legg til filteret Julejobb" })).toHaveLength(2);
        expect(view.container.querySelector("[data-project-xmas] a, [data-project-xmas] button")).toBeNull();
        view.unmount();
    });

    it("preserves the original selected-Julejobb behavior without suppressing the Superrask scene copy", async () => {
        const user = userEvent.setup();
        const view = await renderFixture();
        const [, copy] = screen.getAllByRole("button", { name: "Legg til filteret Julejobb" });
        act(() => copy.focus());
        await user.keyboard(" ");
        expect(new URL(replace.mock.calls[0][0], "http://localhost").searchParams.get("isXmasJob")).toBe("true");
        searchParams = "isXmasJob=true";
        view.rerender(<Fixture />);
        expect(screen.queryByRole("button", { name: "Legg til filteret Julejobb" })).toBeNull();
        expect(screen.getByRole("button", { name: "Legg til filteret Superrask søknad" })).toBeInTheDocument();
        expect(screen.getByRole("textbox", { name: "Search" })).toHaveFocus();
    });

    it.each([1, 3, 15, 23])("has no Superrask shortcut or stacked copies on day %i", async (day) => {
        vi.setSystemTime(new Date(`2026-12-${String(day).padStart(2, "0")}T12:00:00Z`));
        const view = await renderFixture();
        expect(screen.getAllByRole("button", { name: "Legg til filteret Julejobb" })).toHaveLength(1);
        expect(screen.queryByRole("button", { name: "Legg til filteret Superrask søknad" })).toBeNull();
        expect(view.container.querySelector("[data-xmas-stack]")).toBeNull();
    });

    it("only keeps the ordinary Julejobb shortcut with the feature disabled", async () => {
        const view = await renderFixture(false);
        expect(screen.getAllByRole("button", { name: "Legg til filteret Julejobb" })).toHaveLength(1);
        expect(screen.queryByRole("button", { name: "Legg til filteret Superrask søknad" })).toBeNull();
        expect(view.container.querySelector("[data-xmas-stack]")).toBeNull();
    });

    it.each(["main", "header"])(
        "moves the figure clear of %s content without registered application refs",
        async (region) => {
            vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
            const view = await renderFixture();
            const figure = view.container.querySelector('[data-resident-piece="figure"]');
            const obstacle = document.createElement("h2");
            obstacle.dataset.testObstacle = "true";
            obstacle.textContent = "Protected heading";
            const header = document.createElement("header");
            act(() => {
                if (region === "header") {
                    header.append(obstacle);
                    document.body.prepend(header);
                } else {
                    view.container.querySelector("main")?.prepend(obstacle);
                }
            });
            await waitFor(() => {
                expect(figure).toHaveAttribute("data-visible", "true");
                const left = 200 + Number.parseFloat((figure as HTMLElement).style.getPropertyValue("--resident-x"));
                expect(left + 144).toBeLessThanOrEqual(792);
            });
            act(() => {
                obstacle.remove();
                header.remove();
            });
            await waitFor(() => expect((figure as HTMLElement).style.getPropertyValue("--resident-x")).toBe("632px"));
            expect(figure).toHaveAttribute("data-visible", "true");
            expect(screen.getByRole("textbox", { name: "Search" })).toBeInTheDocument();
        },
    );
});
