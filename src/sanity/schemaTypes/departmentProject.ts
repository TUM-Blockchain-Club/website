import {defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'

// A featured project on a department page.
export const departmentProject = defineType({
  name: 'departmentProject',
  title: 'Project',
  type: 'object',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'richText',
      description: 'What the project is and why it matters. Can be long.',
    }),
    defineField({
      name: 'result',
      type: 'string',
      description:
        'One concrete outcome, for example a number, a partner or an event. Example: "120 participants from 15 universities".',
    }),
    defineField({
      name: 'publicLink',
      type: 'url',
      description: 'Optional. A public page about the project.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'image',
      type: 'image',
      description: 'Optional.',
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
  ],
  preview: {
    select: {title: 'title', subtitle: 'result', media: 'image'},
  },
})
