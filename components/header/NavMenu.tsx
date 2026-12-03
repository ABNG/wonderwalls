import { cn } from "@/lib/utils";
import MenuItem from "./MenuItem";
import useActiveSection from "@/hooks/useActiveSection";
import { navLinks } from "@/lib/nav";

type Props = {
  isMobile?: boolean;
  setIsOpen?: (isOpen: boolean) => void;
};

const NavMenu = ({ isMobile, setIsOpen }: Props) => {
  const active = useActiveSection();
  return (
    <ul
      className={cn("hidden items-center gap-6 md:flex", {
        "flex flex-col items-start gap-1 text-foreground": isMobile,
      })}
    >
      {navLinks.map(([text, link]) => (
        <MenuItem
          key={link}
          text={text}
          link={link}
          isMobile={isMobile}
          selected={link === `/${active}`}
          onClick={() => {
            if (isMobile) {
              setIsOpen?.(false);
            }
          }}
        />
      ))}
    </ul>
  );
};

export default NavMenu;
