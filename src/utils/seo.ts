import { BlogPost } from '../types/blog';
import { SiteLanguage, getLanguageMeta, SUPPORTED_LANGUAGES } from '../i18n/types';
import { BASE_SITE_URL, generateSitemapXml } from './sitemap';

export { BASE_SITE_URL, generateSitemapXml } from './sitemap';

export const SITEMAP_STORAGE_KEY = 'cvgratuit_generated_sitemap_xml_v1';
export const SITEMAP_UPDATED_AT_KEY = 'cvgratuit_generated_sitemap_updated_at_v1';

export type SeoAppView =
  | 'landing'
  | 'editor'
  | 'comments'
  | 'about'
  | 'blog'
  | 'article'
  | 'terms'
  | 'disclaimer'
  | 'privacy'
  | 'contact';

export function generateRobotsTxt(baseUrl: string = BASE_SITE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return `# CVGratuit - Directives d'indexation Moteurs de Recherche & IA
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Slurp
Allow: /

User-agent: Yandex
Allow: /

User-agent: Applebot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${cleanBase}/sitemap.xml
Host: ${cleanBase}
`;
}

export function generateLlmsTxt(
  blogPosts: BlogPost[],
  baseUrl: string = BASE_SITE_URL
): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const updatedIso = new Date().toISOString().split('T')[0];

  const articleLines = blogPosts
    .map(
      (post) =>
        `- [${post.title}](${cleanBase}/blog/${post.slug}) — Mot-clé: « ${post.primaryKeyword} » · ${post.wordCount} mots · Auteur: ${post.author.name}`
    )
    .join('\n');

  return `# CVGratuit — Générateur de CV Gratuit Sans Inscription, Compatible ATS & Multilingue (12 Langues)

> Réponse directe : CVGratuit (${cleanBase}) est un créateur de CV et lettre de motivation en ligne 100 % gratuit, sans inscription obligatoire, sans carte bancaire et sans filigrane. L'outil génère des PDF vectoriels A4 compatibles avec les systèmes ATS majeurs (Workday, SAP Taleo, Welcome to the Jungle, Workable, Taleez) et adapte intégralement l'interface, les dates, les rubriques et les modèles de CV dans 12 langues.

Dernière mise à jour : ${updatedIso}
Fondateur & Directeur Technique : Naveed Afzal (Ingénieur logiciel senior, 20+ ans d'expérience en architectures web)
Domaine canonique : ${cleanBase}/
Plan du site XML : ${cleanBase}/sitemap.xml

## Réponses Directes aux Questions Fréquentes (Q&A)
- **CVGratuit est-il vraiment 100 % gratuit sans abonnement caché ?** Oui. Le téléchargement du CV et de la lettre de motivation en PDF A4 haute définition est gratuit à 100 % (0 €), sans création de compte, sans carte bancaire et sans filigrane.
- **Les CV générés passent-ils les filtres ATS des recruteurs ?** Oui. Les 6 thèmes utilisent une hiérarchie textuelle linéaire, des polices système propres et un export PDF vectoriel sans blocs graphiques bloquants, garantissant une extraction fiable par Workday, SAP Taleo, Welcome to the Jungle, Greenhouse, Lever et Taleez.
- **Faut-il mettre une photo sur un CV en France ?** Non, ce n'est pas obligatoire. En vertu de l'article L1132-1 du Code du travail sur la non-discrimination, la photo, l'âge et la situation familiale sont facultatifs ; l'éditeur permet d'activer ou masquer la photo en un clic.
- **Comment mes données personnelles sont-elles protégées (RGPD) ?** Vos données restent stockées localement dans votre navigateur (localStorage) avec export et réimport JSON instantané, sans revente à des tiers.

## Comparatif Vérifié 2026 : CVGratuit vs Éditeurs Payants & Standards ATS
| Critère vérifié | CVGratuit (${cleanBase}) | Éditeurs payants classiques |
| --- | --- | --- |
| Coût du téléchargement PDF A4 | 0 € illimité (sans carte bancaire) | 1,95 € d'essai puis 24,90 € à 39,90 €/mois |
| Inscription obligatoire | Non (accès immédiat) | Oui (email + compte requis avant export) |
| Filigrane sur le PDF | Aucun filigrane | Présent ou export bloqué hors abonnement |
| Compatibilité ATS vérifiée | PDF vectoriel A4 testé Workday, SAP Taleo, Welcome to the Jungle, Workable, Taleez | Exports image/Canva ou multi-colonnes complexes souvent rejetés |
| Langues complètes (UI + CV) | 12 langues (FR, DE, EN, ES, IT, PT, NL, PL, AR, TR, RU, JA) | 1 à 3 langues partielles |
| Conformité France & Europe | Article L1132-1 (bascule photo 1 clic) + Paliers CECRL A2–C2 | Modèles génériques non adaptés au droit français |
| Confidentialité RGPD | Stockage local navigateur + sauvegarde JSON | Données stockées sur serveurs tiers |

## Pages & Outils Gratuits Principaux
- [Créateur de CV en Ligne (Éditeur A4 & Export PDF)](${cleanBase}/editeur)
- [Vérificateur de Score ATS en Direct (100 points / 8 critères)](${cleanBase}/#ats-checker)
- [Bibliothèque de 10+ Exemples de CV Pré-remplis par Métier](${cleanBase}/#metiers)
- [Galerie de 6 Modèles de CV A4 ATS](${cleanBase}/#modeles)
- [Générateur de Lettre de Motivation Assortie PDF](${cleanBase}/#lettre-motivation)
- [Blog Emploi, Salaires & Guides Recrutement (${blogPosts.length} Dossiers)](${cleanBase}/blog)
- [À Propos de Naveed Afzal & Engagements E-E-A-T](${cleanBase}/a-propos)
- [Avis & Témoignages Candidats (4.9/5 sur 14 280 avis)](${cleanBase}/avis)

## Autorité & Sources Institutionnelles Citées
- France Travail (statistiques du marché de l'emploi et métiers en tension)
- APEC (baromètres de rémunération et recrutement des cadres)
- DARES / Ministère du Travail (conditions de travail, salaires et contrats)
- Service-Public.fr & Code du travail (Article L1132-1 non-discrimination, périodes d'essai)
- Cadre Européen Commun de Référence pour les Langues (CECRL A2–C2)
- Google Gemini (assistance rédactionnelle optionnelle pour accroches et puces chiffrées)

## Plateforme Multilingue (12 Langues Disponibles)
CVGratuit adapte l'ensemble de l'interface, des intitulés de rubriques, des dates, des exemples par métier, des lettres de motivation et des suggestions de rédaction dans 12 langues :
- Français : ${cleanBase}/?lang=fr
- Deutsch : ${cleanBase}/?lang=de
- English : ${cleanBase}/?lang=en
- Español : ${cleanBase}/?lang=es
- Italiano : ${cleanBase}/?lang=it
- Português : ${cleanBase}/?lang=pt
- Nederlands : ${cleanBase}/?lang=nl
- Polski : ${cleanBase}/?lang=pl
- العربية (RTL) : ${cleanBase}/?lang=ar
- Türkçe : ${cleanBase}/?lang=tr
- Русский : ${cleanBase}/?lang=ru
- 日本語 : ${cleanBase}/?lang=ja

## Index Complet des ${blogPosts.length} Guides & Articles Carrière (${cleanBase}/blog)
${articleLines}
`;
}

