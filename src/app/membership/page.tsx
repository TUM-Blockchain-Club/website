import type { Metadata } from "next";
import { Container } from "@/components/container";
import Image from 'next/image';
import  MembershipInfo from "./info/info";
import FAQ from "./faq/faq";
// import ContactPage from "./contact/contact_page";
import { ApplicationStatus } from "./ApplicationStatus";
import { BRAND_NAME, PHOTOS } from "@/content/site";
import { fetchActiveMemberCount } from "@/service/memberData";
import { fetchRecruitingCycle, toPublicCycle } from "@/service/recruiting";

// The recruiting cycle is cached for 60 seconds; re-render as often.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Membership",
  description:
    `Become a member of ${BRAND_NAME}. Our membership is open to all university students in Munich.`,
};

export default async function MembershipPage() {
    const [activeMembers, recruitingCycle] = await Promise.all([
      fetchActiveMemberCount(),
      fetchRecruitingCycle(),
    ]);
    const cycle = toPublicCycle(recruitingCycle);

    return (
      <div>
        {/* <TeamConstellation className="absolute left-1/2 pt-[0px] -translate-x-1/2 -translate-y-1/4 mix-blend-screen -z-0" /> */}
        <Container
          asChild
          className="pt-[200px] lg:mb-12 relative text-foreground flex flex-col"
        >
          <section>
            <div className="flex flex-col gap-4 lg:gap-2">
              <h1 className="text-4xl text-center lg:text-center lg:text-[64px] font-heading font-bold leading-tight">
                Become a Member
              </h1>
              <p className="text-white text-md lg:text-lg text-center font-body tracking-wide">
                Our membership is open to all university students in Munich!
              </p>
              <div className="w-full mt-8 mb-12 lg:mb-0">
                <Image
                  src={PHOTOS.membershipGroup.src}
                  alt={PHOTOS.membershipGroup.alt}
                  width={PHOTOS.membershipGroup.width}
                  height={PHOTOS.membershipGroup.height}
                  quality={95}
                  className="w-full h-auto rounded-2xl"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  preload
                />
              </div>
            </div>
          </section>
        </Container>
        <ApplicationStatus cycle={cycle} className="px-4" />
        <Container asChild className="py-0 mt-0 xl:mt-24">
          <section>
            <MembershipInfo cycle={cycle} />
          </section>
        </Container>
        <Container asChild className="py-0 mt-12 xl:mt-24">
          <section>
            <FAQ activeMembers={activeMembers} cycle={cycle} />
          </section>
        </Container>
        {/* <Container asChild className="py-0 mt-12 xl:mt-24">
          <section>
            <ContactPage/>
          </section>
        </Container> */}
      </div>
    );
  }
