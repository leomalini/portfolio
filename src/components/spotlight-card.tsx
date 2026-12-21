"use client";
import { type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card com um brilho que segue o cursor. */
export const SpotlightCard = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      onMouseMove={onMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-2xl border bg-card transition-colors hover:border-primary/40",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--x) var(--y), hsl(var(--primary) / 0.12), transparent 70%)",
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};
