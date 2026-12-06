"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const range = (from: number, to: number) =>
  from === to ? String(from) : `${from}–${to}`;

function slideStep(track: HTMLElement) {
  const [a, b] = track.children as HTMLCollectionOf<HTMLElement>;
  return b ? b.offsetLeft - a.offsetLeft : track.clientWidth;
}

function readView(track: HTMLElement) {
  const step = slideStep(track);
  return {
    first: Math.round(track.scrollLeft / step),
    visible: Math.max(1, Math.round(track.clientWidth / step)),
  };
}

export function Carousel({
  label,
  itemLabel,
  itemClassName,
  children,
}: {
  label: string;
  itemLabel: string;
  itemClassName?: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const [view, setView] = useState({ first: 0, visible: 1 });
  const lastFirst = Math.max(0, items.length - view.visible);
  const measure = () => setView(readView(track.current!));
  const show = (index: number) =>
    track.current!.scrollTo({
      left: index * slideStep(track.current!),
      behavior: "smooth",
    });

  useEffect(() => {
    const el = track.current!;
    const observer = new ResizeObserver(() => setView(readView(el)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-roledescription="carousel" aria-label={label}>
      {lastFirst > 0 && (
        <div className="mb-3 flex items-center gap-3">
          <p className="mr-auto text-sm font-semibold text-muted-foreground">
            {itemLabel}{" "}
            {range(
              view.first + 1,
              Math.min(view.first + view.visible, items.length),
            )}{" "}
            dari {items.length}
          </p>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Sebelumnya"
            disabled={view.first === 0}
            onClick={() => show(view.first - 1)}
          >
            <ChevronLeft className="size-5" />
          </Button>
          <div className="flex gap-1.5">
            {Array.from({ length: lastFirst + 1 }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Ke ${itemLabel.toLowerCase()} ${index + 1}`}
                aria-current={index === view.first ? "true" : undefined}
                onClick={() => show(index)}
                className={cn(
                  "size-2.5 rounded-full bg-primary/25 transition",
                  index === view.first && "w-6 bg-primary",
                )}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Berikutnya"
            disabled={view.first >= lastFirst}
            onClick={() => show(view.first + 1)}
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      )}

      <div
        ref={track}
        onScroll={measure}
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <div
            key={index}
            aria-roledescription="slide"
            aria-label={`${itemLabel} ${index + 1} dari ${items.length}`}
            className={cn(
              "relative flex shrink-0 snap-start *:flex-1",
              itemClassName,
            )}
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
