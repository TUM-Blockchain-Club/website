import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
  // In draft mode, text from Sanity carries hidden markers that let the
  // Presentation tool link each piece of text back to its field in the Studio.
  stega: { studioUrl: '/studio' },
})
