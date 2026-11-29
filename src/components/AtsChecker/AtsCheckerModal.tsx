import React from 'react';
import { ResumeData } from '../../types/resume';
import { CheckCircle2, AlertCircle, X, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SiteLanguage } from '../../i18n/types';
import { CV_LABELS } from '../../i18n/cvTranslations';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: ResumeData;
  onGoToSection?: (sectionId: string) => void;
}

export function calculateAtsScore(data: ResumeData, lang: SiteLanguage = 'fr'): {
  score: number;
  checks: { title: string; passed: boolean; tip: string; weight: number }[];
} {
  const { personalInfo, experiences, education, skills, softSkills, languages } = data;
  const cvLabels = CV_LABELS[lang] || CV_LABELS.fr;

  const isFr = lang === 'fr';
  const isDe = lang === 'de';

  const checks = [
    {
      title: isFr
        ? 'Titre professionnel précis'
        : isDe
          ? 'Präzise Berufsbezeichnung'
          : `${cvLabels.profile} — Role Title`,
      passed: Boolean(personalInfo.title && personalInfo.title.length > 3),
      tip: isFr
        ? "Indiquez un titre de poste identique à l'offre visée pour matcher à 100% dans l'ATS."
        : isDe
          ? 'Nutzen Sie exakt die Berufsbezeichnung aus der Stellenanzeige für optimales ATS-Matching.'
          : 'Use the exact target role title matching the job description for optimal ATS parsing.',
      weight: 10,
    },
    {
      title: isFr
        ? 'Email et téléphone renseignés'
        : isDe
          ? 'E-Mail-Adresse & Telefonnummer'
          : `${cvLabels.emailLabel} & ${cvLabels.phoneLabel}`,
      passed: Boolean(personalInfo.email && personalInfo.phone),
      tip: isFr
        ? 'Les coordonnées sont indispensables pour que les recruteurs vous convoquent.'
        : isDe
          ? 'Vollständige Kontaktdaten sind für schnelle Rückrufe durch Personalverantwortliche unerlässlich.'
          : 'Complete contact details are essential for recruiters to schedule interviews.',
      weight: 15,
    },
    {
      title: isFr
        ? 'Accroche / Profil professionnel rédigé'
        : isDe
          ? 'Aussagekräftiges Berufsprofil'
          : cvLabels.professionalProfile,
      passed: Boolean(personalInfo.summary && personalInfo.summary.length >= 60),
      tip: isFr
        ? "Une synthèse de 3 lignes capte l'attention du recruteur en moins de 6 secondes."
        : isDe
          ? 'Eine prägnante Zusammenfassung in 3 Zeilen überzeugt Personaler in unter 6 Sekunden.'
          : 'A concise 3-line summary captures recruiter attention within the first 6 seconds.',
      weight: 15,
    },
    {
      title: isFr
        ? 'Expériences avec réalisations chiffrées'
        : isDe
          ? 'Berufserfahrung mit messbaren Erfolgen'
          : cvLabels.experience,
      passed: experiences.length >= 2 && experiences.some((e) => e.highlights && e.highlights.length >= 2),
      tip: isFr
        ? 'Incluez des chiffres (%, CA, nombre de clients) pour prouver votre impact réel.'
        : isDe
          ? 'Ergänzen Sie konkrete Zahlen (%, Umsatz, Teamgröße), um Ihren Beitrag messbar zu belegen.'
          : 'Include measurable KPIs (%, revenue, team size) to demonstrate concrete business impact.',
      weight: 20,
    },
    {
      title: isFr
        ? 'Compétences techniques clés (Hard skills)'
        : isDe
          ? 'Relevante Fachkompetenzen (Hard Skills)'
          : cvLabels.keySkills,
      passed: skills.length >= 5,
      tip: isFr
        ? 'Les robots ATS scannent prioritairement ces mots-clés techniques.'
        : isDe
          ? 'ATS-Systeme werten technische Schlüsselbegriffe und Tool-Kenntnisse zuerst aus.'
          : 'ATS parsers match technical tools and domain keywords against job requirements first.',
      weight: 15,
    },
    {
      title: isFr
        ? 'Qualités humaines & Savoir-être'
        : isDe
          ? 'Soft Skills & Persönliche Stärken'
          : cvLabels.softSkillsHeading,
      passed: softSkills.length >= 3,
      tip: isFr
        ? 'Très valorisé par les cabinets de recrutement et managers.'
        : isDe
          ? 'Soziale Kompetenzen und Teamfähigkeit sind entscheidende Kriterien im Fachgespräch.'
          : 'Strong behavioral and collaboration traits reinforce team culture fit.',
      weight: 10,
    },
    {
      title: isFr
        ? 'Diplômes et parcours de formation'
        : isDe
          ? 'Ausbildung, Studium & Abschlüsse'
          : cvLabels.education,
      passed: education.length >= 1,
      tip: isFr
        ? "Mentionnez votre diplôme le plus élevé et l'année d'obtention."
        : isDe
          ? 'Geben Sie Ihren höchsten Bildungsabschluss inklusive Abschlussjahr klar an.'
          : 'List your highest academic qualification and graduation year clearly.',
      weight: 10,
    },
    {
      title: isFr
        ? 'Langues vivantes avec niveau CECRL'
        : isDe
          ? 'Sprachkenntnisse mit GER-Niveau'
          : cvLabels.languages,
      passed: languages.length >= 1,
      tip: isFr
        ? 'Précisez votre niveau réel (ex : B2, C1 ou Langue maternelle).'
        : isDe
          ? 'Nennen Sie Ihr Sprachniveau präzise (z. B. B2, C1 oder Muttersprache).'
          : 'Indicate standardized proficiency levels (e.g., B2, C1, or Native).',
      weight: 5,
    },
  ];

  const totalScore = checks.reduce((acc, curr) => acc + (curr.passed ? curr.weight : 0), 0);

  return { score: totalScore, checks };
}

export const AtsCheckerModal: React.FC<Props> = ({ isOpen, onClose, data }) => {
  const { lang, ui } = useLanguage();

  if (!isOpen) return null;

  const { score, checks } = calculateAtsScore(data, lang);

  const getScoreColor = () => {
    if (score >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 70) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getScoreLabel = () => {
    if (score >= 85) return ui.editor.atsModal.excellentLabel;
    if (score >= 70) return ui.editor.atsModal.goodLabel;
    return ui.editor.atsModal.improveLabel;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {ui.editor.atsModal.title}
              </h2>
              <p className="text-xs text-slate-500">
                {ui.editor.atsModal.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Score overview */}
        <div className="p-5 border-b border-slate-100 flex items-center gap-5">
          <div className={`w-20 h-20 shrink-0 rounded-2xl border-2 flex flex-col items-center justify-center font-bold ${getScoreColor()}`}>
            <span className="text-2xl font-black">{score}</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold">/ 100</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">{getScoreLabel()}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {ui.editor.atsModal.description}
            </p>
          </div>
        </div>

        {/* Detailed checklist */}
        <div className="p-5 overflow-y-auto space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {ui.editor.atsModal.criteriaHeading}
          </h4>

          {checks.map((check, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border flex items-start gap-3 transition ${
                check.passed ? 'bg-emerald-50/40 border-emerald-100' : 'bg-amber-50/40 border-amber-200'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {check.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                )}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">{check.title}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                    check.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {check.passed ? `+${check.weight} pts` : ui.editor.atsModal.completedBadge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  {check.tip}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition cursor-pointer"
          >
            {ui.editor.atsModal.continueBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
