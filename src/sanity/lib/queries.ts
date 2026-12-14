import { defineQuery, type PortableTextBlock } from 'next-sanity'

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
    coverImage,
    whatWeDo,
    projects[] { _key, title, description, result, publicLink, image },
    team { head, members[] { _key, fullName, role, email, photo } },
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

export type TeamMember = { _key?: string; fullName?: string; role?: string; email?: string; photo?: SanityImage }

export type DepartmentListItem = { _id: string; name: string; tagline?: string; slug: string }

export type Department = {
  _id: string
  name: string
  tagline?: string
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
  team?: { head?: TeamMember; members?: TeamMember[] }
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
