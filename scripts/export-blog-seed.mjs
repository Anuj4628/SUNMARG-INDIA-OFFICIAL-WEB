import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

async function run() {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const { blogArticles } = await vite.ssrLoadModule('/src/data/blog/blogData.js');
    const { BLOG_CATEGORIES } = await vite.ssrLoadModule('/src/data/blog/blogCategories.js');

    const categories = BLOG_CATEGORIES.filter((c) => c !== 'All Articles');
    const articles = blogArticles.map((art) => ({
      slug: art.slug,
      title: art.title,
      excerpt: art.excerpt,
      category: art.category,
      featured_image:
        typeof art.featuredImage?.src === 'string' ? art.featuredImage.src : '',
      featured_image_alt: art.featuredImage?.alt || art.title,
      author: art.author?.name || 'Sunmarg India Editorial Team',
      seo_title: art.seoTitle || art.title,
      seo_description: art.seoDescription || art.excerpt,
      focus_keyword: art.primaryKeyword || '',
      tags: art.tags || [],
      reading_time: art.readingTimeMinutes || 5,
      published_at: art.publishedDate ? `${art.publishedDate} 00:00:00` : null,
      content: {
        intro: art.intro || '',
        sections: art.sections || [],
        conclusion: art.conclusion || '',
        faqs: art.faqs || [],
        internalLinks: art.internalLinks || [],
        references: art.references || [],
        relatedSlugs: art.relatedSlugs || [],
      },
    }));

    fs.mkdirSync(path.resolve('public/api'), { recursive: true });
    fs.writeFileSync(
      path.resolve('public/api/seed-blogs.json'),
      JSON.stringify({ categories, articles }, null, 2),
      'utf8'
    );
    console.log(`[export-seed] Exported ${categories.length} categories and ${articles.length} articles.`);
  } finally {
    await vite.close();
  }
}

run();
