import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { BRAND_NAME, ClubEvent, LINKS, RECENT_EVENTS, UPCOMING_EVENTS } from "@/content/site";
import { YardCalendar } from "./YardCalendar";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Discover upcoming blockchain events, hackathons, conferences, and community gatherings from across the ecosystem.",
};

const EventCard = ({ event }: { event: ClubEvent }) => (
  <li className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1d1b36]/70">
    {event.image && (
      <div className="relative aspect-[16/9] w-full">
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          quality={90}
          className="object-cover"
        />
      </div>
    )}
    <div className="flex flex-1 flex-col gap-2 p-6">
      <h3 className="font-heading text-lg font-bold text-white">{event.title}</h3>
      <p className="font-body text-sm text-white/80">{event.when}</p>
      {event.description && <p className="font-body text-sm text-white/90">{event.description}</p>}
      <a
        href={event.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-11 w-fit items-center font-body text-sm font-bold text-white underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {event.linkLabel}
        <span className="sr-only">: {event.title}</span>
      </a>
    </div>
  </li>
);

const EventGroup = ({ title, events }: { title: string; events: ClubEvent[] }) => (
  <div className="flex flex-col gap-4">
    <h3 className="text-accent font-heading text-sm font-bold uppercase tracking-widest">{title}</h3>
    <ul className="grid gap-6 md:grid-cols-2">
      {events.map((event) => (
        <EventCard key={event.title} event={event} />
      ))}
    </ul>
  </div>
);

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
            className="inline-flex min-h-11 w-fit items-center font-body font-bold text-white underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
