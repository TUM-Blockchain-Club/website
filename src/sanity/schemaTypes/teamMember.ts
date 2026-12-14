import {defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

// A person on a department page: the department head or a member.
export const teamMember = defineType({
  name: 'teamMember',
  type: 'object',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'fullName',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      type: 'string',
      description:
        'Optional, for example "Advisor". Leave empty to show "Department Head" for the head and "Member" for members.',
    }),
    defineField({
      name: 'email',
      type: 'string',
      description: 'Shown on the public page.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'photo',
      type: 'image',
      description: 'Optional. Square photos work best.',
      options: {hotspot: true},
    }),
  ],
  preview: {
    select: {title: 'fullName', subtitle: 'role', media: 'photo'},
  },
})
