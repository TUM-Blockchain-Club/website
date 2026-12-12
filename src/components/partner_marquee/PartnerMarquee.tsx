import Image from "next/image";
import classNames from "classnames";
import type { Partner } from "@/content/site";

import "./partner-marquee.css";

export interface PartnerMarqueeProps {
  rows: Partner[][];
  className?: string;
}

// Logos are rendered as white silhouettes (brightness(0) invert(1)), so dark
// logos on transparent backgrounds work without editing the files.
const logoClasses =
  "h-[calc(22px*var(--logo-scale,1))] w-auto max-w-[140px] object-contain brightness-0 invert opacity-70 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:h-[calc(28px*var(--logo-scale,1))] md:max-w-[176px]";

const PartnerLogo = ({ partner, hidden = false }: { partner: Partner; hidden?: boolean }) => (
  <a
    href={partner.href}
    target="_blank"
    rel="noopener noreferrer"
    title={partner.name}
    aria-hidden={hidden || undefined}
    tabIndex={hidden ? -1 : undefined}
    className="group flex min-h-11 shrink-0 items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
  >
    <Image
      src={partner.logo.src}
      alt={hidden ? "" : partner.name}
      width={partner.logo.width}
      height={partner.logo.height}
      className={logoClasses}
      style={partner.logo.scale ? ({ ["--logo-scale" as string]: partner.logo.scale } as React.CSSProperties) : undefined}
    />
  </a>
);

/**
 * Partner logo cloud: rows scroll in opposite directions and pause on hover
 * or keyboard focus. With reduced motion it is a static, wrapped grid.
 */
export const PartnerMarquee = ({ rows, className }: PartnerMarqueeProps) => (
  <div className={classNames("w-full", className)}>
    {/* Animated rows */}
    <div className="flex flex-col gap-6 motion-reduce:hidden">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="partner-marquee overflow-hidden">
          <ul
            className="partner-marquee__track flex w-max items-center"
            data-direction={rowIndex % 2 === 1 ? "reverse" : undefined}
            style={{ ["--marquee-duration" as string]: `${row.length * 3.5}s` }}
          >
            {/* Two copies make the loop seamless; the second one is hidden from assistive tech. */}
            {[false, true].map((hidden) =>
              row.map((partner) => (
                <li key={`${partner.name}-${hidden ? "copy" : "main"}`} className="px-6 md:px-8">
                  <PartnerLogo partner={partner} hidden={hidden} />
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </div>

    {/* Static grid for reduced motion */}
    <ul className="hidden flex-wrap items-center justify-center gap-x-10 gap-y-6 motion-reduce:flex">
      {rows.flat().map((partner) => (
        <li key={partner.name}>
          <PartnerLogo partner={partner} />
        </li>
      ))}
    </ul>
  </div>
);
