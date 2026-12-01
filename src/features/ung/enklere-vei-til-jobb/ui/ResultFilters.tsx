"use client";

import { BodyShort, Box, Checkbox, CheckboxGroup, ExpansionCard, HGrid, Select, VStack } from "@navikt/ds-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { track } from "@/app/_common/umami";
import {
    type OnboardingModule,
    type OnboardingQuestion,
    onboardingQuestions,
    type Selection,
} from "@/features/ung/enklere-vei-til-jobb/domain/onboarding";
import { encodeSelectionParams } from "@/features/ung/enklere-vei-til-jobb/domain/selectionParams";
import { useResultPending } from "@/features/ung/enklere-vei-til-jobb/ui/ResultPending";
import styles from "./ResultFilters.module.css";

type ResultFiltersProps = Readonly<{
    module: OnboardingModule;
    selection: Selection;
}>;

export function ResultFilters({ module, selection }: ResultFiltersProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { isPending, startTransition } = useResultPending();
    const [hasRequestedUpdate, setHasRequestedUpdate] = useState(false);
    const [draftSelection, setDraftSelection] = useState<Selection>(selection);
    const draftSelectionRef = useRef<Selection>(selection);
    const questions = onboardingQuestions(module);
    const singleQuestions = questions.filter((question) => !question.multiple);
    const multipleQuestions = questions.filter((question) => question.multiple);

    useEffect(() => {
        draftSelectionRef.current = selection;
        setDraftSelection(selection);
    }, [selection]);

    function updateResults(nextSelection: Selection) {
        const searchParams = encodeSelectionParams(nextSelection, module);

        setHasRequestedUpdate(true);
        startTransition(() => {
            router.replace(`${pathname}?${searchParams.toString()}`, { scroll: false });
        });
    }

    function updateQuestionAnswers(question: OnboardingQuestion, optionIds: readonly string[]) {
        // Låser valgene mens nytt innhold hentes, slik at raske endringer ikke gir mange samtidige forespørsler.
        if (isPending) {
            return;
        }

        const previousOptionIds = new Set(draftSelectionRef.current[question.id]?.optionIds ?? []);
        const nextOptionIds = new Set(optionIds);
        for (const option of question.options) {
            const wasSelected = previousOptionIds.has(option.id);
            const isSelected = nextOptionIds.has(option.id);
            if (wasSelected !== isSelected) {
                track("Valg - Enklere vei til jobb", {
                    location: "resultatfilter",
                    questionId: question.id,
                    optionId: option.id,
                    selected: isSelected ? "ja" : "nei",
                    dimension: question.dimension,
                });
            }
        }

        const nextSelection: Selection = {
            ...draftSelectionRef.current,
            [question.id]: { dimension: question.dimension, optionIds },
        };

        draftSelectionRef.current = nextSelection;
        setDraftSelection(nextSelection);
        updateResults(nextSelection);
    }

    return (
        <Box as="section" aria-label="Tilpass innholdet">
            <VStack gap="space-16">
                <HGrid columns={{ xs: 1, md: 2 }} gap="space-16">
                    {singleQuestions.map((question) => (
                        <Select
                            key={question.id}
                            name={question.id}
                            label={question.title}
                            value={draftSelection[question.id]?.optionIds[0] ?? question.options[0]?.id ?? ""}
                            onChange={(event) =>
                                updateQuestionAnswers(question, event.target.value ? [event.target.value] : [])
                            }
                        >
                            {question.options.map((option) => (
                                <option key={option.id} value={option.id}>
                                    {option.label}
                                </option>
                            ))}
                        </Select>
                    ))}
                </HGrid>

                {multipleQuestions.map((question) => {
                    const selectedOptionIds = new Set(draftSelection[question.id]?.optionIds ?? []);
                    const selectedOptions = question.options.filter((option) => selectedOptionIds.has(option.id));
                    const [firstSelectedOption, ...otherSelectedOptions] = selectedOptions;
                    const summary = firstSelectedOption
                        ? `${firstSelectedOption.label}${otherSelectedOptions.length > 0 ? ` (+${otherSelectedOptions.length})` : ""}`
                        : "Ingen valgt";

                    return (
                        <ExpansionCard
                            key={question.id}
                            size="small"
                            data-color="info"
                            aria-label={question.title}
                            onToggle={(open) =>
                                track("Klikk - Enklere vei til jobb", {
                                    action: open ? "åpne-trekkspill" : "lukke-trekkspill",
                                    location: "resultatfilter",
                                    elementId: question.id,
                                    elementLabel: question.title,
                                })
                            }
                        >
                            <ExpansionCard.Header>
                                <ExpansionCard.Title as="h2" size="small">
                                    Valgt mål: <span className={styles.summary}>{summary}</span>
                                </ExpansionCard.Title>
                            </ExpansionCard.Header>
                            <ExpansionCard.Content>
                                <CheckboxGroup
                                    legend={question.title}
                                    hideLegend
                                    value={selectedOptions.map((option) => option.id)}
                                    onChange={(optionIds) => updateQuestionAnswers(question, optionIds)}
                                >
                                    {question.options.map((option) => (
                                        <Checkbox key={option.id} name={question.id} value={option.id}>
                                            {option.label}
                                        </Checkbox>
                                    ))}
                                </CheckboxGroup>
                            </ExpansionCard.Content>
                        </ExpansionCard>
                    );
                })}

                <BodyShort as="span" visuallyHidden role="status" aria-live="polite" aria-atomic="true">
                    {hasRequestedUpdate ? (isPending ? "Oppdaterer innhold" : "Innholdet er oppdatert") : ""}
                </BodyShort>
            </VStack>
        </Box>
    );
}
