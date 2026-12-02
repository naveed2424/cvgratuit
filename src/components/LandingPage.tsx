import React from 'react';
import { TEMPLATES } from '../data/templates';
import { JOB_PRESETS } from '../data/jobPresets';
import { TESTIMONIALS, RECRUITER_BRANDS } from '../data/seoData';
import { LandingFaqSection } from './LandingFaqSection';
import { JobPreset, TemplateId } from '../types/resume';
import { useLanguage, LanguageSwitcher } from '../i18n/LanguageContext';
import { getLocalizedDefaultResume, getLocalizedJobPresets } from '../i18n/sampleResumes';
import {
  Sparkles, CheckCircle2, ArrowRight, Star, ShieldCheck,
  FileText, Palette, Users, ChevronRight, Check,
  Building2, Laptop, MessageSquare, Terminal
} from 'lucide-react';

interface Props {
  onStartCreating: () => void;
  onSelectJobPreset: (preset: JobPreset) => void;
  onSelectTemplate: (templateId: TemplateId) => void;
  onOpenLetter: () => void;
  onOpenAtsChecker: () => void;
  onOpenComments: () => void;
  onOpenAbout: () => void;
  onOpenBlog?: () => void;
  onOpenArticleSlug?: (slug: string) => void;
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
  onOpenDisclaimer?: () => void;
  onOpenContact?: () => void;
}

