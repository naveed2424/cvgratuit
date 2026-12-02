import fs from 'node:fs';
import path from 'node:path';
import { INITIAL_BLOG_POSTS } from '../src/data/blogData';
import { BASE_SITE_URL, generateSitemapXml } from '../src/utils/sitemap';
import { generateLlmsTxt, generateRobotsTxt } from '../src/utils/seo';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

const sitemapXml = generateSitemapXml(INITIAL_BLOG_POSTS, BASE_SITE_URL);
const robotsTxt = generateRobotsTxt(BASE_SITE_URL);
const llmsTxt = generateLlmsTxt(INITIAL_BLOG_POSTS, BASE_SITE_URL);

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');

console.log(
  `[generate-sitemap] Generated public/sitemap.xml (${INITIAL_BLOG_POSTS.length} articles), public/robots.txt & public/llms.txt for ${BASE_SITE_URL}`
);
