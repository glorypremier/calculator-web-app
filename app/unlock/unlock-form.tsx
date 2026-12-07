"use client";

import { useActionState } from "react";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { unlock } from "./actions";

export function UnlockForm() {
  const [wrong, formAction, pending] = useActionState(unlock, false);

  return (
    <form action={formAction} className="space-y-4">
      <Field label="Kata sandi" htmlFor="password">
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-invalid={wrong}
          className="h-11 rounded-xl"
        />
      </Field>
      {wrong && <p className="text-sm text-destructive">Kata sandi salah.</p>}
      <Button type="submit" size="lg" disabled={pending} className="w-full">
        Buka
      </Button>
    </form>
  );
}
