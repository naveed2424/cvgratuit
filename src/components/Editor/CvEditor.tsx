import React, { useState } from 'react';
import { ResumeData, JobPreset } from '../../types/resume';
import { PersonalInfoSection } from './PersonalInfoSection';
import { ExperienceSection } from './ExperienceSection';
import { EducationSection } from './EducationSection';
import { SkillsSection } from './SkillsSection';
import { LanguagesInterestsSection } from './LanguagesInterestsSection';
import { StyleCustomizer } from './StyleCustomizer';
import { JobPresetsModal } from './JobPresetsModal';
import { ResumePreview } from '../Preview/ResumePreview';
import { CoverLetterView } from '../CoverLetter/CoverLetterView';
import { AtsCheckerModal, calculateAtsScore } from '../AtsChecker/AtsCheckerModal';
import { ProfileProgressBar, EditorTabType } from './ProfileProgressBar';
import { useLanguage, LanguageSwitcher } from '../../i18n/LanguageContext';
import { getLocalizedDefaultResume } from '../../i18n/sampleResumes';
import {
  User, Briefcase, GraduationCap, Award, Languages, Palette,
  Sparkles, FileText, Download, Upload, ChevronLeft, Eye, Building2, Globe
} from 'lucide-react';

interface Props {
  data: ResumeData;
  onChange: (updated: ResumeData) => void;
  onBackToHome: () => void;
}

type TabType = EditorTabType;

