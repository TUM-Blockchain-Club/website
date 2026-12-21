'use client'

import dynamic from 'next/dynamic'
import type { GlobeProps } from '@/components/globe'

const DynamicGlobe = dynamic(() => import('@/components/globe').then((mod) => mod.Globe), {
  ssr: false,
})

/** Client wrapper so the homepage stays a Server Component while Three.js loads asynchronously. */
export function LazyGlobe(props: GlobeProps) {
  return <DynamicGlobe {...props} />
}
