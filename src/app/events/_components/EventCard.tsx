import Image from 'next/image'
import type { ClubEvent } from '@/content/site'

export const EventCard = ({ event }: { event: ClubEvent }) => (
  <li className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1d1b36]/70">
    {event.image && (
      <div className="relative aspect-video w-full">
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          loading="lazy"
          decoding="async"
          className="object-cover"
        />
      </div>
    )}
    <div className="flex flex-1 flex-col gap-2 p-6">
      <h3 className="font-heading text-lg font-bold text-white">{event.title}</h3>
      <p className="font-body text-sm text-white/80">{event.when}</p>
      {event.description && <p className="font-body text-sm text-white/90">{event.description}</p>}
      <a
        href={event.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-11 w-fit items-center font-body text-sm font-bold text-white underline underline-offset-4 hover:decoration-2 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {event.linkLabel}
        <span className="sr-only">: {event.title}</span>
      </a>
    </div>
  </li>
)