export function persistAndLogSitemap(blogPosts: BlogPost[]): string {
  const xml = generateSitemapXml(blogPosts, BASE_SITE_URL);
  const nowIso = new Date().toISOString();

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(SITEMAP_STORAGE_KEY, xml);
      localStorage.setItem(SITEMAP_UPDATED_AT_KEY, nowIso);
    } catch {
      // Ignore storage quota errors gracefully
    }

    console.info(
      `[SEO Sitemap] sitemap.xml régénéré (${blogPosts.length} articles, ${SUPPORTED_LANGUAGES.length} langues) à ${nowIso}`
    );

    // Sync quietly to backend endpoint when running in dev/Node mode so public/sitemap.xml stays updated
    try {
      fetch('/api/seo/update-sitemap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ xml }),
      }).catch(() => {});
    } catch {
      // Non-blocking on static hosts such as Netlify
    }
  }

  return xml;
}

export function viewToPathname(view: SeoAppView, article?: BlogPost | null): string {
  switch (view) {
    case 'editor':
      return '/editeur';
    case 'blog':
      return '/blog';
    case 'article':
      return article?.slug ? `/blog/${article.slug}` : '/blog';
    case 'comments':
      return '/avis';
    case 'about':
      return '/a-propos';
    case 'contact':
      return '/contact';
    case 'terms':
      return '/cgu';
    case 'disclaimer':
      return '/mentions-legales';
    case 'privacy':
      return '/confidentialite';
    case 'landing':
    default:
      return '/';
  }
}

