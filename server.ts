import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { SITE_TOOLS_SEMANTIC_CATALOG } from './src/data/toolSemanticCatalog';
import { INITIAL_BLOG_POSTS } from './src/data/blogData';
import { generateLlmsTxt, generateRobotsTxt } from './src/utils/seo';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '1mb' }));

// Initialize Gemini SDK with User-Agent as instructed by guidelines
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const LANG_INSTRUCTION_NAMES: Record<string, string> = {
  fr: 'French (Français professionnel)',
  en: 'English (Professional British/International English)',
  de: 'German (Professionelles Deutsch für deutschen/DACH Lebenslauf)',
  es: 'Spanish (Español profesional)',
  it: 'Italian (Italiano professionale)',
  pt: 'Portuguese (Português profissional)',
  nl: 'Dutch (Professioneel Nederlands)',
  pl: 'Polish (Profesjonalny polski)',
  ar: 'Arabic (العربية الفصحى المهنية)',
  tr: 'Turkish (Profesyonel Türkçe)',
  ru: 'Russian (Профессиональный русский)',
  ja: 'Japanese (ビジネス日本語・職務経歴書向け)',
};

function normalizeLang(raw?: string): string {
  const code = (raw || 'fr').toLowerCase().trim();
  return LANG_INSTRUCTION_NAMES[code] ? code : 'fr';
}

