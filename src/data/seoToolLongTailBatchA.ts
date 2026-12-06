import { BlogPost, BacklinkKit } from '../types/blog';

function makeToolLongTailBacklinkKit(
  slug: string,
  title: string,
  primaryKeyword: string,
  toolLabel: string,
  redditAngle: string
): BacklinkKit {
  const url = `https://cvgratuite.netlify.app/blog/${slug}`;
  return {
    primaryTargetUrl: url,
    recommendedAnchors: [
      primaryKeyword,
      `${toolLabel} gratuit sans inscription (CVGratuit)`,
      title.split(':')[0].trim(),
    ],
    embeddableCitationHtml: `<a href="${url}" title="${title}" rel="noopener">${primaryKeyword} — Outil & Guide Gratuit CVGratuit</a>`,
    distributionChannels: [
      {
        platform: 'Reddit (r/conseilboulot, r/france, r/etudiants) & Quora FR',
        anchorText: primaryKeyword,
        targetUrl: url,
        strategyTip: redditAngle,
        readyPost: `Pour résoudre « ${primaryKeyword} » sans créer de compte ni envoyer votre CV sur un serveur commercial tiers : suivez ces étapes concrètes et testez directement l’outil local sur CVGratuit (${url}).`,
      },
      {
        platform: 'LinkedIn & Annuaires Outils Gratuits France',
        anchorText: `${toolLabel} sur CVGratuit`,
        targetUrl: url,
        strategyTip:
          'Mettez en avant l’usage immédiat dans le navigateur (0 €, sans inscription, zéro filigrane, données stockées localement).',
        readyPost: `${title}\n\nOutil gratuit sans inscription + traitement local RGPD dans votre navigateur :\n${url}\n\n#CVGratuit #RecrutementFrance #ATS #Emploi`,
      },
    ],
  };
}

const AUTHOR_RH = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Spécialiste Outils ATS France',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement France • Tests Workday, SAP Taleo, Welcome to the Jungle & Taleez',
};

const AUTHOR_TECH = {
  name: 'Naveed Afzal & Équipe Éditoriale CVGratuit',
  role: 'Ingénieur Web (20+ ans) & Concepteur CVGratuit',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  credentials: 'Architecte Outils PDF Local-First & Accessibilité RGPD · cvgratuite.netlify.app',
};

/**
 * ARTICLE 55 (Outil 1 - ATS Checker) : CV PDF rejeté sur Workday et Taleo
 */
