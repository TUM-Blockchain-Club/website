'use client'

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/studio/[[...tool]]/page.tsx` route
 */

import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {defineDocuments, defineLocations, presentationTool} from 'sanity/presentation'

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import {apiVersion, dataset, projectId} from './src/sanity/env'
import {schemaTypes} from './src/sanity/schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'TUM-Blockchain-Club',

  basePath: '/studio',
  projectId,
  dataset,

  plugins: [
    structureTool(),
    // Vision is for querying with GROQ from inside the Studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({defaultApiVersion: apiVersion}),

    presentationTool({
      previewUrl: {
        initial: 'http://localhost:3000', // Replace with your frontend URL
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
      resolve: {
        // Opens the department document next to its page in the preview.
        mainDocuments: defineDocuments([
          {
            route: ['/departments/:slug', '/departments/:slug/:page'],
            filter: `_type == "department" && slug.current == $slug`,
          },
        ]),
        // Lists the pages a department appears on, in the document editor.
        locations: {
          department: defineLocations({
            select: {name: 'name', slug: 'slug.current'},
            resolve: (doc) => ({
              locations: [
                {title: doc?.name || 'Untitled', href: `/departments/${doc?.slug}`},
                {title: 'All departments', href: '/'},
              ],
            }),
          }),
        },
      },
    }),
  ],

  // Add and edit the content schema in the './src/sanity/schemaTypes' folder
  schema: {
    types: schemaTypes,
  },
})
