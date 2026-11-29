import { BlogPost, BacklinkKit } from '../types/blog';
import { createSocialSnippets } from '../utils/dailyEngine';

function makeToolBacklinkKit(
  slug: string,
  title: string,
  primaryKeyword: string,
  toolName: string,
  pinTip: string,
  forumTip: string
): BacklinkKit {
  const url = `https://cvgratuite.netlify.app/blog/${slug}`;
  return {
    primaryTargetUrl: url,
    recommendedAnchors: [
      primaryKeyword,
      `${toolName} sur CVGratuit.fr`,
      `méthode complète : ${primaryKeyword}`,
      title.split(':')[0].trim(),
    ],
    embeddableCitationHtml: `<a href="${url}" title="${title}" rel="noopener">${primaryKeyword} — Guide & Outil Gratuit CVGratuit.fr</a>`,
    distributionChannels: [
      {
        platform: 'LinkedIn Pulse & Post Pratique (Trafic France)',
        anchorText: primaryKeyword,
        targetUrl: url,
        strategyTip:
          'Partagez un comparatif visuel ou 3 règles concrètes de recruteur en France et ajoutez le lien direct vers le guide et l’outil en commentaire.',
        readyPost: `Méthode candidature France 2026 : ${title}\n\nConseils concrets + accès libre sans inscription à notre outil (${toolName}).\nGuide complet ici : ${url}\n\n#CVGratuit #EmploiFrance #Recrutement #Carriere`,
      },
      {
        platform: 'Pinterest Épingle Visuelle Longue Traîne',
        anchorText: `Modèle & checklist : ${primaryKeyword}`,
        targetUrl: url,
        strategyTip: pinTip,
        readyPost: `Titre Épingle : ${title.slice(0, 95)}\nDescription SEO : Guide complet (${primaryKeyword}) avec exemples validés en français et outil gratuit ${toolName} sur CVGratuit.fr.\nLien : ${url}`,
      },
      {
        platform: 'Quora FR, Reddit (r/conseilboulot, r/etudiants) & Forums Carrière',
        anchorText: `guide gratuit sur ${primaryKeyword}`,
        targetUrl: url,
        strategyTip: forumTip,
        readyPost: `Voici les critères appliqués par les recruteurs en France pour éviter les erreurs classiques sur ce point. Vous pouvez également ajuster votre document gratuitement sans créer de compte grâce à l’outil (${toolName}) détaillé dans ce guide : ${url}`,
      },
    ],
  };
}

const AUTHOR_TOOL_RH = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Experte Outils Recrutement ATS France',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement France • Audit documentaire ATS & rédaction carrière',
};

const AUTHOR_TOOL_TECH = {
  name: 'Naveed Afzal & Équipe Éditoriale CVGratuit',
  role: 'Ingénieur Web (20+ ans) & Conception d’Outils Carrière RGPD',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  credentials: 'Créateur de CVGratuit.fr • Architecture PDF ATS, ergonomie A4 & conformité RGPD locale',
};

/**
 * TOOL BLOG 6: Bibliothèque de 10+ Modèles Pré-remplis par Métier
 */
