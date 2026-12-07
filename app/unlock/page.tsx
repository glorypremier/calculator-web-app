import type { Metadata } from "next";
import Image from "next/image";
import { UnlockForm } from "./unlock-form";

export const metadata: Metadata = { title: "Masuk" };

export default function UnlockPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
        <Image
          src="/images/glory-logo.jpeg"
          alt="Glory Premier Agency"
          width={192}
          height={64}
          priority
          className="h-10 w-30 rounded-md object-cover object-center"
        />
        <div className="space-y-1">
          <h1 className="text-lg font-extrabold text-brand-dark">Akses agen</h1>
          <p className="text-sm text-muted-foreground">
            Masukkan kata sandi untuk membuka kalkulator.
          </p>
        </div>
        <UnlockForm />
      </div>
    </main>
  );
}
