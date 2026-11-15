import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Menu } from "lucide-react";

const loadSheet = () => import("./NavSheet");
const NavSheet = dynamic(loadSheet, { ssr: false });

// Mobile menu trigger. The sheet (Radix Dialog) is only fetched once someone
// reaches for the button: the chunk starts loading on touch, hover or focus,
// and mounts on the first open.
const NavPopupMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onPointerDown={loadSheet}
        onPointerEnter={loadSheet}
        onFocus={loadSheet}
        onClick={() => {
          setHasOpened(true);
          setIsOpen(true);
        }}
        className="grid size-10 place-items-center rounded-lg outline-none transition-[background-color,transform] duration-150 ease-out hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97]"
      >
        <Menu className="size-5" strokeWidth={1.5} />
      </button>
      {hasOpened && (
        <NavSheet
          open={isOpen}
          onOpenChange={setIsOpen}
          triggerRef={triggerRef}
        />
      )}
    </div>
  );
};

export default NavPopupMenu;
