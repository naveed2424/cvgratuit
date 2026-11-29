import React from 'react';
import { ResumeData } from '../../types/resume';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UiTranslations } from '../../i18n/uiTranslations';

export type EditorTabType =
  | 'personal'
  | 'experience'
  | 'education'
  | 'skills'
  | 'languages'
  | 'style'
  | 'cover-letter';

interface MilestoneStep {
  id: string;
  tab: EditorTabType;
  label: string;
  earned: number;
  max: number;
  completed: boolean;
  hint: string;
}

export function calculateProfileCompletion(data: ResumeData, uiEditor?: UiTranslations['editor']): {
  percentage: number;
  steps: MilestoneStep[];
  nextStep: MilestoneStep | null;
  statusLabel: string;
} {
  const { personalInfo, experiences, education, skills, softSkills, languages, interests, certifications, coverLetter } = data;

  // 1. Identité & Coordonnées (15%)
  const hasName = Boolean(personalInfo.firstName.trim() && personalInfo.lastName.trim());
  const hasTitle = personalInfo.title.trim().length >= 3;
  const hasEmail = personalInfo.email.trim().includes('@');
  const hasPhone = personalInfo.phone.trim().length >= 6;
  const hasCity = personalInfo.city.trim().length >= 2;
  const identityPoints =
    (hasName ? 6 : 0) +
    (hasTitle ? 4 : 0) +
    (hasEmail ? 2 : 0) +
    (hasPhone ? 2 : 0) +
    (hasCity ? 1 : 0);

  // 2. Accroche professionnelle (15%)
  const summaryLen = personalInfo.summary.trim().length;
  const summaryPoints = summaryLen >= 60 ? 15 : summaryLen >= 20 ? 7 : 0;

  // 3. Expériences professionnelles (25%)
  const validExps = experiences.filter((e) => e.role.trim() && e.company.trim());
  const hasDetailedHighlights = validExps.some((e) => e.highlights && e.highlights.filter((h) => h.trim()).length >= 2);
  let expPoints = 0;
  if (validExps.length >= 1) expPoints += 12;
  if (validExps.length >= 2 || hasDetailedHighlights) expPoints += 13;

  // 4. Formations & Diplômes (15%)
  const validEdu = education.filter((ed) => ed.degree.trim() && ed.institution.trim());
  const eduPoints = validEdu.length >= 1 ? 15 : 0;

  // 5. Compétences techniques & savoir-être (15%)
  const hardCount = skills.filter((s) => s.trim()).length;
  const softCount = softSkills.filter((s) => s.trim()).length;
  const skillsPoints =
    (hardCount >= 5 ? 10 : hardCount >= 3 ? 8 : hardCount >= 1 ? 4 : 0) +
    (softCount >= 2 ? 5 : softCount >= 1 ? 2 : 0);

  // 6. Langues & Centres d'intérêt (10%)
  const validLangs = languages.filter((l) => l.language.trim()).length;
  const validExtras = interests.filter((i) => i.trim()).length + certifications.filter((c) => c.trim()).length;
  const langPoints = (validLangs >= 1 ? 5 : 0) + (validExtras >= 1 ? 5 : 0);

  // 7. Atouts & Lettre d'accompagnement (5%)
  const hasProfileLink = Boolean(personalInfo.linkedin.trim() || personalInfo.website.trim() || personalInfo.drivingLicense.trim());
  const hasCustomLetter = Boolean(coverLetter.subject.trim() && coverLetter.intro.trim().length >= 30);
  const bonusPoints = hasProfileLink || hasCustomLetter ? 5 : 0;

  const steps: MilestoneStep[] = [
    {
      id: 'identity',
      tab: 'personal',
      label: uiEditor?.tabs.personal || 'Coordonnées',
      earned: identityPoints,
      max: 15,
      completed: identityPoints === 15,
      hint: uiEditor?.personal.subheading || 'Complétez prénom, nom, titre, e-mail, téléphone et ville',
    },
    {
      id: 'summary',
      tab: 'personal',
      label: uiEditor?.personal.summaryLabel.split('/')[0].trim() || 'Accroche',
      earned: summaryPoints,
      max: 15,
      completed: summaryPoints === 15,
      hint: uiEditor?.personal.summaryTip || 'Rédigez une accroche d’au moins 60 caractères',
    },
    {
      id: 'experience',
      tab: 'experience',
      label: uiEditor?.tabs.experience || 'Expériences',
      earned: expPoints,
      max: 25,
      completed: expPoints === 25,
      hint: uiEditor?.experience.subheading || 'Ajoutez vos expériences avec au moins 2 réalisations clés',
    },
    {
      id: 'education',
      tab: 'education',
      label: uiEditor?.tabs.education || 'Formations',
      earned: eduPoints,
      max: 15,
      completed: eduPoints === 15,
      hint: uiEditor?.education.subheading || 'Renseignez au moins un diplôme ou une certification',
    },
    {
      id: 'skills',
      tab: 'skills',
      label: uiEditor?.tabs.skills || 'Compétences',
      earned: skillsPoints,
      max: 15,
      completed: skillsPoints === 15,
      hint: uiEditor?.skills.subheading || 'Ajoutez 5 compétences techniques et 2 savoir-être',
    },
    {
      id: 'languages',
      tab: 'languages',
      label: uiEditor?.tabs.languages || 'Langues & Loisirs',
      earned: langPoints,
      max: 10,
      completed: langPoints === 10,
      hint: uiEditor?.languagesSection.heading || 'Indiquez au moins une langue et un centre d’intérêt',
    },
    {
      id: 'extras',
      tab: 'cover-letter',
      label: uiEditor?.tabs.coverLetter || 'LinkedIn / Lettre',
      earned: bonusPoints,
      max: 5,
      completed: bonusPoints === 5,
      hint: uiEditor?.coverLetterSection.subheading || 'Ajoutez votre profil LinkedIn, permis ou lettre de motivation',
    },
  ];

  const total = steps.reduce((sum, step) => sum + step.earned, 0);
  const percentage = Math.min(100, Math.max(0, total));
  const nextStep = steps.find((s) => !s.completed) || null;

  let statusLabel = uiEditor?.progress.statusTodo || 'À compléter';
  if (percentage === 100) {
    statusLabel = uiEditor?.progress.statusComplete || 'Profil complet';
  } else if (percentage >= 80) {
    statusLabel = uiEditor?.progress.statusAlmost || 'Presque prêt';
  } else if (percentage >= 45) {
    statusLabel = uiEditor?.progress.statusGood || 'En bonne voie';
  }

  return { percentage, steps, nextStep, statusLabel };
}

