import type { Metadata } from "next";
import { Container } from "@/components/container";
import { BRAND_NAME, LINKS, RECENT_EVENTS, UPCOMING_EVENTS } from "@/content/site";
import { EventGroup } from "./_components/EventGroup";
import { YardCalendar } from "./_components/YardCalendar";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Discover upcoming blockchain events, hackathons, conferences, and community gatherings from across the ecosystem.",
};

export default function EventsPage() {
  return (
    <div>
      <Container
        asChild
        className="pt-[200px] relative text-foreground flex flex-col"
      >
        <section>
          <div className="flex flex-col gap-2 lg:gap-4 mb-12">
            <h1 className="text-4xl text-left lg:text-start lg:text-[64px] font-heading font-bold leading-tight">
              Events
            </h1>
            <p className="font-body text-left lg:text-start text-md lg:text-lg">
              Discover upcoming blockchain events, hackathons, conferences, and community
              <br />
              gatherings from across the ecosystem.
            </p>
          </div>
        </section>
      </Container>

      <Container asChild className="py-12">
        <section aria-labelledby="club-events-title" className="flex flex-col gap-10">
          <h2 id="club-events-title" className="font-heading text-3xl font-bold lg:text-[48px] leading-tight">
            From {BRAND_NAME}
          </h2>
          <EventGroup title="Upcoming" events={UPCOMING_EVENTS} />
          <EventGroup title="Recent" events={RECENT_EVENTS} />
          <a
            href={LINKS.youtubeVideos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-fit items-center font-body font-bold text-white underline underline-offset-4 hover:decoration-2 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Watch talks on YouTube
          </a>
        </section>
      </Container>

      <Container asChild className="py-12">
        <section aria-labelledby="ecosystem-calendar-title" className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="ecosystem-calendar-title" className="font-heading text-3xl font-bold lg:text-[48px] leading-tight">
              Ecosystem calendar
            </h2>
            <p className="font-body text-md lg:text-lg">
              Selected blockchain events from across Europe, curated by Pulse.
            </p>
          </div>
          <div className="w-full rounded-2xl">
            <YardCalendar />
          </div>
        </section>
      </Container>
    </div>
  );
}
