import { createClient } from '@sanity/client'

const client = createClient({
  projectId: '5u5dp5q6',
  dataset: 'production',
  apiVersion: '2023-10-01',
  useCdn: true
})

export default defineEventHandler(async () => {
  const publications = await client.fetch(`
    *[_type == "publication" && defined(slug.current)] {
      "slug": slug.current,
      "_updatedAt": _updatedAt
    }
  `)

  return publications.map((publication: {
    slug: string,
    _updatedAt: string
  }) => ({
    loc: `/publications/${publication.slug}`,
    lastmod: publication._updatedAt
  }))
})
