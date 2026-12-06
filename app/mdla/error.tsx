"use client";

import { DataError } from "@/components/data-error";

export default function MdlaError({ retry }: { retry: () => void }) {
  return <DataError subject="premi" retry={retry} />;
}
