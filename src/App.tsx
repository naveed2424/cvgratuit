/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ResumeData, JobPreset, TemplateId } from './types/resume';
import { BlogPost } from './types/blog';
import { INITIAL_BLOG_POSTS } from './data/blogData';
import { LandingPage } from './components/LandingPage';
import { CvEditor } from './components/Editor/CvEditor';
import { AtsCheckerModal } from './components/AtsChecker/AtsCheckerModal';
import { CommentsPage } from './components/CommentsPage';
import { AboutPage } from './components/AboutPage';
import { BlogHome } from './components/Blog/BlogHome';
import { ArticleDetail } from './components/Blog/ArticleDetail';
import { DailyTopicGeneratorModal } from './components/Blog/DailyTopicGeneratorModal';
import { DailySchedulerDashboard } from './components/Blog/DailySchedulerDashboard';
import { SocialTrafficKitModal } from './components/Blog/SocialTrafficKitModal';
import { checkAndAutoPublishDailyArticle } from './utils/dailyEngine';
import { TermsPage } from './components/Legal/TermsPage';
import { DisclaimerPage } from './components/Legal/DisclaimerPage';
import { PrivacyPage } from './components/Legal/PrivacyPage';
import { ContactPage } from './components/Contact/ContactPage';
import { useLanguage } from './i18n/LanguageContext';
import { getLocalizedDefaultResume, isBuiltinSampleResume } from './i18n/sampleResumes';
import {
  resolveRouteFromLocation,
  viewToPathname,
  updateDocumentSeoMeta,
  persistAndLogSitemap,
  SeoAppView,
} from './utils/seo';

const STORAGE_KEY = 'cvgratuit_user_resume_v1';
const BLOG_STORAGE_KEY = 'cvgratuit_blog_posts_v1';

export type AppView = SeoAppView;

function loadInitialBlogPosts(): BlogPost[] {
  try {
    const saved = localStorage.getItem(BLOG_STORAGE_KEY);
    if (saved) {
      const normalizedSaved = saved.replace(/https?:\/\/cvgratuit\.fr/gi, 'https://cvgratuite.netlify.app');
      const parsed = JSON.parse(normalizedSaved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const initialIds = new Set(INITIAL_BLOG_POSTS.map((p) => p.id));
        const customPosts = parsed.filter((p: BlogPost) => !initialIds.has(p.id));
        return [...customPosts, ...INITIAL_BLOG_POSTS];
      }
    }
  } catch {}
  return INITIAL_BLOG_POSTS;
}

