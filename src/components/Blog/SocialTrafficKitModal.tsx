import React, { useState } from 'react';
import { BlogPost } from '../../types/blog';
import { createSocialSnippets } from '../../utils/dailyEngine';
import { 
  Share2, X, Copy, Check, Linkedin, Twitter, Mail, 
  MessageCircle, TrendingUp, Sparkles, Zap, ExternalLink, Link2 
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  article: BlogPost;
}

export const SocialTrafficKitModal: React.FC<Props> = ({
  isOpen,
  onClose,
  article,
}) => {
  const [activeTab, setActiveTab] = useState<'backlinks' | 'linkedin' | 'twitter' | 'newsletter' | 'whatsapp'>('backlinks');
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  if (!isOpen) return null;

  const articleUrl = `https://cvgratuite.netlify.app/blog/${article.slug}`;
  const snippets = article.socialSnippets || createSocialSnippets(article.title, article.primaryKeyword, articleUrl);

  const defaultBacklinkKit = article.backlinkKit || {
    primaryTargetUrl: articleUrl,
    recommendedAnchors: [
      article.primaryKeyword,
      `guide complet ${article.primaryKeyword}`,
      `modèles de CV gratuits conformes ATS sur CVGratuit`,
    ],
    embeddableCitationHtml: `<a href="${articleUrl}" title="${article.title}">${article.primaryKeyword} — Guide CVGratuit</a>`,
    distributionChannels: [
      {
        platform: 'LinkedIn Pulse & Carrousel PDF',
        anchorText: article.primaryKeyword,
        targetUrl: articleUrl,
        strategyTip: 'Publiez un résumé en 5 points avec un carrousel visuel et placez le lien en premier commentaire + fin de texte pour doubler le CTR organique.',
        readyPost: `Synthèse 2026 : ${article.title}\n\nLien vers le dossier complet & modèles gratuits : ${articleUrl}`,
      },
      {
        platform: 'Pinterest (Épingle SEO Persistante)',
        anchorText: `Modèle & Guide : ${article.primaryKeyword}`,
        targetUrl: articleUrl,
        strategyTip: 'Pinterest génère du trafic récurrent pendant 6 à 18 mois. Épinglez l\'image principale avec le mot-clé longue traîne dans le titre.',
        readyPost: `Titre Épingle : ${article.metaTitle}\nDescription : ${article.metaDescription}\nLien de destination : ${articleUrl}`,
      },
      {
        platform: 'Quora FR / Forums Emploi / Reddit',
        anchorText: `analyse détaillée sur ${article.primaryKeyword}`,
        targetUrl: articleUrl,
        strategyTip: 'Répondez aux questions réelles des candidats avec 150 mots de valeur pure avant d\'insérer un lien naturel de référence vers l\'article.',
        readyPost: `Voici les points vérifiés (Dares / Apec 2026) pour répondre précisément à votre question. Vous retrouverez aussi les exemples complets dans ce dossier : ${articleUrl}`,
      },
    ],
  };

  const handleCopy = (text: string, tabName: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedTab(tabName);
      setTimeout(() => setCopiedTab(null), 2500);
      if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'share_snippet_copied', {
          platform: tabName,
          article_title: article.title,
        });
      }
    }
  };

  const getLinkedInShareUrl = () => {
    return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`;
  };

  const getTwitterShareUrl = () => {
    const text = `${article.title.slice(0, 100)}... Lire l'enquête complète :`;
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(articleUrl)}&hashtags=Recrutement,Emploi,CV`;
  };

  const getWhatsAppShareUrl = () => {
    const text = `*Article Emploi sur CVGratuit :* ${article.title} -> ${articleUrl}`;
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border-2 border-white ring-1 ring-amber-300/40 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-amber-300">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold">Kit Backlinks & Acquisition de Trafic Maximum</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                  SEO + Social
                </span>
              </div>
              <p className="text-xs text-blue-100">
                Ancres de backlinks optimisées, codes HTML et textes viraux prêts à diffuser sur vos canaux d'acquisition.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/10 transition text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {/* Article Reminder Card */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-3 text-xs">
            <div className="truncate">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Article ciblé :</span>
              <p className="font-bold text-slate-900 truncate">{article.title}</p>
            </div>
            <span className="shrink-0 text-[11px] font-semibold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-lg">
              {article.readingTime}
            </span>
          </div>

          {/* Social & Backlink Channel Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('backlinks')}
              className={`p-2.5 rounded-2xl border text-xs font-bold transition cursor-pointer flex flex-col items-center gap-1 ${
                activeTab === 'backlinks'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Link2 className="w-4 h-4 text-blue-600" />
              <span>Backlinks SEO</span>
              <span className="text-[9px] font-normal text-slate-400">Netlinking</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('linkedin')}
              className={`p-2.5 rounded-2xl border text-xs font-bold transition cursor-pointer flex flex-col items-center gap-1 ${
                activeTab === 'linkedin'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Linkedin className="w-4 h-4 text-[#0077b5]" />
              <span>LinkedIn</span>
              <span className="text-[9px] font-normal text-slate-400">Canal #1 Emploi</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('twitter')}
              className={`p-2.5 rounded-2xl border text-xs font-bold transition cursor-pointer flex flex-col items-center gap-1 ${
                activeTab === 'twitter'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Twitter className="w-4 h-4 text-[#1da1f2]" />
              <span>X / Twitter</span>
              <span className="text-[9px] font-normal text-slate-400">Viralité</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('newsletter')}
              className={`p-2.5 rounded-2xl border text-xs font-bold transition cursor-pointer flex flex-col items-center gap-1 ${
                activeTab === 'newsletter'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Mail className="w-4 h-4 text-amber-600" />
              <span>Newsletter</span>
              <span className="text-[9px] font-normal text-slate-400">Fidélisation</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('whatsapp')}
              className={`p-2.5 rounded-2xl border text-xs font-bold transition cursor-pointer flex flex-col items-center gap-1 ${
                activeTab === 'whatsapp'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
              <span className="text-[9px] font-normal text-slate-400">Partage direct</span>
            </button>
          </div>

          {activeTab === 'backlinks' ? (
            <div className="space-y-4 text-xs">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">Code HTML de Backlink & Citation :</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(defaultBacklinkKit.embeddableCitationHtml, 'html-backlink')}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition cursor-pointer flex items-center gap-1"
                  >
                    {copiedTab === 'html-backlink' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedTab === 'html-backlink' ? 'Copié !' : 'Copier HTML'}</span>
                  </button>
                </div>
                <code className="block p-2.5 bg-white border border-slate-300 rounded-xl font-mono text-[11px] text-slate-700 break-all">
                  {defaultBacklinkKit.embeddableCitationHtml}
                </code>
                <div className="pt-1">
                  <span className="text-[11px] font-bold text-slate-600 block mb-1">Ancres SEO Naturelles Recommandées :</span>
                  <div className="flex flex-wrap gap-1.5">
                    {defaultBacklinkKit.recommendedAnchors.map((anc, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700">
                        « {anc} »
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="font-bold text-slate-800 block">
                  Méthode Multi-Canaux d'Acquisition de Trafic & Backlinks :
                </span>
                {defaultBacklinkKit.distributionChannels.map((ch, idx) => (
                  <div key={idx} className="p-3.5 bg-white border border-slate-200 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-blue-800">{ch.platform}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(ch.readyPost, `ch-${idx}`)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-semibold transition cursor-pointer flex items-center gap-1 text-[11px]"
                      >
                        {copiedTab === `ch-${idx}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedTab === `ch-${idx}` ? 'Copié' : 'Copier'}</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-600">{ch.strategyTip}</p>
                    <pre className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-mono text-slate-800 whitespace-pre-wrap">
                      {ch.readyPost}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Active Social Tab Content */
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>
                    {activeTab === 'linkedin' && 'Post LinkedIn à fort taux de clic (CTR)'}
                    {activeTab === 'twitter' && 'Tweet & Thread optimisé pour l\'engagement'}
                    {activeTab === 'newsletter' && 'Format e-mail prêt pour votre liste d\'abonnés'}
                    {activeTab === 'whatsapp' && 'Message court pour groupes d\'entraide et promo'}
                  </span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(snippets[activeTab], activeTab)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 shadow-2xs"
                  >
                    {copiedTab === activeTab ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copié !</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copier le texte</span>
                      </>
                    )}
                  </button>

                  {activeTab === 'linkedin' && (
                    <a
                      href={getLinkedInShareUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#0077b5] hover:bg-[#005582] text-white rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 shadow-2xs"
                    >
                      <span>Ouvrir LinkedIn</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {activeTab === 'twitter' && (
                    <a
                      href={getTwitterShareUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#1da1f2] hover:bg-[#0c85d0] text-white rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 shadow-2xs"
                    >
                      <span>Tweeter</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {activeTab === 'whatsapp' && (
                    <a
                      href={getWhatsAppShareUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 shadow-2xs"
                    >
                      <span>Envoyer sur WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <textarea
                readOnly
                value={snippets[activeTab]}
                rows={9}
                className="w-full p-4 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-mono text-slate-800 leading-relaxed focus:outline-none select-all"
              />
            </div>
          )}

          {/* Traffic Pro-Tips */}
          <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl text-xs text-amber-900 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-amber-950">
              <TrendingUp className="w-4 h-4 text-amber-600" />
              <span>Stratégie d'Acquisition Maximale (Trafic Organique + Référent)</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Combinez le maillage interne entre articles, l'épingle Pinterest haute résolution, le carrousel LinkedIn (07h45–08h30) et les réponses documentées sur Quora/Reddit/forums pour bâtir des citations et backlinks durables vers <strong>CVGratuit</strong> (<code>cvgratuite.netlify.app</code>).
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500">
            Astuce SEO : Variez toujours vos ancres de backlinks (mot-clé exact, marque et URL nue).
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl transition cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
