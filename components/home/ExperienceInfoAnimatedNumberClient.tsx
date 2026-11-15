"use client";
import { useEffect, useRef } from "react";

type Props = {
  count: number;
};

const DURATION = 1200;
const format = (n: number) => Math.round(n).toLocaleString("en-US");
// Same curve as the site's --ease-out, cubic-bezier(0.23, 1, 0.32, 1),
// approximated as an exponential ease-out: fast start, long gentle settle.
const easeOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

// The server renders the real figure, so crawlers and no-JS readers see
// "1,200" rather than "0". On the client, a figure that starts off screen
// resets to 0 and counts up once, the first time it scrolls into view. One on
// screen at mount is left alone, so nothing flickers after hydration.
// Writes straight to the DOM from rAF: no animation library, no re-renders.
const ExperienceInfoAnimatedNumberClient = ({ count }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.textContent = format(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION, 1);
          el.textContent = format(count * easeOut(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "-80px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = format(count);
    };
  }, [count]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(count)}
    </span>
  );
};

export default ExperienceInfoAnimatedNumberClient;