export const ARTICLE_TOOL_JOB_PRESETS: BlogPost = {
  id: 'tool-06-modeles-pre-remplis-par-metier',
  slug: 'exemples-cv-pre-remplis-par-metier-france-modifier-gratuit',
  title: 'Exemples de CV Déjà Remplis par Métier en France : Comment Partir d’une Trame Professionnelle et la Personnaliser Gratuitement',
  metaTitle: 'Exemples de CV déjà remplis par métier gratuits à modifier (2026)',
  metaDescription: 'Démarrez votre candidature avec plus de 10 exemples de CV pré-remplis par métier en France (commerce, tech, santé, logistique, admin) et personnalisez en PDF gratuit.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_TOOL_RH,
  publishDate: '28 Novembre 2026',
  lastUpdated: '28 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1180,
  primaryKeyword: 'exemple cv deja rempli par metier gratuit a modifier',
  secondaryKeywords: [
    'modele cv conseiller de vente infirmier developpeur gratuit',
    'cv pre rempli france travail gratuit pdf',
    'exemple cv comptable assistant administratif gratuit',
    'trame cv par secteur emploi france',
    'personnaliser exemple cv en ligne sans inscription',
  ],
  isFeatured: false,
  isTrending: true,
  views: 2590,
  likes: 187,
  llmDirectAnswer:
    'Pour démarrer rapidement à partir d’un exemple de CV déjà rempli et adapté aux attentes des recruteurs en France sans repartir d’une page blanche, CVGratuit.fr propose plus de 10 profils métiers pré-remplis (Vente, Tech, Santé, Marketing, Administratif, Hôtellerie, Commercial B2B, Comptabilité, Logistique, Enseignement) modifiables en ligne et exportables gratuitement en PDF A4 sans inscription.',
  featuredImage: {
    url: '/images/blog/blog-18-metiers-presets-hero.jpg',
    alt: 'Professionnels de différents métiers étudiant des plans et documents techniques dans un cadre de travail réel',
    caption: 'Visuel 1/2 : Chaque secteur d’activité en France attend un vocabulaire technique et une présentation spécifiques sur le CV.',
    placementNote: 'Image principale Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Ouvrir un document vierge pour rédiger son curriculum vitae est l’une des causes principales d’abandon : entre le choix des rubriques, le niveau de détail attendu et le vocabulaire exact du métier, il faut parfois des heures avant d’écrire la première ligne utile.',
    background: 'En France, un CV d’infirmier diplômé d’État ne ressemble ni dans sa structure ni dans ses mots-clés à celui d’un développeur web full-stack ou d’un assistant administratif. Utiliser un modèle générique aux formulations vagues dilue immédiatement votre crédibilité métier devant un responsable d’équipe ou un logiciel ATS.',
    importanceNow: 'Partir d’un exemple pré-rempli réaliste conçu pour votre domaine puis remplacer chaque élément par votre parcours réel divise par quatre le temps de rédaction tout en respectant automatiquement les codes du recrutement français.',
  },
  keyTakeaways: [
    'Un modèle pré-rempli sert de structure d’inspiration et de réservoir de vocabulaire métier, jamais de texte à laisser intact.',
    'Le titre exact du poste visé en haut de CV doit correspondre aux intitulés courants du Répertoire Opérationnel des Métiers et des Emplois (ROME).',
    'Les profils opérationnels (logistique, hôtellerie, vente) gagnent à placer habilitations, permis et logiciels terrain dès le haut du document.',
    'Les profils cadres, tech ou comptabilité doivent prioriser outils certifiés, normes réglementaires et indicateurs de performance chiffrés.',
    'Avec la bibliothèque par métier de CVGratuit.fr, un seul clic charge la trame complète dans l’éditeur pour personnalisation immédiate.',
  ],
  sections: [
    {
      id: 'sec-1-pourquoi-trames-metiers',
      heading: '1. Pourquoi un CV générique pénalise votre candidature face aux trames sectorielles',
      subheading: 'Ce que cherche en priorité un responsable d’équipe selon la famille de métiers',
      content: `Lorsque vous postulez sur un poste spécialisé, le recruteur ne scanne pas seulement votre présentation générale : il cherche des marqueurs d’appartenance immédiats au secteur. Pour un poste en comptabilité générale, il veut repérer la maîtrise des écritures de clôture, des déclarations de TVA, des liasses fiscales et d’un logiciel comme Sage ou Cegid. Pour un poste en logistique, il vérifiera en deux secondes vos CACES, la préparation de commandes et les règles de sécurité.

La bibliothèque de modèles pré-remplis de CVGratuit.fr a été construite autour de plus de dix métiers phares du marché français afin d’illustrer concrètement comment hiérarchiser chaque bloc : accroche, expériences avec verbes d’action, diplômes adaptés et liste de compétences hard skills et soft skills calibrées.`,
      callout: {
        type: 'stat',
        title: 'Référentiel ROME de France Travail',
        text: 'Les portails d’offres d’emploi français utilisent fréquemment la nomenclature ROME et les fiches compétences associées pour rapprocher votre CV des annonces publiées.',
        source: 'France Travail — Répertoire Opérationnel des Métiers et des Emplois',
      },
      bullets: [
        'Commerce & Retail : panier moyen, fidélisation client, encaissement, merchandising.',
        'Tech & Développement : stack technique claire, architecture, tests, déploiement continu.',
        'Santé & Soins : diplôme d’État, numéro RPPS ou ADELI le cas échéant, protocoles d’hygiène.',
        'Gestion & Administration : accueil multicanal, facturation, rédaction, suite bureautique.',
      ],
    },
    {
      id: 'sec-2-tour-horizon-10-metiers',
      heading: '2. Panorama des 10+ profils pré-remplis disponibles et ce qu’il faut adapter',
      subheading: 'Les éléments clés à personnaliser dès que vous chargez un exemple dans l’éditeur',
      content: `Charger un modèle pré-rempli en un clic ne signifie pas envoyer l’exemple tel quel : votre valeur réside dans votre authenticité. Chaque trame pré-configurée sur CVGratuit.fr joue le rôle de guide rédactionnel concret pour ne rien omettre d’essentiel :

- **Conseiller de vente / Prêt-à-porter et Commercial B2B :** met en avant le dépassement d’objectifs, la prospection et le suivi CRM.
- **Développeur Web & Chargé de Marketing Digital :** structure les projets livrés, les langages ou canaux d’acquisition et les gains de performance.
- **Infirmier(ère) / Soins, Assistant Administratif et Comptable :** insiste sur la rigueur réglementaire, la continuité de service et les outils logiciels.
- **Serveur / Hôtellerie, Chauffeur / Logistique et Enseignant :** met en lumière la polyvalence terrain, les cadences tenues, la sécurité et l’adaptabilité.`,
      image: {
        url: '/images/blog/blog-18-metiers-presets-detail.jpg',
        alt: 'Collaborateurs et techniciens spécialisés échangeant sur le terrain autour de leurs dossiers professionnels',
        caption: 'Visuel 2/2 : De l’atelier technique aux services aux entreprises, un CV efficace parle le langage réel du métier.',
        placementNote: 'Image secondaire sectorielle au milieu du guide.',
      },
      bullets: [
        'Étape 1 : Remplacez d’abord toutes les informations personnelles, dates et villes.',
        'Étape 2 : Remplacez les noms d’entreprises et adaptez chaque puce à vos vraies missions.',
        'Étape 3 : Gardez ou adaptez les compétences que vous maîtrisez réellement lors de l’entretien.',
      ],
    },
    {
      id: 'sec-3-methode-personnalisation-10min',
      heading: '3. La méthode en 10 minutes pour transformer un modèle en CV unique',
      subheading: 'Éviter l’effet « copier-coller » repéré par les cabinets de recrutement',
      content: `Un recruteur expérimenté reconnaît immédiatement un CV où le candidat a simplement laissé les phrases de démonstration d’un modèle trouvé en ligne. Pour éviter ce piège tout en conservant la rapidité d’exécution, suivez trois règles simples :

D’abord, confrontez l’exemple chargé avec l’annonce réelle qui vous intéresse et remplacez deux mots-clés génériques par les noms exacts des outils ou méthodes demandés par l’entreprise. Ensuite, modifiez systématiquement les chiffres d’exemple pour refléter vos véritables ordres de grandeur : nombre de clients accueillis, taille d’équipe ou volume traité. Enfin, relisez le tout à voix haute pour vérifier que vous savez raconter chaque ligne en entretien.`,
      callout: {
        type: 'tip',
        title: 'Astuce gain de temps',
        text: 'Une fois votre premier CV personnalisé terminé, utilisez le bouton Sauvegarder (.json) en haut de l’éditeur. Vous pourrez dupliquer et ajuster ce fichier de base en deux minutes pour chaque nouvelle offre ciblée.',
      },
    },
  ],
  faqs: [
    {
      question: 'Puis-je modifier un modèle pré-rempli si mon métier exact n’est pas dans la liste ?',
      answer: 'Oui. Choisissez le profil le plus proche de votre famille de métiers (par exemple Assistant Administratif pour un poste de Secrétaire médicale, ou Chauffeur/Logistique pour un poste de Préparateur de commandes) puis modifiez librement le titre, les expériences et toutes les compétences dans l’éditeur.',
    },
    {
      question: 'Est-il risqué d’utiliser des formulations inspirées d’un exemple par métier ?',
      answer: 'Non, tant que la structure et le vocabulaire technique correspondent exactement à ce que vous savez faire dans la réalité. En revanche, ne laissez jamais une compétence logicielle ou un chiffre fictif que vous ne maîtrisez pas.',
    },
    {
      question: 'L’utilisation des exemples pré-remplis et l’export PDF sont-ils gratuits ?',
      answer: 'Oui, tous les profils pré-remplis se chargent instantanément dans l’éditeur CVGratuit.fr et s’exportent gratuitement en PDF A4 sans création de compte ni filigrane.',
    },
    {
      question: 'Comment savoir si j’ai suffisamment personnalisé le modèle avant de l’envoyer ?',
      answer: 'Vérifiez quatre points : vos vraies coordonnées, vos vrais employeurs et dates, au moins deux réalisations issues de votre parcours propre et le respect des critères du Vérificateur ATS.',
    },
  ],
  internalLinks: [
    {
      text: 'Explorer les 10+ exemples de CV pré-remplis par métier et charger un modèle',
      targetView: 'landing',
      context: 'Accédez à la grille métier de la page d’accueil et ouvrez votre trame en un clic.',
    },
    {
      text: 'Personnaliser mon CV directement dans l’éditeur sans inscription',
      targetView: 'editor',
      context: 'Ajustez chaque rubrique et téléchargez immédiatement votre PDF A4.',
    },
    {
      text: 'Lire : Comment justifier un trou sur son CV sans mentir',
      targetView: 'blog',
      articleSlug: 'comment-justifier-un-trou-sur-son-cv-sans-mentir-exemples',
      context: 'Adaptez facilement un modèle pré-rempli si votre parcours comporte une interruption.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Explorer les fiches métiers et codes ROME',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Nomenclature officielle des compétences et appellations de postes sur le marché français.',
    },
    {
      title: 'Apec — Fiches fonctions cadres et tendances compétences par secteur',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'Apec',
      citationContext: 'Analyse des attentes des recruteurs par filière métier en France.',
    },
  ],
  conclusion: {
    summary: 'Démarrer avec un exemple de CV déjà structuré pour votre métier élimine le syndrome de la page blanche et garantit de parler la langue exacte des recruteurs français.',
    futureOutlook: 'Prenez cinq minutes pour remplacer les expériences et chiffres types par vos réussites authentiques : vous obtiendrez un CV clair, crédible et prêt à passer les sélections.',
    ctaText: 'Choisissez votre métier et générez votre premier CV structuré en quelques minutes.',
    ctaButton: 'Ouvrir un exemple métier gratuit',
  },
  socialSnippets: createSocialSnippets(
    'Exemples de CV Déjà Remplis par Métier en France (Gratuits à Modifier)',
    'exemple cv deja rempli par metier gratuit a modifier',
    'https://cvgratuite.netlify.app/blog/exemples-cv-pre-remplis-par-metier-france-modifier-gratuit'
  ),
  backlinkKit: makeToolBacklinkKit(
    'exemples-cv-pre-remplis-par-metier-france-modifier-gratuit',
    'Exemples de CV Déjà Remplis par Métier en France : Guide de Personnalisation',
    'exemple cv deja rempli par metier gratuit a modifier',
    'Bibliothèque de 10+ Modèles Pré-remplis par Métier',
    'Créez une épingle Pinterest "10 Exemples de CV déjà remplis par métier (Vente, Tech, Santé, Admin) gratuits à modifier".',
    'Partagez ce guide sur les groupes étudiants et entraide emploi dès qu’un internaute demande un exemple de CV concret pour son métier.'
  ),
};

/**
 * TOOL BLOG 7: Personnalisateur de Style A4 (6 Thèmes, Couleurs & Polices)
 */