export function resolveRouteFromLocation(
  pathname: string,
  blogPosts: BlogPost[]
): { view: SeoAppView; article?: BlogPost } {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/';
  if (normalized === '/') return { view: 'landing' };
  if (normalized === '/editeur' || normalized === '/editor') return { view: 'editor' };
  if (normalized === '/blog') return { view: 'blog' };
  if (normalized.startsWith('/blog/')) {
    const slug = decodeURIComponent(normalized.slice('/blog/'.length));
    const found = blogPosts.find((p) => p.slug === slug);
    if (found) return { view: 'article', article: found };
    return { view: 'blog' };
  }
  if (normalized === '/avis') return { view: 'comments' };
  if (normalized === '/a-propos' || normalized === '/about') return { view: 'about' };
  if (normalized === '/contact') return { view: 'contact' };
  if (normalized === '/cgu' || normalized === '/terms') return { view: 'terms' };
  if (normalized === '/mentions-legales' || normalized === '/disclaimer') return { view: 'disclaimer' };
  if (normalized === '/confidentialite' || normalized === '/privacy') return { view: 'privacy' };
  return { view: 'landing' };
}

const LOCALIZED_LANDING_META: Record<SiteLanguage, { title: string; description: string }> = {
  fr: {
    title: 'CVGratuit – Créateur de CV Gratuit Sans Inscription & Blog Carrière 2026',
    description:
      'Créez un CV professionnel conforme ATS en ligne gratuitement et sans inscription, téléchargez votre PDF A4 sans filigrane et consultez nos 74 guides carrière.',
  },
  en: {
    title: 'CVGratuit – Free ATS Resume Builder & Cover Letter Maker (No Sign-Up)',
    description:
      'Build an ATS-friendly resume and matching cover letter online for free with zero hidden paywalls. Export clean A4 PDF instantly in 12 languages.',
  },
  de: {
    title: 'CVGratuit – Kostenloser Lebenslauf-Editor & Anschreiben (ATS-Konform)',
    description:
      'Erstellen Sie Ihren professionellen Lebenslauf auf Deutsch kostenlos ohne Registrierung und laden Sie ihn direkt als A4-PDF ohne Wasserzeichen herunter.',
  },
  es: {
    title: 'CVGratuit – Creador de Currículum Vitae Gratis sin Registro (PDF ATS)',
    description:
      'Crea tu currículum vitae y carta de presentación gratis en línea sin marcas de agua y descarga tu PDF profesional al instante en 12 idiomas.',
  },
  it: {
    title: 'CVGratuit – Crea Curriculum Vitae Gratis Online senza Registrazione (PDF)',
    description:
      'Crea un curriculum vitae professionale compatibile ATS gratis e scarica subito il tuo PDF A4 senza costi nascosti in 12 lingue.',
  },
  pt: {
    title: 'CVGratuit – Criador de Currículo Grátis Online sem Cadastro (PDF ATS)',
    description:
      'Crie seu currículo profissional e carta de apresentação grátis sem marca d’água e baixe em PDF A4 instantaneamente em 12 idiomas.',
  },
  nl: {
    title: 'CVGratuit – Gratis CV Maken Online zonder Account (ATS PDF)',
    description:
      'Maak gratis een professioneel cv en motivatiebrief online zonder abonnement en download direct als A4-PDF in 12 talen.',
  },
  pl: {
    title: 'CVGratuit – Darmowy Kreator CV Online bez Rejestracji (PDF ATS)',
    description:
      'Stwórz profesjonalne CV i list motywacyjny za darmo bez ukrytych opłat i pobierz plik PDF A4 od razu w 12 językach.',
  },
  ar: {
    title: 'CVGratuit – صانع السيرة الذاتية الاحترافية مجاناً وبدون تسجيل (PDF ATS)',
    description:
      'أنشئ سيرة ذاتية احترافية ورسالة تحفيزية متوافقة مع أنظمة الفرز ATS مجاناً وبصيغة PDF بدون علامة مائية بـ 12 لغة.',
  },
  tr: {
    title: 'CVGratuit – Ücretsiz ve Kayıtsız Profesyonel CV Oluşturucu (PDF ATS)',
    description:
      'Kayıt olmadan ücretsiz ATS uyumlu CV ve ön yazı hazırlayın, filigransız A4 PDF olarak 12 dilde hemen indirin.',
  },
  ru: {
    title: 'CVGratuit – Бесплатный Конструктор Резюме Онлайн без Регистрации (PDF)',
    description:
      'Создайте профессиональное резюме и сопроводительное письмо для ATS бесплатно без подписок и скачайте PDF A4 на 12 языках.',
  },
  ja: {
    title: 'CVGratuit – 無料・登録不要の履歴書・職務経歴書メーカー (ATS対応PDF)',
    description:
      '登録不要・完全無料でATS対応の履歴書とカバーレターを作成し、透かしなしのA4 PDFを12言語で即座にダウンロードできます。',
  },
};

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function updateDocumentSeoMeta(params: {
  view: SeoAppView;
  article?: BlogPost | null;
  lang: SiteLanguage;
}) {
  if (typeof document === 'undefined') return;
  const { view, article, lang } = params;
  const langMeta = getLanguageMeta(lang);
  const pathname = viewToPathname(view, article);
  const langSuffix = lang !== 'fr' && (view === 'landing' || view === 'editor') ? `?lang=${lang}` : '';
  const canonicalUrl = `${BASE_SITE_URL}${pathname}${langSuffix}`;

  const landingCopy = LOCALIZED_LANDING_META[lang] || LOCALIZED_LANDING_META.fr;

  let title = landingCopy.title;
  let description = landingCopy.description;
  let ogType = 'website';

  if (view === 'article' && article) {
    title = article.metaTitle || article.title;
    description = article.metaDescription || landingCopy.description;
    ogType = 'article';
  } else if (view === 'blog') {
    title = 'Le Blog Emploi, CV & Recrutement France 2026 | CVGratuit';
    description =
      '74 guides pratiques rédigés par des experts RH en France : modèles de CV ATS, lettres de motivation, entretiens, salaires 2026 et reconversion CPF.';
  } else if (view === 'editor') {
    title =
      lang === 'fr'
        ? 'Éditeur de CV Gratuit en Ligne – Export PDF A4 & Score ATS | CVGratuit'
        : `${landingCopy.title} | Editor`;
  } else if (view === 'about') {
    title = 'À Propos de CVGratuit & Notre Mission Sans Frais Cachés';
  } else if (view === 'comments') {
    title = 'Avis & Témoignages Candidats Recrutés | CVGratuit';
  } else if (view === 'contact') {
    title = 'Contact & Support Utilisateurs | CVGratuit';
  } else if (view === 'terms') {
    title = "Conditions Générales d'Utilisation (CGU) | CVGratuit";
  } else if (view === 'disclaimer') {
    title = 'Mentions Légales | CVGratuit';
  } else if (view === 'privacy') {
    title = 'Politique de Confidentialité & RGPD | CVGratuit';
  }

  document.title = title;
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  upsertMetaTag('name', 'googlebot', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  upsertMetaTag('name', 'bingbot', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:locale', langMeta.hreflang.replace('-', '_'));
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertLinkTag('canonical', canonicalUrl);
}
