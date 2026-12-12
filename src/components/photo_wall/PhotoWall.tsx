import Image from "next/image";
import classNames from "classnames";
import type { SiteImage } from "@/content/site";

import "./photo-wall.css";

export interface PhotoWallProps {
  rows: SiteImage[][];
  className?: string;
}

/**
 * Full-width photo wall. Rows drift slowly in opposite directions and pause on
 * hover; with reduced motion they stand still and can be scrolled sideways.
 */
export const PhotoWall = ({ rows, className }: PhotoWallProps) => (
  <div className={classNames("photo-wall flex w-full flex-col gap-3 md:gap-4", className)}>
    {rows.map((row, rowIndex) => (
      <div key={rowIndex} className="photo-wall__row overflow-hidden">
        <ul
          className="photo-wall__track flex w-max gap-3 md:gap-4"
          data-direction={rowIndex % 2 === 1 ? "reverse" : undefined}
          style={{ ["--wall-duration" as string]: `${row.length * 14}s` }}
        >
          {/* The second copy makes the loop seamless and is hidden from assistive tech. */}
          {[false, true].map((copy) =>
            row.map((photo) => (
              <li
                key={`${String(photo.src)}-${copy ? "copy" : "main"}`}
                aria-hidden={copy || undefined}
                className={classNames("shrink-0 overflow-hidden rounded-xl", copy && "motion-reduce:hidden")}
              >
                <Image
                  src={photo.src}
                  alt={copy ? "" : photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 768px) 400px, 300px"
                  quality={90}
                  className="h-[180px] w-auto object-cover md:h-[260px]"
                />
              </li>
            )),
          )}
        </ul>
      </div>
    ))}
  </div>
);
