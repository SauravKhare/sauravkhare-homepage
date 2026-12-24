"use client";

import { useEffect, useRef } from "react";

export function MonumentQuote({ lines }: { lines: string[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const spot = spotRef.current;
    if (!root || !spot) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const noHover = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;

    if (reduceMotion || noHover) {
      root.classList.add("is-static");
      return;
    }

    let frame = 0;

    function handleMove(event: PointerEvent) {
      const rect = root!.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        spot!.style.setProperty("--spot-x", `${x}%`);
        spot!.style.setProperty("--spot-y", `${y}%`);
      });
    }
    function handleEnter() {
      spot!.style.setProperty("--spot-opacity", "1");
    }
    function handleLeave() {
      spot!.style.setProperty("--spot-opacity", "0");
    }

    root.addEventListener("pointermove", handleMove);
    root.addEventListener("pointerenter", handleEnter);
    root.addEventListener("pointerleave", handleLeave);
    return () => {
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerenter", handleEnter);
      root.removeEventListener("pointerleave", handleLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="quote-torch" aria-hidden="true">
      <p className="quote-base">
        {lines.map((line, index) => (
          <span key={`${line}-${index}`}>
            {line}
            {index < lines.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
      <p ref={spotRef} className="quote-spot">
        {lines.map((line, index) => (
          <span key={`${line}-${index}`}>
            {line}
            {index < lines.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
    </div>
  );
}
