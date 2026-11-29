import { BlogPost } from '../types/blog';
import { SUPPORTED_LANGUAGES } from '../i18n/types';

export const BASE_SITE_URL = 'https://cvgratuite.netlify.app';

export interface AppRouteDefinition {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  multilingual?: boolean;
}

export const APP_STATIC_ROUTES: AppRouteDefinition[] = [
  { path: '/', changefreq: 'daily', priority: '1.0', multilingual: true },
  { path: '/editeur', changefreq: 'weekly', priority: '0.95', multilingual: true },
  { path: '/blog', changefreq: 'daily', priority: '0.95', multilingual: false },
  { path: '/avis', changefreq: 'weekly', priority: '0.75', multilingual: false },
  { path: '/a-propos', changefreq: 'monthly', priority: '0.70', multilingual: false },
  { path: '/contact', changefreq: 'monthly', priority: '0.65', multilingual: false },
  { path: '/cgu', changefreq: 'monthly', priority: '0.45', multilingual: false },
  { path: '/mentions-legales', changefreq: 'monthly', priority: '0.45', multilingual: false },
  { path: '/confidentialite', changefreq: 'monthly', priority: '0.45', multilingual: false },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrlWithLang(baseUrl: string, routePath: string, langCode: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (langCode === 'fr') {
    return `${cleanBase}${cleanPath}`;
  }
  const separator = cleanPath.includes('?') ? '&' : '?';
  return `${cleanBase}${cleanPath}${separator}lang=${langCode}`;
}

/**
 * Génère dynamiquement le contenu XML complet du fichier sitemap.xml
 * en agrégeant toutes les routes de l'application, les variantes multilingues (12 langues)
 * et l'ensemble des URLs d'articles présents dans le state `blogPosts`.
 */
export function generateSitemapXml(
  blogPosts: BlogPost[],
  baseUrl: string = BASE_SITE_URL
): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const todayIso = new Date().toISOString().split('T')[0];

  const staticUrlBlocks = APP_STATIC_ROUTES.flatMap((route) => {
    const primaryLoc = buildUrlWithLang(cleanBase, route.path, 'fr');
    const hreflangLinks = route.multilingual
      ? SUPPORTED_LANGUAGES.map(
          (l) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(l.hreflang)}" href="${escapeXml(buildUrlWithLang(cleanBase, route.path, l.code))}" />`
        )
          .concat(
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(primaryLoc)}" />`
          )
          .join('\n')
      : '';

    const primaryEntry = `  <url>
    <loc>${escapeXml(primaryLoc)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>${hreflangLinks ? `\n${hreflangLinks}` : ''}
  </url>`;

    // Also list explicit localized language landing & editor URLs so international crawlers index all 12 languages directly
    if (!route.multilingual) {
      return [primaryEntry];
    }

    const localizedEntries = SUPPORTED_LANGUAGES.filter((l) => l.code !== 'fr').map((l) => {
      const langLoc = buildUrlWithLang(cleanBase, route.path, l.code);
      return `  <url>
    <loc>${escapeXml(langLoc)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.path === '/' ? '0.90' : '0.85'}</priority>
${hreflangLinks}
  </url>`;
    });

    return [primaryEntry, ...localizedEntries];
  });

  const seenSlugs = new Set<string>();
  const blogUrlBlocks = blogPosts
    .filter((post) => {
      if (!post?.slug || seenSlugs.has(post.slug)) return false;
      seenSlugs.add(post.slug);
      return true;
    })
    .map((post) => {
      const loc = `${cleanBase}/blog/${post.slug}`;
      const rawImg = post.featuredImage?.url || '';
      const imgUrl = rawImg.startsWith('http')
        ? rawImg
        : rawImg.startsWith('/')
          ? `${cleanBase}${rawImg}`
          : '';

      const imageTag = imgUrl
        ? `\n    <image:image>\n      <image:loc>${escapeXml(imgUrl)}</image:loc>\n      <image:title>${escapeXml(post.title)}</image:title>\n    </image:image>`
        : '';

      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${post.isFeatured ? '0.90' : '0.80'}</priority>${imageTag}
  </url>`;
    });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...staticUrlBlocks, ...blogUrlBlocks].join('\n')}
</urlset>
`;
}
