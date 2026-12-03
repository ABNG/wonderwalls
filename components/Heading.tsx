import { cn } from "@/lib/utils";

type Props = {
  title: string;
  intro?: string;
  className?: string;
  // "dark" for headings on the dark stone band (Contact)
  tone?: "light" | "dark";
};

const Heading = ({ title, intro, className, tone = "light" }: Props) => {
  const dark = tone === "dark";
  return (
    <div data-reveal className={cn("flex flex-col gap-4", className)}>
      <span className="mortar-course" aria-hidden>
        <span />
        <span />
        <span />
      </span>
      <h2
        className={cn(
          "font-display text-4xl font-normal leading-[1.1] tracking-[-0.02em] md:text-[44px]",
          dark ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "max-w-xl text-pretty text-base",
            dark ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
};

export default Heading;
