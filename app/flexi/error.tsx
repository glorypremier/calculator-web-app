"use client";

import { DataError } from "@/components/data-error";

export default function FlexiError({ retry }: { retry: () => void }) {
  return <DataError subject="kontribusi" retry={retry} />;
}