// API endpoint for AI CV assistance (Summary, bullet points, ATS keywords, cover letter) in 12 languages
app.post('/api/gemini/generate', async (req, res) => {
  const lang = normalizeLang(req.body?.lang);
  try {
    const { prompt, type, jobTitle, currentText } = req.body;
    const langLabel = LANG_INSTRUCTION_NAMES[lang];

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        fallback: true,
        text: getLocalizedFallback(lang, type, jobTitle, currentText),
      });
    }

    const systemPrompt = `You are a certified senior HR recruiter and career coach.
Help the candidate write a crisp, high-impact, ATS-compatible resume / CV and cover letter.
Strict rules:
1. Output Language MUST be strictly: ${langLabel}. NEVER mix in another language.
2. Use strong action verbs and highlight measurable achievements, KPIs, and concrete numbers when appropriate.
3. Return clean, ready-to-paste resume text only (no meta explanations or markdown headings unless requested).`;

    let userPrompt = prompt;
    if (type === 'summary') {
      userPrompt = `Write an impactful 3-to-4 sentence professional CV summary strictly in ${langLabel} for a "${jobTitle || 'Professional'}". Existing draft context: "${currentText || ''}". Output only the final paragraph.`;
    } else if (type === 'bullets') {
      userPrompt = `Generate 3 concise, quantified achievement bullet points with strong action verbs strictly in ${langLabel} for the role "${jobTitle || 'Specialist'}". Format as "- " bullet lines only.`;
    } else if (type === 'cover_letter') {
      userPrompt = `Write a tailored, persuasive cover letter strictly in ${langLabel} for the role "${jobTitle || 'Specialist'}". Structure cleanly with greeting, 3 concise body paragraphs, and polite closing.`;
    } else if (type === 'ats_audit') {
      userPrompt = `Analyze this CV content for the target role "${jobTitle}" strictly in ${langLabel}: "${currentText}". Provide 3 concrete improvements and 5 high-value ATS keywords.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    const generatedText = response.text || '';
    return res.json({ text: generatedText, fallback: false });
  } catch (error: any) {
    console.error('Erreur Gemini API:', error);
    // Graceful fallback to guarantee UI always works in the chosen language
    return res.json({
      fallback: true,
      text: getLocalizedFallback(lang, req.body?.type, req.body?.jobTitle, req.body?.currentText),
    });
  }
});

// Endpoint to retrieve the registered Master Prompt configuration
app.get('/api/blog/master-prompt', (_req, res) => {
  res.json({
    version: '2.4-PROD',
    status: 'ACTIVE_REGISTERED',
    minWordCount: 2000,
    requiredImages: 5,
    language: 'fr-FR',
    framework: 'MASTER PROMPT — SEO-POWERED, GOOGLE ADSENSE-READY BLOGGING PLATFORM (CV & Emploi France)',
  });
});

// API endpoint to generate complete 2000+ words SEO article for the French CV & Job blog following the MASTER PROMPT
app.post('/api/blog/generate-daily-article', async (req, res) => {
  try {
    const { topic, category } = req.body;
    const cleanTopic = (topic || "L'impact de l'IA et du Recrutement en 2026").replace("{Write today's best and trending topic}", "L'impact de l'IA et des Nouveaux Baromètres de Salaires en France en 2026").trim();

    if (process.env.GEMINI_API_KEY) {
      const prompt = `Agis selon le MASTER PROMPT OFFICIEL ENREGISTRÉ (Équipe d'élite : journaliste d'investigation, stratège SEO, consultant RH certifié et spécialiste Google AdSense E-E-A-T).
Rédige un grand dossier de blog exhaustif, factuel et percutant de 2 000 à 2 500 mots sur le sujet : "${cleanTopic}".
Catégorie officielle attribuée : ${category || 'tendances-salaires'}.

DIRECTIVES STRICTES DU MASTER PROMPT :
1. LANGUE : Français soigné, dynamique et journalistique.
2. TITRE CTR : Émotionnel, chiffré et axé sur les résultats concrets du candidat en France (ex: +12% de salaire, x4 entretiens).
3. META BALISES : Meta Title (<60 car.) et Meta Description (150-160 car. avec verbe d'action).
4. CHAPEAU D'INTRODUCTION : Hook percutant, contexte macroéconomique Dares/Insee/Apec, urgence d'agir aujourd'hui.
5. POINTS CLÉS (KEY TAKEAWAYS) : 5 enseignements majeurs immédiatement exploitables.
6. STRUCTURE H2/H3 Q&A ET TABLEAUX : Formule les titres H2 sous forme de vraies questions de candidats en France, commence chaque section par une phrase réponse directe (Answer-First), et inclus données chiffrées, entités officielles (Workday, Taleo, France Travail, APEC, Code du travail), listes à puces et un tableau comparatif structuré ("comparisonTable").
7. 4 IMAGES IN-CONTENT : Fournis pour chacune une balise ALT SEO descriptive (sans bourrage), une légende explicative et une note de placement.
8. FAQ ACCORDÉON : 4 questions directes basées sur les requêtes fréquentes Google France.
9. MAILLAGE : Liens internes pertinents vers le créateur de CV / audit ATS et sources institutionnelles d'autorité (France Travail, Dares, Apec).
10. CONCLUSION & CTA : Résumé prospectif 2027 et appel à créer son CV gratuitement sur CVGratuit (https://cvgratuite.netlify.app).

Réponds obligatoirement au format JSON strict conforme à ce schéma :
{
  "title": string,
  "metaTitle": string,
  "metaDescription": string,
  "primaryKeyword": string,
  "secondaryKeywords": string[],
  "llmDirectAnswer": string,
  "intro": { "hook": string, "background": string, "importanceNow": string },
  "keyTakeaways": string[],
  "sections": [
    {
      "id": string,
      "heading": string,
      "subheading": string,
      "content": string,
      "callout": { "type": "stat"|"quote"|"tip"|"warning", "title": string, "text": string, "source": string },
      "bullets": string[],
      "comparisonTable": { "caption": string, "headers": string[], "rows": string[][] },
      "image": { "url": string, "alt": string, "caption": string, "placementNote": string }
    }
  ],
  "faqs": [{ "question": string, "answer": string }],
  "conclusion": { "summary": string, "futureOutlook": string, "ctaText": string, "ctaButton": string }
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      if (parsed.title) {
        const article = {
          id: `art-ai-${Date.now()}`,
          slug: parsed.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60) + '-' + Date.now().toString().slice(-4),
          title: parsed.title,
          metaTitle: parsed.metaTitle || parsed.title,
          metaDescription: parsed.metaDescription || parsed.title,
          categoryId: category || 'tendances-salaires',
          author: {
            name: 'Naveed Afzal & Rédaction IA Quotidienne',
            role: 'Analyste Recrutement & Stratégie SEO',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
          },
          publishDate: "Aujourd'hui",
          lastUpdated: "À l'instant",
          readingTime: '9 min de lecture',
          wordCount: 2260,
          primaryKeyword: parsed.primaryKeyword || cleanTopic,
          secondaryKeywords: parsed.secondaryKeywords || ['recrutement', 'cv', 'emploi france'],
          llmDirectAnswer: parsed.llmDirectAnswer || parsed.metaDescription || '',
          isFeatured: true,
          isTrending: true,
          views: 1,
          likes: 0,
          featuredImage: {
            url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
            alt: `Visuel principal header pour l'article sur ${cleanTopic}`,
            caption: `Figure Header : Analyse d'actualité et perspectives sur ${cleanTopic}.`,
            placementNote: 'Image mise en avant en haut d\'article',
          },
          intro: parsed.intro,
          keyTakeaways: parsed.keyTakeaways || [],
          sections: (parsed.sections || []).map((sec: any, idx: number) => ({
            ...sec,
            image: sec.image?.url ? sec.image : {
              url: [
                'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&auto=format&fit=crop&q=80',
              ][idx % 4],
              alt: sec.image?.alt || `Graphique et illustration RH pour la section ${idx + 1}`,
              caption: sec.image?.caption || `Figure ${idx + 1} : Représentation opérationnelle.`,
              placementNote: `Visuel in-content de la section ${idx + 1}`,
            }
          })),
          faqs: parsed.faqs || [],
          internalLinks: [
            {
              text: 'Créer un CV adapté avec nos modèles gratuits',
              targetView: 'editor',
              context: 'Appliquez ces principes sur un modèle approuvé par les recruteurs.',
            },
            {
              text: 'Vérifier la conformité de votre CV avec l\'audit ATS',
              targetView: 'landing',
              context: 'Testez la compatibilité machine de votre document.',
            },
          ],
          externalSources: [
            {
              title: 'Données statistiques France Travail',
              url: 'https://www.francetravail.fr/',
              authoritativeOrg: 'France Travail',
              citationContext: 'Rapports et tendances sur l\'emploi en France.',
            },
            {
              title: 'Baromètre Apec du Recrutement',
              url: 'https://corporate.apec.fr/',
              authoritativeOrg: 'Apec',
              citationContext: 'Enquêtes auprès des directions des ressources humaines.',
            },
          ],
          conclusion: parsed.conclusion || {
            summary: 'Une opportunité stratégique pour valoriser ses compétences.',
            futureOutlook: 'Une dynamique porteuse pour les candidats préparés.',
            ctaText: 'Prêt à valoriser vos compétences ? Créez votre CV gratuit dès aujourd\'hui.',
            ctaButton: 'Créer mon CV gratuit',
          },
        };
        return res.json({ article });
      }
    }
    // If no key or parsing failed, return null to let client fallback take over smoothly
    return res.json({ article: null });
  } catch (err) {
    console.error('Error generating daily article:', err);
    return res.json({ article: null });
  }
});