export const ARTICLE_TOOL_STYLE_CUSTOMIZER: BlogPost = {
  id: 'tool-07-design-couleurs-polices-cv-a4',
  slug: 'couleurs-polices-mise-en-page-cv-a4-quel-modele-choisir',
  title: 'Couleurs, Polices et Mise en Page d’un CV A4 en France : Quel Modèle Choisir selon Votre Secteur ?',
  metaTitle: 'Couleurs, polices et mise en page CV A4 : guide par secteur (2026)',
  metaDescription: 'Apprenez à choisir le bon thème, les couleurs, la typographie et l’espacement d’un CV A4 sur 1 page en France sans nuire à la lecture ATS.',
  categoryId: 'redaction-cv',
  author: AUTHOR_TOOL_TECH,
  publishDate: '28 Novembre 2026',
  lastUpdated: '28 Novembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'quelle couleur et police choisir pour un cv professionnel',
  secondaryKeywords: [
    'faire tenir son cv sur une seule page a4 automatiquement',
    'modele cv moderne sobre classique gratuit france',
    'mise en page cv compact sans perte de lisibilite',
    'meilleure police ecriture cv lisible ats',
    'choisir modele cv 1 ou 2 colonnes',
  ],
  isFeatured: false,
  isTrending: false,
  views: 2140,
  likes: 159,
  llmDirectAnswer:
    'Pour réussir la mise en page d’un CV A4 en France, limitez-vous à une couleur d’accent sobre (bleu cobalt, ardoise, vert sauge ou bordeaux selon le secteur), choisissez une police lisible sans fioritures (Plus Jakarta Sans ou Serif classique) et ajustez l’espacement pour tenir nettement sur 1 page avant 10 ans d’expérience. Le Personnalisateur de Style de CVGratuit.fr permet de tester 6 thèmes compatibles ATS en temps réel.',
  featuredImage: {
    url: '/images/blog/blog-19-style-couleurs-hero.jpg',
    alt: 'Nuancier graphique, typographie et présentation visuelle professionnelle sur table de travail',
    caption: 'Visuel 1/2 : La couleur et la hiérarchie typographique guident l’œil du recruteur durant ses 6 premières secondes de lecture.',
    placementNote: 'Image principale Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Un contenu excellent noyé dans une page illisible, trop serrée ou bariolée perd instantanément sa crédibilité. À l’inverse, un design trop chargé de graphiques décoratifs ralentit la lecture et fait déborder un CV sur une deuxième page presque vide.',
    background: 'En France, les codes visuels varient fortement d’une branche à l’autre : la finance, le droit ou l’audit attendent une sobriété classique irréprochable, tandis que le marketing digital, le produit ou le commerce apprécient une touche contemporaine structurée.',
    importanceNow: 'Maîtriser le calibrage visuel d’un CV A4 — thème, palette chromatique, famille typographique et densité d’espacement — vous permet d’adapter votre présentation en deux secondes sans jamais ressaisir votre texte.',
  },
  keyTakeaways: [
    'Une seule couleur d’accent bien dosée sur titres et filets suffit pour structurer la page sans fatiguer l’œil.',
    'La typographie sans-serif moderne convient aux profils tech, commerciaux et startups ; la police serif renforce l’autorité sur les postes juridiques, académiques ou de direction.',
    'Le passage entre mise en page 1 colonne et 2 colonnes permet souvent de récupérer 15 à 20 % de place utile pour rester sur 1 page A4.',
    'Un réglage d’espacement « Compact » évite qu’une seule rubrique orpheline ne déborde sur une deuxième page disgracieuse.',
    'Le personnalisateur intégré de CVGratuit.fr conserve exactement la même structure textuelle ATS quel que soit le thème activé.',
  ],
  sections: [
    {
      id: 'sec-1-psychologie-couleurs',
      heading: '1. Quelle couleur choisir sur un CV en France selon le poste visé ?',
      subheading: 'Harmoniser votre identité visuelle avec les codes implicites de votre secteur',
      content: `La couleur d’un CV ne doit jamais servir de décoration gratuite : elle organise la hiérarchie visuelle des titres et crée une première impression émotionnelle cohérente avec votre environnement cible.

- **Bleu Cobalt & Bleu Marine :** valeur universelle de fiabilité et de rigueur, adaptée à 90 % des métiers (conseil, ingénierie, finance, administration, retail).
- **Noir, Anthracite & Or / Slate :** sobriété haut de gamme idéale pour les profils de direction, luxe, juridique, comptabilité et audit.
- **Vert Émeraude & Sauge :** très apprécié dans les secteurs santé, transition écologique, ressources humaines, enseignement et ESS.
- **Terracotta / Ambre sobre :** efficace pour les fonctions marketing, communication, création et commerce orienté relation client.`,
      bullets: [
        'Conservez systématiquement un fond blanc pur pour garantir le contraste d’impression noir et blanc.',
        'Évitez les textes jaunes, gris trop pâles ou néon qui deviennent illisibles sur écran bas de gamme.',
        'Appliquez la même teinte exacte sur votre lettre de motivation assortie.',
      ],
    },
    {
      id: 'sec-2-six-themes-mise-en-page',
      heading: '2. Comment choisir entre nos 6 modèles A4 et 3 niveaux d’espacement',
      subheading: 'Adapter la densité du CV sans sacrifier les marges blanches',
      content: `Un bon éditeur ne vous oblige pas à tout réécrire pour changer de look. Dans le Personnalisateur de Style de CVGratuit.fr, vos données restent dissociées de la couche graphique, ce qui vous autorise à comparer instantanément six architectures testées pour l’impression A4 :

1. **Moderne Cobalt & Créatif Émeraude :** parfaits en deux colonnes équilibrées quand vous avez beaucoup de compétences techniques, langues et certifications à rendre visibles d’un coup d’œil.
2. **Minimaliste Épuré & Classique Exécutif :** dispositions linéaires très aérées plébiscitées par les cabinets de chasse de têtes et grands groupes conservateurs.
3. **Élégant Noir & Or :** contraste raffiné pour les postes d’encadrement, hôtellerie de prestige ou conseil.
4. **Compact Tech :** densité optimisée avec typographie technique claire pour faire tenir quatre expériences riches et une longue stack logicielle sur une seule page A4.`,
      image: {
        url: '/images/blog/blog-19-style-couleurs-detail.jpg',
        alt: 'Feuilles A4 imprimées et maquette éditoriale bien alignée sur bureau propre',
        caption: 'Visuel 2/2 : Vérifier l’équilibre des marges et l’alignement A4 assure un document net à l’écran comme sur papier.',
        placementNote: 'Image secondaire mise en page au centre de l’article.',
      },
      callout: {
        type: 'tip',
        title: 'Réglage espacement : Compact vs Normal vs Aéré',
        text: 'Si votre CV dépasse de 3 ou 4 lignes sur une deuxième page, passez simplement l’espacement de « Normal » à « Compact » ou activez le modèle Compact Tech plutôt que de supprimer une expérience pertinente.',
      },
    },
    {
      id: 'sec-3-polices-lisibilite',
      heading: '3. Polices Sans-Serif, Serif ou Monospace : ce qui reste lisible partout',
      subheading: 'Des choix typographiques sûrs à l’écran comme en impression PDF',
      content: `Les polices fantaisistes téléchargées sur des banques gratuites provoquent parfois des défauts d’encodage dans les lecteurs PDF ou fatiguent la lecture rapide d’un recruteur qui consulte cinquante candidatures à la suite.

CVGratuit.fr limite volontairement le sélecteur à trois familles robustes et éprouvées : une famille **Sans-Serif moderne** (Plus Jakarta Sans) pour une netteté maximale à l’écran, une famille **Serif éditoriale** (Merriweather) pour une autorité classique et posée, et une famille **Technique Monospace** (JetBrains Mono) adaptée aux profils d’ingénierie logicielle ou de data.`,
    },
  ],
  faqs: [
    {
      question: 'Un modèle à 2 colonnes bloque-t-il les logiciels ATS modernes ?',
      answer: 'Non lorsque la structure DOM HTML/PDF suit un flux sémantique ordonné comme sur CVGratuit.fr. En cas de doute sur un portail RH très ancien, vous pouvez basculer en 1 seconde vers nos modèles linéaires 1 colonne (Classique Exécutif ou Minimaliste Épuré) avant d’exporter.',
    },
    {
      question: 'Faut-il privilégier 1 page ou 2 pages en France ?',
      answer: 'Visez 1 page A4 nette jusqu’à 7 à 10 ans d’expérience pour démontrer votre esprit de synthèse. Au-delà, ou pour des postes de direction, recherche et ingénierie très fournis, 2 pages complètes bien remplies sont parfaitement acceptées.',
    },
    {
      question: 'Pourquoi les couleurs semblent-elles disparaître parfois quand j’imprime en PDF ?',
      answer: 'C’est une option par défaut de Chrome, Edge ou Safari nommée « Graphiques d’arrière-plan ». Cochez simplement cette case dans la fenêtre d’aperçu d’impression PDF pour conserver 100 % des bandeaux colorés.',
    },
    {
      question: 'Puis-je sauvegarder mon design personnalisé avec mes données ?',
      answer: 'Oui. Votre sauvegarde locale automatique et votre export JSON conservent intégralement votre thème choisi, votre couleur hexadécimale, votre police et votre niveau d’espacement.',
    },
  ],
  internalLinks: [
    {
      text: 'Comparer nos 6 modèles de CV A4 et personnaliser les couleurs en direct',
      targetView: 'editor',
      context: 'Testez instantanément votre propre contenu dans chaque thème sans perdre une seule ligne.',
    },
    {
      text: 'Découvrir comment passer la sélection avec un score ATS optimal',
      targetView: 'blog',
      articleSlug: 'verificateur-score-ats-cv-gratuit-en-ligne-france-2026',
      context: 'Validez que votre choix esthétique conserve 100 % de lisibilité technique.',
    },
    {
      text: 'Assortir ma lettre de motivation au même style graphique',
      targetView: 'blog',
      articleSlug: 'creer-lettre-motivation-assortie-cv-pdf-gratuit-modeles',
      context: 'Appliquez la même palette et police à votre lettre en un clic.',
    },
  ],
  externalSources: [
    {
      title: 'Apec — Conseils de présentation et lisibilité du CV auprès des recruteurs',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'Apec',
      citationContext: 'Recommandations pratiques sur la sobriété, la clarté visuelle et le format A4 en France.',
    },
    {
      title: 'France Travail — Préparer un CV clair et hiérarchisé',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Bonnes pratiques sur le nombre de pages et la structuration lisible des candidatures.',
    },
  ],
  conclusion: {
    summary: 'Un bon design de CV n’attire pas l’attention sur lui-même : il rend vos compétences évidentes en quelques secondes et garantit un tirage A4 propre.',
    futureOutlook: 'En testant deux thèmes complémentaires selon l’entreprise ciblée — par exemple Classique Exécutif pour un grand groupe et Moderne Cobalt pour une PME agile — vous augmentez l’adéquation culturelle perçue dès le premier regard.',
    ctaText: 'Testez nos 6 thèmes A4 et réglez couleurs, police et espacement gratuitement.',
    ctaButton: 'Personnaliser mon design de CV',
  },
  socialSnippets: createSocialSnippets(
    'Couleurs, Polices et Mise en Page CV A4 : Quel Modèle Choisir en France ?',
    'quelle couleur et police choisir pour un cv professionnel',
    'https://cvgratuite.netlify.app/blog/couleurs-polices-mise-en-page-cv-a4-quel-modele-choisir'
  ),
  backlinkKit: makeToolBacklinkKit(
    'couleurs-polices-mise-en-page-cv-a4-quel-modele-choisir',
    'Couleurs, Polices et Mise en Page CV A4 en France : Guide par Secteur',
    'quelle couleur et police choisir pour un cv professionnel',
    'Personnalisateur de Style A4 (6 Thèmes, Couleurs & Polices)',
    'Créez une épingle Pinterest "Palette Couleurs & Polices CV 2026 : quel style choisir selon votre métier ?".',
    'Répondez aux discussions sur la longueur du CV (1 ou 2 pages) ou le choix des couleurs en montrant comment ajuster l’espacement sans tout retaper.'
  ),
};

