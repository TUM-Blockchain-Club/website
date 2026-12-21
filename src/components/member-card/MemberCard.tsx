'use client'

import React from 'react'
import { PublicMember } from '@/lib/memberData'
import Image from 'next/image'
import Link from 'next/link'
import {
  faGithub,
  faLinkedin,
  faXTwitter,
  faFacebook,
  faInstagram,
  faYoutube,
  faTiktok,
} from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon, FontAwesomeIconProps } from '@fortawesome/react-fontawesome'
import { cn } from '@/lib/utils'
import { cva } from 'class-variance-authority'

export interface MemberCardProps {
  member: PublicMember
}

const getInitials = (name: string): string => {
  const names = name.trim().split(' ')
  if (names.length === 1) return names[0].charAt(0).toUpperCase()
  return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase()
}

const socialMediaIcons: Record<string, FontAwesomeIconProps['icon']> = {
  github: faGithub,
  linkedin: faLinkedin,
  twitter: faXTwitter,
  x: faXTwitter,
  'x (twitter)': faXTwitter,
  facebook: faFacebook,
  instagram: faInstagram,
  youtube: faYoutube,
  tiktok: faTiktok,
}

const ribbonVariants = cva('', {
  variants: {
    backgroundColor: {
      blue: 'bg-blue-600',
      green: 'bg-green-600',
      yellow: 'bg-yellow-600',
      gray: 'bg-gray-600',
      orange: 'bg-orange-600',
    },
    borderColor: {
      blue: 'border-blue-600',
      green: 'border-green-600',
      yellow: 'border-yellow-600',
      gray: 'border-gray-600',
      orange: 'border-orange-600',
    },
  },
})

interface RibbonProps {
  text: string
  color: 'blue' | 'green' | 'yellow' | 'gray' | 'orange'
}

const Ribbon = React.forwardRef<HTMLDivElement, RibbonProps>(({ text, color }, ref) => {
  return (
    <div
      className={cn(
        `relative text-foreground px-2 py-0.5 text-sm text-end w-fit overflow-visible`,
        ribbonVariants({ backgroundColor: color, borderColor: color }),
      )}
      ref={ref}
    >
      <div className="relative z-10">{text}</div>
      <div className={`absolute -left-2 top-0 w-2 h-full bg-transparent`}>
        {/* Triangles: the colour comes first so that cn() keeps the transparent side. */}
        {/* Top triangle */}
        <div
          className={cn(
            ribbonVariants({ borderColor: color }),
            'absolute bottom-0 left-0 h-1/2 w-[10px] border-r-10 border-t-10 border-t-transparent',
          )}
        ></div>
        {/* Bottom triangle */}
        <div
          className={cn(
            ribbonVariants({ borderColor: color }),
            'absolute left-0 top-0 h-1/2 w-[10px] border-b-10 border-r-10 border-b-transparent',
          )}
        ></div>
      </div>
    </div>
  )
})
Ribbon.displayName = 'Ribbon'

export const MemberCard = React.forwardRef<HTMLDivElement, MemberCardProps>(({ member }, ref) => {
  const [failedUrl, setFailedUrl] = React.useState<string | null>(null)
  const pictureUrl = member.profile_picture?.url ?? null
  const showImage = Boolean(pictureUrl) && failedUrl !== pictureUrl

  return (
    <div
      className="flex flex-row lg:flex-col items-center w-64 lg:w-60 h-auto lg:h-96 relative lg:opacity-80 hover:opacity-100 lg:scale-95 hover:scale-100 transition-all duration-200 font-body text-foreground ease-in-out border p-4 rounded-xl lg:pt-16 before:none lg:before:content-[''] lg:before:absolute lg:before:top-4 lg:before:left-1/2 lg:before:w-10 lg:before:h-2 lg:before:bg-background lg:before:border lg:before:rounded-full lg:before:scale-x-[-1] lg:before:scale-y-100 lg:before:translate-x-[-50%] lg:before:translate-y-[-50%] lg:before:z-[-1] gap-6"
      ref={ref}
    >
      {/* Ribbons */}
      <div className="absolute top-3 lg:top-6 right-0 flex flex-col gap-1 items-end justify-end">
        {(member.title || member.is_board) && <Ribbon text={member.title ?? 'Board'} color="blue" />}
        {member.membership_status === 'advisor' && <Ribbon text="Advisor" color="green" />}
      </div>

      {/* Left column for mobile (Avatar) */}
      <div className="shrink-0">
        <div className="w-20 h-20 lg:w-36 lg:h-36 rounded-full border overflow-hidden flex items-center justify-center relative bg-background">
          {showImage && pictureUrl ? (
            <Image
              src={pictureUrl}
              alt={member.name}
              fill
              sizes="(min-width: 1024px) 144px, 80px"
              loading="lazy"
              decoding="async"
              unoptimized={pictureUrl.startsWith('/members/')}
              onError={() => setFailedUrl(pictureUrl)}
              className="object-cover"
            />
          ) : (
            <span className="text-xl lg:text-3xl font-bold">{getInitials(member.name)}</span>
          )}
        </div>
      </div>

      {/* Right column for mobile (Name, Position, Social) */}
      <div className="flex flex-col justify-between h-full w-full lg:w-auto lg:items-center">
        {/* Name and Position section */}
        <div className="flex flex-col lg:items-center justify-center">
          <h1 className="text-lg lg:text-xl font-bold lg:text-center">{member.name}</h1>
          <h2 className="text-sm lg:text-md text-gray-500 lg:text-center">
            {member.departments?.map((department) => department.short_name ?? department.name).join(', ')}
          </h2>
        </div>

        {/* Social Media Links */}
        <div className="flex items-center mt-4 lg:mt-0 justify-start lg:justify-center gap-2">
          {member.social_media
            ?.filter(
              (social) => social.platform !== null && socialMediaIcons[social.platform!.toLowerCase()] !== undefined,
            )
            .slice(0, 3)
            .map((social) => (
              <Link
                href={social.link}
                key={social.id}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground border rounded-full p-2 lg:p-3 w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300"
              >
                <FontAwesomeIcon icon={socialMediaIcons[social.platform!.toLowerCase()]} />
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
})
MemberCard.displayName = 'MemberCard'
