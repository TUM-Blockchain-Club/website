import {type ConditionalPropertyCallback, defineArrayMember, defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'
import {MEMBER_DEPARTMENTS} from '../../lib/members'

// Which Additional Information fields each department shows in the Studio,
// keyed by slug. A department that is not listed shows none of them. To give
// a department more fields, add their names to its list.
const ADDITIONAL_INFO_FIELDS: Record<string, string[]> = {
  'research-and-development': ['heroTitle', 'heroText', 'partners', 'tools', 'whatsNext', 'howToJoin'],
  'it-and-development': [
    'hackathons',
    'moreWeBuild',
    'techStack',
    'tools',
    'howWeWork',
    'howToJoin',
  ],
}

const onlyForListedDepartments =
  (field: string): ConditionalPropertyCallback =>
  ({document}) => {
    const slug = (document?.slug as {current?: string} | undefined)?.current ?? ''
    return !ADDITIONAL_INFO_FIELDS[slug]?.includes(field)
  }

// One document per club department. The website renders each one at
// /departments/<slug>, with the fields in the order they appear here.
export const department = defineType({
  name: 'department',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      description:
        'The page address: /departments/<slug>. Click "Generate" to create it from the name.',
      options: {source: 'name', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      description: 'One line, roughly 12 words, shown under the name.',
      validation: (rule) => rule.max(120).warning('Keep the tagline to one short line.'),
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      description:
        'Optional. One short sentence at the top of the page. Leave empty to use the first sentence of What We Do.',
      validation: (rule) => rule.max(120).warning('Keep the hero title to one short sentence.'),
      hidden: onlyForListedDepartments('heroTitle'),
    }),
    defineField({
      name: 'heroText',
      title: 'Hero Text',
      type: 'text',
      rows: 2,
      description:
        'Optional. One or two lines under the hero title. Leave empty to use the rest of the first What We Do paragraph.',
      hidden: onlyForListedDepartments('heroText'),
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      description: 'Optional. Wide images work best.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Describe the image for people who cannot see it.',
        }),
      ],
    }),
    defineField({
      name: 'whatWeDo',
      title: 'What We Do',
      type: 'text',
      rows: 5,
      description:
        'A few sentences for people who have never heard of the club. Leave an empty line between paragraphs.',
    }),
    defineField({
      name: 'projects',
      title: 'Featured Projects',
      type: 'array',
      description: 'Two or three projects. The third one is optional.',
      of: [defineArrayMember({type: 'departmentProject'})],
      validation: (rule) => [rule.max(3), rule.min(2).warning('Add at least two projects.')],
    }),
    defineField({
      name: 'membersDepartment',
      title: 'Team',
      type: 'string',
      description:
        'The team is loaded from the membership platform: everyone in this department there, with its board member as Department Head. Edit names, photos and links in the membership platform.',
      options: {list: [...MEMBER_DEPARTMENTS]},
    }),
    defineField({
      name: 'contactEmail',
      type: 'string',
      description: 'The department contact address.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'partners',
      type: 'array',
      description: 'One partner per entry. Press Enter after each one.',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('partners'),
    }),
    defineField({
      name: 'hackathons',
      type: 'richText',
      description: 'Hackathons the department builds at or builds for.',
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('hackathons'),
    }),
    defineField({
      name: 'moreWeBuild',
      title: 'More Things We Build and Run',
      type: 'richText',
      description: 'Other products, platforms or services beyond the featured projects.',
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('moreWeBuild'),
    }),
    defineField({
      name: 'techStack',
      type: 'richText',
      description: 'Languages, frameworks and platforms, grouped by area.',
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('techStack'),
    }),
    defineField({
      name: 'tools',
      title: 'Tools We Use',
      type: 'array',
      description: 'One tool per entry. Press Enter after each one.',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('tools'),
    }),
    defineField({
      name: 'howWeWork',
      title: 'How We Work',
      type: 'richText',
      description: 'Meetings, routines and how newcomers get started.',
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('howWeWork'),
    }),
    defineField({
      name: 'whatsNext',
      title: "What's Next",
      type: 'text',
      rows: 3,
      description: 'Topics or plans the department is moving toward.',
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('whatsNext'),
    }),
    defineField({
      name: 'howToJoin',
      title: 'How to Join',
      type: 'text',
      rows: 3,
      description: 'Who can join and what it takes.',
      fieldset: 'additionalInfo',
      hidden: onlyForListedDepartments('howToJoin'),
    }),
  ],
  fieldsets: [
    {
      name: 'additionalInfo',
      title: 'Additional Information',
      description: 'Optional. Leave any field empty to hide it.',
    },
  ],
  preview: {
    select: {title: 'name', subtitle: 'tagline', media: 'coverImage'},
  },
})