export const LandingPage: React.FC<Props> = ({
  onStartCreating,
  onSelectJobPreset,
  onSelectTemplate,
  onOpenLetter,
  onOpenAtsChecker,
  onOpenComments,
  onOpenAbout,
  onOpenBlog,
  onOpenArticleSlug,
  onOpenTerms,
  onOpenPrivacy,
  onOpenDisclaimer,
  onOpenContact,
}) => {
  const { lang, ui, cv, isRtl } = useLanguage();
  const heroSample = getLocalizedDefaultResume(lang);
  const localizedPresets = getLocalizedJobPresets(lang, JOB_PRESETS);

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={onStartCreating}>
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              CV<span className="text-blue-600">Gratuit</span>
            </span>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-semibold text-slate-600">
            <button
              onClick={onOpenBlog}
              className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 hover:bg-amber-200 transition font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>{ui.nav.blog}</span>
            </button>
            <a href="#modeles" className="hover:text-blue-600 transition">{ui.nav.templates}</a>
            <a href="#metiers" className="hover:text-blue-600 transition">{ui.nav.examples}</a>
            <a href="#etapes" className="hover:text-blue-600 transition">{ui.nav.howItWorks}</a>
            <a href="#ats-checker" className="hover:text-blue-600 transition">{ui.nav.atsChecker}</a>
            <button
              onClick={onOpenComments}
              className="hover:text-blue-600 transition cursor-pointer flex items-center gap-1.5 font-semibold text-slate-600"
            >
              <span>{ui.nav.reviews}</span>
              <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                <span>4.9/5</span>
              </span>
            </button>
            <button
              onClick={onOpenAbout}
              className="hover:text-blue-600 transition cursor-pointer font-semibold text-slate-600 flex items-center gap-1"
            >
              <span>{ui.nav.about}</span>
            </button>
            <button
              onClick={onOpenContact}
              className="hover:text-blue-600 transition cursor-pointer font-semibold text-slate-600"
            >
              {ui.nav.contact}
            </button>
          </nav>

          {/* Right: 12-Language Switcher + CTA */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <button
              onClick={onStartCreating}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition cursor-pointer flex items-center gap-1.5"
            >
              <span>{ui.nav.createCv}</span>
              <ArrowRight className="w-4 h-4 hidden sm:inline" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-gradient-to-b from-[#f7f1e5] via-[#faf5ec] to-[#f4ebe0]">
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <img
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1920&auto=format&fit=crop&q=80"
            alt="Workspace"
            className="w-full h-full object-cover object-center opacity-30 mix-blend-multiply filter contrast-125 sepia-[0.25]"
          />
          <div
            className="absolute top-0 right-0 w-1/2 h-full opacity-20 bg-cover bg-no-repeat bg-right"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80')`
            }}
          ></div>
          <div className="absolute inset-0 bg-office-grid-champagne opacity-80"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#fbf8f2]/90 via-[#faf5eb]/80 to-[#f6efe2]/60"></div>

          <div className="hidden xl:flex items-center gap-2 text-xs font-semibold text-amber-900 bg-white/95 backdrop-blur-md border border-amber-300/80 px-3.5 py-1.5 rounded-full shadow-md absolute top-6 right-10">
            <Building2 className="w-4 h-4 text-amber-600" />
            <span>{ui.hero.officeBadge}</span>
          </div>

          <div className="hidden xl:flex items-center gap-2 text-xs font-semibold text-amber-900 bg-white/95 backdrop-blur-md border border-amber-300/80 px-3.5 py-1.5 rounded-full shadow-md absolute bottom-8 left-10">
            <Laptop className="w-4 h-4 text-amber-700" />
            <span>{ui.hero.atsBadge}</span>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column (Hero Text) */}
            <div className={`lg:col-span-7 space-y-6 text-center ${isRtl ? 'lg:text-right' : 'lg:text-left'}`}>
              <div className={`flex flex-wrap items-center justify-center ${isRtl ? 'lg:justify-end' : 'lg:justify-start'} gap-2.5`}>
                <div className="inline-flex items-center gap-3 bg-white border border-amber-200/80 shadow-md px-3.5 py-1.5 rounded-full">
                  <div className="flex -space-x-2">
                    <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&auto=format&fit=crop&q=80" alt="Candidate 1" />
                    <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=80" alt="Candidate 2" />
                    <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&auto=format&fit=crop&q=80" alt="Candidate 3" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    {ui.hero.usersBadge}
                  </span>
                </div>

                <button
                  onClick={onOpenAbout}
                  className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100/80 border border-amber-300 text-amber-900 font-bold text-xs px-3.5 py-1.5 rounded-full shadow-xs transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>{ui.hero.founderBadge}</span>
                  <span className="text-[10px] text-amber-700 underline ml-0.5">{ui.hero.ourStory}</span>
                </button>
              </div>

              {/* H1 Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                {ui.hero.h1Line1} <br />
                {ui.hero.h1Line2} <br />
                <span className="text-blue-600 underline decoration-amber-300 decoration-wavy">{ui.hero.h1Accent}</span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                {ui.hero.subtitle}
              </p>

              {/* CTAs */}
              <div className={`flex flex-col sm:flex-row gap-3.5 justify-center ${isRtl ? 'lg:justify-end' : 'lg:justify-start'} pt-2`}>
                <button
                  onClick={onStartCreating}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl shadow-lg hover:shadow-xl transition transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-blue-200" />
                  <span>{ui.hero.ctaPrimary}</span>
                </button>

                <a
                  href="#metiers"
                  className="px-6 py-3.5 bg-white hover:bg-amber-50/50 text-slate-800 font-bold text-base rounded-xl border border-amber-300/80 shadow-sm hover:border-amber-400 transition flex items-center justify-center gap-2"
                >
                  <FileText className="w-5 h-5 text-amber-600" />
                  <span>{ui.hero.ctaSecondary}</span>
                </a>
              </div>

              {/* Trustpilot Strip */}
              <div className={`pt-3 flex flex-wrap items-center justify-center ${isRtl ? 'lg:justify-end' : 'lg:justify-start'} gap-3 text-xs text-slate-700`}>
                <span className="font-extrabold text-slate-900 tracking-wide">EXCELLENT</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="w-4 h-4 bg-emerald-500 text-white text-[10px] flex items-center justify-center font-bold">
                      ★
                    </span>
                  ))}
                </div>
                <span>{ui.hero.trustpilotText}</span>
              </div>

              {/* Answer-First Direct Summary for Search & AI Extractors */}
              <div className="geo-direct-answer bg-white/95 border border-amber-200/90 rounded-2xl p-4 sm:p-5 text-start shadow-xs space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500">
                  <span className="uppercase tracking-wider font-bold text-blue-700">{ui.sections.directAnswerLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Naveed Afzal</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime="2026-12-02">{ui.sections.lastUpdatedStamp}</time>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  {ui.sections.directAnswerText}
                </p>
              </div>
            </div>

            {/* Right Column: Live Localized Sample Resume Card */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-400 to-blue-500 rounded-2xl blur-lg opacity-35"></div>

                <div className="relative card-flashy-white-hero bg-white rounded-2xl p-6 overflow-hidden">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
                    <img
                      src={heroSample.personalInfo.photoUrl}
                      alt={`${heroSample.personalInfo.firstName} ${heroSample.personalInfo.lastName}`}
                      className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow-xs"
                    />
                    <div className="min-w-0">
                      <h4 className="text-base font-bold text-slate-900 truncate">
                        {heroSample.personalInfo.firstName} {heroSample.personalInfo.lastName}
                      </h4>
                      <p className="text-xs font-semibold text-blue-600 truncate">
                        {heroSample.personalInfo.title}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {heroSample.personalInfo.city}, {heroSample.personalInfo.country}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-[11px] text-slate-600">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        {cv.experience}
                      </div>
                      <div className="font-bold text-slate-800 text-xs">
                        {heroSample.experiences[0]?.role}
                      </div>
                      <div className="text-slate-400 text-[10px] mb-1">
                        {heroSample.experiences[0]?.startDate} - {heroSample.experiences[0]?.current ? cv.present : heroSample.experiences[0]?.endDate}
                      </div>
                      <p className="line-clamp-2 leading-relaxed">
                        • {heroSample.experiences[0]?.highlights[0]}
                      </p>
                    </div>

                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        {cv.keySkills}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {heroSample.skills.slice(0, 3).map((sk, idx) => (
                          <span key={idx} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[10px] font-medium">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md font-mono">
                      <span className="font-bold">B</span>
                      <span className="italic">I</span>
                      <span className="underline">U</span>
                      <span className="text-slate-300">|</span>
                      <div className="flex gap-1">
                        <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                        <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
                        <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span>{ui.hero.scoreBadge}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Social Proof Ticker */}
      <section className="bg-slate-900 py-6 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest text-center md:text-left">
              {ui.sections.recruiterIntro}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 opacity-80 text-xs sm:text-sm font-bold tracking-wider">
              {RECRUITER_BRANDS.map((brand, i) => (
                <span key={i} className="hover:text-blue-400 transition cursor-default">
                  {brand.logoText}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4 Steps */}
      <section id="etapes" className="py-20 bg-[#f6efe2] bg-office-grid-champagne relative border-t border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold mb-3 border border-amber-300/60 shadow-2xs">
            <span>{ui.sections.stepsPill}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {ui.sections.stepsTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-700 max-w-2xl mx-auto font-medium">
            {ui.sections.stepsSubtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 text-start">
            {ui.sections.steps.map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border-2 border-white ring-1 ring-amber-300/40 shadow-lg hover:shadow-xl transition relative flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className={`mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold flex items-center gap-1 ${idx === 3 ? 'text-emerald-600' : 'text-blue-600'}`}>
                  {idx === 3 && <Check className="w-3.5 h-3.5" />}
                  <span>{step.tag}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button
              onClick={onStartCreating}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition cursor-pointer"
            >
              {ui.sections.stepsCta}
            </button>
          </div>
        </div>
      </section>

      {/* 5. Templates */}
      <section id="modeles" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-900/60 text-blue-300 text-xs font-semibold mb-3 border border-blue-700/50">
            <Palette className="w-3.5 h-3.5" />
            <span>{ui.sections.templatesPill}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            {ui.sections.templatesTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            {ui.sections.templatesSubtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-start">
            {TEMPLATES.map((tmpl) => (
              <div
                key={tmpl.id}
                onClick={() => {
                  onSelectTemplate(tmpl.id);
                  onStartCreating();
                }}
                className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden hover:border-blue-500 hover:shadow-xl transition cursor-pointer group flex flex-col justify-between"
              >
                <div className="p-6 bg-slate-850 border-b border-slate-700/80">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-blue-400 bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-800/60">
                      {tmpl.badge}
                    </span>
                    <span className={`w-3.5 h-3.5 rounded-full ${tmpl.previewBg}`}></span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition">
                    {tmpl.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {tmpl.tagline}
                  </p>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {tmpl.description}
                  </p>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                      {ui.sections.idealFor}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {tmpl.recommendedFor.map((rec, i) => (
                        <span key={i} className="text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded">
                          {rec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{ui.sections.useTemplate}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 6 Reasons */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {ui.sections.reasonsTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            {ui.sections.reasonsSubtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-start">
            {ui.sections.reasons.map((reason, idx) => {
              const icons = [
                <FileText className="w-5 h-5" />,
                <CheckCircle2 className="w-5 h-5" />,
                <Sparkles className="w-5 h-5" />,
                <Users className="w-5 h-5" />,
                <FileText className="w-5 h-5" />,
                <ShieldCheck className="w-5 h-5" />,
              ];
              return (
                <div key={idx} className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4">
                    {icons[idx]}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    {reason.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Examples by Job Title */}
      <section id="metiers" className="py-20 bg-[#f7f1e5] bg-office-dots-champagne border-t border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.sections.examplesTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-700 font-medium">
              {ui.sections.examplesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {localizedPresets.map((preset) => (
              <div
                key={preset.id}
                onClick={() => {
                  onSelectJobPreset(preset);
                  onStartCreating();
                }}
                className="bg-white p-5 rounded-2xl border-2 border-white ring-1 ring-amber-300/40 hover:ring-blue-400 shadow-md hover:shadow-xl transition cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                    {preset.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition mt-2 mb-1">
                    {preset.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {preset.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>{ui.sections.loadExample}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 3 Pillars */}
      <section id="ats-checker" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {ui.sections.pillarsTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            {ui.sections.pillarsSubtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-start">
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {ui.sections.pillars[0].title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {ui.sections.pillars[0].desc}
                </p>
              </div>
              <button
                onClick={onStartCreating}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
              >
                <span>{ui.sections.pillars[0].cta}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {ui.sections.pillars[1].title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {ui.sections.pillars[1].desc}
                </p>
              </div>
              <button
                onClick={onOpenLetter}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <span>{ui.sections.pillars[1].cta}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {ui.sections.pillars[2].title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {ui.sections.pillars[2].desc}
                </p>
              </div>
              <button
                onClick={onOpenAtsChecker}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
              >
                <span>{ui.sections.pillars[2].cta}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section id="avis" className="py-20 bg-[#f5ede1] bg-office-grid-champagne border-t border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1 text-amber-900 bg-amber-100/90 border border-amber-300/60 px-3 py-1 rounded-full font-bold text-xs mb-2 shadow-2xs">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>{ui.sections.testimonialsBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.sections.testimonialsTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-700 font-medium">
              {ui.sections.testimonialsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-6 rounded-2xl border-2 border-white ring-1 ring-amber-300/40 shadow-lg hover:shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex gap-0.5 text-emerald-500 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed mb-4">
                    "{t.text}"
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">{t.name}</span>
                    <span className="text-[11px] text-slate-500">{t.role} ({t.city})</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold">
                    {ui.sections.hiredAt} {t.companyHired}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={onOpenComments}
              className="px-6 py-3.5 bg-white border-2 border-blue-600 hover:bg-blue-600 text-blue-700 hover:text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition inline-flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{ui.sections.seeAllReviews}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 9bis. Founder Section */}
      <section className="py-16 bg-[#fbf8f2] bg-office-grid-champagne border-t border-amber-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-white ring-1 ring-amber-300/60 rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center gap-8">
            <div className="w-full lg:w-1/3 flex justify-center">
              <div className="w-full max-w-[280px] p-6 rounded-2xl bg-slate-900 text-white shadow-xl space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Naveed Afzal</p>
                    <p className="text-[10px] text-blue-400">Software Engineer &amp; Founder</p>
                  </div>
                </div>
                <div className="space-y-2 text-[11px] text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>20+ yrs Web Engineering</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>100% Free A4 PDF Export</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Zero Hidden Fees</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                  cvgratuite.netlify.app
                </div>
              </div>
            </div>

            <div className="w-full lg:w-2/3 space-y-4 text-start">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-900 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>{ui.sections.founderPill}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {ui.sections.founderQuote}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {ui.sections.founderBio}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={onOpenAbout}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{ui.sections.founderMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onStartCreating}
                  className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold rounded-xl border border-slate-300 shadow-xs transition cursor-pointer"
                >
                  <span>{ui.sections.stepsCta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. E-E-A-T Q&A Guide + Verified HTML Comparison Table */}
      <section id="guide-eeat" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="border-b border-slate-200 pb-6 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 block">
              {ui.sections.eeatPill}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
              {ui.sections.eeatTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              <span>{ui.sections.eeatSubtitle}</span>
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <time dateTime="2026-12-02" className="font-medium text-slate-700">
                {ui.sections.lastUpdatedStamp}
              </time>
            </p>
          </div>

          {/* Q&A Format Headings with Answer-First Lead Sentences */}
          <div className="space-y-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {ui.sections.eeatQna.map((item, idx) => (
              <article key={idx} className="bg-slate-50/70 p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-slate-900 text-base leading-snug">
                  {item.question}
                </h3>
                <p className="text-slate-900 font-semibold">
                  {item.directAnswer}
                </p>
                <p className="text-slate-600">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          {/* Verified Semantic HTML Comparison Table */}
          <div className="space-y-3">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {ui.sections.comparisonTitle}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <caption className="px-5 py-3 text-left text-xs text-slate-500 bg-slate-50 border-b border-slate-200">
                  {ui.sections.comparisonCaption}
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {ui.sections.comparisonHeaders.map((header, hIdx) => (
                      <th key={hIdx} scope="col" className="px-5 py-3.5 font-bold tracking-wide">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {ui.sections.comparisonRows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}>
                      <th scope="row" className="px-5 py-3.5 font-semibold text-slate-900 align-top">
                        {row[0]}
                      </th>
                      <td className="px-5 py-3.5 text-emerald-800 font-semibold tabular-nums align-top">
                        {row[1]}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 tabular-nums align-top">
                        {row[2]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Compact E-E-A-T Author & Verification Box */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-slate-200 bg-slate-50">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold shrink-0">
                NA
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{ui.sections.eeatVerifiedByLabel}</p>
                <p className="text-xs text-slate-500">
                  France Travail · APEC · Code du travail L1132-1 · CECRL A2–C2 ·{' '}
                  <time dateTime="2026-12-02">{ui.sections.lastUpdatedStamp}</time>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAbout}
              className="text-xs font-bold text-blue-700 hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <span>{ui.sections.founderMore}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 11. Interactive Accordion FAQ */}
      <LandingFaqSection
        onStartCreating={onStartCreating}
        onOpenLetter={onOpenLetter}
        onOpenAtsChecker={onOpenAtsChecker}
        onOpenBlog={onOpenBlog}
        onOpenArticleSlug={onOpenArticleSlug}
      />

      {/* 12. Bottom CTA Banner */}
      <section className="py-16 bg-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">
            {ui.sections.bottomTitle}
          </h2>
          <p className="text-sm text-blue-100 max-w-xl mx-auto">
            {ui.sections.bottomSubtitle}
          </p>
          <div className="pt-2">
            <button
              onClick={onStartCreating}
              className="px-8 py-3.5 bg-white text-blue-600 hover:bg-blue-50 font-extrabold text-sm rounded-xl shadow-xl transition cursor-pointer"
            >
              {ui.sections.bottomCta}
            </button>
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 text-xs border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3">
              <span className="text-base font-extrabold text-white">
                CV<span className="text-blue-500">Gratuit</span>
              </span>
              <p className="text-[11px] leading-relaxed text-slate-400">
                {ui.sections.footerDesc}
              </p>
              <p className="text-[10px] text-slate-500">
                https://cvgratuite.netlify.app
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">
                {ui.sections.footerFeatures}
              </h4>
              <ul className="space-y-2 text-[11px]">
                <li><button onClick={onStartCreating} className="hover:text-white transition cursor-pointer">{ui.sections.pillars[0].title}</button></li>
                <li><button onClick={onOpenLetter} className="hover:text-white transition cursor-pointer">{ui.sections.pillars[1].title}</button></li>
                <li><button onClick={onOpenAtsChecker} className="hover:text-white transition cursor-pointer">{ui.sections.pillars[2].title}</button></li>
                <li><button onClick={onOpenComments} className="hover:text-white transition cursor-pointer">{ui.nav.reviews}</button></li>
                <li><button onClick={onOpenAbout} className="hover:text-white transition cursor-pointer font-bold text-amber-300">{ui.nav.about}</button></li>
                <li><a href="#metiers" className="hover:text-white transition">{ui.nav.examples}</a></li>
                <li><a href="#modeles" className="hover:text-white transition">{ui.nav.templates}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">
                {ui.sections.footerGuides}
              </h4>
              <ul className="space-y-2 text-[11px]">
                <li><a href="#guide-eeat" className="hover:text-white transition">Guide du CV 2026</a></li>
                <li><a href="#faq" className="hover:text-white transition">ATS &amp; PDF A4</a></li>
                <li><a href="#etapes" className="hover:text-white transition">{ui.nav.howItWorks}</a></li>
                <li><button onClick={onOpenBlog} className="hover:text-white transition cursor-pointer text-amber-300 font-bold">{ui.nav.blog}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3">
                {ui.sections.footerInfo}
              </h4>
              <ul className="space-y-2 text-[11px]">
                <li><button onClick={onOpenAbout} className="hover:text-white transition text-left cursor-pointer font-semibold text-amber-200">{ui.hero.founderBadge}</button></li>
                <li><span>12 Languages · Full CV &amp; UI</span></li>
                <li><span>RGPD / GDPR Compliant</span></li>
                <li><a href="/sitemap.xml" className="hover:text-white transition">Sitemap XML</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
            <p>{ui.sections.footerCopyright}</p>
            <div className="flex flex-wrap gap-4">
              <button onClick={onOpenBlog} className="hover:text-white transition cursor-pointer text-amber-300 font-bold">{ui.nav.blog}</button>
              <button onClick={onOpenDisclaimer} className="hover:text-white transition cursor-pointer">Mentions légales</button>
              <button onClick={onOpenPrivacy} className="hover:text-white transition cursor-pointer">Confidentialité</button>
              <button onClick={onOpenTerms} className="hover:text-white transition cursor-pointer">CGU</button>
              <button onClick={onOpenContact} className="hover:text-white transition cursor-pointer text-blue-400">{ui.nav.contact}</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
