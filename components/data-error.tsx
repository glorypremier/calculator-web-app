"use client";

import { CircleX } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export function DataError({
  subject,
  retry,
}: {
  subject: string;
  retry: () => void;
}) {
  return (
    <>
      <SiteHeader title="Glory Agency Dashboard" />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
        <CircleX className="size-12 text-destructive" />
        <h1 className="text-xl font-extrabold">
          Tabel {subject} tidak dapat dimuat
        </h1>
        <p className="text-sm text-muted-foreground">
          Kalkulator tidak dapat menghitung {subject} tanpa data. Silakan coba
          lagi beberapa saat lagi.
        </p>
        <Button size="lg" onClick={retry}>
          Muat ulang
        </Button>
      </main>
    </>
  );
}
