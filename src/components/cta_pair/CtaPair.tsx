import Link from "next/link";
import classNames from "classnames";
import { Button } from "@/components/button";
import type { CtaLink } from "@/content/site";

export interface CtaPairProps {
  primary: CtaLink;
  secondary?: CtaLink;
  /** Center on all screens instead of left-aligning from `lg` up. */
  centered?: boolean;
  className?: string;
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

// Button's Slot merges its classes into the direct child, so the anchor has
// to be that child.
export const CtaButton = ({
  link,
  buttonType,
  className,
}: {
  link: CtaLink;
  buttonType: "cta" | "outline";
  className?: string;
}) => (
  <Button asChild buttonType={buttonType} className={classNames("min-h-11 text-center", className)}>
    {isExternal(link.href) ? (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    ) : (
      <Link href={link.href}>{link.label}</Link>
    )}
  </Button>
);

/**
 * One solid primary and one outlined secondary call to action, the same
 * height, side by side; stacked full-width on small screens.
 */
export const CtaPair = ({ primary, secondary, centered = false, className }: CtaPairProps) => (
  <div
    className={classNames(
      "flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center",
      centered ? "sm:justify-center" : "sm:justify-center lg:justify-start",
      className,
    )}
  >
    <CtaButton link={primary} buttonType="cta" />
    {secondary && <CtaButton link={secondary} buttonType="outline" />}
  </div>
);
