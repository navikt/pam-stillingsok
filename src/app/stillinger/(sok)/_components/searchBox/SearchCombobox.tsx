"use client";

import { BodyLong, UNSAFE_Combobox as Combobox, HStack, Show, VStack } from "@navikt/ds-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { track } from "@/app/_common/umami";
import { containsEmail, containsValidFnrOrDnr } from "@/app/stillinger/_common/utils/utils";
import useQuery from "@/app/stillinger/(sok)/_components/QueryProvider";
import { buildSelectedOptions } from "@/app/stillinger/(sok)/_components/searchBox/buildSelectedOptions";
import ClearAllFiltersButton from "@/app/stillinger/(sok)/_components/searchBox/ClearAllFiltersButton";
import SearchFilterAnnouncement from "@/app/stillinger/(sok)/_components/searchBox/SearchFilterAnnouncement";
import {
    appendIfMissing,
    parseOption,
    removeSelectedFilter,
    retainSelectedCustomOptions,
} from "@/app/stillinger/(sok)/_components/searchBox/searchComboboxFilterActions";
import type { SearchComboboxOption } from "@/app/stillinger/(sok)/_components/searchBox/searchComboboxOptions";
import type { ComboboxOption } from "@/app/stillinger/(sok)/_utils/comboboxTypes";
import { QueryNames } from "@/app/stillinger/(sok)/_utils/QueryNames";
import xmasStyles from "@/features/projectXmas/ProjectXmasDecoration.module.css";
import { useProjectXmas } from "@/features/projectXmas/ProjectXmasProvider";

const COMBOBOX_LABEL = "Sted, yrke eller søkeord";

type SearchComboboxProps = Readonly<{
    options: readonly SearchComboboxOption[];
}>;

function toComboboxOption(option: SearchComboboxOption): ComboboxOption {
    return {
        label: option.label,
        value: option.value,
    };
}

function mergeOptions(
    baseOptions: readonly ComboboxOption[],
    customOptions: readonly ComboboxOption[],
    selectedOptions: readonly ComboboxOption[],
): ComboboxOption[] {
    const knownValues = new Set<string>();

    const mergedOptions: ComboboxOption[] = [];

    const pushIfMissing = (option: ComboboxOption) => {
        if (!knownValues.has(option.value)) {
            knownValues.add(option.value);
            mergedOptions.push(option);
        }
    };

    baseOptions.forEach((option) => {
        pushIfMissing(option);
    });

    customOptions.forEach((option) => {
        pushIfMissing(option);
    });

    selectedOptions.forEach((option) => {
        pushIfMissing(option);
    });

    return mergedOptions;
}

function filterOptions(options: readonly ComboboxOption[], rawInputValue: string): ComboboxOption[] {
    const normalizedInputValue = rawInputValue.trim().toLowerCase();

    if (normalizedInputValue.length === 0) {
        return [...options];
    }

    return options.filter((option) => {
        return option.label.toLowerCase().includes(normalizedInputValue);
    });
}

