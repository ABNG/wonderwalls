import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = Omit<React.ComponentProps<typeof Link>, "children"> & {
  text: string;
};

// Adapted from 21st.dev's Interactive Hover Button (dillionverma / Magic UI).
// A link, not a <button>, since every CTA here navigates. At rest: the yellow
// accent with a small ink dot before the label. On hover or keyboard focus the
// dot grows into a cream fill, the label slides out and label + arrow slide
// in. Transform and opacity only, so it stays on the compositor. With reduced
// motion nothing slides or grows; the dot just turns cream.
const InteractiveHoverButton = ({ text, className, ...props }: Props) => {
  return (
    <Link
      className={cn(
        "group relative inline-flex h-12 w-fit items-center overflow-hidden rounded-[10px] bg-borderColor pl-9 pr-6 font-medium text-[#1f1b16] outline-none transition-transform duration-150 ease-out focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f1b16] active:scale-[0.97]",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="absolute left-5 top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#1f1b16] transition-[transform,background-color] duration-500 ease-out group-hover:bg-[#fdfbf7] group-focus-visible:bg-[#fdfbf7] motion-safe:group-hover:scale-[60] motion-safe:group-focus-visible:scale-[60]"
      />
      <span className="relative transition-[transform,opacity] duration-300 ease-out motion-safe:group-hover:translate-x-10 motion-safe:group-hover:opacity-0 motion-safe:group-focus-visible:translate-x-10 motion-safe:group-focus-visible:opacity-0">
        {text}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 z-10 flex translate-x-10 items-center justify-center gap-2 opacity-0 transition-[transform,opacity] duration-300 ease-out motion-safe:group-hover:translate-x-0 motion-safe:group-hover:opacity-100 motion-safe:group-focus-visible:translate-x-0 motion-safe:group-focus-visible:opacity-100"
      >
        {text}
        <ArrowRight className="size-4" strokeWidth={1.75} />
      </span>
    </Link>
  );
};

export { InteractiveHoverButton };
