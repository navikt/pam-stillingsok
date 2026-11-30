import { InlineSkyraFeedbackCard } from "@/app/_common/feedback/inline-skyra/InlineSkyraFeedbackCard";

export function EnklereVeiTilJobbFeedbackCard() {
    return (
        <InlineSkyraFeedbackCard
            // TODO ARB-434: Husk å erstatte placeholder-slug, samt legge til tekst.
            skyraSlug="unik-slug-her"
            align="start"
            title="[Tittel til Feedback-kortet her]"
            description="[En kort tekst skal være her.]"
        />
    );
}
