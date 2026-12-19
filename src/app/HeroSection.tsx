import classNames from "classnames";
import { CtaButton } from "@/components/cta_pair";
import { FollowLinks } from "@/components/hero_cta";
import { NewsletterInline } from "@/components/newsletter";
import { BRAND_NAME, CTA, HERO_SOCIALS } from "@/content/site";

/*
 * PREVIEW ONLY: five layouts of the homepage hero, picked with ?hero=1..5.
 * Once one is chosen, keep it and delete the others and the switch.
 */

export const HERO_VARIANTS = [1, 2, 3, 4, 5] as const;
export type HeroVariant = (typeof HERO_VARIANTS)[number];

const Title = ({ className }: { className: string }) => (
  <h1 className={classNames("text-center font-heading font-bold lg:text-start", className)}>
    Germany&apos;s Leading Blockchain
    <br className="hidden sm:block" /> Student Initiative
  </h1>
);

const Subtitle = ({ className }: { className?: string }) => (
  <p className={classNames("text-center font-body lg:text-start", className)}>
    {BRAND_NAME} is fostering innovation through education,
    <br className="hidden lg:block" /> collaboration, and the transformative power of blockchain.
  </p>
);

const Divider = () => <span aria-hidden="true" className="hidden h-8 w-px bg-white/25 sm:block" />;

const row = "flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-center lg:justify-start";

/** 1. One clean row: every control 44 px high, the newsletter text moves into the box. */
const Variant1 = () => (
  <div className="flex flex-col gap-4">
    <Title className="text-4xl leading-tight lg:text-[64px]" />
    <Subtitle className="text-md lg:text-xl" />
    <div className={classNames(row, "mt-6")}>
      <CtaButton link={CTA.getInTouch} buttonType="cta" />
      <NewsletterInline
        labelPlacement="hidden"
        placeholder="Register for our newsletter"
        className="sm:w-80"
      />
      <FollowLinks platforms={HERO_SOCIALS} size="lg" />
    </div>
  </div>
);

/** 2. Text button: "Subscribe" spelled out, bare icons behind a divider. */
const Variant2 = () => (
  <div className="flex flex-col gap-4">
    <Title className="text-4xl leading-tight lg:text-[64px]" />
    <Subtitle className="text-md lg:text-xl" />
    <div className={classNames(row, "mt-6 sm:gap-5")}>
      <CtaButton link={CTA.getInTouch} buttonType="cta" />
      <NewsletterInline
        labelPlacement="hidden"
        label="Register for our newsletter"
        placeholder="Your email for our newsletter"
        submitText="Subscribe"
        className="sm:w-[24rem]"
      />
      <Divider />
      <FollowLinks platforms={HERO_SOCIALS} size="lg" bordered={false} />
    </div>
  </div>
);

/** 3. Two tiers: larger title, a 48 px action row, a quiet "Follow us" line under it. */
const Variant3 = () => (
  <div className="flex flex-col gap-5">
    <Title className="text-4xl leading-[1.05] tracking-tight lg:text-[72px]" />
    <Subtitle className="text-md text-white/85 lg:text-xl" />
    <div className="mt-6 flex flex-col gap-5">
      <div className={row}>
        <CtaButton link={CTA.getInTouch} buttonType="cta" className="min-h-12 px-6" />
        <NewsletterInline
          labelPlacement="hidden"
          placeholder="Register for our newsletter"
          size="lg"
          className="sm:w-96"
        />
      </div>
      <FollowLinks platforms={HERO_SOCIALS} size="sm" bordered={false} label="Follow us" className="lg:justify-start" />
    </div>
  </div>
);

/** 4. Newsletter panel: the button stands alone; newsletter and socials share one framed strip. */
const Variant4 = () => (
  <div className="flex flex-col gap-4">
    <Title className="text-4xl leading-tight lg:text-[64px]" />
    <Subtitle className="text-md lg:text-xl" />
    <div className="mt-6 flex justify-center lg:justify-start">
      <CtaButton link={CTA.getInTouch} buttonType="cta" className="w-full px-6 sm:w-auto" />
    </div>
    <div className="mt-6 flex max-w-3xl flex-col gap-4 border border-white/15 bg-white/[0.04] p-4 backdrop-blur-sm sm:flex-row sm:items-center lg:p-5">
      <span className="text-center font-heading text-lg font-bold sm:text-start">Register for our newsletter</span>
      <NewsletterInline labelPlacement="hidden" className="flex-1" />
      <FollowLinks platforms={HERO_SOCIALS} size="lg" bordered={false} />
    </div>
  </div>
);

/** 5. Compact: smaller title, the label sits inline next to the box. */
const Variant5 = () => (
  <div className="flex flex-col gap-3">
    <Title className="text-4xl leading-tight lg:text-[56px]" />
    <Subtitle className="text-md text-white/85 lg:text-lg" />
    <div className={classNames(row, "mt-6 sm:gap-5")}>
      <CtaButton link={CTA.getInTouch} buttonType="cta" />
      <Divider />
      <NewsletterInline labelPlacement="inline" label="Newsletter" className="sm:w-80" />
      <FollowLinks platforms={HERO_SOCIALS} size="md" bordered={false} />
    </div>
  </div>
);

const variants: Record<HeroVariant, () => React.JSX.Element> = {
  1: Variant1,
  2: Variant2,
  3: Variant3,
  4: Variant4,
  5: Variant5,
};

export const HeroSection = ({ variant }: { variant: HeroVariant }) => {
  const Variant = variants[variant];
  return <Variant />;
};
