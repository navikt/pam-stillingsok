import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Article, ArticleQuiz } from "@/features/ung/enklere-vei-til-jobb/domain/article";
import type { OnboardingModule, Selection } from "@/features/ung/enklere-vei-til-jobb/domain/onboarding";
import type { OnboardingResult } from "@/features/ung/enklere-vei-til-jobb/domain/results";
import { mockSharedContentSource } from "@/features/ung/enklere-vei-til-jobb/server/mock/mockSharedContentSource.server";
import {
    ABOUT_SERVICE_ARTICLE_ID,
    getJobQuizArticleId,
} from "@/features/ung/enklere-vei-til-jobb/server/onboardingConfig.server";
import {
    loadArticlePage,
    loadResultsPage,
    loadStartPage,
    type ResultsContentLoadResult,
} from "@/features/ung/enklere-vei-til-jobb/server/onboardingPageLoaders.server";
import { sanitizeSharedContentHtml } from "@/features/ung/enklere-vei-til-jobb/server/sanitizeSharedContentHtml.server";
import type { SharedContentResult } from "@/features/ung/enklere-vei-til-jobb/server/sharedContentResult";
import {
    getSharedContentSource,
    type SharedContentSource,
} from "@/features/ung/enklere-vei-til-jobb/server/sharedContentSource.server";

vi.mock("@/features/ung/enklere-vei-til-jobb/server/onboardingConfig.server", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/features/ung/enklere-vei-til-jobb/server/onboardingConfig.server")>()),
    getJobQuizArticleId: vi.fn(),
}));

vi.mock("@/features/ung/enklere-vei-til-jobb/server/sharedContentSource.server", () => ({
    getSharedContentSource: vi.fn(),
}));

const moduleFixture = {
    id: "test-module",
    title: "Test",
    intro: "Intro",
    resultTitle: "Resultater",
    resultIntro: "Resultatintro",
    steps: [
        {
            id: "step",
            title: "Step",
            questions: [
                {
                    id: "age",
                    title: "Alder",
                    controlType: "radios",
                    required: true,
                    dimension: "age",
                    multiple: false,
                    options: [
                        { id: "11111111-1111-4111-8111-111111111111", label: "Ung" },
                        { id: "22222222-2222-4222-8222-222222222222", label: "Voksen" },
                    ],
                },
                {
                    id: "experience",
                    title: "Erfaring",
                    controlType: "radios",
                    required: false,
                    dimension: "experience",
                    multiple: true,
                    options: [
                        { id: "33333333-3333-4333-8333-333333333333", label: "Litt" },
                        { id: "44444444-4444-4444-8444-444444444444", label: "Mye" },
                    ],
                },
            ],
        },
    ],
} satisfies OnboardingModule;
const resultFixture = { title: "Resultater", intro: "Intro", sections: [] } satisfies OnboardingResult;
const articleFixture = {
    id: "55555555-5555-4555-8555-555555555555",
    title: "Artikkel",
    intro: "",
    blocks: [],
    webformId: "test-webform",
} satisfies Article;

function createSource(
    moduleResult: SharedContentResult<OnboardingModule> = { ok: true, data: moduleFixture },
    resultsResult: SharedContentResult<OnboardingResult> = { ok: true, data: resultFixture },
    articleResult: SharedContentResult<Article> = { ok: true, data: articleFixture },
    articleQuizResult: SharedContentResult<ArticleQuiz> = {
        ok: false,
        error: { type: "not-found", message: "Article quiz unavailable" },
    },
    articleAvailabilityResult: SharedContentResult<boolean> = { ok: true, data: true },
) {
    const getOnboardingModule = vi.fn<SharedContentSource["getOnboardingModule"]>().mockResolvedValue(moduleResult);
    const getResults = vi.fn<SharedContentSource["getResults"]>().mockResolvedValue(resultsResult);
    const isArticlePublished = vi
        .fn<SharedContentSource["isArticlePublished"]>()
        .mockResolvedValue(articleAvailabilityResult);
    const getArticle = vi.fn<SharedContentSource["getArticle"]>().mockResolvedValue(articleResult);
    const getArticleQuiz = vi.fn<SharedContentSource["getArticleQuiz"]>().mockResolvedValue(articleQuizResult);
    const source: SharedContentSource = {
        getOnboardingModule,
        getResults,
        isArticlePublished,
        getArticle,
        getArticleQuiz,
    };
    return {
        source,
        getOnboardingModule,
        getResults,
        isArticlePublished,
        getArticle,
        getArticleQuiz,
    };
}

