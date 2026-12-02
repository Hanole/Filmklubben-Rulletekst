"use server";

import { getPayload, ValidationError } from "payload";
import config from "@payload-config";

export type RegistrationState = {
    status: "idle" | "success" | "error";
    message: string;
};

export async function registerForEvent(
    _prev: RegistrationState,
    formData: FormData,
): Promise<RegistrationState> {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const eventId = Number(formData.get("eventId"));

    if (!name || !email || !Number.isInteger(eventId)) {
        return { status: "error", message: "Fyll ut navn og e-post" };
    }

    try {
        const payload = await getPayload({ config })
        await payload.create({
            collection: "registrations",
            data: { name, email, event: eventId },
            overrideAccess: true,
        });
        return { status: "success", message: `Takk ${name}, du er nå påmeldt!` };
    } catch (error) {
        if (error instanceof ValidationError) {
            const message = error.data?.errors?.[0]?.message;
            return {
                status: 'error',
                message: message ?? 'Påmemldingen mislyktes, sjekk feltene'
            };
        }
        return {
            status: "error",
            message: "Noe gikk galt. Prøv igjen om litt."
        }
    }


}