export const CvEditor: React.FC<Props> = ({ data, onChange, onBackToHome }) => {
  const { lang, ui, meta } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const [showPresetsModal, setShowPresetsModal] = useState(false);
  const [showAtsModal, setShowAtsModal] = useState(false);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [sampleHintVisible, setSampleHintVisible] = useState(false);

  const { score: atsScore } = calculateAtsScore(data, lang);

  // AI helper: calls server `/api/gemini/generate` with active `lang`
  const handleAiSummary = async (jobTitle: string, current: string): Promise<string> => {
    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'summary', jobTitle, currentText: current, lang }),
      });
      const resData = await res.json();
      if (resData.text) return resData.text;
    } catch {}
    return getLocalizedDefaultResume(lang).personalInfo.summary;
  };

  const handleAiBullets = async (role: string): Promise<string[]> => {
    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'bullets', jobTitle: role, lang }),
      });
      const resData = await res.json();
      if (resData.text) {
        const lines = resData.text
          .split('\n')
          .map((line: string) => line.replace(/^[-*•]\s*/, '').trim())
          .filter((line: string) => line.length > 5);
        if (lines.length > 0) return lines;
      }
    } catch {}
    return getLocalizedDefaultResume(lang).experiences[0]?.highlights || [];
  };

  const handleAiCoverLetter = async (jobTitle: string): Promise<string> => {
    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'cover_letter', jobTitle, lang }),
      });
      const resData = await res.json();
      if (resData.text) return resData.text;
    } catch {}
    return getLocalizedDefaultResume(lang).coverLetter.bodyParagraph1;
  };

  const handleSelectPreset = (preset: JobPreset) => {
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        title: preset.title,
        summary: preset.summary,
      },
      experiences: preset.experiences.map((e, idx) => ({ ...e, id: `exp-${Date.now()}-${idx}` })),
      education: preset.education.map((e, idx) => ({ ...e, id: `edu-${Date.now()}-${idx}` })),
      skills: [...preset.skills],
      softSkills: [...preset.softSkills],
      languages: preset.languages.map((l, idx) => ({ ...l, id: `lang-${Date.now()}-${idx}` })),
      interests: [...preset.interests],
    });
  };

  const handleLoadLocalizedSample = () => {
    const localized = getLocalizedDefaultResume(lang);
    onChange({
      ...localized,
      style: data.style,
    });
    setSampleHintVisible(true);
    setTimeout(() => setSampleHintVisible(false), 3000);
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CV_${data.personalInfo.lastName || 'MonCV'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed.personalInfo) {
            onChange(parsed);
          }
        } catch {
          // Graceful feedback in inline UI instead of alert
          setSampleHintVisible(false);
        }
      };
      reader.readAsText(file);
    }
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'personal', label: ui.editor.tabs.personal, icon: <User className="w-4 h-4" /> },
    { id: 'experience', label: ui.editor.tabs.experience, icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', label: ui.editor.tabs.education, icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'skills', label: ui.editor.tabs.skills, icon: <Award className="w-4 h-4" /> },
    { id: 'languages', label: ui.editor.tabs.languages, icon: <Languages className="w-4 h-4" /> },
    { id: 'style', label: ui.editor.tabs.style, icon: <Palette className="w-4 h-4" /> },
    { id: 'cover-letter', label: ui.editor.tabs.coverLetter, icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-slate-100 flex flex-col">
      {/* Top Studio Navbar (hidden on print) */}
      <nav className="no-print bg-white border-b border-slate-200 sticky top-0 z-30 px-4 py-2.5 flex items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{ui.nav.home}</span>
          </button>

          <div className="h-4 w-px bg-slate-200"></div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 tracking-tight">
              CV<span className="text-blue-600">Gratuit</span>
            </span>
            <span className="hidden md:inline-block text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              {ui.editor.liveBadge}
            </span>
            <div className="hidden xl:flex items-center gap-1.5 text-[11px] text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md font-mono">
              <Building2 className="w-3 h-3 text-slate-400" />
              <span>{ui.editor.workspaceBadge}</span>
            </div>
          </div>
        </div>

        {/* Center: Presets, Language Sample & ATS score quick button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPresetsModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold border border-blue-200 transition cursor-pointer shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">{ui.editor.changePreset}</span>
            <span className="sm:hidden">{ui.editor.presetsShort}</span>
          </button>

          <button
            type="button"
            onClick={handleLoadLocalizedSample}
            title={ui.editor.loadSampleInLang}
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold border border-amber-200 transition cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-amber-700" />
            <span>{meta.shortCode} · CV</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAtsModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition cursor-pointer"
          >
            <span>
              {ui.editor.atsScore} : <strong>{atsScore}/100</strong>
            </span>
          </button>
        </div>

        {/* Right tools: Language Switcher, Save JSON, Load JSON, Mobile preview toggle */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />

          <button
            onClick={handleExportJson}
            className="hidden md:inline-flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{ui.editor.saveJson}</span>
          </button>

          <label className="hidden md:inline-flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>{ui.editor.importJson}</span>
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>

          {/* Mobile Preview toggle */}
          <button
            type="button"
            onClick={() => setMobilePreviewOpen(!mobilePreviewOpen)}
            className="lg:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{mobilePreviewOpen ? ui.editor.backToEdit : ui.editor.viewCv}</span>
          </button>
        </div>
      </nav>

      {sampleHintVisible && (
        <div className="no-print bg-emerald-600 text-white text-xs font-semibold text-center py-1.5 px-4">
          {ui.editor.sampleLoadedHint} ({meta.nativeName})
        </div>
      )}

      {/* Profile Completion Progress Bar */}
      <ProfileProgressBar
        data={data}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {/* Main Split Screen */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Form Editor Panel (Tabs + Fields) */}
        <div className={`w-full lg:w-[48%] xl:w-[42%] flex flex-col bg-white border-r border-slate-200 overflow-y-auto ${mobilePreviewOpen ? 'hidden lg:flex' : 'flex'}`}>
          {/* Sub Navigation Tabs */}
          <div className="no-print bg-slate-50 border-b border-slate-200 p-2 overflow-x-auto flex gap-1 scrollbar-none sticky top-0 z-10">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile & quick full-CV language reset bar inside editor */}
          <div className="no-print lg:hidden px-5 pt-3">
            <button
              type="button"
              onClick={handleLoadLocalizedSample}
              className="w-full py-2 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{ui.editor.loadSampleInLang}</span>
            </button>
          </div>

          {/* Form Content per Active Tab */}
          <div className="p-5 md:p-7 flex-1">
            {activeTab === 'personal' && (
              <PersonalInfoSection
                info={data.personalInfo}
                onChange={(personalInfo) => onChange({ ...data, personalInfo })}
                onGenerateAiSummary={handleAiSummary}
              />
            )}

            {activeTab === 'experience' && (
              <ExperienceSection
                experiences={data.experiences}
                onChange={(experiences) => onChange({ ...data, experiences })}
                onGenerateAiBullets={handleAiBullets}
              />
            )}

            {activeTab === 'education' && (
              <EducationSection
                education={data.education}
                onChange={(education) => onChange({ ...data, education })}
              />
            )}

            {activeTab === 'skills' && (
              <SkillsSection
                skills={data.skills}
                softSkills={data.softSkills}
                onChangeSkills={(skills) => onChange({ ...data, skills })}
                onChangeSoftSkills={(softSkills) => onChange({ ...data, softSkills })}
                jobTitle={data.personalInfo.title}
              />
            )}

            {activeTab === 'languages' && (
              <LanguagesInterestsSection
                languages={data.languages}
                interests={data.interests}
                onChangeLanguages={(languages) => onChange({ ...data, languages })}
                onChangeInterests={(interests) => onChange({ ...data, interests })}
              />
            )}

            {activeTab === 'style' && (
              <StyleCustomizer
                style={data.style}
                onChange={(style) => onChange({ ...data, style })}
              />
            )}

            {activeTab === 'cover-letter' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-500">
                  {ui.editor.coverLetterSyncNote}
                </p>
                <CoverLetterView
                  resumeData={data}
                  onUpdateCoverLetter={(coverLetter) => onChange({ ...data, coverLetter })}
                  onGenerateAiCoverLetter={handleAiCoverLetter}
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Live Preview Panel */}
        <div className={`w-full lg:w-[52%] xl:w-[58%] h-[calc(100vh-140px)] lg:h-full overflow-hidden ${mobilePreviewOpen ? 'block' : 'hidden lg:block'}`}>
          {activeTab === 'cover-letter' ? (
            <div className="h-full overflow-y-auto p-4 bg-slate-200">
              <CoverLetterView
                resumeData={data}
                onUpdateCoverLetter={(coverLetter) => onChange({ ...data, coverLetter })}
                onGenerateAiCoverLetter={handleAiCoverLetter}
              />
            </div>
          ) : (
            <ResumePreview
              data={data}
              onOpenAtsScore={() => setShowAtsModal(true)}
              atsScore={atsScore}
            />
          )}
        </div>
      </div>

      {/* Modals */}
      <JobPresetsModal
        isOpen={showPresetsModal}
        onClose={() => setShowPresetsModal(false)}
        onSelectPreset={handleSelectPreset}
        currentTitle={data.personalInfo.title}
      />

      <AtsCheckerModal
        isOpen={showAtsModal}
        onClose={() => setShowAtsModal(false)}
        data={data}
      />
    </div>
  );
};
