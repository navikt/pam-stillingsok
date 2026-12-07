export type SkyraStatus = "idle" | "loading" | "ready" | "error";

export type SkyraSurveyEventName = "surveyCompleted" | "surveyRejected";

export type SkyraSurveyEvent = {
    slug: string;
};
