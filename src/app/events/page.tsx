import type { Metadata } from "next";
import { Container } from "@/components/container";
import { YardCalendar } from "./YardCalendar";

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

      <Container asChild className="py-12 rounded-2xl">
        <section className="flex justify-center items-center">
          <div className="w-full">
            <YardCalendar />
          </div>
        </section>
      </Container>
    </div>
  );
}