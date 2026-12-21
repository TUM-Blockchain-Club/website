'use client'

import { Container } from '@/components/container'
import { CtaPair } from '@/components/cta-pair'
import { Globe } from '@/components/globe'
import { HeroCta } from '@/components/hero-cta'
import { PartnerLogos } from '@/components/partner-logos'
import { PhotoWall } from '@/components/photo-wall'
import {
  BRAND_NAME,
  CTA,
  DEPARTMENTS,
  FEATURED_PARTNERS,
  HERO_SOCIALS,
  PHOTOS,
  PHOTO_WALL,
  TUM_RANKING,
} from '@/content/site'
import { VisionSlideshow } from './VisionSlideshow'
import Image from 'next/image'

export interface HomeViewProps {
  /** Board plus members, from the member data. null when unavailable. */
  activeMembers: number | null
}

export function HomeView({ activeMembers }: HomeViewProps) {
  return (
    // --hero-shift lifts the hero and the globe together on short desktop
    // windows, so the calls to action and the "Follow us" line fit on the
    // first screen (hero content is about 370 px tall). 0 from 950 px up.
    <div className="[--hero-shift:0px] lg:[--hero-shift:clamp(-240px,calc(100svh_-_950px),0px)]">
      <Globe className="absolute left-1/2 top-[var(--hero-shift)] -translate-x-1/2 -translate-y-1/2 mix-blend-screen -z-10" />
      <Container
        asChild
        className="min-h-[75vh] pt-96 lg:pt-[calc(550px_+_var(--hero-shift))] relative text-foreground flex flex-col gap-28"
      >
        <section>
          <div className="flex flex-col gap-5">
            <h1 className="text-4xl text-center lg:text-start lg:text-[72px] font-heading font-bold leading-[1.05] tracking-tight">
              Germany&apos;s Leading Blockchain
              <br className="hidden sm:block" /> Student Initiative
            </h1>
            <p className="font-body text-center lg:text-start text-md lg:text-xl text-white/85">
              {BRAND_NAME} is fostering innovation through education,
              <br className="hidden lg:block" /> collaboration, and the transformative power of blockchain.
            </p>
            <HeroCta primary={CTA.getInTouch} socials={HERO_SOCIALS} className="mt-6" />
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-accent uppercase font-heading font-bold tracking-widest text-sm text-center lg:text-start">
              Collaborated with
            </h3>
            <PartnerLogos partners={FEATURED_PARTNERS} className="py-5" />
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
                src={PHOTOS.teamBanner.src}
                alt={PHOTOS.teamBanner.alt}
                width={PHOTOS.teamBanner.width}
                height={PHOTOS.teamBanner.height}
                quality={95}
                className="w-full h-auto rounded-2xl"
                sizes="100vw"
              />
            </div>
            <p className="font-body text-center lg:text-start text-md lg:text-lg">
              {BRAND_NAME} is a legally registered non-profit organization under German law and an officially accredited
              student club at the Technical University of Munich. Our mission extends beyond academics: we are committed
              to shaping the future of blockchain technology through impactful education, events, and collaborations.
              With a strong foundation and serious intent, we aim to leave a lasting mark on the global blockchain
              ecosystem.
            </p>
          </div>
          <div className="w-full hidden lg:block mt-20">
            <Image
              src={PHOTOS.teamBanner.src}
              alt={PHOTOS.teamBanner.alt}
              width={PHOTOS.teamBanner.width}
              height={PHOTOS.teamBanner.height}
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
            <VisionSlideshow />
          </div>
        </section>
      </Container>
      <section className="py-12 mt-12 xl:mt-24">
        <Container className="flex flex-col gap-4 lg:gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-accent text-center uppercase font-heading font-bold tracking-widest lg:text-start">
              More than a group of students
            </h3>
            <h1 className="text-3xl text-center lg:text-start lg:text-[48px] font-heading font-bold leading-tight">
              A Growing Family
            </h1>
          </div>
          <p className="font-body text-center lg:text-start text-md lg:text-lg">
            With {activeMembers ?? 'our'} active members across {DEPARTMENTS.length} departments, we are the biggest
            student-run blockchain club in Germany.
          </p>
          <CtaPair primary={CTA.meetTheTeam} secondary={CTA.howToJoin} className="mt-4 lg:mt-3" />
        </Container>
        <PhotoWall rows={PHOTO_WALL} className="mt-12 lg:mt-16" />
      </section>
      <Container asChild className="py-12 mt-12 xl:mt-24">
        <section>
          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-accent uppercase font-heading font-bold tracking-widest text-center lg:text-start">
                Open For Collaboration
              </h3>
              <h1 className="text-3xl text-center lg:text-start lg:text-[48px] font-heading font-bold leading-tight">
                From the best,
                <br />
                For the best
              </h1>
            </div>
            <p className="font-body text-center lg:text-start lg:text-lg">
              As an accredited student club at the Technical University of Munich (TUM), the {BRAND_NAME} is driven by a
              team of dedicated TUM students. Our members are distinguished by their excellence in the field, embodying
              the problem-solving spirit and innovative thinking that TUM is renowned for. {TUM_RANKING}
            </p>
            <CtaPair primary={CTA.becomePartner} className="mt-10 lg:mt-3" />
          </div>
        </section>
      </Container>
    </div>
  )
}