function SearchCombobox({ options }: SearchComboboxProps) {
    const xmas = useProjectXmas();
    const [showComboboxList, setShowComboboxList] = useState<boolean | undefined>(undefined);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [inputValue, setInputValue] = useState("");
    const [customOptions, setCustomOptions] = useState<readonly ComboboxOption[]>([]);
    const query = useQuery();
    const deferredInputValue = useDeferredValue(inputValue);
    const urlSearchParamsString = query.urlSearchParams.toString();

    const baseOptions = useMemo(() => {
        return options.map((option) => {
            return toComboboxOption(option);
        });
    }, [options]);

    const selectedOptions = useMemo(() => {
        const urlSearchParams = new URLSearchParams(urlSearchParamsString);

        return buildSelectedOptions(urlSearchParams);
    }, [urlSearchParamsString]);

    useEffect(() => {
        setCustomOptions((currentOptions) => {
            return retainSelectedCustomOptions(currentOptions, selectedOptions);
        });
    }, [selectedOptions]);

    const optionList = useMemo(() => {
        return mergeOptions(baseOptions, customOptions, selectedOptions);
    }, [baseOptions, customOptions, selectedOptions]);

    const filteredOptions = useMemo(() => {
        return filterOptions(optionList, deferredInputValue);
    }, [optionList, deferredInputValue]);

    const isValidFreeText = (value: string): boolean => {
        if (containsValidFnrOrDnr(value) || containsEmail(value)) {
            setErrorMessage(
                "Teksten du har skrevet inn kan inneholde personopplysninger. Dette er ikke tillatt av personvernhensyn. Hvis du mener dette er feil, kontakt oss på nav.team.arbeidsplassen@nav.no",
            );
            return false;
        }

        if (value.length > 100) {
            setErrorMessage("Søkeord kan ikke ha mer enn 100 tegn");
            return false;
        }

        return true;
    };

    const handleFreeTextSearchOption = (value: string, isSelected: boolean) => {
        query.update(
            (draft) => {
                if (isSelected) {
                    appendIfMissing(draft, QueryNames.SEARCH_STRING, value);
                } else {
                    draft.delete(QueryNames.SEARCH_STRING, value);
                }
            },
            {
                changedKey: QueryNames.SEARCH_STRING,
            },
        );

        setCustomOptions((currentOptions) => {
            if (isSelected) {
                const alreadyExists = currentOptions.some((option) => {
                    return option.value === value;
                });

                if (alreadyExists) {
                    return currentOptions;
                }

                return [...currentOptions, { label: value, value }];
            }

            return currentOptions.filter((option) => {
                return option.value !== value;
            });
        });

        if (isSelected) {
            track("Søk - la til filter", {
                filterGroup: "Søkeord",
            });
        }
    };

    const handleFilterRemoval = (key: string, value: string) => {
        query.update(
            (draft) => {
                removeSelectedFilter(draft, key, value);
            },
            {
                changedKey: key,
            },
        );
    };

    const handleFilterAddition = (key: string | undefined, value: string) => {
        const effectiveKey = key ?? "";

        query.update(
            (draft) => {
                if (effectiveKey === QueryNames.PUBLISHED) {
                    draft.set(QueryNames.PUBLISHED, value);
                    return;
                }

                if (effectiveKey === QueryNames.MUNICIPAL) {
                    appendIfMissing(draft, QueryNames.MUNICIPAL, value);

                    const county = value.split(".")[0];
                    appendIfMissing(draft, QueryNames.COUNTY, county);

                    return;
                }

                if (effectiveKey === QueryNames.COUNTRY) {
                    appendIfMissing(draft, QueryNames.COUNTRY, value);
                    draft.set(QueryNames.INTERNATIONAL, "true");
                    return;
                }

                if (effectiveKey === QueryNames.OCCUPATION_SECOND_LEVEL) {
                    appendIfMissing(draft, QueryNames.OCCUPATION_SECOND_LEVEL, value);

                    const firstLevel = value.split(".")[0];
                    appendIfMissing(draft, QueryNames.OCCUPATION_FIRST_LEVEL, firstLevel);

                    return;
                }

                appendIfMissing(draft, effectiveKey, value);
            },
            {
                changedKey: effectiveKey,
            },
        );
    };

    const handleFilterOption = (option: string, isSelected: boolean) => {
        const parsedOption = parseOption(option);

        if (isSelected) {
            handleFilterAddition(parsedOption.key, parsedOption.value);
        } else if (parsedOption.key) {
            handleFilterRemoval(parsedOption.key, parsedOption.value);
        } else {
            handleFreeTextSearchOption(parsedOption.value, false);
        }
    };

    const onToggleSelected = (option: string, isSelected: boolean, isCustomOption: boolean) => {
        setErrorMessage(null);

        if (isCustomOption) {
            if (isValidFreeText(option)) {
                handleFreeTextSearchOption(option, isSelected);
                setShowComboboxList(false);
            } else {
                setShowComboboxList(false);
            }

            return;
        }

        handleFilterOption(option, isSelected);
        setShowComboboxList(false);
    };

    return (
        <VStack gap="space-8">
            <HStack justify="space-between" align="center" gap="space-8">
                <BodyLong weight="semibold" aria-hidden>
                    {COMBOBOX_LABEL}
                </BodyLong>

                {selectedOptions.length > 1 && (
                    <Show above="sm">
                        <ClearAllFiltersButton />
                    </Show>
                )}
            </HStack>
            {/** jeg har lagt til css klasser for å skjule chips med css istedenfor
            å bruke en hook som setter prop. dette for å unngå layout skift og blinking på mobil.
             Dette gjøres bare under 480 px fordi chipsene da vises separat i MobileActiveFilters*/}
            <div ref={xmas?.setInputAnchor} className={xmasStyles["input-anchor"]}>
                <Combobox
                    className="search-combobox"
                    inputClassName="search-combobox-input"
                    filteredOptions={filteredOptions}
                    onChange={(value) => {
                        setInputValue(value);

                        if (value.length > 0 && value.length < 100) {
                            setShowComboboxList(undefined);
                        } else if (selectedOptions.length > 0) {
                            setShowComboboxList(false);
                        } else {
                            setShowComboboxList(undefined);
                        }
                    }}
                    enterKeyHint="done"
                    shouldAutocomplete
                    allowNewValues
                    isListOpen={showComboboxList}
                    label={COMBOBOX_LABEL}
                    hideLabel
                    isMultiSelect
                    onToggleSelected={onToggleSelected}
                    selectedOptions={selectedOptions}
                    options={optionList}
                    error={errorMessage}
                />
            </div>
            <SearchFilterAnnouncement selectedOptions={selectedOptions} />
        </VStack>
    );
}

export default SearchCombobox;
