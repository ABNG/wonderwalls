import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Container from "../Container";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import Heading from "../Heading";
import ContactUsInfo from "./ContactUsInfo";
import { address, email, phone, whatsappUrl } from "@/lib/content";
import { revealDelay } from "@/lib/utils";

// What makes a first message quotable. Plain guidance, no promises.
const helpful = [
  "A photo of the wall, room or house",
  "Rough size, or the number of rooms",
  "Your area, e.g. Alsancak or Lapta",
];

// The closing band: dark stone like the hero, so the page is bookended and the
// last thing a visitor sees is the way to reach the team. Runs straight into
// the dark footer.
const ContactUs = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#1f1b16] py-16 text-white md:py-24"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div className="flex flex-col gap-8">
            <Heading
              tone="dark"
              title="Start your project"
              intro="Tell us about the wall, room or house you have in mind and we will get back to you"
            />
            <div
              data-reveal
              style={revealDelay(1)}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium text-white">
                  Helpful to include
                </p>
                <ul className="flex flex-col gap-2 text-sm text-white/70">
                  {helpful.map((item) => (
                    <li key={item} className="flex items-baseline gap-3">
                      <span
                        aria-hidden
                        className="h-1 w-3 shrink-0 translate-y-[-3px] rounded-[1px] bg-borderColor"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <InteractiveHoverButton
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                text="Message us on WhatsApp"
              />
            </div>
          </div>
          <ul
            data-reveal
            style={revealDelay(2)}
            className="flex flex-col divide-y divide-white/10 self-start overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10"
          >
            <ContactUsInfo
              icon={MessageCircle}
              title="WhatsApp"
              detail={phone.english.display}
              href={whatsappUrl}
              external
            />
            <ContactUsInfo
              icon={Phone}
              title={`English · ${phone.english.name}`}
              detail={phone.english.display}
              href={`tel:${phone.english.tel}`}
            />
            <ContactUsInfo
              icon={Phone}
              title={`Turkish · ${phone.turkish.name}`}
              detail={phone.turkish.display}
              href={`tel:${phone.turkish.tel}`}
            />
            <ContactUsInfo
              icon={Mail}
              title="Email"
              detail={email}
              href={`mailto:${email}`}
            />
            <ContactUsInfo icon={MapPin} title="Based in" detail={address} />
          </ul>
        </div>
      </Container>
    </section>
  );
};

export default ContactUs;
