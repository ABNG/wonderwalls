"use client";
import { useEffect } from "react";

// Reveals `[data-reveal]` elements once, as they scroll into view. Renders
// nothing; sections stay server components and only carry the attribute.
// Anything already on screen (or scrolled past, e.g. after loading /#contact)
// at mount is left alone, so nothing flickers after hydration.
const ScrollRevealClient = () => {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-reveal", "shown");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.setAttribute("data-reveal", "hidden");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return null;
};

export default ScrollRevealClient;
