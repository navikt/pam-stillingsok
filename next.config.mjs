import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

/** Next.js sin default-liste (må kopieres inn fordi htmlLimitedBots OVERSTYRER default)
 * Kilde (samme regex vises i Next sine type-defs/Docs): :contentReference[oaicite:2]{index=2}
 * hentet herfra: https://github.com/vercel/next.js/blob/canary/packages/next/src/shared/lib/router/utils/html-bots.ts
 */

const nextDefaultHtmlLimitedBots =
    /[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight/i;

// Legg til validatorene vi bruker (W3C Markup Validator + Validator.nu / nu-html-checker)
const validatorUserAgents = /W3C_Validator|Validator\.nu\/LV|W3C-checklink/i;

/**
 * @type {import('next').NextConfig}
 */
const baseConfig = {
    basePath: "",
    reactStrictMode: true,
    // Nais APM løser minifiserte stack traces mot .map-filer på cdn.nav.no (assetPrefix).
    productionBrowserSourceMaps: true,
    htmlLimitedBots: new RegExp(`${nextDefaultHtmlLimitedBots.source}|${validatorUserAgents.source}`, "i"),
    cacheHandler: require.resolve("./cache-handler.mjs"),
    /** må ha denne for å markere jsdom som external i*/
    webpack: (config, { isServer }) => {
        if (isServer) {
            const existingExternals = config.externals ?? [];

            if (Array.isArray(existingExternals)) {
                existingExternals.push("canvas", "jsdom");
                config.externals = existingExternals;
            } else {
                config.externals = [existingExternals, "canvas", "jsdom"];
            }
        } else {
            // Ekstra sikkerhet i client-build: gjør dem eksplisitt "ikke-resolverbare"
            config.resolve = config.resolve ?? {};
            config.resolve.alias = {
                ...(config.resolve.alias ?? {}),
                canvas: false,
                jsdom: false,
            };
        }

        return config;
    },
    transpilePackages: ["@navikt/arbeidsplassen-react"],
    experimental: {
        optimizePackageImports: ["@navikt/ds-react", "@navikt/aksel-icons"],
    },
    // pam-deploy (deploy-next-js-*) laster opp .next/static til CDN. Lokale bygg serverer filene selv.
    assetPrefix: process.env.GITHUB_ACTIONS === "true" ? "https://cdn.nav.no/teampam/pam-stillingsok" : undefined,
    // Uten crossorigin skjuler nettleseren detaljer om ufangede feil fra CDN-skript («Script error.»).
    crossOrigin: "anonymous",
    output: "standalone",
    serverExternalPackages: ["canvas", "jsdom", "isomorphic-dompurify", "@navikt/next-logger", "next-logger", "pino"],
    env: {
        STILLINGSREGISTRERING_PATH: "/stillingsregistrering",
    },
    logging: {
        fetches: {
            fullUrl: true,
            hmrRefreshes: true,
        },
    },
    images: {
        minimumCacheTTL: 2678400, // 31 days
        remotePatterns: [
            {
                protocol: "https",
                hostname: "cdn.nav.no",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "cms.staging.karriereveiledning.no",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "cms.karriereveiledning.no",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "s3.staging.karriereveiledning.no",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "s3.karriereveiledning.no",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "s3.hkdir-production.openstack.itpartner.no",
                pathname: "/**",
            },
        ],
        unoptimized: process.env.NEXT_PUBLIC_DISABLE_IMAGE_OPTIMIZATION === "true",
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        qualities: [25, 50, 75],
        path: "/_next/image",
        loader: "default",
    },
};

export default baseConfig;