interface ProfileProgressBarProps {
  data: ResumeData;
  activeTab: EditorTabType;
  onSelectTab: (tab: EditorTabType) => void;
}

export const ProfileProgressBar: React.FC<ProfileProgressBarProps> = ({
  data,
  activeTab,
  onSelectTab,
}) => {
  const { ui } = useLanguage();
  const { percentage, steps, nextStep, statusLabel } = calculateProfileCompletion(data, ui.editor);

  const barColorClass =
    percentage === 100
      ? 'bg-emerald-600'
      : percentage >= 75
        ? 'bg-blue-600'
        : percentage >= 45
          ? 'bg-amber-500'
          : 'bg-slate-600';

  const statusTextColor =
    percentage === 100
      ? 'text-emerald-700'
      : percentage >= 75
        ? 'text-blue-700'
        : percentage >= 45
          ? 'text-amber-700'
          : 'text-slate-700';

  const completedCount = steps.filter((s) => s.completed).length;

  return (
    <section
      aria-label="Progression de complétion du profil CV"
      className="no-print bg-white border-b border-slate-200 px-4 py-2.5"
    >
      <div className="max-w-full mx-auto flex flex-col gap-2">
        {/* Top row: Percentage + Progress Bar + Next Action */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-bold text-slate-900 whitespace-nowrap">
              {ui.editor.progress.title}
            </span>
            <span className={`text-xs font-extrabold font-mono tabular-nums whitespace-nowrap ${statusTextColor}`}>
              {percentage} %
            </span>
            <span className="text-xs text-slate-400" aria-hidden="true">·</span>
            <span className={`text-xs font-semibold whitespace-nowrap ${statusTextColor}`}>
              {statusLabel}
            </span>
            <span className="hidden sm:inline text-xs text-slate-400" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-xs text-slate-500 tabular-nums whitespace-nowrap">
              {completedCount}/{steps.length} {ui.editor.progress.sectionsValidated}
            </span>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            {nextStep ? (
              <button
                type="button"
                onClick={() => onSelectTab(nextStep.tab)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline transition cursor-pointer truncate max-w-md"
              >
                <span className="truncate">
                  {ui.editor.progress.nextStep} (+{nextStep.max - nextStep.earned} %) : {nextStep.hint}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{ui.editor.progress.completeMessage}</span>
              </span>
            )}
          </div>
        </div>

        {/* Visual Progress Track */}
        <div
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Profil complété à ${percentage} %`}
          className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/70"
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ease-out ${barColorClass}`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Interactive Milestone Steps (Quick Jump) */}
        <div className="hidden md:flex items-center gap-4 overflow-x-auto scrollbar-none pt-0.5">
          {steps.map((step) => {
            const isCurrentTab = activeTab === step.tab;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectTab(step.tab)}
                title={`${step.label} (${step.earned}/${step.max} %) — ${step.hint}`}
                className={`inline-flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                  step.completed
                    ? 'text-emerald-700 hover:text-emerald-800'
                    : isCurrentTab
                      ? 'text-blue-700 font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {step.completed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-slate-300 shrink-0" aria-hidden="true" />
                )}
                <span>{step.label}</span>
                <span className="text-[10px] font-mono tabular-nums text-slate-400">
                  {step.earned}/{step.max}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
