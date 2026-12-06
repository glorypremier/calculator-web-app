"use client";

import { DataError } from "@/components/data-error";

export default function MiuhcError({ retry }: { retry: () => void }) {
  return <DataError subject="premi" retry={retry} />;
}
