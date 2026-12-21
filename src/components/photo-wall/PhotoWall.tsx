import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { SiteImage } from '@/content/site'

import styles from './PhotoWall.module.css'

export interface PhotoWallProps {
  rows: SiteImage[][]
  className?: string
}

/**
 * Full-width photo wall. Rows drift slowly and continuously in opposite
 * directions; with reduced motion they stand still and can be scrolled sideways.
 */
export const PhotoWall = ({ rows, className }: PhotoWallProps) => (
  <div className={cn('flex w-full flex-col gap-3 md:gap-4', className)}>
    {rows.map((row, rowIndex) => (
      <div key={rowIndex} className={cn(styles.row, 'overflow-hidden')}>
        <ul
          className={cn(styles.track, 'flex w-max gap-3 md:gap-4')}
          data-direction={rowIndex % 2 === 1 ? 'reverse' : undefined}
          style={{ ['--wall-duration' as string]: `${row.length * 14}s` }}
        >
          {/* The second copy makes the loop seamless and is hidden from assistive tech. */}
          {[false, true].map((copy) =>
            row.map((photo) => (
              <li
                key={`${String(photo.src)}-${copy ? 'copy' : 'main'}`}
                aria-hidden={copy || undefined}
                className={cn('shrink-0 overflow-hidden rounded-xl', copy && 'motion-reduce:hidden')}
              >
                <Image
                  src={photo.src}
                  alt={copy ? '' : photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 768px) 360px, 240px"
                  loading="lazy"
                  decoding="async"
                  className="h-[180px] w-auto object-cover md:h-[260px]"
                />
              </li>
            )),
          )}
        </ul>
      </div>
    ))}
  </div>
)
