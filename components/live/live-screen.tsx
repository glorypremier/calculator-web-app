import { ChevronLeft, ChevronRight, LogOut, Radio } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LivePager } from "./use-live-pager";

type LiveScreenProps = {
  code: string;
  name: string;
  exitHref: string;
  pages: string[];
  pager: LivePager;
  children: ReactNode;
};

function LiveBar({
  code,
  name,
  exitHref,
  pages,
  pager: { page, go, step },
}: Omit<LiveScreenProps, "children">) {
  return (
    <header className="flex shrink-0 items-center gap-2 border-b bg-card px-3 py-2 shadow-sm sm:gap-3 sm:px-4 wide:gap-4 wide:px-5">
      <Image
        src="/images/glory-logo.jpeg"
        alt="Glory Premier Agency"
        width={192}
        height={64}
        priority
        className="h-7 w-21 shrink-0 rounded-md object-cover object-center sm:h-10 sm:w-30"
      />
      <p className="flex items-baseline gap-2 border-l pl-2 whitespace-nowrap sm:pl-3 wide:pl-4">
        <span className="text-lg font-extrabold text-brand-dark">{code}</span>
        <span className="hidden text-sm text-muted-foreground min-[70rem]:wide:inline">
          {name}
        </span>
      </p>

      <nav
        aria-label="Halaman live"
        className="ml-auto flex items-center gap-1.5"
      >
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Halaman sebelumnya"
          disabled={page === 0}
          onClick={() => step(-1)}
          className="hidden wide:inline-flex"
        >
          <ChevronLeft className="size-5" />
        </Button>
        <div className="flex gap-1 rounded-xl bg-accent p-1">
          {pages.map((label, index) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={index === page ? "page" : undefined}
              onClick={() => go(index)}
              className={cn(
                "min-w-9 rounded-lg px-3 py-1.5 text-sm font-semibold text-primary transition",
                index === page &&
                  "bg-primary text-primary-foreground shadow-md",
              )}
            >
              <span className="sm:hidden">{index + 1}</span>
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Halaman berikutnya"
          disabled={page === pages.length - 1}
          onClick={() => step(1)}
          className="hidden wide:inline-flex"
        >
          <ChevronRight className="size-5" />
        </Button>
      </nav>

      <Button
        asChild
        variant="outline"
        size="lg"
        className="text-sm max-md:px-2.5"
      >
        <Link href={exitHref} aria-label="Keluar">
          <LogOut />
          <span className="max-md:hidden">Keluar</span>
        </Link>
      </Button>
    </header>
  );
}

export function LiveScreen({ children, ...bar }: LiveScreenProps) {
  return (
    <div className="flex h-dvh flex-col">
      <LiveBar {...bar} />
      <main
        key={bar.pager.page}
        {...bar.pager.swipe}
        className="flex min-h-0 flex-1 touch-pan-y flex-col overflow-y-auto p-3 wide:p-4"
      >
        {children}
      </main>
    </div>
  );
}

export function LiveModeLink({ href }: { href: string }) {
  return (
    <Button asChild variant="outline" size="lg" className="max-sm:w-full">
      <Link href={href}>
        <Radio />
        Mode live
      </Link>
    </Button>
  );
}
