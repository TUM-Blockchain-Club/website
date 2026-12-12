import type { Metadata } from "next";
import { Container } from "@/components/container";
import Image from 'next/image';
import  MembershipInfo from "./info/info";
import FAQ from "./faq/faq";
// import ContactPage from "./contact/contact_page";
import { Button } from "@/components/button";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Become a member of TUM Blockchain Club. Our membership is open to all university students in Munich.",
};

export default async function MembershipPage() {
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
                  src="/group_photo_2026.jpg"
                  alt="Our group photo"
                  width={5013}
                  height={2914}
                  quality={95}
                  className="w-full h-auto rounded-2xl"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  preload
                />
              </div>
            </div>
          </section>
        </Container>
        <div className="flex flex-col items-center gap-3 px-4">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Button
              type="button"
              disabled
              buttonType="cta"
              className="px-8 py-4 text-xl justify-center mx-auto"
            >
              Apply Now
            </Button>
          </div>
          <p className="text-center text-sm text-white/80 font-body">
            Applications closed on Sunday, 15 November 2026, 23:59 CET.
          </p>
        </div>
        <Container asChild className="py-0 mt-0 xl:mt-24">
          <section>
            <MembershipInfo />
          </section>
        </Container>
        <Container asChild className="py-0 mt-12 xl:mt-24">
          <section>
            <FAQ />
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