function useSource(source: SharedContentSource): void {
    useSourceResult({ ok: true, data: source });
}

function useSourceResult(result: SharedContentResult<SharedContentSource>): void {
    vi.mocked(getSharedContentSource).mockReturnValue(result);
}

async function articleQuizSuccessFixture(): Promise<Extract<SharedContentResult<ArticleQuiz>, { ok: true }>> {
    const result = await mockSharedContentSource.getArticleQuiz("test-webform");
    if (!result.ok) {
        throw new Error("Expected the mock Shared Content source to provide an article quiz");
    }
    return result;
}

describe("onboarding page loaders", () => {
    beforeEach(() => {
        vi.resetAllMocks();
        vi.mocked(getJobQuizArticleId).mockReturnValue({
            ok: true,
            data: "e8cbb6a9-8db5-487b-8738-02245a1e9a30",
        });
    });

    describe("loadArticlePage", () => {
        it("returns not-found for an invalid UUID", async () => {
            await expect(loadArticlePage({ id: "not-a-uuid", query: new URLSearchParams() })).resolves.toEqual({
                type: "not-found",
            });
            expect(getSharedContentSource).not.toHaveBeenCalled();
        });

        it("returns a source error with its error type", async () => {
            useSourceResult({
                ok: false,
                error: { type: "configuration", message: "Not configured" },
            });

            await expect(loadArticlePage({ id: articleFixture.id, query: new URLSearchParams() })).resolves.toEqual({
                type: "source-error",
                errorType: "configuration",
                backHref: "/ung/enklere-vei-til-jobb",
            });
        });

        it("does not load the module for an empty query and uses the start href", async () => {
            const { source, getOnboardingModule, getArticle } = createSource();
            useSource(source);

            await expect(
                loadArticlePage({ id: articleFixture.id, query: new URLSearchParams() }),
            ).resolves.toMatchObject({
                type: "success",
                article: articleFixture,
                backHref: "/ung/enklere-vei-til-jobb",
            });
            expect(getOnboardingModule).not.toHaveBeenCalled();
            expect(getArticle).toHaveBeenCalledWith(articleFixture.id);
        });

        it("ignores tracking parameters when loading an article directly", async () => {
            const { source, getOnboardingModule, getArticle } = createSource();
            useSource(source);

            await expect(
                loadArticlePage({
                    id: articleFixture.id,
                    query: new URLSearchParams({ fbclid: "a".repeat(200) }),
                }),
            ).resolves.toMatchObject({
                type: "success",
                backHref: "/ung/enklere-vei-til-jobb",
            });
            expect(getOnboardingModule).not.toHaveBeenCalled();
            expect(getArticle).toHaveBeenCalledWith(articleFixture.id);
        });

        it("loads and validates the module before fetching an article for a valid query", async () => {
            const { source, getOnboardingModule, getArticle } = createSource();
            useSource(source);
            const query = new URLSearchParams("age=age%3A22222222-2222-4222-8222-222222222222");

            await expect(loadArticlePage({ id: articleFixture.id, query })).resolves.toMatchObject({
                type: "success",
                backHref: "/ung/enklere-vei-til-jobb/resultat?age=age%3A22222222-2222-4222-8222-222222222222",
            });
            expect(getOnboardingModule).toHaveBeenCalledTimes(1);
            expect(getArticle).toHaveBeenCalledTimes(1);
            expect(getOnboardingModule.mock.invocationCallOrder[0]).toBeLessThan(
                getArticle.mock.invocationCallOrder[0],
            );
        });

        it("returns a module error before fetching the article", async () => {
            const { source, getArticle } = createSource({
                ok: false,
                error: { type: "network", message: "Module unavailable" },
            });
            useSource(source);

            await expect(
                loadArticlePage({ id: articleFixture.id, query: new URLSearchParams("age=value") }),
            ).resolves.toEqual({
                type: "module-error",
                errorType: "network",
                backHref: "/ung/enklere-vei-til-jobb",
            });
            expect(getArticle).not.toHaveBeenCalled();
        });

        it("returns invalid-selection before fetching the article", async () => {
            const { source, getArticle } = createSource();
            useSource(source);

            await expect(
                loadArticlePage({ id: articleFixture.id, query: new URLSearchParams("age=invalid") }),
            ).resolves.toMatchObject({
                type: "invalid-selection",
                reason: "malformed-value",
                backHref: "/ung/enklere-vei-til-jobb",
            });
            expect(getArticle).not.toHaveBeenCalled();
        });

        it("returns not-found for a missing article", async () => {
            const { source } = createSource(undefined, undefined, {
                ok: false,
                error: { type: "not-found", message: "Article unavailable" },
            });
            useSource(source);

            await expect(loadArticlePage({ id: articleFixture.id, query: new URLSearchParams() })).resolves.toEqual({
                type: "not-found",
            });
        });

        it("returns a typed error for other article failures", async () => {
            const { source } = createSource(undefined, undefined, {
                ok: false,
                error: { type: "network", message: "Article unavailable" },
            });
            useSource(source);

            await expect(loadArticlePage({ id: articleFixture.id, query: new URLSearchParams() })).resolves.toEqual({
                type: "article-error",
                errorType: "network",
                backHref: "/ung/enklere-vei-til-jobb",
            });
        });

        it("returns success without a quiz when the article has no webform", async () => {
            const articleWithoutQuiz = {
                id: articleFixture.id,
                title: "Artikkel",
                intro: "",
                blocks: [],
            } satisfies Article;
            const { source, getArticleQuiz } = createSource(undefined, undefined, {
                ok: true,
                data: articleWithoutQuiz,
            });
            useSource(source);

            await expect(loadArticlePage({ id: articleFixture.id, query: new URLSearchParams() })).resolves.toEqual({
                type: "success",
                article: articleWithoutQuiz,
                backHref: "/ung/enklere-vei-til-jobb",
                quiz: { type: "absent" },
            });
            expect(getArticleQuiz).not.toHaveBeenCalled();
        });

        it("returns a successful article quiz", async () => {
            const quizResult = await articleQuizSuccessFixture();
            const { source } = createSource(undefined, undefined, undefined, quizResult);
            useSource(source);

            await expect(loadArticlePage({ id: articleFixture.id, query: new URLSearchParams() })).resolves.toEqual({
                type: "success",
                article: articleFixture,
                backHref: "/ung/enklere-vei-til-jobb",
                quiz: { type: "success", quiz: quizResult.data },
            });
        });

        it("keeps an article quiz failure non-fatal and exposes its error type", async () => {
            const { source } = createSource(undefined, undefined, undefined, {
                ok: false,
                error: { type: "network", message: "Quiz unavailable" },
            });
            useSource(source);

            await expect(loadArticlePage({ id: articleFixture.id, query: new URLSearchParams() })).resolves.toEqual({
                type: "success",
                article: articleFixture,
                backHref: "/ung/enklere-vei-til-jobb",
                quiz: { type: "error", errorType: "network" },
            });
        });

        it("keeps the selection on links to other articles so the back link returns to the results", async () => {
            const linkedId = "66666666-6666-4666-8666-666666666666";
            const html = sanitizeSharedContentHtml(
                `<p><a href="https://arbeidsplassen.nav.no/ung/enklere-vei-til-jobb/${linkedId}">prod</a>` +
                    `<a href="/ung/enklere-vei-til-jobb/${linkedId}#seksjon">relativ</a>` +
                    `<a href="https://www.nav.no/ung/enklere-vei-til-jobb/${linkedId}">ekstern</a>` +
                    `<a href="/ung/enklere-vei-til-jobb/resultat">resultat</a></p>`,
            );
            const { source } = createSource(
                undefined,
                undefined,
                { ok: true, data: { ...articleFixture, blocks: [{ id: "tekst", type: "rich-text", html }] } },
                {
                    ok: true,
                    data: {
                        sections: [
                            {
                                id: "seksjon",
                                questions: [
                                    {
                                        id: "spm",
                                        statement: "Spørsmål",
                                        options: [{ id: "svar", label: "Svar", isCorrect: true, feedbackHtml: html }],
                                    },
                                ],
                            },
                        ],
                    },
                },
            );
            useSource(source);
            const query = new URLSearchParams("age=age%3A22222222-2222-4222-8222-222222222222");

            const result = await loadArticlePage({ id: articleFixture.id, query });

            const expectedHtml =
                `<p><a href="/ung/enklere-vei-til-jobb/${linkedId}?${query}">prod</a>` +
                `<a href="/ung/enklere-vei-til-jobb/${linkedId}?${query}#seksjon">relativ</a>` +
                `<a href="https://www.nav.no/ung/enklere-vei-til-jobb/${linkedId}">ekstern</a>` +
                `<a href="/ung/enklere-vei-til-jobb/resultat">resultat</a></p>`;
            expect(result).toMatchObject({
                type: "success",
                article: { blocks: [{ html: expectedHtml }] },
                quiz: {
                    quiz: { sections: [{ questions: [{ options: [{ feedbackHtml: expectedHtml }] }] }] },
                },
            });
        });
    });

    describe("loadStartPage", () => {
        it("returns a source error with its error type", async () => {
            useSourceResult({
                ok: false,
                error: { type: "configuration", message: "Not configured" },
            });

            await expect(loadStartPage()).resolves.toEqual({ type: "source-error", errorType: "configuration" });
        });

        it("returns a module error with its error type", async () => {
            const { source } = createSource({
                ok: false,
                error: { type: "not-found", message: "Module unavailable" },
            });
            useSource(source);

            await expect(loadStartPage()).resolves.toEqual({ type: "module-error", errorType: "not-found" });
        });

        it("returns the loaded module on success", async () => {
            const { source } = createSource();
            useSource(source);

            await expect(loadStartPage()).resolves.toEqual({ type: "success", module: moduleFixture });
        });
    });

    describe("loadResultsPage", () => {
        it.each([{ remainingIds: ["article-first", "article-last"] }, { remainingIds: [] }])(
            "excludes dedicated cards and empty sections with $remainingIds remaining",
            async ({ remainingIds }) => {
                const quizId = "e8cbb6a9-8db5-487b-8738-02245a1e9a30";
                const content = [
                    ...remainingIds.slice(0, 1),
                    quizId,
                    ABOUT_SERVICE_ARTICLE_ID,
                    ...remainingIds.slice(1),
                ].map((id) => ({
                    id,
                    type: "article" as const,
                    title: "En tittel som kan endres i Drupal",
                    description: "",
                    href: `/ung/enklere-vei-til-jobb/${id}`,
                }));
                const { source } = createSource(undefined, {
                    ok: true,
                    data: {
                        ...resultFixture,
                        sections: [{ id: "articles", title: "Artikler", content }],
                    },
                });
                useSource(source);

                await expect(loadResultsPage(new URLSearchParams())).resolves.toMatchObject({
                    type: "success",
                    aboutServiceHref: expect.stringContaining(ABOUT_SERVICE_ARTICLE_ID),
                });
                await expect(loadResultsContent(new URLSearchParams())).resolves.toMatchObject({
                    type: "success",
                    result: {
                        sections:
                            remainingIds.length > 0
                                ? [
                                      {
                                          id: "articles",
                                          content: content.filter((article) => remainingIds.includes(article.id)),
                                      },
                                  ]
                                : [],
                    },
                    jobQuizArticle: { type: "available", href: expect.stringContaining(quizId) },
                });
            },
        );

        it("returns a source error", async () => {
            useSourceResult({
                ok: false,
                error: { type: "configuration", message: "Not configured" },
            });

            await expect(loadResultsPage(new URLSearchParams())).resolves.toEqual({
                type: "source-error",
                errorType: "configuration",
            });
        });

        it("returns a module error", async () => {
            const { source } = createSource({
                ok: false,
                error: { type: "not-found", message: "Module unavailable" },
            });
            useSource(source);

            await expect(loadResultsPage(new URLSearchParams())).resolves.toEqual({
                type: "module-error",
                errorType: "not-found",
            });
        });

        it("returns defaults for an empty query and reuses the same source for results", async () => {
            const { source, getOnboardingModule, getResults } = createSource();
            useSource(source);

            const page = await loadResultsPage(new URLSearchParams());
            expect(page).toEqual({
                type: "success",
                module: moduleFixture,
                selection: {
                    age: { dimension: "age", optionIds: ["11111111-1111-4111-8111-111111111111"] },
                },
                content: expect.any(Promise),
                aboutServiceHref:
                    "/ung/enklere-vei-til-jobb/3cae8466-c629-4d57-9b56-7addb82248f2?age=age%3A11111111-1111-4111-8111-111111111111",
            });
            await expect(page.type === "success" ? page.content : undefined).resolves.toEqual({
                type: "success",
                result: resultFixture,
                jobQuizArticle: {
                    type: "available",
                    href: "/ung/enklere-vei-til-jobb/e8cbb6a9-8db5-487b-8738-02245a1e9a30?age=age%3A11111111-1111-4111-8111-111111111111",
                },
            });
            expect(getSharedContentSource).toHaveBeenCalledTimes(1);
            expect(getOnboardingModule).toHaveBeenCalledTimes(1);
            expect(getResults).toHaveBeenCalledWith({
                age: { dimension: "age", optionIds: ["11111111-1111-4111-8111-111111111111"] },
            });
        });

        it("returns an invalid-selection outcome for malformed values", async () => {
            const { source, getResults } = createSource();
            useSource(source);

            await expect(loadResultsPage(new URLSearchParams("age=invalid"))).resolves.toMatchObject({
                type: "invalid-selection",
                reason: "malformed-value",
            });
            expect(getResults).not.toHaveBeenCalled();
        });

        it("decodes valid single- and multiple-choice selections", async () => {
            const { source, getResults } = createSource();
            useSource(source);
            const selection: Selection = {
                age: { dimension: "age", optionIds: ["22222222-2222-4222-8222-222222222222"] },
                experience: {
                    dimension: "experience",
                    optionIds: ["33333333-3333-4333-8333-333333333333", "44444444-4444-4444-8444-444444444444"],
                },
            };
            const query = new URLSearchParams();
            query.append("age", "age:22222222-2222-4222-8222-222222222222");
            query.append("experience", "experience:33333333-3333-4333-8333-333333333333");
            query.append("experience", "experience:44444444-4444-4444-8444-444444444444");

            await expect(loadResultsPage(query)).resolves.toMatchObject({ type: "success", selection });
            await expect(loadResultsContent(query)).resolves.toMatchObject({
                type: "success",
                jobQuizArticle: {
                    type: "available",
                    href: "/ung/enklere-vei-til-jobb/e8cbb6a9-8db5-487b-8738-02245a1e9a30?age=age%3A22222222-2222-4222-8222-222222222222&experience=experience%3A33333333-3333-4333-8333-333333333333&experience=experience%3A44444444-4444-4444-8444-444444444444",
                },
            });
            expect(getResults).toHaveBeenCalledWith(selection);
        });

        it("utelater jobbquizlenka når artikkelen ikke er publisert", async () => {
            const { source } = createSource(undefined, undefined, undefined, undefined, {
                ok: true,
                data: false,
            });
            useSource(source);

            await expect(loadResultsContent(new URLSearchParams())).resolves.toMatchObject({
                type: "success",
                jobQuizArticle: { type: "unavailable" },
            });
        });

        it("utelater jobbquizlenka når UUID-en ikke er konfigurert", async () => {
            vi.mocked(getJobQuizArticleId).mockReturnValue({ ok: true, data: undefined });
            const { source, isArticlePublished } = createSource();
            useSource(source);

            await expect(loadResultsContent(new URLSearchParams())).resolves.toMatchObject({
                type: "success",
                jobQuizArticle: { type: "unavailable" },
            });
            expect(isArticlePublished).not.toHaveBeenCalled();
        });

        it("beholder resultatsida ved ugyldig UUID-konfigurasjon", async () => {
            vi.mocked(getJobQuizArticleId).mockReturnValue({
                ok: false,
                error: { type: "configuration", message: "Invalid quiz article ID" },
            });
            const { source, isArticlePublished } = createSource();
            useSource(source);

            await expect(loadResultsContent(new URLSearchParams())).resolves.toMatchObject({
                type: "success",
                jobQuizArticle: { type: "error", errorType: "configuration" },
            });
            expect(isArticlePublished).not.toHaveBeenCalled();
        });

        it("beholder resultatsida ved feil i tilgjengelighetssjekken", async () => {
            const { source } = createSource(undefined, undefined, undefined, undefined, {
                ok: false,
                error: { type: "network", message: "Availability unavailable" },
            });
            useSource(source);

            await expect(loadResultsContent(new URLSearchParams())).resolves.toMatchObject({
                type: "success",
                jobQuizArticle: { type: "error", errorType: "network" },
            });
        });

        it("rejects values with a dimension that does not match their question", async () => {
            const { source } = createSource();
            useSource(source);

            await expect(
                loadResultsPage(new URLSearchParams("age=experience%3A33333333-3333-4333-8333-333333333333")),
            ).resolves.toMatchObject({ type: "invalid-selection", reason: "malformed-value" });
        });

        it("returns the page before results and job quiz availability have loaded", async () => {
            const { source, getResults, isArticlePublished } = createSource();
            let resolveResults: (result: Awaited<ReturnType<SharedContentSource["getResults"]>>) => void = () => {};
            let resolvePublished: (result: Awaited<ReturnType<SharedContentSource["isArticlePublished"]>>) => void =
                () => {};
            getResults.mockReturnValue(new Promise((resolve) => (resolveResults = resolve)));
            isArticlePublished.mockReturnValue(new Promise((resolve) => (resolvePublished = resolve)));
            useSource(source);

            const page = await loadResultsPage(new URLSearchParams());
            expect(page).toMatchObject({ type: "success", module: moduleFixture });

            resolveResults({ ok: true, data: resultFixture });
            resolvePublished({ ok: true, data: true });
            await expect(page.type === "success" ? page.content : undefined).resolves.toMatchObject({
                type: "success",
                result: resultFixture,
                jobQuizArticle: { type: "available" },
            });
        });

        it("returns a results error", async () => {
            const { source } = createSource(moduleSuccess(), {
                ok: false,
                error: { type: "network", message: "Results unavailable" },
            });
            useSource(source);

            await expect(loadResultsContent(new URLSearchParams())).resolves.toEqual({
                type: "results-error",
                errorType: "network",
            });
        });
    });
});

async function loadResultsContent(query: URLSearchParams): Promise<ResultsContentLoadResult> {
    const page = await loadResultsPage(query);
    if (page.type !== "success") {
        throw new Error(`Expected a successful results page, got ${page.type}`);
    }
    return page.content;
}

function moduleSuccess(): SharedContentResult<OnboardingModule> {
    return { ok: true, data: moduleFixture };
}
