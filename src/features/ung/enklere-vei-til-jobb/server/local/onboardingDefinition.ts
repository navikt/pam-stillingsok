import type {
    OnboardingModule,
    OnboardingQuestion,
    OnboardingStep,
} from "@/features/ung/enklere-vei-til-jobb/domain/onboarding";

type OnboardingQuestionDefinition = Omit<OnboardingQuestion, "options">;

type OnboardingStepDefinition = Omit<OnboardingStep, "questions"> &
    Readonly<{
        questions: readonly OnboardingQuestionDefinition[];
    }>;

export type OnboardingDefinition = Omit<OnboardingModule, "steps"> &
    Readonly<{
        steps: readonly OnboardingStepDefinition[];
    }>;

export const onboardingDefinition: OnboardingDefinition = {
    id: "enklere-vei-til-jobb",
    title: "Hjelp til å søke jobb",
    intro: "Er du ung og skal søke jobb? Her kan du få hjelp til jobbsøkerprosessen.",
    resultTitle: "Hjelp til å søke jobb",
    resultIntro: "Er du ung og skal søke jobb? Her kan du få hjelp til jobbsøkerprosessen.",
    steps: [
        {
            id: "age_step",
            title: "Alder",
            questions: [
                {
                    id: "age",
                    title: "Hvor gammel er du?",
                    description:
                        "Det er egne regler for jobb når du er under 18. Vi viser deg jobber og tips som passer.",
                    controlType: "radios",
                    required: false,
                    multiple: false,
                    dimension: "age",
                },
            ],
        },
        {
            id: "experience_step",
            title: "Erfaring",
            questions: [
                {
                    id: "experience",
                    title: "Hva er din situasjon nå?",
                    description: "Velg det som passer best.",
                    controlType: "radios",
                    required: true,
                    multiple: false,
                    dimension: "experience",
                },
            ],
        },
        {
            id: "goals_step",
            title: "Dine mål",
            questions: [
                {
                    id: "goals",
                    title: "Hva er viktigst for deg nå?",
                    description: "Du kan velge flere.",
                    controlType: "checkboxes",
                    required: false,
                    multiple: true,
                    dimension: "audiences",
                },
            ],
        },
    ],
};

const selectionParamNames = new Set(
    onboardingDefinition.steps.flatMap((step) => step.questions.map((question) => question.id)),
);

export function hasSelectionParams(query: URLSearchParams): boolean {
    return [...query.keys()].some((key) => selectionParamNames.has(key));
}
