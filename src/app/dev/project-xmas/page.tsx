import { notFound } from "next/navigation";
import SearchPage from "@/app/stillinger/(sok)/page";
import FavouritesProvider from "@/app/stillinger/favoritter/_components/FavouritesProvider";
import { ProjectXmasPreview } from "@/features/projectXmas/ProjectXmasPreview";
import type { UrlSearchParams } from "@/types/routing";

export default async function Page({ searchParams }: Readonly<{ searchParams: Promise<UrlSearchParams> }>) {
    if (process.env.NODE_ENV !== "development" || process.env.PROJECT_XMAS_ENABLED !== "true") {
        notFound();
    }
    return (
        <FavouritesProvider>
            <ProjectXmasPreview>
                <SearchPage searchParams={searchParams} />
            </ProjectXmasPreview>
        </FavouritesProvider>
    );
}