export default function App() {
  const { lang, isRtl } = useLanguage();

  // Blog posts storage with merge of all initial SEO articles
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(loadInitialBlogPosts);

  // Resolve initial view and article from the real URL pathname (supports direct Google/Bing/bookmark links)
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      return resolveRouteFromLocation(window.location.pathname, loadInitialBlogPosts()).view;
    }
    return 'landing';
  });

  const [selectedArticle, setSelectedArticle] = useState<BlogPost>(() => {
    if (typeof window !== 'undefined') {
      const posts = loadInitialBlogPosts();
      const resolved = resolveRouteFromLocation(window.location.pathname, posts);
      if (resolved.article) return resolved.article;
      return posts[0];
    }
    return INITIAL_BLOG_POSTS[0];
  });

  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return getLocalizedDefaultResume(lang);
  });

  const [isAtsModalOpen, setIsAtsModalOpen] = useState(false);
  const [isGeneratorModalOpen, setIsGeneratorModalOpen] = useState(false);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [socialKitArticle, setSocialKitArticle] = useState<BlogPost | null>(null);

  // Navigate cleanly while updating browser URL pathname (preserving ?lang=)
  const navigateTo = useCallback(
    (nextView: AppView, article?: BlogPost) => {
      if (article) {
        setSelectedArticle(article);
      }
      setView(nextView);

      if (typeof window !== 'undefined') {
        const nextPath = viewToPathname(nextView, article || selectedArticle);
        const searchParams = new URLSearchParams(window.location.search);
        const nextSearch = searchParams.toString() ? `?${searchParams.toString()}` : '';
        const targetUrl = `${nextPath}${nextSearch}`;
        if (window.location.pathname + window.location.search !== targetUrl) {
          window.history.pushState({ view: nextView }, '', targetUrl);
        }
      }
    },
    [selectedArticle]
  );

  // Handle browser Back/Forward buttons cleanly
  useEffect(() => {
    const onPopState = () => {
      const resolved = resolveRouteFromLocation(window.location.pathname, blogPosts);
      setView(resolved.view);
      if (resolved.article) {
        setSelectedArticle(resolved.article);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [blogPosts]);

  // Auto-publish today's daily article if not yet published
  useEffect(() => {
    const result = checkAndAutoPublishDailyArticle(blogPosts);
    if (result.newPublishedArticle) {
      setBlogPosts(result.updatedPosts);
    }
  }, []);

  // Auto-save resume data
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    } catch {}
  }, [resumeData]);

  // When switching language across the 12 supported languages, align builtin CV + cover letter completely
  useEffect(() => {
    setResumeData((prev) => {
      if (!isBuiltinSampleResume(prev)) {
        return prev;
      }
      const localized = getLocalizedDefaultResume(lang);
      return {
        ...localized,
        style: prev.style,
      };
    });
  }, [lang]);

  // Auto-save blog posts
  useEffect(() => {
    try {
      localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(blogPosts));
    } catch {}
  }, [blogPosts]);

  // Dynamic SEO Sitemap regeneration: updates localStorage, console.info, and /api/seo/update-sitemap whenever blogPosts changes
  useEffect(() => {
    persistAndLogSitemap(blogPosts);
  }, [blogPosts]);

  // Dynamic SEO document head tags (title, meta description, googlebot, bingbot, canonical, og:url)
  useEffect(() => {
    updateDocumentSeoMeta({
      view,
      article: selectedArticle,
      lang,
    });
  }, [view, selectedArticle, lang]);

  // Track page views in Google Analytics (gtag.js with official ID G-ZM8R2JF6WT)
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      const pageTitleMap: Record<AppView, string> = {
        landing: 'Accueil - Créateur de CV Gratuit',
        editor: 'Éditeur de CV en Ligne',
        comments: 'Avis Utilisateurs & Témoignages',
        about: 'À Propos de CVGratuit & Fondateur',
        blog: 'Le Mag Emploi & Carrière - Blog CV & Recrutement',
        article: selectedArticle ? selectedArticle.title : 'Article de Blog',
        terms: "Conditions Générales d'Utilisation (CGU)",
        disclaimer: 'Mentions Légales & Disclaimer',
        privacy: 'Politique de Confidentialité & RGPD',
        contact: 'Contact & Support Utilisateurs',
      };

      (window as any).gtag('event', 'page_view', {
        page_title: pageTitleMap[view] || view,
        page_location: window.location.href,
        page_path: viewToPathname(view, selectedArticle),
      });
    }
  }, [view, selectedArticle]);

  const handleSelectJobPreset = (preset: JobPreset) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        title: preset.title,
        summary: preset.summary,
      },
      experiences: preset.experiences.map((e, idx) => ({ ...e, id: `exp-${Date.now()}-${idx}` })),
      education: preset.education.map((e, idx) => ({ ...e, id: `edu-${Date.now()}-${idx}` })),
      skills: [...preset.skills],
      softSkills: [...preset.softSkills],
      languages: preset.languages.map((l, idx) => ({ ...l, id: `lang-${Date.now()}-${idx}` })),
      interests: [...preset.interests],
    }));
    navigateTo('editor');
  };

  const handleSelectTemplate = (templateId: TemplateId) => {
    setResumeData((prev) => ({
      ...prev,
      style: {
        ...prev.style,
        template: templateId,
      },
    }));
  };

  const handleOpenArticle = (article: BlogPost) => {
    navigateTo('article', article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePublishNewArticle = (newArticle: BlogPost) => {
    setBlogPosts((prev) => [newArticle, ...prev]);
    navigateTo('article', newArticle);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'article_published', {
        title: newArticle.title,
        category: newArticle.categoryId,
      });
    }
  };

  const localizedView = view === 'landing' || view === 'editor';

  return (
    <div dir={isRtl && localizedView ? 'rtl' : 'ltr'} className="min-h-screen bg-[#f7f1e5] font-sans">
      {view === 'blog' ? (
        <BlogHome
          posts={blogPosts}
          onSelectArticle={handleOpenArticle}
          onOpenGenerator={() => setIsGeneratorModalOpen(true)}
          onOpenScheduler={() => setIsSchedulerOpen(true)}
          onOpenSocialKit={(art) => setSocialKitArticle(art)}
          onBackToHome={() => navigateTo('landing')}
          onStartCreating={() => navigateTo('editor')}
          onOpenAbout={() => navigateTo('about')}
          onOpenContact={() => navigateTo('contact')}
          onOpenTerms={() => navigateTo('terms')}
          onOpenPrivacy={() => navigateTo('privacy')}
          onOpenDisclaimer={() => navigateTo('disclaimer')}
        />
      ) : view === 'article' && selectedArticle ? (
        <ArticleDetail
          article={selectedArticle}
          allPosts={blogPosts}
          onBackToBlog={() => navigateTo('blog')}
          onSelectArticle={handleOpenArticle}
          onOpenSocialKit={(art) => setSocialKitArticle(art)}
          onStartCreating={() => navigateTo('editor')}
          onOpenAbout={() => navigateTo('about')}
          onOpenContact={() => navigateTo('contact')}
          onOpenTerms={() => navigateTo('terms')}
          onOpenPrivacy={() => navigateTo('privacy')}
          onOpenDisclaimer={() => navigateTo('disclaimer')}
        />
      ) : view === 'terms' ? (
        <TermsPage
          onBackToHome={() => navigateTo('landing')}
          onOpenBlog={() => navigateTo('blog')}
          onStartCreating={() => navigateTo('editor')}
        />
      ) : view === 'disclaimer' ? (
        <DisclaimerPage
          onBackToHome={() => navigateTo('landing')}
          onOpenBlog={() => navigateTo('blog')}
          onStartCreating={() => navigateTo('editor')}
        />
      ) : view === 'privacy' ? (
        <PrivacyPage
          onBackToHome={() => navigateTo('landing')}
          onOpenBlog={() => navigateTo('blog')}
          onStartCreating={() => navigateTo('editor')}
        />
      ) : view === 'contact' ? (
        <ContactPage
          onBackToHome={() => navigateTo('landing')}
          onOpenBlog={() => navigateTo('blog')}
          onStartCreating={() => navigateTo('editor')}
        />
      ) : view === 'about' ? (
        <AboutPage
          onBackToHome={() => navigateTo('landing')}
          onStartCreating={() => navigateTo('editor')}
        />
      ) : view === 'comments' ? (
        <CommentsPage
          onBackToHome={() => navigateTo('landing')}
          onStartCreating={() => navigateTo('editor')}
        />
      ) : view === 'editor' ? (
        <CvEditor
          data={resumeData}
          onChange={setResumeData}
          onBackToHome={() => navigateTo('landing')}
        />
      ) : (
        <LandingPage
          onStartCreating={() => navigateTo('editor')}
          onSelectJobPreset={handleSelectJobPreset}
          onSelectTemplate={handleSelectTemplate}
          onOpenLetter={() => navigateTo('editor')}
          onOpenAtsChecker={() => setIsAtsModalOpen(true)}
          onOpenComments={() => navigateTo('comments')}
          onOpenAbout={() => navigateTo('about')}
          onOpenBlog={() => navigateTo('blog')}
          onOpenArticleSlug={(slug) => {
            const found = blogPosts.find((p) => p.slug === slug);
            if (found) {
              handleOpenArticle(found);
            } else {
              navigateTo('blog');
            }
          }}
          onOpenTerms={() => navigateTo('terms')}
          onOpenPrivacy={() => navigateTo('privacy')}
          onOpenDisclaimer={() => navigateTo('disclaimer')}
          onOpenContact={() => navigateTo('contact')}
        />
      )}

      {/* Standalone ATS audit modal if triggered */}
      <AtsCheckerModal
        isOpen={isAtsModalOpen}
        onClose={() => setIsAtsModalOpen(false)}
        data={resumeData}
      />

      {/* Daily Trending Topic Generator Modal */}
      <DailyTopicGeneratorModal
        isOpen={isGeneratorModalOpen}
        onClose={() => setIsGeneratorModalOpen(false)}
        onPublishArticle={handlePublishNewArticle}
      />

      {/* Daily Editorial Scheduler Dashboard */}
      {isSchedulerOpen && (
        <DailySchedulerDashboard
          posts={blogPosts}
          onSelectArticle={handleOpenArticle}
          onPublishArticle={handlePublishNewArticle}
          onOpenGenerator={() => {
            setIsSchedulerOpen(false);
            setIsGeneratorModalOpen(true);
          }}
          onOpenSocialKit={(art) => setSocialKitArticle(art)}
          onClose={() => setIsSchedulerOpen(false)}
        />
      )}

      {/* Viral Social Traffic Acquisition Kit Modal */}
      {socialKitArticle && (
        <SocialTrafficKitModal
          isOpen={!!socialKitArticle}
          onClose={() => setSocialKitArticle(null)}
          article={socialKitArticle}
        />
      )}
    </div>
  );
}
