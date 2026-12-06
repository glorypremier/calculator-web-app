"use client";

import { DataError } from "@/components/data-error";

export default function MccpError({ retry }: { retry: () => void }) {
  return <DataError subject="premi" retry={retry} />;
}
