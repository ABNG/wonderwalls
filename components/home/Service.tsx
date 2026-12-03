import { ArrowUpRight, MessageCircle } from "lucide-react";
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
          {/* Closing row of the ledger: same rule as the trades above, the
              question on the left, the way in on the right. */}
          <div
            data-reveal
            className="-mt-2 flex flex-col gap-3 border-t border-foreground/15 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
          >
            <div className="flex flex-col gap-1">
              <p className="font-display text-xl leading-snug text-foreground">
                Not sure which you need?
              </p>
              <p className="text-pretty text-sm text-muted-foreground">
                Send a photo of the wall or room and we will point you to the
                right trade
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-auto"
            >
              <MessageCircle
                className="size-[18px] text-stone-ink"
                strokeWidth={1.75}
                aria-hidden
              />
              {/* Yellow rule at rest; on hover an ink rule draws over it
                  from the left (transform only, like the nav underline). */}
              <span className="relative pb-0.5 before:absolute before:inset-x-0 before:-bottom-0.5 before:h-0.5 before:rounded-full before:bg-borderColor after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-foreground after:transition-transform after:ease-out after:[transition-duration:250ms] group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:after:transition-none">
                Send us a photo on WhatsApp
              </span>
              <ArrowUpRight
                className="size-4 text-subtle transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                strokeWidth={1.75}
                aria-hidden
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Service;
