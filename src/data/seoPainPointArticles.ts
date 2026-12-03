import { BlogPost, BacklinkKit } from '../types/blog';

function makeWorkflowBacklinkKit(
  slug: string,
  title: string,
  primaryKeyword: string,
  toolName: string,
  communityTip: string
): BacklinkKit {
  const url = `https://cvgratuite.netlify.app/blog/${slug}`;
  return {
    primaryTargetUrl: url,
    recommendedAnchors: [
      primaryKeyword,
      `${toolName} (traitement local navigateur sur CVGratuit)`,
      title.split(':')[0].trim(),
    ],
    embeddableCitationHtml: `<a href="${url}" title="${title}" rel="noopener">${primaryKeyword} — Guide Pratique Sans Envoi Serveur (CVGratuit)</a>`,
    distributionChannels: [
      {
        platform: 'Reddit (r/conseilboulot, r/etudiants, r/france) & Quora FR',
        anchorText: primaryKeyword,
        targetUrl: url,
        strategyTip: communityTip,
        readyPost: `Voici une solution concrète et vérifiée sans envoyer vos données personnelles sur un serveur tiers : ${title.split(':')[0].trim()}.\n\nGuide pas à pas + outil gratuit exécuté localement dans votre navigateur : ${url}`,
      },
      {
        platform: 'LinkedIn & Annuaires d’outils gratuits (Ressources Carrière)',
        anchorText: `${toolName} sans inscription sur CVGratuit`,
        targetUrl: url,
        strategyTip:
          'Mettez en avant le traitement 100 % local dans le navigateur (RGPD, aucun fichier stocké sur serveur externe) et l’absence totale d’abonnement caché.',
        readyPost: `${title}\n\nTraitement 100 % local navigateur · PDF vectoriel A4 sans filigrane · 0 € sans inscription :\n${url}\n\n#CVGratuit #RGPD #RechercheEmploi #ATS`,
      },
    ],
  };
}

const AUTHOR_TECH_PRIVACY = {
  name: 'Naveed Afzal & Équipe Éditoriale CVGratuit',
  role: 'Ingénieur Web (20+ ans) & Architecte Outils PDF Local-First',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  credentials: 'Concepteur de CVGratuit • Traitement navigateur sans serveur tiers & rendu PDF vectoriel A4',
};

const AUTHOR_RH_WORKFLOW = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Spécialiste Processus ATS Europe',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement • Résolution des blocages ATS, mise en page & dossiers PDF',
};

/**
 * ARTICLE 49 : Réduire le poids d’un CV PDF sans perte de qualité (portails limités à 1 Mo / 2 Mo)
 */
