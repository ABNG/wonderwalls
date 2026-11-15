import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Stagger for elements that reveal together on scroll (see `data-reveal` in
// app/globals.css). Gaps shrink as the group goes on, so a row of cards reads
// as one motion rather than a metronome.
const revealDelays = [0, 60, 110, 150, 180, 200];
export function revealDelay(index: number) {
  return {
    "--reveal-delay": `${revealDelays[Math.min(index, revealDelays.length - 1)]}ms`,
  } as React.CSSProperties;
}