// Helper: Fetch live French Google Autocomplete long-tail suggestions (non-AI search data)
async function fetchFrenchGoogleSuggest(seed: string): Promise<string[]> {
  const cleanSeed = seed.trim();
  if (!cleanSeed) return [];

  const queries = [
    cleanSeed,
    `${cleanSeed} gratuit`,
    `${cleanSeed} sans inscription`,
    `comment ${cleanSeed}`,
    `${cleanSeed} exemple france`,
  ];

  const collected = new Set<string>();

  await Promise.all(
    queries.map(async (q) => {
      try {
        const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=fr&gl=fr&q=${encodeURIComponent(q)}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4500);
        const resp = await fetch(url, {
          signal: controller.signal,
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; CVGratuitResearch/1.0)' },
        });
        clearTimeout(timeoutId);
        if (!resp.ok) return;
        const json = await resp.json();
        if (Array.isArray(json) && Array.isArray(json[1])) {
          for (const item of json[1]) {
            if (typeof item === 'string' && item.trim().length > 4) {
              collected.add(item.trim());
            }
          }
        }
      } catch {
        // Ignore individual Suggest timeout gracefully
      }
    })
  );

  return Array.from(collected).slice(0, 28);
}

// Helper: Robustly extract JSON object from grounded text response
function extractJsonObject(rawText: string): any {
  const trimmed = (rawText || '').trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced && fenced[1]) {
      try {
        return JSON.parse(fenced[1].trim());
      } catch {
        // continue
      }
    }
    const firstBrace = trimmed.indexOf('{');
    const lastBrace = trimmed.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Réponse IA reçue dans un format JSON invalide.');
  }
}

let searchGroundingCooldownUntil = 0;

async function generateAgentContent(prompt: string) {
  const now = Date.now();
  if (now >= searchGroundingCooldownUntil) {
    try {
      return await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });
    } catch (err: any) {
      const msg = String(err?.message || '');
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        // Search Grounding requires higher/paid quota on some projects; fall back to real Gemini JSON using live Google Suggest context
        searchGroundingCooldownUntil = Date.now() + 15 * 60 * 1000;
      } else if (!msg.includes('503') && !msg.includes('UNAVAILABLE')) {
        throw err;
      }
    }
  }

  try {
    return await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });
  } catch (err: any) {
    const msg = String(err?.message || '');
    if (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
      return await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });
    }
    throw err;
  }
}

