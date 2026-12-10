"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  /** Width the content is laid out at (e.g. 1280 for desktop, 390 for phone). */
  baseWidth: number;
  /** Visible height in base pixels before scaling. */
  baseHeight: number;
  children: ReactNode;
  className?: string;
};

/**
 * Renders children at a fixed "device" width and scales them down to fit
 * the available space — a lightweight, image-free website screenshot.
 */
export default function ScaledFrame({ baseWidth, baseHeight, children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / baseWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseWidth]);

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${baseWidth} / ${baseHeight}` }}
      aria-hidden
      inert
    >
      <div
        className="pointer-events-none absolute left-0 top-0 origin-top-left select-none"
        style={{ width: baseWidth, transform: `scale(${scale})`, opacity: scale ? 1 : 0, transition: "opacity .3s" }}
      >
        {children}
      </div>
    </div>
  );
}