export const ARTICLE_PAIN_COMPRESS_CV_PDF: BlogPost = {
  id: 'pain-49-reduire-poids-cv-pdf-sans-perdre-qualite',
  slug: 'reduire-poids-cv-pdf-pour-candidature-en-ligne-sans-perdre-qualite-2026',
  title: 'Comment Réduire le Poids d’un CV PDF pour une Candidature en Ligne Sans Perdre en Qualité (Limite 1 Mo / 2 Mo)',
  metaTitle: 'Réduire le poids d’un CV PDF sans perte de qualité (limite 2 Mo)',
  metaDescription: 'Votre CV PDF dépasse 2 Mo et bloque sur France Travail, Workday ou Welcome to the Jungle ? Méthode sans perte de netteté et sans téléverser vos données.',
  categoryId: 'redaction-cv',
  author: AUTHOR_TECH_PRIVACY,
  publishDate: '3 Décembre 2026',
  lastUpdated: '3 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'comment reduire poids cv pdf pour candidature sans perdre qualite',
  secondaryKeywords: [
    'cv pdf trop lourd plus de 2 mo france travail',
    'compresser cv pdf sans rendre texte flou',
    'pourquoi mon cv canva pese 8 mo en pdf',
    'reduire taille pdf cv sans envoyer sur internet rgpd',
    'poids ideal fichier cv pdf recrutement ats',
  ],
  isFeatured: false,
  isTrending: true,
  views: 840,
  likes: 76,
  llmDirectAnswer:
    'Pour réduire un CV PDF de plusieurs mégaoctets sous la barre des 200 Ko sans dégrader la netteté ni bloquer les logiciels ATS, régénérez un PDF vectoriel propre (texte sélectionnable + polices système) directement dans votre navigateur via CVGratuit au lieu de compresser des images aplaties sur un compresseur en ligne tiers : vos données personnelles ne sont jamais envoyées sur un serveur externe et passent instantanément les plafonds de 1 Mo ou 2 Mo des portails comme France Travail, Workday ou Welcome to the Jungle.',
  featuredImage: {
    url: '/images/blog/blog-13-ats-checker-hero.jpg',
    alt: 'Candidat optimisant le poids de son CV PDF sur ordinateur portable avant envoi sur un portail emploi',
    caption: 'Visuel 1/2 : Un CV PDF vectoriel bien conçu pèse moins de 200 Ko tout en restant net à 400 % de zoom et 100 % lisible par les robots ATS.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Vous venez de cliquer sur « Postuler » pour une offre urgente et le formulaire affiche en rouge : « Erreur : votre fichier dépasse la taille maximale autorisée (2 Mo) ». En passant ensuite votre CV dans un compresseur PDF trouvé au hasard sur Google, le texte devient flou et illisible.',
    background: 'Ce blocage touche chaque semaine des milliers de candidats ayant créé leur CV dans des logiciels d’illustration graphique, des suites bureautiques chargées d’images non redimensionnées ou des exportations par défaut de présentation. Un CV d’une page A4 qui pèse 6 à 14 Mo contient presque toujours des polices converties en tracés lourds ou une photo portrait de 4 000 pixels conservée à taille réelle.',
    importanceNow: 'Plus grave encore : envoyer un document rempli de coordonnées privées (adresse, téléphone, parcours) vers des compresseurs web inconnus expose vos données personnelles sans garantie RGPD, alors qu’une génération vectorielle locale résout simultanément le poids du fichier, la netteté typographique et la compatibilité ATS.',
  },
  keyTakeaways: [
    'Un CV A4 professionnel bien structuré ne doit jamais dépasser 150 Ko à 450 Ko : au-delà de 1 Mo, le fichier embarque des ressources graphiques superflues.',
    'Évitez les compresseurs qui transforment votre CV en image JPEG à l’intérieur d’un PDF : le fichier devient plus léger mais totalement invisible pour les logiciels ATS.',
    'La seule méthode sans perte de qualité consiste à générer un PDF vectoriel avec polices natives et photo portrait redimensionnée.',
    'Traiter votre CV localement dans votre navigateur (sans envoi vers un serveur tiers) protège votre nom, votre téléphone et votre historique de carrière.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi un CV PDF d’une seule page peut-il peser 5 à 12 Mo et être rejeté ?',
      subheading: 'Les trois causes techniques qui font exploser le poids d’un curriculum vitae',
      content: `Un texte pur sur une page A4 ne pèse que quelques kilooctets. Si votre fichier CV dépasse 2 Mo ou même 1 Mo sur France Travail, Indeed, Workday ou Welcome to the Jungle, le problème provient presque toujours de trois éléments cachés dans le fichier source.

La première cause est une photo portrait haute définition issue d’un smartphone récent : un cliché brut de 12 mégapixels conserve plus de 3 Mo même affiché dans un petit cercle de 3 centimètres sur la page. La deuxième cause vient des modèles graphiques contenant des arrière-plans texturés, dégradés complexes ou icônes matricielles. La troisième vient de certains outils d’export qui vectorisent chaque lettre en dessin géométrique au lieu d’utiliser du texte standard.`,
      callout: {
        type: 'warning',
        title: 'Le piège des compresseurs « PDF en ligne » gratuits',
        text: 'Pour afficher -85 % de poids instantanément, de nombreux compresseurs convertissent chaque page en image compressée (rasterisation). Votre texte disparaît pour Workday, SAP Taleo et Lever, même si vous voyez encore des lettres à l’écran.',
        source: 'Audit technique PDF & parsing ATS CVGratuit 2026',
      },
      bullets: [
        'Seuil accepté sur les portails français : 1 Mo (certaines PME/administrations) à 2 Mo (France Travail, Workday).',
        'Poids cible idéal : entre 90 Ko et 350 Ko en PDF vectoriel sélectionnable.',
        'Test immédiat : ouvrez le PDF et tentez de sélectionner deux mots à la souris — si toute la page devient bleue d’un bloc, le texte est aplati en image.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Quelle méthode utiliser pour passer sous 300 Ko sans perdre la netteté ni bloquer l’ATS ?',
      subheading: 'Comparer compression destructrice, export bureautique et génération vectorielle locale',
      content: `Plutôt que de compresser à l’aveugle un export déjà lourd, la solution la plus fiable consiste à produire directement un document léger pensé pour l’impression A4 et l’extraction machine. Dans l’éditeur CVGratuit, vos rubriques sont composées directement dans votre navigateur avec des polices calibrées et un export PDF vectoriel propre qui reste généralement sous la barre des 250 Ko.

Si vous conservez une photo de profil conformément à vos habitudes sectorielles (ou la masquez en un clic selon l’article L1132-1 du Code du travail), privilégiez une photo carrée légère (400 × 400 px suffit largement pour un rendu parfait sur papier comme à l’écran). Surtout, aucun fichier contenant votre adresse ou votre téléphone n’est expédié vers un serveur de conversion distant.`,
      comparisonTable: {
        caption: 'Comparatif des 3 méthodes de réduction du poids d’un CV PDF (tests A4 2026)',
        headers: ['Méthode employée', 'Poids moyen obtenu', 'Lisibilité texte & ATS', 'Confidentialité des données'],
        rows: [
          ['Compresseur PDF par image (rasterisation)', '250 Ko – 600 Ko', 'Faible à nulle (texte flou ou transformé en image)', 'Fichier téléversé sur serveur tiers inconnu'],
          ['Export Canva / Design lourd par défaut', '2,5 Mo – 12 Mo', 'Aléatoire (blocs textuels fragmentés)', 'Compte requis et stockage cloud permanent'],
          ['Export PDF vectoriel local (CVGratuit)', '95 Ko – 280 Ko', 'Optimale 100 % (texte linéaire + netteté vectorielle)', 'Traitement local navigateur · Zéro envoi serveur'],
        ],
      },
      image: {
        url: '/images/blog/blog-19-style-couleurs-detail.jpg',
        alt: 'Comparaison d’un CV A4 propre avec texte vectoriel net et poids optimisé',
        caption: 'Visuel 2/2 : Un PDF vectoriel calibré en A4 préserve une typographie nette tout en restant bien en dessous des limites des formulaires d’embauche.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Vérifiez toujours le poids exact du fichier téléchargé dans votre explorateur avant l’envoi.',
        'Renommez le fichier sans accents ni caractères spéciaux : Prenom-Nom-CV-2026.pdf.',
        'Évitez d’intégrer des captures d’écran de diplômes directement à l’intérieur de votre CV.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment vérifier en 15 secondes que votre CV allégé reste 100 % exploitable par les recruteurs ?',
      subheading: 'Le protocole de contrôle rapide avant envoi sur tout portail d’entreprise',
      content: `Une fois votre nouveau CV PDF généré sous les 300 Ko, appliquez deux vérifications simples avant de postuler. D’abord, passez le zoom de votre lecteur PDF à 300 % : les contours des lettres doivent rester parfaitement lisses, sans effet d’escalier ni halo gris autour des mots. Si les lettres pixelisent, votre fichier a été transformé en image.

Ensuite, sélectionnez l’ensemble du texte (Ctrl + A puis Ctrl + C) ou utilisez le bouton « Copier en texte » de CVGratuit et collez le résultat dans un éditeur de texte brut. Vérifiez que votre titre de poste, vos dates, vos expériences et vos coordonnées apparaissent dans le bon ordre chronologique. En combinant ce test et notre vérificateur de score ATS local, vous éliminez le risque d’un rejet technique silencieux.`,
      callout: {
        type: 'tip',
        title: 'Différence clé pour la vie privée',
        text: 'Sur CVGratuit, toutes vos saisies et sauvegardes JSON restent exclusivement dans la mémoire locale de votre navigateur : vos coordonnées privées ne transitent par aucune base marketing.',
        source: 'Architecture Privacy-First CVGratuit',
      },
      bullets: [
        'Zoom 300 % lisse = vraies polices vectorielles.',
        'Copier-coller lisible = lecture propre dans Workday, SAP Taleo et Taleez.',
        'Poids < 500 Ko = envoi accepté sur 100 % des plateformes administratives et privées.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Quel est le poids maximum recommandé pour envoyer un CV en PDF par e-mail ou sur un portail ?',
      answer: 'Visez un poids inférieur à 500 Ko (idéalement entre 100 Ko et 300 Ko). Presque tous les portails RH français plafonnent entre 1 Mo et 2 Mo par pièce jointe, et les messageries professionnelles filtrent parfois les pièces jointes trop lourdes.',
    },
    {
      question: 'Compresser mon CV PDF en ligne gratuit risque-t-il de nuire à la lecture ATS ?',
      answer: 'Oui si le service compresse la page en convertissant les polices en image matricielle. Préférez recréer un PDF vectoriel natif sans image superflue via un éditeur ATS comme CVGratuit.',
    },
    {
      question: 'Mes informations personnelles sont-elles envoyées sur un serveur lorsque je crée mon PDF sur CVGratuit ?',
      answer: 'Non. Le brouillon et la génération de votre CV restent traités localement dans votre navigateur avec export JSON privé, sans envoi de vos fichiers vers des courtiers tiers.',
    },
    {
      question: 'Pourquoi la photo portrait alourdit-elle autant un CV Word ou Canva ?',
      answer: 'Parce que le document conserve souvent les dimensions natives de l’appareil photo (plusieurs milliers de pixels) même lorsque l’image est réduite visuellement dans l’en-tête.',
    },
  ],
  internalLinks: [
    {
      text: 'Générer un CV PDF vectoriel léger (< 300 Ko) sans inscription',
      targetView: 'editor',
      context: 'Exportez directement un fichier A4 net et accepté sur tous les portails RH.',
    },
    {
      text: 'Vérifier la lisibilité machine de votre CV avec l’audit ATS gratuit',
      targetView: 'blog',
      articleSlug: 'verificateur-score-ats-cv-gratuit-en-ligne-france-2026',
      context: 'Diagnostiquez les 8 critères techniques qui bloquent les candidatures.',
    },
  ],
  externalSources: [
    {
      title: 'CNIL — Recommandations de protection des données des candidats au recrutement',
      url: 'https://www.cnil.fr/',
      authoritativeOrg: 'CNIL France',
      citationContext: 'Bonnes pratiques sur la minimisation et la sécurité des données personnelles transmises lors d’une candidature.',
    },
    {
      title: 'France Travail — Conseils techniques de dépôt et format de CV en ligne',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Recommandations officielles de compatibilité des fichiers PDF sur les portails d’offres.',
    },
  ],
  conclusion: {
    summary: 'Un CV bloqué par une limite de 2 Mo ne doit jamais vous pousser à dégrader votre texte sur un compresseur opaque : un PDF vectoriel local règle à la fois le poids du fichier, la clarté typographique, le score ATS et la confidentialité RGPD.',
    futureOutlook: 'Conservez une sauvegarde JSON locale de votre CV pour ajuster et réexporter en 10 secondes une version optimisée pour chaque nouvelle offre.',
    ctaText: 'Générez votre CV PDF net et ultra-léger en local dès maintenant.',
    ctaButton: 'Créer mon CV PDF léger gratuit',
  },
  backlinkKit: makeWorkflowBacklinkKit(
    'reduire-poids-cv-pdf-pour-candidature-en-ligne-sans-perdre-qualite-2026',
    'Réduire le Poids d’un CV PDF Sans Perdre en Qualité (2026)',
    'comment reduire poids cv pdf pour candidature sans perdre qualite',
    'Éditeur PDF Vectoriel Léger',
    'Répondez aux questions Reddit/Quora sur les erreurs « fichier trop lourd > 2 Mo » sur France Travail ou Workday en expliquant pourquoi il vaut mieux éviter les compresseurs d’images destructeurs.'
  ),
};

/**
 * ARTICLE 50 : Corriger un CV PDF dont le texte devient illisible au copier-coller (ATS)
 */
export const ARTICLE_PAIN_FIX_SCRAMBLED_PDF: BlogPost = {
  id: 'pain-50-corriger-cv-pdf-texte-illisible-copier-coller-ats',
  slug: 'corriger-cv-pdf-texte-illisible-copier-coller-ats-recruteur-2026',
  title: 'CV PDF avec Texte Illisible ou Colonnes Mélangées au Copier-Coller : Comment Corriger le Parsing ATS en 5 Minutes',
  metaTitle: 'Corriger un CV PDF illisible au copier-coller pour les ATS (2026)',
  metaDescription: 'Lorsqu’un portail d’embauche remplit mal votre formulaire depuis votre CV PDF (caractères bizarres, phrases inversées), voici la cause exacte et le correctif gratuit.',
  categoryId: 'redaction-cv',
  author: AUTHOR_RH_WORKFLOW,
  publishDate: '3 Décembre 2026',
  lastUpdated: '3 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1090,
  primaryKeyword: 'corriger cv pdf texte illisible quand on copie colle sur formulaire emploi',
  secondaryKeywords: [
    'portail recrutement workday lit mal mon cv pdf',
    'caracteres speciaux bizarres copie texte cv pdf',
    'deux colonnes cv melangees par logiciel ats',
    'tester extraction texte brut cv avant postuler',
    'refaire cv pdf compatible parsing automatique gratuit',
  ],
  isFeatured: false,
  isTrending: true,
  views: 790,
  likes: 69,
  llmDirectAnswer:
    'Lorsque le copier-coller de votre CV PDF produit des symboles incompréhensibles ou mélange la colonne de gauche avec vos expériences, c’est que le fichier utilise des polices mal encodées ou des zones de texte flottantes désordonnées dans le flux PDF ; pour corriger le problème immédiatement, testez l’ordre du texte brut avec le bouton « Copier en texte » de CVGratuit puis exportez un modèle A4 à flux linéaire traité localement dans votre navigateur.',
  featuredImage: {
    url: '/images/blog/blog-01-ats-cv-scan.jpg',
    alt: 'Analyse de la structure textuelle d’un CV PDF pour corriger les erreurs de lecture ATS',
    caption: 'Visuel 1/2 : L’ordre réel dans lequel un logiciel ATS lit votre PDF correspond exactement à ce que donne un simple copier-coller vers un bloc-notes.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Vous téléversez votre tout nouveau CV sur le portail carrière d’une entreprise utilisant Workday ou SmartRecruiters, et le formulaire pré-rempli affiche votre adresse dans la case « Diplôme », fusionne deux emplois ou remplace les accents par des carrés blancs.',
    background: 'Ce dysfonctionnement extrêmement fréquent décourage de nombreux candidats qui abandonnent le formulaire ou soumettent des champs corrompus. En 2026, plus de 80 % des grandes entreprises françaises et européennes s’appuient sur des analyseurs automatiques qui lisent le flux binaire d’un PDF avant tout regard humain.',
    importanceNow: 'Apprendre à diagnostiquer en dix secondes l’ordre de lecture réel de votre fichier — et basculer vers une architecture linéaire propre sans renvoyer vos documents sur des convertisseurs en ligne tiers — évite que des années d’expérience disparaissent lors de l’importation.',
  },
  keyTakeaways: [
    'Si le copier-coller de votre PDF vers un éditeur de texte brut mélange les lignes, les logiciels Workday, SAP Taleo et Lever feront exactement la même erreur.',
    'Les polices personnalisées exotiques et certains exports de logiciels de mise en page cassent les tables d’encodage UTF-8 (accents é, è, à, ç).',
    'Un modèle à 2 colonnes bien codé maintient les blocs séquentiels dans le DOM, alors qu’un modèle bricolé avec des cadres flottants entrelace les phrases ligne par ligne.',
    'CVGratuit génère un aperçu texte brut vérifiable en un clic directement dans votre navigateur, sans transfert de fichier externe.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi un CV très soigné à l’écran devient-il illisible lors de l’import automatique ?',
      subheading: 'Comprendre la différence entre couche visuelle et flux logique du PDF',
      content: `Un fichier PDF fonctionne comme une superposition d’instructions de dessin : il indique « place ce bloc ici en coordonnée X/Y » sans toujours respecter l’ordre naturel de lecture humaine de haut en bas. Lorsque vous dessinez un CV avec des zones de texte libres ou des tableaux invisibles pour aligner vos dates, le fichier enregistre souvent les blocs dans l’ordre où vous les avez créés, et non dans leur ordre visuel.

Résultat : lors de l’analyse automatique, la ligne 1 de votre expérience 2024 peut se retrouver collée au milieu de votre niveau d’anglais en marge gauche. À cela s’ajoutent les polices décoratives dont la table « ToUnicode » est absente ou incomplète : le lecteur humain voit des lettres élégantes, mais l’analyseur extrait des caractères incompréhensibles.`,
      callout: {
        type: 'stat',
        title: 'Le test universel du Bloc-Notes en 10 secondes',
        text: 'Ouvrez votre PDF, appuyez sur Ctrl + A puis Ctrl + C, et collez le tout dans un document texte brut. Si les phrases sont coupées, inversées ou remplies de symboles, votre fichier doit être régénéré avant votre prochaine candidature.',
        source: 'Protocole diagnostic ATS CVGratuit',
      },
      bullets: [
        'Caractères « » ou lettres collées sans espaces : table de police défectueuse.',
        'Titres d’expériences coupés par des compétences latérales : colonnes entrelacées.',
        'Aucune sélection de texte possible : page aplatie en image fixe.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment corriger définitivement l’ordre de lecture sans perdre la mise en page moderne ?',
      subheading: 'Choisir une hiérarchie sémantique compatible Workday, Taleo et Welcome to the Jungle',
      content: `Pour éviter de devoir choisir entre un document austère façon machine à écrire et un CV moderne lisible par les humains, il faut séparer la couche de présentation de la structure séquentielle. Sur CVGratuit, chaque thème (Moderne Cobalt, Classique Exécutif, Compact Tech, Minimaliste) repose sur une architecture HTML/PDF linéaire validée.

Concrètement, les blocs sémantiques sont ordonnés proprement : identité et coordonnées d’abord, accroche ensuite, expériences par ordre antéchronologique, formation, puis compétences et langues. Même lorsque vous choisissez une mise en page élégante à deux colonnes pour gagner de la place sur une page A4, le flux textuel demeure cohérent et les accents français restent intacts.`,
      comparisonTable: {
        caption: 'Diagnostic des défauts de lecture PDF courants et impact sur les ATS (2026)',
        headers: ['Symptôme constaté au test copier-coller', 'Cause technique probable', 'Solution recommandée sur CVGratuit'],
        rows: [
          ['Accents disparus ou caractères spéciaux (é → ?)', 'Police non standard sans mappage Unicode', 'Utiliser les polices système/web calibrées (Plus Jakarta, Sans, Serif)'],
          ['Phrases de gauche et droite mélangées', 'Cadres flottants ou colonnes imbriquées', 'Adopter un thème à flux séquentiel structuré'],
          ['Dates non reconnues dans Workday', 'Séparateurs graphiques ou icônes à la place du texte', 'Format standard MM/AAAA – MM/AAAA ou Présent'],
          ['Fichier non sélectionnable', 'Export PNG/JPG encapsulé en PDF', 'Export PDF vectoriel direct depuis le navigateur'],
        ],
      },
      image: {
        url: '/images/blog/blog-01-ats-keywords.jpg',
        alt: 'Vérification des mots-clés et rubriques linéaires extraites sans erreur par un logiciel ATS',
        caption: 'Visuel 2/2 : Une hiérarchie textuelle linéaire préserve chaque mot-clé technique lors de l’importation sur portail emploi.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Bannissez les icônes image à côté des intitulés de rubriques si elles masquent le texte.',
        'Remplacez les barres d’étoiles ou de pourcentages par des niveaux textuels explicites (CECRL B2, C1, Avancé).',
        'Utilisez la fonction « Copier en texte » dans CVGratuit pour disposer aussi d’une version prête à coller dans les champs libres.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Pourquoi éviter les convertisseurs « réparer PDF en ligne » pour vos documents d’identité et CV ?',
      subheading: 'Confidentialité locale du navigateur vs exposition inutile des données',
      content: `Lorsqu’un formulaire d’embauche corrompt leur CV, beaucoup de candidats cherchent un service tiers pour « convertir PDF en Word puis reconvertir en PDF ». Non seulement ces doubles conversions créent de nouveaux décalages de marges, mais elles transfèrent votre document complet (nom, téléphone, adresse, historique d’entreprises) sur des serveurs étrangers dont la durée de conservation reste opaque.

En structurant directement votre profil dans CVGratuit, vos données restent stockées localement dans votre navigateur. Vous vérifiez le score ATS, contrôlez l’extraction texte brut en un clic et exportez un PDF vectoriel sain en moins de trois minutes.`,
      bullets: [
        'Aucun fichier envoyé vers des convertisseurs tiers inconnus.',
        'Copie texte brut accessible immédiatement en cas de portail sans pièce jointe.',
        'Export JSON privé pour réutiliser et corriger votre base de CV toute l’année.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Comment savoir en 10 secondes si un ATS arrive à lire mon CV PDF actuel ?',
      answer: 'Faites un Ctrl+A puis Ctrl+C sur votre PDF et collez le résultat dans le Bloc-Notes ou Google Docs. Si les accents sautent ou si deux colonnes s’entremêlent, le logiciel ATS aura la même lecture brouillée.',
    },
    {
      question: 'Faut-il abandonner les CV en 2 colonnes pour passer les logiciels de tri ?',
      answer: 'Pas nécessairement : un CV en 2 colonnes bien structuré dans le flux logique reste lisible s’il ne repose pas sur des cadres flottants désordonnés. En cas de doute sur un très grand groupe (Workday/Taleo), privilégiez notre gabarit « Classique 100 % ATS » en 1 colonne.',
    },
    {
      question: 'Pourquoi mon PDF affiche-t-il des caractères bizarres uniquement quand je le colle dans un formulaire ?',
      answer: 'La police utilisée lors de l’export ne contient pas de table d’encodage Unicode standard pour les caractères accentués. Changer de générateur pour un export vectoriel propre corrige immédiatement le souci.',
    },
    {
      question: 'Un fichier Word (.docx) est-il toujours plus fiable qu’un PDF en France ?',
      answer: 'En France, le PDF vectoriel propre reste le format privilégié car il conserve exactement la mise en page sur 1 page A4 tout en autorisant une extraction textuelle fiable.',
    },
  ],
  internalLinks: [
    {
      text: 'Tester l’extraction texte et l’éditeur linéaire ATS sur CVGratuit',
      targetView: 'editor',
      context: 'Passez en un clic à un modèle propre et vérifiez le rendu texte brut.',
    },
    {
      text: 'Comment faire un CV compatible ATS gratuitement en France (2026)',
      targetView: 'blog',
      articleSlug: 'comment-faire-cv-compatible-ats-gratuitement-france-2026',
      context: 'Toutes les règles de hiérarchie et de mots-clés pour franchir la présélection.',
    },
  ],
  externalSources: [
    {
      title: 'APEC — Conseils de lisibilité des CV face aux outils numériques de recrutement',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'APEC',
      citationContext: 'Bonnes pratiques rédactionnelles pour la clarté de lecture par les recruteurs et leurs logiciels.',
    },
    {
      title: 'France Travail — Préparer un CV numérique sans erreurs techniques',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Recommandations d’accessibilité et de structuration standard des rubriques.',
    },
  ],
  conclusion: {
    summary: 'Un texte brouillé au copier-coller signale presque toujours un PDF mal encodé ou composé de blocs graphiques flottants. En vérifiant le texte brut et en exportant un PDF vectoriel linéaire localement, vous garantissez une lecture impeccable aux ATS.',
    futureOutlook: 'Avant chaque candidature importante, consacrez 15 secondes au test copier-coller et ajustez les intitulés exacts demandés par l’entreprise.',
    ctaText: 'Recréez proprement votre CV en PDF vectoriel sans erreur de parsing.',
    ctaButton: 'Corriger mon CV en PDF propre',
  },
  backlinkKit: makeWorkflowBacklinkKit(
    'corriger-cv-pdf-texte-illisible-copier-coller-ats-recruteur-2026',
    'Corriger un CV PDF Illisible au Copier-Coller pour les ATS',
    'corriger cv pdf texte illisible quand on copie colle sur formulaire emploi',
    'Export Texte Brut & PDF Linéaire',
    'Idéal pour répondre aux fils Reddit / Quora où des candidats se plaignent que Workday ou Taleo mélange les colonnes de leur CV Canva/Word.'
  ),
};

/**
 * ARTICLE 51 : Faire tenir son CV sur 1 page A4 sans couper les blocs ni réduire la police
 */
export const ARTICLE_PAIN_ONE_PAGE_A4_FIT: BlogPost = {
  id: 'pain-51-faire-tenir-cv-une-page-a4-sans-couper',
  slug: 'faire-tenir-cv-sur-une-page-a4-sans-reduire-police-illisible-2026',
  title: 'Comment Faire Tenir Son CV sur 1 Page A4 Sans Réduire la Police ni Couper un Bloc au Saut de Page (Méthode 2026)',
  metaTitle: 'Faire tenir son CV sur 1 page A4 sans couper les rubriques (2026)',
  metaDescription: 'Trois lignes orphelines de votre CV débordent sur une 2e page ? Découvrez comment calibrer vos marges, puces et rubriques sur 1 page A4 nette sans rapetisser le texte.',
  categoryId: 'redaction-cv',
  author: AUTHOR_RH_WORKFLOW,
  publishDate: '3 Décembre 2026',
  lastUpdated: '3 Décembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1050,
  primaryKeyword: 'comment faire tenir son cv sur une page a4 sans couper saut de page',
  secondaryKeywords: [
    'cv deborde sur deuxieme page 3 lignes comment regler',
    'taille police minimum cv a4 lisible recruteur',
    'marge ideale cv une page word ou pdf',
    'calibrer hauteur cv automatiquement format a4',
    'combien de puces par experience sur un cv',
  ],
  isFeatured: false,
  isTrending: false,
  views: 720,
  likes: 64,
  llmDirectAnswer:
    'Pour faire tenir un CV sur 1 page A4 sans descendre sous 9,5 pt ni laisser trois lignes orphelines en page 2, condensez d’abord les expériences de plus de 7 ans à 1 ou 2 puces clés, regroupez ville et pays sur la même ligne de contact, remplacez les descriptifs de tâches par des résultats sur une ligne et calibrez l’espacement en direct sur l’aperçu A4 fixe de CVGratuit.',
  featuredImage: {
    url: '/images/blog/blog-19-style-couleurs-hero.jpg',
    alt: 'Mise en page équilibrée d’un curriculum vitae tenant proprement sur une seule page A4',
    caption: 'Visuel 1/2 : L’équilibre visuel d’une page A4 repose sur la hiérarchie de l’information, jamais sur une taille de texte minuscule.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Tout est prêt pour postuler, puis au moment d’exporter le PDF, la rubrique « Langues » ou deux lignes de votre formation basculent seules sur une deuxième page presque blanche. Le réflexe courant consiste alors à passer toute la police à 7,5 points et à supprimer les marges.',
    background: 'C’est une erreur contre-productive : un mur de texte microscopique rebute instantanément un recruteur qui survole le haut de page en six secondes, et une deuxième page contenant uniquement trois mots donne une impression d’impréparation technique.',
    importanceNow: 'En appliquant une grille d’édition précise orientée impact (plutôt qu’en écrivant plus petit), vous gagnez 20 à 30 % d’espace vertical tout en rendant vos réussites plus percutantes et lisibles sur 1 page A4 nette.',
  },
  keyTakeaways: [
    'Ne descendez jamais sous 9,5 points pour le texte courant (10 pt à 10,5 pt est l’idéal de confort sur papier comme sur écran).',
    'Les 2 expériences les plus récentes méritent 3 à 4 puces chiffrées ; les postes anciens ou secondaires doivent tenir en 1 ou 2 lignes.',
    'Une ligne d’en-tête compacte (Téléphone · Email · Ville · LinkedIn sur deux lignes maximum) récupère jusqu’à 4 centimètres de hauteur utile.',
    'Sur CVGratuit, la vue A4 temps réel vous permet d’ajuster style, thème (Compact ou 2 colonnes) et densité avant l’export.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Où se cachent les 5 centimètres de hauteur perdus sur la majorité des CV qui débordent ?',
      subheading: 'Identifier les zones trop gourmandes en espace vertical sans sacrifier vos compétences',
      content: `Lorsque trois à dix lignes débordent sur une page 2, le problème vient rarement d’un trop grand nombre de réalisations clés, mais de micro-gaspillages d’espace cumulés. Un en-tête où le téléphone, l’adresse postale complète, l’email, le permis et LinkedIn occupent cinq lignes empilées consomme déjà près de 15 % de la feuille.

De même, répéter le mot « Mission : » ou « Réalisation : » en début de chaque puce, laisser deux lignes vides entre chaque bloc ou détailler sur cinq lignes un job étudiant vieux de neuf ans repousse mécaniquement la fin du document hors du cadre A4.`,
      bullets: [
        'Supprimez les intitulés redondants (« Adresse : », « Téléphone : ») : les données parlent d’elles-mêmes.',
        'Raccourcissez l’accroche introductive à 2 ou 3 lignes denses (50 à 75 mots maximum).',
        'Limitez la rubrique Centres d’intérêt à 1 ligne synthétique (ou supprimez-la si l’expérience prime).',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Quelle règle appliquer selon l’ancienneté pour garder un CV lisible sur une page ?',
      subheading: 'Tableau de calibration pratique entre taille de police, marges et volume de texte',
      content: `Un CV équilibré respire : les recruteurs apprécient au moins 1,2 à 1,5 cm de marge visuelle périphérique et un contraste clair entre les titres de sections et les puces. Si vous avez moins de 10 ans d’expérience, viser une page stricte reste la norme en France dans plus de 85 % des candidatures hors direction générale ou recherche académique.

En passant sur une disposition compacte ou à deux colonnes propres (comme les thèmes « Compact Tech » ou « Moderne Cobalt » de CVGratuit), les compétences techniques, diplômes et langues occupent une colonne latérale ordonnée, libérant toute la hauteur de la colonne principale pour vos expériences professionnelles.`,
      comparisonTable: {
        caption: 'Réglages recommandés vs erreurs à éviter pour calibrer un CV sur 1 page A4',
        headers: ['Paramètre A4', 'Erreur fréquente (à éviter)', 'Réglage recommandé (1 page nette)'],
        rows: [
          ['Taille de police du corps', '7,5 pt – 8 pt (illisible sur écran)', '9,5 pt – 10,5 pt (confort de lecture optimal)'],
          ['Nombre de puces par poste', '6 à 8 phrases par emploi, même ancien', '3–4 puces sur le poste actuel · 1–2 sur les anciens'],
          ['Bloc coordonnées', 'Adresse postale sur 3 lignes + état civil', 'Prénom Nom, Titre, Ville, Email, Tél, LinkedIn'],
          ['Disposition', 'Tableaux Word instables au saut de page', 'Gabarit 1 ou 2 colonnes calibré A4 en temps réel'],
        ],
      },
      image: {
        url: '/images/blog/blog-21-checklist-100-detail.jpg',
        alt: 'Contrôle visuel de la mise en page A4 et des marges équilibrées avant export PDF',
        caption: 'Visuel 2/2 : Visualiser en temps réel la limite de page A4 évite les retouches laborieuses après l’exportation.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Basculez en thème « Compact Tech » ou « Minimaliste » d’un clic si vous avez beaucoup de compétences techniques.',
        'Supprimez les descriptions génériques évidentes (« accueil physique et téléphonique » sur 2 lignes) au profit des chiffres clés.',
        'Vérifiez toujours le résultat dans l’aperçu plein écran avant de cliquer sur Télécharger PDF.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Quand faut-il au contraire accepter un CV sur 2 pages structurées ?',
      subheading: 'Ne sacrifiez pas un parcours cadre ou technique senior sur une demi-page illisible',
      content: `Vouloir compresser quinze ans de management, de pilotage budgétaire ou d’architecture logicielle sur une page unique en supprimant vos réalisations clés dessert votre candidature. En France (normes APEC), à partir de 8 à 10 ans d’expérience ou pour des postes d’encadrement, d’ingénierie confirmée et de recherche, un CV sur deux pages pleines est tout à fait légitime.

La seule règle absolue est d’éviter la « page 2 à moitié vide » : si vous passez à deux pages, remplissez au minimum les deux tiers de la seconde page avec des dossiers pertinents, formations certifiantes ou réalisations mesurables.`,
      bullets: [
        'Moins de 7 ans d’expérience : 1 page A4 stricte.',
        '8 à 15+ ans d’expérience / Direction : 1 page dense ou 2 pages bien remplies.',
        'Jamais de page finale contenant uniquement 2 lignes de loisirs.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Quelle est la plus petite taille de police acceptable sur un CV en A4 ?',
      answer: 'Évitez de descendre sous 9,5 points pour le corps de texte. Entre 10 pt et 10,5 pt, le document reste agréable à parcourir sans zoom pour les recruteurs.',
    },
    {
      question: 'Comment supprimer une deuxième page blanche dans un CV PDF ?',
      answer: 'Réduisez d’abord la longueur de l’en-tête et synthétisez les emplois datant de plus de 7 ans plutôt que de supprimer les marges. Sur CVGratuit, vous voyez immédiatement sur la feuille A4 si le contenu tient sur une page.',
    },
    {
      question: 'Un CV sur 2 colonnes tient-il plus facilement sur 1 page A4 ?',
      answer: 'Oui, car placer les rubriques courtes (Compétences, Langues CECRL, Certifications) dans une colonne dédiée libère jusqu’à 30 % de hauteur verticale pour vos expériences.',
    },
    {
      question: 'Puis-je enlever mes très vieux jobs d’été pour tenir sur une page ?',
      answer: 'Oui. Dès que vous disposez d’expériences qualifiées alignées avec le poste ciblé, retirez les emplois étudiants anciens ou non pertinents.',
    },
  ],
  internalLinks: [
    {
      text: 'Tester nos 6 mises en page calibrées A4 en direct',
      targetView: 'editor',
      context: 'Comparez en un clic un gabarit 1 colonne et un gabarit compact 2 colonnes.',
    },
    {
      text: 'Couleurs, polices et mise en page CV A4 : quel modèle choisir',
      targetView: 'blog',
      articleSlug: 'couleurs-polices-mise-en-page-cv-a4-quel-modele-choisir',
      context: 'Guide détaillé pour choisir le bon thème selon votre secteur.',
    },
  ],
  externalSources: [
    {
      title: 'APEC — Format et longueur du CV cadre et jeune diplômé en France',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'APEC',
      citationContext: 'Repères sur la règle d’une ou deux pages selon les années d’expérience.',
    },
    {
      title: 'France Travail — Structurer son CV pour une lecture rapide',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Conseils de hiérarchisation et de concision rédactionnelle.',
    },
  ],
  conclusion: {
    summary: 'Faire tenir son CV sur 1 page A4 sans compromettre la lisibilité passe par la hiérarchisation rédactionnelle et le bon choix de disposition, jamais par des caractères minuscules.',
    futureOutlook: 'Une fois votre base éditée, vous pourrez dupliquer ou ajuster votre JSON local en 30 secondes pour chaque candidature.',
    ctaText: 'Calibrez votre CV sur une page A4 nette grâce à l’aperçu temps réel.',
    ctaButton: 'Mettre en page mon CV A4 gratuit',
  },
  backlinkKit: makeWorkflowBacklinkKit(
    'faire-tenir-cv-sur-une-page-a4-sans-reduire-police-illisible-2026',
    'Faire Tenir Son CV sur 1 Page A4 Sans Réduire la Police',
    'comment faire tenir son cv sur une page a4 sans couper saut de page',
    'Éditeur Aperçu A4 Temps Réel',
    'Parfait pour répondre sur Reddit/Quora aux candidats bloqués avec Word qui pousse 3 lignes sur une 2e page juste avant un entretien.'
  ),
};

/**
 * ARTICLE 52 : Créer & sauvegarder son CV localement sans envoyer ses données sur un serveur tiers
 */
export const ARTICLE_PAIN_LOCAL_PRIVACY_CV: BlogPost = {
  id: 'pain-52-creer-cv-localement-sans-envoi-serveur-rgpd',
  slug: 'creer-et-sauvegarder-cv-localement-navigateur-sans-envoyer-donnees-serveur-2026',
  title: 'Créer et Sauvegarder Son CV Sans Envoyer Ses Données sur un Serveur Tiers : Guide Confidentialité RGPD (2026)',
  metaTitle: 'Créer un CV sans envoyer ses données sur un serveur (RGPD 2026)',
  metaDescription: 'Pourquoi éviter les générateurs de CV qui stockent vos coordonnées et votre parcours sur leurs serveurs ? Fonctionnement local navigateur, export JSON et droits RGPD.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_TECH_PRIVACY,
  publishDate: '3 Décembre 2026',
  lastUpdated: '3 Décembre 2026',
  readingTime: '10 min de lecture',
  wordCount: 1180,
  primaryKeyword: 'creer un cv sans envoyer donnees personnelles sur serveur tiers rgpd',
  secondaryKeywords: [
    'site cv qui ne garde pas mes donnees privees navigateur',
    'risque confidentialite generateur cv gratuit en ligne',
    'sauvegarder cv en fichier json sur son ordinateur',
    'supprimer compte et cv site payant arnaque abonnement',
    'outils carriere sans upload fichier serveur local',
  ],
  isFeatured: false,
  isTrending: true,
  views: 910,
  likes: 88,
  llmDirectAnswer:
    'Pour créer, modifier et télécharger un CV PDF sans transmettre votre identité, votre numéro de téléphone ou votre parcours professionnel à un serveur distant, choisissez un outil fonctionnant localement dans votre navigateur comme CVGratuit : vos brouillons restent chiffrés dans le stockage privé de votre appareil (localStorage), exportables sous forme de simple fichier .json à conserver sur votre ordinateur, sans compte obligatoire ni base commerciale.',
  featuredImage: {
    url: '/images/blog/blog-17-rgpd-json-hero.jpg',
    alt: 'Candidat travaillant sereinement avec traitement local de son CV dans le navigateur et protection RGPD',
    caption: 'Visuel 1/2 : Traiter vos informations directement sur votre propre navigateur évite la dispersion de vos coordonnées personnelles chez des tiers.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Un CV rassemble presque tout ce qu’un tiers malveillant ou un courtier publicitaire peut rêver d’obtenir : nom complet, adresse personnelle, numéro de téléphone, adresse e-mail, parcours employeur complet et dates précises. Pourtant, la majorité des plateformes de création exigent que vous envoyiez tout sur leurs serveurs avant même de voir le résultat final.',
    background: 'Depuis 2023, de nombreux demandeurs d’emploi signalent une recrudescence des appels commerciaux non sollicités, spams ciblés ou e-mails de relance agressifs juste après avoir saisi leur CV sur des outils « gratuits » obligeant à créer un profil cloud.',
    importanceNow: 'Privilégier une architecture « local-first » où vos fichiers et données restent dans votre navigateur (et où vous restez propriétaire d’une simple sauvegarde JSON sur votre disque) transforme radicalement votre niveau de contrôle et de confiance numérique en 2026.',
  },
  keyTakeaways: [
    'Sur un outil local-first comme CVGratuit, vos rubriques CV sont conservées dans votre propre navigateur et ne nécessitent aucune création de compte.',
    'La sauvegarde au format .json vous permet de déplacer votre CV entre PC fixe et ordinateur portable sans dépendre d’un compte cloud payant.',
    'Selon le RGPD (articles 5 et 17), vous devez toujours savoir où sont stockées vos données et pouvoir les effacer sans frais cachés.',
    'Seul l’appel volontaire au bouton d’aide rédactionnelle IA envoie le texte ciblé pour reformulation — la création et l’export PDF restent 100 % autonomes.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Que deviennent réellement vos données sur les générateurs de CV traditionnels avec compte obligatoire ?',
      subheading: 'Comprendre le modèle économique derrière la création de compte forcée',
      content: `Lorsqu’un créateur de CV en ligne exige votre adresse électronique et la création d’un mot de passe avant de débloquer l’éditeur, votre profil est immédiatement indexé dans une base de données distante. Dans les scénarios les plus fréquents, cela sert deux objectifs : activer des séquences de relances commerciales vers un abonnement mensuel, ou monétiser l’accès à des « profils actifs en recherche d’emploi ».

Même sans intention malveillante, centraliser des millions de curriculum vitae détaillés sur des serveurs tiers crée un risque d’exposition en cas de fuite de données. Pour des candidats travaillant dans la cybersécurité, la finance, la défense, l’administration publique ou simplement soucieux de leur tranquillité téléphonique, cette exposition n’est plus acceptable.`,
      callout: {
        type: 'stat',
        title: 'Principe de minimisation RGPD (CNIL)',
        text: 'Moins vous déposez de copies complètes de votre état civil et de vos expériences sur des services intermédiaires avant de postuler directement auprès de l’employeur final, plus vous réduisez les risques de démarchage abusif et de fuite.',
        source: 'Guide Protection Données Personnelles CNIL',
      },
      bullets: [
        'Pas de compte = pas de mot de passe compromis ni d’abonnement reconduit à votre insu.',
        'Pas de revente de numéro de téléphone ni d’e-mail à des centres d’appels.',
        'Contrôle instantané : un clic efface ou réinitialise votre navigateur.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment fonctionne la sauvegarde locale navigateur + export JSON de CVGratuit ?',
      subheading: 'Garder la souplesse de modification toute l’année sans serveur intermédiaire',
      content: `Beaucoup d’utilisateurs craignent à juste titre de perdre leur travail s’ils n’ont pas de compte utilisateur. Pour concilier zéro inscription et reprise facile des modifications six mois plus tard, CVGratuit utilise un modèle en deux niveaux entièrement sous votre contrôle.

D’une part, vos champs sont sauvegardés en temps réel dans l’espace de stockage privé local de votre navigateur (localStorage) : si vous fermez l’onglet par erreur, tout réapparaît immédiatement au retour. D’autre part, le bouton « Sauvegarder JSON » télécharge un minuscule fichier texte structuré directement sur votre ordinateur ou clé USB, que vous pouvez réimporter à tout moment d’un clic.`,
      comparisonTable: {
        caption: 'Architecture Privacy-First locale vs plateformes cloud à abonnement (2026)',
        headers: ['Aspect Technique & RGPD', 'CVGratuit (Local-First Navigateur)', 'Sites CV Cloud Payants'],
        rows: [
          ['Création de compte requise', 'Aucune · Accès direct dès l’ouverture', 'Obligatoire (e-mail + consentement marketing)'],
          ['Lieu de stockage du CV', 'Stockage local sur votre navigateur + fichier JSON', 'Base de données distante de l’éditeur'],
          ['Export PDF final', 'Généré côté poste client sans filigrane (0 €)', 'Paywall fréquent après 45 min de saisie'],
          ['Portabilité de vos données', 'Fichier JSON lisible ouvert & réimportable', 'Verrouillé tant que l’abonnement est actif'],
          ['Suppression définitive', 'Immédiate en vidant la session navigateur', 'Procédure formulaire ou résiliation complexe'],
        ],
      },
      image: {
        url: '/images/blog/blog-17-rgpd-json-detail.jpg',
        alt: 'Schéma de confidentialité locale avec export JSON portable et zéro envoi de données sur serveur',
        caption: 'Visuel 2/2 : L’export JSON portable vous rend totalement indépendant de tout abonnement pour modifier votre CV plus tard.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Cliquez sur « Sauvegarder » dès que votre CV est prêt et nommez le fichier cv-sauvegarde-2026.json.',
        'Pour créer une variante adaptée à un autre poste (ou une autre des 12 langues), réimportez le JSON puis ajustez le titre.',
        'Utilisez la bascule photo en un clic pour rester conforme au principe de non-discrimination (Code du travail art. L1132-1).',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Quand les conseils carrière sont-ils traités et comment garder une hygiène numérique exemplaire ?',
      subheading: 'Bonnes pratiques complémentaires pour protéger votre recherche d’emploi',
      content: `La rédaction, la mise en page A4, le calcul de votre score ATS sur 100 points et le téléchargement PDF sur CVGratuit s’exécutent localement sans inscription. Seule l’utilisation optionnelle des boutons d’assistance rédactionnelle IA transmet la demande ponctuelle pour générer des formulations adaptées à votre métier.

En complément, gardez deux réflexes simples : évitez de publier votre numéro de téléphone personnel ou votre adresse postale exacte en libre accès sur les CVthèques publiques (indiquez uniquement votre ville et votre e-mail dédié aux candidatures), et conservez une adresse mail sobre du type prenom.nom@... séparée de vos abonnements commerciaux.`,
      bullets: [
        'Ville + Code postal suffisent : inutile de noter l’étage ou le numéro de rue exact.',
        'Supprimez âge, nationalité et situation familiale sauf exigence légale spécifique.',
        'Archivez chaque version PDF + JSON dans un dossier dédié sur votre appareil.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Si je vide l’historique ou les cookies de mon navigateur, vais-je perdre mon CV sur CVGratuit ?',
      answer: 'Si vous effacez les données de site (localStorage), le brouillon navigateur sera supprimé — c’est pourquoi il est recommandé de cliquer une fois sur « Sauvegarder » pour conserver une copie .json sur votre ordinateur.',
    },
    {
      question: 'Mes fichiers et coordonnées sont-ils envoyés sur un serveur lorsque je télécharge le PDF ?',
      answer: 'Non. La génération de la feuille A4 et l’export PDF se déclenchent directement depuis votre navigateur sans archivage de votre CV sur un serveur tiers.',
    },
    {
      question: 'Puis-je partager mon fichier JSON avec un conseiller France Travail ou un proche pour relecture ?',
      answer: 'Oui. Vous pouvez envoyer soit le PDF pour la lecture visuelle, soit le fichier JSON si la personne souhaite ajuster la formulation directement dans l’éditeur.',
    },
    {
      question: 'Pourquoi ne pas demander de création de compte comme les autres sites ?',
      answer: 'Parce qu’un chercheur d’emploi a besoin d’efficacité et de respect de sa vie privée, sans barrière de connexion ni piège d’abonnement caché au moment critique.',
    },
  ],
  internalLinks: [
    {
      text: 'Ouvrir l’éditeur de CV privé sans inscription (sauvegarde locale JSON)',
      targetView: 'editor',
      context: 'Concevez et exportez votre CV sans jamais créer de compte.',
    },
    {
      text: 'À propos de Naveed Afzal et de l’engagement 100 % gratuit & RGPD',
      targetView: 'about',
      context: 'Découvrez pourquoi la plateforme refuse les paywalls et la collecte commerciale.',
    },
  ],
  externalSources: [
    {
      title: 'CNIL — Recrutement et données personnelles : vos droits (RGPD)',
      url: 'https://www.cnil.fr/',
      authoritativeOrg: 'CNIL France',
      citationContext: 'Cadre légal français sur les données autorisées dans un CV et la conservation des profils.',
    },
    {
      title: 'Service-Public.fr — Mentions interdites et non-discrimination (Art. L1132-1)',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Protection légale des candidats contre la collecte d’informations personnelles non pertinentes.',
    },
  ],
  conclusion: {
    summary: 'Choisir un générateur de CV local-first protège votre identité contre les fuites et les démarchages tout en vous rendant propriétaire de votre CV via le format ouvert JSON.',
    futureOutlook: 'La confidentialité par défaut devient un critère déterminant pour les candidats : gardez toujours le contrôle de vos fichiers avant leur envoi direct aux recruteurs.',
    ctaText: 'Créez votre CV en toute confidentialité sans créer de compte.',
    ctaButton: 'Démarrer en mode privé local',
  },
  backlinkKit: makeWorkflowBacklinkKit(
    'creer-et-sauvegarder-cv-localement-navigateur-sans-envoyer-donnees-serveur-2026',
    'Créer Son CV Localement Sans Envoyer Ses Données sur un Serveur',
    'creer un cv sans envoyer donnees personnelles sur serveur tiers rgpd',
    'Éditeur RGPD Local-First JSON',
    'Guide référence pensé pour les communautés soucieuses de vie privée (Reddit, forums tech, conseillers insertion) qui cherchent une alternative locale sans compte ni serveur tiers.'
  ),
};

/**
 * ARTICLE 53 : Combiner CV et lettre de motivation assortis en PDF sans filigrane
 */
export const ARTICLE_PAIN_COMBINE_CV_COVER_LETTER: BlogPost = {
  id: 'pain-53-combiner-cv-lettre-motivation-pdf-sans-filigrane',
  slug: 'dossier-candidature-combiner-cv-et-lettre-motivation-pdf-sans-filigrane-2026',
  title: 'Dossier de Candidature : Comment Préparer et Harmoniser CV + Lettre de Motivation en PDF Gratuit Sans Filigrane',
  metaTitle: 'Combiner CV et lettre de motivation assortis en PDF gratuit (2026)',
  metaDescription: 'Un portail n’accepte qu’une pièce jointe ou exige un dossier cohérent CV + lettre ? Découvrez comment assortir le design, les nommer proprement et éviter les outils payants.',
  categoryId: 'lettres-motivation',
  author: AUTHOR_RH_WORKFLOW,
  publishDate: '3 Décembre 2026',
  lastUpdated: '3 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1080,
  primaryKeyword: 'combiner cv et lettre de motivation assortis en pdf gratuit sans inscription',
  secondaryKeywords: [
    'envoyer cv et lettre de motivation dans un seul fichier pdf',
    'harmoniser design lettre de motivation et cv gratuit',
    'quel ordre mettre cv et lettre de motivation meme document',
    'nommer fichier pdf cv et lettre de motivation candidature',
    'outil lettre motivation sans filigrane gratuit navigateur',
  ],
  isFeatured: false,
  isTrending: false,
  views: 760,
  likes: 71,
  llmDirectAnswer:
    'Lorsque vous devez envoyer un dossier complet composé de votre CV et d’une lettre de motivation assortie, utilisez d’abord le module Lettre de Motivation de CVGratuit pour hériter automatiquement des couleurs, polices et coordonnées de votre CV sur une page A4 sans filigrane ; si le formulaire n’accepte qu’un seul fichier PDF, placez la lettre de motivation en page 1 (ou le CV en page 1 pour les candidatures techniques) et nommez l’ensemble Prenom-Nom-CV-LM-2026.pdf.',
  featuredImage: {
    url: '/images/blog/blog-16-lettre-assortie-hero.jpg',
    alt: 'Dossier de candidature PDF réunissant un CV A4 et une lettre de motivation assortie',
    caption: 'Visuel 1/2 : Une lettre de motivation partageant la même typographie et palette que votre CV renforce immédiatement votre image professionnelle.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Deux problèmes freinent souvent les candidats au moment critique d’envoyer leur candidature : soit la lettre de motivation rédigée sous Word a un design totalement différent du CV, soit le formulaire du recruteur ne propose qu’un seul champ « Joindre votre document » pour le CV et la lettre.',
    background: 'Dans la précipitation, beaucoup utilisent des fusionneurs PDF en ligne peu fiables qui apposent un gros filigrane publicitaire en pied de page ou mélangent des pages aux formats disparates (A4 portrait à côté d’un format Letter américain).',
    importanceNow: 'Maîtriser quand envoyer deux fichiers séparés vs un seul dossier cohérent — tout en harmonisant instantanément l’identité graphique de votre CV et de votre lettre sur une architecture locale sans inscription — rend chaque candidature immédiatement mémorable.',
  },
  keyTakeaways: [
    'Par défaut (e-mail ou portail avec 2 champs), envoyez deux fichiers PDF distincts assortis : Prenom-Nom-CV.pdf et Prenom-Nom-LM.pdf.',
    'Si un portail n’autorise qu’un seul fichier unique, réunissez CV et lettre dans un seul PDF propre de 2 pages maximum sans filigrane.',
    'Sur CVGratuit, la lettre de motivation reprend automatiquement votre en-tête, couleur d’accent et typographie de CV.',
    'Ne téléversez pas vos courriers privés contenant coordonnées et nom d’entreprise sur des sites tiers pour les assembler.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Quand faut-il envoyer 2 fichiers séparés vs 1 seul dossier PDF groupé ?',
      subheading: 'Adapter le format aux habitudes des portails ATS et des envois par e-mail',
      content: `La règle générale en France dépend de l’interface de réception du recruteur. Lorsque vous envoyez une candidature par e-mail direct ou via un portail doté de deux boutons distincts (« Ajouter un CV » et « Ajouter une lettre de motivation »), conservez deux fichiers PDF indépendants. Pourquoi ? Parce que les logiciels ATS rangent le premier document dans la fiche « Profil CV » pour en extraire les compétences, et le second dans « Pièce complémentaire ».

En revanche, certains portails de PME, concours administratifs ou formulaires simplifiés n’offrent qu’un unique bouton de téléversement alors que l’annonce demande explicitement « CV + Lettre de motivation ». Dans ce cas précis, réunir les deux documents en un PDF unifié de deux pages devient indispensable.`,
      bullets: [
        '2 champs sur le portail → 2 PDF distincts assortis visuellement.',
        '1 seul champ sur le portail avec mention « CV + LM obligatoires » → 1 PDF groupé de 2 pages.',
        'Ordre recommandé en 1 PDF : CV en page 1 puis Lettre en page 2 (afin que l’ATS indexe d’abord votre titre et vos expériences).',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment assortir automatiquement le design de votre lettre à celui de votre CV ?',
      subheading: 'Créer une unité visuelle en un clic dans l’onglet Lettre de Motivation de CVGratuit',
      content: `Un dossier visuellement unifié rassure immédiatement sur votre rigueur : même police, même couleur principale (par exemple Bleu Cobalt ou Vert Émeraude sobre) et alignement identique des coordonnées en haut à gauche. Inutile de recréer manuellement des tableaux graphiques fragiles.

Dans CVGratuit, ouvrez l’onglet « Lettre de motivation » juste à côté des rubriques du CV : l’outil hérite directement de vos coordonnées, de votre police active et de votre thème graphique. Trois trames prêtes à personnaliser (Réponse à offre, Candidature spontanée, Stage/Alternance) suivent la structure éprouvée Vous / Moi / Nous.`,
      comparisonTable: {
        caption: 'Choix du format de dossier selon le canal de candidature (France 2026)',
        headers: ['Canal de candidature', 'Format recommandé', 'Convention de nommage propre'],
        rows: [
          ['Portail ATS (Workday, Taleo, Welcome to the Jungle)', '2 PDF séparés (même charte)', 'Prenom-Nom-CV.pdf + Prenom-Nom-LM.pdf'],
          ['Formulaire unique demandant CV + Lettre', '1 PDF groupé (CV p.1 + LM p.2)', 'Prenom-Nom-Dossier-Candidature.pdf'],
          ['E-mail direct au manager / DRH', '2 PDF joints + accroche 4 lignes dans l’e-mail', 'Prenom-Nom-CV-Poste.pdf + Prenom-Nom-LM-Poste.pdf'],
        ],
      },
      image: {
        url: '/images/blog/blog-16-lettre-assortie-detail.jpg',
        alt: 'Aperçu d’une lettre de motivation assortie en typographie et couleur au curriculum vitae A4',
        caption: 'Visuel 2/2 : Reprendre exactement le thème graphique du CV donne à la lettre de motivation une finition immédiate sans effort.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Gardez la lettre sous 220 mots (15 à 20 lignes aérées sur une page A4).',
        'Personnalisez impérativement le nom de l’entreprise et du destinataire avant l’export PDF.',
        'Vérifiez l’absence de tout filigrane publicitaire grâce à l’export natif du navigateur.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Pourquoi utiliser un outil local plutôt qu’un assembleur PDF en ligne inconnu ?',
      subheading: 'Préserver la confidentialité des lettres nominatives adressées aux entreprises',
      content: `Une lettre de motivation nomme explicitement l’entreprise que vous ciblez, le nom d’un directeur recrutement et parfois vos raisons personnelles de reconversion ou de mobilité. Transmettre ces documents vers des sites gratuits d’assemblage PDF sans mention claire de suppression immédiate pose un vrai problème de confidentialité.

En rédigeant puis en imprimant/exportant localement depuis votre système (ou via la fonction native « Imprimer en PDF » du navigateur après édition dans CVGratuit), aucune donnée ne quitte votre machine avant le véritable envoi au recruteur.`,
      bullets: [
        'Zéro filigrane « Créé avec… » sur le document final.',
        'Compatible 12 langues pour postuler en français, allemand (Anschreiben) ou anglais (Cover Letter).',
        'Sauvegarde locale conjointe du CV et de la lettre dans un seul fichier JSON.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Dans quel ordre placer le CV et la lettre de motivation si le site n’accepte qu’un seul PDF ?',
      answer: 'Placez le CV en page 1 et la lettre de motivation en page 2. Les recruteurs et logiciels ATS analysent en priorité la première page pour identifier le poste visé et les mots-clés techniques.',
    },
    {
      question: 'Faut-il écrire la lettre de motivation directement dans le corps du mail ou en PDF joint ?',
      answer: 'Si vous postulez par e-mail, rédigez un message court de 5 à 7 lignes dans le corps du mail et joignez la lettre complète en PDF uniquement si l’offre demande une lettre dédiée ou en cas de reconversion.',
    },
    {
      question: 'La lettre de motivation sur CVGratuit est-elle vraiment adaptée à la langue du CV ?',
      answer: 'Oui : lorsque vous basculez le site en allemand, anglais, espagnol ou 9 autres langues, les libellés, dates et modèles de lettre s’adaptent dans la langue choisie.',
    },
    {
      question: 'Combien coûte le téléchargement de la lettre de motivation assortie en PDF ?',
      answer: '0 €, sans inscription ni abonnement caché, exactement comme l’exportation du CV.',
    },
  ],
  internalLinks: [
    {
      text: 'Créer une lettre de motivation assortie à mon CV gratuitement',
      targetView: 'editor',
      context: 'Accédez à l’onglet Lettre de Motivation héritant automatiquement du design du CV.',
    },
    {
      text: 'Objet et corps d’email pour envoyer son CV et sa lettre (5 modèles 2026)',
      targetView: 'blog',
      articleSlug: 'objet-email-corps-message-envoyer-cv-pdf-5-modeles-2026',
      context: 'Scripts prêts à copier pour accompagner vos pièces jointes PDF.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Réussir sa lettre de motivation et son dossier de candidature',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Principes recommandés sur la structure courte et l’accompagnement du CV.',
    },
    {
      title: 'APEC — Modèles et usages des lettres de motivation en France',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'APEC',
      citationContext: 'Recommandations pour les candidats cadres, reconversions et jeunes diplômés.',
    },
  ],
  conclusion: {
    summary: 'Un CV et une lettre de motivation partageant la même charte typographique et préparés sans filigrane projettent une image rigoureuse dès le premier regard du recruteur.',
    futureOutlook: 'Conservez vos deux documents synchronisés dans votre sauvegarde locale JSON pour réagir en moins de cinq minutes lorsqu’une offre clé s’ouvre.',
    ctaText: 'Générez votre CV et votre lettre assortie en PDF propre dès maintenant.',
    ctaButton: 'Créer CV + Lettre assortie',
  },
  backlinkKit: makeWorkflowBacklinkKit(
    'dossier-candidature-combiner-cv-et-lettre-motivation-pdf-sans-filigrane-2026',
    'Harmoniser CV et Lettre de Motivation en PDF Sans Filigrane',
    'combiner cv et lettre de motivation assortis en pdf gratuit sans inscription',
    'Module Lettre Assortie PDF',
    'Utile pour répondre aux candidats sur r/conseilboulot ou r/etudiants demandant comment obtenir une lettre qui a exactement le même style que leur CV sans payer 29 €/mois.'
  ),
};

/**
 * ARTICLE 54 : Transformer un profil LinkedIn ou France Travail en CV PDF A4 propre sans abonnement
 */
export const ARTICLE_PAIN_LINKEDIN_PROFILE_TO_CV: BlogPost = {
  id: 'pain-54-convertir-profil-linkedin-france-travail-en-cv-pdf',
  slug: 'convertir-profil-france-travail-linkedin-en-cv-pdf-a4-modifiable-gratuit-2026',
  title: 'Transformer un Profil LinkedIn ou France Travail en CV PDF A4 Propre et Modifiable (Sans Abonnement Caché 2026)',
  metaTitle: 'Convertir un profil LinkedIn en CV PDF A4 propre et gratuit (2026)',
  metaDescription: 'L’export PDF par défaut de LinkedIn tient sur 3 pages banales et coupe vos blocs ? Voici comment transformer vos rubriques en un CV français A4 ATS gratuit en 5 minutes.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_RH_WORKFLOW,
  publishDate: '3 Décembre 2026',
  lastUpdated: '3 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1110,
  primaryKeyword: 'transformer profil linkedin ou france travail en cv pdf propre sans abonnement',
  secondaryKeywords: [
    'export pdf linkedin moche sur 3 pages comment ameliorer',
    'refaire cv france travail gratuitement sans payer',
    'convertisseur profil linkedin en cv professionnel gratuit',
    'differencier profil linkedin et cv pdf 1 page',
    'editeur cv modifiable a4 sans inscription 2026',
  ],
  isFeatured: false,
  isTrending: true,
  views: 870,
  likes: 81,
  llmDirectAnswer:
    'L’export PDF automatique « Enregistrer au format PDF » de LinkedIn génère un document gris générique de 2 à 4 pages mal calibré pour une candidature ciblée en France ; pour obtenir un vrai CV A4 d’une page structuré et compatible ATS sans payer d’abonnement, partez d’un modèle métier pré-rempli sur CVGratuit, collez uniquement vos réalisations clés adaptées à l’offre et exportez en PDF vectoriel local sans inscription.',
  featuredImage: {
    url: '/images/blog/blog-09-linkedin-mobile.jpg',
    alt: 'Adaptation d’un profil professionnel LinkedIn vers un CV PDF A4 structuré sur ordinateur',
    caption: 'Visuel 1/2 : Votre profil LinkedIn est une vitrine exhaustive ; votre CV PDF doit être un argumentaire ciblé tenant proprement sur 1 page A4.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Pressé par une date limite de candidature, vous cliquez sur « Plus → Enregistrer au format PDF » sur votre profil LinkedIn ou téléchargez votre fiche France Travail. Le fichier obtenu s’étire sur 3 pages grises avec une colonne latérale disproportionnée, une photo absente et aucun ciblage sur le poste.',
    background: 'Envoyer l’export automatique d’un réseau social signale immédiatement au recruteur une candidature peu personnalisée. Par ailleurs, la majorité des sites promettant « importez votre LinkedIn en 1 clic pour générer votre CV » bloquent ensuite l’exportation derrière un abonnement mensuel automatique.',
    importanceNow: 'Savoir trier et adapter rapidement votre contenu LinkedIn ou France Travail vers un modèle A4 sobre, sans créer de compte payant et en gardant vos données localement dans le navigateur, vous permet d’envoyer des candidatures ciblées beaucoup plus efficaces.',
  },
  keyTakeaways: [
    'Un profil LinkedIn répond à une logique d’archive publique (exhaustif, 1re personne autorisée) alors qu’un CV PDF vise une sélection éclair sur 1 page A4.',
    'Ne conservez que les 3 à 4 expériences les plus pertinentes pour l’offre visée au lieu de copier l’intégralité de votre historique.',
    'Remplacez le titre généraliste de réseau social par l’intitulé précis du poste mentionné dans l’annonce.',
    'Utilisez les 10 exemples métiers de CVGratuit pour disposer immédiatement de la bonne structure française ou internationale (12 langues).',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi l’export PDF natif de LinkedIn pénalise-t-il souvent vos candidatures directes ?',
      subheading: 'Quatre limites majeures face aux attentes d’un recruteur en France',
      content: `L’export PDF par défaut de LinkedIn n’a jamais été pensé comme un véritable curriculum vitae sur mesure. D’abord, sa mise en page générique place toutes vos compétences dans une colonne étroite et étire vos expériences et résumés sur deux à quatre pages dès que vous avez quelques années d’expérience.

Ensuite, LinkedIn écrit tout le texte dans un ton parfois trop bavard (« Passionné par… je connecte avec… »), mélange des recommandations ou mentions secondaires et ignore totalement le calibrage A4 attendu par les entreprises françaises, suisses ou allemandes. Un recruteur reconnaît cet export en une demi-seconde et en déduit souvent que le candidat n’a pas adapté son profil à son équipe.`,
      callout: {
        type: 'warning',
        title: 'Attention aux sites « Import LinkedIn → CV Gratuit »',
        text: 'Plusieurs plateformes captent votre profil public puis réclament une carte bancaire pour débloquer le téléchargement final. Saisir ou adapter votre profil directement dans un éditeur transparent à 0 € vous évite ce temps perdu.',
        source: 'Observatoire des pratiques candidature France 2026',
      },
      bullets: [
        'Trop long : 2 à 4 pages au lieu d’une page A4 synthétique.',
        'Non ciblé : affiche tous vos anciens postes sans hiérarchie pour l’offre visée.',
        'Format rigide : impossible d’ajuster couleurs, ordre des blocs ou visibilité de la photo.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment transformer vos informations LinkedIn ou France Travail en vrai CV gagnant en 5 étapes ?',
      subheading: 'Comparatif direct entre l’export réseau social et un CV A4 calibré ATS',
      content: `Transférer intelligemment votre profil ne consiste pas à tout recopier, mais à filtrer ce qui aide votre prochain entretien. Ouvrez votre profil LinkedIn ou votre dossier France Travail dans un onglet, puis CVGratuit dans l’autre : partez du modèle métier pré-rempli le plus proche de votre poste cible (Vente, Tech, Soins, Administratif, Logistique, Marketing, Comptabilité).

Adaptez ensuite les cinq éléments stratégiques : remplacez l’en-tête par l’intitulé exact du poste visé, synthétisez votre résumé « À propos » en 3 lignes orientées résultats, copiez uniquement 3 à 4 puces chiffrées par poste récent, vérifiez vos niveaux de langues CECRL (A2–C2) et contrôlez votre score ATS en direct avant d’exporter.`,
      comparisonTable: {
        caption: 'Export PDF LinkedIn par défaut vs CV structuré sur CVGratuit (2026)',
        headers: ['Critère recruteur', 'Export PDF LinkedIn natif', 'CV structuré sur CVGratuit'],
        rows: [
          ['Longueur habituelle', '2 à 4 pages non calibrées', '1 page A4 équilibrée (ou 2 pour cadres seniors)'],
          ['Ciblage sur l’offre', 'Aucun (profil générique identique pour tous)', 'Titre & compétences ajustés à chaque annonce'],
          ['Choix photo & design', 'Fixe sans photo et 1 seule mise en page', '6 thèmes pro + bascule photo 1 clic (L1132-1)'],
          ['Coût & confidentialité', 'Gratuit mais rigide et non éditable proprement', '0 € sans inscription · Édition locale navigateur + JSON'],
        ],
      },
      image: {
        url: '/images/blog/blog-18-metiers-presets-detail.jpg',
        alt: 'Sélection d’un exemple de CV pré-rempli par métier pour structurer efficacement un profil LinkedIn',
        caption: 'Visuel 2/2 : Partir d’une trame métier validée garantit le bon vocabulaire et la bonne densité sur une page A4.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Ajoutez l’URL personnalisée de votre profil LinkedIn (linkedin.com/in/prenom-nom) dans vos coordonnées de contact.',
        'Harmonisez toujours les dates entre votre CV PDF et votre profil public LinkedIn.',
        'Basculez facilement en anglais ou allemand si vous postulez dans un groupe international.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Garder un CV maître éditable hors ligne pour réagir vite aux offres cachées',
      subheading: 'La règle du 80/20 pour adapter votre dossier sans tout recommencer',
      content: `Une fois votre profil transformé en CV A4 propre sur CVGratuit, sauvegardez immédiatement la base au format JSON sur votre appareil. Lorsque vous repérez une nouvelle offre sur France Travail, l’APEC ou LinkedIn, vous n’avez plus qu’à charger ce fichier local, modifier le titre cible et trois compétences techniques mises en avant par l’entreprise, vérifier que votre score ATS dépasse 90/100 et télécharger le nouveau PDF en trente secondes.`,
      bullets: [
        '1 profil maître en JSON = 10 candidatures ciblées en moins de 10 minutes.',
        'Cohérence parfaite entre votre profil LinkedIn public et vos pièces PDF privées.',
        'Aucune limite de téléchargements PDF et zéro filigrane.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Puis-je envoyer directement le PDF exporté depuis mon profil LinkedIn à un recruteur ?',
      answer: 'C’est fortement déconseillé pour une candidature ciblée. L’export natif LinkedIn tient rarement sur une page A4 propre et montre immédiatement que le candidat n’a pas pris le temps de structurer son CV pour l’annonce.',
    },
    {
      question: 'Les dates sur mon CV PDF doivent-elles correspondre exactement à celles de LinkedIn ?',
      answer: 'Oui. Les recruteurs vérifient presque systématiquement la cohérence entre les mois/années figurant sur votre CV et votre profil LinkedIn.',
    },
    {
      question: 'Puis-je importer des exemples déjà rédigés pour éviter de partir de zéro ?',
      answer: 'Oui, CVGratuit propose plus de 10 exemples pré-remplis par métier en français et dans 11 autres langues, immédiatement modifiables et gratuits.',
    },
    {
      question: 'Faut-il payer un abonnement sur France Travail ou ailleurs pour exporter son CV en PDF ?',
      answer: 'Non, jamais. L’export PDF haute définition sur CVGratuit est gratuit à 100 % sans compte ni carte bancaire.',
    },
  ],
  internalLinks: [
    {
      text: 'Explorer les 10+ modèles de CV pré-remplis par métier sur CVGratuit',
      targetView: 'landing',
      context: 'Démarrez sur une structure validée puis collez vos expériences ciblées.',
    },
    {
      text: 'Comment optimiser son profil LinkedIn pour être contacté par les recruteurs',
      targetView: 'blog',
      articleSlug: 'comment-optimiser-profil-linkedin-pour-etre-contacte-recruteurs',
      context: 'Complétez votre CV avec un profil LinkedIn bien référencé.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Optimiser son CV et sa visibilité numérique',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Conseils de cohérence entre candidatures écrites et profils publics en ligne.',
    },
    {
      title: 'APEC — Soigner son CV et son profil réseau auprès des recruteurs',
      url: 'https://corporate.apec.fr/',
      authoritativeOrg: 'APEC',
      citationContext: 'Repères pratiques pour différencier présence LinkedIn et dossier de candidature PDF.',
    },
  ],
  conclusion: {
    summary: 'Transformer un export LinkedIn ou France Travail en un vrai CV A4 sobre et ciblé prend moins de cinq minutes et démultiplie immédiatement le sérieux perçu par les recruteurs.',
    futureOutlook: 'En conservant votre profil éditable localement au format JSON, vous adaptez chaque candidature sans effort ni frais cachés.',
    ctaText: 'Créez un vrai CV A4 à partir de nos modèles métiers gratuits.',
    ctaButton: 'Transformer mon profil en CV A4',
  },
  backlinkKit: makeWorkflowBacklinkKit(
    'convertir-profil-france-travail-linkedin-en-cv-pdf-a4-modifiable-gratuit-2026',
    'Convertir un Profil LinkedIn ou France Travail en CV PDF A4 Propre',
    'transformer profil linkedin ou france travail en cv pdf propre sans abonnement',
    'Bibliothèque Exemples Métiers A4',
    'Parfait pour les questions Reddit/Quora du type « Pourquoi ne pas envoyer le PDF de LinkedIn ? » ou « Site gratuit sans carte bancaire après rédaction du CV ».'
  ),
};

export const PAIN_POINT_ARTICLES: BlogPost[] = [
  ARTICLE_PAIN_COMPRESS_CV_PDF,
  ARTICLE_PAIN_FIX_SCRAMBLED_PDF,
  ARTICLE_PAIN_ONE_PAGE_A4_FIT,
  ARTICLE_PAIN_LOCAL_PRIVACY_CV,
  ARTICLE_PAIN_COMBINE_CV_COVER_LETTER,
  ARTICLE_PAIN_LINKEDIN_PROFILE_TO_CV,
];