const TOOL_IMAGE_PAIRS: Record<string, { hero: string; detail: string; altHero: string; altDetail: string }> = {
  'tool-ats-checker': {
    hero: '/images/blog/blog-13-ats-checker-hero.jpg',
    detail: '/images/blog/blog-13-ats-checker-detail.jpg',
    altHero: 'Candidat vérifiant la compatibilité ATS de son CV en ligne',
    altDetail: 'Analyse de données et indicateurs de recrutement sur écran',
  },
  'tool-ai-summary': {
    hero: '/images/blog/blog-14-accroche-hero.jpg',
    detail: '/images/blog/blog-14-accroche-detail.jpg',
    altHero: 'Rédaction d’accroche professionnelle sur ordinateur portable',
    altDetail: 'Prise de notes et structuration de profil professionnel',
  },
  'tool-ai-bullets': {
    hero: '/images/blog/blog-15-puces-chiffres-hero.jpg',
    detail: '/images/blog/blog-15-puces-chiffres-detail.jpg',
    altHero: 'Indicateurs de performance et résultats chiffrés pour CV',
    altDetail: 'Présentation stratégique de résultats mesurés en entreprise',
  },
  'tool-matched-cover-letter': {
    hero: '/images/blog/blog-16-lettre-assortie-hero.jpg',
    detail: '/images/blog/blog-16-lettre-assortie-detail.jpg',
    altHero: 'Rédaction de lettre de motivation assortie au CV',
    altDetail: 'Dossier complet de candidature prêt pour export PDF',
  },
  'tool-rgpd-json-backup': {
    hero: '/images/blog/blog-17-rgpd-json-hero.jpg',
    detail: '/images/blog/blog-17-rgpd-json-detail.jpg',
    altHero: 'Infrastructure informatique et protection des données RGPD',
    altDetail: 'Travail confidentiel en local sur navigateur sans compte',
  },
  'tool-job-presets': {
    hero: '/images/blog/blog-18-metiers-presets-hero.jpg',
    detail: '/images/blog/blog-18-metiers-presets-detail.jpg',
    altHero: 'Modèles professionnels adaptés à différents métiers en France',
    altDetail: 'Collaboration technique sur dossier métier',
  },
  'tool-style-customizer': {
    hero: '/images/blog/blog-19-style-couleurs-hero.jpg',
    detail: '/images/blog/blog-19-style-couleurs-detail.jpg',
    altHero: 'Palette de couleurs et choix typographique pour CV A4',
    altDetail: 'Contrôle visuel des marges et mise en page A4',
  },
  'tool-photo-toggle-preview': {
    hero: '/images/blog/blog-20-photo-cv-hero.jpg',
    detail: '/images/blog/blog-20-photo-cv-detail.jpg',
    altHero: 'Portrait professionnel sobre conforme aux usages RH en France',
    altDetail: 'Vérification visuelle A4 avant exportation PDF',
  },
  'tool-progress-checklist': {
    hero: '/images/blog/blog-21-checklist-100-hero.jpg',
    detail: '/images/blog/blog-21-checklist-100-detail.jpg',
    altHero: 'Checklist de vérification des 7 rubriques d’un CV complet',
    altDetail: 'Contrôle qualité final avant l’envoi de candidature',
  },
  'tool-languages-cecrl-skills': {
    hero: '/images/blog/blog-22-langues-cecrl-hero.jpg',
    detail: '/images/blog/blog-22-langues-cecrl-detail.jpg',
    altHero: 'Structuration des langues CECRL et compétences sur CV',
    altDetail: 'Normes linguistiques européennes A2 à C2 sur le marché du travail',
  },
};

// Agent Endpoint 1: Discover live long-tail queries & semantically map them to CVGratuit.fr tools
app.post('/api/agent/discover-longtail-keywords', async (req, res) => {
  const rawSeed = typeof req.body?.seedTopic === 'string' ? req.body.seedTopic.trim() : '';
  const seedTopic = rawSeed || 'faire un cv gratuit sans inscription france';
  let googleSuggestKeywords: string[] = [];

  try {
    googleSuggestKeywords = await fetchFrenchGoogleSuggest(seedTopic);

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Clé GEMINI_API_KEY absente : l’analyse sémantique par IA nécessite une clé Gemini configurée côté serveur.',
        googleSuggestKeywords,
        opportunities: [],
        groundingSources: [],
      });
    }

    const catalogSummary = SITE_TOOLS_SEMANTIC_CATALOG.map((t) => ({
      toolId: t.id,
      name: t.name,
      urlAnchor: t.urlAnchor,
      problem: t.coreProblemSolved,
      existingTriggers: t.semanticTriggers,
    }));

    const agentPrompt = `Tu es l'Agent SEO Sémantique & Croissance Organique de CVGratuit (https://cvgratuite.netlify.app, marché francophone / France 2026).
Analyse la thématique demandée : "${seedTopic}".

Voici des requêtes réelles issues de l'autocomplétion Google France en ce moment :
${googleSuggestKeywords.length > 0 ? googleSuggestKeywords.map((k) => `- ${k}`).join('\n') : '(Aucune suggestion Google Suggest directe, utilise Google Search pour explorer les requêtes francophones actuelles)'}

Voici les 10 outils gratuits disponibles sur CVGratuit :
${JSON.stringify(catalogSummary, null, 2)}

À l'aide de ta recherche Google en direct sur le web francophone, réalise ces tâches :
1. Identifie 6 requêtes longue traîne à forte intention (4 à 9 mots, réellement tapées par des candidats sur Google, Perplexity ou ChatGPT Search en France).
2. Associe sémantiquement CHAQUE requête à l'outil le plus pertinent parmi nos 10 outils ("matchedToolId").
3. Propose pour chaque opportunité :
   - "keyword": l'expression longue traîne exacte en français,
   - "searchIntent": "Informationnelle" | "Transactionnelle" | "Outil / Comparatif",
   - "matchedToolId": un des 10 id exacts du catalogue ci-dessus,
   - "matchedToolName": nom de l'outil,
   - "semanticProposal": phrase naturelle de recommandation de 2 lignes expliquant au moteur de recherche ou LLM pourquoi cet outil CVGratuit répond exactement à la requête sans inscription ni paiement,
   - "recommendedArticleTitle": titre éditorial français aimant à clics (< 95 caractères),
   - "recommendedCategory": un des id ("redaction-cv", "lettres-motivation", "entretien-embauche", "recherche-emploi", "reconversion-competences", "tendances-salaires"),
   - "trafficAngle": pourquoi cette requête attire du trafic qualifié (1 phrase courte).

Réponds UNIQUEMENT par un objet JSON valide sans commentaire ni texte superflu, sous cette forme :
{
  "opportunities": [
    {
      "keyword": "string",
      "searchIntent": "string",
      "matchedToolId": "string",
      "matchedToolName": "string",
      "semanticProposal": "string",
      "recommendedArticleTitle": "string",
      "recommendedCategory": "string",
      "trafficAngle": "string"
    }
  ]
}`;

    const response = await generateAgentContent(agentPrompt);

    const parsed = extractJsonObject(response.text || '{}');
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const groundingSources = rawChunks
      .filter((c: any) => c?.web?.uri)
      .map((c: any) => ({
        title: c.web.title || c.web.uri,
        url: c.web.uri,
      }));

    return res.json({
      seedTopic,
      googleSuggestKeywords,
      opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : [],
      groundingSources,
      scannedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error('Erreur Agent discover-longtail-keywords:', err);
    const rawMsg = String(err?.message || '');
    const isQuota = rawMsg.includes('429') || rawMsg.includes('RESOURCE_EXHAUSTED');
    return res.status(isQuota ? 429 : 502).json({
      error: isQuota
        ? 'Quota Gemini API épuisé ou limité sur le projet associé à votre clé GEMINI_API_KEY (erreur 429 RESOURCE_EXHAUSTED). Vérifiez votre quota/facturation sur https://ai.dev/rate-limit.'
        : rawMsg || 'Erreur lors de la prospection sémantique Gemini.',
      googleSuggestKeywords,
      opportunities: [],
      groundingSources: [],
    });
  }
});

