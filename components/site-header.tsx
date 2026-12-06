import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type SiteHeaderProps = {
  title: string;
  children?: ReactNode;
};

export function SiteHeader({ title, children }: SiteHeaderProps) {
  return (
    <header className="z-50 border-b bg-card shadow-sm sm:sticky sm:top-0">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:h-20 sm:flex-nowrap sm:px-6 sm:py-0 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Kembali ke beranda" className="shrink-0">
            <Image
              src="/images/glory-logo.jpeg"
              alt="Glory Premier Agency"
              width={192}
              height={64}
              priority
              className="h-12 w-36 rounded-lg object-cover object-center sm:h-16 sm:w-48"
            />
          </Link>
          <span className="hidden border-l pl-3 text-lg font-extrabold tracking-tight text-primary lg:block">
            {title}
          </span>
        </div>
        {children && <div className="w-full sm:w-auto">{children}</div>}
      </div>
    </header>
  );
}
