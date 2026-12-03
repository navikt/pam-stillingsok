import { BodyLong, Button, LocalAlert, Modal, TextField } from "@navikt/ds-react";
import { type ChangeEvent, type FormEvent, type RefObject, useContext, useEffect, useRef, useState } from "react";
import type { AdUser } from "@/app/_common/auth/aduserClient";
import * as actions from "@/app/stillinger/_common/actions";
import { FetchStatus } from "@/app/stillinger/_common/hooks/useFetchReducer";
import { UserContext } from "@/app/stillinger/_common/user/UserProvider";
import { isValidEmail } from "@/app/stillinger/_common/utils/utils";

interface RegisterEmailFormProps {
    onClose: () => void;
    onSuccess: () => void;
}

function RegisterEmailForm({ onClose, onSuccess }: RegisterEmailFormProps) {
    const { user, updateUser } = useContext(UserContext);
    const [email, setEmail] = useState("");
    const [saveStatus, setSaveStatus] = useState(FetchStatus.NOT_FETCHED);
    const [emailValidationError, setEmailValidationError] = useState<string | undefined>(undefined);
    const emailRef = useRef<HTMLInputElement>(undefined);

    useEffect(() => {
        if (emailRef.current) {
            emailRef.current.focus();
        }
    }, []);

    function validateForm(): boolean {
        const trimmedEmail = email.trim();

        if (trimmedEmail.length === 0) {
            setEmailValidationError("Du må skrive inn e-postadresse for å kunne få varsler på e-post");
            emailRef?.current?.focus();
            return false;
        }

        if (!isValidEmail(trimmedEmail)) {
            setEmailValidationError(
                "E-postadressen er ugyldig. Den må minimum inneholde en «@» og et punktum. Den kan ikke inneholde noen mellomrom. For eksempel: navn.navnesen@gmail.com",
            );
            emailRef?.current?.focus();
            return false;
        }

        setEmailValidationError(undefined);
        return true;
    }

    async function handleFormSubmit(e: FormEvent): Promise<void> {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const trimmedEmail = email.trim();
        setSaveStatus(FetchStatus.IS_FETCHING);
        let isSuccess = false;
        let result: { success: boolean; statusCode?: number; data?: AdUser } | undefined;

        const brukerMedEpost = user ? { ...user, email: trimmedEmail } : undefined;
        try {
            result = await actions.updateUser(brukerMedEpost);
            isSuccess = Boolean(result?.success);
        } catch {
            isSuccess = false;
        }

        if (isSuccess && result?.data) {
            setSaveStatus(FetchStatus.SUCCESS);
            updateUser(result.data);
            onSuccess();
        } else {
            setSaveStatus(FetchStatus.FAILURE);
        }
    }

    function handleEmailChange(e: ChangeEvent<HTMLInputElement>): void {
        setEmail(e.target.value);
        if (emailValidationError) {
            setEmailValidationError(undefined);
        }
    }

    return (
        <form onSubmit={handleFormSubmit} noValidate>
            <Modal.Body>
                <div role="status">
                    <BodyLong weight="semibold">
                        Søket ditt er lagret, men du har ikke registrert e-postadresse.
                    </BodyLong>
                    <BodyLong spacing>For å motta varsler på e-post må du registrere e-postadressen din.</BodyLong>
                </div>
                <TextField
                    type="email"
                    inputMode="email"
                    label="Skriv inn e-postadressen din"
                    value={email || ""}
                    onChange={handleEmailChange}
                    ref={emailRef as RefObject<HTMLInputElement>}
                    error={emailValidationError}
                />

                {saveStatus === FetchStatus.FAILURE && (
                    <LocalAlert status="error" className="mb-4 mt-4" role="alert">
                        <LocalAlert.Header className="padding-0-75">
                            <LocalAlert.Title>
                                <BodyLong>Noe gikk galt ved lagring, forsøk igjen eller last siden på nytt</BodyLong>
                            </LocalAlert.Title>
                        </LocalAlert.Header>
                    </LocalAlert>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant="primary"
                    type="submit"
                    loading={saveStatus === FetchStatus.IS_FETCHING}
                    disabled={saveStatus === FetchStatus.IS_FETCHING}
                >
                    Lagre e-post
                </Button>
                <Button variant="secondary" type="button" onClick={onClose}>
                    Avbryt
                </Button>
            </Modal.Footer>
        </form>
    );
}

export default RegisterEmailForm;
