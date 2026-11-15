import Image from "next/image";
import logoLight from "@/public/logo/logo-light.svg";
import logoDark from "@/public/logo/logo-dark.svg";
import Link from "next/link";
import { cn } from "@/lib/utils";
type Props = {
  isScrolled: boolean;
};

const Logo = ({ isScrolled }: Props) => {
  return (
    <Link
      href="/"
      aria-label="WonderWalls home"
      className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Both marks stay mounted and crossfade, in step with the header's
          200ms colour change, instead of the src snapping mid-transition */}
      <span className="grid">
        <Image
          src={logoLight}
          alt={isScrolled ? "" : "WonderWalls"}
          loading="eager"
          fetchPriority="high"
          className={cn(
            "col-start-1 row-start-1 h-10 w-auto transition-opacity duration-200 ease-out",
            isScrolled && "opacity-0",
          )}
          aria-hidden={isScrolled}
        />
        <Image
          src={logoDark}
          alt={isScrolled ? "WonderWalls" : ""}
          loading="eager"
          className={cn(
            "col-start-1 row-start-1 h-10 w-auto transition-opacity duration-200 ease-out",
            !isScrolled && "opacity-0",
          )}
          aria-hidden={!isScrolled}
        />
      </span>
    </Link>
  );
};

export default Logo;
