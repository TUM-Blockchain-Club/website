import Image from "next/image";
import classNames from "classnames";
import type { Partner } from "@/content/site";

export interface PartnerLogosProps {
  partners: Partner[];
  className?: string;
}

// Every logo gets roughly the same visual area, so wide wordmarks and compact
// marks look equally heavy: height = sqrt(area / aspect ratio).
const LOGO_AREA = 3600; // px² on desktop, scaled down on small screens

const logoHeight = (partner: Partner) => {
  const ratio = partner.logo.width / partner.logo.height;
  return Math.round(Math.sqrt(LOGO_AREA / ratio) * (partner.logo.scale ?? 1));
};

/** Static partner logo grid: two rows of five on desktop, two columns on mobile. */
export const PartnerLogos = ({ partners, className }: PartnerLogosProps) => (
  <ul className={classNames("grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-5", className)}>
    {partners.map((partner) => (
      <li key={partner.name} className="flex h-12 items-center justify-center">
        <a
          href={partner.href}
          target="_blank"
          rel="noopener noreferrer"
          title={partner.name}
          className="group flex min-h-11 items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src={partner.logo.src}
            alt={partner.name}
            width={partner.logo.width}
            height={partner.logo.height}
            style={{ ["--logo-h" as string]: `${logoHeight(partner)}px` } as React.CSSProperties}
            className="h-[calc(var(--logo-h)*0.8)] w-auto object-contain opacity-60 brightness-0 invert transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:h-[var(--logo-h)]"
          />
        </a>
      </li>
    ))}
  </ul>
);
