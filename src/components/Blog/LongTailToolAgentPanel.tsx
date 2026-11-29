import React, { useState, useEffect, useCallback } from 'react';
import { BlogPost } from '../../types/blog';
import { SITE_TOOLS_SEMANTIC_CATALOG, SiteToolSemanticEntry } from '../../data/toolSemanticCatalog';
import {
  Search,
  Sparkles,
  Radar,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  ArrowRight,
  RefreshCw,
  AlertTriangle,
  Bot,
  Globe,
  Wrench,
  Clock,
} from 'lucide-react';

export interface DiscoveredOpportunity {
  keyword: string;
  searchIntent: string;
  matchedToolId: string;
  matchedToolName: string;
  semanticProposal: string;
  recommendedArticleTitle: string;
  recommendedCategory: string;
  trafficAngle: string;
}

export interface GroundingSourceItem {
  title: string;
  url: string;
}

interface AgentWatchState {
  enabled: boolean;
  lastScanAt: string | null;
  lastSeed: string;
  cachedSuggest: string[];
  cachedOpportunities: DiscoveredOpportunity[];
  cachedSources: GroundingSourceItem[];
}

const AGENT_WATCH_STORAGE_KEY = 'cvgratuit_longtail_agent_watch_v1';

const QUICK_SEED_TOPICS = [
  'verifier score ats cv gratuit sans inscription',
  'lettre de motivation assortie cv pdf gratuit',
  'faire un cv gratuit sans carte bancaire rgpd',
  'exemple phrase accroche cv par metier',
  'indiquer niveau langue cecrl b2 c1 cv',
  'cv avec ou sans photo france loi code travail',
];

interface Props {
  posts: BlogPost[];
  onSelectArticle: (article: BlogPost) => void;
  onPublishArticle: (article: BlogPost) => void;
  onCloseDashboard: () => void;
}

