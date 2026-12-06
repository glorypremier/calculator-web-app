import { useEffect, useRef, useState, type PointerEvent } from "react";

const SWIPE_DISTANCE = 60;
const KEYBOARD_OWNERS =
  "input, textarea, select, [contenteditable], [role=radiogroup]";

function insideSidewaysScroller(target: EventTarget | null) {
  for (
    let el = target instanceof Element ? target : null;
    el;
    el = el.parentElement
  ) {
    if (
      el.scrollWidth > el.clientWidth &&
      /auto|scroll/.test(getComputedStyle(el).overflowX)
    )
      return true;
  }
  return false;
}

export function useLivePager(count: number) {
  const [page, setPage] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);

  const go = (next: number) => setPage(Math.min(count - 1, Math.max(0, next)));
  const step = (delta: number) =>
    setPage((current) => Math.min(count - 1, Math.max(0, current + delta)));

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (
        event.target instanceof Element &&
        event.target.closest(KEYBOARD_OWNERS)
      )
        return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const swipe = {
    onPointerDown(event: PointerEvent) {
      if (
        event.pointerType !== "mouse" &&
        !insideSidewaysScroller(event.target)
      )
        start.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp(event: PointerEvent) {
      const origin = start.current;
      start.current = null;
      if (!origin) return;
      const dx = event.clientX - origin.x;
      const dy = event.clientY - origin.y;
      if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy)) return;
      step(dx < 0 ? 1 : -1);
    },
    onPointerCancel() {
      start.current = null;
    },
  };

  return { page, go, step, swipe };
}

export type LivePager = ReturnType<typeof useLivePager>;
