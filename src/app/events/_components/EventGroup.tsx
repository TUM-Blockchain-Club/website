import type { ClubEvent } from "@/content/site";
import { EventCard } from "./EventCard";

export const EventGroup = ({ title, events }: { title: string; events: ClubEvent[] }) => (
  <div className="flex flex-col gap-4">
    <h3 className="text-accent font-heading text-sm font-bold uppercase tracking-widest">{title}</h3>
    <ul className="grid gap-6 md:grid-cols-2">
      {events.map((event) => (
        <EventCard key={event.title} event={event} />
      ))}
    </ul>
  </div>
);
