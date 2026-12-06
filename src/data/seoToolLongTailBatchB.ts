import { BlogPost, BacklinkKit } from '../types/blog';

function makeToolLongTailBacklinkKitB(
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
        readyPost: `Pour répondre concrètement à « ${primaryKeyword} » sans créer de compte ni télécharger un logiciel payant : consultez ce pas-à-pas vérifié et utilisez l’outil local gratuit sur CVGratuit (${url}).`,
      },
      {
        platform: 'LinkedIn & Annuaires Outils Gratuits France',
        anchorText: `${toolLabel} sur CVGratuit`,
        targetUrl: url,
        strategyTip:
          'Insistez sur le traitement 100 % local dans le navigateur (0 €, sans inscription, zéro filigrane, export PDF A4 propre).',
        readyPost: `${title}\n\nOutil gratuit sans inscription avec données stockées uniquement dans votre navigateur :\n${url}\n\n#CVGratuit #EmploiFrance #ATS #Candidature`,
      },
    ],
  };
}

const AUTHOR_RH = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Spécialiste Outils ATS France',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement France • Audits France Travail, grande distribution, logistique & santé',
};

const AUTHOR_TECH = {
  name: 'Naveed Afzal & Équipe Éditoriale CVGratuit',
  role: 'Ingénieur Web (20+ ans) & Concepteur CVGratuit',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  credentials: 'Architecte Outils PDF Vectoriel A4 & Accessibilité RGPD · cvgratuite.netlify.app',
};

/**
 * ARTICLE 60 (Outil 6 - Presets Métiers) : Modèle CV déjà rempli vendeur, logistique ou aide-soignant
 */
