/**
 * Centralized Blog Data Registry.
 *
 * Expected item schema when populated:
 * {
 *   id: string,
 *   slug: string,
 *   title: string,
 *   category: string,
 *   tags: string[],
 *   author: { name: string, role: string },
 *   publishedDate: string,
 *   featuredImage: { src: string, alt: string },
 *   content: string,
 *   relatedSlugs: string[],
 *   seo: { title: string, description: string, keywords: string[] }
 * }
 */
export const blogData = [];
