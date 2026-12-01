import { HGrid, Skeleton, VStack } from "@navikt/ds-react";

export function ResultFiltersSkeleton() {
    return (
        <VStack gap="space-16">
            <HGrid columns={{ xs: 1, md: 2 }} gap="space-16">
                {["first", "second"].map((id) => (
                    <VStack key={id} gap="space-8">
                        <Skeleton variant="text" width="10rem" />
                        <Skeleton variant="rounded" height="3rem" />
                    </VStack>
                ))}
            </HGrid>
            <Skeleton variant="rounded" height="3.625rem" />
        </VStack>
    );
}

export function ResultContentSkeleton() {
    return (
        <VStack gap={{ xs: "space-24", md: "space-32" }}>
            <Skeleton variant="rounded" width="16rem" height="3rem" />
            <div>
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="70%" />
            </div>
            <VStack gap="space-16">
                {["first", "second", "third"].map((id) => (
                    <Skeleton key={id} variant="rounded" height="7rem" />
                ))}
            </VStack>
        </VStack>
    );
}
