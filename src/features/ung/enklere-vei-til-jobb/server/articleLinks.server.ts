import "server-only";
import DOMPurify from "isomorphic-dompurify";
import type { Article, ArticleBlock, ArticleQuiz } from "@/features/ung/enklere-vei-til-jobb/domain/article";
import { ARTICLE_PATH } from "@/features/ung/enklere-vei-til-jobb/domain/selectionParams";
import type { SanitizedHtml } from "@/server/utils/htmlSanitizer";

type ArticleHrefBuilder = (articleId: string) => string;

const ARBEIDSPLASSEN_HOSTS = new Set([
    "arbeidsplassen.nav.no",
    "arbeidsplassen.intern.dev.nav.no",
    "arbeidsplassen.ekstern.dev.nav.no",
    "arbeidsplassen.ansatt.dev.nav.no",
]);
const ARTICLE_PATH_PATTERN = new RegExp(
    `^${ARTICLE_PATH}/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/?$`,
    "i",
);

// Redaktører kan ikke legge valgene i lenker mellom artikler, så vi gjør det for at tilbakelenken skal gå til resultatene.
export function withSelectionInArticleLinks(article: Article, buildHref: ArticleHrefBuilder): Article {
    return { ...article, blocks: article.blocks.map((block) => withSelectionInBlock(block, buildHref)) };
}

export function withSelectionInQuizLinks(quiz: ArticleQuiz, buildHref: ArticleHrefBuilder): ArticleQuiz {
    return {
        sections: quiz.sections.map((section) => ({
            ...section,
            questions: section.questions.map((question) => ({
                ...question,
                options: question.options.map((option) => ({
                    ...option,
                    feedbackHtml: rewriteHtml(option.feedbackHtml, buildHref),
                })),
            })),
        })),
    };
}

function withSelectionInBlock(block: ArticleBlock, buildHref: ArticleHrefBuilder): ArticleBlock {
    switch (block.type) {
        case "rich-text":
            return { ...block, html: rewriteHtml(block.html, buildHref) };
        case "accordion":
            return {
                ...block,
                items: block.items.map((item) => ({ ...item, html: rewriteHtml(item.html, buildHref) })),
            };
        case "title-text-image":
            return {
                ...block,
                ...(block.html ? { html: rewriteHtml(block.html, buildHref) } : {}),
                ...(block.link ? { link: { ...block.link, href: rewriteHref(block.link.href, buildHref) } } : {}),
            };
        default:
            return block;
    }
}

function rewriteHtml(html: SanitizedHtml, buildHref: ArticleHrefBuilder): SanitizedHtml {
    if (!html.includes(`${ARTICLE_PATH}/`)) {
        return html;
    }
    // RETURN_DOM gir <body>-elementet, men typene sier bare Node.
    const body = DOMPurify.sanitize(html, { RETURN_DOM: true }) as HTMLElement;
    for (const anchor of body.querySelectorAll("a[href]")) {
        anchor.setAttribute("href", rewriteHref(anchor.getAttribute("href") ?? "", buildHref));
    }
    return body.innerHTML as SanitizedHtml;
}

function rewriteHref(href: string, buildHref: ArticleHrefBuilder): string {
    if (!URL.canParse(href, "https://arbeidsplassen.nav.no")) {
        return href;
    }
    const url = new URL(href, "https://arbeidsplassen.nav.no");
    const articleId = ARTICLE_PATH_PATTERN.exec(url.pathname)?.[1];
    return url.protocol === "https:" && ARBEIDSPLASSEN_HOSTS.has(url.hostname) && articleId
        ? `${buildHref(articleId)}${url.hash}`
        : href;
}