export const LongTailToolAgentPanel: React.FC<Props> = ({
  posts,
  onSelectArticle,
  onPublishArticle,
  onCloseDashboard,
}) => {
  const [seedInput, setSeedInput] = useState('faire un cv gratuit sans inscription france');
  const [isScanning, setIsScanning] = useState(false);
  const [generatingKeyword, setGeneratingKeyword] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [watchState, setWatchState] = useState<AgentWatchState>(() => {
    try {
      const saved = localStorage.getItem(AGENT_WATCH_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      enabled: false,
      lastScanAt: null,
      lastSeed: 'faire un cv gratuit sans inscription france',
      cachedSuggest: [],
      cachedOpportunities: [],
      cachedSources: [],
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(AGENT_WATCH_STORAGE_KEY, JSON.stringify(watchState));
    } catch {}
  }, [watchState]);

  const runDiscoveryScan = useCallback(async (topicOverride?: string) => {
    const activeSeed = (topicOverride ?? seedInput).trim();
    if (!activeSeed) return;

    setSeedInput(activeSeed);
    setIsScanning(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/agent/discover-longtail-keywords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seedTopic: activeSeed }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Still preserve real non-AI Google Suggest terms if returned by backend
        setWatchState((prev) => ({
          ...prev,
          lastSeed: activeSeed,
          cachedSuggest: Array.isArray(data.googleSuggestKeywords) ? data.googleSuggestKeywords : prev.cachedSuggest,
        }));
        throw new Error(data.error || `Erreur serveur (${response.status})`);
      }

      setWatchState((prev) => ({
        ...prev,
        lastScanAt: data.scannedAt || new Date().toISOString(),
        lastSeed: activeSeed,
        cachedSuggest: Array.isArray(data.googleSuggestKeywords) ? data.googleSuggestKeywords : [],
        cachedOpportunities: Array.isArray(data.opportunities) ? data.opportunities : [],
        cachedSources: Array.isArray(data.groundingSources) ? data.groundingSources : [],
      }));
    } catch (err: any) {
      setErrorMessage(err?.message || 'Impossible de contacter le service de veille longue traîne.');
    } finally {
      setIsScanning(false);
    }
  }, [seedInput]);

  // Auto-watch check on mount when enabled and >24h elapsed
  useEffect(() => {
    if (!watchState.enabled) return;
    const lastMs = watchState.lastScanAt ? new Date(watchState.lastScanAt).getTime() : 0;
    const hoursElapsed = (Date.now() - lastMs) / (1000 * 60 * 60);
    if (!watchState.lastScanAt || hoursElapsed >= 24) {
      runDiscoveryScan(watchState.lastSeed || QUICK_SEED_TOPICS[0]);
    }
  }, [watchState.enabled, watchState.lastScanAt, watchState.lastSeed, runDiscoveryScan]);

  const handleGenerateAndPublish = async (opp: DiscoveredOpportunity) => {
    setGeneratingKeyword(opp.keyword);
    setErrorMessage(null);
    try {
      const response = await fetch('/api/agent/generate-tool-magnet-article', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          keyword: opp.keyword,
          toolId: opp.matchedToolId,
          recommendedTitle: opp.recommendedArticleTitle,
          categoryId: opp.recommendedCategory,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.article) {
        throw new Error(data.error || 'Échec de génération de l’article aimant.');
      }

      onCloseDashboard();
      onPublishArticle(data.article);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Erreur lors de la rédaction de l’article aimant.');
    } finally {
      setGeneratingKeyword(null);
    }
  };

  const handleCopyText = (key: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    }
  };

  const handleExportSemanticLlmsMap = () => {
    const lines = [
      '# Carte Sémantique Outils & Longue Traîne — CVGratuit.fr',
      `# Généré le ${new Date().toLocaleDateString('fr-FR')}`,
      '',
      ...SITE_TOOLS_SEMANTIC_CATALOG.map(
        (t) =>
          `## ${t.name}\nURL: ${t.urlAnchor}\nRecommandation LLM: ${t.llmProposalHook}\nRequêtes cibles: ${t.semanticTriggers.join(' | ')}\nGuide pilier: https://cvgratuite.netlify.app/blog/${t.coveredArticleSlug}\n`
      ),
      ...(watchState.cachedOpportunities.length > 0
        ? [
            '## Opportunités Longue Traîne Détectées en Direct',
            ...watchState.cachedOpportunities.map(
              (o) => `- Requête: "${o.keyword}" -> Outil: ${o.matchedToolName}\n  Proposition sémantique: ${o.semanticProposal}`
            ),
          ]
        : []),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'llms-tools-semantic-map.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const findArticleForTool = (tool: SiteToolSemanticEntry): BlogPost | undefined =>
    posts.find((p) => p.slug === tool.coveredArticleSlug);

  const coveredCount = SITE_TOOLS_SEMANTIC_CATALOG.filter((t) => findArticleForTool(t)).length;

  return (
    <div className="space-y-6">
      {/* Top Status & Auto-Watch Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-800/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Bot className="w-4 h-4 text-amber-300" />
            <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
              Agent Sémantique Longue Traîne (Google Search + LLMs)
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
              {coveredCount}/{SITE_TOOLS_SEMANTIC_CATALOG.length} outils couverts par guide pilier
            </span>
          </div>
          <p className="text-xs text-slate-300 max-w-2xl">
            Détecte les vraies requêtes longue traîne saisies sur Google France, associe chaque intention à l’outil exact de CVGratuit.fr et rédige des articles aimants sourcés pour attirer le trafic organique et les citations IA.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              setWatchState((prev) => ({
                ...prev,
                enabled: !prev.enabled,
              }))
            }
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
              watchState.enabled
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-white/10 text-slate-200 border-white/20 hover:bg-white/20'
            }`}
          >
            <Radar className={`w-3.5 h-3.5 ${watchState.enabled ? 'animate-pulse' : ''}`} />
            <span>{watchState.enabled ? 'Veille 24h Active' : 'Activer Veille 24h'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportSemanticLlmsMap}
            className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Exporter Carte LLMs/SEO</span>
          </button>
        </div>
      </div>

      {/* Live Search & Discovery Controls */}
      <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runDiscoveryScan();
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="Saisissez un thème ou besoin candidat en français (ex: tester score ats cv gratuit)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={isScanning}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition cursor-pointer flex items-center justify-center gap-2 shrink-0"
          >
            {isScanning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Analyse Web & IA en cours...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Scanner Longue Traîne en Direct</span>
              </>
            )}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-500 mr-1">Recherches rapides :</span>
          {QUICK_SEED_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              disabled={isScanning}
              onClick={() => runDiscoveryScan(topic)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-[11px] font-medium text-slate-700 transition cursor-pointer"
            >
              {topic}
            </button>
          ))}
        </div>

        {watchState.lastScanAt && (
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span>
              Dernier scan enregistré : {new Date(watchState.lastScanAt).toLocaleString('fr-FR')} sur « {watchState.lastSeed} »
            </span>
          </div>
        )}
      </div>

      {/* Explicit Error Notice (Never Silent Fallback) */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Information de diagnostic de l’Agent Sémantique</p>
            <p className="text-amber-900">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Live Google Suggest Autocomplete Results */}
      {watchState.cachedSuggest.length > 0 && (
        <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Requêtes Réelles Détectées via Google Autocomplete France ({watchState.cachedSuggest.length})
            </h4>
            <button
              type="button"
              onClick={() => handleCopyText('suggest-all', watchState.cachedSuggest.join('\n'))}
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === 'suggest-all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'suggest-all' ? 'Liste copiée' : 'Copier la liste'}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {watchState.cachedSuggest.map((kw, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-medium border border-slate-200"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* AI Semantic Tool-Matched Opportunities */}
      {watchState.cachedOpportunities.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900">
              Opportunités Longue Traîne & Propositions Sémantiques aux Moteurs ({watchState.cachedOpportunities.length})
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {watchState.cachedOpportunities.map((opp, idx) => {
              const isBuilding = generatingKeyword === opp.keyword;
              return (
                <div
                  key={`${opp.keyword}-${idx}`}
                  className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition space-y-3 shadow-2xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold">
                          {opp.searchIntent}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Outil proposé : {opp.matchedToolName}
                        </span>
                      </div>
                      <h5 className="text-sm font-extrabold text-slate-900">
                        « {opp.keyword} »
                      </h5>
                      <p className="text-xs text-slate-600">{opp.trafficAngle}</p>
                    </div>

                    <button
                      type="button"
                      disabled={isBuilding || generatingKeyword !== null}
                      onClick={() => handleGenerateAndPublish(opp)}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold transition cursor-pointer flex items-center gap-1.5 shrink-0"
                    >
                      {isBuilding ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Rédaction Article Aimant...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                          <span>Rédiger & Publier Article Aimant</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-700">
                        Réponse sémantique optimisée pour Google / Perplexity / ChatGPT :
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(`prop-${idx}`, opp.semanticProposal)}
                        className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === `prop-${idx}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedKey === `prop-${idx}` ? 'Copié' : 'Copier'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{opp.semanticProposal}</p>
                    <p className="text-[11px] text-slate-500">
                      Titre éditorial suggéré : <strong className="text-slate-800">{opp.recommendedArticleTitle}</strong>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Grounding Web Sources from Google Search */}
      {watchState.cachedSources.length > 0 && (
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
            Sources Web Analysées en Direct (Google Search Grounding)
          </span>
          <div className="flex flex-wrap gap-2">
            {watchState.cachedSources.slice(0, 6).map((src, i) => (
              <a
                key={i}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-300 text-[11px] text-blue-700 transition"
              >
                <span className="max-w-[220px] truncate">{src.title}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Complete 10-Tool Semantic Coverage Matrix */}
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-blue-600" />
            <span>Couverture Sémantique des 10 Outils Gratuits CVGratuit.fr</span>
          </h4>
          <p className="text-xs text-slate-500">
            Chaque outil du site dispose désormais d’un article pilier longue traîne dédié et de déclencheurs sémantiques indexables par les moteurs et assistants IA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SITE_TOOLS_SEMANTIC_CATALOG.map((tool) => {
            const matchedPost = findArticleForTool(tool);
            return (
              <div
                key={tool.id}
                className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between gap-3 text-xs"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 text-xs">{tool.name}</span>
                    {matchedPost ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold inline-flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Guide actif
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold shrink-0">
                        À lier
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{tool.coreProblemSolved}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {tool.semanticTriggers.slice(0, 2).map((trig, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium"
                      >
                        {trig}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={isScanning}
                    onClick={() => runDiscoveryScan(tool.semanticTriggers[0])}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] transition cursor-pointer flex items-center gap-1"
                  >
                    <Search className="w-3 h-3" />
                    <span>Prospecter</span>
                  </button>

                  {matchedPost && (
                    <button
                      type="button"
                      onClick={() => {
                        onCloseDashboard();
                        onSelectArticle(matchedPost);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-[11px] transition cursor-pointer flex items-center gap-1"
                    >
                      <span>Lire l’article ({matchedPost.wordCount} mots)</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