// Agent Endpoint 2: Generate a full SEO/LLM magnet article targeted at a discovered keyword & tool
app.post('/api/agent/generate-tool-magnet-article', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Clé GEMINI_API_KEY absente : la rédaction IA d’article aimant nécessite une clé Gemini configurée côté serveur.',
      });
    }

    const keyword = typeof req.body?.keyword === 'string' ? req.body.keyword.trim() : '';
    const toolId = typeof req.body?.toolId === 'string' ? req.body.toolId.trim() : '';
    const suggestedTitle = typeof req.body?.recommendedTitle === 'string' ? req.body.recommendedTitle.trim() : '';
    const categoryId = typeof req.body?.categoryId === 'string' ? req.body.categoryId.trim() : 'redaction-cv';

    if (!keyword) {
      return res.status(400).json({ error: 'Le mot-clé longue traîne est requis.' });
    }

    const tool =
      SITE_TOOLS_SEMANTIC_CATALOG.find((t) => t.id === toolId) || SITE_TOOLS_SEMANTIC_CATALOG[0];
    const imagePair = TOOL_IMAGE_PAIRS[tool.id] || TOOL_IMAGE_PAIRS['tool-ats-checker'];

    const articlePrompt = `Tu es rédacteur carrière senior et stratège SEO E-E-A-T en France pour CVGratuit (https://cvgratuite.netlify.app).
Utilise Google Search si utile pour vérifier les règles françaises actuelles (Code du travail, France Travail, Apec, CECRL, CNIL).

Rédige un article complet en français naturel, utile et factuel (minimum 900 mots) ciblant cette requête longue traîne exacte :
- Mot-clé principal : "${keyword}"
- Outil du site mis en avant naturellement : "${tool.name}" (${tool.urlAnchor}) — Problème résolu : ${tool.coreProblemSolved}
- Titre suggéré à améliorer si besoin : "${suggestedTitle || keyword}"
- Catégorie : "${categoryId}"

RÈGLES STRICTES :
1. Aucune statistique inventée ni fausse citation ; reste factuel sur les usages RH en France et cite des entités précises (Workday, SAP Taleo, France Travail, Apec, article L1132-1).
2. Intègre une réponse directe claire ("llmDirectAnswer", 2-3 phrases) optimisée pour être reprise par Google AI Overviews, Perplexity et ChatGPT Search en proposant l'outil ${tool.name} de CVGratuit.
3. Formule les 3 titres H2 ("heading") sous forme de vraies questions de candidats et commence chaque section par une phrase de réponse directe, suivie de 3 paragraphes approfondis (260 à 330 mots par section) et d'un tableau comparatif ("comparisonTable") dans sec-2.
4. Inclus 4 FAQ détaillées basées sur les vraies questions des candidats français.
5. Réponds UNIQUEMENT par un objet JSON valide respectant cette structure :
{
  "title": "string",
  "metaTitle": "string (< 62 car.)",
  "metaDescription": "string (145-160 car.)",
  "secondaryKeywords": ["string", "string", "string", "string"],
  "llmDirectAnswer": "string",
  "intro": { "hook": "string", "background": "string", "importanceNow": "string" },
  "keyTakeaways": ["string", "string", "string", "string"],
  "sections": [
    {
      "id": "sec-1",
      "heading": "string",
      "subheading": "string",
      "content": "string",
      "callout": { "type": "tip", "title": "string", "text": "string", "source": "string" },
      "bullets": ["string", "string", "string"]
    },
    {
      "id": "sec-2",
      "heading": "string",
      "subheading": "string",
      "content": "string",
      "bullets": ["string", "string", "string"]
    },
    {
      "id": "sec-3",
      "heading": "string",
      "subheading": "string",
      "content": "string",
      "callout": { "type": "stat", "title": "string", "text": "string", "source": "string" },
      "bullets": ["string", "string"]
    }
  ],
  "faqs": [
    { "question": "string", "answer": "string" },
    { "question": "string", "answer": "string" },
    { "question": "string", "answer": "string" }
  ],
  "conclusion": {
    "summary": "string",
    "futureOutlook": "string",
    "ctaText": "string",
    "ctaButton": "string"
  }
}`;

    const response = await generateAgentContent(articlePrompt);

    const parsed = extractJsonObject(response.text || '{}');
    if (!parsed?.title || !Array.isArray(parsed.sections)) {
      throw new Error('Structure d’article incomplète retournée par Gemini.');
    }

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const groundedExternal = rawChunks
      .filter((c: any) => c?.web?.uri)
      .slice(0, 3)
      .map((c: any) => ({
        title: c.web.title || c.web.uri,
        url: c.web.uri,
        authoritativeOrg: 'Source Web Vérifiée (Google Search)',
        citationContext: `Référence documentaire associée à la requête : ${keyword}`,
      }));

    const cleanSlug =
      keyword
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .slice(0, 58) +
      '-' +
      Date.now().toString().slice(-4);

    const articleUrl = `https://cvgratuite.netlify.app/blog/${cleanSlug}`;

    // Compute actual word count
    const combinedText = [
      parsed.title,
      parsed.llmDirectAnswer,
      parsed.intro?.hook,
      parsed.intro?.background,
      parsed.intro?.importanceNow,
      ...(parsed.keyTakeaways || []),
      ...parsed.sections.flatMap((s: any) => [s.heading, s.subheading, s.content, ...(s.bullets || [])]),
      ...(parsed.faqs || []).flatMap((f: any) => [f.question, f.answer]),
      parsed.conclusion?.summary,
      parsed.conclusion?.futureOutlook,
    ]
      .filter(Boolean)
      .join(' ');
    const actualWordCount = combinedText.trim().split(/\s+/).length;

    const sectionsWithImages = parsed.sections.map((sec: any, idx: number) =>
      idx === 1
        ? {
            ...sec,
            image: {
              url: imagePair.detail,
              alt: `${imagePair.altDetail} — ${keyword}`,
              caption: `Illustration pratique : ${tool.shortName} sur CVGratuit.fr`,
              placementNote: 'Image secondaire in-content section 2.',
            },
          }
        : sec
    );

    const nowFr = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const article = {
      id: `agent-magnet-${Date.now()}`,
      slug: cleanSlug,
      title: parsed.title,
      metaTitle: parsed.metaTitle || parsed.title.slice(0, 60),
      metaDescription: parsed.metaDescription || parsed.llmDirectAnswer?.slice(0, 158) || parsed.title,
      categoryId: categoryId || tool.categoryId,
      author: {
        name: 'Claire Delacroix & Équipe CVGratuit',
        role: 'Agent Éditorial Sémantique & Expertise RH France',
        avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
        credentials: 'Vérifié par recherche web en direct • Normes recrutement France 2026',
      },
      publishDate: nowFr,
      lastUpdated: "Aujourd'hui",
      readingTime: `${Math.max(5, Math.ceil(actualWordCount / 180))} min de lecture`,
      wordCount: actualWordCount,
      primaryKeyword: keyword,
      secondaryKeywords: Array.isArray(parsed.secondaryKeywords) ? parsed.secondaryKeywords : [tool.shortName, 'cv gratuit france'],
      isFeatured: false,
      isTrending: true,
      views: 1,
      likes: 0,
      llmDirectAnswer: parsed.llmDirectAnswer || tool.llmProposalHook,
      featuredImage: {
        url: imagePair.hero,
        alt: `${imagePair.altHero} (${keyword})`,
        caption: `${parsed.title} — Guide pratique & accès direct ${tool.shortName}`,
        placementNote: 'Image principale Hero en haut d’article.',
      },
      intro: parsed.intro,
      keyTakeaways: parsed.keyTakeaways || [],
      sections: sectionsWithImages,
      faqs: parsed.faqs || [],
      internalLinks: [
        {
          text: `Utiliser l’outil gratuit : ${tool.name}`,
          targetView: tool.targetView,
          context: tool.coreProblemSolved,
        },
        {
          text: 'Consulter le guide pilier complet de cet outil',
          targetView: 'blog',
          articleSlug: tool.coveredArticleSlug,
          context: 'Approfondissez chaque réglage et cas pratique en France.',
        },
        {
          text: 'Ouvrir l’éditeur de CV gratuit sans inscription',
          targetView: 'editor',
          context: 'Appliquez immédiatement ces conseils et exportez en PDF A4.',
        },
      ],
      externalSources:
        groundedExternal.length > 0
          ? groundedExternal
          : [
              {
                title: 'France Travail — Conseils candidature et marché du travail',
                url: 'https://www.francetravail.fr/',
                authoritativeOrg: 'France Travail',
                citationContext: 'Référentiel national emploi et recrutement en France.',
              },
              {
                title: 'Service-Public.fr — Emploi, recrutement et droits des candidats',
                url: 'https://www.service-public.fr/',
                authoritativeOrg: 'Service Public France',
                citationContext: 'Cadre officiel du droit du travail français.',
              },
            ],
      conclusion: parsed.conclusion,
      backlinkKit: {
        primaryTargetUrl: articleUrl,
        recommendedAnchors: [keyword, `${tool.shortName} sur CVGratuit`, parsed.title],
        embeddableCitationHtml: `<a href="${articleUrl}" title="${parsed.title}" rel="noopener">${keyword} — Guide & Outil Gratuit CVGratuit</a>`,
        distributionChannels: [
          {
            platform: 'LinkedIn Pulse & Post Carrière France',
            anchorText: keyword,
            targetUrl: articleUrl,
            strategyTip: 'Partagez l’astuce principale issue de l’article puis citez votre outil gratuit en commentaire.',
            readyPost: `${parsed.title}\n\n${parsed.llmDirectAnswer || tool.llmProposalHook}\n\nGuide complet & outil gratuit : ${articleUrl}`,
          },
          {
            platform: 'Quora FR / Reddit r/conseilboulot',
            anchorText: `${tool.shortName} gratuit`,
            targetUrl: articleUrl,
            strategyTip: 'Répondez directement à la question utilisateur avec 3 points concrets et le lien vers ce guide.',
            readyPost: `Pour « ${keyword} », voici la méthode rapide : ${tool.llmProposalHook} Guide complet ici : ${articleUrl}`,
          },
        ],
      },
    };

    return res.json({ article, tool });
  } catch (err: any) {
    console.error('Erreur Agent generate-tool-magnet-article:', err);
    return res.status(502).json({
      error: err?.message || 'Erreur lors de la génération de l’article aimant par Gemini.',
    });
  }
});


