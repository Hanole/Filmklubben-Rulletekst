"use client";

import { useActionState } from "react";
import { registerForEvent, type RegistrationState } from "./actions";

const initialState: RegistrationState = { status: "idle", message: "" };

export function RegistrationForm({ eventId }: { eventId: number }) {
  const [state, formAction, pending] = useActionState(
    registerForEvent,
    initialState,
  );

  return (
    <form className="registration-form" action={formAction}>
      <input type="hidden" name="eventId" value={eventId} />
      <label>
        Navn
        <input type="text" name="name" required autoComplete="name" />
      </label>
      <label>
        E-post
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Alder
        <input type="number" name="age" required min={1} max={100} />
      </label>

      <button className="button-link" type="submit" disabled={pending}>
        {pending ? "Melder på..." : "Meld meg på"}
      </button>

      <p
        className={`registration-form_message registrataion-form_message--${state.status}`}
        role="status"
      >
        {state.message}
      </p>
    </form>
  );
}
