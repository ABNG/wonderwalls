import { hasProjects, hasTestimonials } from "@/lib/content";

// [label, link, shown]. Each link points at a section id in app/page.tsx.
// Work and Clients appear once they have content. Shared by the header nav
// and the footer.
export const navBarOptions: [string, string, boolean][] = [
  ["Home", "/", true],
  ["About", "/#about", true],
  ["Services", "/#service", true],
  ["Work", "/#work", hasProjects],
  ["Clients", "/#client", hasTestimonials],
  ["Contact", "/#contact", true],
];

export const navLinks = navBarOptions.filter(([, , shown]) => shown);