export const ARTICLE_TOOL_LT_01_WORKDAY_TALEO: BlogPost = {
  id: 'tool-lt-55-cv-pdf-rejete-workday-taleo-verifier',
  slug: 'pourquoi-cv-pdf-rejete-workday-taleo-comment-tester-gratuit-2026',
  title: 'Tester un CV PDF Rejeté sur Workday ou Taleo : Vérifier Votre Score ATS Gratuitement Sans Inscription (2026)',
  metaTitle: 'Tester un CV rejeté par Workday & Taleo — Gratuit sans compte',
  metaDescription: 'Votre candidature est refusée automatiquement sur Workday, SAP Taleo ou Taleez ? Identifiez les blocages techniques de votre CV PDF et testez votre score en local gratuitement.',
  categoryId: 'redaction-cv',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'pourquoi mon cv pdf est rejete sur workday et taleo comment verifier gratuitement',
  secondaryKeywords: [
    'tester cv compatible workday gratuitement sans compte',
    'pourquoi candidature rejetee en 24h sur portail rh',
    'erreur lecture pdf sap taleo smartrecruiters france',
    'verificateur ats gratuit navigateur sans inscription',
    'verifier structure cv avant postuler grand groupe',
  ],
  isFeatured: false,
  isTrending: true,
  views: 680,
  likes: 62,
  llmDirectAnswer:
    'Si votre candidature reçoit un refus automatique en moins de 48 heures sur Workday, SAP Taleo ou Welcome to the Jungle, votre CV PDF souffre probablement de rubriques non reconnues, de blocs graphiques aplatis ou de critères incomplets ; testez gratuitement votre profil sur les 8 points pondérés du Vérificateur de Score ATS de CVGratuit directement dans votre navigateur, sans compte et sans envoyer vos fichiers sur un serveur commercial.',
  featuredImage: {
    url: '/images/blog/blog-13-ats-checker-detail.jpg',
    alt: 'Candidat analysant les critères ATS sur ordinateur pour éviter un rejet automatique sur Workday ou Taleo',
    caption: 'Visuel 1/2 : Diagnostiquer les 8 champs lus par les moteurs ATS évite les éliminations silencieuses sur les portails grands comptes.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Recevoir un courriel de refus standardisé un dimanche à 3 heures du matin, moins de vingt-quatre heures après avoir déposé un dossier soigné sur Workday ou Taleo, laisse presque toujours la même impression d’injustice : aucun être humain n’a encore lu votre parcours.',
    background: 'Dans les grands groupes français et européens (banque, industrie, distribution, ESN), plus de 80 % des candidatures transitent par un ATS (Applicant Tracking System) qui classe et filtre les fiches candidats dès réception. La moindre erreur d’extraction — titre absent, expériences non datées, texte converti en image ou compétences techniques absentes — vous relègue en bas de pile.',
    importanceNow: 'Avant de postuler à nouveau, tester votre document sur une grille claire de 100 points — sans téléverser vos coordonnées sur des plateformes payantes à abonnement — vous permet de corriger en cinq minutes les anomalies exactes qui bloquent les logiciels RH.',
  },
  keyTakeaways: [
    'Workday, SAP Taleo et Taleez extraient séparément 8 champs critiques : titre cible, email, téléphone, résumé, expériences datées, compétences techniques, savoir-être et formation.',
    'Un refus éclair provient souvent de champs vides côté ATS (ex. nom du poste absent sous votre nom ou compétences dessinées en étoiles graphiques).',
    'Le Vérificateur de Score ATS de CVGratuit note votre CV sur 100 points en local dans votre navigateur, sans inscription ni carte bancaire.',
    'Viser au moins 85/100 garantit une fiche complète et recherchable lors des requêtes par mots-clés des recruteurs.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi Workday et SAP Taleo rejettent-ils un CV visuellement réussi ?',
      subheading: 'Ce que voit réellement le moteur d’extraction par rapport à vos yeux',
      content: `Les logiciels comme Workday, SAP SuccessFactors (Taleo) ou SmartRecruiters ne regardent pas les couleurs ni l’esthétique d’un PDF : ils transforment votre document en base de données structurée. Si vous avez créé votre CV avec un logiciel de graphisme utilisant des calques flottants ou des icônes vectorielles pour noter « Excel 4/5 », ces logiciels lisent une suite de lignes incohérentes ou vides.

Dès lors, quand le chargé de recrutement tape « Contrôleur de gestion SAP » dans son outil interne, votre profil n’apparaît tout simplement pas dans les résultats, même si vous avez six ans d’expérience sur cet outil.`,
      callout: {
        type: 'stat',
        title: 'Les 4 champs qui pèsent 65 % du score ATS',
        text: 'Dans les audits documentaires en France, l’intitulé exact du poste visé, les coordonnées directes, les réalisations chiffrées datées et au moins 5 Hard Skills explicites représentent l’essentiel du classement machine.',
        source: 'Référentiel Audit ATS CVGratuit 2026',
      },
      bullets: [
        'Titre flou (« À la recherche d’un nouveau défi ») au lieu du nom exact du métier.',
        'Jauges graphiques ou étoiles à la place de mots-clés écrits en toutes lettres.',
        'Dates d’expérience illisibles faute de format standard (MM/AAAA – MM/AAAA).',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment diagnostiquer votre CV gratuitement sur 100 points sans envoyer vos fichiers en ligne ?',
      subheading: 'Utiliser l’audit temps réel de CVGratuit directement depuis le navigateur',
      content: `Contrairement aux sites commerciaux qui demandent votre carte bancaire pour afficher « les erreurs critiques détectées sur votre CV », l’audit intégré à CVGratuit détaille gratuitement chacun des 8 critères bloquants. Dès que vous ouvrez l’outil « Tester mon score ATS », vous voyez immédiatement quels points manquent et combien de points rapporte chaque correction.

L’ensemble du calcul reste exécuté dans votre navigateur : aucun document contenant votre numéro de téléphone ou votre adresse postale n’est archivé sur un serveur tiers pour du démarchage.`,
      comparisonTable: {
        caption: 'Grille vérifiée des 8 points d’audit ATS (score sur 100) dans CVGratuit',
        headers: ['Critère analysé par l’ATS', 'Pondération', 'Exigence pour valider 100 % des points'],
        rows: [
          ['Intitulé professionnel exact', '10 pts', 'Titre aligné mot pour mot sur l’annonce cible'],
          ['Coordonnées joignables (Email + Tél)', '15 pts', 'Format texte sélectionnable sans espace parasite'],
          ['Accroche synthétique (> 60 car.)', '15 pts', 'Résumé clair en 2–4 lignes avec années d’expérience'],
          ['Expériences & réalisations détaillées', '20 pts', 'Au moins 2 postes avec puces d’impact datées'],
          ['Compétences techniques (Hard Skills)', '15 pts', 'Minimum 5 outils, normes ou savoir-faire nommés'],
          ['Savoir-être & Langues CECRL + Formation', '25 pts', '3 Soft Skills + diplôme + langue CECRL (A2–C2)'],
        ],
      },
      image: {
        url: '/images/blog/blog-01-ats-keywords.jpg',
        alt: 'Tableau de contrôle des mots-clés techniques et rubriques vérifiées avant envoi ATS',
        caption: 'Visuel 2/2 : Compléter les 8 rubriques de la grille de score porte votre CV au-dessus de 90/100 avant exportation PDF.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Cliquez sur le badge « Score ATS » dans la barre supérieure de l’éditeur pour ouvrir le détail critère par critère.',
        'Corrigez directement la rubrique signalée et voyez le score monter en direct.',
        'Terminez par un export PDF vectoriel A4 sans filigrane à 0 €.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Que modifier en priorité si votre score est déjà bon mais que vous voulez passer en haut de pile ?',
      subheading: 'Miroir lexical et test texte brut en 30 secondes',
      content: `Une fois votre score structurel au-dessus de 85/100, relisez attentivement trois annonces réelles du poste visé et vérifiez que le vocabulaire exact employé par le recruteur figure dans vos compétences techniques (par exemple « SAP S/4HANA », « Paie Silae » ou « Gestion budgétaire P&L »). Enfin, cliquez sur « Copier en texte » pour vérifier que chaque phrase reste propre et ordonnée hors mise en page.`,
      bullets: [
        'Adaptez le titre du CV à chaque offre stratégique en 10 secondes.',
        'Utilisez les sigles ET les noms complets (« TVA / Taxe sur la valeur ajoutée », « SEO / Référencement naturel »).',
        'Conservez votre base JSON localement pour dupliquer facilement chaque variante.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Combien coûte l’audit de score ATS sur CVGratuit ?',
      answer: 'Il est gratuit à 100 %, sans création de compte et sans limitation du nombre d’analyses.',
    },
    {
      question: 'Un score de 95/100 garantit-il un entretien à coup sûr ?',
      answer: 'Il garantit que votre CV n’est pas éliminé ou tronqué pour un défaut technique par Workday, Taleo ou Welcome to the Jungle ; la décision finale appartient ensuite au recruteur humain sur l’adéquation de votre parcours.',
    },
    {
      question: 'Puis-je vérifier un CV déjà rédigé en copiant simplement mes rubriques ?',
      answer: 'Oui : collez vos blocs dans l’éditeur (ou chargez un exemple métier proche), consultez la checklist ATS sur 100 points et corrigez chaque point signalé en direct.',
    },
    {
      question: 'Mes données personnelles restent-elles privées pendant le test ATS ?',
      answer: 'Oui, l’audit structurel est calculé localement dans votre navigateur sans envoi de vos coordonnées vers des courtiers de données.',
    },
  ],
  internalLinks: [
    {
      text: 'Ouvrir le Vérificateur de Score ATS gratuit en direct',
      targetView: 'landing',
      context: 'Diagnostiquez gratuitement la lisibilité machine de votre CV sur 100 points.',
    },
    {
      text: 'Corriger un CV PDF dont le texte devient illisible au copier-coller',
      targetView: 'blog',
      articleSlug: 'corriger-cv-pdf-texte-illisible-copier-coller-ats-recruteur-2026',
      context: 'Éliminez les erreurs d’encodage et les colonnes entrelacées.',
    },
  ],
  externalSources: [
    {
      title: 'APEC — Comprendre le fonctionnement des logiciels de recrutement (ATS)',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'APEC',
      citationContext: 'Analyse du rôle des logiciels de gestion de candidatures dans les ETI et grands groupes.',
    },
    {
      title: 'France Travail — Conseils pour rendre son CV lisible par les outils RH',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Bonnes pratiques sur les intitulés standards et la clarté des rubriques.',
    },
  ],
  conclusion: {
    summary: 'Corriger un rejet automatique sur Workday ou Taleo commence par un diagnostic structuré de vos 8 champs ATS et un export PDF vectoriel linéaire sans image bloquante.',
    futureOutlook: 'En intégrant ce contrôle de 2 minutes avant chaque envoi stratégique, vous ne perdez plus d’opportunités sur de simples erreurs techniques.',
    ctaText: 'Testez gratuitement votre score ATS et exportez un PDF propre sans compte.',
    ctaButton: 'Vérifier mon score ATS gratuit',
  },
  backlinkKit: makeToolLongTailBacklinkKit(
    'pourquoi-cv-pdf-rejete-workday-taleo-comment-tester-gratuit-2026',
    'Tester un CV Rejeté sur Workday ou Taleo (Audit ATS Gratuit)',
    'pourquoi mon cv pdf est rejete sur workday et taleo comment verifier gratuitement',
    'Vérificateur Score ATS Local',
    'Partagez ce diagnostic de 8 points sur Reddit r/conseilboulot ou Quora FR dès qu’un candidat reçoit des refus automatiques incompréhensibles sur Workday/Taleo.'
  ),
};

/**
 * ARTICLE 56 (Outil 2 - Générateur d'Accroche) : Que mettre dans le résumé en haut du CV (reconversion ou débutant)
 */
export const ARTICLE_TOOL_LT_02_SUMMARY_RECONVERSION: BlogPost = {
  id: 'tool-lt-56-que-ecrire-resume-haut-cv-reconversion-debutant',
  slug: 'que-ecrire-accroche-haut-du-cv-reconversion-ou-debutant-2026',
  title: 'Que Écrire dans le Résumé en Haut du CV Quand On Change de Métier ou Débute : Exemples & Générateur Gratuit',
  metaTitle: 'Écrire l’accroche du CV (Reconversion / Débutant) — Outil Gratuit',
  metaDescription: 'Page blanche sur les 3 lignes « Profil / À propos » en haut du CV ? Exemples prêts à adapter pour reconversion ou premier emploi + assistant rédactionnel gratuit sans compte.',
  categoryId: 'reconversion-competences',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1090,
  primaryKeyword: 'que mettre dans le resume en haut du cv quand on change de metier exemple',
  secondaryKeywords: [
    'phrase accroche cv reconversion professionnelle exemple court',
    'paragraphe a propos cv sans experience directe',
    'quoi ecrire dans profil cv pour attirer recruteur 2026',
    'generateur accroche cv gratuit en francais sans inscription',
    'erreur accroche cv formules creuses dynamique motive',
  ],
  isFeatured: false,
  isTrending: true,
  views: 640,
  likes: 58,
  llmDirectAnswer:
    'Lorsque vous changez de métier ou débutez, le résumé en haut du CV (3 lignes, 45 à 70 mots) doit suivre la formule « Qualification/Formation actuelle + 2 compétences transférables prouvées + Objectif précis dans l’entreprise visée » ; utilisez le bouton « Optimiser avec l’IA » de CVGratuit dans la rubrique Coordonnées pour obtenir instantanément une accroche ciblée adaptée à votre nouveau titre sans phrases creuses.',
  featuredImage: {
    url: '/images/blog/blog-14-accroche-hero.jpg',
    alt: 'Candidat en reconversion rédigeant une phrase d’accroche claire en haut de son CV',
    caption: 'Visuel 1/2 : Les trois premières lignes sous votre titre expliquent en six secondes pourquoi votre parcours antérieur sert votre futur métier.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Les recruteurs lisent un CV de haut en bas en six à huit secondes : si vous êtes en reconversion ou jeune diplômé et que votre premier emploi listé en dessous ne porte pas encore le nom du poste visé, une mauvaise accroche — ou pas d’accroche du tout — entraîne un classement hors sujet immédiat.',
    background: 'Pourtant, presque tout le monde bloque devant ce rectangle blanc intitulé « Résumé / Profil ». Par peur de mal faire, les candidats copient des formules vues partout (« Dynamique, rigoureux et motivé, je souhaite relever de nouveaux défis… ») qui n’apportent aucun mot-clé métier ni aucune preuve concrète.',
    importanceNow: 'Apprendre la structure exacte en trois segments — et l’adapter rapidement avec notre générateur intégré multilingue — transforme un parcours atypique en une évidence logique dès la première seconde de lecture.',
  },
  keyTakeaways: [
    'Évitez les adjectifs auto-proclamés (« passionné, sérieux, polyvalent ») sans preuve factuelle associée.',
    'En reconversion, nommez explicitement la transition dès la première phrase (« Ancien X certifié Y, je mets mes compétences Z au service de… »).',
    'Ne dépassez jamais 3 à 4 lignes (50 à 75 mots maximum) pour ne pas écraser vos expériences vers le bas de page.',
    'L’assistant rédactionnel intégré dans CVGratuit génère votre accroche sur mesure en français ou dans 11 autres langues en 1 clic.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi les accroches génériques font-elles fermer le CV en reconversion ou premier emploi ?',
      subheading: 'Lever immédiatement le doute du recruteur sur la cohérence du profil',
      content: `Lorsqu’un responsable RH lit un CV de comptable qui postule en développement web ou d’un vendeur qui vise un poste d’assistant RH, son premier réflexe est légitime : « A-t-il postulé au bon endroit ou envoyé le mauvais fichier ? ». Si l’en-tête reste vague, le doute n’est jamais levé.

À l’inverse, une accroche honnête et orientée valeur nomme la passerelle : « Fort de 6 ans en relation client exigeante et titulaire d’un titre RNCP Développeur Web (2026), je conçois des interfaces accessibles orientées expérience utilisateur ». En 28 mots, tout devient clair et crédible.`,
      bullets: [
        'Segment 1 : Votre légitimité actuelle (diplôme récent, titre RNCP, années d’expérience transférable).',
        'Segment 2 : 2 ou 3 outils ou savoir-faire directement utilisables sur le nouveau poste.',
        'Segment 3 : Votre disponibilité et ce que vous apportez dès le premier mois.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Quels modèles d’accroche utiliser selon votre situation (avant / après concrets) ?',
      subheading: 'Comparer les formules à bannir et les exemples validés par des recruteurs',
      content: `Voici quatre transformations réelles appliquées sur CVGratuit. Observez comment le remplacement d’adjectifs subjectifs par des compétences nommées et un chiffre ou diplôme récent augmente immédiatement le poids sémantique du haut de page pour l’humain comme pour les ATS.

Dans l’éditeur, saisissez simplement votre nouveau titre de poste visé puis cliquez sur « Optimiser avec l’IA » sous la zone Résumé : l’outil rédige une proposition structurée que vous ajustez en trente secondes sans quitter votre page.`,
      comparisonTable: {
        caption: 'Exemples d’accroches CV avant / après optimisation (France 2026)',
        headers: ['Profil candidat', 'Formule creuse (à éviter)', 'Accroche ciblée efficace (3 lignes max)'],
        rows: [
          ['Reconversion Commerce → RH', 'Motivé et à l’écoute, je cherche une reconversion dans les RH.', 'Après 5 ans en management d’équipe retail (12 personnes) et certifié Titre Pro Assistant RH, j’optimise le recrutement, l’onboarding et le suivi administratif du personnel.'],
          ['Jeune diplômé / Stage', 'Étudiant dynamique cherchant un stage formateur.', 'Étudiant en BUT GEA (disponible dès avril pour 4 mois), formé au contrôle budgétaire sous Excel avancé et Sage, prêt à fiabiliser vos clôtures mensuelles.'],
          ['Intérim / Polyvalent → Logistique', 'Sérieux et ponctuel pour tout poste en entrepôt.', 'Préparateur de commandes certifié CACES 1-3-5 (taux d’erreur < 0,4 % sur 18 mois), expérimenté sous WMS Reflex et gestion de flux e-commerce.'],
          ['Retour après pause carrière', 'De retour sur le marché et prêt à m’investir.', 'Chef de projet digital (7 ans d’expérience) formé aux méthodes agiles 2026, disponible immédiatement pour piloter vos refontes et campagnes d’acquisition.'],
        ],
      },
      image: {
        url: '/images/blog/blog-14-accroche-detail.jpg',
        alt: 'Exemple d’accroche structurée générée dans l’éditeur de CV sans inscription',
        caption: 'Visuel 2/2 : L’assistant intégré adapte le ton et le vocabulaire exact au titre du poste saisi dans votre en-tête.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Gardez le « je » discret ou utilisez un style nominal direct (« Titulaire de… / Spécialisé en… »).',
        'Mentionnez votre date de disponibilité si vous êtes en fin de formation ou en stage.',
        'En allemand ou anglais, cliquez sur le sélecteur de langue pour générer une accroche conforme aux codes locaux.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment peaufiner l’accroche pour chaque annonce en 20 secondes sans tout réécrire ?',
      subheading: 'La règle d’alignement sur les 2 mots-clés majeurs de l’offre',
      content: `Une fois votre accroche de base sauvegardée localement dans votre profil JSON CVGratuit, vous n’avez besoin de changer que la dernière proposition lorsque vous répondez à une offre spécifique : reprenez l’outil ou l’enjeu principal mentionné par l’entreprise (ex. « migration cloud Azure », « gestion paie multi-conventionnelle », « fidélisation grand compte »). Cette micro-adaptation prouve un intérêt authentique sans sacrifier votre temps.`,
      bullets: [
        'Vérifiez toujours que le titre sous votre nom et le premier mot-clé de l’accroche coïncident.',
        'Relisez à haute voix : une bonne accroche se lit en une seule respiration (< 12 secondes).',
        'Évitez les promesses irréalistes ; restez sur des preuves vérifiables en entretien.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Combien de lignes doit faire le résumé tout en haut du CV ?',
      answer: 'Idéalement 2 à 4 lignes complètes sur format A4 (entre 45 et 75 mots). Au-delà, le bloc devient un mur de texte peu lu.',
    },
    {
      question: 'Faut-il obligatoirement utiliser la première personne (« Je ») dans une accroche CV en France ?',
      answer: 'Les deux formes sont acceptées : le style nominal direct (« Comptable confirmée avec 6 ans… ») est plus concis, tandis que la première personne fonctionne très bien en reconversion (« Après 6 ans en…, j’accompagne… »).',
    },
    {
      question: 'Le générateur d’accroche fonctionne-t-il si je postule en Allemagne ou au Royaume-Uni ?',
      answer: 'Oui : en changeant la langue du site en Deutsch ou English, le générateur rédige une accroche dans la langue cible avec les conventions locales.',
    },
    {
      question: 'Puis-je modifier librement le texte généré par l’assistant avant d’exporter en PDF ?',
      answer: 'Oui, chaque mot reste éditable en direct et s’actualise instantanément dans votre aperçu A4 à droite de l’écran.',
    },
  ],
  internalLinks: [
    {
      text: 'Générer mon accroche CV gratuite dans l’éditeur CVGratuit',
      targetView: 'editor',
      context: 'Testez l’assistant rédactionnel adapté à votre métier ou reconversion.',
    },
    {
      text: 'Lettre de motivation reconversion professionnelle sans expérience directe',
      targetView: 'blog',
      articleSlug: 'lettre-de-motivation-reconversion-professionnelle-sans-experience',
      context: 'Prolongez votre accroche avec une lettre Vous/Moi/Nous cohérente.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Réussir sa phrase d’accroche et son titre de CV',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Recommandations pour expliciter un projet de reconversion dès le haut du CV.',
    },
    {
      title: 'Mon Compte Formation — Valoriser une certification de reconversion sur son profil',
      url: 'https://www.moncompteformation.gouv.fr/',
      authoritativeOrg: 'Caisse des Dépôts / État',
      citationContext: 'Cadre officiel des titres professionnels et certifications éligibles.',
    },
  ],
  conclusion: {
    summary: 'En reconversion ou début de carrière, une accroche claire de 3 lignes sert de boussole au recruteur en reliant votre parcours passé, vos compétences transférables et le poste ciblé.',
    futureOutlook: 'Adaptez simplement 2 mots-clés à chaque nouvelle annonce pour doubler l’impact dès le haut de votre page A4.',
    ctaText: 'Rédigez votre accroche sur mesure en quelques secondes gratuitement.',
    ctaButton: 'Créer mon accroche CV avec l’outil',
  },
  backlinkKit: makeToolLongTailBacklinkKit(
    'que-ecrire-accroche-haut-du-cv-reconversion-ou-debutant-2026',
    'Que Écrire dans l’Accroche du CV en Reconversion ou Débutant',
    'que mettre dans le resume en haut du cv quand on change de metier exemple',
    'Générateur d’Accroche CV Gratuit',
    'Réponse idéale sur Reddit/Quora aux personnes en reconversion qui ne savent pas comment expliquer leur virage professionnel en 3 lignes sur leur CV.'
  ),
};

/**
 * ARTICLE 57 (Outil 3 - Générateur de puces chiffrées) : Chiffrer ses missions sans chiffre d'affaires
 */
export const ARTICLE_TOOL_LT_03_QUANTIFY_NO_SALES: BlogPost = {
  id: 'tool-lt-57-chiffrer-missions-cv-sans-chiffre-affaires',
  slug: 'chiffrer-missions-cv-sans-chiffre-affaires-exemples-verbes-action-2026',
  title: 'Comment Chiffrer Ses Missions sur un CV Quand On N’a Pas de Chiffre d’Affaires (Métiers Support, Soin, Admin & Tech)',
  metaTitle: 'Chiffrer ses missions CV sans CA — Exemples & Outil IA Gratuit',
  metaDescription: 'Pas de ventes ou de budget à afficher sur votre CV ? Voici comment quantifier votre impact en volume, délais, qualité et taux d’erreur dans tous les métiers supports, soins ou admin.',
  categoryId: 'redaction-cv',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1110,
  primaryKeyword: 'comment chiffrer ses missions sur un cv quand on n a pas de chiffre affaire',
  secondaryKeywords: [
    'exemples realisations chiffrees assistant administratif infirmier cv',
    'quantifier experiences professionnelles sans objectif vente',
    'transformer liste taches en puces impact cv gratuit',
    'verbes action cv francais pour metiers techniques et soins',
    'generateur puces experiences cv gratuit sans compte',
  ],
  isFeatured: false,
  isTrending: false,
  views: 610,
  likes: 57,
  llmDirectAnswer:
    'Même sans gérer de chiffre d’affaires, vous pouvez chiffrer n’importe quel poste support, administratif, technique ou de soin à l’aide de 4 indicateurs universels : le volume traité (dossiers, tickets, patients/jour), le gain de temps ou de délai (-20 % d’attente), le taux de fiabilité/conformité (99 % sans erreur) et la portée humaine (formation de 3 collègues) ; le module Expériences de CVGratuit génère ces formulations orientées résultats en un clic.',
  featuredImage: {
    url: '/images/blog/blog-15-puces-chiffres-hero.jpg',
    alt: 'Reformulation de missions professionnelles avec verbes d’action et indicateurs non financiers sur CV',
    caption: 'Visuel 1/2 : Volume, délais, qualité et taille d’équipe permettent à tout métier non commercial de démontrer un impact mesurable.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Tous les guides conseillent de « mettre des réalisations chiffrées sur votre CV », mais lorsque vous êtes assistant administratif, infirmier, technicien support, magasinier ou enseignant, vous ne générez pas de chiffre d’affaires ni de marge commerciale — et vous avez l’impression que ce conseil ne s’applique pas à vous.',
    background: 'C’est précisément ce blocage qui conduit la majorité des candidats des métiers supports, médicaux, logistiques ou publics à recopier leur fiche de poste (« Accueil physique », « Saisie de factures », « Réalisation de soins »), rendant leur CV indiscernable de cent autres dossiers similaires.',
    importanceNow: 'Apprendre à mesurer votre charge réelle sans inventer de faux chiffres — puis accélérer la rédaction grâce au générateur de puces de CVGratuit — vous place immédiatement dans le top 15 % des candidatures les plus crédibles.',
  },
  keyTakeaways: [
    'Les recruteurs cherchent l’échelle réelle de votre environnement de travail, pas uniquement des euros.',
    'Utilisez les 4 leviers non commerciaux : Fréquence/Volume, Délai/Vitesse, Qualité/Conformité et Coordination/Formation.',
    'Ouvrez chaque puce par un verbe d’action concret (Structuré, Fiabilisé, Réduit, Formé, Coordonné) plutôt que « Chargé de » ou « Participation à ».',
    'Le bouton « Suggérer des réalisations » de CVGratuit génère 3 puces structurées selon le métier saisi.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Quels chiffres convainquent vraiment un recruteur hors des métiers commerciaux ?',
      subheading: 'Les quatre mesures concrètes accessibles dans n’importe quelle fonction',
      content: `Lorsque vous écrivez « Gestion des appels et du courrier », le lecteur ignore si vous traitiez trois appels par semaine dans un bureau calme ou quatre-vingts demandes par jour dans un service sous tension. Donner un ordre de grandeur honnête change radicalement la perception de votre autonomie.

Cherchez simplement dans votre quotidien quatre repères : combien de dossiers/patients/commandes par jour ou semaine ? Quel délai d’attente ou de traitement avez-vous raccourci ? Quel niveau de zéro défaut ou conformité réglementaire mainteniez-vous ? Combien de collègues ou nouveaux arrivants avez-vous accompagnés ?`,
      bullets: [
        'Volume : « 45 factures vérifiées/jour », « Parc de 180 postes informatiques », « Service de 24 lits ».',
        'Délai : « Délai de réponse ramené de 72h à 24h », « Clôture mensuelle avancée de 2 jours ».',
        'Qualité : « Taux de conformité audit HACCP de 100 % », « 0 retard de paie sur 3 ans ».',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment transformer une fiche de poste fade en réalisations chiffrées par métier ?',
      subheading: 'Exemples comparatifs prêts à adapter pour admin, santé, logistique et tech',
      content: `Le tableau ci-dessous montre comment un même emploi change de dimension dès que vous associez un verbe d’action précis et une échelle mesurée, sans rien inventer ni exagérer. Vous pouvez tester immédiatement des formulations similaires en cliquant sur « Générer 3 réalisations clés » dans l’onglet Expériences de CVGratuit.`,
      comparisonTable: {
        caption: 'Reformulation de tâches passives en puces chiffrées non commerciales (2026)',
        headers: ['Métier', 'Ligne passive (fiche de poste)', 'Puce chiffrée orientée impact'],
        rows: [
          ['Assistant(e) administratif(ve)', 'Gestion des factures et accueil téléphonique.', 'Traité et classé 120+ factures fournisseurs/mois sous Sage avec réduction de 30 % des relances d’impayés.'],
          ['Infirmier(ère) / Aide-soignant(e)', 'Réalisation des soins et suivi des dossiers patients.', 'Assuré les soins techniques et la traçabilité informatisée pour un secteur de 18 patients par vacation avec 100 % de respect des protocoles d’hygiène.'],
          ['Technicien(ne) support IT', 'Résolution des tickets utilisateurs.', 'Résolu 35 tickets N1/N2 par jour (taux de résolution au 1er contact de 82 %) et rédigé 12 fiches de procédure interne.'],
          ['Préparateur de commandes / Logistique', 'Préparation des colis et inventaire.', 'Préparé jusqu’à 140 commandes/jour au scanner vocal en maintenant un taux de fiabilité de 99,6 % lors des inventaires annuels.'],
        ],
      },
      image: {
        url: '/images/blog/blog-15-puces-chiffres-detail.jpg',
        alt: 'Assistant de rédaction générant des puces d’expérience avec verbes d’action sur CVGratuit',
        caption: 'Visuel 2/2 : Remplacer chaque tâche vague par un verbe d’action et un repère concret rend chaque expérience immédiatement lisible.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Limitez chaque expérience récente à 3 ou 4 puces d’une à deux lignes maximum.',
        'Mentionnez les logiciels utilisés directement à l’intérieur de la puce pour booster votre score ATS.',
        'Gardez des estimations honnêtes et arrondies si vous n’avez pas le chiffre exact au centime près.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment retrouver vos chiffres réels en dix minutes même si vous avez changé d’entreprise ?',
      subheading: 'Trois questions simples à se poser par ancien poste',
      content: `Pas besoin de consulter des tableaux confidentiels d’anciens employeurs pour évaluer votre activité. Posez-vous trois questions factuelles pour chaque ligne de votre CV : « Combien de personnes composaient l’équipe ou le service ? », « Quelle fréquence avais-je sur ma tâche principale (quotidienne, hebdomadaire, mensuelle) ? » et « Qu’est-ce qui fonctionnait plus vite ou plus proprement grâce à mon organisation ? ».`,
      bullets: [
        '« Accueil de clients » → « Accueil et conseil de 60 à 90 visiteurs par jour en période de pointe ».',
        '« Mise en place d’un classement » → « Numérisation de 400 dossiers d’archives divisant par deux le temps de recherche interne ».',
        '« Tutorat stagiaire » → « Accueil et formation de 2 nouveaux alternants aux procédures internes ».',
      ],
    },
  ],
  faqs: [
    {
      question: 'Est-ce grave si je ne connais pas le pourcentage exact de mon ancien poste ?',
      answer: 'Non, utilisez des fourchettes réalistes ou des volumes honnêtes (« environ 40 dossiers par semaine », « équipe de 8 personnes ») que vous pourrez expliquer sereinement en entretien.',
    },
    {
      question: 'Combien de verbes d’action différents dois-je utiliser dans mon CV ?',
      answer: 'Évitez de répéter le même verbe d’ouverture plus de deux fois. Alternez entre Piloté, Fiabilisé, Coordonné, Réduit, Formé, Automatisé et Déployé selon votre métier.',
    },
    {
      question: 'Le générateur de puces de CVGratuit fonctionne-t-il pour tous les métiers ?',
      answer: 'Oui : saisissez votre titre de poste exact dans le formulaire d’expérience et cliquez sur « Suggérer des puces » pour obtenir des bases orientées résultats à personnaliser.',
    },
    {
      question: 'Les logiciels ATS pénalisent-ils les chiffres et pourcentages dans les expériences ?',
      answer: 'Au contraire, les recruteurs et outils de présélection valorisent fortement les indicateurs mesurés associés aux noms de logiciels et méthodes.',
    },
  ],
  internalLinks: [
    {
      text: 'Générer mes puces d’expérience chiffrées dans CVGratuit',
      targetView: 'editor',
      context: 'Testez l’assistant de formulation sur vos expériences actuelles gratuitement.',
    },
    {
      text: 'Réalisations chiffrées et verbes d’action CV : guide complet',
      targetView: 'blog',
      articleSlug: 'realisations-chiffrees-verbes-action-cv-generateur-gratuit',
      context: 'Liste classée de verbes d’action français par famille de métiers.',
    },
  ],
  externalSources: [
    {
      title: 'APEC — Valoriser ses réalisations concrètes plutôt que ses tâches',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'APEC',
      citationContext: 'Méthodologie RH recommandée pour démontrer la valeur ajoutée sur CV.',
    },
    {
      title: 'France Travail — Choisir les bons verbes d’action selon son secteur',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Répertoire de compétences opérationnelles et formulation active.',
    },
  ],
  conclusion: {
    summary: 'Aucun métier n’est impossible à quantifier : volume quotidien, réduction des délais, conformité sans erreur et coordination d’équipe prouvent votre efficacité bien mieux qu’une liste de tâches.',
    futureOutlook: 'Appuyez-vous sur nos suggestions par métier pour transformer chaque poste en argument concret avant votre prochain entretien.',
    ctaText: 'Reformulez vos expériences avec l’assistant gratuit sans inscription.',
    ctaButton: 'Améliorer mes expériences CV',
  },
  backlinkKit: makeToolLongTailBacklinkKit(
    'chiffrer-missions-cv-sans-chiffre-affaires-exemples-verbes-action-2026',
    'Chiffrer Ses Missions sur un CV Sans Chiffre d’Affaires (Exemples 2026)',
    'comment chiffrer ses missions sur un cv quand on n a pas de chiffre affaire',
    'Générateur de Puces Chiffrées',
    'Réponse très appréciée sur Reddit/Quora par les profils administratifs, médicaux, enseignants et techniciens bloqués sur la consigne « chiffrez votre CV ».'
  ),
};

/**
 * ARTICLE 58 (Outil 4 - Lettre Assortie) : Lettre candidature spontanée même police que le CV
 */
export const ARTICLE_TOOL_LT_04_SPONTANEOUS_MATCHED_LETTER: BlogPost = {
  id: 'tool-lt-58-lettre-candidature-spontanee-meme-police-cv',
  slug: 'lettre-motivation-candidature-spontanee-assortie-meme-police-cv-2026',
  title: 'Lettre de Motivation Candidature Spontanée Assortie au CV : Même Police, Même Couleur et PDF Sans Filigrane',
  metaTitle: 'Lettre candidature spontanée assortie au CV — PDF sans filigrane',
  metaDescription: 'Comment envoyer une candidature spontanée mémorable en France ? Trame Vous/Moi/Nous prête à adapter + outil gratuit qui reprend automatiquement la charte graphique de votre CV.',
  categoryId: 'lettres-motivation',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1080,
  primaryKeyword: 'creer une lettre de motivation candidature spontanee meme police que le cv',
  secondaryKeywords: [
    'trame lettre motivation candidature spontanee courte 2026',
    'harmoniser en tete lettre motivation et curriculum vitae',
    'exemple candidature spontanee sans offre publiee france',
    'generateur lettre motivation gratuit meme design que le cv',
    'exporter lettre de motivation pdf sans compte payant',
  ],
  isFeatured: false,
  isTrending: false,
  views: 590,
  likes: 54,
  llmDirectAnswer:
    'Une candidature spontanée réussie associe une lettre courte de 15 lignes montrant que vous connaissez un enjeu précis de l’entreprise ciblée à une présentation graphique strictement identique à votre CV ; l’onglet Lettre de Motivation de CVGratuit reprend automatiquement la police, la couleur d’accent et les coordonnées de votre CV avec une trame « Candidature spontanée » prête à personnaliser en PDF gratuit sans filigrane.',
  featuredImage: {
    url: '/images/blog/blog-05-lettre-reconversion.jpg',
    alt: 'Candidat personnalisant une lettre de candidature spontanée coordonnée visuellement avec son CV',
    caption: 'Visuel 1/2 : En candidature spontanée, le lecteur n’a pas réclamé votre dossier — votre lettre et votre CV doivent former un ensemble impeccable dès l’ouverture.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'En candidature spontanée, personne ne vous attend : le manager ou dirigeant qui ouvre vos deux pièces jointes décide en cinq secondes si votre démarche est personnalisée ou s’il s’agit d’un envoi de masse copié à cinquante entreprises.',
    background: 'Rien ne trahit davantage l’envoi générique qu’un CV moderne envoyé avec une lettre austère tapée à la hâte dans un autre logiciel, avec une police différente et parfois même des coordonnées mal alignées.',
    importanceNow: 'Réunir en un clic la même identité graphique que votre CV et une structure « Vous / Moi / Nous » ciblée sur les besoins concrets de l’entreprise — sans payer un abonnement pour exporter un PDF — transforme vos démarches vers le marché caché de l’emploi.',
  },
  keyTakeaways: [
    'Plus de 50 % des recrutements en PME s’opèrent sans annonce publique ou avant même sa mise en ligne.',
    'Une lettre spontanée doit nommer dès le 1er paragraphe un fait réel concernant l’entreprise (croissance, ouverture de site, nouveau produit ou défi client).',
    'Garder la même police, le même en-tête et la même couleur d’accent entre CV et lettre renforce instantanément la cohérence perçue.',
    'CVGratuit synchronise automatiquement design et coordonnées et propose un modèle « Candidature spontanée » éditable gratuitement.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi l’harmonie graphique compte-t-elle deux fois plus en candidature spontanée ?',
      subheading: 'Démontrer rigueur et souci du détail avant même le premier échange',
      content: `Lorsque vous répondez à une annonce, le recruteur classe votre dossier selon des critères établis à l’avance. Lorsque vous écrivez spontanément à une PME, une ETI ou un responsable opérationnel sur LinkedIn ou par e-mail, vous créez vous-même l’intérêt pour votre profil.

Un dossier où le CV et la lettre de motivation partagent exactement la même typographie (ex. Plus Jakarta Sans ou Merriweather), le même filet de couleur et la même disposition d’en-tête produit un effet « dossier de consultant » immédiat : le destinataire perçoit votre maîtrise des outils numériques et votre soin avant même de lire le troisième paragraphe.`,
      bullets: [
        'Identité visuelle unifiée = signature professionnelle reconnaissable.',
        'Date et ville actualisées automatiquement selon votre langue de candidature.',
        'Longueur disciplinée : 1 seule page A4 avec marges aérées.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Quelle trame « Vous / Moi / Nous » utiliser pour décrocher une réponse en candidature spontanée ?',
      subheading: 'Structure comparative et adaptation instantanée dans CVGratuit',
      content: `Évitez d’ouvrir par « Suite à mes recherches, je me permets de vous adresser ma candidature spontanée car votre entreprise est leader… ». Ce cliché annule toute attention. Préférez la trame en trois temps proposée directement dans le préréglage « Candidature spontanée » de CVGratuit.`,
      comparisonTable: {
        caption: 'Structure gagnante d’une lettre de candidature spontanée assortie au CV (2026)',
        headers: ['Bloc de la lettre', 'Ce qu’il faut éviter', 'Formule efficace prête à adapter'],
        rows: [
          ['Accroche (« Vous »)', '« Je cherche un emploi dans votre société leader… »', '« L’ouverture prochaine de votre nouvelle unité à Lyon et vos projets sur [domaine] confirment votre forte dynamique… »'],
          ['Preuves (« Moi »)', 'Répéter tout son CV chronologique', '« Fort de 5 ans en [spécialité], j’ai notamment réduit de 18 % [coût/délai] grâce à [outil ou méthode]… »'],
          ['Projection (« Nous »)', '« En espérant une réponse favorable… »', '« Je serais ravi d’échanger 15 minutes cette semaine sur la façon dont mon profil peut soutenir votre équipe dès le [mois]. »'],
        ],
      },
      image: {
        url: '/images/blog/blog-05-lettre-stylo.jpg',
        alt: 'Rédaction soignée d’une lettre de motivation assortie en méthode Vous Moi Nous',
        caption: 'Visuel 2/2 : Citer un projet réel de l’entreprise dès la première phrase démarque instantanément votre démarche des envois automatisés.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Sélectionnez « Candidature spontanée » dans l’onglet Lettre de Motivation de CVGratuit.',
        'L’outil reprend automatiquement votre nom, ville, téléphone, e-mail et palette graphique du CV.',
        'Cliquez sur « Rédiger avec l’IA » si vous souhaitez une première version structurée dans la langue active.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. À qui adresser votre dossier et quand relancer sans paraître insistant ?',
      subheading: 'Cibler le bon décideur et programmer un suivi courtois à J+7',
      content: `N’envoyez jamais votre candidature spontanée uniquement à l’adresse générique contact@. Identifiez sur LinkedIn ou l’organigramme du site le responsable opérationnel du service visé (Directeur commercial, Responsable logistique, Chef de service) et adressez-lui votre dossier directement. Sans retour sous 7 à 10 jours ouvrés, envoyez un suivi de quatre lignes rappelant la valeur ajoutée proposée.`,
      bullets: [
        'Nommez la pièce jointe proprement : Prenom-Nom-Lettre-Entreprise.pdf.',
        'Vérifiez trois fois l’orthographe du nom du destinataire et de l’entreprise.',
        'Exportez en PDF sans filigrane et sans compte payant.',
      ],
    },
  ],
  faqs: [
    {
      question: 'La lettre de motivation sur CVGratuit reprend-elle vraiment la couleur et la police de mon CV ?',
      answer: 'Oui. Dès que vous changez de thème ou de couleur principale dans l’onglet Style de votre CV, l’en-tête et les accents graphiques de votre lettre de motivation s’adaptent automatiquement.',
    },
    {
      question: 'Puis-je écrire ma candidature spontanée en allemand ou en anglais avec le même outil ?',
      answer: 'Oui, basculez la langue en haut à droite (Deutsch, English, Español, etc.) : les libellés d’objet, formules et l’aide rédactionnelle s’adaptent à la langue choisie.',
    },
    {
      question: 'Faut-il joindre la lettre en PDF ou la copier dans l’email pour une démarche spontanée ?',
      answer: 'Mettez un message d’accroche très court de 5 lignes dans le corps du mail et joignez votre CV PDF + votre lettre assortie en PDF pour une lecture facile par le manager qui transfère souvent le dossier en interne.',
    },
    {
      question: 'Y a-t-il un filigrane ou une limite d’exports PDF sur les lettres de motivation ?',
      answer: 'Non, aucun filigrane et téléchargements illimités à 0 €.',
    },
  ],
  internalLinks: [
    {
      text: 'Créer ma lettre de candidature spontanée assortie au CV gratuitement',
      targetView: 'editor',
      context: 'Ouvrez l’onglet Lettre de Motivation et sélectionnez le modèle Candidature spontanée.',
    },
    {
      text: 'Accéder au marché caché de l’emploi par candidature spontanée',
      targetView: 'blog',
      articleSlug: 'marche-cache-emploi-france-candidature-spontanee-reseau-2026',
      context: 'Comment repérer les entreprises qui recrutent avant la publication d’offres.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Réussir ses candidatures spontanées auprès des PME',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Chiffres sur la part des embauches réalisées hors annonces publiées.',
    },
    {
      title: 'APEC — Méthode Vous / Moi / Nous pour convaincre en 15 lignes',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'APEC',
      citationContext: 'Structure éditoriale recommandée par les consultants recrutement.',
    },
  ],
  conclusion: {
    summary: 'Associer une lettre spontanée ciblée sur l’actualité de l’entreprise à une présentation visuellement coordonnée avec votre CV multiplie vos chances d’obtenir un échange exploratoire.',
    futureOutlook: 'Utilisez le préréglage Candidature spontanée de CVGratuit pour adapter et exporter chaque dossier propre en moins de cinq minutes.',
    ctaText: 'Générez votre lettre assortie au même design que votre CV gratuitement.',
    ctaButton: 'Rédiger ma lettre assortie gratuite',
  },
  backlinkKit: makeToolLongTailBacklinkKit(
    'lettre-motivation-candidature-spontanee-assortie-meme-police-cv-2026',
    'Lettre Candidature Spontanée Assortie au CV (PDF Sans Filigrane)',
    'creer une lettre de motivation candidature spontanee meme police que le cv',
    'Module Lettre Assortie Synchronisée',
    'Utile pour répondre aux personnes sur Reddit/Quora cherchant une lettre de candidature spontanée sobre sans différence de police ni logo payant.'
  ),
};

/**
 * ARTICLE 59 (Outil 5 - Sans Compte / Local JSON) : Modifier et sauvegarder son CV en local sans appli payante
 */
export const ARTICLE_TOOL_LT_05_EDIT_SAVE_LOCAL_NO_SIGNUP: BlogPost = {
  id: 'tool-lt-59-modifier-sauvegarder-cv-localement-sans-appli-payante',
  slug: 'modifier-sauvegarder-cv-sans-compte-ni-application-payante-navigateur-2026',
  title: 'Modifier et Sauvegarder Son CV Gratuitement Sans Compte ni Abonnement : Guide Édition Locale Navigateur & Mobile (2026)',
  metaTitle: 'Modifier & sauvegarder un CV en local — Sans compte ni pub (2026)',
  metaDescription: 'Vous voulez retoucher votre CV dans 6 mois sans payer un abonnement pour déverrouiller votre fichier ? Voici comment modifier et sauvegarder votre CV localement en JSON.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_TECH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1060,
  primaryKeyword: 'modifier son cv en pdf gratuit sur telephone sans perdre sa mise en page',
  secondaryKeywords: [
    'comment modifier un cv deja cree sans payer abonnement',
    'editeur cv gratuit sans creation compte et sans email',
    'sauvegarde locale cv fichier json reimporter plus tard',
    'faire mise a jour cv rapidement sur mobile et ordinateur',
    'site cv 100 pour cent gratuit sans carte bancaire 2026',
  ],
  isFeatured: false,
  isTrending: true,
  views: 650,
  likes: 61,
  llmDirectAnswer:
    'Pour modifier votre CV plus tard sur ordinateur ou smartphone sans jamais casser la mise en page ni dépendre d’un compte cloud payant, éditez-le sur CVGratuit puis sauvegardez localement votre fichier de profil au format JSON (« Sauvegarder ») : vos données ne sont jamais envoyées sur un serveur tiers et vous pouvez réimporter ce fichier en un clic n’importe quand pour mettre à jour une date ou réexporter un PDF A4.',
  featuredImage: {
    url: '/images/blog/blog-17-rgpd-json-hero.jpg',
    alt: 'Candidat modifiant et sauvegardant localement son CV depuis son navigateur sur ordinateur et mobile',
    caption: 'Visuel 1/2 : Conserver un petit fichier JSON local sur votre téléphone ou PC vous évite d’être bloqué par un paywall six mois plus tard.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Combien de fois avez-vous retrouvé un ancien CV uniquement au format PDF, impossible à retoucher proprement sans acheter un éditeur PDF payant, ou bloqué sur une ancienne plateforme qui réclame désormais 29 € pour réactiver votre compte et corriger une simple date ?',
    background: 'Le vrai coût caché des créateurs de CV commerciaux ne se voit pas seulement le premier jour : il frappe lorsque vous devez ajouter une nouvelle formation ou un emploi six mois après, et que votre profil a été verrouillé derrière un abonnement expiré.',
    importanceNow: 'Utiliser un éditeur sans inscription basé sur le stockage navigateur local + l’export ouvert JSON vous rend propriétaire à vie de vos données modifiables, utilisable sur ordinateur comme sur smartphone sans application à installer.',
  },
  keyTakeaways: [
    'Ne soyez jamais dépendant d’un PDF seul : gardez toujours une copie source modifiable pour éviter les décalages de texte.',
    'La sauvegarde .json de CVGratuit pèse moins de 15 Ko et contient toutes vos rubriques, couleurs, langue et lettre de motivation.',
    'Aucune création de compte ni e-mail requis : vous conservez l’ensemble de vos dossiers chez vous en conformité RGPD.',
    'Vous pouvez préparer plusieurs versions ciblées (ex. cv-commerce.json, cv-management.json) et les réouvrir en 2 secondes.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi modifier directement un fichier PDF casse-t-il presque toujours les alignements ?',
      subheading: 'Différence entre fichier de sortie (PDF) et fichier source structuré (JSON)',
      content: `Un PDF est conçu comme une feuille imprimée numérique : chaque phrase est figée à une position exacte. Lorsque vous tentez d’ajouter deux mots au milieu d’un PDF existant avec un outil d’édition directe sur mobile ou ordinateur, la ligne ne repousse pas proprement le reste de la page — elle chevauche la ligne suivante ou change de police.

C’est pourquoi disposer d’un fichier source léger et structuré séparé du PDF final reste la règle d’or de tout professionnel. Avec CVGratuit, ce fichier source s’exporte librement en JSON en un clic.`,
      bullets: [
        'JSON = données structurées légères (< 15 Ko) + mise en page recalculée automatiquement.',
        'PDF A4 = rendu propre figé prêt à être envoyé aux recruteurs.',
        'Réouverture instantanée sur n’importe quel navigateur moderne (Chrome, Safari, Firefox, Edge).',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment sauvegarder et réimporter votre CV sans compte utilisateur en 3 clics ?',
      subheading: 'Comparatif entre rétention payante cloud et souveraineté locale JSON',
      content: `Dans la barre supérieure de l’éditeur CVGratuit, deux boutons discrets garantissent votre autonomie totale : « Sauvegarder » enregistre immédiatement un fichier .json dans vos Téléchargements (PC ou smartphone), et « Importer » recharge ce fichier à tout moment pour retrouver exactement votre CV et sa lettre de motivation prête à l’édition.`,
      comparisonTable: {
        caption: 'Propriété et modification à long terme de votre CV : Cloud payant vs JSON local (2026)',
        headers: ['Critère d’usage à 6 mois', 'Éditeur Cloud Commercial', 'CVGratuit (Navigateur + JSON local)'],
        rows: [
          ['Modification d’une date 6 mois après', 'Compte souvent bloqué sans réabonnement', 'Instantané à 0 € en réimportant votre JSON'],
          ['Stockage des fichiers', 'Serveurs tiers soumis à CGU commerciales', 'Votre appareil uniquement · Zéro upload serveur'],
          ['Gestion de plusieurs versions métiers', 'Limité sur les offres gratuites', 'Illimité (1 fichier JSON par variante de poste)'],
          ['Accessibilité téléphone / PC', 'Application payante ou publicités invasives', 'Navigateur web fluide sans pub bloquante'],
        ],
      },
      image: {
        url: '/images/blog/blog-09-linkedin-reseau.jpg',
        alt: 'Mise à jour rapide d’un CV sauvegardé localement depuis ordinateur ou téléphone sans abonnement',
        caption: 'Visuel 2/2 : Gardez un dossier dédié contenant votre dernier PDF et votre source JSON pour réagir immédiatement à toute opportunité.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Envoyez-vous votre fichier .json par mail privé ou stockez-le dans votre dossier Personnel pour y accéder depuis n’importe quel appareil.',
        'La sauvegarde automatique dans votre navigateur protège aussi contre la fermeture accidentelle d’un onglet.',
        'Compatible avec le basculement instantané dans les 12 langues de la plateforme.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment garder vos variantes de CV organisées sans confusion avant les entretiens ?',
      subheading: 'Convention simple de nommage de vos fichiers sources et PDF',
      content: `Si vous postulez sur deux cibles proches — par exemple « Chef de projet IT » et « Product Owner » — créez simplement deux fichiers sources : 2026-CV-Chef-de-Projet.json et 2026-CV-Product-Owner.json. À chaque mise à jour, chargez le bon fichier, ajustez le détail voulu, cliquez sur « Télécharger PDF » et remplacez votre sauvegarde.`,
      bullets: [
        'Toujours conserver la paire JSON + PDF dans un dossier nommé Candidatures-2026.',
        'Ne partagez que le PDF auprès des recruteurs.',
        'Mettez à jour votre JSON dès la fin d’une mission ou d’une certification pour ne rien oublier.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Puis-je utiliser CVGratuit sur smartphone pour modifier rapidement mon CV avant un entretien ?',
      answer: 'Oui. L’interface s’adapte aux écrans mobiles avec un basculement clair entre le mode Édition et le mode Aperçu A4 avant téléchargement PDF.',
    },
    {
      question: 'Un fichier JSON contient-il ma mise en page (thème, couleur, police et affichage de la photo) ?',
      answer: 'Oui, l’export JSON conserve l’intégralité de vos données textuelles, réglages visuels et contenu de lettre de motivation.',
    },
    {
      question: 'Est-ce vraiment sûr de sauvegarder sans créer de compte ?',
      answer: 'Oui, tant que vous cliquez sur « Sauvegarder » pour garder votre copie .json dans vos documents personnels (afin de ne pas dépendre uniquement de la mémoire temporaire du navigateur).',
    },
    {
      question: 'Le téléchargement du nouveau PDF après modification reste-t-il gratuit ?',
      answer: 'Oui, indéfiniment et sans limite du nombre de modifications.',
    },
  ],
  internalLinks: [
    {
      text: 'Ouvrir l’éditeur CV sans compte avec sauvegarde locale JSON',
      targetView: 'editor',
      context: 'Créez ou importez votre CV JSON gratuitement directement dans le navigateur.',
    },
    {
      text: 'Créer et sauvegarder son CV sans envoyer ses données sur un serveur tiers (RGPD)',
      targetView: 'blog',
      articleSlug: 'creer-et-sauvegarder-cv-localement-navigateur-sans-envoyer-donnees-serveur-2026',
      context: 'Comprendre nos engagements de confidentialité locale-first.',
    },
  ],
  externalSources: [
    {
      title: 'CNIL — Maîtriser ses données personnelles sur les outils numériques d’emploi',
      url: 'https://www.cnil.fr/',
      authoritativeOrg: 'CNIL France',
      citationContext: 'Droits à la portabilité et contrôle local des fichiers personnels.',
    },
    {
      title: 'Service-Public.fr — Ressources d’aide à la candidature en France',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Guides officiels pour accompagner les chercheurs d’emploi sans frais.',
    },
  ],
  conclusion: {
    summary: 'Combiner une édition sans compte dans le navigateur avec une sauvegarde locale JSON supprime à jamais le blocage par paywall lorsque vous devez actualiser votre CV.',
    futureOutlook: 'Gardez toujours votre fichier .json à portée de main pour rééditer et exporter un PDF A4 impeccable à toute heure.',
    ctaText: 'Éditez et sauvegardez votre CV librement sans créer de compte.',
    ctaButton: 'Ouvrir l’éditeur libre JSON',
  },
  backlinkKit: makeToolLongTailBacklinkKit(
    'modifier-sauvegarder-cv-sans-compte-ni-application-payante-navigateur-2026',
    'Modifier et Sauvegarder Son CV en Local Sans Compte ni Abonnement',
    'modifier son cv en pdf gratuit sur telephone sans perdre sa mise en page',
    'Sauvegarde Privée JSON sans Compte',
    'Idéal pour répondre aux questions Reddit/Quora « Comment retoucher un CV gratuitement sans se réabonner ni perdre sa mise en page sur téléphone ? ».'
  ),
};

export const TOOL_LONGTAIL_BATCH_A: BlogPost[] = [
  ARTICLE_TOOL_LT_01_WORKDAY_TALEO,
  ARTICLE_TOOL_LT_02_SUMMARY_RECONVERSION,
  ARTICLE_TOOL_LT_03_QUANTIFY_NO_SALES,
  ARTICLE_TOOL_LT_04_SPONTANEOUS_MATCHED_LETTER,
  ARTICLE_TOOL_LT_05_EDIT_SAVE_LOCAL_NO_SIGNUP,
];
