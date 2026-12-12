"use client";

import { Container } from "@/components/container";
import { CtaPair } from "@/components/cta_pair";
import { ThreeJSGlobe } from "@/components/globe";
import { NewsletterSignup } from "@/components/newsletter";
import { PartnerMarquee } from "@/components/partner_marquee";
import {
  BRAND_NAME,
  CTA,
  DEPARTMENTS,
  FAMILY_GALLERY,
  PARTNERS_CAPTION,
  PARTNERS_ROW_1,
  PARTNERS_ROW_2,
  SiteImage,
  TUM_RANKING,
} from "@/content/site";
import { SlideShow } from "./slideshow";
import Image from "next/image";
import classNames from "classnames";
import { useEffect, useState } from "react";

export interface HomeViewProps {
  /** Board plus members, from the member data. null when unavailable. */
  activeMembers: number | null;
}

export function HomeView({ activeMembers }: HomeViewProps) {
  const [galleryImageWidth, setGalleryImageWidth] = useState(350 * 3 / 4);
  const [galleryImageHeight, setGalleryImageHeight] = useState(264 * 3 / 4);
  
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setGalleryImageWidth(isMobile ? (350 * 3 / 4) * 0.7 : 350 * 3 / 4);
      setGalleryImageHeight(isMobile ? (264 * 3 / 4) * 0.7 : 264 * 3 / 4);
    };
    
    handleResize(); // Set initial size
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const galleryTile = (index: number, className?: string) => {
    const image: SiteImage = FAMILY_GALLERY[index];
    return (
      <Image
        src={image.src}
        width={galleryImageWidth}
        height={galleryImageHeight}
        alt={image.alt}
        className={classNames("object-cover shrink-0", className)}
      />
    );
  };

  return (
    <div>
      <ThreeJSGlobe className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 mix-blend-screen -z-10" />
      <Container asChild className="min-h-[75vh] pt-96 lg:pt-[550px] relative text-foreground flex flex-col gap-28">
        <section>
          <div className="flex flex-col gap-2 lg:gap-4">
            <h1 className="text-4xl text-center lg:text-start lg:text-[64px] font-heading font-bold leading-tight">
              Empowering<br />People&apos;s Technology
            </h1>
            <p className="font-body text-center lg:text-start text-md lg:text-xl">
              {BRAND_NAME} is fostering innovation through education,
              <br className="hidden lg:block" />collaboration, and the transformative power of blockchain.
            </p>
            <CtaPair primary={CTA.join} secondary={CTA.becomePartner} className="mt-10 lg:mt-3" />
            <NewsletterSignup
              variant="inline"
              source="website-hero"
              className="mt-8 max-w-xl self-center lg:self-start"
            />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-accent uppercase font-heading font-bold tracking-widest text-sm text-center lg:text-start">
              Collaborated with
            </h3>
            <p className="font-body text-sm text-white/70 text-center lg:text-start">
              {PARTNERS_CAPTION}
            </p>
            <PartnerMarquee rows={[PARTNERS_ROW_1, PARTNERS_ROW_2]} className="mt-6" />
          </div>
        </section>
      </Container>
      <Container asChild className="py-12 mt-12 xl:mt-24">
        <section>
          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-accent uppercase font-heading font-bold tracking-widest text-center lg:text-start">
                What we are
              </h3>
              <h1 className="text-3xl text-center lg:text-start lg:text-[48px] font-heading font-bold leading-tight">
                More than a student club,
                <br /> Less than a corporate
              </h1>
            </div>
            <div className="w-full lg:hidden">
              <Image
                src="/group_photo_stage.jpg"
                alt={`${BRAND_NAME} group photo`}
                width={4329}
                height={1676}
                quality={95}
                className="w-full h-auto rounded-2xl"
                sizes="100vw"
              />
            </div>
            <p className="font-body text-center lg:text-start text-md lg:text-lg">
              {BRAND_NAME} is a legally registered non-profit organization under German law and an officially accredited student club at the
              Technical University of Munich. Our mission extends beyond academics: we are committed to shaping the future of blockchain
              technology through impactful education, events, and collaborations. With a strong foundation and serious intent, we aim to leave a
              lasting mark on the global blockchain ecosystem.
            </p>
          </div>
          <div className="w-full hidden lg:block mt-20">
            <Image
              src="/group_photo_stage.jpg"
              alt={`${BRAND_NAME} group photo`}
              width={4329}
              height={1676}
              quality={95}
              className="w-full h-auto rounded-2xl"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </section>
      </Container>
      <Container asChild className="py-12 mt-12 xl:mt-24">
        <section>
          <div className="flex flex-col gap-4 lg:gap-6 w-full">
            <div className="flex flex-col gap-2 w-full justify-center items-center">
              <h3 className="text-accent text-center uppercase font-heading font-bold tracking-widest lg:text-start">
                Our Vision
              </h3>
              <h1 className="text-3xl text-center lg:text-start lg:text-[48px] font-heading font-bold leading-tight">
                Value-driven Community
              </h1>
            </div>
            <p className="font-body text-center text-md lg:text-lg">
              We create lasting impact by connecting top students with every part of the blockchain ecosystem.
            </p>
          </div>
          <div className="w-full h-[500px] mt-10 lg:mt-20">
            <SlideShow />
          </div>
        </section>
      </Container>
      <Container asChild className="py-12 mt-12 xl:mt-24">
        <section>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-8 lg:gap-0 lg:flex-row">
              <div className="flex flex-col gap-4 lg:gap-6 w-full lg:w-1/2 lg:pt-12">
                <div className="flex flex-col gap-2">
                  <h3 className="text-accent text-center uppercase font-heading font-bold tracking-widest lg:text-start">
                    More than a group of students
                  </h3>
                  <h1 className="text-3xl text-center lg:text-start lg:text-[48px] font-heading font-bold leading-tight">
                    A Growing Family
                  </h1>
                </div>
                <p className="font-body text-center lg:text-start text-md lg:text-lg">
                  With {activeMembers ?? "our"} active members across {DEPARTMENTS.length} departments, we are the
                  biggest student-run blockchain club in Germany.
                </p>
                <CtaPair primary={CTA.meetTheTeam} secondary={CTA.howToJoin} className="mt-10 lg:mt-3" />
              </div>
              <div className="w-full lg:w-1/2 flex flex-col gap-4" id={"side-gallery"}>
                <div className="flex gap-4 overflow-x-hidden justify-center lg:justify-start lg:ps-8">
                  {galleryTile(0)}
                  {galleryTile(1)}
                  {galleryTile(8, "block lg:hidden")}
                </div>
                <div className="flex gap-4 overflow-x-hidden justify-center lg:justify-start">
                  {galleryTile(2)}
                  {galleryTile(3)}
                </div>
              </div>
            </div>
            <div className="flex gap-4 overflow-x-hidden justify-center" id="bottom-gallery">
              {galleryTile(4)}
              {galleryTile(5)}
              {galleryTile(6)}
              {galleryTile(7)}
              {galleryTile(8, "hidden lg:block")}
            </div>
          </div>
        </section>
      </Container>
      <Container asChild className="py-12 mt-12 xl:mt-24">
        <section>
          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-accent uppercase font-heading font-bold tracking-widest text-center lg:text-start">
                Open For Collaboration
              </h3>
              <h1 className="text-3xl text-center lg:text-start lg:text-[48px] font-heading font-bold leading-tight">
                From the best,
                <br />For the best
              </h1>
            </div>
            <p className="font-body text-center lg:text-start lg:text-lg">
              As an accredited student club at the Technical University of Munich (TUM), the {BRAND_NAME} is
              driven by a team of dedicated TUM students. Our members are distinguished by their excellence in the field,
              embodying the problem-solving spirit and innovative thinking that TUM is renowned for. {TUM_RANKING}
            </p>
            <CtaPair primary={CTA.becomePartner} secondary={CTA.emailPartnerships} className="mt-10 lg:mt-3" />
          </div>
        </section>
      </Container>
    </div>
  );
}
