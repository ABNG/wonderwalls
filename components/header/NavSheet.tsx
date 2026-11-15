import type { RefObject } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import NavMenu from "./NavMenu";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

// The mobile menu sheet. Loaded on demand by NavPopupMenu, so Radix Dialog
// stays out of the initial bundle. The trigger button lives outside the
// Sheet, so focus is returned to it by hand on close.
const NavSheet = ({ open, onOpenChange, triggerRef }: Props) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={"top"}
        className="px-4 pb-6 pt-12"
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          triggerRef.current?.focus();
        }}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>Site sections</SheetDescription>
        </SheetHeader>
        <NavMenu isMobile setIsOpen={onOpenChange} />
      </SheetContent>
    </Sheet>
  );
};

export default NavSheet;
