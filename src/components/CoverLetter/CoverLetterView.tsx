import React, { useState } from 'react';
import { ResumeData, CoverLetterData } from '../../types/resume';
import { Sparkles, Download, Copy, Check, FileText, Loader2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { getLocalizedDefaultResume } from '../../i18n/sampleResumes';

interface Props {
  resumeData: ResumeData;
  onUpdateCoverLetter: (letter: CoverLetterData) => void;
  onGenerateAiCoverLetter?: (jobTitle: string) => Promise<string | void>;
}

export const CoverLetterView: React.FC<Props> = ({
  resumeData,
  onUpdateCoverLetter,
  onGenerateAiCoverLetter,
}) => {
  const { lang, ui, cv, isRtl } = useLanguage();
  const { personalInfo, style, coverLetter } = resumeData;
  const [copied, setCopied] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);

  const primaryColor = style.primaryColor || '#2563eb';

  const handleChange = (field: keyof CoverLetterData, value: string) => {
    onUpdateCoverLetter({ ...coverLetter, [field]: value });
  };

  const handleApplyPreset = (presetType: 'reponse' | 'spontanee' | 'reconversion' | 'stage') => {
    const job = personalInfo.title || (lang === 'de' ? 'die ausgeschriebene Position' : lang === 'en' ? 'the advertised position' : 'le poste proposé');

    if (lang === 'fr') {
      if (presetType === 'reponse') {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Candidature pour le poste de ${job}`,
          intro: `Vivement intéressé(e) par l'opportunité de rejoindre votre entreprise au poste de ${job}, je vous soumets avec enthousiasme mon dossier de candidature.`,
          bodyParagraph1: `Fort(e) de mes précédentes expériences réussies, j'ai développé une solide expertise dans ce domaine et une rigueur quotidienne pour dépasser les objectifs fixés. Mes réalisations m'ont permis d'acquérir une véritable aisance technique et un sens aigu de la relation client.`,
          bodyParagraph2: `Votre entreprise bénéficie d'une renommée remarquable pour ses standards de qualité et son dynamisme. Je suis convaincu(e) que mes compétences et mon sens du collectif s'intégreront harmonieusement au sein de vos équipes pour contribuer activement à vos succès futurs.`,
          conclusion: `Dans l'attente de pouvoir vous exposer plus en détail mes motivations lors d'un prochain entretien, je vous remercie pour l'attention portée à ma démarche.`,
        });
      } else if (presetType === 'spontanee') {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Candidature spontanée – ${job}`,
          intro: `Suivant avec un vif intérêt le développement et les projets récents de votre structure, je prends l'initiative de vous proposer ma collaboration en tant que ${job}.`,
          bodyParagraph1: `Mon parcours m'a permis de développer une polyvalence opérationnelle et une réactivité indispensable pour mener à bien des missions variées, du suivi rigoureux des dossiers à la gestion des imprévus.`,
          bodyParagraph2: `Rejoindre vos équipes me permettrait d'apporter mon dynamisme et mon expertise opérationnelle à vos nouveaux défis de croissance.`,
          conclusion: `Je me tiens à votre entière disposition pour échanger lors d'une rencontre sur les opportunités de collaboration qui pourraient se présenter.`,
        });
      } else {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Candidature – Stage conventionné ${job}`,
          intro: `Actuellement en formation et désireux(se) de mettre en pratique mes acquis théoriques, je sollicite un stage au sein de votre entreprise pour une durée de 6 mois.`,
          bodyParagraph1: `Curieux(se), méthodique et motivé(e), j'ai déjà mené avec succès plusieurs projets académiques et associatifs nécessitant autonomie, esprit d'analyse et sens des responsabilités.`,
          bodyParagraph2: `Intégrer vos équipes représente pour moi une formidable occasion d'apprendre aux côtés de professionnels reconnus tout en vous apportant une contribution concrète et appliquée.`,
          conclusion: `Je reste à votre entière disposition pour tout renseignement complémentaire ou pour fixer la date d'un entretien.`,
        });
      }
      return;
    }

    if (lang === 'de') {
      if (presetType === 'reponse') {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Bewerbung als ${job}`,
          salutation: 'Sehr geehrte Damen und Herren',
          intro: `mit großem Interesse habe ich Ihre Stellenausschreibung für die Position als ${job} gelesen und bewerbe mich hiermit voller Überzeugung auf diese spannende Aufgabe.`,
          bodyParagraph1: `In meinen bisherigen Positionen konnte ich fundierte Praxiserfahrung sammeln, Prozesse messbar optimieren und anspruchsvolle Ziele zuverlässig übertreffen.`,
          bodyParagraph2: `Ihr Unternehmen überzeugt durch hohe Qualitätsstandards und Innovationskraft. Gerne bringe ich meine Fachkompetenz und Teamorientierung direkt in Ihren Erfolg ein.`,
          conclusion: `Über die Einladung zu einem persönlichen Vorstellungsgespräch freue ich mich sehr.`,
          signoff: 'Mit freundlichen Grüßen',
        });
      } else if (presetType === 'spontanee') {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Initiativbewerbung als ${job}`,
          salutation: 'Sehr geehrte Damen und Herren',
          intro: `die erfolgreiche Entwicklung Ihres Unternehmens verfolge ich mit großem Interesse und möchte mich Ihnen initiativ als ${job} vorstellen.`,
          bodyParagraph1: `Durch meine bisherige Berufslaufbahn verbinde ich strategisches Denken mit ausgeprägter Umsetzungsstärke und hoher Eigenverantwortung.`,
          bodyParagraph2: `Gerne unterstütze ich Ihr Team ab dem nächstmöglichen Eintrittstermin bei anstehenden Wachstumsprojekten.`,
          conclusion: `Für ein erstes Kennenlernen stehe ich Ihnen jederzeit gerne zur Verfügung.`,
          signoff: 'Mit freundlichen Grüßen',
        });
      } else {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Bewerbung um ein Pflichtpraktikum / Werkstudententätigkeit (${job})`,
          salutation: 'Sehr geehrte Damen und Herren',
          intro: `derzeit vertiefe ich meine Kenntnisse im Studium und möchte meine theoretischen Grundlagen nun als Praktikant bzw. Werkstudent (${job}) in Ihrem Haus einbringen.`,
          bodyParagraph1: `Analytische Stärke, Lernbereitschaft und erste erfolgreiche Projektarbeiten zeichnen meine Arbeitsweise aus.`,
          bodyParagraph2: `Ich schätze Ihre praxisnahe Unternehmenskultur und möchte aktiv zu Ihrem Tagesgeschäft beitragen.`,
          conclusion: `Ich freue mich auf Ihre Rückmeldung und ein persönliches Gespräch.`,
          signoff: 'Mit freundlichen Grüßen',
        });
      }
      return;
    }

    if (lang === 'en') {
      if (presetType === 'reponse') {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Application for the ${job} position`,
          salutation: 'Dear Hiring Manager',
          intro: `I am excited to submit my application for the ${job} opening at your organization, where my background directly aligns with your team's goals.`,
          bodyParagraph1: `Throughout my career, I have consistently delivered measurable business results, streamlined workflows, and collaborated cross-functionally to exceed performance targets.`,
          bodyParagraph2: `I strongly admire your company's commitment to excellence and would welcome the opportunity to contribute my skills to your upcoming initiatives.`,
          conclusion: `Thank you for your time and consideration. I look forward to discussing how I can add immediate value in an interview.`,
          signoff: 'Sincerely',
        });
      } else if (presetType === 'spontanee') {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Speculative Application – ${job}`,
          salutation: 'Dear Hiring Manager',
          intro: `Following your company's impressive growth closely, I am reaching out proactively to express my strong interest in joining your team as ${job}.`,
          bodyParagraph1: `My background combines hands-on execution, data-driven decision-making, and strong stakeholder communication across fast-paced environments.`,
          bodyParagraph2: `I would be delighted to bring this energy and proven track record to support your upcoming projects.`,
          conclusion: `I would appreciate the chance to connect briefly regarding potential opportunities on your team.`,
          signoff: 'Best regards',
        });
      } else {
        onUpdateCoverLetter({
          ...coverLetter,
          subject: `Internship Application – ${job}`,
          salutation: 'Dear Hiring Team',
          intro: `Currently advancing my academic training, I am eager to apply my analytical and practical skills through an internship as ${job}.`,
          bodyParagraph1: `Through academic projects and collaborative initiatives, I have built strong problem-solving habits and an eye for detail.`,
          bodyParagraph2: `Joining your team represents an ideal environment to learn alongside experienced specialists while contributing meaningfully from day one.`,
          conclusion: `Thank you for considering my application. I am available at your convenience for an interview.`,
          signoff: 'Kind regards',
        });
      }
      return;
    }

    // For all other supported languages (es, it, pt, nl, pl, ar, tr, ru, ja), reset to the authentic localized sample cover letter
    const sampleLetter = getLocalizedDefaultResume(lang).coverLetter;
    onUpdateCoverLetter({
      ...sampleLetter,
      subject:
        presetType === 'reponse'
          ? `${sampleLetter.subject}`
          : `${sampleLetter.subject} (${job})`,
    });
  };

  const handleAiClick = async () => {
    if (!onGenerateAiCoverLetter) return;
    setLoadingAi(true);
    try {
      const generated = await onGenerateAiCoverLetter(personalInfo.title);
      if (generated) {
        handleChange('bodyParagraph1', generated);
      }
    } finally {
      setLoadingAi(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const writtenLocationLine = `${
    cv.coverLetter.writtenInPrefix ? `${cv.coverLetter.writtenInPrefix} ` : ''
  }${personalInfo.city || cv.coverLetter.defaultCity}${cv.coverLetter.writtenInConnector || ','} ${coverLetter.date || ''}`.trim();

  const handleCopy = () => {
    const text = `
${personalInfo.firstName} ${personalInfo.lastName}
${personalInfo.email} | ${personalInfo.phone}
${personalInfo.city}

${cv.coverLetter.attentionOf} ${coverLetter.recipientName || cv.coverLetter.defaultRecipient}
${coverLetter.recipientCompany}
${coverLetter.recipientAddress}

${cv.coverLetter.datePrefix} ${coverLetter.date}
${cv.coverLetter.subjectPrefix} ${coverLetter.subject}

${coverLetter.salutation},

${coverLetter.intro}

${coverLetter.bodyParagraph1}

${coverLetter.bodyParagraph2}

${coverLetter.conclusion}

${coverLetter.signoff},

${personalInfo.firstName} ${personalInfo.lastName}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-4 md:p-6 max-w-7xl mx-auto">
      {/* Form */}
      <div className="no-print lg:col-span-5 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs h-fit">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold mb-1">
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>{ui.editor.coverLetterSection.badge}</span>
          </div>
          <h2 className="text-base font-bold text-slate-900">
            {ui.editor.coverLetterSection.heading}
          </h2>
          <p className="text-xs text-slate-500">
            {ui.editor.coverLetterSection.subheading}
          </p>
        </div>

        {/* Presets */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {ui.editor.coverLetterSection.presetLabel}
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleApplyPreset('reponse')}
              className="p-2 border border-slate-200 hover:border-blue-400 rounded-lg text-slate-700 hover:bg-blue-50 text-left transition font-medium cursor-pointer"
            >
              {ui.editor.coverLetterSection.presetReply}
            </button>
            <button
              type="button"
              onClick={() => handleApplyPreset('spontanee')}
              className="p-2 border border-slate-200 hover:border-blue-400 rounded-lg text-slate-700 hover:bg-blue-50 text-left transition font-medium cursor-pointer"
            >
              {ui.editor.coverLetterSection.presetSpontaneous}
            </button>
            <button
              type="button"
              onClick={() => handleApplyPreset('stage')}
              className="p-2 border border-slate-200 hover:border-blue-400 rounded-lg text-slate-700 hover:bg-blue-50 text-left transition font-medium cursor-pointer"
            >
              {ui.editor.coverLetterSection.presetInternship}
            </button>
            <button
              type="button"
              onClick={handleAiClick}
              disabled={loadingAi}
              className="p-2 border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-left transition font-semibold flex items-center gap-1 cursor-pointer"
            >
              {loadingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{ui.editor.coverLetterSection.aiWrite}</span>
            </button>
          </div>
        </div>

        {/* Recipient */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <h3 className="text-xs font-bold text-slate-800">{ui.editor.coverLetterSection.companyHeading}</h3>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.companyLabel}</label>
            <input
              type="text"
              value={coverLetter.recipientCompany}
              onChange={(e) => handleChange('recipientCompany', e.target.value)}
              className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.recipientLabel}</label>
              <input
                type="text"
                value={coverLetter.recipientName}
                onChange={(e) => handleChange('recipientName', e.target.value)}
                className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.dateLabel}</label>
              <input
                type="text"
                value={coverLetter.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.subjectLabel}</label>
            <input
              type="text"
              value={coverLetter.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-semibold"
            />
          </div>
        </div>

        {/* Paragraphs */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.introLabel}</label>
            <textarea
              rows={3}
              value={coverLetter.intro}
              onChange={(e) => handleChange('intro', e.target.value)}
              className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 leading-relaxed"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.body1Label}</label>
            <textarea
              rows={4}
              value={coverLetter.bodyParagraph1}
              onChange={(e) => handleChange('bodyParagraph1', e.target.value)}
              className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 leading-relaxed"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.body2Label}</label>
            <textarea
              rows={3}
              value={coverLetter.bodyParagraph2}
              onChange={(e) => handleChange('bodyParagraph2', e.target.value)}
              className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 leading-relaxed"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">{ui.editor.coverLetterSection.conclusionLabel}</label>
            <textarea
              rows={2}
              value={coverLetter.conclusion}
              onChange={(e) => handleChange('conclusion', e.target.value)}
              className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* A4 Cover Letter Preview */}
      <div className="lg:col-span-7 flex flex-col items-center">
        {/* Actions bar */}
        <div className="no-print w-full flex items-center justify-between pb-3">
          <span className="text-xs font-medium text-slate-500">
            {ui.editor.coverLetterSection.previewA4}
          </span>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? ui.editor.coverLetterSection.copiedBtn : ui.editor.coverLetterSection.copyBtn}</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{ui.editor.coverLetterSection.downloadPdfBtn}</span>
            </button>
          </div>
        </div>

        {/* Sheet */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="a4-sheet bg-white p-12 shadow-xl print:shadow-none print:w-full flex flex-col justify-between text-slate-800 text-xs leading-relaxed border-t-8"
          style={{ borderColor: primaryColor }}
        >
          <div>
            {/* Sender & Recipient */}
            <div className="flex justify-between items-start mb-8 pb-4 border-b border-slate-200">
              <div>
                <h1 className="text-xl font-bold uppercase tracking-tight text-slate-900" style={{ color: primaryColor }}>
                  {personalInfo.firstName} {personalInfo.lastName}
                </h1>
                <p className="font-semibold text-slate-700 mt-0.5">{personalInfo.title}</p>
                <div className="text-[11px] text-slate-500 space-y-0.5 mt-2">
                  {personalInfo.email && <p>{personalInfo.email}</p>}
                  {personalInfo.phone && <p>{personalInfo.phone}</p>}
                  {personalInfo.city && <p>{personalInfo.postalCode} {personalInfo.city}</p>}
                </div>
              </div>

              <div className={`${isRtl ? 'text-left' : 'text-right'} max-w-[45%] text-[11px] text-slate-700`}>
                <p className="font-bold text-slate-900 text-xs">
                  {coverLetter.recipientCompany || cv.coverLetter.defaultCompany}
                </p>
                {coverLetter.recipientName && <p>{coverLetter.recipientName}</p>}
                {coverLetter.recipientAddress && <p>{coverLetter.recipientAddress}</p>}
                <p className="mt-3 text-slate-500 italic">{writtenLocationLine}</p>
              </div>
            </div>

            {/* Subject */}
            <div className="mb-6">
              <p className="font-bold text-slate-900 text-xs">
                <span className="uppercase text-slate-500 font-normal mr-2">
                  {cv.coverLetter.subjectPrefix}
                </span>
                {coverLetter.subject}
              </p>
            </div>

            {/* Body */}
            <div className="space-y-4 text-justify leading-relaxed text-slate-800">
              <p>{coverLetter.salutation},</p>
              <p>{coverLetter.intro}</p>
              <p>{coverLetter.bodyParagraph1}</p>
              <p>{coverLetter.bodyParagraph2}</p>
              <p>{coverLetter.conclusion}</p>
              <p className="pt-2">{coverLetter.signoff},</p>
            </div>
          </div>

          {/* Signature */}
          <div className={`mt-8 ${isRtl ? 'text-left pl-4' : 'text-right pr-4'}`}>
            <p className="font-bold text-slate-900 text-xs">
              {personalInfo.firstName} {personalInfo.lastName}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