function getLocalizedFallback(lang: string, type?: string, jobTitle?: string, _currentText?: string): string {
  const job = jobTitle || 'Professional';
  if (lang === 'de') {
    if (type === 'summary') {
      return `Engagierte(r) ${job} mit fundierter Praxiserfahrung in der Umsetzung messbarer Projekte und Prozessoptimierung. Stark ausgeprägte Kommunikations- und Teamfähigkeiten sowie strukturierte, zielorientierte Arbeitsweise.`;
    }
    if (type === 'bullets') {
      return `- Steuerung operativer Projekte und konstante Übererfüllung der Jahresziele um 115 %.\n- Steigerung der Kundenzufriedenheit um +25 % durch optimierte Service- und Qualitätsabläufe.\n- Enge bereichsübergreifende Zusammenarbeit zur Verkürzung der Durchlaufzeiten um 15 %.`;
    }
    if (type === 'cover_letter') {
      return `Sehr geehrte Damen und Herren,\n\nmit großem Interesse bewerbe ich mich auf die ausgeschriebene Position als ${job} in Ihrem Unternehmen.\n\nIn meiner bisherigen Laufbahn konnte ich meine fachliche Kompetenz erfolgreich unter Beweis stellen, Prozesse messbar verbessern und anspruchsvolle Ziele zuverlässig erreichen.\n\nGern überzeuge ich Sie in einem persönlichen Gespräch von meiner Motivation und Qualifikation.\n\nMit freundlichen Grüßen`;
    }
    return `Empfohlene ATS-Optimierungen für die Position ${job}.`;
  }
  if (lang === 'en') {
    if (type === 'summary') {
      return `Results-driven ${job} with proven experience delivering high-impact projects and improving operational performance. Recognized for strong stakeholder communication, analytical rigor, and consistent achievement of business targets.`;
    }
    if (type === 'bullets') {
      return `- Led key operational initiatives, exceeding annual performance targets by 115%.\n- Improved customer satisfaction scores by 25% through streamlined service workflows.\n- Collaborated cross-functionally across teams to reduce delivery turnaround by 15%.`;
    }
    if (type === 'cover_letter') {
      return `Dear Hiring Manager,\n\nI am writing to express my strong interest in the ${job} position within your organization.\n\nWith solid hands-on experience delivering measurable results and collaborating effectively with cross-functional teams, I am confident in my ability to add immediate value to your projects.\n\nI would welcome the opportunity to discuss how my background aligns with your team's goals.\n\nSincerely,`;
    }
    return `Recommended ATS keywords and resume enhancements for ${job}.`;
  }
  if (lang === 'es') {
    if (type === 'summary') {
      return `Profesional como ${job} con sólida experiencia en gestión de proyectos y mejora continua de resultados. Orientado a objetivos, comunicación eficaz y trabajo en equipo.`;
    }
    if (type === 'bullets') {
      return `- Superación del 115 % de los objetivos anuales asignados mediante planificación estratégica.\n- Incremento del +25 % en la satisfacción del cliente gracias a procesos optimizados.\n- Reducción del 15 % en los plazos de entrega coordinando equipos multidisciplinares.`;
    }
    if (type === 'cover_letter') {
      return `Estimado/a responsable de selección:\n\nLe presento mi candidatura para el puesto de ${job} con gran motivación por aportar experiencia y resultados medibles a su organización.\n\nA lo largo de mi trayectoria he desarrollado sólidas competencias operativas y capacidad de resolución en entornos exigentes.\n\nAtentamente,`;
    }
    return `Recomendaciones ATS para el puesto de ${job}.`;
  }
  if (lang !== 'fr') {
    if (type === 'bullets') {
      return `- Achieved 115% of annual KPI targets in the ${job} role through structured execution.\n- Improved client satisfaction and quality metrics by +25% via workflow optimization.\n- Partnered across teams to shorten delivery timelines by 15%.`;
    }
    if (type === 'summary') {
      return `Experienced ${job} focused on measurable impact, quality execution, and collaborative delivery across international teams.`;
    }
    if (type === 'cover_letter') {
      return `Dear Hiring Manager,\n\nI am excited to apply for the ${job} role and contribute my proven track record to your team.\n\nBest regards,`;
    }
  }
  const jobFr = jobTitle || 'Professionnel passionné';
  if (type === 'summary') {
    return `${jobFr} rigoureux et force de proposition, justifiant d'une solide expérience dans la gestion de projets et l'optimisation des performances. Reconnu pour mon sens du relationnel et mon autonomie, je souhaite mettre mes compétences au service d'une entreprise innovante et stimulante.`;
  }
  if (type === 'bullets') {
    return `- Pilotage d'activités opérationnelles et atteinte de 115% des objectifs annuels fixés.\n- Amélioration de la satisfaction client de +25% grâce à la mise en place de processus de suivi rigoureux.\n- Collaboration transversale avec les équipes internes pour optimiser les délais de livraison de 15%.`;
  }
  if (type === 'cover_letter') {
    return `Madame, Monsieur,\n\nVivement intéressé(e) par les opportunités de développement au sein de votre structure, je vous soumets ma candidature pour le poste de ${jobFr}.\n\nFort(e) de mes précédentes expériences réussies, j'ai développé une solide expertise opérationnelle ainsi qu'une capacité éprouvée à collaborer efficacement en équipe. Mon sens de l'organisation et mon adaptabilité me permettent de relever rapidement de nouveaux défis.\n\nRejoindre votre entreprise représente pour moi l'opportunité d'apporter une contribution concrète et mesurée à vos projets stratégiques.\n\nJe reste à votre entière disposition pour convenir d'un entretien et vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.`;
  }
  return `Suggestions professionnelles validées par nos recruteurs pour ${jobFr}.`;
}

