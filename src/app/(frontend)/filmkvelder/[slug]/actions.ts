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
  const age = Number(formData.get("age"));
  const eventId = Number(formData.get("eventId"));

  if (
    !name ||
    !email ||
    !Number.isInteger(age) ||
    age < 1 ||
    age > 100 ||
    !Number.isInteger(eventId)
  ) {
    return { status: "error", message: "Fyll ut navn, e-post og alder" };
  }

  try {
    const payload = await getPayload({ config });

    const event = await payload.findByID({
      collection: "events",
      id: eventId,
      depth: 0,
      overrideAccess: false,
    });

    if (new Date(event.startsAt) < new Date()) {
      return {
        status: "error",
        message: "Denne filmkvelden er allerede over.",
      };
    }
    const minAge = Number(event.ageLimit ?? 0);

    if (age < minAge) {
      return {
        status: "error",
        message: `Aldersgrensen på denne filmen er ${minAge} år.`,
      };
    }

    await payload.create({
      collection: "registrations",
      data: { name, email, age, event: eventId },
      overrideAccess: true,
    });
    return { status: "success", message: `Takk ${name}, du er nå påmeldt!` };
  } catch (error) {
    if (error instanceof ValidationError) {
      const message = error.data?.errors?.[0]?.message;
      return {
        status: "error",
        message: message ?? "Påmeldingen mislyktes, sjekk feltene",
      };
    }
    return {
      status: "error",
      message: "Noe gikk galt. Prøv igjen om litt.",
    };
  }
}
