import { ArrowRight } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import ServiceInfo from "./ServiceInfo";
import { services, whatsappUrl } from "@/lib/content";
import { revealDelay } from "@/lib/utils";

// The four trades as a numbered, ruled list rather than a row of cards, so the
// page isn't card after card. The closing line points undecided visitors at
// the quickest way in: a photo on WhatsApp.
const Service = () => {
  return (
    <section id="service" className="scroll-mt-16 py-12 md:py-16">
      <Container>
        <div className="flex flex-col gap-10">
          <Heading
            title="What we do"
            intro="Four trades, one team, from the first stone to the last coat of paint"
          />
          <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <ServiceInfo
                key={service.name}
                index={i + 1}
                style={revealDelay(i)}
                title={service.name}
                subtitle={service.description}
              />
            ))}
          </ol>
          <p
            data-reveal
            className="text-pretty text-base text-muted-foreground"
          >
            Not sure which you need?{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 rounded-sm font-medium text-foreground underline decoration-borderColor decoration-2 underline-offset-4 outline-none transition-[text-decoration-color] duration-150 ease-out hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Send us a photo on WhatsApp
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden
              />
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Service;
