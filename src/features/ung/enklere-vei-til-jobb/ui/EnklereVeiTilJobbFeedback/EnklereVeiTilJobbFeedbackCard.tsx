import { InlineSkyraFeedbackCard } from "@/app/_common/feedback/inline-skyra/InlineSkyraFeedbackCard";

export function EnklereVeiTilJobbFeedbackCard() {
    return (
        <InlineSkyraFeedbackCard
            // TODO ARB-434: Husk å erstatte placeholder-slug
            skyraSlug="unik-slug-her"
            justify="start"
            title="[Tittel til Feedback-kortet her]"
            description="[En kort tekst skal være her.]"
        />
    );
}
