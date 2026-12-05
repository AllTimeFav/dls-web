import React from "react";
import { cn } from "@/lib/utils";

export function AnimatedBorderBeam({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "dls-border-beam pointer-events-none absolute inset-0 rounded-[inherit]",
        className
      )}
    />
  );
}