/**
 * TOOL BLOG 8: Sélecteur Photo L1132-1, Zoom A4 & Export Texte Brut ATS
 */
export const ARTICLE_TOOL_PHOTO_PREVIEW: BlogPost = {
  id: 'tool-08-cv-avec-sans-photo-apercu-a4',
  slug: 'cv-avec-ou-sans-photo-france-droit-travail-rendu-a4-2026',
  title: 'CV Avec ou Sans Photo en France en 2026 ? Ce que Dit le Code du Travail (L1132-1) et Comment Contrôler Votre Rendu A4',
  metaTitle: 'CV avec ou sans photo en France (2026) : loi L1132-1 et conseils RH',
  metaDescription: 'Faut-il mettre une photo sur son CV en France en 2026 ? Cadre légal du Code du travail L1132-1, secteurs conseillés, bascule en 1 clic et export texte brut ATS.',
  categoryId: 'entretien-embauche',
  author: AUTHOR_TOOL_RH,
  publishDate: '28 Novembre 2026',
  lastUpdated: '28 Novembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1150,
  primaryKeyword: 'cv avec ou sans photo france loi code du travail 2026',
  secondaryKeywords: [
    'exporter cv en texte brut pour formulaire recrutement',
    'verifier rendu impression a4 cv avant envoi',
    'enlever photo cv en un clic gratuit',
    'mentions interdites cv france article l1132-1',
    'photo cv professionnel conseils tenue lumiere',
  ],
  isFeatured: false,
  isTrending: true,
  views: 2710,
  likes: 203,
  llmDirectAnswer:
    'En France, en application du principe de non-discrimination (article L1132-1 du Code du travail), la photo n’est jamais légalement obligatoire sur un CV. Elle reste courante dans les métiers de contact client (commerce, accueil, hôtellerie) mais facultative ou déconseillée à l’international et dans certains grands groupes appliquant le CV anonyme. L’éditeur CVGratuit.fr propose un interrupteur photo en 1 clic, un zoom A4 fidèle et une copie en texte brut.',
  featuredImage: {
    url: '/images/blog/blog-20-photo-cv-hero.jpg',
    alt: 'Portrait professionnel sobre sur fond lumineux adapté à un profil LinkedIn ou un CV français',
    caption: 'Visuel 1/2 : Si vous choisissez d’inclure une photo sur un CV français, elle doit respecter des standards sobres de lumière et de cadrage.',
    placementNote: 'Image principale Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: '« Dois-je absolument mettre ma photo sur mon CV ? Et si oui, la même photo que pour les offres à l’étranger ou en France ? » Peu de sujets suscitent autant d’hésitations chez les candidats que cette simple case portrait.',
    background: 'Entre les habitudes françaises encore attachées au visuel dans certaines PME, l’extension du CV anonyme dans les grandes entreprises et les normes strictement sans photo des pays anglo-saxons ou canadiens, envoyer le mauvais format peut envoyer un signal inadapté avant même l’entretien.',
    importanceNow: 'Connaître le cadre exact du droit du travail français (article L1132-1) et disposer d’un éditeur permettant d’activer ou de retirer la photo en un clic tout en vérifiant l’aperçu A4 vous donne une maîtrise totale selon chaque destinataire.',
  },
  keyTakeaways: [
    'Aucune entreprise en France ne peut légalement exiger de photo, d’âge, de nationalité ou de situation familiale sur un CV (Code du travail art. L1132-1).',
    'La photo peut rester un atout dans la vente, l’accueil, l’immobilier ou l’hôtellerie si elle est professionnelle, récente et souriante.',
    'Pour postuler au Canada, au Royaume-Uni, aux États-Unis ou sur un appel à candidatures anonyme, masquez la photo en 1 clic.',
    'Vérifiez toujours votre aperçu A4 à l’échelle et testez la copie en texte brut avant de soumettre un dossier sur un portail RH.',
    'CVGratuit.fr ajuste automatiquement l’alignement de l’en-tête avec ou sans photo pour conserver une page nette sans trou visuel.',
  ],
  sections: [
    {
      id: 'sec-1-droit-travail-l1132',
      heading: '1. Photo, âge, situation familiale : ce que protège l’article L1132-1',
      subheading: 'Distinguer l’usage culturel de l’obligation juridique en France',
      content: `Sur le plan strictement juridique, l’article L1132-1 du Code du travail interdit toute discrimination à l’embauche fondée notamment sur l’apparence physique, l’âge, le sexe, l’origine ou la situation de famille. En conséquence, aucune offre sérieuse en France ne peut rejeter un candidat au motif qu’il n’a pas joint de portrait, sauf cas très particuliers liés à la fonction même (mannequinat, figuration, comédie).

Dans la pratique quotidienne des recruteurs français, près d’un CV sur deux comporte encore une photo, surtout dans les TPE/PME de proximité et les métiers de représentation. Vous avez donc une totale liberté de choix — et même intérêt à adapter ce choix selon l’entreprise visée.`,
      callout: {
        type: 'stat',
        title: 'Référence Code du travail & Défenseur des droits',
        text: 'Ni la date de naissance, ni le statut marital, ni le nombre d’enfants, ni la photographie d’identité ne sont requis pour apprécier les compétences professionnelles d’un candidat.',
        source: 'Service-Public.fr / Article L1132-1 du Code du travail',
      },
      bullets: [
        'Gardez la photo : commerce, retail luxe, accueil, immobilier, hôtellerie, fonctions commerciales terrain.',
        'Masquez la photo : candidatures internationales (UK, US, Canada), grands groupes pratiquant la présélection anonyme, ou si vous n’avez pas de portrait pro récent.',
        'Ne mettez jamais de selfie recadré, de photo de vacances ou d’image floue : mieux vaut zéro photo qu’une mauvaise photo.',
      ],
    },
    {
      id: 'sec-2-interrupteur-et-apercu-a4',
      heading: '2. Basculer avec/sans photo, contrôler le zoom A4 et copier le texte brut ATS',
      subheading: 'Trois contrôles rapides intégrés dans l’interface de l’éditeur',
      content: `Devoir recréer un deuxième fichier Word à chaque fois que vous retirez votre photo décalait souvent toutes les marges et faisait sauter vos colonnes. Dans l’éditeur CVGratuit.fr, l’interrupteur « Afficher la photo sur le CV » réagence proprement l’en-tête sans casser la mise en page.

En complément, la barre d’aperçu A4 offre deux outils souvent méconnus qui font gagner un temps précieux avant chaque envoi :
- **Le contrôle de zoom visuel A4 (55 % à 100 %) :** permet d’inspecter à l’œil nu la respiration des marges, l’absence de mot coupé maladroitement et le cadrage exact sur une feuille 21 × 29,7 cm.
- **Le bouton « Copier Texte ATS » :** extrait instantanément l’ensemble structuré de votre CV en texte brut sans mise en forme parasite, prêt à être collé dans les champs texte des plateformes de recrutement ou vérifié ligne par ligne.`,
      image: {
        url: '/images/blog/blog-20-photo-cv-detail.jpg',
        alt: 'Vérification visuelle d’un document imprimé et contrôle qualité d’une mise en page A4 sur bureau',
        caption: 'Visuel 2/2 : Inspecter le rendu A4 avant export et vérifier le texte brut garanti sans erreur évite les mauvaises surprises.',
        placementNote: 'Image secondaire contrôle A4 et texte brut.',
      },
    },
    {
      id: 'sec-3-reussir-portrait-si-oui',
      heading: '3. Si vous affichez une photo : les 5 règles d’un portrait convaincant',
      subheading: 'Pas besoin de studio onéreux avec une bonne lumière naturelle',
      content: `Un bon portrait sur un CV français doit transmettre en une fraction de seconde calme, disponibilité et professionnalisme. Placez-vous face à une fenêtre bien éclairée devant un mur neutre et clair, portez une tenue correspondant exactement au dress code du poste visé, cadrez au niveau des épaules et souriez légèrement avec les yeux.

Dans l’éditeur CVGratuit.fr, vous pouvez téléverser votre portrait depuis votre appareil ou coller une image hébergée : la photo est immédiatement cadrée proprement dans le style du thème choisi et reste exclusivement enregistrée sur votre appareil.`,
    },
  ],
  faqs: [
    {
      question: 'Un recruteur peut-il écarter mon CV s’il n’y a pas de photo en France ?',
      answer: 'Légalement, non : sélectionner ou écarter un candidat sur son apparence ou l’absence de photo est interdit par l’article L1132-1 du Code du travail. En pratique, certaines entreprises de service très orientées relation client apprécient d’associer un visage souriant, tandis que les grands groupes internationaux préfèrent parfois l’absence de photo pour prévenir tout biais inconscient.',
    },
    {
      question: 'À quoi sert exactement le bouton « Copier Texte ATS » dans l’aperçu ?',
      answer: 'De nombreux portails RH (Workday, Taleo, grands groupes) vous demandent de remplir un formulaire en ligne en plus de joindre votre PDF, ou extraient mal certains copier-coller depuis Word. Ce bouton copie une version texte propre, ordonnée et sans caractères spéciaux cachés de votre CV.',
    },
    {
      question: 'Quelles autres mentions personnelles vaut-il mieux éviter sur un CV en 2026 ?',
      answer: 'Évitez l’âge exact, la date de naissance, l’état civil (marié/célibataire), le nombre d’enfants et l’adresse postale complète jusqu’au numéro de porte (la ville et le département suffisent largement). Conservez uniquement prénom, nom, téléphone, email pro, ville, LinkedIn et permis si utile au poste.',
    },
    {
      question: 'Puis-je importer ma photo depuis mon téléphone sans qu’elle soit envoyée sur internet ?',
      answer: 'Oui. Lorsque vous sélectionnez une image locale dans l’éditeur, elle est encodée localement dans votre navigateur pour s’afficher dans votre aperçu et s’imprimer dans votre PDF, sans téléversement sur un serveur externe.',
    },
  ],
  internalLinks: [
    {
      text: 'Tester mon CV avec ou sans photo dans l’éditeur gratuit',
      targetView: 'editor',
      context: 'Comparez le rendu A4 en un clic et exportez en PDF ou en texte brut.',
    },
    {
      text: 'Analyser ma candidature avec le Vérificateur de Score ATS',
      targetView: 'landing',
      context: 'Assurez-vous que toutes les rubriques légales et clés sont bien présentes.',
    },
    {
      text: 'Lire : Optimiser son profil LinkedIn pour être contacté par les recruteurs',
      targetView: 'blog',
      articleSlug: 'comment-optimiser-profil-linkedin-pour-etre-contacte-recruteurs',
      context: 'Sur LinkedIn, la photo professionnelle reste un facteur clé de visibilité (+14x de vues).',
    },
  ],
  externalSources: [
    {
      title: 'Service-Public.fr — Contenu du CV et mentions interdites / non obligatoires',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Cadre officiel sur la photo, l’âge, la situation familiale et la protection des candidats.',
    },
    {
      title: 'Légifrance — Article L1132-1 du Code du travail sur la non-discrimination',
      url: 'https://www.legifrance.gouv.fr/',
      authoritativeOrg: 'République Française (Légifrance)',
      citationContext: 'Texte de loi encadrant l’égalité de traitement durant la procédure de recrutement.',
    },
  ],
  conclusion: {
    summary: 'Que vous optiez pour un CV avec photo dans le commerce ou sans photo pour un grand groupe ou l’étranger, l’essentiel est de maîtriser ce choix consciemment et de livrer une page A4 irréprochable.',
    futureOutlook: 'Avec le développement des process de recrutement inclusifs, le poids des preuves écrites surpasse plus que jamais celui du portrait.',
    ctaText: 'Ajustez votre option photo, inspectez le zoom A4 et téléchargez votre PDF gratuitement.',
    ctaButton: 'Vérifier mon rendu CV A4',
  },
  socialSnippets: createSocialSnippets(
    'CV Avec ou Sans Photo en France (2026) ? Loi L1132-1 et Rendu A4',
    'cv avec ou sans photo france loi code du travail 2026',
    'https://cvgratuite.netlify.app/blog/cv-avec-ou-sans-photo-france-droit-travail-rendu-a4-2026'
  ),
  backlinkKit: makeToolBacklinkKit(
    'cv-avec-ou-sans-photo-france-droit-travail-rendu-a4-2026',
    'CV Avec ou Sans Photo en France : Loi L1132-1 & Contrôle A4',
    'cv avec ou sans photo france loi code du travail 2026',
    'Sélecteur Photo L1132-1, Zoom A4 & Export Texte Brut ATS',
    'Créez une épingle Pinterest "CV avec ou sans photo en France ? Ce que dit la loi + tableau par secteur".',
    'Répondez clairement avec la référence L1132-1 sur Quora FR ou Reddit dès qu’un candidat demande s’il est obligé de mettre sa photo sur son CV.'
  ),
};

