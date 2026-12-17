"use client";
import { FloppydiskIcon } from "@navikt/aksel-icons";
import { Button, type ButtonProps } from "@navikt/ds-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useContext, useEffect } from "react";
import { track } from "@/app/_common/umami";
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
    createSavedSearchUrlSearchParams,
    getSavedSearchFilterKeys,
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

interface SaveSearchButtonProps extends ButtonProps {}

/**
 - Displays the "Save search" button.
 - If user click the button, this view will open a modal where
 - user can define and save a search.
 *
 - Before user can save a search, this view will ensure that user
 - - is logged in
 - - has checked one or more search criteria
 - - has accepted terms
 */
function SaveSearchButton({ size }: SaveSearchButtonProps) {
    const query = useQuery();

    const { authenticationStatus, login } = useContext(AuthenticationContext);
    const { hasAcceptedTermsStatus } = useContext(UserContext);
    const [shouldShowTermsModal, openTermsModal, closeTermsModal] = useToggle();
    const [shouldShowLoginModal, openLoginModal, closeLoginModal] = useToggle();
    const [shouldShowSaveSearchModal, openSaveSearchModal, closeSaveSearchModal] = useToggle();
    const [shouldShowQueryIsEmptyModal, openQueryIsEmptyModal, closeQueryIsEmptyModal] = useToggle();

    const savedSearchParamsWithoutVersion = createSavedSearchUrlSearchParams(query.urlSearchParams);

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

    function handleClick(): void {
        track("Klikk - Lagre søk", {
            filterKeys: getSavedSearchFilterKeys(query.urlSearchParams),
        });

        if (authenticationStatus === AuthenticationStatus.NOT_AUTHENTICATED) {
            setPendingSaveSearch();
            openLoginModal();
        } else {
            openNextStepForAuthenticatedUser();
        }
    }

    function handleLoginModalClose(): void {
        clearPendingSaveSearch();
        closeLoginModal();
    }

    function handleTermsAccepted(): void {
        closeTermsModal();
        openSaveSearchModal();
    }

    return (
        <>
            <Button
                variant="tertiary"
                size={size}
                icon={<FloppydiskIcon aria-hidden="true" />}
                type="button"
                onClick={handleClick}
            >
                Lagre søk
            </Button>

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
        </>
    );
}

export default SaveSearchButton;
