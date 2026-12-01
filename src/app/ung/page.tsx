import type { Metadata } from "next";
import UngMainPage from "@/features/ung/ui/UngMainPage";

export const metadata: Metadata = {
    title: "Jobb for deg som er ung",
    description:
        "Veien til jobb starter her. Svar på tre enkle spørsmål og få hjelp med jobbsøkingen, eller se populære jobbsøk for unge.",
};

export default function Page() {
    return <UngMainPage />;
}
