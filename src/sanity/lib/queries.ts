import { defineQuery, type PortableTextBlock } from 'next-sanity'
import type { Member } from '@/lib/members'

export const DEPARTMENTS_QUERY = defineQuery(`
  *[_type == "department" && defined(slug.current)] | order(name asc) {
    _id,
    name,
    tagline,
    "slug": slug.current
  }
`)

export const DEPARTMENT_QUERY = defineQuery(`
  *[_type == "department" && slug.current == $slug][0] {
    _id,
    name,
    tagline,
    heroTitle,
    heroText,
    coverImage,
    whatWeDo,
    projects[] { _key, title, description, result, publicLink, image },
    membersDepartment,
    contactEmail,
    partners,
    hackathons,
    moreWeBuild,
    techStack,
    tools,
    howWeWork,
    whatsNext,
    howToJoin
  }
`)

// Shapes of the query results above. Keep them in sync with the queries.
export type SanityImage = { asset?: { _ref: string }; alt?: string }

export type DepartmentListItem = { _id: string; name: string; tagline?: string; slug: string }

export type Department = {
  _id: string
  name: string
  tagline?: string
  heroTitle?: string
  heroText?: string
  coverImage?: SanityImage
  whatWeDo?: string
  projects?: {
    _key: string
    title: string
    description?: PortableTextBlock[]
    result?: string
    publicLink?: string
    image?: SanityImage
  }[]
  membersDepartment?: string
  /** Added from Supabase by the department routes (see getDepartmentMembers), not part of the query */
  members?: Member[]
  contactEmail?: string
  partners?: string[]
  hackathons?: PortableTextBlock[]
  moreWeBuild?: PortableTextBlock[]
  techStack?: PortableTextBlock[]
  tools?: string[]
  howWeWork?: PortableTextBlock[]
  whatsNext?: string
  howToJoin?: string
}
