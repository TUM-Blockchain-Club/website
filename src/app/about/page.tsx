import type { Metadata } from "next";
import { Container } from "@/components/container";
import Image from "next/image";
import { fetchMembers, fetchDepartments } from "@/service/memberData";
import ClubStructure from "./club-structure/ClubStructure";
import OurTeam from "./team/Team";
import { PHOTOS } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Advancing the student blockchain ecosystem and creating a community of academics, students and professionals supporting each other on their missions to use blockchain for good.",
};

export default async function AboutPage() {
  const departments = await fetchDepartments();
  const members = await fetchMembers(departments);

  return (
    <div>
      {/* <TeamConstellation className="absolute left-1/2 pt-[0px] -translate-x-1/2 -translate-y-1/4 mix-blend-screen -z-0" /> */}
      <Container asChild className="pt-[200px] relative text-foreground flex flex-col">
        <section>
          <div className="flex flex-col gap-2 lg:gap-4">
            <h1 className="text-4xl text-left lg:text-start lg:text-[64px] font-heading font-bold leading-tight">
              About Us
            </h1>
            <p className="font-body text-left lg:text-start text-md lg:text-lg">
              Advancing the student blockchain ecosystem and creating a <br />
              community of academics, students and professionals supporting <br />
              each other on their missions to use blockchain for good.
            </p>
          </div>
          <div className="w-full mt-10 lg:mt-14">
            <Image
              src={PHOTOS.teamBanner.src}
              alt={PHOTOS.teamBanner.alt}
              width={PHOTOS.teamBanner.width}
              height={PHOTOS.teamBanner.height}
              quality={95}
              className="w-full h-auto rounded-2xl"
              sizes="(max-width: 1024px) 100vw, 1024px"
              preload
            />
          </div>
        </section>
      </Container>
      {/* <Container asChild className="py-12 mt-12 xl:mt-24">
        <section>
          <Timeline />
        </section>
      </Container> */}
      <Container asChild className="py-12 mt-12 xl:mt-24">
        <section>
          <ClubStructure departments={departments} />
        </section>
      </Container>
      <Container asChild className="py-12 mt-12 xl:mt-24">
        <section id="team" className="scroll-mt-32">
          <OurTeam members={members} departments={departments} />
        </section>
      </Container>
    </div>
  );
}