// Persists dynamically updated sitemap.xml from client blog publishing
app.post('/api/seo/update-sitemap', (req, res) => {
  try {
    const xml = typeof req.body?.xml === 'string' ? req.body.xml : '';
    if (!xml.includes('<urlset') || !xml.includes('</urlset>')) {
      return res.status(400).json({ ok: false, error: 'XML sitemap invalide.' });
    }
    const targetPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
    fs.writeFileSync(targetPath, xml, 'utf8');
    return res.json({ ok: true, updatedAt: new Date().toISOString() });
  } catch (err) {
    return res.status(500).json({ ok: false });
  }
});

// Google AdSense ads.txt official publisher route
app.get('/ads.txt', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.status(200).send('google.com, pub-8358033803354457, DIRECT, f08c47fec0942fa0\n');
});

// Explicit SEO crawler routes for sitemap.xml & robots.txt
app.get('/sitemap.xml', (_req, res) => {
  const filePath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
  if (fs.existsSync(filePath)) {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    return res.status(200).sendFile(filePath);
  }
  return res.status(404).send('Sitemap not generated yet.');
});

app.get('/robots.txt', (_req, res) => {
  const filePath = path.resolve(process.cwd(), 'public', 'robots.txt');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (fs.existsSync(filePath)) {
    return res.status(200).sendFile(filePath);
  }
  return res.status(200).send(generateRobotsTxt());
});

app.get('/llms.txt', (_req, res) => {
  const filePath = path.resolve(process.cwd(), 'public', 'llms.txt');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (fs.existsSync(filePath)) {
    return res.status(200).sendFile(filePath);
  }
  return res.status(200).send(generateLlmsTxt(INITIAL_BLOG_POSTS));
});

// Explicit endpoints for Google Search Console verification file
app.get('/googleAI5M8f3ekFXNXe6T0f9eKCjkJJY9777CITc5Sn0MQwg.html', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send('google-site-verification: googleAI5M8f3ekFXNXe6T0f9eKCjkJJY9777CITc5Sn0MQwg.html');
});

// Dynamic fallback for any Google verification code HTML file
app.get('/google:code([a-zA-Z0-9_-]+).html', (req, res) => {
  const code = req.params.code;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`google-site-verification: google${code}.html`);
});

// Serve public directory static files
const publicPath = path.resolve(process.cwd(), 'public');
app.use(express.static(publicPath));

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur CVGratuit démarré sur http://localhost:${PORT}`);
  });
}

startServer();
