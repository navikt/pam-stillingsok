import type { MetadataRoute } from "next";
import { z } from "zod";
import { ARTICLE_PATH } from "@/features/ung/enklere-vei-til-jobb/domain/selectionParams";
import { getSharedContentClient } from "@/features/ung/enklere-vei-til-jobb/server/drupal/drupalClient.server";

export const dynamic = "force-dynamic";

const BASE_URL = "https://arbeidsplassen.nav.no";
const articleIdsSchema = z.array(z.object({ type: z.literal("node--shared_content"), id: z.uuid() }));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const client = getSharedContentClient();
    if (!client.ok) {
        throw new Error(`Kunne ikke konfigurere Shared Content-sitemap: ${client.error.type}`);
    }

    const collection = await client.data.getCollection();
    if (!collection.ok) {
        throw new Error(`Kunne ikke hente Shared Content-sitemap: ${collection.error.type}`);
    }
    const expectedCount = collection.data.meta?.count;
    if (expectedCount !== undefined && expectedCount !== collection.data.data.length) {
        throw new Error("Shared Content-sitemap mangler en komplett artikkelsamling");
    }

    const articles = articleIdsSchema.safeParse(collection.data.data);
    if (!articles.success) {
        throw new Error("Shared Content-sitemap inneholder ugyldige artikkel-ID-er");
    }

    return [
        { url: `${BASE_URL}/ung/enklere-vei-til-jobb` },
        ...articles.data.map(({ id }) => ({ url: `${BASE_URL}${ARTICLE_PATH}/${id}` })),
    ];
}