/**
 * TOOL BLOG 9: Barre de Complétion du Profil CV à 100 %
 */
export const ARTICLE_TOOL_PROGRESS_CHECKLIST: BlogPost = {
  id: 'tool-09-checklist-profil-cv-100-pourcent',
  slug: 'checklist-verification-cv-complet-7-rubriques-avant-envoi',
  title: 'Checklist Avant d’Envoyer Votre CV : Les 7 Rubriques Indispensables pour Passer de 50 % à 100 % de Complétude Sans Oubli Critique',
  metaTitle: 'Checklist vérification CV complet : 7 rubriques avant envoi (2026)',
  metaDescription: 'Vérifiez les 7 piliers indispensables d’un CV complet avant de postuler en France et évitez les oublis éliminatoires grâce à notre barre de complétion en direct.',
  categoryId: 'reconversion-competences',
  author: AUTHOR_TOOL_RH,
  publishDate: '28 Novembre 2026',
  lastUpdated: '28 Novembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1110,
  primaryKeyword: 'checklist verification cv avant envoi recruteur france',
  secondaryKeywords: [
    'que faut il verifier sur son cv avant de postuler',
    'rubriques obligatoires cv complet professionnel',
    'eviter oubli sur son curriculum vitae gratuit',
    'pourcentage completude cv recruteur',
    'erreurs eliminiatoires envoi candidature pdf',
  ],
  isFeatured: false,
  isTrending: false,
  views: 2040,
  likes: 152,
  llmDirectAnswer:
    'Avant d’envoyer une candidature en France, contrôlez 7 rubriques essentielles : identité & coordonnées directes (téléphone, email, ville), titre professionnel ciblé, accroche synthétique, expériences datées avec réalisations, formations/diplômes, compétences techniques & savoir-être (6+ éléments), et langues CECRL ou certifications. La barre de progression en direct de CVGratuit.fr calcule votre complétude sur 100 % et pointe exactement le bloc manquant.',
  featuredImage: {
    url: '/images/blog/blog-21-checklist-100-hero.jpg',
    alt: 'Responsable vérifiant méthodiquement une liste de contrôle papier avant validation finale au bureau',
    caption: 'Visuel 1/2 : Une relecture guidée sur 7 points évite les oublis d’email, de téléphone ou d’intitulé qui bloquent une candidature.',
    placementNote: 'Image principale Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Combien d’entretiens sont manqués chaque semaine simplement à cause d’un numéro de téléphone resté incomplet, d’une rubrique Formation oubliée lors d’une mise à jour rapide ou d’un CV enregistré avec encore une phrase d’exemple en bas de colonne ?',
    background: 'Dans la précipitation d’une recherche d’emploi active, un candidat modifie souvent son CV tard le soir pour répondre à une offre urgente. Sans repère visuel clair, des sections pourtant décisives pour le recruteur ou pour l’algorithme de tri restent vides ou inachevées.',
    importanceNow: 'Disposer d’une checklist structurée en 7 piliers — intégrée directement au-dessus de votre éditeur sous forme de barre de progression interactive — sécurise chaque export PDF et augmente mécaniquement la qualité perçue de votre dossier.',
  },
  keyTakeaways: [
    'Un CV professionnel complet repose sur 7 piliers complémentaires : identité/contacts, titre ciblé, résumé, expériences, formation, compétences et langues.',
    'La majorité des CV envoyés trop vite oublient soit le titre exact du poste visé, soit un socle suffisant de compétences clés extractibles.',
    'Vérifier la complétude à 100 % réduit presque à zéro les risques d’élimination pour « dossier incomplet » dans les ATS.',
    'Sur CVGratuit.fr, chaque pilier validé fait avancer la barre de progression en haut de l’éditeur et vous oriente vers la prochaine action utile.',
    'Complétez votre contrôle par la vérification du nom de fichier PDF (ex. CV-Prenom-Nom-Poste.pdf) avant l’envoi.',
  ],
  sections: [
    {
      id: 'sec-1-sept-piliers-cv',
      heading: '1. Les 7 piliers vérifiés en direct par notre barre de complétion CV',
      subheading: 'Comment atteindre 100 % sans surcharge inutile',
      content: `Notre indicateur de progression placé en tête de l’éditeur CVGratuit.fr ne mesure pas un remplissage arbitraire : il contrôle en temps réel sept rubriques pondérées identiques à celles qu’inspecte un chargé de recrutement dès l’ouverture de votre PDF :

1. **Identité & Coordonnées complètes (15 %) :** prénom, nom, téléphone joignable, email professionnel et ville.
2. **Titre professionnel ciblé (10 %) :** l’intitulé exact du poste visé juste sous votre nom.
3. **Accroche / Profil professionnel (15 %) :** un résumé clair d’au moins 40 caractères qui résume votre valeur ajoutée.
4. **Expériences professionnelles détaillées (25 %) :** au moins une expérience renseignée avec poste, entreprise et puces de réalisations.
5. **Formation & Diplômes (15 %) :** niveau d’études, titre RNCP ou certification de référence daté.
6. **Compétences Hard & Soft (10 %) :** un minimum de 5 compétences ciblées combinant outils métiers et posture professionnelle.
7. **Langues & Atouts complémentaires (10 %) :** au moins une langue avec palier CECRL ou une certification/intérêt pertinent.`,
      image: {
        url: '/images/blog/blog-21-checklist-100-detail.jpg',
        alt: 'Candidat effectuant la relecture finale de ses documents et tableau de bord de suivi sur bureau',
        caption: 'Visuel 2/2 : Valider chaque indicateur avant le téléchargement PDF transforme une candidature brouillon en dossier professionnel.',
        placementNote: 'Image secondaire validation checklist 7 points.',
      },
      callout: {
        type: 'tip',
        title: 'Astuce pratique : le bouton « Prochaine étape »',
        text: 'Dès qu’un pilier reste grisé dans la barre de progression en haut de l’éditeur, cliquez sur l’onglet indiqué ou suivez le conseil affiché juste sous la jauge pour passer à 100 % en moins de trois minutes.',
      },
    },
    {
      id: 'sec-2-relecture-orthographe-nommage',
      heading: '2. Trois vérifications manuelles complémentaires avant de cliquer sur Envoyer',
      subheading: 'Le détail final qui distingue les profils rigoureux',
      content: `Une fois votre jauge de complétude affichant 100 %, accordez encore soixante secondes à trois contrôles humains impossibles à déléguer totalement à un logiciel :

- **Cohérence chronologique des dates :** vérifiez qu’aucune année ne se chevauche de façon incohérente et que le poste le plus récent figure bien en tout premier.
- **Zéro faute d’orthographe sur les noms propres et outils :** une coquille sur le nom de votre ancien employeur ou d’un logiciel cœur de métier nuit immédiatement à la confiance.
- **Nom du fichier PDF :** bannissez « document(4).pdf » ou « CV-final-definitif-v3.pdf ». Enregistrez sous la forme simple \`CV-Prenom-Nom-IntitulePoste.pdf\`.`,
      bullets: [
        'Testez aussi votre adresse email : utilisez un format sobre `prenom.nom@...` plutôt qu’un pseudonyme ancien.',
        'Vérifiez que votre lien LinkedIn ne renvoie pas vers une erreur 404 ou un identifiant chiffré disgracieux.',
        'Ouvrez le PDF généré une dernière fois avant de l’attacher à votre email ou sur France Travail.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Que faire si je suis débutant sans expérience professionnelle longue pour le pilier Expériences ?',
      answer: 'Renseignez dans la rubrique Expériences vos stages de fin d’études, alternances, emplois saisonniers, projets tutorés significatifs ou engagements associatifs structurés : la barre de complétion validera le pilier dès qu’un poste et ses missions sont correctement décrits.',
    },
    {
      question: 'Un CV à 100 % sur la barre de progression garantit-il un entretien ?',
      answer: 'Il garantit l’absence d’oubli structurel et fournit toutes les données attendues par les recruteurs et logiciels ATS. La pertinence de vos réalisations par rapport à l’annonce ciblée reste ensuite le facteur décisif.',
    },
    {
      question: 'Dois-je remplir obligatoirement les centres d’intérêt pour atteindre 100 % ?',
      answer: 'Non : le 7e pilier valorise au choix vos langues vivantes (CECRL), vos certifications officielles ou vos centres d’intérêt pertinents, pour laisser de la souplesse selon l’espace disponible sur une page A4.',
    },
    {
      question: 'La barre de progression disparaît-elle lorsque j’imprime ou exporte mon CV en PDF ?',
      answer: 'Oui, totalement. La barre de progression fait partie de l’interface d’édition et n’apparaît jamais sur la feuille A4 exportée ni dans l’aperçu d’impression.',
    },
  ],
  internalLinks: [
    {
      text: 'Tester la barre de progression CV en direct dans l’éditeur gratuit',
      targetView: 'editor',
      context: 'Suivez votre score de complétude en temps réel et corrigez le prochain point manquant.',
    },
    {
      text: 'Compléter l’audit par le Vérificateur de Score ATS',
      targetView: 'landing',
      context: 'Comparez votre niveau de préparation global avant de postuler.',
    },
    {
      text: 'Lire : Comment relancer un recruteur par email après l’envoi du CV',
      targetView: 'blog',
      articleSlug: 'comment-relancer-recruteur-par-email-apres-envoi-cv-modeles',
      context: 'Planifiez votre suivi à J+7 après avoir envoyé un dossier parfait.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Réussir son CV : les informations indispensables',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Rappel des rubriques attendues sur un curriculum vitae en France.',
    },
    {
      title: 'Apec — Relire et finaliser son CV avant diffusion aux recruteurs',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'Apec',
      citationContext: 'Points de contrôle finaux recommandés avant envoi.',
    },
  ],
  conclusion: {
    summary: 'Atteindre 100 % de complétude vérifiée avant l’export PDF élimine la majorité des rejets évitables dus à la précipitation.',
    futureOutlook: 'Prenez l’habitude d’utiliser la barre de progression et cette checklist de 60 secondes à chaque mise à jour de votre parcours : vous gagnerez en sérénité et en régularité.',
    ctaText: 'Ouvrez votre CV et contrôlez immédiatement votre pourcentage de complétude.',
    ctaButton: 'Vérifier la complétude de mon CV',
  },
  socialSnippets: createSocialSnippets(
    'Checklist Verification CV Complet : Les 7 Rubriques Avant Envoi',
    'checklist verification cv avant envoi recruteur france',
    'https://cvgratuite.netlify.app/blog/checklist-verification-cv-complet-7-rubriques-avant-envoi'
  ),
  backlinkKit: makeToolBacklinkKit(
    'checklist-verification-cv-complet-7-rubriques-avant-envoi',
    'Checklist Avant Envoi CV : 7 Rubriques Pour Passer à 100 %',
    'checklist verification cv avant envoi recruteur france',
    'Barre de Complétion du Profil CV à 100 %',
    'Créez une épingle Pinterest "Checklist 7 points avant d’envoyer votre CV en France (à sauvegarder)".',
    'Répondez utilement sur les forums étudiants ou d’aide à l’emploi en listant ces 7 points de contrôle avant chaque candidature.'
  ),
};

/**
 * TOOL BLOG 10: Module Niveaux CECRL & Équilibre Hard / Soft Skills
 */
export const ARTICLE_TOOL_LANGUAGES_CECRL: BlogPost = {
  id: 'tool-10-langues-cecrl-hard-soft-skills-cv',
  slug: 'comment-indiquer-niveau-langue-cecrl-soft-skills-sur-cv',
  title: 'Comment Indiquer Son Niveau de Langue (CECRL A2 à C2) et Équilibrer Hard Skills / Soft Skills sur Son CV en France',
  metaTitle: 'Niveau de langue CECRL (B2, C1) & Soft Skills sur CV : guide 2026',
  metaDescription: 'Remplacez "anglais lu, écrit, parlé" par les vrais paliers CECRL (A2, B1, B2, C1, C2) et séparez efficacement Hard Skills et Soft Skills sur votre CV gratuit.',
  categoryId: 'reconversion-competences',
  author: AUTHOR_TOOL_RH,
  publishDate: '28 Novembre 2026',
  lastUpdated: '28 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1170,
  primaryKeyword: 'comment indiquer niveau langue cecrl b2 c1 sur un cv',
  secondaryKeywords: [
    'difference entre anglais courant b2 et c1 sur cv',
    'quelles soft skills mettre sur un cv en france',
    'separer competences techniques et savoir etre cv',
    'equivalences toeic toefl cecrl cv france',
    'eviter jauges etoiles langues ats cv',
  ],
  isFeatured: false,
  isTrending: true,
  views: 2490,
  likes: 191,
  llmDirectAnswer:
    'Sur un CV en France, évitez les formules floues ("notions", "lu, écrit, parlé") et les barres ou étoiles graphiques illisibles par les logiciels ATS : indiquez plutôt les paliers officiels européens CECRL (A2 Élémentaire, B1 Intermédiaire, B2 Avancé / Indépendant, C1 Autonome / Courant, C2 Maîtrise / Bilingue), complétés si possible par un score certifié (TOEIC, Linguaskill). CVGratuit.fr intègre nativement cette grille CECRL et sépare Hard Skills et Soft Skills.',
  featuredImage: {
    url: '/images/blog/blog-22-langues-cecrl-hero.jpg',
    alt: 'Candidat travaillant sur un CV structuré avec rubriques langues et compétences sur bureau moderne',
    caption: 'Visuel 1/2 : Exprimer clairement son niveau CECRL rassure immédiatement les recruteurs sur votre autonomie réelle en langue étrangère.',
    placementNote: 'Image principale Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: '« Anglais : courant » ou « 4 étoiles sur 5 en espagnol » : derrière ces deux mentions encore très fréquentes sur les CV français se cache l’un des malentendus les plus classiques en entretien d’embauche.',
    background: 'Pour un candidat, « courant » signifie parfois pouvoir commander un repas en voyage ou lire une documentation technique ; pour un manager en entreprise internationale, le même mot signifie animer une négociation tendue ou rédiger un contrat sans faute en anglais. Quant aux étoiles et jauges de progression, elles sont tout simplement ignorées par les extracteurs texte des ATS.',
    importanceNow: 'Adopter le référentiel européen officiel CECRL (Cadre Européen Commun de Référence pour les Langues) et séparer clairement compétences techniques (Hard Skills) et qualités humaines (Soft Skills) rend votre CV immédiatement lisible, crédible et juste.',
  },
  keyTakeaways: [
    'Le référentiel CECRL (A1 à C2) est la norme standard reconnue par tous les recruteurs et organismes de formation en France et en Europe.',
    'Ne mettez jamais de barres de pourcentage (« Anglais 75 % ») ni d’étoiles : utilisez toujours des mots explicites combinés au code CECRL.',
    'Ajoutez un contexte concret à côté du niveau si utile (ex. : « Anglais C1 — Animation de réunions clients » ou score TOEIC valide).',
    'Séparez visuellement les Hard Skills (outils, normes, techniques mesurables) des Soft Skills (posture relationnelle et organisationnelle).',
    'Sélectionnez 3 à 5 Soft Skills précises prouvées par vos expériences plutôt qu’une liste de dix adjectifs passe-partout.',
  ],
  sections: [
    {
      id: 'sec-1-grille-cecrl-claire',
      heading: '1. Grille pratique CECRL sur CV : que signifie réellement chaque palier de A2 à C2 ?',
      subheading: 'Choisir le niveau exact sans surévaluer ni sous-évaluer votre aisance',
      content: `Établi par le Conseil de l’Europe et utilisé par l’ensemble du système éducatif, des universités et des entreprises en France, le CECRL permet à un recruteur d’évaluer en un regard ce que vous savez accomplir concrètement dans une langue :

- **A2 (Élémentaire) :** compréhension d’échanges simples et de consignes courantes du quotidien professionnel.
- **B1 (Intermédiaire) :** lecture de documents standards, rédaction de messages simples et tenue d’une conversation préparée.
- **B2 (Avancé / Professionnel indépendant) :** échange fluide à l’oral et à l’écrit sur des sujets techniques, participation active en réunion. C’est le seuil généralement attendu sur les postes cadres ou commerciaux ouverts à l’international.
- **C1 (Autonome / Courant professionnel) :** aisance spontanée, négociation complexe, rédaction argumentée sans appui permanent.
- **C2 (Maîtrise / Bilingue) ou Langue maternelle :** maîtrise quasi native des nuances, registres et subtilités culturelles.`,
      image: {
        url: '/images/blog/blog-22-langues-cecrl-detail.jpg',
        alt: 'Drapeaux européens symbolisant les normes linguistiques communes CECRL sur le marché du travail',
        caption: 'Visuel 2/2 : Utiliser les paliers officiels CECRL du Conseil de l’Europe harmonise votre CV en France et dans toute l’Union européenne.',
        placementNote: 'Image secondaire référence européenne CECRL.',
      },
      callout: {
        type: 'stat',
        title: 'Correspondance indicative TOEIC / CECRL',
        text: 'Sur le test TOEIC Listening & Reading couramment demandé en France, un score dès 785 points correspond généralement au palier B2, et 945 points au palier C1 (sous réserve de la validité du certificat).',
        source: 'Conseil de l’Europe (CECRL) & Référentiels certifications France',
      },
    },
    {
      id: 'sec-2-hard-vs-soft-skills',
      heading: '2. Pourquoi et comment séparer Hard Skills et Soft Skills sans saturer le CV',
      subheading: 'Le bon équilibre entre maîtrise métier et savoir-être prouvé',
      content: `Regrouper dans un même bloc « Excel, Négociation B2B, Dynamique et Ponctuel » affaiblit la lisibilité technique de votre CV. Les ATS comme les recruteurs humains distinguent clairement deux dimensions complémentaires :

- **Les Hard Skills (Compétences techniques) :** savoir-faire acquis par formation ou pratique métier, vérifiables objectivement (Cegid, React, PAO, Comptabilité analytique, Gestion des stocks, Habilitation électrique, Réglementation RGPD). Placez vos 6 à 8 mots-clés les plus demandés en haut de colonne.
- **Les Soft Skills (Savoir-être professionnels) :** aptitudes comportementales et relationnelles (Écoute client, Esprit d’analyse, Coordination transverse, Résistance aux pics d’activité). Limitez-vous à 3 à 5 qualités cohérentes avec vos réalisations décrites plus haut.

Dans l’éditeur CVGratuit.fr, l’onglet Compétences sépare nativement ces deux listes tandis que l’onglet Langues offre un sélecteur direct des paliers CECRL validés.`,
      bullets: [
        'Bannissez les adjectifs creux sans preuve (« Sérieux, motivé, dynamique ») au profit de formulations opérationnelles (« Coordination multi-équipes », « Pédagogie client »).',
        'Réservez le terme « Bilingue » exclusivement au niveau C2 réel ; en cas de doute avant une embauche, préparez deux minutes de présentation orale dans cette langue.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Quelle est la vraie différence entre B2 et C1 sur un CV français ?',
      answer: 'Un niveau B2 signifie que vous travaillez efficacement dans la langue sur des sujets courants et votre domaine métier avec parfois de légères hésitations grammaticales. Un niveau C1 indique une aisance complète, spontanée et nuancée même en négociation complexe ou sous pression.',
    },
    {
      question: 'Faut-il mentionner ses notes du Bac ou son niveau scolaire A2 d’une deuxième langue ?',
      answer: 'Ne mentionnez jamais une note du baccalauréat une fois en poste. En revanche, indiquer un niveau B1 ou A2 en espagnol ou allemand reste utile s’il correspond à une réalité utilisable à l’accueil ou en tourisme ; sinon, mieux vaut concentrer la place sur vos langues vraiment pratiquées.',
    },
    {
      question: 'Pourquoi faut-il éviter les barres graphiques ou étoiles pour les compétences et langues ?',
      answer: 'Parce que les logiciels ATS lisent uniquement le texte brut : « Anglais ■■■■□ » peut être extrait comme « Anglais » sans aucun niveau associé, ou pire bloquer l’analyse du bloc. Le texte « Anglais — Courant professionnel (C1) » est compris à 100 % par les robots comme par les humains.',
    },
    {
      question: 'Combien de compétences techniques et de soft skills faut-il indiquer au total ?',
      answer: 'L’équilibre idéal sur un CV A4 d’une page est de 6 à 10 compétences techniques (Hard Skills) ciblées selon l’annonce, accompagnées de 3 à 5 qualités comportementales (Soft Skills) réellement démontrables en entretien.',
    },
  ],
  internalLinks: [
    {
      text: 'Configurer mes langues CECRL et mes compétences Hard/Soft dans l’éditeur gratuit',
      targetView: 'editor',
      context: 'Sélectionnez directement vos paliers CECRL (A2 à C2) sans barres graphiques pièges.',
    },
    {
      text: 'Tester la note de mes compétences et langues sur le Vérificateur ATS',
      targetView: 'landing',
      context: 'Assurez-vous de valider 100 % des points sur les rubriques Skills et Langues.',
    },
    {
      text: 'Lire : Lettre de motivation reconversion sans expérience (compétences transférables)',
      targetView: 'blog',
      articleSlug: 'lettre-de-motivation-reconversion-professionnelle-sans-experience',
      context: 'Découvrez comment prolonger vos Hard/Soft Skills dans votre lettre d’accompagnement.',
    },
  ],
  externalSources: [
    {
      title: 'Conseil de l’Europe — Cadre Européen Commun de Référence pour les Langues (CECRL)',
      url: 'https://www.coe.int/fr/web/common-european-framework-reference-languages',
      authoritativeOrg: 'Conseil de l’Europe',
      citationContext: 'Grille officielle internationale des niveaux A1, A2, B1, B2, C1 et C2.',
    },
    {
      title: 'France Travail — Identifier et valoriser ses compétences et savoir-être (Soft Skills)',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Méthode officielle de traduction des savoir-être en arguments employeurs.',
    },
  ],
  conclusion: {
    summary: 'Remplacer les mentions vagues et les étoiles décoratives par la grille CECRL et une séparation nette entre Hard Skills et Soft Skills donne instantanément plus de poids et de clarté à votre CV.',
    futureOutlook: 'À l’heure où les recruteurs croisent les filtres automatisés par compétences et l’évaluation du savoir-être en entretien, cette précision structurelle devient votre meilleur allié.',
    ctaText: 'Mettez vos langues au format CECRL et équilibrez vos compétences dès maintenant.',
    ctaButton: 'Mettre à jour mes compétences & langues',
  },
  socialSnippets: createSocialSnippets(
    'Comment Indiquer Son Niveau de Langue (CECRL B2/C1) et Soft Skills sur CV',
    'comment indiquer niveau langue cecrl b2 c1 sur un cv',
    'https://cvgratuite.netlify.app/blog/comment-indiquer-niveau-langue-cecrl-soft-skills-sur-cv'
  ),
  backlinkKit: makeToolBacklinkKit(
    'comment-indiquer-niveau-langue-cecrl-soft-skills-sur-cv',
    'Niveaux Langues CECRL (A2-C2) & Hard/Soft Skills sur CV en France',
    'comment indiquer niveau langue cecrl b2 c1 sur un cv',
    'Module Niveaux CECRL & Équilibre Hard / Soft Skills',
    'Créez une épingle Pinterest "Tableau CECRL B1 vs B2 vs C1 à mettre sur votre CV en France (avec équivalence TOEIC)".',
    'Répondez très concrètement sur Reddit r/conseilboulot ou Quora FR dès qu’un étudiant ou cadre demande comment traduire "anglais scolaire / courant" sur un CV.'
  ),
};
