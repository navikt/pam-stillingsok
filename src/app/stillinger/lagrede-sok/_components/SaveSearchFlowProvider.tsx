"use client";

import { useSearchParams } from "next/navigation";
import { createContext, type ReactNode, useCallback, useContext, useEffect } from "react";
import LoginModal from "@/app/stillinger/_common/auth/components/LoginModal";
import {
    AuthenticationContext,
    AuthenticationStatus,
} from "@/app/stillinger/_common/auth/contexts/AuthenticationProvider";
import useToggle from "@/app/stillinger/_common/hooks/useToggle";
import UserConsentModal from "@/app/stillinger/_common/user/UserConsentModal";
import { HasAcceptedTermsStatus, UserContext } from "@/app/stillinger/_common/user/UserProvider";
import useQuery from "@/app/stillinger/(sok)/_components/QueryProvider";
import {
    createSavedSearchParamsWithoutVersion,
    createSavedSearchUrlSearchParams,
} from "@/app/stillinger/(sok)/_components/searchBox/searchParamsUtils";
import { FormModes } from "./modal/SaveSearchForm";
import SaveSearchModal from "./modal/SaveSearchModal";
import SearchIsEmptyModal from "./modal/SearchIsEmptyModal";

const PENDING_SAVE_SEARCH_KEY = "pam_stillingsok_pending_save_search";

function setPendingSaveSearch(): void {
    try {
        sessionStorage.setItem(PENDING_SAVE_SEARCH_KEY, "true");
    } catch {
        // Ignorer storage-feil
    }
}

function clearPendingSaveSearch(): void {
    try {
        sessionStorage.removeItem(PENDING_SAVE_SEARCH_KEY);
    } catch {
        // Ignorer storage-feil
    }
}

function consumePendingSaveSearch(): boolean {
    try {
        const pending = sessionStorage.getItem(PENDING_SAVE_SEARCH_KEY) === "true";
        if (pending) {
            sessionStorage.removeItem(PENDING_SAVE_SEARCH_KEY);
        }
        return pending;
    } catch {
        return false;
    }
}

type SaveSearchFlowContextValue = {
    triggerSaveSearch: () => void;
};

const SaveSearchFlowContext = createContext<SaveSearchFlowContextValue | null>(null);

export function useSaveSearchFlow(): SaveSearchFlowContextValue | null {
    return useContext(SaveSearchFlowContext);
}

/**
 * Coordinates the "Save search" flow and modal state across the search page.
 *
 * Before a search can be saved, this flow ensures that the user:
 * - is logged in (and resumes via sessionStorage after login)
 * - has checked one or more search criteria
 * - has accepted terms
 */
export function SaveSearchFlowProvider({ children }: { readonly children: ReactNode }) {
    const query = useQuery();

    const { authenticationStatus, login } = useContext(AuthenticationContext);
    const { hasAcceptedTermsStatus } = useContext(UserContext);
    const [shouldShowTermsModal, openTermsModal, closeTermsModal] = useToggle();
    const [shouldShowLoginModal, openLoginModal, closeLoginModal] = useToggle();
    const [shouldShowSaveSearchModal, openSaveSearchModal, closeSaveSearchModal] = useToggle();
    const [shouldShowQueryIsEmptyModal, openQueryIsEmptyModal, closeQueryIsEmptyModal] = useToggle();

    const savedSearchParamsWithoutVersion = createSavedSearchParamsWithoutVersion(query.urlSearchParams);
    const searchParams = useSearchParams();
    const savedSearchUuid = searchParams?.get("saved");

    const openNextStepForAuthenticatedUser = useCallback((): void => {
        if (savedSearchParamsWithoutVersion.size === 0) {
            openQueryIsEmptyModal();
        } else if (hasAcceptedTermsStatus === HasAcceptedTermsStatus.NOT_ACCEPTED) {
            openTermsModal();
        } else if (
            authenticationStatus === AuthenticationStatus.IS_AUTHENTICATED &&
            hasAcceptedTermsStatus === HasAcceptedTermsStatus.HAS_ACCEPTED
        ) {
            openSaveSearchModal();
        }
    }, [
        authenticationStatus,
        hasAcceptedTermsStatus,
        openQueryIsEmptyModal,
        openSaveSearchModal,
        openTermsModal,
        savedSearchParamsWithoutVersion.size,
    ]);

    useEffect(() => {
        const isTermsStatusResolved =
            hasAcceptedTermsStatus === HasAcceptedTermsStatus.HAS_ACCEPTED ||
            hasAcceptedTermsStatus === HasAcceptedTermsStatus.NOT_ACCEPTED;

        if (
            authenticationStatus === AuthenticationStatus.IS_AUTHENTICATED &&
            isTermsStatusResolved &&
            consumePendingSaveSearch()
        ) {
            closeLoginModal();
            openNextStepForAuthenticatedUser();
        }
    }, [authenticationStatus, closeLoginModal, hasAcceptedTermsStatus, openNextStepForAuthenticatedUser]);

    const triggerSaveSearch = useCallback((): void => {
        if (authenticationStatus === AuthenticationStatus.NOT_AUTHENTICATED) {
            setPendingSaveSearch();
            openLoginModal();
        } else {
            openNextStepForAuthenticatedUser();
        }
    }, [authenticationStatus, openLoginModal, openNextStepForAuthenticatedUser]);

    function handleLoginModalClose(): void {
        clearPendingSaveSearch();
        closeLoginModal();
    }

    function handleTermsAccepted(): void {
        closeTermsModal();
        openSaveSearchModal();
    }

    return (
        <SaveSearchFlowContext.Provider value={{ triggerSaveSearch }}>
            {children}

            {shouldShowQueryIsEmptyModal && <SearchIsEmptyModal onClose={closeQueryIsEmptyModal} />}

            {shouldShowLoginModal && <LoginModal onLoginClick={login} onCloseClick={handleLoginModalClose} />}

            {shouldShowTermsModal && (
                <UserConsentModal onClose={closeTermsModal} onTermsAccepted={handleTermsAccepted} />
            )}

            {shouldShowSaveSearchModal && (
                <SaveSearchModal
                    formData={{
                        title: "",
                        searchQuery: `?${createSavedSearchUrlSearchParams(query.urlSearchParams).toString()}`,
                    }}
                    onClose={closeSaveSearchModal}
                    defaultFormMode={savedSearchUuid ? FormModes.UPDATE_QUERY_ONLY : FormModes.ADD}
                    savedSearchUuid={savedSearchUuid}
                />
            )}
        </SaveSearchFlowContext.Provider>
    );
}
