import Container from "../Container";
import { address } from "@/lib/content";

// One quiet line on the dark stone, continuing the Contact band above it.
const Footer = () => {
  return (
    <footer className="bg-[#1f1b16] text-sm text-white/60">
      <Container>
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 sm:flex-row">
          <p>© {new Date().getFullYear()} WonderWalls</p>
          <p>{address}</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
