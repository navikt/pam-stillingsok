const CAMPAIGN_YEAR = 2026;

const osloDate = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Oslo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

export function getCampaignDate(now: Date): string | null {
    if (!Number.isFinite(now.getTime())) {
        return null;
    }
    const date = osloDate.format(now);
    if (date < `${CAMPAIGN_YEAR}-12-01` || date > `${CAMPAIGN_YEAR}-12-24`) {
        return null;
    }
    return date;
}
