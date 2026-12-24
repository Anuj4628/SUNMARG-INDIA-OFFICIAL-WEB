/**
 * Centralized Portfolio Data Registry.
 *
 * Expected item schema when populated:
 * {
 *   id: string,
 *   slug: string,
 *   projectName: string,
 *   industry: string,
 *   description: string,
 *   technologies: string[],
 *   thumbnail: { src: string, alt: string },
 *   screenshots: [{ src: string, alt: string }],
 *   previews: { desktop: string, mobile: string },
 *   liveUrl: string,
 *   seo: { title: string, description: string, keywords: string[] }
 * }
 */
export const portfolioData = [];