export const ARTICLE_TOOL_LT_06_PREFILLED_JOB_PRESETS: BlogPost = {
  id: 'tool-lt-60-modele-cv-deja-rempli-vendeur-logistique-soignant',
  slug: 'modele-cv-deja-rempli-vendeur-logistique-soignant-gratuit-pdf-2026',
  title: 'Modèle CV Déjà Rempli Vendeur, Logistique ou Aide-Soignant : Adapter en 3 Minutes Sans Word ni Compte (2026)',
  metaTitle: 'Modèle CV déjà rempli vendeur, logistique & soignant — Gratuit PDF',
  metaDescription: 'Besoin d’un CV vendeur, préparateur de commandes ou aide-soignant sans partir d’une page blanche ? Chargez un modèle pré-rempli gratuit dans votre navigateur et exportez en PDF.',
  categoryId: 'redaction-cv',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1110,
  primaryKeyword: 'modele cv caissier vendeur logistique ou aide soignant deja rempli gratuit pdf',
  secondaryKeywords: [
    'exemple cv deja rempli a modifier gratuitement sans word',
    'cv preparateur de commandes caces pret a imprimer',
    'modele cv vendeur polyvalent caissier sans inscription',
    'exemple cv aide soignant ehpad hopital pret a remplir',
    'partir d un exemple cv metier en tension france travail',
  ],
  isFeatured: false,
  isTrending: true,
  views: 740,
  likes: 69,
  llmDirectAnswer:
    'Pour créer rapidement un CV de vendeur-caissier, préparateur de commandes CACES ou aide-soignant sans partir d’une feuille Word vide, utilisez les exemples métiers pré-remplis en un clic sur CVGratuit : chaque modèle charge directement des intitulés de poste exacts, des missions terrain réalistes et les compétences attendues (encaissement, WMS, soins d’hygiène) que vous personnalisez localement avant d’exporter en PDF A4 gratuit.',
  featuredImage: {
    url: '/images/blog/blog-18-metiers-presets-hero.jpg',
    alt: 'Candidat personnalisant un modèle de CV déjà rempli par métier directement dans son navigateur',
    caption: 'Visuel 1/2 : Charger un modèle déjà structuré selon votre filière supprime l’angoisse de la page blanche et garantit les bons mots-clés.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Quand une offre en grande distribution, en entrepôt logistique ou en établissement de santé exige une réponse le soir même, ouvrir un traitement de texte vide et chercher comment formuler « tenue de caisse » ou « accompagnement des patients » fait perdre deux heures précieuses.',
    background: 'Selon les enquêtes sur les besoins en main-d’œuvre publiées chaque année par France Travail, le commerce de détail, la logistique et le soin figurent parmi les secteurs qui recrutent le plus vite — souvent sur la lecture rapide des habilitations exactes (CACES 1-3-5, diplôme DEAS, gestes et postures) dès le haut du CV.',
    importanceNow: 'Partir d’un modèle déjà rempli avec le vocabulaire réel de votre métier, puis remplacer simplement les dates, les enseignes et vos chiffres personnels dans votre navigateur vous évite toute faute de structure et vous permet de postuler en quelques minutes sans abonnement payant.',
  },
  keyTakeaways: [
    'Ne copiez jamais un texte générique mot pour mot : servez-vous du modèle pré-rempli comme charpente pour ajuster vos enseignes, logiciels et habilitations.',
    'Les recruteurs terrain (commerce, entrepôt, santé) repèrent immédiatement les sigles conformes : TP Vendeur Conseil, CACES R489, scanner RF, DEAS, AFGSU.',
    'CVGratuit charge instantanément plusieurs profils métiers complets en local dans votre navigateur sans créer de compte.',
    'Le changement de modèle pré-rempli ou de langue s’effectue sans aucun coût caché ni blocage à l’export PDF.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi partir d’un modèle Word générique ralentit-il les candidatures en commerce, logistique et santé ?',
      subheading: 'Le piège des modèles vides qui oublient vos habilitations clés',
      content: `La majorité des modèles gratuits trouvés sur le web sont conçus pour des profils tertiaires abstraits (« Chef de projet marketing » ou « Consultant digital »). Lorsqu’un agent logistique, une hôtesse de caisse ou un aide-soignant tente de remplir ces cases génériques, le CV manque cruellement des termes concrets recherchés par les responsables d’équipe.

En chargeant directement un exemple pré-rempli aligné sur votre réalité opérationnelle — gestion de file d’attente et démarque inconnue, préparation vocale au scanner, ou transmissions ciblées en équipe pluridisciplinaire — votre document parle immédiatement le même langage que le chef de rayon ou le cadre de santé.`,
      callout: {
        type: 'stat',
        title: 'Les mots-clés qui déclenchent l’appel en moins de 72 h',
        text: 'D’après les retours d’agences d’intérim et responsables d’entrepôt ou de magasin en France, indiquer dès le haut du CV vos habilitations valides (CACES à jour, Permis B, DEAS, SST) augmente nettement la rapidité de rappel.',
        source: 'Observatoire Métiers en Tension France Travail 2026',
      },
      bullets: [
        'Commerce / Caisse : ouverture et fermeture de caisse, réassort facing, fidélisation client, encaissement TPE.',
        'Logistique / Entrepôt : prélèvement au vocal/RF, filmage palette, contrôle qualité expédition, CACES R489 cat. 1A/3/5.',
        'Soin / Aide à la personne : soins de nursing et confort, aide aux repas, transmissions écrites, respect des protocoles d’hygiène.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment charger et personnaliser un modèle métier pré-rempli en 3 minutes sur CVGratuit ?',
      subheading: 'Comparatif des éléments prêts à l’emploi par filière dans l’outil',
      content: `Dans la bibliothèque d’exemples de CVGratuit, vous sélectionnez votre domaine en un clic. Le formulaire se remplit automatiquement avec un résumé d’accroche, deux expériences types réalistes, une liste d’outils techniques et des savoir-être adaptés. Il vous suffit ensuite de remplacer les noms d’entreprises, vos dates exactes et vos propres résultats chiffrés avant de cliquer sur « Télécharger PDF ».`,
      comparisonTable: {
        caption: 'Éléments inclus dans les modèles pré-remplis Commerce, Logistique et Santé (2026)',
        headers: ['Filière cible', 'Accroche pré-structurée', 'Compétences techniques pré-listées'],
        rows: [
          ['Vendeur / Caissier / Employé libre-service', 'Accueil client, cadence caisse et tenue de rayon', 'Encaissement TPE, réassort, étiquetage, inventaire, gestion litiges'],
          ['Préparateur de commandes / Cariste', 'Productivité colis/heure et sécurité entrepôt', 'CACES R489, scanner RF/vocal, WMS, palettisation, contrôle expédition'],
          ['Aide-soignant(e) / Auxiliaire de vie', 'Bienveillance, continuité des soins et hygiène', 'Soins de confort, transmissions ciblées, ergonomie, AFGSU, protocole bionettoyage'],
        ],
      },
      image: {
        url: '/images/blog/blog-10-alternance-atelier.jpg',
        alt: 'Exemple concret de personnalisation de compétences terrain sur un modèle de CV prêt à l’emploi',
        caption: 'Visuel 2/2 : Remplacer uniquement les enseignes, dates et habilitations transforme un modèle métier en CV unique en moins de 5 minutes.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Ouvrez l’éditeur CVGratuit puis sélectionnez l’exemple le plus proche de votre poste.',
        'Remplacez obligatoirement chaque intitulé d’entreprise, ville et date par votre vrai parcours.',
        'Ajoutez une précision chiffrée simple (« 180 clients/jour », « 140 colis/h sans casse », « service de 28 résidents »).',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Quelle erreur éviter absolument lorsqu’on utilise un exemple de CV déjà rempli ?',
      subheading: 'Ne jamais laisser une ligne d’exemple non adaptée ou non maîtrisée',
      content: `L’erreur la plus fréquente consiste à oublier de modifier une compétence du modèle que vous ne possédez pas encore (par exemple laisser « CACES 5 » ou « Logiciel SAP WMS » alors que vous n’avez passé que le CACES 1). En entretien téléphonique, le recruteur pose souvent une question immédiate sur ces mentions techniques. Relisez toujours chaque puce à voix haute avant d’exporter votre PDF.`,
      bullets: [
        'Vérifiez que toutes les dates de validité (CACES, SST, permis) sont bien exactes.',
        'Supprimez tout logiciel de caisse ou de soin que vous n’avez jamais manipulé.',
        'Sauvegardez votre fichier JSON sur votre téléphone pour réactualiser votre CV à chaque nouvelle mission intérim ou CDD.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Puis-je utiliser un modèle pré-rempli CVGratuit même si je débute sans diplôme dans le secteur ?',
      answer: 'Oui. Chaque modèle peut être adapté librement : conservez les missions d’accueil, de manutention ou d’organisation que vous avez déjà pratiquées (stages, bénévolat, jobs saisonniers) et supprimez les certifications non obtenues.',
    },
    {
      question: 'Est-ce mal vu par les recruteurs de partir d’une structure d’exemple ?',
      answer: 'Non, à condition d’avoir personnalisé 100 % des noms d’entreprises, des durées et des exemples concrets avec votre propre expérience réelle.',
    },
    {
      question: 'Les modèles pré-remplis passent-ils sur les sites de grande distribution ou d’intérim ?',
      answer: 'Oui. Ils produisent un PDF texte propre lu directement par les portails de recrutement d’enseignes nationales, d’entrepôts et d’agences d’intérim.',
    },
    {
      question: 'Faut-il payer ou créer un compte pour débloquer les exemples de métiers ?',
      answer: 'Non. Tous les modèles pré-remplis et le téléchargement du PDF A4 sont entièrement gratuits sans inscription.',
    },
  ],
  internalLinks: [
    {
      text: 'Explorer tous les modèles pré-remplis par métier sur CVGratuit',
      targetView: 'editor',
      context: 'Chargez un profil métier prêt à personnaliser et téléchargez votre PDF sans compte.',
    },
    {
      text: 'Exemples de CV pré-remplis par métier en France : mode d’emploi complet',
      targetView: 'blog',
      articleSlug: 'exemples-cv-pre-remplis-par-metier-france-modifier-gratuit',
      context: 'Approfondir la personnalisation selon les secteurs qui recrutent.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Enquête Besoins en Main-d’Œuvre (BMO) et métiers qui recrutent',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Identification des filières commerce, logistique et aide à la personne en forte tension.',
    },
    {
      title: 'Service-Public.fr — Fiches métiers, certifications CACES et diplômes sanitaires',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Cadre officiel des certificats d’aptitude et qualifications réglementées.',
    },
  ],
  conclusion: {
    summary: 'Un modèle de CV déjà structuré pour la vente, la logistique ou le soin divise par quatre le temps de rédaction tout en garantissant un vocabulaire professionnel crédible.',
    futureOutlook: 'Une fois personnalisé avec vos enseignes et vos chiffres réels, votre PDF est prêt à être envoyé sur mobile ou ordinateur en moins de cinq minutes.',
    ctaText: 'Chargez un exemple adapté à votre métier et personnalisez-le gratuitement.',
    ctaButton: 'Choisir un modèle pré-rempli',
  },
  backlinkKit: makeToolLongTailBacklinkKitB(
    'modele-cv-deja-rempli-vendeur-logistique-soignant-gratuit-pdf-2026',
    'Modèle CV Déjà Rempli Vendeur, Logistique & Aide-Soignant (PDF Gratuit)',
    'modele cv caissier vendeur logistique ou aide soignant deja rempli gratuit pdf',
    'Bibliothèque Modèles Métiers Pré-remplis',
    'Parfait sur Reddit/Quora pour aider un candidat pressé en commerce, intérim logistique ou santé qui cherche un modèle propre sans Word ni abonnement.'
  ),
};

/**
 * ARTICLE 61 (Outil 7 - Personnalisation Style A4) : Police, taille et marges pour imprimer un CV propre
 */
export const ARTICLE_TOOL_LT_07_STYLE_A4_PRINT: BlogPost = {
  id: 'tool-lt-61-police-marges-couleurs-imprimer-cv-a4-sans-decalage',
  slug: 'police-marges-et-couleurs-imprimer-cv-a4-sans-decalage-page-2026',
  title: 'Quelle Police et Taille Utiliser pour Imprimer un CV A4 Propre Sans Décalage ni Page Coupée (2026)',
  metaTitle: 'Police, taille & marges CV A4 à imprimer sans décalage (2026)',
  metaDescription: 'Votre CV déborde sur une deuxième page vide ou s’imprime mal ? Découvrez les polices lisibles, contrastes et réglages A4 automatiques gratuits pour un rendu net.',
  categoryId: 'redaction-cv',
  author: AUTHOR_TECH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1050,
  primaryKeyword: 'quelle police et taille utiliser pour imprimer un cv propre sur imprimante a4',
  secondaryKeywords: [
    'cv qui deborde sur 2 pages imprimer sur une seule page a4',
    'meilleure police cv lisible ecran et papier noir et blanc',
    'couleur cv lisible si le recruteur imprime en noir et blanc',
    'aligner marges cv a4 propre sans decallage word',
    'reglage typographie et theme cv gratuit navigateur',
  ],
  isFeatured: false,
  isTrending: false,
  views: 590,
  likes: 53,
  llmDirectAnswer:
    'Pour qu’un CV s’imprime proprement sur une feuille A4 sans marge rognée ni débordement sur une deuxième page, privilégiez une police sans-empattement moderne entre 9,5 et 10,5 pt pour le texte courant, un interligne aéré et un contraste foncé lisible même en noir et blanc ; le sélecteur de thèmes et polices de CVGratuit verrouille automatiquement la grille A4 (210 × 297 mm) avant export PDF vectoriel.',
  featuredImage: {
    url: '/images/blog/blog-19-style-couleurs-hero.jpg',
    alt: 'Sélection de typographies, palettes sobres et mise en page A4 sans débordement pour impression et lecture écran',
    caption: 'Visuel 1/2 : Une hiérarchie typographique maîtrisée reste parfaitement lisible aussi bien sur un écran 13 pouces qu’imprimée en noir et blanc en entretien.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Combien de candidats découvrent trop tard, une fois arrivés en entretien d’embauche, que le recruteur tient entre ses mains un CV dont trois lignes orphelines ont basculé sur une seconde feuille blanche ou dont les titres pastel sont devenus presque invisibles à l’imprimante laser noir et blanc ?',
    background: 'Entre les réglages d’imprimante de bureau, les polices exotiques installées sur un seul ordinateur et les conversions hasardeuses depuis un éditeur texte, un mauvais choix graphique ruine la première impression en deux secondes.',
    importanceNow: 'Maîtriser trois paramètres simples — famille de police standardisée, contraste compatible noir & blanc et gabarit A4 strictement calibré — sécurise le rendu papier comme le rendu PDF sur tous les écrans.',
  },
  keyTakeaways: [
    'Utilisez une police lisible universelle (Inter, Roboto, Lato ou Georgia sobre) plutôt qu’une écriture manuscrite ou condensée difficile à déchiffrer.',
    'Ne descendez jamais sous 9 pt pour réduire votre texte de force : coupez plutôt les détails anciens de plus de 8 ans.',
    'Testez mentalement vos couleurs en niveaux de gris : évitez le texte blanc sur fond jaune, rose clair ou gris pâle.',
    'Les 6 gabarits de CVGratuit verrouillent les proportions A4 afin d’éviter les coupures hasardeuses à l’impression.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Quelle police et quelle taille garantissent une lecture fluide sur écran et papier A4 ?',
      subheading: 'Le juste équilibre entre densité d’information et confort visuel',
      content: `Sur un écran d’ordinateur portable comme sur une feuille imprimée en A4 (210 × 297 mm), l’œil humain parcourt un CV par sauts rapides de haut en bas en moins de dix secondes. Une police trop petite (8 pt) fatigue immédiatement le lecteur et finit souvent boudée, tandis qu’une police trop large (12 pt partout) repousse vos expériences essentielles vers une deuxième page.

Le compromis optimal recommandé en typographie documentaire repose sur un corps courant de 9,5 à 10,5 pt, des intitulés de rubriques entre 11 et 12,5 pt en gras franc, et votre nom en tête entre 18 et 22 pt.`,
      bullets: [
        'Inter / Sans-Serif moderne : idéale pour l’informatique, le commerce, l’ingénierie et les profils polyvalents.',
        'Classique Serif (type Georgia) : très appréciée en droit, finance, édition, enseignement ou direction administrative.',
        'Hiérarchie constante : gardez la même taille pour tous vos intitulés de postes et la même taille pour toutes vos dates.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment régler thèmes, polices et couleurs sans dérégler la mise en page A4 ?',
      subheading: 'Tableau comparatif des réglages visuels sûrs selon votre secteur et l’impression',
      content: `Avec l’outil de personnalisation visuelle de CVGratuit, vous changez de modèle (Classique, Moderne, Minimaliste, Bicolore ou Exécutif), de police et de couleur d’accent en un clic sans jamais casser vos alignements. Tous vos blocs se réorganisent proprement à l’intérieur du cadre A4 réel avant le téléchargement PDF.`,
      comparisonTable: {
        caption: 'Réglages typographiques et chromatiques recommandés pour écran + imprimante noir & blanc',
        headers: ['Élément visuel', 'Choix à privilégier (Recommandé)', 'À éviter absolument'],
        rows: [
          ['Police du corps de texte', 'Sans-serif propre (Inter / Roboto) 9,5–10,5 pt', 'Polices fantaisie, cursives ou taille < 8,5 pt'],
          ['Couleur d’accentuation', 'Bleu marine, vert forêt, bordeaux ou ardoise foncé', 'Jaune fluo, turquoise pâle ou rouge vif saturé'],
          ['Contraste texte principal', 'Noir charbon (#1E293B) sur fond blanc pur', 'Texte gris clair ou texte blanc sur photo'],
          ['Marges de sécurité A4', '12 à 18 mm tout autour de la page', 'Texte collé à 3 mm du bord (coupé à l’impression)'],
        ],
      },
      image: {
        url: '/images/blog/blog-19-style-couleurs-detail.jpg',
        alt: 'Comparaison entre une palette contrastée professionnelle et un contraste trop faible à l’impression',
        caption: 'Visuel 2/2 : Tester le contraste sur fond blanc pur évite les blocs illisibles lorsque le service RH imprime votre dossier en niveaux de gris.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Basculez entre les 6 modèles en conservant exactement le même texte saisi.',
        'Vérifiez toujours l’aperçu plein cadre A4 à droite de votre écran avant d’exporter.',
        'Limitez-vous à une seule couleur d’accent en plus du noir et du blanc.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Que faire si votre CV déborde encore de deux ou trois lignes sur la deuxième page ?',
      subheading: 'Raccourcir intelligemment plutôt que sacrifier la lisibilité',
      content: `Si votre aperçu A4 montre trois lignes isolées en haut d’une seconde page, ne réduisez jamais les marges à zéro et n’écrivez pas en microscopique. Supprimez plutôt une puce redondante sur un ancien poste, fusionnez deux compétences similaires sur la même ligne, ou abaissez légèrement l’accroche de quatre lignes à trois phrases précises.`,
      bullets: [
        'Retirez « Collège / Brevet » dès que vous avez un Bac+2 ou plus de 3 ans d’expérience.',
        'Regroupez les emplois étudiants vieux de plus de 7 ans sur une ligne synthétique.',
        'Consultez notre guide dédié pour compresser un CV sur 1 page A4 sans perdre d’informations.',
      ],
    },
  ],
  faqs: [
    {
      question: 'La couleur du CV gêne-t-elle les logiciels ATS ?',
      answer: 'Non, tant que le texte reste du véritable texte vectoriel contrasté sur fond uni et non une image aplatie.',
    },
    {
      question: 'Quelle est la couleur la plus polyvalente en France si j’hésite ?',
      answer: 'Le bleu nuit (#1E3A8A) ou l’ardoise foncée (#334155) fonctionnent dans quasiment tous les secteurs tout en s’imprimant parfaitement en noir et blanc.',
    },
    {
      question: 'Puis-je changer de modèle ou de police après avoir rempli tout mon CV ?',
      answer: 'Oui. Sur CVGratuit, vos données sont indépendantes du design : vous pouvez tester les 6 thèmes et changer de couleur à tout moment sans rien ressaisir.',
    },
    {
      question: 'Le PDF téléchargé respecte-t-il exactement les dimensions A4 françaises ?',
      answer: 'Oui, l’export produit un document calibré A4 (210 × 297 mm) prêt pour l’envoi par e-mail comme pour l’impression immédiate.',
    },
  ],
  internalLinks: [
    {
      text: 'Tester les 6 modèles A4, polices et palettes sobres sur CVGratuit',
      targetView: 'editor',
      context: 'Ajustez la mise en page en temps réel et contrôlez l’aperçu A4 avant export PDF.',
    },
    {
      text: 'Faire tenir son CV sur une seule page A4 sans réduire la police à une taille illisible',
      targetView: 'blog',
      articleSlug: 'faire-tenir-cv-sur-une-page-a4-sans-reduire-police-illisible-2026',
      context: 'Astuces de concision pour supprimer les lignes orphelines sur la page 2.',
    },
  ],
  externalSources: [
    {
      title: 'APEC — Conseils de présentation et lisibilité d’un CV efficace',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'APEC France',
      citationContext: 'Recommandations de clarté visuelle pour faciliter la lecture en 10 secondes par les recruteurs.',
    },
    {
      title: 'ISO 216 (Format A4 210 × 297 mm) — Norme standard documentaire en Europe',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Standards Administratifs Europe',
      citationContext: 'Respect du gabarit d’impression standard en France et dans l’Union européenne.',
    },
  ],
  conclusion: {
    summary: 'Une police sans-serif propre autour de 10 pt, un fort contraste sur fond blanc et un gabarit A4 verrouillé assurent un CV impeccable à l’écran comme sur papier.',
    futureOutlook: 'Testez librement le modèle le plus adapté à votre secteur et exportez votre PDF net sans décalage.',
    ctaText: 'Ajustez votre modèle, votre police et votre couleur en un clic.',
    ctaButton: 'Personnaliser mon style A4',
  },
  backlinkKit: makeToolLongTailBacklinkKitB(
    'police-marges-et-couleurs-imprimer-cv-a4-sans-decalage-page-2026',
    'Police, Taille et Marges pour Imprimer un CV A4 Propre (2026)',
    'quelle police et taille utiliser pour imprimer un cv propre sur imprimante a4',
    'Personnalisation Modèles A4 & Typographie',
    'Idéal pour répondre aux utilisateurs sur Reddit/Quora qui galèrent avec Word qui décale tout sur 2 pages au moment d’imprimer en PDF.'
  ),
};

/**
 * ARTICLE 62 (Outil 8 - Bascule Photo 1 Clic & Texte Brut) : Enlever ou mettre une photo sur un CV
 */
export const ARTICLE_TOOL_LT_08_PHOTO_TOGGLE_LAW: BlogPost = {
  id: 'tool-lt-62-enlever-ajouter-photo-cv-un-clic-loi-l1132-1',
  slug: 'enlever-ou-ajouter-photo-cv-en-un-clic-loi-non-discrimination-2026',
  title: 'Enlever ou Ajouter la Photo sur Son CV en 1 Clic Selon l’Offre : Droit du Travail France & Export Sans Reconstruire (2026)',
  metaTitle: 'Enlever ou mettre une photo sur son CV en 1 clic (France 2026)',
  metaDescription: 'Faut-il laisser ou retirer votre photo selon l’entreprise (France vs international, secteur public, grands groupes) ? Activez ou masquez la photo sans casser votre CV.',
  categoryId: 'entretien-embauche',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1080,
  primaryKeyword: 'enlever photo sur cv ou mettre photo professionnelle selon offre france',
  secondaryKeywords: [
    'retirer photo sur un cv deja fait sans tout refaire',
    'photo obligatoire sur cv en france code du travail l1132-1',
    'postuler sans photo france etranger anglo saxon',
    'verifier rendu texte brut sans image pour logiciel rh',
    'bascule photo cv gratuit navigateur sans recadrer',
  ],
  isFeatured: false,
  isTrending: false,
  views: 620,
  likes: 57,
  llmDirectAnswer:
    'En France, la photo sur un CV n’est jamais obligatoire légalement (article L1132-1 du Code du travail sur la non-discrimination), mais certaines candidatures internationales ou anonymisées l’interdisent tandis que certains emplois en accueil ou vente la tolèrent ; avec le bouton photo en un clic de CVGratuit, vous pouvez générer instantanément une version avec photo et une version sans photo depuis le même dossier sans casser la mise en page.',
  featuredImage: {
    url: '/images/blog/blog-20-photo-cv-hero.jpg',
    alt: 'Comparaison entre un CV avec photo professionnelle et le même CV épuré sans photo prêt à l’export',
    caption: 'Visuel 1/2 : Pouvoir basculer avec ou sans photo depuis une source unique évite de maintenir deux fichiers Word séparés.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Vous venez de fignoler votre CV sur mesure avec votre portrait, puis une offre de stage, un cabinet britannique à Paris ou un concours du secteur public précise en bas de page : « Merci de transmettre un CV anonyme / sans photo ». Sur un logiciel classique, supprimer le bloc photo laisse un énorme trou blanc en haut à gauche.',
    background: 'Le marché français reste particulier : si environ deux tiers des CV reçus en PME comportent encore un portrait, de plus en plus de grands groupes, de multinationales anglo-saxonnes et d’administrations encouragent la candidature sans photo afin de lutter contre les biais inconscients et se conformer pleinement au principe de non-discrimination.',
    importanceNow: 'Disposer d’un interrupteur qui réorganise automatiquement l’en-tête avec ou sans photo, combiné à un contrôle du texte brut lu par les robots, vous permet d’adapter votre dossier à chaque recruteur en cinq secondes.',
  },
  keyTakeaways: [
    'En droit français (article L1132-1 du Code du travail), aucune entreprise ne peut exiger légalement une photo, la date de naissance ou la situation familiale sur un CV.',
    'Retirez impérativement la photo pour toute candidature aux États-Unis, au Royaume-Uni, au Canada, en Irlande ou dans la fonction publique/process anonymisés.',
    'Si vous choisissez d’inclure une photo en France, elle doit être récente, lumineuse, sur fond neutre, cadrée aux épaules — jamais un selfie ou photo découpée de soirée.',
    'L’option « Afficher / Masquer la photo » de CVGratuit réaligne instantanément l’en-tête A4 sans laisser de trou vide.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Quand faut-il garder une photo sur son CV et quand vaut-il mieux la retirer ?',
      subheading: 'Repères juridiques et usages réels par secteur et pays cible',
      content: `L’article L1132-1 du Code du travail interdit toute discrimination à l’embauche fondée sur l’apparence physique, l’âge, le sexe ou l’origine. Légalement, un CV sans photo est tout aussi valable qu’un CV avec photo sur tout le territoire français.

Dans la pratique, tout dépend de la culture de l’entreprise visée : un poste au contact direct du public en hôtellerie-restauration ou boutique de quartier accepte volontiers un portrait souriant et professionnel, alors qu’une filiale anglo-saxonne, une startup internationale ou une collectivité appliquant le CV anonyme attend l’absence totale de photographie.`,
      callout: {
        type: 'warning',
        title: 'Ne jamais envoyer un portrait amateur',
        text: 'Mieux vaut zéro photo qu’un cliché sombre, flou, recadré depuis une fête ou pris en voiture : une mauvaise image pénalise beaucoup plus qu’un en-tête purement textuel.',
        source: 'Guide Non-Discrimination & Recrutement Service-Public / Défenseur des droits',
      },
      bullets: [
        'Sans photo conseillé : Royaume-Uni, États-Unis, Canada, Irlande, cabinets de conseil internationaux, recrutements anonymes.',
        'Optionnel (au choix selon qualité de la photo) : PME françaises, commerce, immobilier, artisanat, hôtellerie.',
        'Toujours facultatif : mention de l’âge, nationalité, situation maritale ou nombre d’enfants.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment activer ou masquer la photo en 1 clic sans décaler le reste du CV ?',
      subheading: 'Comparatif entre bricolage manuel et réagencement automatique d’en-tête',
      content: `Sur CVGratuit, vous importez une fois votre photo professionnelle dans le panneau latéral. Chaque fois que vous souhaitez postuler à une offre demandant un profil sans photo (ou tester une version internationale), décochez simplement la case « Inclure la photo » : l’en-tête s’étire proprement sur toute la largeur sans aucun espace blanc disgracieux, et vos deux boutons d’export produisent deux PDF parfaits.`,
      comparisonTable: {
        caption: 'Décision rapide : Version avec photo vs Version sans photo (2026)',
        headers: ['Situation de candidature', 'Option recommandée', 'Action dans CVGratuit'],
        rows: [
          ['Offre en France (PME / Commerce / Accueil) + beau portrait', 'Avec photo nette cadrée épaules', 'Laisser « Afficher photo » cochée'],
          ['Poste au Royaume-Uni, USA, Canada ou multinationale EN', 'Sans photo (norme anti-biais stricte)', 'Décocher en 1 clic avant export PDF'],
          ['Concours, secteur public ou offre « CV anonyme »', 'Sans photo ni âge ni adresse précise', 'Décocher photo + retirer date de naissance'],
          ['Portail ATS très ancien (test lecture robot)', 'Contrôle texte brut préalable', 'Cliquer « Copier en texte » pour vérifier l’ordre'],
        ],
      },
      image: {
        url: '/images/blog/blog-20-photo-cv-detail.jpg',
        alt: 'Rendu professionnel d’un en-tête de CV réajusté proprement avec ou sans portrait dans un éditeur A4',
        caption: 'Visuel 2/2 : L’en-tête s’adapte automatiquement lorsque la photo est désactivée, sans laisser d’espace vide.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Votre image reste stockée localement dans votre navigateur : elle n’est envoyée sur aucun serveur de reconnaissance faciale.',
        'Cliquez également sur « Copier en texte » pour vérifier que votre photo n’interfère jamais avec la lecture de votre nom et téléphone.',
        'Changez de langue vers l’anglais (EN) en un clic et décochez la photo pour vos candidatures UK/US.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Quelles autres informations personnelles faut-il éviter de mettre sur un CV en 2026 ?',
      subheading: 'Protection de la vie privée et lutte contre l’usurpation d’identité',
      content: `En plus du caractère facultatif de la photo, ne mentionnez jamais votre numéro de Sécurité sociale, votre numéro de pièce d’identité ni même l’adresse complète de votre domicile (rue et numéro d’étage). La simple mention « Lyon (69) » ou « Île-de-France — Mobilité nationale » suffit largement au recruteur tout en protégeant vos données personnelles en cas de fuite sur un site d’annonces.`,
      bullets: [
        'Indiquez uniquement Ville + Code postal (ex. Nantes 44000), téléphone portable et e-mail professionnel.',
        'Remplacez l’âge exact par le nombre d’années d’expérience utile (« 6 ans d’expérience »).',
        'Ajoutez le lien de votre profil LinkedIn ou portfolio professionnel si pertinent.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Un recruteur en France peut-il refuser mon dossier uniquement parce qu’il n’y a pas de photo ?',
      answer: 'Légalement non, car cela constituerait une pratique discriminatoire au regard de l’article L1132-1 du Code du travail. En pratique, un CV clair et chiffré sans photo obtient tout autant d’entretiens dans la grande majorité des métiers.',
    },
    {
      question: 'Ma photo est-elle envoyée sur Internet lorsque je la charge dans CVGratuit ?',
      answer: 'Non. Elle est lue localement par votre navigateur et intégrée directement au moment où vous générez votre PDF sur votre appareil.',
    },
    {
      question: 'Comment savoir si mon CV reste lisible une fois la photo retirée ?',
      answer: 'L’aperçu en temps réel à droite de l’écran vous montre immédiatement la nouvelle mise en page A4 avant de télécharger.',
    },
    {
      question: 'Quel format d’image faut-il importer si je mets une photo ?',
      answer: 'Un fichier JPG ou PNG net de face, bien éclairé, sur mur clair ou neutre ; l’éditeur le recadre proprement selon le modèle choisi.',
    },
  ],
  internalLinks: [
    {
      text: 'Tester la bascule Photo Avec / Sans en un clic sur CVGratuit',
      targetView: 'editor',
      context: 'Générez instantanément deux PDF adaptés à la France et à l’international.',
    },
    {
      text: 'CV avec ou sans photo en France : ce que dit le droit du travail',
      targetView: 'blog',
      articleSlug: 'cv-avec-ou-sans-photo-france-droit-travail-rendu-a4-2026',
      context: 'Détails réglementaires et conseils de cadrage photo professionnel.',
    },
    {
      text: 'Corriger un CV PDF dont le copier-coller produit du texte illisible',
      targetView: 'blog',
      articleSlug: 'corriger-cv-pdf-texte-illisible-copier-coller-ats-recruteur-2026',
      context: 'Vérifier le texte brut extrait par les logiciels RH.',
    },
  ],
  externalSources: [
    {
      title: 'Code du travail — Article L1132-1 sur la non-discrimination à l’embauche',
      url: 'https://www.legifrance.gouv.fr/',
      authoritativeOrg: 'Légifrance',
      citationContext: 'Cadre légal français garantissant l’absence d’obligation concernant l’apparence physique ou l’âge.',
    },
    {
      title: 'Service-Public.fr — Informations autorisées et interdites lors d’un recrutement',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Rappel des droits des candidats concernant la vie privée sur le CV.',
    },
  ],
  conclusion: {
    summary: 'Pouvoir activer ou masquer la photo d’un clic tout en réalignant automatiquement l’en-tête A4 vous permet de répondre sans friction à toutes les exigences en France comme à l’étranger.',
    futureOutlook: 'Exportez une version internationale sans photo en moins de dix secondes sans jamais dupliquer vos fichiers de travail.',
    ctaText: 'Adaptez votre CV avec ou sans photo en un clic gratuitement.',
    ctaButton: 'Gérer la photo de mon CV',
  },
  backlinkKit: makeToolLongTailBacklinkKitB(
    'enlever-ou-ajouter-photo-cv-en-un-clic-loi-non-discrimination-2026',
    'Enlever ou Ajouter la Photo sur Son CV en 1 Clic (France 2026)',
    'enlever photo sur cv ou mettre photo professionnelle selon offre france',
    'Bascule Photo 1 Clic & Confidentialité',
    'Très utile pour répondre aux débats récurrents sur r/france et r/conseilboulot concernant l’obligation ou non de la photo sur un CV en France.'
  ),
};

/**
 * ARTICLE 63 (Outil 9 - Barre de Complétion 7 Points) : Vérifier qu'il ne manque rien avant d'envoyer par email
 */
export const ARTICLE_TOOL_LT_09_CHECKLIST_PRE_SEND: BlogPost = {
  id: 'tool-lt-63-checklist-avant-envoyer-cv-par-email-7-points',
  slug: 'checklist-avant-envoyer-cv-par-email-7-points-oubli-frequents-2026',
  title: 'Vérifier qu’il ne Manque Rien sur Votre CV Avant d’Envoyer un E-mail de Candidature : Checklist Complète en 7 Points (2026)',
  metaTitle: 'Vérifier son CV avant envoi par email — Checklist 7 points (2026)',
  metaDescription: 'Peur d’oublier un détail fatal avant de cliquer sur Envoyer ? Contrôlez les 7 rubriques indispensables de votre CV avec la barre de complétion gratuite sans compte.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1090,
  primaryKeyword: 'verifier si il ne manque rien sur son cv avant envoyer email candidature',
  secondaryKeywords: [
    'checklist verification cv avant envoi recruteur france',
    'erreurs frequentes oublier sur un cv avant de postuler',
    'comment nommer fichier pdf cv avant envoyer par mail',
    'verification rubriques obligatoires cv complet 100 pour cent',
    'controle qualite candidature email et piece jointe pdf',
  ],
  isFeatured: false,
  isTrending: true,
  views: 670,
  likes: 64,
  llmDirectAnswer:
    'Avant d’envoyer votre CV par e-mail, vérifiez systématiquement les 7 piliers indispensables qui évitent un rejet immédiat : identité et coordonnées cliquables, titre du poste ciblé, accroche synthétique, expériences datées avec résultats, compétences techniques nommées, formation valide et langues/atouts, puis renommez votre PDF au format Prenom-Nom-CV-Poste.pdf ; la jauge de complétion temps réel de CVGratuit valide automatiquement ces 7 points à 100 % avant export.',
  featuredImage: {
    url: '/images/blog/blog-21-checklist-100-hero.jpg',
    alt: 'Candidat contrôlant la jauge de complétion à 100 % sur 7 points critiques avant l’envoi de sa candidature par email',
    caption: 'Visuel 1/2 : Atteindre 100 % sur les 7 rubriques de contrôle garantit qu’aucun détail critique n’a été laissé vide par distraction.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Envoyer un CV impeccable sur le fond, mais avec un numéro de téléphone auquel il manque un chiffre, une adresse e-mail étudiante peu sérieuse, une année de diplôme oubliée ou une pièce jointe nommée « CV_final_v3_DEF(2).pdf » reste l’une des causes les plus rageantes d’occasions manquées.',
    background: 'La fatigue après trois heures de candidatures pousse souvent à cliquer sur « Envoyer » sans relire les champs de base. Pourtant, les recruteurs reçoivent parfois plusieurs dizaines de dossiers par offre et écartent d’emblée tout fichier incomplet ou impossible à recontacter facilement.',
    importanceNow: 'S’appuyer sur une barre de complétion automatique en 7 points couplée à une liste courte de vérifications e-mail transforme ce contrôle final en un réflexe fiable de trente secondes.',
  },
  keyTakeaways: [
    'Les 7 rubriques clés vérifiées par CVGratuit représentent exactement la fiche complète attendue par tout service RH français.',
    'Un téléphone avec espaces standards (06 12 34 56 78) et un email sobre (prenom.nom@) évitent toute friction au moment de vous appeler.',
    'Renommez toujours votre PDF exporté de manière explicite : CV-Prenom-Nom-Poste.pdf avant de le joindre au message.',
    'Testez votre fichier en l’ouvrant une dernière fois depuis votre téléphone ou navigateur avant envoi.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Quels sont les 7 oublis les plus courants sur un CV envoyé dans la précipitation ?',
      subheading: 'Les erreurs matérielles qui bloquent le rappel téléphonique',
      content: `Lorsqu’un chargé de recrutement ouvre un PDF reçu par e-mail, deux catégories d’erreurs sautent immédiatement aux yeux : les champs manquants (poste ciblé absent, pas de ville ni de mobilité, aucune date sur la formation) et les scories techniques (lien hypertexte mort, faute d’orthographe sur l’intitulé de l’entreprise ciblée, ou document nommé génériquement « document1.pdf »).

La barre de progression en direct de CVGratuit contrôle en permanence la présence effective des 7 blocs fondamentaux et affiche clairement votre pourcentage d’achèvement jusqu’à 100 %.`,
      callout: {
        type: 'stat',
        title: 'Un fichier bien nommé évite de se perdre dans le dossier Téléchargements RH',
        text: 'Les chargés de recrutement téléchargent souvent 20 à 40 CV dans un même dossier local : nommer votre pièce jointe « CV-Camille-Martin-Comptable.pdf » vous rend instantanément retrouvable face aux fichiers appelés « MonCV.pdf ».',
        source: 'Bonnes pratiques Recrutement APEC / France Travail',
      },
      bullets: [
        'Oubli n°1 : Numéro de téléphone inversé ou faute dans l’adresse e-mail.',
        'Oubli n°2 : Titre du CV laissé sur un ancien métier différent de l’offre.',
        'Oubli n°3 : Compétences techniques ou langues absentes faute de temps.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment passer votre CV de 60 % à 100 % avant de rédiger votre e-mail d’accompagnement ?',
      subheading: 'Tableau de contrôle complet en 7 points avant export PDF',
      content: `Avant même d’ouvrir votre messagerie, vérifiez le tableau de bord en haut de l’éditeur CVGratuit. Dès que tous les indicateurs sont au vert, exportez votre PDF A4 sans filigrane et suivez les quatre vérifications d’envoi e-mail ci-dessous.`,
      comparisonTable: {
        caption: 'Checklist complète en 7 points + validation pièce jointe avant clic « Envoyer »',
        headers: ['Point de contrôle', 'Vérification exacte à faire', 'Impact sur votre candidature'],
        rows: [
          ['1. Identité & Coordonnées', 'Nom, tél format 06 XX..., email sobre, ville', 'Le recruteur vous rappelle sans chercher'],
          ['2. Titre professionnel', 'Intitulé exact de l’offre visée sous le nom', 'Compréhension en 2 secondes + SEO ATS'],
          ['3. Résumé d’accroche', '2 à 4 lignes avec années d’expérience et cible', 'Donne envie de lire les expériences'],
          ['4. Expériences datées', 'Mois/année début-fin + puces d’action', 'Valide la continuité du parcours'],
          ['5. Compétences (Hard Skills)', 'Logiciels, habilitations, normes nommés', 'Fait correspondre aux filtres de recherche'],
          ['6. Formation & Certifications', 'Dernier diplôme, année, établissement', 'Confirme les prérequis académiques'],
          ['7. Langues CECRL & Nom du fichier', 'Niveau réel + PDF nommé Prenom-Nom-CV.pdf', 'Image rigoureuse dès la pièce jointe'],
        ],
      },
      image: {
        url: '/images/blog/blog-29-email-candidature-hero.jpg',
        alt: 'Préparation de l’e-mail de candidature avec objet clair et CV PDF correctement nommé en pièce jointe',
        caption: 'Visuel 2/2 : Un e-mail court avec un objet explicite et un PDF proprement nommé double votre professionnalisme perçu.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Objet d’e-mail conseillé : « Candidature [Nom exact du poste] — [Prénom Nom] ».',
        'Corps du mail : 4 à 6 lignes directes + mention de disponibilité et des 2 pièces jointes (CV + lettre PDF).',
        'Faites un envoi test à votre propre adresse si vous avez un doute sur l’affichage sur smartphone.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Que vérifier une dernière fois dans l’aperçu plein écran juste après l’export ?',
      subheading: 'Le test rapide d’ouverture du PDF téléchargé',
      content: `Une fois le PDF téléchargé sur votre ordinateur ou téléphone, double-cliquez toujours dessus pour l’ouvrir avant de le glisser dans votre e-mail. Vérifiez qu’il s’agit bien du fichier fraîchement modifié (et non de la version de la semaine passée), que tout tient sur une page nette (ou deux complètes pour un profil senior) et qu’aucun accent français (é, è, à, ç) n’est altéré.`,
      bullets: [
        'Contrôlez la taille du fichier : un bon PDF vectoriel CVGratuit pèse entre 80 Ko et 600 Ko, accepté par 100 % des formulaires.',
        'Assurez-vous que vos liens cliquables (LinkedIn ou portfolio) pointent bien vers la bonne page.',
        'Enregistrez dans le même temps la sauvegarde JSON associée pour vos prochaines mises à jour.',
      ],
    },
  ],
  faqs: [
    {
      question: 'La barre de progression de CVGratuit bloque-t-elle le téléchargement si je n’atteins pas 100 % ?',
      answer: 'Non, jamais. Elle vous sert uniquement de repère bienveillant pour repérer un champ oublié avant export, mais vous restez libre de télécharger votre PDF à tout moment.',
    },
    {
      question: 'Quelle taille maximale doit faire un CV PDF pour passer sur tous les portails d’emploi ?',
      answer: 'La plupart des portails limitent la pièce jointe entre 2 Mo et 5 Mo. Un PDF vectoriel léger inférieur à 1 Mo passe partout sans délai.',
    },
    {
      question: 'Faut-il envoyer le CV en PDF ou en format Word (.docx) ?',
      answer: 'Sauf mention contraire explicite d’un cabinet demandant un Word modifiable, privilégiez toujours le format PDF qui fige fidèlement votre mise en page A4 sur tous les appareils.',
    },
    {
      question: 'Puis-je utiliser le même PDF pour répondre par mail et sur LinkedIn Easy Apply ?',
      answer: 'Oui, un PDF vectoriel léger A4 généré dans CVGratuit fonctionne à la fois en pièce jointe e-mail et sur les candidatures simplifiées LinkedIn, Indeed ou France Travail.',
    },
  ],
  internalLinks: [
    {
      text: 'Contrôler votre CV sur les 7 rubriques en direct dans CVGratuit',
      targetView: 'editor',
      context: 'Atteignez 100 % sur la barre de complétion et exportez un PDF léger A4.',
    },
    {
      text: 'Checklist détaillée des 7 rubriques complètes avant envoi',
      targetView: 'blog',
      articleSlug: 'checklist-verification-cv-complet-7-rubriques-avant-envoi',
      context: 'Relecture approfondie rubrique par rubrique.',
    },
    {
      text: '5 modèles d’objet et de corps d’e-mail pour envoyer votre CV PDF',
      targetView: 'blog',
      articleSlug: 'objet-email-corps-message-envoyer-cv-pdf-5-modeles-2026',
      context: 'Exemples prêts à copier pour accompagner votre pièce jointe.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Conseils pour finaliser et transmettre son dossier de candidature',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Critères pratiques d’envoi numérique et lisibilité des pièces jointes.',
    },
    {
      title: 'Service-Public.fr — Démarches de recherche d’emploi et candidature par voie électronique',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Repères généraux sur la formulation et l’envoi des candidatures en France.',
    },
  ],
  conclusion: {
    summary: 'Un contrôle méthodique de 30 secondes via les 7 rubriques clés et un nommage soigné du PDF suffisent à éliminer la totalité des erreurs matérielles avant envoi.',
    futureOutlook: 'Passez votre barre de complétion à 100 % et gardez l’esprit serein à chaque clic sur Envoyer.',
    ctaText: 'Vérifiez dès maintenant que votre CV ne comporte aucun oubli critique.',
    ctaButton: 'Vérifier mes 7 rubriques',
  },
  backlinkKit: makeToolLongTailBacklinkKitB(
    'checklist-avant-envoyer-cv-par-email-7-points-oubli-frequents-2026',
    'Checklist CV Avant Envoi par E-mail : les 7 Points Critiques (2026)',
    'verifier si il ne manque rien sur son cv avant envoyer email candidature',
    'Jauge de Complétion 7 Points',
    'Très utile pour aider sur Reddit r/etudiants ou r/conseilboulot les candidats stressés avant leur tout premier envoi de candidature par email.'
  ),
};

/**
 * ARTICLE 64 (Outil 10 - Langues CECRL & Soft Skills) : Noter un niveau d'anglais scolaire ou B1/B2 sans mentir
 */
export const ARTICLE_TOOL_LT_010_LANGUAGES_CECRL_HONEST: BlogPost = {
  id: 'tool-lt-64-indiquer-anglais-scolaire-b1-b2-sans-mentir-cv',
  slug: 'comment-indiquer-anglais-scolaire-b1-b2-sans-mentir-sur-cv-2026',
  title: 'Comment Noter Votre Niveau d’Anglais Scolaire ou B1/B2 sur un CV Sans Mentir ni Vous Dévaloriser (Grille CECRL 2026)',
  metaTitle: 'Noter son niveau d’anglais scolaire (A2/B1/B2) sur un CV sans mentir',
  metaDescription: 'Vous hésitez entre « anglais scolaire », « lu/écrit/parlé » ou « B1 » sur votre CV ? Remplacez les jauges floues par l’échelle officielle CECRL et nos exemples honnêtes.',
  categoryId: 'entretien-embauche',
  author: AUTHOR_RH,
  publishDate: '4 Décembre 2026',
  lastUpdated: '4 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'comment noter niveau anglais scolaire ou b1 b2 sur cv sans mentir',
  secondaryKeywords: [
    'remplacer anglais scolaire sur cv formulation professionnelle',
    'difference niveau anglais b1 b2 cv entretien france',
    'ne pas mettre de barres de progression pour langues cv',
    'indiquer niveau toeic ou cecrl sur un cv 2026',
    'valoriser anglais technique lu ecrit sans parler couramment',
  ],
  isFeatured: false,
  isTrending: false,
  views: 710,
  likes: 66,
  llmDirectAnswer:
    'Bannissez définitivement la mention « anglais scolaire » et les barres d’étoiles illisibles de votre CV : remplacez-les par un palier officiel CECRL (A2, B1 ou B2) accompagné d’un descriptif concret de votre usage réel (ex. « Anglais B1 — Lecture de documentation technique et échanges e-mails »). Le sélecteur de langues intégré à CVGratuit propose directement les niveaux normalisés A1 à C2 reconnus en France et dans toute l’Europe.',
  featuredImage: {
    url: '/images/blog/blog-22-langues-cecrl-hero.jpg',
    alt: 'Tableau de correspondance des niveaux de langues CECRL A2 à C2 utilisé pour valoriser honnêtement son anglais sur un CV',
    caption: 'Visuel 1/2 : L’échelle européenne CECRL (A2–C2) donne un repère immédiatement compréhensible aux recruteurs sans exagération risquée.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Peu de lignes sur un CV provoquent autant de sueurs froides en entretien que la mention floue « Anglais courant » ou à l’inverse le vieux réflexe « Anglais scolaire », qui donne l’impression que vous n’avez pas ouvert un texte depuis le lycée — alors que vous lisez tous les jours des guides métiers ou logiciels en anglais.',
    background: 'Depuis l’adoption généralisée du Cadre Européen Commun de Référence pour les Langues (CECRL), les services RH en France comme en Europe s’appuient sur six repères standardisés (A1 à C2) ou sur un score TOEIC récent. Mentir en inscrivant C1 vous expose à un switch brutal en anglais au bout de dix minutes d’entretien ; vous sous-vendre avec « notions » vous ferme inutilement des postes accessibles dès le niveau B1.',
    importanceNow: 'Utiliser l’échelle exacte avec une précision honnête entre l’écrit et l’oral rassure le recruteur sur votre lucidité tout en prouvant votre capacité opérationnelle sur le poste.',
  },
  keyTakeaways: [
    'Ne mettez jamais « anglais scolaire », « lu/écrit/parlé » flou ou 3 étoiles sur 5 : ces formats n’ont aucune signification standardisée ni lecture ATS.',
    'Si vous comprenez des consignes simples et rédigez des e-mails courts, vous êtes au niveau B1 (Intermédiaire) ; si vous suivez une réunion métier, vous êtes B2.',
    'Séparer la mention technique (« Anglais technique lu/écrit B2, oral B1 ») est parfaitement honnête et très apprécié en informatique, logistique ou industrie.',
    'CVGratuit propose un menu déroulant natif CECRL (A2, B1, B2, C1, C2, Natif) traduisible instantanément dans 12 langues.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi faut-il supprimer « Anglais scolaire » et les jauges graphiques de votre CV ?',
      subheading: 'Deux habitudes dépassées qui brouillent votre véritable niveau',
      content: `Écrire « Anglais scolaire » ne dit absolument rien de votre capacité aujourd’hui : pour certains candidats, cela veut dire incapable de commander un café ; pour d’autres, cela cache un niveau tout à fait honnête de lecture technique de fiches produits ou logiciels. Quant aux jauges à cinq pastilles ou pourcentages (« Anglais : 65 % »), elles sont purement subjectives et mal interprétées par les robots ATS.

En optant pour le code CECRL reconnu dans 47 pays européens (A2, B1, B2, C1, C2), vous utilisez la même grille que l’Éducation nationale, les universités, France Travail et les DRH européens.`,
      callout: {
        type: 'stat',
        title: 'Ce que mesure réellement un test de langue type TOEIC / CECRL',
        text: 'Selon les équivalences officielles du Cadre européen CECRL, un score TOEIC autour de 550–780 correspond généralement au niveau B1 (intermédiaire opérationnel), et 785–940 au niveau B2 (indépendant professionnel).',
        source: 'Conseil de l’Europe — Cadre Européen CECRL',
      },
      bullets: [
        '« Notions / Scolaire » -> Remplacez par « A2 — Niveau élémentaire / compréhension simple ».',
        '« Moyen » -> Remplacez par « B1 — Intermédiaire (e-mails simples et lecture documentation) ».',
        '« Bon niveau » -> Remplacez par « B2 — Opérationnel professionnel (échanges fluides) ».',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment traduire votre vrai niveau d’anglais en palier CECRL honnête selon votre futur poste ?',
      subheading: 'Tableau d’auto-évaluation pratique sans mensonge ni sous-estimation',
      content: `Dans la rubrique Langues de CVGratuit, vous sélectionnez votre niveau exact en un clic. Utilisez le tableau de correspondance concrète ci-dessous pour choisir le palier que vous pouvez assumer sereinement si le recruteur vous pose deux questions simples en entretien.`,
      comparisonTable: {
        caption: 'Correspondance honnête : Ce que vous savez faire vs Ce qu’il faut écrire sur le CV',
        headers: ['Capacité réelle au quotidien', 'Palier CECRL à indiquer', 'Formulation prête à copier dans CVGratuit'],
        rows: [
          ['Comprend quelques mots, documents très courts avec traducteur', 'A2 (Élémentaire)', 'Anglais — A2 (Notions opérationnelles)'],
          ['Lit la documentation, répond aux e-mails simples, se débrouille à l’oral', 'B1 (Intermédiaire)', 'Anglais — B1 (Intermédiaire · Lecture technique & e-mails)'],
          ['Mène une réunion, explique un dossier ou négocie avec aisance', 'B2 (Indépendant)', 'Anglais — B2 (Professionnel courant · TOEIC 800+)'],
          ['Travaille exclusivement en anglais avec nuance et fluidité totale', 'C1 / C2 (Avancé)', 'Anglais — C1 (Autonome avancé / Bilingue professionnel)'],
        ],
      },
      image: {
        url: '/images/blog/blog-22-langues-cecrl-detail.jpg',
        alt: 'Sélection précise des langues CECRL et savoir-être professionnels dans l’éditeur CVGratuit',
        caption: 'Visuel 2/2 : Indiquer le niveau CECRL et un usage concret inspire bien plus confiance que quatre étoiles graphiques.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Ajoutez l’année de votre score si vous avez passé le TOEIC, IELTS, Voltaire ou Linguaskill récemment.',
        'N’oubliez pas vos autres langues parlées en famille ou en mobilité (Espagnol, Arabe, Allemand, Portugais, Japonais…) : elles sont souvent un atout différenciant en relation client.',
        'Si le poste est entièrement anglophone, utilisez le sélecteur de langue CVGratuit pour produire votre CV intégralement en anglais.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment réagir honnêtement si le recruteur teste votre anglais pendant l’entretien ?',
      subheading: 'Deux phrases types qui montrent votre sérieux même en niveau B1',
      content: `Si vous avez indiqué « B1 — Lecture technique et échanges écrits » et que le recruteur engage deux minutes en anglais, restez calme et privilégiez des phrases courtes au présent et au passé simple. Même si un mot technique vous échappe, reformulez simplement ou dites avec assurance : « My written and technical reading skills are stronger, and I am actively practicing my spoken fluency every week. » Les recruteurs préfèrent cent fois un candidat B1 honnête et volontaire à un candidat prétendant être C1 qui bloque dès la première question.`,
      bullets: [
        'Préparez une présentation orale de 45 secondes en anglais simple avant chaque entretien, même si l’annonce n’insiste pas.',
        'Citez concrètement les outils ou manuels que vous consultez déjà en anglais au travail.',
        'Complétez votre rubrique Langues avec 3 à 4 Soft Skills concrètes (rigueur, esprit d’équipe, sens du service).',
      ],
    },
  ],
  faqs: [
    {
      question: 'Puis-je indiquer « B1/B2 » si mon écrit est meilleur que mon oral ?',
      answer: 'Oui. Écrire « Anglais — B2 écrit technique / B1 oral » est particulièrement apprécié dans l’industrie, l’informatique, la logistique et la comptabilité car cela témoigne d’une grande honnêteté.',
    },
    {
      question: 'Faut-il mentionner la langue française sur un CV envoyé en France ?',
      answer: 'Ce n’est pas indispensable si tout votre CV et votre scolarité sont en français, mais l’indiquer comme « Français — Langue maternelle (C2) » reste utile pour des postes internationaux ou des candidatures à l’étranger.',
    },
    {
      question: 'Un niveau B1 peut-il évoluer rapidement si je veux postuler à mieux ?',
      answer: 'Oui, quinze minutes quotidiennes d’écoute ciblée sur le vocabulaire de votre métier et la relecture à voix haute font progresser l’aisance orale en quelques semaines.',
    },
    {
      question: 'CVGratuit traduit-il automatiquement les paliers de langues si je passe mon CV en anglais ou en allemand ?',
      answer: 'Oui. L’outil adapte la présentation de la rubrique Langues et des intitulés lorsque vous changez de langue parmi les 12 langues proposées.',
    },
  ],
  internalLinks: [
    {
      text: 'Compléter vos langues CECRL et savoir-être dans CVGratuit',
      targetView: 'editor',
      context: 'Choisissez votre niveau officiel A1–C2 sans jauge illisible.',
    },
    {
      text: 'Indiquer son niveau de langue CECRL et ses soft skills sur un CV',
      targetView: 'blog',
      articleSlug: 'comment-indiquer-niveau-langue-cecrl-soft-skills-sur-cv',
      context: 'Guide complémentaire sur le choix des 4 meilleurs savoir-être.',
    },
    {
      text: 'Traduire et adapter son CV en anglais (UK / USA) sans faux-amis',
      targetView: 'blog',
      articleSlug: 'traduire-adapter-cv-anglais-uk-usa-sans-faux-amis-2026',
      context: 'Éviter les erreurs de vocabulaire lors du passage au CV anglophone.',
    },
  ],
  externalSources: [
    {
      title: 'Conseil de l’Europe — Grille officielle d’auto-évaluation du CECRL (A1 à C2)',
      url: 'https://www.coe.int/fr/web/common-european-framework-reference-languages',
      authoritativeOrg: 'Conseil de l’Europe',
      citationContext: 'Définition officielle de référence des paliers linguistiques en Europe.',
    },
    {
      title: 'Service-Public.fr — Certifications en langues vivantes et reconnaissance professionnelle',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Usage des niveaux linguistiques et certifications éligibles dans les parcours professionnels.',
    },
  ],
  conclusion: {
    summary: 'Remplacer « anglais scolaire » par un palier CECRL réaliste (A2, B1 ou B2) assorti d’un exemple concret d’usage rend votre CV plus professionnel et évite tout malaise en entretien.',
    futureOutlook: 'Sélectionnez dès maintenant votre vrai palier linguistique dans l’éditeur et exportez un CV clair conforme aux attentes françaises et européennes.',
    ctaText: 'Mettez à jour vos niveaux de langues CECRL sans étoiles illisibles.',
    ctaButton: 'Mettre à jour mes langues CECRL',
  },
  backlinkKit: makeToolLongTailBacklinkKitB(
    'comment-indiquer-anglais-scolaire-b1-b2-sans-mentir-sur-cv-2026',
    'Noter Son Niveau d’Anglais Scolaire ou B1/B2 sur un CV Sans Mentir',
    'comment noter niveau anglais scolaire ou b1 b2 sur cv sans mentir',
    'Sélecteur Langues CECRL (A1–C2)',
    'Parfait pour répondre aux questions fréquentes sur r/etudiants et Quora FR : « Comment dire que je lis l’anglais mais parle peu sans écrire anglais scolaire ? ».'
  ),
};

export const TOOL_LONGTAIL_BATCH_B: BlogPost[] = [
  ARTICLE_TOOL_LT_06_PREFILLED_JOB_PRESETS,
  ARTICLE_TOOL_LT_07_STYLE_A4_PRINT,
  ARTICLE_TOOL_LT_08_PHOTO_TOGGLE_LAW,
  ARTICLE_TOOL_LT_09_CHECKLIST_PRE_SEND,
  ARTICLE_TOOL_LT_010_LANGUAGES_CECRL_HONEST,
];
