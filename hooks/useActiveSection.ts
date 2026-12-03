import { useEffect, useState } from "react";

// Returns the section currently being read, as "#id" ("" while the hero, which
// has no id, fills the reading line). Nav items compare their link against it,
// so entries can be added, removed or hidden without an index mapping.
//
// The reading line is a thin band 40% down the viewport: whichever
// `main section[id]` crosses it is active. Sections are contiguous, so at most
// one does. At the very bottom of the page the last section wins, since a
// short final section may never reach the line.
const useActiveSection = (): string => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const crossing = new Set<string>();
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const id = atBottom
        ? sections[sections.length - 1].id
        : sections.find((s) => crossing.has(s.id))?.id;
      setActive(id ? `#${id}` : "");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (entry.isIntersecting) crossing.add(id);
          else crossing.delete(id);
        }
        update();
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return active;
};

export default useActiveSection;
