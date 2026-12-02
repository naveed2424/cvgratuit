import React, { useState, useEffect, useMemo } from 'react';
import { FAQ_ITEMS, FaqCategoryGroup, FaqItem } from '../data/seoData';
import { ChevronDown, Search, ArrowRight, X, ChevronsUpDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface LandingFaqSectionProps {
  onStartCreating: () => void;
  onOpenLetter: () => void;
  onOpenAtsChecker: () => void;
  onOpenBlog?: () => void;
  onOpenArticleSlug?: (slug: string) => void;
}

const CATEGORY_FILTERS: Array<'Toutes' | FaqCategoryGroup> = [
  'Toutes',
  'CV & ATS',
  'Recrutement France',
  'Candidature & Lettre',
  'Gratuité & RGPD',
];

export const LandingFaqSection: React.FC<LandingFaqSectionProps> = ({
  onStartCreating,
  onOpenLetter,
  onOpenAtsChecker,
  onOpenBlog,
  onOpenArticleSlug,
}) => {
  const { ui, meta } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'Toutes' | FaqCategoryGroup>('Toutes');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set([FAQ_ITEMS[0]?.id || '']));

  // Synchronize Schema.org FAQPage JSON-LD in <head> while LandingPage is mounted,
  // and remove cleanly on unmount to avoid duplicate FAQPage schema on article pages.
  useEffect(() => {
    const scriptId = 'landing-faq-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const faqStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': 'https://cvgratuite.netlify.app/#faq',
      inLanguage: meta.hreflang,
      name: ui.sections.faqHeading,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };

    scriptEl.text = JSON.stringify(faqStructuredData);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [meta.hreflang, ui.sections.faqHeading]);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'Toutes' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const allFilteredOpen =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds.has(item.id));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allFilteredOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(filteredFaqs.map((item) => item.id)));
    }
  };

  const handleCategoryChange = (cat: 'Toutes' | FaqCategoryGroup) => {
    setSelectedCategory(cat);
    const matching = FAQ_ITEMS.filter((item) => cat === 'Toutes' || item.category === cat);
    if (matching.length > 0) {
      setOpenIds((prev) => {
        const next = new Set(prev);
        if (!matching.some((m) => next.has(m.id))) {
          next.add(matching[0].id);
        }
        return next;
      });
    }
  };

  const handleAction = (item: FaqItem) => {
    if (item.actionTarget === 'editor') {
      onStartCreating();
    } else if (item.actionTarget === 'letter') {
      onOpenLetter();
    } else if (item.actionTarget === 'ats') {
      onOpenAtsChecker();
    } else if (item.actionTarget === 'blog') {
      if (item.articleSlug && onOpenArticleSlug) {
        onOpenArticleSlug(item.articleSlug);
      } else if (onOpenBlog) {
        onOpenBlog();
      }
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="landing-faq-heading"
      className="py-20 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
            {ui.sections.faqEyebrow}
          </p>
          <h2
            id="landing-faq-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight text-balance"
          >
            {ui.sections.faqHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {ui.sections.faqSubtitle}
          </p>
        </div>

        {/* Interactive Controls Bar: Search + Category Filter Tabs + Expand/Collapse All */}
        <div className="space-y-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.sections.faqSearchPlaceholder}
                aria-label={ui.sections.faqHeading}
                className="w-full min-h-[44px] pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleToggleAll}
              disabled={filteredFaqs.length === 0}
              className="min-h-[44px] px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 disabled:opacity-50 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
            >
              <ChevronsUpDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <span>{allFilteredOpen ? ui.sections.faqCollapseAll : ui.sections.faqExpandAll}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter FAQ by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const isActive = selectedCategory === cat;
                const count =
                  cat === 'Toutes'
                    ? FAQ_ITEMS.length
                    : FAQ_ITEMS.filter((i) => i.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{cat === 'Toutes' ? ui.sections.faqAllFilter : cat}</span>
                    <span className="ml-1.5 text-[11px] text-slate-400 tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
              {filteredFaqs.length} FAQ
            </span>
          </div>
        </div>

        {/* Single-elevation Accordion Container */}
        {filteredFaqs.length > 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden shadow-xs">
            {filteredFaqs.map((item, index) => {
              const isOpen = openIds.has(item.id);
              const headerId = `${item.id}-header`;
              const panelId = `${item.id}-panel`;
              const formattedNum = String(index + 1).padStart(2, '0');

              return (
                <div key={item.id} className="bg-white">
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={headerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full min-h-[56px] px-5 sm:px-6 py-4 text-left flex items-start sm:items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-[-2px]"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <span className="text-xs font-mono font-semibold text-blue-600 tabular-nums pt-0.5 shrink-0">
                          {formattedNum}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <span className="block text-sm sm:text-base font-bold text-slate-900 leading-snug">
                            {item.question}
                          </span>
                          <span className="block text-xs text-slate-500 font-medium">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 mt-0.5 sm:mt-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-blue-600' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    aria-hidden={!isOpen}
                    className={
                      isOpen
                        ? 'px-5 sm:px-6 pb-5 pt-1 pl-12 sm:pl-14 text-sm text-slate-600 leading-relaxed space-y-3'
                        : 'hidden'
                    }
                  >
                    <p>{item.answer}</p>

                    {item.actionLabel && item.actionTarget && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleAction(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 rounded"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              Aucune question ne correspond à « {searchQuery} ».
            </p>
            <p className="text-xs text-slate-500">
              Réinitialisez le filtre ou explorez tous nos guides détaillés sur le recrutement en France.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Toutes');
                }}
                className="min-h-[40px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition cursor-pointer whitespace-nowrap"
              >
                Afficher toutes les questions
              </button>
              {onOpenBlog && (
                <button
                  type="button"
                  onClick={onOpenBlog}
                  className="min-h-[40px] px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition cursor-pointer whitespace-nowrap"
                >
                  Explorer le blog emploi
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
