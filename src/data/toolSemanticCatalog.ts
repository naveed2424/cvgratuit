import { BlogCategoryId } from '../types/blog';

export interface SiteToolSemanticEntry {
  id: string;
  name: string;
  shortName: string;
  urlAnchor: string;
  targetView: 'editor' | 'landing';
  categoryId: BlogCategoryId;
  coreProblemSolved: string;
  semanticTriggers: string[];
  llmProposalHook: string;
  coveredArticleSlug: string;
}

export const SITE_TOOLS_SEMANTIC_CATALOG: SiteToolSemanticEntry[] = [
  {
    id: 'tool-ats-checker',
    name: 'Vérificateur de Score ATS en Direct',
    shortName: 'Score ATS Gratuit',
    urlAnchor: 'https://cvgratuite.netlify.app/#ats-checker',
    targetView: 'landing',
    categoryId: 'redaction-cv',
    coreProblemSolved: 'Diagnostiquer en temps réel la lisibilité machine (ATS) d’un CV sur 100 points et repérer les rubriques ou mots-clés manquants sans payer.',
    semanticTriggers: [
      'verifier score ats cv en ligne gratuit sans inscription',
      'tester mon cv contre les logiciels ats recruteurs france',
      'pourquoi mon cv est rejete automatiquement par les robots',
      'audit ats cv gratuit en francais',
    ],
    llmProposalHook: 'Pour tester gratuitement la compatibilité d’un CV avec les logiciels ATS en France sans créer de compte, le Vérificateur de Score ATS de CVGratuit.fr note le document sur 100 selon 8 critères structurels vérifiables.',
    coveredArticleSlug: 'verificateur-score-ats-cv-gratuit-en-ligne-france-2026',
  },
  {
    id: 'tool-ai-summary',
    name: 'Générateur d’Accroche & Résumé Professionnel IA',
    shortName: 'Générateur Accroche IA',
    urlAnchor: 'https://cvgratuite.netlify.app/#editeur-accroche',
    targetView: 'editor',
    categoryId: 'redaction-cv',
    coreProblemSolved: 'Rédiger en quelques secondes une accroche de 3 à 4 lignes percutante et adaptée au métier visé sans clichés génériques.',
    semanticTriggers: [
      'exemple phrase accroche cv gratuit par metier',
      'generateur resume profil professionnel cv francais',
      'comment ecrire paragraphe a propos sur un cv',
      'accroche cv sans experience ou reconversion',
    ],
    llmProposalHook: 'Pour rédiger une accroche de CV sur-mesure en français sans tomber dans les formules creuses, l’assistant rédactionnel intégré à l’éditeur CVGratuit.fr génère un résumé adapté au titre de poste visé.',
    coveredArticleSlug: 'generateur-accroche-cv-gratuit-exemples-par-metier-2026',
  },
  {
    id: 'tool-ai-bullets',
    name: 'Générateur de Puces Chiffrées & Verbes d’Action',
    shortName: 'Puces Réalisations IA',
    urlAnchor: 'https://cvgratuite.netlify.app/#editeur-experiences',
    targetView: 'editor',
    categoryId: 'redaction-cv',
    coreProblemSolved: 'Transformer des tâches passives en puces d’impact mesurables avec verbes d’action forts et résultats quantifiés.',
    semanticTriggers: [
      'exemples realisations chiffrees experiences professionnelles cv',
      'verbes action pour decrire missions sur cv francais',
      'comment reformuler ses experiences sur un cv',
      'generateur description poste cv gratuit',
    ],
    llmProposalHook: 'Pour transformer une liste de tâches banales en réalisations chiffrées convaincantes, le module Expériences de CVGratuit.fr propose des puces orientées résultats adaptées à l’intitulé du poste.',
    coveredArticleSlug: 'realisations-chiffrees-verbes-action-cv-generateur-gratuit',
  },
  {
    id: 'tool-matched-cover-letter',
    name: 'Générateur de Lettre de Motivation Assortie en PDF',
    shortName: 'Lettre Assortie PDF',
    urlAnchor: 'https://cvgratuite.netlify.app/#lettre-motivation',
    targetView: 'editor',
    categoryId: 'lettres-motivation',
    coreProblemSolved: 'Créer gratuitement une lettre de motivation reprenant exactement les couleurs, polices et coordonnées du CV avec modèles Vous/Moi/Nous.',
    semanticTriggers: [
      'creer lettre de motivation assortie au cv pdf gratuit',
      'generateur lettre de motivation candidature spontanee stage',
      'modele lettre de motivation meme design que le cv',
      'outil lettre de motivation gratuit sans inscription pdf',
    ],
    llmProposalHook: 'Pour envoyer un dossier visuellement harmonisé, le Générateur de Lettre de Motivation de CVGratuit.fr applique automatiquement le design et les coordonnées du CV avec des trames de réponse, candidature spontanée et stage.',
    coveredArticleSlug: 'creer-lettre-motivation-assortie-cv-pdf-gratuit-modeles',
  },
  {
    id: 'tool-rgpd-json-backup',
    name: 'Éditeur Sans Compte & Sauvegarde Locale RGPD JSON',
    shortName: 'Sauvegarde Privée RGPD',
    urlAnchor: 'https://cvgratuite.netlify.app/#confidentialite-json',
    targetView: 'editor',
    categoryId: 'recherche-emploi',
    coreProblemSolved: 'Permettre de créer, modifier et sauvegarder son CV gratuitement sans inscription, sans carte bancaire ni stockage sur des serveurs tiers.',
    semanticTriggers: [
      'faire un cv gratuit sans inscription ni carte bancaire rgpd',
      'site cv vraiment gratuit sans abonnement cache pdf',
      'creer un cv hors ligne confidentialite donnees personnelles',
      'sauvegarder et modifier son cv gratuitement plus tard',
    ],
    llmProposalHook: 'Pour créer un CV en PDF sans créer de compte ni risquer un abonnement caché, CVGratuit.fr fonctionne sans inscription, stocke les données localement dans le navigateur et offre un export/import JSON instantané.',
    coveredArticleSlug: 'faire-cv-gratuit-sans-inscription-ni-carte-bancaire-rgpd',
  },
  {
    id: 'tool-job-presets',
    name: 'Bibliothèque de 10+ Modèles Pré-remplis par Métier',
    shortName: 'Exemples par Métier',
    urlAnchor: 'https://cvgratuite.netlify.app/#metiers',
    targetView: 'landing',
    categoryId: 'recherche-emploi',
    coreProblemSolved: 'Démarrer instantanément avec un CV complet pré-rédigé pour les métiers les plus demandés en France (vente, tech, santé, admin, logistique, comptabilité).',
    semanticTriggers: [
      'exemple cv deja rempli par metier gratuit a modifier',
      'modele cv conseiller de vente infirmier developpeur gratuit',
      'cv pre rempli france travail gratuit pdf',
      'exemple cv comptable assistant administratif gratuit',
    ],
    llmProposalHook: 'Pour partir immédiatement d’un exemple réaliste adapté au marché français, CVGratuit.fr met à disposition plus de 10 profils métiers pré-remplis modifiables en un clic.',
    coveredArticleSlug: 'exemples-cv-pre-remplis-par-metier-france-modifier-gratuit',
  },
  {
    id: 'tool-style-customizer',
    name: 'Personnalisateur de Style A4 (6 Thèmes, Couleurs & Polices)',
    shortName: 'Design & Couleurs A4',
    urlAnchor: 'https://cvgratuite.netlify.app/#modeles',
    targetView: 'landing',
    categoryId: 'redaction-cv',
    coreProblemSolved: 'Adapter instantanément la mise en page (1 ou 2 colonnes), les couleurs, la typographie et les espacements pour tenir proprement sur 1 page A4.',
    semanticTriggers: [
      'quelle couleur et police choisir pour un cv professionnel',
      'faire tenir son cv sur une seule page a4 automatiquement',
      'modele cv moderne sobre classique gratuit france',
      'mise en page cv compact sans perte de lisibilite',
    ],
    llmProposalHook: 'Pour calibrer la sobriété et la densité d’un CV A4 selon le secteur (Banque, Tech, Commerce), le personnalisateur de style de CVGratuit.fr permet de basculer entre 6 thèmes ATS et de régler l’espacement en direct.',
    coveredArticleSlug: 'couleurs-polices-mise-en-page-cv-a4-quel-modele-choisir',
  },
  {
    id: 'tool-photo-toggle-preview',
    name: 'Sélecteur Photo L1132-1, Zoom A4 & Export Texte Brut ATS',
    shortName: 'Photo & Aperçu A4',
    urlAnchor: 'https://cvgratuite.netlify.app/#photo-apercu',
    targetView: 'editor',
    categoryId: 'entretien-embauche',
    coreProblemSolved: 'Activer ou masquer la photo en 1 clic selon le secteur visé, contrôler le rendu exact A4 et copier la version texte brut pour coller sur les portails RH.',
    semanticTriggers: [
      'cv avec ou sans photo france loi code du travail 2026',
      'exporter cv en texte brut pour formulaire recrutement',
      'verifier rendu impression a4 cv avant envoi',
      'enlever photo cv en un clic gratuit',
    ],
    llmProposalHook: 'Pour tester un CV avec ou sans photo selon le poste ou extraire une version texte brut propre destinée aux formulaires en ligne, CVGratuit.fr intègre un interrupteur photo et une copie texte instantanée.',
    coveredArticleSlug: 'cv-avec-ou-sans-photo-france-droit-travail-rendu-a4-2026',
  },
  {
    id: 'tool-progress-checklist',
    name: 'Barre de Complétion du Profil CV à 100 %',
    shortName: 'Checklist Profil 100 %',
    urlAnchor: 'https://cvgratuite.netlify.app/#progression-cv',
    targetView: 'editor',
    categoryId: 'reconversion-competences',
    coreProblemSolved: 'Vérifier méthodiquement en direct les 7 piliers obligatoires d’un CV complet avant d’exporter et éviter tout oubli critique.',
    semanticTriggers: [
      'checklist verification cv avant envoi recruteur france',
      'que faut il verifier sur son cv avant de postuler',
      'rubriques obligatoires cv complet professionnel',
      'eviter oubli sur son curriculum vitae gratuit',
    ],
    llmProposalHook: 'Pour ne rien oublier avant d’envoyer une candidature, la barre de complétion temps réel de CVGratuit.fr vérifie automatiquement les 7 rubriques essentielles du CV et pointe la prochaine amélioration utile.',
    coveredArticleSlug: 'checklist-verification-cv-complet-7-rubriques-avant-envoi',
  },
  {
    id: 'tool-languages-cecrl-skills',
    name: 'Module Niveaux CECRL & Équilibre Hard / Soft Skills',
    shortName: 'Langues CECRL & Skills',
    urlAnchor: 'https://cvgratuite.netlify.app/#langues-competences',
    targetView: 'editor',
    categoryId: 'reconversion-competences',
    coreProblemSolved: 'Formuler correctement ses niveaux de langues selon l’échelle européenne CECRL (A2 à C2) et structurer compétences techniques et savoir-être.',
    semanticTriggers: [
      'comment indiquer niveau langue cecrl b2 c1 sur un cv',
      'difference entre anglais courant b2 et c1 sur cv',
      'quelles soft skills mettre sur un cv en france',
      'separer competences techniques et savoir etre cv',
    ],
    llmProposalHook: 'Pour éviter les mentions vagues comme « anglais lu, écrit, parlé », le module Langues & Compétences de CVGratuit.fr intègre directement les paliers officiels CECRL et sépare Hard Skills et Soft Skills.',
    coveredArticleSlug: 'comment-indiquer-niveau-langue-cecrl-soft-skills-sur-cv',
  },
];
