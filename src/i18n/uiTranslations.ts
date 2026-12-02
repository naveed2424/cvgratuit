import { SiteLanguage } from './types';

export interface UiTranslations {
  nav: {
    blog: string;
    templates: string;
    examples: string;
    howItWorks: string;
    atsChecker: string;
    reviews: string;
    about: string;
    contact: string;
    createCv: string;
    home: string;
  };
  hero: {
    usersBadge: string;
    founderBadge: string;
    ourStory: string;
    h1Line1: string;
    h1Line2: string;
    h1Accent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustpilotText: string;
    officeBadge: string;
    atsBadge: string;
    scoreBadge: string;
  };
  sections: {
    recruiterIntro: string;
    stepsPill: string;
    stepsTitle: string;
    stepsSubtitle: string;
    steps: { title: string; desc: string; tag: string }[];
    stepsCta: string;
    templatesPill: string;
    templatesTitle: string;
    templatesSubtitle: string;
    idealFor: string;
    useTemplate: string;
    reasonsTitle: string;
    reasonsSubtitle: string;
    reasons: { title: string; desc: string }[];
    examplesTitle: string;
    examplesSubtitle: string;
    loadExample: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    pillars: { title: string; desc: string; cta: string }[];
    testimonialsBadge: string;
    testimonialsTitle: string;
    testimonialsSubtitle: string;
    hiredAt: string;
    seeAllReviews: string;
    founderPill: string;
    founderQuote: string;
    founderBio: string;
    founderMore: string;
    eeatPill: string;
    eeatTitle: string;
    eeatSubtitle: string;
    bottomTitle: string;
    bottomSubtitle: string;
    bottomCta: string;
    footerDesc: string;
    footerFeatures: string;
    footerGuides: string;
    footerInfo: string;
    footerCopyright: string;
    faqEyebrow: string;
    faqHeading: string;
    faqSubtitle: string;
    faqSearchPlaceholder: string;
    faqExpandAll: string;
    faqCollapseAll: string;
    faqAllFilter: string;
    directAnswerLabel: string;
    directAnswerText: string;
    lastUpdatedStamp: string;
    eeatQna: { question: string; directAnswer: string; body: string }[];
    comparisonTitle: string;
    comparisonCaption: string;
    comparisonHeaders: [string, string, string];
    comparisonRows: [string, string, string][];
    eeatVerifiedByLabel: string;
  };
  editor: {
    liveBadge: string;
    workspaceBadge: string;
    changePreset: string;
    presetsShort: string;
    atsScore: string;
    saveJson: string;
    importJson: string;
    invalidJson: string;
    viewCv: string;
    backToEdit: string;
    loadSampleInLang: string;
    sampleLoadedHint: string;
    coverLetterSyncNote: string;
    tabs: {
      personal: string;
      experience: string;
      education: string;
      skills: string;
      languages: string;
      style: string;
      coverLetter: string;
    };
    preview: {
      zoomOut: string;
      zoomIn: string;
      resetZoom: string;
      copyText: string;
      copied: string;
      downloadPdf: string;
    };
    progress: {
      title: string;
      sectionsValidated: string;
      nextStep: string;
      completeMessage: string;
      statusComplete: string;
      statusAlmost: string;
      statusGood: string;
      statusTodo: string;
    };
    personal: {
      heading: string;
      subheading: string;
      firstName: string;
      lastName: string;
      jobTitle: string;
      jobTitleTip: string;
      email: string;
      phone: string;
      postalCode: string;
      city: string;
      country: string;
      license: string;
      linkedin: string;
      website: string;
      photoTitle: string;
      photoVisible: string;
      photoHidden: string;
      choosePhoto: string;
      photoTip: string;
      summaryLabel: string;
      aiOptimize: string;
      aiGenerating: string;
      summaryTip: string;
    };
    experience: {
      heading: string;
      subheading: string;
      addBtn: string;
      unnamedRole: string;
      roleLabel: string;
      companyLabel: string;
      locationLabel: string;
      startDateLabel: string;
      endDateLabel: string;
      currentLabel: string;
      descriptionLabel: string;
      highlightsLabel: string;
      aiBullets: string;
      aiGenerating: string;
      addHighlight: string;
      newRoleDefault: string;
      newCompanyDefault: string;
      newDescDefault: string;
      newHighlightDefault: string;
    };
    education: {
      heading: string;
      subheading: string;
      addBtn: string;
      itemLabel: string;
      degreeLabel: string;
      institutionLabel: string;
      cityLabel: string;
      yearLabel: string;
      detailsLabel: string;
    };
    skills: {
      heading: string;
      subheading: string;
      hardLabel: string;
      hardPlaceholder: string;
      addBtn: string;
      noHardYet: string;
      hardSuggestionsLabel: string;
      softLabel: string;
      softPlaceholder: string;
      noSoftYet: string;
      softSuggestionsLabel: string;
      cefrLevels: string[];
      hardSuggestions: string[];
      softSuggestions: string[];
    };
    languagesSection: {
      heading: string;
      addBtn: string;
      langPlaceholder: string;
      interestsHeading: string;
      interestsDesc: string;
      interestsPlaceholder: string;
      noInterests: string;
    };
    styleSection: {
      heading: string;
      subheading: string;
      templatesLabel: string;
      recommendedFor: string;
      colorsLabel: string;
      fontsLabel: string;
    };
    coverLetterSection: {
      badge: string;
      heading: string;
      subheading: string;
      presetLabel: string;
      presetReply: string;
      presetSpontaneous: string;
      presetInternship: string;
      aiWrite: string;
      companyHeading: string;
      companyLabel: string;
      recipientLabel: string;
      dateLabel: string;
      subjectLabel: string;
      introLabel: string;
      body1Label: string;
      body2Label: string;
      conclusionLabel: string;
      previewA4: string;
      copyBtn: string;
      copiedBtn: string;
      downloadPdfBtn: string;
    };
    atsModal: {
      title: string;
      subtitle: string;
      description: string;
      criteriaHeading: string;
      completedBadge: string;
      continueBtn: string;
      excellentLabel: string;
      goodLabel: string;
      improveLabel: string;
    };
    presetsModal: {
      badge: string;
      title: string;
      subtitle: string;
      loadBtn: string;
      moreCount: string;
      footerNote: string;
      closeBtn: string;
    };
  };
}

const FR_UI: UiTranslations = {
  nav: {
    blog: 'Le Blog Emploi & 6 Catégories',
    templates: 'Modèles de CV',
    examples: 'Exemples par métier',
    howItWorks: 'Comment ça marche',
    atsChecker: 'ATS Checker',
    reviews: 'Avis',
    about: 'À propos & Fondateur',
    contact: 'Contact',
    createCv: 'Créer mon CV',
    home: 'Accueil',
  },
  hero: {
    usersBadge: '+1 million d\'utilisateurs satisfaits',
    founderBadge: 'Initié par Naveed Afzal (20+ ans tech)',
    ourStory: 'Notre histoire →',
    h1Line1: 'Créez un CV parfait',
    h1Line2: 'en quelques minutes',
    h1Accent: 'grâce à l\'IA',
    subtitle: 'Créez un CV percutant grâce à nos modèles approuvés par les recruteurs et notre assistant intelligent. 100% gratuit, sans abonnement caché, téléchargement PDF direct.',
    ctaPrimary: 'Créer mon CV gratuit',
    ctaSecondary: 'Choisir un exemple par métier',
    trustpilotText: 'sur Trustpilot (plus de 14 000 avis vérifiés)',
    officeBadge: 'Tour d\'affaires & Espace RH certifié',
    atsBadge: 'Postes informatiques de test ATS',
    scoreBadge: 'Score ATS : 95%',
  },
  sections: {
    recruiterIntro: 'Nos candidats sont embauchés par les plus grandes entreprises* :',
    stepsPill: 'Processus rapide & 100% sans frais',
    stepsTitle: 'Créez votre CV en 4 étapes simples',
    stepsSubtitle: 'Un processus fluide, intuitif et sans barrière financière pour concevoir une candidature gagnante.',
    steps: [
      { title: 'Démarrez à votre façon', desc: 'Importez un CV existant, partez d\'une feuille blanche ou sélectionnez un métier pré-rempli par nos experts RH.', tag: '+10 métiers disponibles' },
      { title: 'Rédigez avec l\'IA', desc: 'Bénéficiez de formulations percutantes, d\'accroches ciblées et de verbes d\'action avec résultats chiffrés.', tag: 'Optimisé pour les ATS' },
      { title: 'Personnalisez-le', desc: 'Ajustez les couleurs, typographies, espacements et activez la photo en un clic selon votre convenance.', tag: '6 thèmes graphiques' },
      { title: 'Téléchargez et postulez', desc: 'Exportez directement en PDF standard A4 haute qualité sans payer, sans abonnement et sans filigrane.', tag: '100% Gratuit & Illimité' },
    ],
    stepsCta: 'Créer mon CV maintenant',
    templatesPill: 'Galerie de thèmes professionnels',
    templatesTitle: 'Choisissez votre modèle de CV professionnel',
    templatesSubtitle: 'Tous nos modèles de CV sont rigoureusement testés et approuvés par des recruteurs en Europe.',
    idealFor: 'Idéal pour :',
    useTemplate: 'Utiliser ce modèle',
    reasonsTitle: '6 raisons de créer votre CV avec CVGratuit',
    reasonsSubtitle: 'La seule plateforme multilingue pensée de bout en bout pour simplifier votre recherche d\'emploi.',
    reasons: [
      { title: 'Créateur de CV en ligne', desc: 'Créez votre CV en ligne dans un éditeur épuré, sans distraction et avec prévisualisation temps réel en format A4.' },
      { title: 'Contenus pré-rédigés', desc: 'Vous ne savez pas quoi écrire ? Partez d\'un contenu validé par des recruteurs par métier et personnalisez-le.' },
      { title: 'Assistant IA intelligent', desc: 'Obtenez des suggestions de contenu sur mesure dans 12 langues pour votre CV, approuvées par des recruteurs.' },
      { title: '12 langues & CV complet traduit', desc: 'Générez l\'intégralité de votre CV et vos rubriques dans la langue de votre choix (FR, DE, EN, ES, IT, PT, NL, PL, AR, TR, RU, JA).' },
      { title: 'Créateur de lettre de motivation', desc: 'Créez une lettre de motivation assortie en quelques clics, reprenant le même code couleur et le même design.' },
      { title: 'Modèles 100% optimisés ATS', desc: 'Passez sans encombre le filtre des robots de recrutement (Taleo, Workday, Taleez) grâce à une structure normalisée.' },
    ],
    examplesTitle: 'Exemples de CV rédigés par métier',
    examplesSubtitle: 'Cliquez sur un métier pour charger un modèle complet pré-rempli avec des réalisations chiffrées.',
    loadExample: 'Charger cet exemple',
    pillarsTitle: 'Tout ce qu\'il vous faut pour décrocher des entretiens',
    pillarsSubtitle: 'Les 3 piliers indispensables d\'une candidature victorieuse réunis au même endroit.',
    pillars: [
      { title: 'Créateur de CV', desc: 'Créez un CV clair et professionnel que les recruteurs lisent en un coup d\'œil. Téléchargement PDF haute définition immédiat.', cta: 'Créer mon CV maintenant' },
      { title: 'Lettre de motivation', desc: 'Rédigez une lettre de motivation percutante assortie à la charte de votre CV avec nos modèles pré-rédigés.', cta: 'Rédiger ma lettre de motivation' },
      { title: 'Resume checker (Score ATS)', desc: 'Obtenez un retour clair et concret sur votre score de compatibilité ATS et les mots-clés manquants.', cta: 'Tester mon score CV' },
    ],
    testimonialsBadge: '4.9 / 5 sur plus de 14 000 avis certifiés',
    testimonialsTitle: 'Ce que disent nos candidats',
    testimonialsSubtitle: 'Des milliers de professionnels ont décroché leur nouvel emploi grâce à CVGratuit.',
    hiredAt: 'Embauché chez',
    seeAllReviews: 'Consulter tous les avis et laisser un commentaire',
    founderPill: 'Pourquoi ce site est 100% gratuit ? L\'engagement de son créateur',
    founderQuote: '« La technologie doit simplifier la vie des gens, pas leur imposer des abonnements cachés. »',
    founderBio: 'Fort de plus de 20 ans d\'expérience dans l\'ingénierie web, Naveed Afzal a créé CVGratuit pour offrir à chaque candidat un outil multilingue complet, sans frais de téléchargement PDF ni engagement bancaire.',
    founderMore: 'En savoir plus sur nos engagements',
    eeatPill: 'Guide Recrutement 2026 – E-E-A-T & Autorité RH',
    eeatTitle: 'Comment réussir son CV en France et en Europe : Les normes des recruteurs',
    eeatSubtitle: 'Rédigé et validé par notre comité de consultants en ressources humaines certifiés (APEC, France Travail).',
    bottomTitle: 'Démarquez-vous avec un modèle de CV élégant et décrochez le job de vos rêves.',
    bottomSubtitle: 'Rejoignez plus d\'un million de candidats qui ont transformé leur carrière grâce à notre outil 100% gratuit.',
    bottomCta: 'Créer mon CV gratuit en 2 minutes',
    footerDesc: 'La plateforme multilingue de référence pour concevoir gratuitement son Curriculum Vitae et sa lettre de motivation PDF conforme aux normes ATS.',
    footerFeatures: 'Toutes les fonctionnalités',
    footerGuides: 'Conseils & Guides RH',
    footerInfo: 'Informations & Fondateur',
    footerCopyright: '© 2026 CVGratuit – Tous droits réservés. Conforme aux règles Google AdSense & RGPD.',
    faqEyebrow: 'Réponses rapides · Normes recrutement 2026',
    faqHeading: 'Questions fréquentes sur le recrutement et le CV',
    faqSubtitle: 'Des réponses claires et vérifiées sur les logiciels ATS, la négociation salariale et notre éditeur 100 % gratuit.',
    faqSearchPlaceholder: 'Rechercher une question (ex : ATS, photo, salaire, relance)...',
    faqExpandAll: 'Tout développer',
    faqCollapseAll: 'Tout réduire',
    faqAllFilter: 'Toutes',
    directAnswerLabel: 'En bref',
    directAnswerText:
      'CVGratuit (cvgratuite.netlify.app) est un générateur de CV en ligne 100 % gratuit, sans inscription ni filigrane, qui exporte des PDF vectoriels A4 compatibles avec les filtres ATS (Workday, SAP Taleo, Welcome to the Jungle, Taleez) dans 12 langues.',
    lastUpdatedStamp: 'Mis à jour le 2 décembre 2026',
    eeatQna: [
      {
        question: 'Quelle structure doit suivre un CV efficace en France et en Europe en 2026 ?',
        directAnswer:
          'Un CV français performant tient idéalement sur 1 page A4 jusqu’à 7 à 10 ans d’expérience et s’articule autour de 5 blocs ordonnés : coordonnées, titre de poste ciblé, accroche de 3 lignes, expériences chiffrées, formations et compétences.',
        body: 'Privilégiez des verbes d’action et des indicateurs mesurables (+22 % de chiffre d’affaires, délai réduit de 15 %) plutôt qu’une liste de tâches passives. Pour les profils cadres ou seniors au-delà de 10 ans d’expérience (normes APEC), deux pages structurées sont parfaitement admises.',
      },
      {
        question: 'Faut-il obligatoirement mettre une photo, son âge ou sa situation familiale sur un CV en France ?',
        directAnswer:
          'Non : en vertu de l’article L1132-1 du Code du travail sur la non-discrimination, ni la photo, ni l’âge, ni la situation familiale ne sont obligatoires sur un CV en France.',
        body: 'La photo reste simplement d’usage courant dans certains secteurs de relation client (commerce, accueil, hôtellerie) ou dans la zone DACH (Allemagne, Suisse). L’éditeur CVGratuit vous permet d’afficher ou de masquer la photo en un clic selon le pays et le poste visé.',
      },
      {
        question: 'Comment optimiser son CV pour passer les filtres des logiciels ATS (Workday, SAP Taleo, Welcome to the Jungle) ?',
        directAnswer:
          'Pour dépasser 90 % de compatibilité ATS, exportez un PDF vectoriel sélectionnable contenant du texte linéaire réel, sans texte incrusté dans des images ni jauges graphiques d’étoiles ou de pourcentages.',
        body: 'Reprenez exactement les intitulés techniques et outils cités dans l’offre d’emploi (ex. Salesforce, Excel, SAP, Python), nommez les rubriques de manière standard (« Expérience professionnelle », « Formation », « Langues ») avec des niveaux CECRL A2–C2 explicites.',
      },
    ],
    comparisonTitle: 'Comparatif vérifié 2026 : CVGratuit face aux critères ATS et éditeurs payants',
    comparisonCaption:
      'Données vérifiées en décembre 2026 selon les tests de parsing PDF (Workday, SAP Taleo, Welcome to the Jungle, Workable) et pratiques du marché français.',
    comparisonHeaders: ['Critère vérifié', 'CVGratuit (cvgratuite.netlify.app)', 'Éditeurs payants classiques'],
    comparisonRows: [
      ['Tarif export PDF A4', '0 € illimité · Sans carte bancaire', '1,95 € d’essai puis 24,90 € à 39,90 €/mois'],
      ['Création de compte obligatoire', 'Non · Accès immédiat', 'Oui · Compte requis avant export'],
      ['Filigrane sur le PDF', 'Aucun filigrane', 'Présent hors formule payante'],
      ['Compatibilité ATS réelle', 'PDF vectoriel A4 · Workday, SAP Taleo, Welcome to the Jungle', 'Blocs graphiques ou images souvent rejetés'],
      ['Langues (UI + CV complet)', '12 langues complètes (FR, DE, EN, ES, IT, PT, NL, PL, AR, TR, RU, JA)', '1 à 3 langues partielles'],
      ['Conformité droit & RGPD', 'Article L1132-1 + CECRL A2–C2 · Stockage navigateur local & JSON', 'Stockage serveur tiers et relances mail'],
    ],
    eeatVerifiedByLabel: 'Supervisé par Naveed Afzal (Ingénieur web, 20+ ans) & Comité RH CVGratuit',
  },
  editor: {
    liveBadge: 'Éditeur en direct',
    workspaceBadge: 'Poste A4 actif',
    changePreset: 'Changer de métier pré-rempli',
    presetsShort: 'Métiers',
    atsScore: 'Score ATS',
    saveJson: 'Sauvegarder',
    importJson: 'Importer',
    invalidJson: 'Fichier JSON invalide.',
    viewCv: 'Voir CV',
    backToEdit: 'Retour Écriture',
    loadSampleInLang: 'Charger l\'exemple CV complet en Français',
    sampleLoadedHint: 'Exemple de CV complet adapté automatiquement',
    coverLetterSyncNote: 'Votre lettre de motivation utilise automatiquement la même charte graphique et couleur que votre CV.',
    tabs: {
      personal: 'Coordonnées',
      experience: 'Expériences',
      education: 'Formations',
      skills: 'Compétences',
      languages: 'Langues & Loisirs',
      style: 'Modèles & Couleurs',
      coverLetter: 'Lettre de Motivation',
    },
    preview: {
      zoomOut: 'Zoom arrière',
      zoomIn: 'Zoom avant',
      resetZoom: 'Réinitialiser le zoom',
      copyText: 'Copier texte',
      copied: 'Copié !',
      downloadPdf: 'Télécharger en PDF (Gratuit)',
    },
    progress: {
      title: 'Complétion du profil',
      sectionsValidated: 'rubriques validées',
      nextStep: 'Prochaine étape',
      completeMessage: 'Votre CV est complet et prêt à être téléchargé en PDF',
      statusComplete: 'Profil complet',
      statusAlmost: 'Presque prêt',
      statusGood: 'En bonne voie',
      statusTodo: 'À compléter',
    },
    personal: {
      heading: 'Informations personnelles & Coordonnées',
      subheading: 'Renseignez vos coordonnées directes pour permettre aux recruteurs de vous contacter facilement.',
      firstName: 'Prénom *',
      lastName: 'Nom *',
      jobTitle: 'Titre professionnel ciblé *',
      jobTitleTip: 'Conseil recruteur : Alignez ce titre exactement avec l\'intitulé de l\'offre d\'emploi visée.',
      email: 'Adresse email *',
      phone: 'Numéro de téléphone *',
      postalCode: 'Code Postal',
      city: 'Ville',
      country: 'Pays',
      license: 'Permis & Véhicule',
      linkedin: 'Lien LinkedIn',
      website: 'Site web ou Portfolio',
      photoTitle: 'Photo de profil (optionnelle)',
      photoVisible: 'Visible sur le CV',
      photoHidden: 'Masquée',
      choosePhoto: 'Choisir une photo depuis votre appareil',
      photoTip: 'Format carré recommandé (JPG, PNG). Photo professionnelle sur fond sobre.',
      summaryLabel: 'Accroche / Profil professionnel',
      aiOptimize: 'Optimiser avec l\'IA',
      aiGenerating: 'Rédaction IA...',
      summaryTip: 'Une bonne accroche résume en 3 phrases votre valeur ajoutée, vos années d\'expérience et votre objectif.',
    },
    experience: {
      heading: 'Expériences professionnelles',
      subheading: 'Mettez en avant vos résultats chiffrés et compétences acquises.',
      addBtn: 'Ajouter un poste',
      unnamedRole: 'Poste non renseigné',
      roleLabel: 'Intitulé du poste *',
      companyLabel: 'Entreprise *',
      locationLabel: 'Ville / Lieu',
      startDateLabel: 'Date de début *',
      endDateLabel: 'Date de fin',
      currentLabel: 'En poste',
      descriptionLabel: 'Contexte de la mission (optionnel)',
      highlightsLabel: 'Réalisations concrètes & Chiffres clés',
      aiBullets: '+ Puces suggérées par l\'IA',
      aiGenerating: 'Génération...',
      addHighlight: 'Ajouter une réalisation',
      newRoleDefault: 'Nouveau Poste',
      newCompanyDefault: 'Nom de l\'Entreprise',
      newDescDefault: 'Missions principales et responsabilités confiées.',
      newHighlightDefault: 'Nouvelle réalisation chiffrée avec verbe d\'action',
    },
    education: {
      heading: 'Diplômes & Formations',
      subheading: 'Listez vos diplômes d\'État, certifications et parcours universitaire.',
      addBtn: 'Ajouter une formation',
      itemLabel: 'Formation #',
      degreeLabel: 'Diplôme / Intitulé *',
      institutionLabel: 'Établissement / Université *',
      cityLabel: 'Ville',
      yearLabel: 'Année d\'obtention *',
      detailsLabel: 'Mention ou précision',
    },
    skills: {
      heading: 'Compétences techniques & Savoir-être',
      subheading: 'Les compétences sont analysées en priorité par les robots ATS et les recruteurs.',
      hardLabel: 'Compétences techniques & Outils (Hard skills)',
      hardPlaceholder: 'Ex : Négociation, Excel TCD, React, Cegid...',
      addBtn: 'Ajouter',
      noHardYet: 'Aucune compétence ajoutée pour l\'instant.',
      hardSuggestionsLabel: 'Suggestions populaires (cliquez pour ajouter) :',
      softLabel: 'Qualités relationnelles & Savoir-être (Soft skills)',
      softPlaceholder: 'Ex : Esprit d\'équipe, Sens de l\'organisation...',
      noSoftYet: 'Aucun savoir-être ajouté.',
      softSuggestionsLabel: 'Qualités appréciées par les recruteurs :',
      cefrLevels: [
        'Langue maternelle',
        'Bilingue (C2)',
        'Courant professionnel (C1)',
        'Intermédiaire supérieur (B2)',
        'Intermédiaire (B1)',
        'Élémentaire / Notions (A2)',
      ],
      hardSuggestions: [
        'Gestion de projet', 'Techniques de vente', 'Pack Office (Excel)', 'Communication écrite & orale',
        'Relation client', 'Négociation B2B', 'Merchandising', 'Anglais professionnel',
      ],
      softSuggestions: [
        'Rigueur & Organisation', 'Sens du service client', 'Esprit d\'équipe', 'Autonomie',
        'Adaptabilité', 'Gestion du stress', 'Force de proposition',
      ],
    },
    languagesSection: {
      heading: 'Langues vivantes (Standard CECRL)',
      addBtn: 'Ajouter une langue',
      langPlaceholder: 'Ex : Anglais, Allemand...',
      interestsHeading: 'Centres d\'intérêt & Loisirs',
      interestsDesc: 'Les loisirs permettent d\'engager la conversation lors de l\'entretien.',
      interestsPlaceholder: 'Ex : Photographie argentique, Semi-marathon...',
      noInterests: 'Aucun loisir renseigné.',
    },
    styleSection: {
      heading: 'Personnalisation du style & Modèles',
      subheading: 'Sélectionnez un modèle de CV, votre couleur dominante et la typographie souhaitée.',
      templatesLabel: 'Modèles professionnels de CV (100% gratuits)',
      recommendedFor: 'Recommandé pour :',
      colorsLabel: 'Couleur principale d\'accentuation',
      fontsLabel: 'Police de caractères',
    },
    coverLetterSection: {
      badge: 'Lettre de motivation assortie',
      heading: 'Rédigez votre lettre avec la même charte graphique',
      subheading: 'Personnalisez les coordonnées du destinataire et adaptez le corps du texte.',
      presetLabel: 'Charger un modèle type :',
      presetReply: '📄 Réponse à une annonce',
      presetSpontaneous: '✉️ Candidature spontanée',
      presetInternship: '🎓 Stage / Alternance',
      aiWrite: 'Rédiger avec l\'IA',
      companyHeading: 'Coordonnées de l\'entreprise',
      companyLabel: 'Entreprise ciblée',
      recipientLabel: 'Destinataire (Nom / Titre)',
      dateLabel: 'Date',
      subjectLabel: 'Objet de la lettre',
      introLabel: 'Introduction & Démarche',
      body1Label: 'Vos compétences & Réalisations clés',
      body2Label: 'L\'adéquation avec l\'entreprise',
      conclusionLabel: 'Demande d\'entretien & Remerciements',
      previewA4: 'Aperçu impression format A4',
      copyBtn: 'Copier',
      copiedBtn: 'Copié',
      downloadPdfBtn: 'Télécharger la lettre en PDF',
    },
    atsModal: {
      title: 'Audit de compatibilité ATS & Recruteurs',
      subtitle: 'Analyse en temps réel de votre CV selon les critères RH.',
      description: 'Les recruteurs et robots de tri (Taleo, Workday, Welcome to the Jungle) recherchent une structure claire, des mots-clés précis et des réalisations mesurables.',
      criteriaHeading: 'Critères vérifiés sur votre CV :',
      completedBadge: 'À compléter',
      continueBtn: 'Continuer la modification du CV',
      excellentLabel: 'Excellent – CV optimisé pour 98% des logiciels ATS',
      goodLabel: 'Bon niveau – Quelques ajustements conseillés',
      improveLabel: 'À peaufiner – Renseignez les rubriques clés',
    },
    presetsModal: {
      badge: 'Bibliothèque Métiers Pré-remplis',
      title: 'Choisissez votre métier pour pré-remplir votre CV',
      subtitle: 'Chaque exemple contient des formulations réelles, compétences et réalisations chiffrées approuvées par des recruteurs.',
      loadBtn: 'Charger ce modèle',
      moreCount: 'autres',
      footerNote: 'Vous pourrez modifier librement toutes les rubriques après sélection.',
      closeBtn: 'Fermer',
    },
  },
};

const EN_UI: UiTranslations = {
  nav: {
    blog: 'Career Blog & 6 Categories',
    templates: 'CV Templates',
    examples: 'Job Examples',
    howItWorks: 'How it works',
    atsChecker: 'ATS Checker',
    reviews: 'Reviews',
    about: 'About & Founder',
    contact: 'Contact',
    createCv: 'Create my CV',
    home: 'Home',
  },
  hero: {
    usersBadge: '1M+ satisfied job seekers',
    founderBadge: 'Founded by Naveed Afzal (20+ yrs tech)',
    ourStory: 'Our story →',
    h1Line1: 'Create a winning CV',
    h1Line2: 'in just a few minutes',
    h1Accent: 'powered by AI',
    subtitle: 'Build an interview-ready resume using recruiter-approved templates and smart writing suggestions. 100% free, zero hidden subscriptions, instant A4 PDF export.',
    ctaPrimary: 'Create my free CV',
    ctaSecondary: 'Browse job examples',
    trustpilotText: 'on Trustpilot (14,000+ verified reviews)',
    officeBadge: 'Certified HR Workspace',
    atsBadge: 'Real-time ATS Scoring Lab',
    scoreBadge: 'ATS Score: 95%',
  },
  sections: {
    recruiterIntro: 'Our candidates get hired by leading global companies*:',
    stepsPill: 'Fast workflow & 100% free',
    stepsTitle: 'Build your CV in 4 simple steps',
    stepsSubtitle: 'A smooth, distraction-free editor with zero paywalls to launch your next career move.',
    steps: [
      { title: 'Start your way', desc: 'Load a pre-filled profession sample or start fresh with an ATS-ready structure.', tag: '10+ job presets' },
      { title: 'Write with AI', desc: 'Generate strong action verbs, tailored summaries, and quantified bullet points.', tag: 'ATS-optimized' },
      { title: 'Customize layout', desc: 'Pick colors, fonts, spacing, and toggle profile photo with one click.', tag: '6 visual themes' },
      { title: 'Download & Apply', desc: 'Export a crisp A4 PDF instantly with zero watermarks or credit cards required.', tag: '100% Free Forever' },
    ],
    stepsCta: 'Start building my CV now',
    templatesPill: 'Professional Template Gallery',
    templatesTitle: 'Choose your professional CV template',
    templatesSubtitle: 'Every layout is tested against modern HR recruiters and automated ATS parsers.',
    idealFor: 'Best for:',
    useTemplate: 'Use this template',
    reasonsTitle: '6 reasons to build your CV with CVGratuit',
    reasonsSubtitle: 'One privacy-first platform built to translate your entire CV and land interviews faster.',
    reasons: [
      { title: 'Live A4 CV Editor', desc: 'Edit on the left and watch your formatted A4 resume update live on the right.' },
      { title: 'Pre-written Content', desc: 'Jump-start with recruiter-validated achievements across top industries.' },
      { title: 'Smart AI Writing Assistant', desc: 'Generate tailored career summaries and bullet points in 12 languages.' },
      { title: '12 Languages & Full CV Translation', desc: 'Switch site and entire CV sections (Experience, Education, Skills, Cover Letter) to DE, EN, FR, ES & more.' },
      { title: 'Matching Cover Letter', desc: 'Create a matching cover letter sharing the exact header style and color palette.' },
      { title: '100% ATS-Compatible PDF', desc: 'Clean linear text extraction built to pass Workday, Taleo, and Lever scanners.' },
    ],
    examplesTitle: 'Pre-written CV examples by profession',
    examplesSubtitle: 'Select any role to load a complete CV with quantified accomplishments.',
    loadExample: 'Load example',
    pillarsTitle: 'Everything you need to land interviews',
    pillarsSubtitle: 'Three essential career tools unified in one free workspace.',
    pillars: [
      { title: 'CV Builder', desc: 'Design a crisp, scannable resume with immediate A4 PDF download.', cta: 'Create my CV now' },
      { title: 'Cover Letter Builder', desc: 'Craft a persuasive cover letter matching your CV design and colors.', cta: 'Write cover letter' },
      { title: 'ATS Score Checker', desc: 'Run an instant 100-point audit on structure, keywords, and completeness.', cta: 'Check my CV score' },
    ],
    testimonialsBadge: '4.9 / 5 from 14,000+ verified users',
    testimonialsTitle: 'What our candidates say',
    testimonialsSubtitle: 'Thousands of professionals landed interviews with our free A4 PDF builder.',
    hiredAt: 'Hired at',
    seeAllReviews: 'Read all reviews and leave feedback',
    founderPill: 'Why 100% free? Our founder’s commitment',
    founderQuote: '“Technology should empower job seekers, not trap them behind surprise recurring subscriptions.”',
    founderBio: 'With 20+ years in web engineering, Naveed Afzal built CVGratuit so every candidate worldwide can create and export a multilingual ATS-ready PDF for free.',
    founderMore: 'Learn more about our mission',
    eeatPill: 'Hiring Standards 2026 – HR Authority',
    eeatTitle: 'How to write an interview-winning CV across Europe & worldwide',
    eeatSubtitle: 'Reviewed by certified recruitment consultants and HR advisors.',
    bottomTitle: 'Stand out with a sharp CV and land your dream role.',
    bottomSubtitle: 'Join over 1 million candidates transforming their job search for free.',
    bottomCta: 'Create my free CV in 2 minutes',
    footerDesc: 'Multilingual free CV and cover letter builder with ATS-friendly A4 PDF export and local GDPR privacy.',
    footerFeatures: 'All Features',
    footerGuides: 'HR Guides',
    footerInfo: 'Info & Founder',
    footerCopyright: '© 2026 CVGratuit – All rights reserved. GDPR & AdSense compliant.',
    faqEyebrow: 'Quick answers · 2026 Hiring Standards',
    faqHeading: 'Frequently asked questions about CVs & ATS',
    faqSubtitle: 'Clear answers about ATS parsing, resume length, cover letters, and privacy.',
    faqSearchPlaceholder: 'Search a question (e.g. ATS, photo, salary, follow-up)...',
    faqExpandAll: 'Expand all',
    faqCollapseAll: 'Collapse all',
    faqAllFilter: 'All',
    directAnswerLabel: 'Direct Answer',
    directAnswerText:
      'CVGratuit (cvgratuite.netlify.app) is a 100% free, no-signup resume builder that exports clean A4 vector PDFs verified against major ATS parsers (Workday, SAP Taleo, Welcome to the Jungle, Workable) in 12 languages with zero watermarks.',
    lastUpdatedStamp: 'Updated December 2, 2026',
    eeatQna: [
      {
        question: 'What structure should a winning European & international CV follow in 2026?',
        directAnswer:
          'An effective CV keeps to 1 A4 page for up to 7–10 years of experience and organizes 5 core blocks: contact header, target job title, 3-line summary, quantified work experience, education, and skills.',
        body: 'Lead every role with strong action verbs and measurable metrics (+22% revenue growth, -15% cycle time) instead of passive duty lists. Senior leaders, executives (APEC standards), and academic roles may use 2 clean pages.',
      },
      {
        question: 'Do you need a photo, age, or marital status on a resume in France or Europe?',
        directAnswer:
          'No: under French Labor Code Article L1132-1 (anti-discrimination), a photo, date of birth, and marital status are strictly optional on a French CV, just like in the UK and US.',
        body: 'In client-facing sectors or DACH markets (Germany, Switzerland), a professional headshot may still be appreciated. CVGratuit lets you toggle the photo on or off in a single click.',
      },
      {
        question: 'How do you optimize a CV to pass ATS screening (Workday, SAP Taleo, Lever)?',
        directAnswer:
          'To score above 90% in ATS parsing, export a selectable vector A4 PDF with standard section headings and linear text rather than text inside images or star/bar skill ratings.',
        body: 'Mirror exact technical keywords from the job description (e.g., TypeScript, SAP, Salesforce), stick to crisp section titles, and label language proficiency with standardized CEFR A2–C2 levels.',
      },
    ],
    comparisonTitle: 'Verified 2026 Benchmark: CVGratuit vs. ATS Standards & Paid Builders',
    comparisonCaption:
      'Benchmarks verified December 2026 across Workday, SAP Taleo, Welcome to the Jungle, and Workable PDF text extraction tests.',
    comparisonHeaders: ['Verified Criterion', 'CVGratuit (cvgratuite.netlify.app)', 'Typical Paywalled Builders'],
    comparisonRows: [
      ['A4 PDF download cost', '$0 / €0 unlimited · No credit card', '$1.95 trial turning into $25–$39/month'],
      ['Mandatory sign-up', 'No · Start immediately', 'Yes · Account required before download'],
      ['PDF watermark', 'Zero watermarks', 'Watermark or export paywall'],
      ['Verified ATS compatibility', 'Vector A4 PDF · Workday, SAP Taleo, Lever, Greenhouse', 'Image/canvas exports often misread'],
      ['Full CV & UI languages', '12 complete languages (EN, FR, DE, ES, IT, PT, NL, PL, AR, TR, RU, JA)', '1 to 3 partial languages'],
      ['Legal & GDPR privacy', 'Art. L1132-1 photo toggle + CEFR A2–C2 · Local JSON storage', 'Third-party server storage & marketing'],
    ],
    eeatVerifiedByLabel: 'Reviewed by Naveed Afzal (Senior Web Engineer, 20+ yrs) & CVGratuit HR Advisors',
  },
  editor: {
    liveBadge: 'Live Editor',
    workspaceBadge: 'A4 Workspace Active',
    changePreset: 'Load job preset',
    presetsShort: 'Jobs',
    atsScore: 'ATS Score',
    saveJson: 'Save JSON',
    importJson: 'Import',
    invalidJson: 'Invalid JSON file.',
    viewCv: 'Preview CV',
    backToEdit: 'Back to Editor',
    loadSampleInLang: 'Load full English CV sample',
    sampleLoadedHint: 'Full sample CV switched cleanly to selected language',
    coverLetterSyncNote: 'Your cover letter automatically inherits the exact theme and accent color of your CV.',
    tabs: {
      personal: 'Contact',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      languages: 'Languages & Interests',
      style: 'Templates & Colors',
      coverLetter: 'Cover Letter',
    },
    preview: {
      zoomOut: 'Zoom out',
      zoomIn: 'Zoom in',
      resetZoom: 'Reset zoom',
      copyText: 'Copy plain text',
      copied: 'Copied!',
      downloadPdf: 'Download PDF (Free)',
    },
    progress: {
      title: 'Profile completion',
      sectionsValidated: 'sections complete',
      nextStep: 'Next step',
      completeMessage: 'Your CV is 100% complete and ready to export as PDF',
      statusComplete: 'Complete profile',
      statusAlmost: 'Almost ready',
      statusGood: 'Good progress',
      statusTodo: 'Needs details',
    },
    personal: {
      heading: 'Personal Information & Contact',
      subheading: 'Add clear contact details so recruiters can reach you right away.',
      firstName: 'First Name *',
      lastName: 'Last Name *',
      jobTitle: 'Target Job Title *',
      jobTitleTip: 'Recruiter tip: Match this title closely to the job posting.',
      email: 'Email Address *',
      phone: 'Phone Number *',
      postalCode: 'Postal Code',
      city: 'City',
      country: 'Country',
      license: 'Driving Licence',
      linkedin: 'LinkedIn URL',
      website: 'Portfolio / Website',
      photoTitle: 'Profile Photo (optional)',
      photoVisible: 'Shown on CV',
      photoHidden: 'Hidden',
      choosePhoto: 'Upload photo from device',
      photoTip: 'Square format recommended (JPG, PNG) against a neutral background.',
      summaryLabel: 'Professional Summary',
      aiOptimize: 'Enhance with AI',
      aiGenerating: 'Writing...',
      summaryTip: 'Summarize your experience, core strengths, and career goal in 3 crisp sentences.',
    },
    experience: {
      heading: 'Work Experience',
      subheading: 'Highlight measurable achievements and impact metrics.',
      addBtn: 'Add role',
      unnamedRole: 'Untitled Position',
      roleLabel: 'Job Title *',
      companyLabel: 'Company *',
      locationLabel: 'City / Location',
      startDateLabel: 'Start Date *',
      endDateLabel: 'End Date',
      currentLabel: 'Current role',
      descriptionLabel: 'Role context (optional)',
      highlightsLabel: 'Key Achievements & Metrics',
      aiBullets: '+ Suggest bullets with AI',
      aiGenerating: 'Generating...',
      addHighlight: 'Add achievement',
      newRoleDefault: 'New Role',
      newCompanyDefault: 'Company Name',
      newDescDefault: 'Core responsibilities and scope.',
      newHighlightDefault: 'Delivered measurable impact with action verbs.',
    },
    education: {
      heading: 'Education & Qualifications',
      subheading: 'List degrees, diplomas, and formal training.',
      addBtn: 'Add education',
      itemLabel: 'Education #',
      degreeLabel: 'Degree / Qualification *',
      institutionLabel: 'Institution / University *',
      cityLabel: 'City',
      yearLabel: 'Graduation Year *',
      detailsLabel: 'Honors or specialization',
    },
    skills: {
      heading: 'Technical & Soft Skills',
      subheading: 'Keywords in this section are weighted heavily by ATS parsers.',
      hardLabel: 'Technical Skills & Tools (Hard skills)',
      hardPlaceholder: 'e.g. Project Management, Excel, React, Salesforce...',
      addBtn: 'Add',
      noHardYet: 'No technical skills added yet.',
      hardSuggestionsLabel: 'Popular suggestions (click to add):',
      softLabel: 'Interpersonal & Soft Skills',
      softPlaceholder: 'e.g. Leadership, Problem Solving, Teamwork...',
      noSoftYet: 'No soft skills added yet.',
      softSuggestionsLabel: 'Valued by hiring managers:',
      cefrLevels: [
        'Native speaker',
        'Bilingual / Proficient (C2)',
        'Fluent / Advanced (C1)',
        'Upper Intermediate (B2)',
        'Intermediate (B1)',
        'Elementary (A2)',
      ],
      hardSuggestions: [
        'Project Management', 'Consultative Sales', 'Microsoft Excel', 'Customer Retention',
        'B2B Negotiation', 'Data Analysis', 'CRM Salesforce', 'Agile / Scrum',
      ],
      softSuggestions: [
        'Attention to Detail', 'Customer Focus', 'Team Collaboration', 'Autonomy',
        'Adaptability', 'Stress Management', 'Problem Solving',
      ],
    },
    languagesSection: {
      heading: 'Languages (CEFR Standard)',
      addBtn: 'Add language',
      langPlaceholder: 'e.g. German, French, Spanish...',
      interestsHeading: 'Interests & Activities',
      interestsDesc: 'Relevant interests help spark engaging conversation during interviews.',
      interestsPlaceholder: 'e.g. Street photography, Marathon running...',
      noInterests: 'No interests added yet.',
    },
    styleSection: {
      heading: 'Design, Templates & Typography',
      subheading: 'Choose your resume layout, primary accent color, and typography.',
      templatesLabel: 'Professional CV Templates (100% Free)',
      recommendedFor: 'Recommended for:',
      colorsLabel: 'Primary Accent Color',
      fontsLabel: 'Font Family',
    },
    coverLetterSection: {
      badge: 'Matching Cover Letter',
      heading: 'Write your cover letter with matching styling',
      subheading: 'Customize recipient details and refine each paragraph.',
      presetLabel: 'Load a quick template:',
      presetReply: '📄 Job Application',
      presetSpontaneous: '✉️ Speculative Letter',
      presetInternship: '🎓 Internship / Apprentice',
      aiWrite: 'Write with AI',
      companyHeading: 'Recipient Details',
      companyLabel: 'Target Company',
      recipientLabel: 'Recipient (Name / Title)',
      dateLabel: 'Date',
      subjectLabel: 'Subject Line',
      introLabel: 'Opening & Motivation',
      body1Label: 'Relevant Experience & Results',
      body2Label: 'Why This Company',
      conclusionLabel: 'Call to Action & Closing',
      previewA4: 'A4 Print Preview',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      downloadPdfBtn: 'Download Letter PDF',
    },
    atsModal: {
      title: 'ATS Compatibility & Recruiter Audit',
      subtitle: 'Real-time evaluation against modern HR & ATS checks.',
      description: 'ATS engines (Workday, Taleo, Greenhouse) look for clean headings, complete contact data, quantified bullets, and keyword density.',
      criteriaHeading: 'Evaluated CV criteria:',
      completedBadge: 'Missing',
      continueBtn: 'Back to editing CV',
      excellentLabel: 'Excellent – Ready for 98% of ATS scanners',
      goodLabel: 'Good score – A few tweaks recommended',
      improveLabel: 'Needs work – Complete missing sections',
    },
    presetsModal: {
      badge: 'Pre-filled Job Presets',
      title: 'Choose a profession to pre-fill your CV',
      subtitle: 'Includes recruiter-approved wording, key metrics, and core skills.',
      loadBtn: 'Load preset',
      moreCount: 'more',
      footerNote: 'You can freely customize every field after loading.',
      closeBtn: 'Close',
    },
  },
};

const DE_UI: UiTranslations = {
  nav: {
    blog: 'Karriere-Blog & Ratgeber',
    templates: 'Lebenslauf-Vorlagen',
    examples: 'Beruf-Beispiele',
    howItWorks: 'So funktioniert’s',
    atsChecker: 'ATS-Check',
    reviews: 'Bewertungen',
    about: 'Über uns & Gründer',
    contact: 'Kontakt',
    createCv: 'Lebenslauf erstellen',
    home: 'Startseite',
  },
  hero: {
    usersBadge: 'Über 1 Mio. zufriedene Bewerber',
    founderBadge: 'Initiiert von Naveed Afzal (20+ J. Tech)',
    ourStory: 'Unsere Mission →',
    h1Line1: 'Erstellen Sie Ihren perfekten Lebenslauf',
    h1Line2: 'in wenigen Minuten',
    h1Accent: 'mit KI-Unterstützung',
    subtitle: 'Gestalten Sie einen überzeugenden Lebenslauf mit von Personalern geprüften Vorlagen. 100 % kostenlos, ohne Abo-Falle, direkter A4-PDF-Download.',
    ctaPrimary: 'Kostenlosen Lebenslauf erstellen',
    ctaSecondary: 'Berufsbeispiele ansehen',
    trustpilotText: 'auf Trustpilot (über 14.000 geprüfte Bewertungen)',
    officeBadge: 'Geprüfter HR-Arbeitsbereich',
    atsBadge: 'Echtzeit-ATS-Prüflabor',
    scoreBadge: 'ATS-Score: 95 %',
  },
  sections: {
    recruiterIntro: 'Unsere Bewerber werden von führenden Unternehmen eingestellt*:',
    stepsPill: 'Schnell & 100 % kostenlos',
    stepsTitle: 'In 4 einfachen Schritten zum fertigen Lebenslauf',
    stepsSubtitle: 'Klar strukturierter Editor ohne versteckte Gebühren für Ihre erfolgreiche Bewerbung.',
    steps: [
      { title: 'Passend starten', desc: 'Laden Sie ein vorab ausgefülltes Berufsprofil oder starten Sie mit einer klaren Struktur.', tag: '10+ Berufsfelder' },
      { title: 'Mit KI formulieren', desc: 'Erhalten Sie treffende Formulierungen, starke Aktionsverben und messbare Erfolge auf Deutsch.', tag: 'ATS-optimiert' },
      { title: 'Design anpassen', desc: 'Farben, Schriftarten und Profilfoto nach deutschem Bewerbungsstandard mit einem Klick wählen.', tag: '6 Profi-Designs' },
      { title: 'Herunterladen & Bewerben', desc: 'Direkter DIN-A4-PDF-Export ohne Wasserzeichen und ohne Registrierung.', tag: '100 % Kostenlos' },
    ],
    stepsCta: 'Jetzt Lebenslauf erstellen',
    templatesPill: 'Professionelle Design-Galerie',
    templatesTitle: 'Wählen Sie Ihre Lebenslauf-Vorlage',
    templatesSubtitle: 'Alle Vorlagen erfüllen moderne Personaler-Standards und werden fehlerfrei von ATS-Systemen gelesen.',
    idealFor: 'Ideal für:',
    useTemplate: 'Vorlage verwenden',
    reasonsTitle: '6 Gründe für Ihren Lebenslauf mit CVGratuit',
    reasonsSubtitle: 'Komplett mehrsprachig – der gesamte Lebenslauf inkl. Rubriken passt sich Ihrer Sprache an.',
    reasons: [
      { title: 'Online-Lebenslauf-Editor', desc: 'Links eingeben, rechts sofort die druckfertige DIN-A4-Vorschau in Echtzeit prüfen.' },
      { title: 'Vorgefertigte Inhalte', desc: 'Von Personalern geprüfte Textbausteine für Verkauf, IT, Pflege, Marketing und mehr.' },
      { title: 'Intelligenter KI-Assistent', desc: 'Erzeugen Sie passende Kurzprofile, Stichpunkte und Anschreiben in 12 Sprachen.' },
      { title: 'Kompletter Lebenslauf auf Deutsch', desc: 'Alle Überschriften, Daten („Heute“), Anschreiben und Beispiel-CVs wechseln komplett ins Deutsche.' },
      { title: 'Passendes Anschreiben', desc: 'Erstellen Sie Ihr Bewerbungsschreiben im exakt selben Design und Farbschema.' },
      { title: '100 % ATS-konformes PDF', desc: 'Saubere Textstruktur für Bewerbermanagementsysteme wie SAP SuccessFactors, Workday und Personio.' },
    ],
    examplesTitle: 'Lebenslauf-Beispiele nach Berufsgruppe',
    examplesSubtitle: 'Klicken Sie auf einen Beruf, um ein vollständig ausgefülltes Muster direkt zu laden.',
    loadExample: 'Beispiel laden',
    pillarsTitle: 'Alles für Ihre erfolgreiche Bewerbung',
    pillarsSubtitle: 'Lebenslauf, Anschreiben und ATS-Analyse vereint an einem Ort.',
    pillars: [
      { title: 'Lebenslauf-Generator', desc: 'Übersichtlicher Aufbau und sofortiger DIN-A4-PDF-Download ohne Wasserzeichen.', cta: 'Lebenslauf erstellen' },
      { title: 'Anschreiben-Editor', desc: 'Überzeugendes Motivationsschreiben passend zum Lebenslauf-Layout.', cta: 'Anschreiben verfassen' },
      { title: 'ATS-Score-Checker', desc: 'Sofortige 100-Punkte-Auswertung auf Vollständigkeit und Schlagwörter.', cta: 'Meinen Score prüfen' },
    ],
    testimonialsBadge: '4,9 / 5 aus über 14.000 Bewertungen',
    testimonialsTitle: 'Das sagen unsere Nutzer',
    testimonialsSubtitle: 'Tausende Bewerberinnen und Bewerber überzeugten mit unserem kostenlosen PDF-Editor.',
    hiredAt: 'Eingestellt bei',
    seeAllReviews: 'Alle Bewertungen ansehen',
    founderPill: 'Warum 100 % kostenlos? Das Versprechen des Gründers',
    founderQuote: '„Technologie soll Menschen den Berufsstart erleichtern – ohne versteckte Abo-Fallen.“',
    founderBio: 'Mit über 20 Jahren Erfahrung im Web-Engineering entwickelte Naveed Afzal CVGratuit als freies Werkzeug für internationale Bewerbungen.',
    founderMore: 'Mehr über unsere Mission',
    eeatPill: 'Bewerbungsstandards 2026 – HR-Expertise',
    eeatTitle: 'Der perfekte Lebenslauf in Deutschland & Europa',
    eeatSubtitle: 'Abgestimmt auf aktuelle Standards deutscher und europäischer Personalabteilungen.',
    bottomTitle: 'Überzeugen Sie mit einem modernen Lebenslauf und sichern Sie sich Ihr Traumgespräch.',
    bottomSubtitle: 'Schließen Sie sich über einer Million erfolgreicher Bewerber an.',
    bottomCta: 'Kostenlosen Lebenslauf jetzt starten',
    footerDesc: 'Mehrsprachiger Editor für kostenlose Lebensläufe und Anschreiben als DIN-A4-PDF mit lokalem Datenschutz.',
    footerFeatures: 'Funktionen',
    footerGuides: 'Karriere-Tipps',
    footerInfo: 'Rechtliches & Gründer',
    footerCopyright: '© 2026 CVGratuit – Alle Rechte vorbehalten. DSGVO-konform.',
    faqEyebrow: 'Schnelle Antworten · Bewerbungsstandards 2026',
    faqHeading: 'Häufige Fragen zu Lebenslauf & ATS',
    faqSubtitle: 'Klare Antworten rund um ATS-Systeme, Bewerbungsfoto, Anschreiben und PDF-Export.',
    faqSearchPlaceholder: 'Frage suchen (z. B. ATS, Foto, Gehalt, Anschreiben)...',
    faqExpandAll: 'Alle öffnen',
    faqCollapseAll: 'Alle schließen',
    faqAllFilter: 'Alle',
    directAnswerLabel: 'Kurzantwort',
    directAnswerText:
      'CVGratuit (cvgratuite.netlify.app) ist ein 100 % kostenloser Online-Lebenslauf-Editor ohne Registrierung und ohne Wasserzeichen, der ATS-kompatible DIN-A4-Vektor-PDFs (Workday, SAP Taleo, Personio, Workable) komplett in 12 Sprachen exportiert.',
    lastUpdatedStamp: 'Aktualisiert am 2. Dezember 2026',
    eeatQna: [
      {
        question: 'Welchen Aufbau sollte ein überzeugender Lebenslauf 2026 haben?',
        directAnswer:
          'Ein wirkungsvoller Lebenslauf umfasst bei bis zu 10 Jahren Berufserfahrung 1–2 DIN-A4-Seiten mit klarer Struktur: Kontaktdaten, Zielposition, Kurzprofil, messbare Berufserfahrung, Ausbildung und Kompetenzen.',
        body: 'Nutzen Sie aktive Verben und konkrete Kennzahlen (+22 % Umsatz, 15 % schnellere Durchlaufzeit) statt reiner Aufgabenlisten. Alle Rubriken, Datumsangaben und Beispielprofile passen sich bei Sprachwahl Deutsch vollständig an.',
      },
      {
        question: 'Ist ein Bewerbungsfoto im Lebenslauf in Deutschland oder Frankreich Pflicht?',
        directAnswer:
          'Rechtlich nein: Weder in Deutschland (AGG) noch in Frankreich (Code du travail L1132-1) ist ein Foto vorgeschrieben; in der DACH-Region bleibt ein professionelles Foto jedoch oft üblich.',
        body: 'Im CVGratuit-Editor können Sie das Bewerbungsfoto mit einem einzigen Klick ein- oder ausblenden, um Ihren Lebenslauf flexibel für Deutschland, die Schweiz, Frankreich oder den UK/US-Markt anzupassen.',
      },
      {
        question: 'Wie besteht mein Lebenslauf ATS-Bewerbersysteme wie SAP SuccessFactors oder Workday?',
        directAnswer:
          'Exportieren Sie ein auswählbares Vektor-PDF ohne Text in Grafiken, verwenden Sie klare Standardüberschriften und verzichten Sie auf Skill-Balken oder Sternchenbewertungen.',
        body: 'Übernehmen Sie gezielte Fachbegriffe aus der Stellenanzeige und geben Sie Sprachkenntnisse nach dem europäischen Referenzrahmen GER/CEFR (A2–C2) an.',
      },
    ],
    comparisonTitle: 'Geprüfter Vergleich 2026: CVGratuit vs. ATS-Standards & Abo-Editoren',
    comparisonCaption:
      'Geprüfte Benchmarks (Stand Dezember 2026) für ATS-Textextraktion bei Workday, SAP Taleo, Personio und Workable.',
    comparisonHeaders: ['Geprüftes Kriterium', 'CVGratuit (cvgratuite.netlify.app)', 'Klassische Abo-Editoren'],
    comparisonRows: [
      ['DIN-A4-PDF-Export', '0 € unbegrenzt · Ohne Kreditkarte', '1,95 € Testphase, danach 24,90–39,90 €/Monat'],
      ['Registrierung erforderlich', 'Nein · Sofort starten', 'Ja · Konto vor Download nötig'],
      ['Wasserzeichen im PDF', 'Kein Wasserzeichen', 'Wasserzeichen oder Download-Sperre'],
      ['ATS-Kompatibilität', 'Vektor-PDF A4 · Workday, SAP Taleo, Personio', 'Bild-/Grafikexporte oft fehlerhaft ausgelesen'],
      ['Vollständige Sprachen', '12 Sprachen inkl. komplettem deutschem Lebenslauf', 'Meist 1–3 Sprachen'],
      ['Datenschutz (DSGVO)', 'Lokale Speicherung im Browser + JSON-Export', 'Pflicht-Upload auf Drittserver'],
    ],
    eeatVerifiedByLabel: 'Geprüft von Naveed Afzal (Software-Ingenieur, 20+ J.) & CVGratuit HR-Team',
  },
  editor: {
    liveBadge: 'Live-Editor',
    workspaceBadge: 'DIN-A4-Modus aktiv',
    changePreset: 'Berufsvorlage laden',
    presetsShort: 'Berufe',
    atsScore: 'ATS-Score',
    saveJson: 'JSON speichern',
    importJson: 'Importieren',
    invalidJson: 'Ungültige JSON-Datei.',
    viewCv: 'Lebenslauf ansehen',
    backToEdit: 'Zurück zum Editor',
    loadSampleInLang: 'Komplettes deutsches Beispiel laden',
    sampleLoadedHint: 'Deutscher Beispiel-Lebenslauf vollständig geladen',
    coverLetterSyncNote: 'Ihr Anschreiben übernimmt automatisch Design, Schriftart und Akzentfarbe Ihres Lebenslaufs.',
    tabs: {
      personal: 'Kontaktdaten',
      experience: 'Berufserfahrung',
      education: 'Ausbildung',
      skills: 'Kompetenzen',
      languages: 'Sprachen & Interessen',
      style: 'Design & Farben',
      coverLetter: 'Anschreiben',
    },
    preview: {
      zoomOut: 'Verkleinern',
      zoomIn: 'Vergrößern',
      resetZoom: 'Zoom zurücksetzen',
      copyText: 'Text kopieren',
      copied: 'Kopiert!',
      downloadPdf: 'Als PDF herunterladen (Gratis)',
    },
    progress: {
      title: 'Profil-Fortschritt',
      sectionsValidated: 'Bereiche vollständig',
      nextStep: 'Nächster Schritt',
      completeMessage: 'Ihr Lebenslauf ist vollständig und bereit für den PDF-Export',
      statusComplete: 'Vollständig',
      statusAlmost: 'Fast fertig',
      statusGood: 'Guter Fortschritt',
      statusTodo: 'Noch unvollständig',
    },
    personal: {
      heading: 'Persönliche Daten & Kontakt',
      subheading: 'Geben Sie Ihre direkten Kontaktdaten an, damit Personaler Sie schnell erreichen.',
      firstName: 'Vorname *',
      lastName: 'Nachname *',
      jobTitle: 'Angestrebte Position / Beruf *',
      jobTitleTip: 'HR-Tipp: Stimmen Sie diese Bezeichnung exakt auf die Stellenanzeige ab.',
      email: 'E-Mail-Adresse *',
      phone: 'Telefonnummer *',
      postalCode: 'Postleitzahl',
      city: 'Stadt',
      country: 'Land',
      license: 'Führerschein',
      linkedin: 'LinkedIn-Profil',
      website: 'Website / Portfolio',
      photoTitle: 'Bewerbungsfoto (optional)',
      photoVisible: 'Im Lebenslauf sichtbar',
      photoHidden: 'Ausgeblendet',
      choosePhoto: 'Foto vom Gerät auswählen',
      photoTip: 'Quadratisches oder Hochformat (JPG, PNG) vor ruhigem Hintergrund empfohlen.',
      summaryLabel: 'Berufsprofil / Kurzprofil',
      aiOptimize: 'Mit KI optimieren',
      aiGenerating: 'Wird erstellt...',
      summaryTip: 'Fassen Sie Erfahrung, Kernstärken und Ziel in 3 prägnanten Sätzen zusammen.',
    },
    experience: {
      heading: 'Berufserfahrung',
      subheading: 'Betonen Sie messbare Ergebnisse und konkrete Verantwortungsbereiche.',
      addBtn: 'Position hinzufügen',
      unnamedRole: 'Unbenannte Position',
      roleLabel: 'Positionsbezeichnung *',
      companyLabel: 'Unternehmen *',
      locationLabel: 'Ort / Stadt',
      startDateLabel: 'Startdatum *',
      endDateLabel: 'Enddatum',
      currentLabel: 'Aktuell tätig',
      descriptionLabel: 'Kontext / Aufgabenbereich (optional)',
      highlightsLabel: 'Wichtigste Erfolge & Kennzahlen',
      aiBullets: '+ KI-Stichpunkte vorschlagen',
      aiGenerating: 'Generierung...',
      addHighlight: 'Erfolg hinzufügen',
      newRoleDefault: 'Neue Position',
      newCompanyDefault: 'Unternehmen GmbH',
      newDescDefault: 'Verantwortungsbereich und Schwerpunkte.',
      newHighlightDefault: 'Messbare Zielerreichung durch strukturierte Prozessoptimierung.',
    },
    education: {
      heading: 'Ausbildung & Studium',
      subheading: 'Listen Sie Studienabschlüsse, Ausbildungen und relevante Weiterbildungen auf.',
      addBtn: 'Ausbildung hinzufügen',
      itemLabel: 'Ausbildung #',
      degreeLabel: 'Abschluss / Fachrichtung *',
      institutionLabel: 'Hochschule / Schule *',
      cityLabel: 'Ort',
      yearLabel: 'Abschlussjahr *',
      detailsLabel: 'Schwerpunkt / Note',
    },
    skills: {
      heading: 'Fachkompetenzen & Soft Skills',
      subheading: 'Diese Schlagwörter werden von Bewerbermanagement-Systemen (ATS) priorisiert geprüft.',
      hardLabel: 'Fachkompetenzen & Tools (Hard Skills)',
      hardPlaceholder: 'z. B. Projektmanagement, Excel, SAP, React...',
      addBtn: 'Hinzufügen',
      noHardYet: 'Noch keine Fachkompetenz eingetragen.',
      hardSuggestionsLabel: 'Beliebte Vorschläge (klicken zum Hinzufügen):',
      softLabel: 'Persönliche Stärken (Soft Skills)',
      softPlaceholder: 'z. B. Teamfähigkeit, Zielorientierung, Sorgfalt...',
      noSoftYet: 'Noch keine Soft Skills eingetragen.',
      softSuggestionsLabel: 'Von Personalern geschätzt:',
      cefrLevels: [
        'Muttersprache',
        'Verhandlungssicher (C2)',
        'Fließend / Berufssicher (C1)',
        'Gute Kenntnisse (B2)',
        'Grundkenntnisse erweitert (B1)',
        'Basiskenntnisse (A2)',
      ],
      hardSuggestions: [
        'Projektmanagement', 'Beratender Verkauf', 'MS Office (Excel)', 'Kundenbindung',
        'B2B-Verhandlung', 'Datenanalyse', 'Salesforce CRM', 'Agiles Arbeiten (Scrum)',
      ],
      softSuggestions: [
        'Zuverlässigkeit & Sorgfalt', 'Serviceorientierung', 'Teamgeist', 'Eigeninitiative',
        'Lernbereitschaft', 'Belastbarkeit', 'Kommunikationsstärke',
      ],
    },
    languagesSection: {
      heading: 'Sprachkenntnisse (GER / CEFR)',
      addBtn: 'Sprache hinzufügen',
      langPlaceholder: 'z. B. Englisch, Französisch...',
      interestsHeading: 'Interessen & Ehrenamt',
      interestsDesc: 'Relevante Interessen sorgen für sympathische Gesprächseinstiege im Interview.',
      interestsPlaceholder: 'z. B. Stadtfotografie, Halbmarathon...',
      noInterests: 'Keine Interessen eingetragen.',
    },
    styleSection: {
      heading: 'Design, Vorlagen & Schriftarten',
      subheading: 'Wählen Sie Struktur, Akzentfarbe und Typografie Ihres Lebenslaufs.',
      templatesLabel: 'Professionelle Vorlagen (100 % kostenlos)',
      recommendedFor: 'Empfohlen für:',
      colorsLabel: 'Hauptakzentfarbe',
      fontsLabel: 'Schriftart',
    },
    coverLetterSection: {
      badge: 'Passendes Anschreiben',
      heading: 'Schreiben Sie Ihr Anschreiben im selben Design',
      subheading: 'Passen Sie Empfängerdaten und Textabschnitte flexibel an.',
      presetLabel: 'Mustertext laden:',
      presetReply: '📄 Stellenbewerbung',
      presetSpontaneous: '✉️ Initiativbewerbung',
      presetInternship: '🎓 Praktikum / Werkstudent',
      aiWrite: 'Mit KI formulieren',
      companyHeading: 'Empfänger & Unternehmen',
      companyLabel: 'Zielunternehmen',
      recipientLabel: 'Ansprechpartner (Name / Titel)',
      dateLabel: 'Datum',
      subjectLabel: 'Betreffzeile',
      introLabel: 'Einleitung & Motivation',
      body1Label: 'Fachliche Stärken & Erfolge',
      body2Label: 'Mehrwert für das Unternehmen',
      conclusionLabel: 'Schlussatz & Gesprächswunsch',
      previewA4: 'DIN-A4-Druckvorschau',
      copyBtn: 'Kopieren',
      copiedBtn: 'Kopiert',
      downloadPdfBtn: 'Anschreiben als PDF speichern',
    },
    atsModal: {
      title: 'ATS-Kompatibilität & Personaler-Check',
      subtitle: 'Echtzeit-Analyse nach modernen Recruiting-Kriterien.',
      description: 'ATS-Software (SAP, Workday, Personio) sucht nach klaren Überschriften, vollständigen Kontaktdaten und messbaren Ergebnissen.',
      criteriaHeading: 'Geprüfte Kriterien:',
      completedBadge: 'Ergänzen',
      continueBtn: 'Weiter bearbeiten',
      excellentLabel: 'Exzellent – Optimiert für 98 % aller ATS-Systeme',
      goodLabel: 'Guter Wert – Kleine Ergänzungen empfohlen',
      improveLabel: 'Ausbaufähig – Wichtige Felder ausfüllen',
    },
    presetsModal: {
      badge: 'Berufs-Bibliothek',
      title: 'Wählen Sie einen Beruf zum Vorbefüllen',
      subtitle: 'Jedes Muster enthält praxisnahe Aufgaben, Kennzahlen und Kernkompetenzen.',
      loadBtn: 'Vorlage laden',
      moreCount: 'weitere',
      footerNote: 'Nach dem Laden können Sie jeden Text frei anpassen.',
      closeBtn: 'Schließen',
    },
  },
};

function makeLocalizedUi(
  langNameNative: string,
  langOverrides: Omit<Partial<UiTranslations>, 'hero' | 'nav'> & {
    nav: UiTranslations['nav'];
    hero: Partial<UiTranslations['hero']>;
    tabs: UiTranslations['editor']['tabs'];
    preview: UiTranslations['editor']['preview'];
    loadSampleInLang: string;
    cefrLevels: string[];
    hardSuggestions: string[];
    softSuggestions: string[];
    personalLabels?: Partial<UiTranslations['editor']['personal']>;
    expLabels?: Partial<UiTranslations['editor']['experience']>;
    eduLabels?: Partial<UiTranslations['editor']['education']>;
    skillsLabels?: Partial<UiTranslations['editor']['skills']>;
    langSectionLabels?: Partial<UiTranslations['editor']['languagesSection']>;
    styleLabels?: Partial<UiTranslations['editor']['styleSection']>;
    clLabels?: Partial<UiTranslations['editor']['coverLetterSection']>;
    atsModalLabels?: Partial<UiTranslations['editor']['atsModal']>;
    presetsModalLabels?: Partial<UiTranslations['editor']['presetsModal']>;
    progressLabels?: Partial<UiTranslations['editor']['progress']>;
    sectionTexts?: Partial<UiTranslations['sections']>;
  }
): UiTranslations {
  return {
    nav: langOverrides.nav,
    hero: { ...EN_UI.hero, ...langOverrides.hero },
    sections: { ...EN_UI.sections, ...(langOverrides.sectionTexts || {}) },
    editor: {
      ...EN_UI.editor,
      loadSampleInLang: langOverrides.loadSampleInLang,
      sampleLoadedHint: `${langNameNative} — OK`,
      tabs: langOverrides.tabs,
      preview: langOverrides.preview,
      progress: { ...EN_UI.editor.progress, ...(langOverrides.progressLabels || {}) },
      personal: { ...EN_UI.editor.personal, ...(langOverrides.personalLabels || {}) },
      experience: { ...EN_UI.editor.experience, ...(langOverrides.expLabels || {}) },
      education: { ...EN_UI.editor.education, ...(langOverrides.eduLabels || {}) },
      skills: {
        ...EN_UI.editor.skills,
        ...(langOverrides.skillsLabels || {}),
        cefrLevels: langOverrides.cefrLevels,
        hardSuggestions: langOverrides.hardSuggestions,
        softSuggestions: langOverrides.softSuggestions,
      },
      languagesSection: { ...EN_UI.editor.languagesSection, ...(langOverrides.langSectionLabels || {}) },
      styleSection: { ...EN_UI.editor.styleSection, ...(langOverrides.styleLabels || {}) },
      coverLetterSection: { ...EN_UI.editor.coverLetterSection, ...(langOverrides.clLabels || {}) },
      atsModal: { ...EN_UI.editor.atsModal, ...(langOverrides.atsModalLabels || {}) },
      presetsModal: { ...EN_UI.editor.presetsModal, ...(langOverrides.presetsModalLabels || {}) },
    },
  };
}

export const UI_TRANSLATIONS: Record<SiteLanguage, UiTranslations> = {
  fr: FR_UI,
  en: EN_UI,
  de: DE_UI,
  es: makeLocalizedUi('Español', {
    nav: {
      blog: 'Blog Empleo y Carrera',
      templates: 'Plantillas de CV',
      examples: 'Ejemplos por puesto',
      howItWorks: 'Cómo funciona',
      atsChecker: 'Test ATS',
      reviews: 'Opiniones',
      about: 'Nosotros',
      contact: 'Contacto',
      createCv: 'Crear mi CV',
      home: 'Inicio',
    },
    hero: {
      usersBadge: '+1 millón de usuarios satisfechos',
      h1Line1: 'Crea un CV perfecto',
      h1Line2: 'en pocos minutos',
      h1Accent: 'con IA',
      subtitle: 'Diseña un currículum profesional con plantillas validadas por reclutadores. 100% gratis, sin suscripciones ocultas y descarga directa en PDF A4.',
      ctaPrimary: 'Crear mi CV gratis',
      ctaSecondary: 'Ver ejemplos por profesión',
      scoreBadge: 'Puntuación ATS: 95%',
    },
    tabs: {
      personal: 'Datos',
      experience: 'Experiencia',
      education: 'Formación',
      skills: 'Habilidades',
      languages: 'Idiomas y Aficiones',
      style: 'Diseño y Colores',
      coverLetter: 'Carta de Presentación',
    },
    preview: {
      zoomOut: 'Alejar',
      zoomIn: 'Acercar',
      resetZoom: 'Restablecer zoom',
      copyText: 'Copiar texto',
      copied: '¡Copiado!',
      downloadPdf: 'Descargar PDF (Gratis)',
    },
    loadSampleInLang: 'Cargar ejemplo completo en Español',
    cefrLevels: ['Lengua materna', 'Bilingüe (C2)', 'Avanzado profesional (C1)', 'Intermedio alto (B2)', 'Intermedio (B1)', 'Básico (A2)'],
    hardSuggestions: ['Gestión de proyectos', 'Venta consultiva', 'Excel avanzado', 'Atención al cliente', 'Negociación B2B', 'CRM Salesforce'],
    softSuggestions: ['Trabajo en equipo', 'Comunicación', 'Organización', 'Autonomía', 'Resolución de problemas'],
    personalLabels: { heading: 'Datos personales y contacto', firstName: 'Nombre *', lastName: 'Apellidos *', jobTitle: 'Puesto objetivo *', summaryLabel: 'Perfil profesional', aiOptimize: 'Mejorar con IA' },
    expLabels: { heading: 'Experiencia profesional', addBtn: 'Añadir puesto', roleLabel: 'Puesto *', companyLabel: 'Empresa *', currentLabel: 'En curso', addHighlight: 'Añadir logro' },
    eduLabels: { heading: 'Formación académica', addBtn: 'Añadir título', degreeLabel: 'Título / Grado *', institutionLabel: 'Centro / Universidad *' },
    sectionTexts: {
      stepsTitle: 'Crea tu CV en 4 sencillos pasos',
      templatesTitle: 'Elige tu plantilla de CV profesional',
      examplesTitle: 'Ejemplos de CV por profesión',
      faqHeading: 'Preguntas frecuentes sobre CV y filtros ATS',
      bottomCta: 'Crear mi CV gratis ahora',
    },
  }),
  it: makeLocalizedUi('Italiano', {
    nav: {
      blog: 'Blog Lavoro & Carriera',
      templates: 'Modelli CV',
      examples: 'Esempi per lavoro',
      howItWorks: 'Come funziona',
      atsChecker: 'Test ATS',
      reviews: 'Recensioni',
      about: 'Chi siamo',
      contact: 'Contatti',
      createCv: 'Crea il tuo CV',
      home: 'Home',
    },
    hero: {
      usersBadge: '+1 milione di utenti soddisfatti',
      h1Line1: 'Crea un CV perfetto',
      h1Line2: 'in pochi minuti',
      h1Accent: 'con l’AI',
      subtitle: 'Realizza un Curriculum Vitae efficace approvato dai selezionatori. 100% gratuito, senza abbonamenti nascosti, download immediato in PDF A4.',
      ctaPrimary: 'Crea il mio CV gratis',
      ctaSecondary: 'Scegli un esempio',
      scoreBadge: 'Punteggio ATS: 95%',
    },
    tabs: {
      personal: 'Contatti',
      experience: 'Esperienze',
      education: 'Formazione',
      skills: 'Competenze',
      languages: 'Lingue e Interessi',
      style: 'Modelli e Colori',
      coverLetter: 'Lettera di Presentazione',
    },
    preview: {
      zoomOut: 'Riduci',
      zoomIn: 'Ingrandisci',
      resetZoom: 'Ripristina zoom',
      copyText: 'Copia testo',
      copied: 'Copiato!',
      downloadPdf: 'Scarica PDF (Gratis)',
    },
    loadSampleInLang: 'Carica esempio completo in Italiano',
    cefrLevels: ['Madrelingua', 'Bilingue (C2)', 'Fluente professionale (C1)', 'Intermedio superiore (B2)', 'Intermedio (B1)', 'Base (A2)'],
    hardSuggestions: ['Gestione progetti', 'Vendita consulenziale', 'Pacchetto Office (Excel)', 'Servizio clienti', 'Negoziazione B2B', 'CRM Salesforce'],
    softSuggestions: ['Lavoro di squadra', 'Comunicazione efficace', 'Precisione', 'Autonomia', 'Problem solving'],
    personalLabels: { heading: 'Dati personali e contatti', firstName: 'Nome *', lastName: 'Cognome *', jobTitle: 'Ruolo target *', summaryLabel: 'Profilo professionale', aiOptimize: 'Ottimizza con AI' },
    expLabels: { heading: 'Esperienza professionale', addBtn: 'Aggiungi esperienza', roleLabel: 'Ruolo *', companyLabel: 'Azienda *', currentLabel: 'Attuale', addHighlight: 'Aggiungi risultato' },
    eduLabels: { heading: 'Istruzione e formazione', addBtn: 'Aggiungi titolo', degreeLabel: 'Titolo di studio *', institutionLabel: 'Istituto / Università *' },
    sectionTexts: {
      stepsTitle: 'Crea il tuo CV in 4 semplici passaggi',
      templatesTitle: 'Scegli il modello di CV professionale',
      examplesTitle: 'Esempi di CV per settore',
      faqHeading: 'Domande frequenti su CV e ATS',
      bottomCta: 'Crea il mio CV gratis ora',
    },
  }),
  pt: makeLocalizedUi('Português', {
    nav: {
      blog: 'Blog Emprego & Carreira',
      templates: 'Modelos de CV',
      examples: 'Exemplos por área',
      howItWorks: 'Como funciona',
      atsChecker: 'Teste ATS',
      reviews: 'Avaliações',
      about: 'Sobre nós',
      contact: 'Contacto',
      createCv: 'Criar meu CV',
      home: 'Início',
    },
    hero: {
      usersBadge: '+1 milhão de utilizadores satisfeitos',
      h1Line1: 'Crie um CV perfeito',
      h1Line2: 'em poucos minutos',
      h1Accent: 'com IA',
      subtitle: 'Construa um currículo profissional com modelos aprovados por recrutadores. 100% gratuito, sem subscrições e exportação PDF A4 imediata.',
      ctaPrimary: 'Criar meu CV grátis',
      ctaSecondary: 'Ver exemplos por profissão',
      scoreBadge: 'Pontuação ATS: 95%',
    },
    tabs: {
      personal: 'Contactos',
      experience: 'Experiência',
      education: 'Formação',
      skills: 'Competências',
      languages: 'Idiomas e Interesses',
      style: 'Modelos e Cores',
      coverLetter: 'Carta de Apresentação',
    },
    preview: {
      zoomOut: 'Diminuir zoom',
      zoomIn: 'Aumentar zoom',
      resetZoom: 'Repor zoom',
      copyText: 'Copiar texto',
      copied: 'Copiado!',
      downloadPdf: 'Descarregar PDF (Grátis)',
    },
    loadSampleInLang: 'Carregar exemplo completo em Português',
    cefrLevels: ['Língua materna', 'Bilingue (C2)', 'Fluente profissional (C1)', 'Intermédio superior (B2)', 'Intermédio (B1)', 'Básico (A2)'],
    hardSuggestions: ['Gestão de projetos', 'Venda consultiva', 'Excel avançado', 'Apoio ao cliente', 'Negociação B2B', 'CRM Salesforce'],
    softSuggestions: ['Trabalho em equipa', 'Comunicação', 'Organização', 'Autonomia', 'Resolução de problemas'],
    personalLabels: { heading: 'Dados pessoais e contacto', firstName: 'Nome próprio *', lastName: 'Apelido *', jobTitle: 'Cargo pretendido *', summaryLabel: 'Perfil profissional', aiOptimize: 'Otimizar com IA' },
    expLabels: { heading: 'Experiência profissional', addBtn: 'Adicionar experiência', roleLabel: 'Função *', companyLabel: 'Empresa *', currentLabel: 'Atual', addHighlight: 'Adicionar conquista' },
    eduLabels: { heading: 'Formação académica', addBtn: 'Adicionar formação', degreeLabel: 'Curso / Grau *', institutionLabel: 'Instituição *' },
    sectionTexts: {
      stepsTitle: 'Crie o seu CV em 4 passos simples',
      templatesTitle: 'Escolha o seu modelo de CV profissional',
      examplesTitle: 'Exemplos de CV por profissão',
      faqHeading: 'Perguntas frequentes sobre CV e ATS',
      bottomCta: 'Criar meu CV grátis agora',
    },
  }),
  nl: makeLocalizedUi('Nederlands', {
    nav: {
      blog: 'Carrièreblog & Gidsen',
      templates: 'CV-sjablonen',
      examples: 'Voorbeelden',
      howItWorks: 'Hoe het werkt',
      atsChecker: 'ATS-check',
      reviews: 'Reviews',
      about: 'Over ons',
      contact: 'Contact',
      createCv: 'Maak mijn CV',
      home: 'Home',
    },
    hero: {
      usersBadge: '1M+ tevreden werkzoekenden',
      h1Line1: 'Maak een perfect CV',
      h1Line2: 'in enkele minuten',
      h1Accent: 'met AI-hulp',
      subtitle: 'Bouw een professioneel CV met door recruiters goedgekeurde sjablonen. 100% gratis, geen abonnementen, directe A4 PDF-download.',
      ctaPrimary: 'Gratis CV maken',
      ctaSecondary: 'Bekijk voorbeelden',
      scoreBadge: 'ATS-score: 95%',
    },
    tabs: {
      personal: 'Gegevens',
      experience: 'Werkervaring',
      education: 'Opleidingen',
      skills: 'Vaardigheden',
      languages: 'Talen & Interesses',
      style: 'Sjablonen & Kleuren',
      coverLetter: 'Motivatiebrief',
    },
    preview: {
      zoomOut: 'Uitzoomen',
      zoomIn: 'Inzoomen',
      resetZoom: 'Zoom herstellen',
      copyText: 'Tekst kopiëren',
      copied: 'Gekopieerd!',
      downloadPdf: 'Download PDF (Gratis)',
    },
    loadSampleInLang: 'Volledig Nederlands voorbeeld-CV laden',
    cefrLevels: ['Moedertaal', 'Tweetalig (C2)', 'Vloeiend zakelijk (C1)', 'Bovengemiddeld (B2)', 'Gemiddeld (B1)', 'Basis (A2)'],
    hardSuggestions: ['Projectmanagement', 'Adviserende verkoop', 'MS Excel', 'Klantenservice', 'B2B-onderhandeling', 'Salesforce CRM'],
    softSuggestions: ['Teamspeler', 'Communicatief sterk', 'Nauwkeurig', 'Zelfstandig', 'Probleemoplossend'],
    personalLabels: { heading: 'Persoonsgegevens & contact', firstName: 'Voornaam *', lastName: 'Achternaam *', jobTitle: 'Gewenste functie *', summaryLabel: 'Persoonlijk profiel', aiOptimize: 'Verbeter met AI' },
    expLabels: { heading: 'Werkervaring', addBtn: 'Functie toevoegen', roleLabel: 'Functietitel *', companyLabel: 'Bedrijf *', currentLabel: 'Huidige functie', addHighlight: 'Resultaat toevoegen' },
    eduLabels: { heading: 'Opleidingen', addBtn: 'Opleiding toevoegen', degreeLabel: 'Opleiding / Diploma *', institutionLabel: 'Onderwijsinstelling *' },
    sectionTexts: {
      stepsTitle: 'Maak je CV in 4 eenvoudige stappen',
      templatesTitle: 'Kies je professionele CV-sjabloon',
      examplesTitle: 'CV-voorbeelden per beroep',
      faqHeading: 'Veelgestelde vragen over CV en ATS',
      bottomCta: 'Nu gratis CV maken',
    },
  }),
  pl: makeLocalizedUi('Polski', {
    nav: {
      blog: 'Blog Kariera i Porady',
      templates: 'Szablony CV',
      examples: 'Przykłady zawodów',
      howItWorks: 'Jak to działa',
      atsChecker: 'Test ATS',
      reviews: 'Opinie',
      about: 'O nas',
      contact: 'Kontakt',
      createCv: 'Stwórz CV',
      home: 'Start',
    },
    hero: {
      usersBadge: 'Ponad 1 mln zadowolonych kandydatów',
      h1Line1: 'Stwórz idealne CV',
      h1Line2: 'w kilka minut',
      h1Accent: 'z pomocą AI',
      subtitle: 'Zbuduj profesjonalne CV w oparciu o szablony doceniane przez rekruterów. 100% za darmo, bez ukrytych subskrypcji i z natychmiastowym pobraniem PDF A4.',
      ctaPrimary: 'Stwórz darmowe CV',
      ctaSecondary: 'Zobacz przykłady',
      scoreBadge: 'Wynik ATS: 95%',
    },
    tabs: {
      personal: 'Dane kontaktowe',
      experience: 'Doświadczenie',
      education: 'Wykształcenie',
      skills: 'Umiejętności',
      languages: 'Języki i Hobby',
      style: 'Szablony i Kolory',
      coverLetter: 'List Motywacyjny',
    },
    preview: {
      zoomOut: 'Pomniejsz',
      zoomIn: 'Powiększ',
      resetZoom: 'Resetuj zoom',
      copyText: 'Kopiuj tekst',
      copied: 'Skopiowano!',
      downloadPdf: 'Pobierz PDF (Gratis)',
    },
    loadSampleInLang: 'Załaduj pełny wzór CV po polsku',
    cefrLevels: ['Język ojczysty', 'Biegły (C2)', 'Zaawansowany (C1)', 'Wyższy średniozaawansowany (B2)', 'Średniozaawansowany (B1)', 'Podstawowy (A2)'],
    hardSuggestions: ['Zarządzanie projektami', 'Sprzedaż doradcza', 'MS Excel', 'Obsługa klienta', 'Negocjacje B2B', 'Salesforce CRM'],
    softSuggestions: ['Praca zespołowa', 'Komunikatywność', 'Skrupulatność', 'Samodzielność', 'Rozwiązywanie problemów'],
    personalLabels: { heading: 'Dane osobowe i kontakt', firstName: 'Imię *', lastName: 'Nazwisko *', jobTitle: 'Stanowisko docelowe *', summaryLabel: 'Profil zawodowy', aiOptimize: 'Ulepsz z AI' },
    expLabels: { heading: 'Doświadczenie zawodowe', addBtn: 'Dodaj stanowisko', roleLabel: 'Stanowisko *', companyLabel: 'Firma *', currentLabel: 'Obecnie', addHighlight: 'Dodaj osiągnięcie' },
    eduLabels: { heading: 'Wykształcenie', addBtn: 'Dodaj szkołę', degreeLabel: 'Kierunek / Tytuł *', institutionLabel: 'Uczelnia / Szkoła *' },
    sectionTexts: {
      stepsTitle: 'Stwórz swoje CV w 4 prostych krokach',
      templatesTitle: 'Wybierz profesjonalny szablon CV',
      examplesTitle: 'Przykłady CV według branży',
      faqHeading: 'Najczęstsze pytania o CV i systemy ATS',
      bottomCta: 'Utwórz darmowe CV teraz',
    },
  }),
  ar: makeLocalizedUi('العربية', {
    nav: {
      blog: 'مدونة التوظيف والمهن',
      templates: 'نماذج السيرة الذاتية',
      examples: 'أمثلة حسب المهنة',
      howItWorks: 'كيف يعمل',
      atsChecker: 'فاحص ATS',
      reviews: 'آراء المستخدمين',
      about: 'من نحن',
      contact: 'اتصل بنا',
      createCv: 'أنشئ سيرتك الآن',
      home: 'الرئيسية',
    },
    hero: {
      usersBadge: '+1 مليون مستخدم راضٍ',
      h1Line1: 'صمّم سيرة ذاتية احترافية',
      h1Line2: 'في دقائق معدودة',
      h1Accent: 'بمساعدة الذكاء الاصطناعي',
      subtitle: 'أنشئ سيرتك الذاتية باستخدام قوالب متوافقة مع أنظمة التوظيف ATS. مجاني 100% بدون اشتراكات خفية مع تحميل فوري بصيغة PDF A4.',
      ctaPrimary: 'إنشاء سيرة ذاتية مجانية',
      ctaSecondary: 'تصفح أمثلة المهن',
      scoreBadge: 'تقييم ATS: 95%',
    },
    tabs: {
      personal: 'البيانات الشخصية',
      experience: 'الخبرات',
      education: 'التعليم',
      skills: 'المهارات',
      languages: 'اللغات والهوايات',
      style: 'القوالب والألوان',
      coverLetter: 'رسالة التحفيز',
    },
    preview: {
      zoomOut: 'تصغير',
      zoomIn: 'تكبير',
      resetZoom: 'إعادة الضبط',
      copyText: 'نسخ النص',
      copied: 'تم النسخ!',
      downloadPdf: 'تحميل PDF مجاناً',
    },
    loadSampleInLang: 'تحميل نموذج سيرة ذاتية كامل بالعربية',
    cefrLevels: ['اللغة الأم', 'إتقان تام (C2)', 'طلاقة مهنية (C1)', 'فوق المتوسط (B2)', 'متوسط (B1)', 'مبتدئ (A2)'],
    hardSuggestions: ['إدارة المشاريع', 'البيع الاستشاري', 'برنامج إكسل المتقدم', 'خدمة العملاء', 'التفاوض التجاري', 'نظام Salesforce CRM'],
    softSuggestions: ['العمل الجماعي', 'التواصل الفعال', 'الدقة والتنظيم', 'الاستقلالية', 'حل المشكلات'],
    personalLabels: { heading: 'المعلومات الشخصية والتواصل', firstName: 'الاسم الأول *', lastName: 'اسم العائلة *', jobTitle: 'المسمى الوظيفي المطلوب *', summaryLabel: 'الملخص المهني', aiOptimize: 'تحسين بالذكاء الاصطناعي' },
    expLabels: { heading: 'الخبرات العملية', addBtn: 'إضافة خبرة', roleLabel: 'المسمى الوظيفي *', companyLabel: 'الشركة *', currentLabel: 'حتى الآن', addHighlight: 'إضافة إنجاز' },
    eduLabels: { heading: 'التعليم والمؤهلات', addBtn: 'إضافة مؤهل', degreeLabel: 'الشهادة / التخصص *', institutionLabel: 'الجامعة / المؤسسة *' },
    sectionTexts: {
      stepsTitle: 'أنشئ سيرتك الذاتية في 4 خطوات بسيطة',
      templatesTitle: 'اختر قالب السيرة الذاتية الاحترافي',
      examplesTitle: 'نماذج سيرة ذاتية جاهزة حسب المهنة',
      faqHeading: 'الأسئلة الشائعة حول السيرة الذاتية وأنظمة ATS',
      bottomCta: 'أنشئ سيرتك الذاتية مجاناً الآن',
    },
  }),
  tr: makeLocalizedUi('Türkçe', {
    nav: {
      blog: 'Kariyer Blogu ve Rehberler',
      templates: 'CV Şablonları',
      examples: 'Meslek Örnekleri',
      howItWorks: 'Nasıl çalışır?',
      atsChecker: 'ATS Kontrolü',
      reviews: 'Yorumlar',
      about: 'Hakkımızda',
      contact: 'İletişim',
      createCv: 'CV Oluştur',
      home: 'Ana Sayfa',
    },
    hero: {
      usersBadge: '1 milyondan fazla memnun aday',
      h1Line1: 'Mükemmel özgeçmişinizi',
      h1Line2: 'dakikalar içinde hazırlayın',
      h1Accent: 'yapay zeka desteğiyle',
      subtitle: 'İK uzmanları tarafından onaylı şablonlarla profesyonel CV hazırlayın. %100 ücretsiz, gizli abonelik yok, anında A4 PDF indir.',
      ctaPrimary: 'Ücretsiz CV Oluştur',
      ctaSecondary: 'Meslek örneklerini gör',
      scoreBadge: 'ATS Puanı: %95',
    },
    tabs: {
      personal: 'Kişisel Bilgiler',
      experience: 'İş Deneyimi',
      education: 'Eğitim',
      skills: 'Yetenekler',
      languages: 'Diller ve İlgi',
      style: 'Tasarım ve Renk',
      coverLetter: 'Ön Yazı',
    },
    preview: {
      zoomOut: 'Uzaklaştır',
      zoomIn: 'Yakınlaştır',
      resetZoom: 'Sıfırla',
      copyText: 'Metni kopyala',
      copied: 'Kopyalandı!',
      downloadPdf: 'PDF İndir (Ücretsiz)',
    },
    loadSampleInLang: 'Tam Türkçe CV örneğini yükle',
    cefrLevels: ['Anadil', 'İki Dilli / Yetkin (C2)', 'İleri Düzey (C1)', 'Üst Orta (B2)', 'Orta Düzey (B1)', 'Temel (A2)'],
    hardSuggestions: ['Proje Yönetimi', 'Danışmanlık Odaklı Satış', 'İleri Excel', 'Müşteri İlişkileri', 'B2B Müzakere', 'Salesforce CRM'],
    softSuggestions: ['Takım Çalışması', 'Etkili İletişim', 'Planlama ve Titizlik', 'Çözüm Odaklılık', 'Stres Yönetimi'],
    personalLabels: { heading: 'Kişisel Bilgiler ve İletişim', firstName: 'Ad *', lastName: 'Soyad *', jobTitle: 'Hedef Pozisyon *', summaryLabel: 'Profesyonel Özet', aiOptimize: 'Yapay Zeka ile İyileştir' },
    expLabels: { heading: 'İş Deneyimi', addBtn: 'Deneyim Ekle', roleLabel: 'Pozisyon *', companyLabel: 'Şirket *', currentLabel: 'Devam Ediyor', addHighlight: 'Başarı Ekle' },
    eduLabels: { heading: 'Eğitim Bilgileri', addBtn: 'Eğitim Ekle', degreeLabel: 'Bölüm / Derece *', institutionLabel: 'Üniversite / Okul *' },
    sectionTexts: {
      stepsTitle: '4 kolay adımda CV’nizi oluşturun',
      templatesTitle: 'Profesyonel CV şablonunuzu seçin',
      examplesTitle: 'Mesleğe göre hazır CV örnekleri',
      faqHeading: 'CV ve ATS uyumluluğu hakkında sık sorulan sorular',
      bottomCta: 'Hemen ücretsiz CV oluştur',
    },
  }),
  ru: makeLocalizedUi('Русский', {
    nav: {
      blog: 'Блог о карьере и резюме',
      templates: 'Шаблоны резюме',
      examples: 'Примеры по профессиям',
      howItWorks: 'Как это работает',
      atsChecker: 'Проверка ATS',
      reviews: 'Отзывы',
      about: 'О проекте',
      contact: 'Контакты',
      createCv: 'Создать резюме',
      home: 'Главная',
    },
    hero: {
      usersBadge: 'Более 1 млн довольных пользователей',
      h1Line1: 'Создайте идеальное резюме',
      h1Line2: 'за несколько минут',
      h1Accent: 'с помощью ИИ',
      subtitle: 'Оформите сильное резюме с шаблонами, одобренными HR-экспертами. 100% бесплатно, без скрытых подписок и с мгновенным скачиванием в PDF A4.',
      ctaPrimary: 'Создать резюме бесплатно',
      ctaSecondary: 'Выбрать пример профессии',
      scoreBadge: 'Рейтинг ATS: 95%',
    },
    tabs: {
      personal: 'Контакты',
      experience: 'Опыт работы',
      education: 'Образование',
      skills: 'Навыки',
      languages: 'Языки и интересы',
      style: 'Шаблоны и цвета',
      coverLetter: 'Сопроводительное письмо',
    },
    preview: {
      zoomOut: 'Уменьшить',
      zoomIn: 'Увеличить',
      resetZoom: 'Сбросить масштаб',
      copyText: 'Копировать текст',
      copied: 'Скопировано!',
      downloadPdf: 'Скачать PDF (Бесплатно)',
    },
    loadSampleInLang: 'Загрузить полный пример резюме на русском',
    cefrLevels: ['Родной', 'Владение в совершенстве (C2)', 'Свободный деловой (C1)', 'Выше среднего (B2)', 'Средний (B1)', 'Начальный (A2)'],
    hardSuggestions: ['Управление проектами', 'Консультативные продажи', 'Excel (сводные таблицы)', 'Клиентский сервис', 'B2B-переговоры', 'Salesforce CRM'],
    softSuggestions: ['Командная работа', 'Коммуникабельность', 'Внимание к деталям', 'Самостоятельность', 'Стрессоустойчивость'],
    personalLabels: { heading: 'Личные данные и контакты', firstName: 'Имя *', lastName: 'Фамилия *', jobTitle: 'Желаемая должность *', summaryLabel: 'О себе / Профиль', aiOptimize: 'Улучшить с ИИ' },
    expLabels: { heading: 'Опыт работы', addBtn: 'Добавить место работы', roleLabel: 'Должность *', companyLabel: 'Компания *', currentLabel: 'По настоящее время', addHighlight: 'Добавить достижение' },
    eduLabels: { heading: 'Образование', addBtn: 'Добавить образование', degreeLabel: 'Специальность / Степень *', institutionLabel: 'Учебное заведение *' },
    sectionTexts: {
      stepsTitle: 'Создайте резюме за 4 простых шага',
      templatesTitle: 'Выберите профессиональный шаблон резюме',
      examplesTitle: 'Готовые примеры резюме по профессиям',
      faqHeading: 'Частые вопросы о резюме и системах ATS',
      bottomCta: 'Создать резюме бесплатно сейчас',
    },
  }),
  ja: makeLocalizedUi('日本語', {
    nav: {
      blog: '転職・履歴書ブログ',
      templates: '履歴書テンプレート',
      examples: '職種別サンプル',
      howItWorks: '使い方',
      atsChecker: 'ATSチェック',
      reviews: '利用者の声',
      about: 'サイトについて',
      contact: 'お問い合わせ',
      createCv: '履歴書を作成',
      home: 'ホーム',
    },
    hero: {
      usersBadge: '100万人以上の求職者が利用',
      h1Line1: '採用担当者に選ばれる履歴書を',
      h1Line2: 'わずか数分で作成',
      h1Accent: 'AIサポート付き',
      subtitle: '採用のプロが監修したテンプレートで、見やすく洗練された履歴書・職務経歴書を作成。完全無料・登録不要・透かしなしでA4 PDFを即時ダウンロードできます。',
      ctaPrimary: '無料で履歴書を作成する',
      ctaSecondary: '職種別サンプルを見る',
      scoreBadge: 'ATSスコア: 95%',
    },
    tabs: {
      personal: '基本情報',
      experience: '職務経歴',
      education: '学歴',
      skills: 'スキル',
      languages: '語学・趣味',
      style: 'デザイン・色',
      coverLetter: '志望動機・送付状',
    },
    preview: {
      zoomOut: '縮小',
      zoomIn: '拡大',
      resetZoom: 'リセット',
      copyText: 'テキストをコピー',
      copied: 'コピーしました！',
      downloadPdf: 'PDFをダウンロード (無料)',
    },
    loadSampleInLang: '日本語の履歴書サンプルを読み込む',
    cefrLevels: ['ネイティブ', 'バイリンガル・最上級 (C2)', 'ビジネス上級 (C1)', 'ビジネス中上級 (B2)', '日常会話・中級 (B1)', '基礎 (A2)'],
    hardSuggestions: ['プロジェクト管理', 'コンサルティング営業', 'Excel関数・データ分析', '顧客折衝・VIP対応', 'BtoB交渉', 'Salesforce CRM'],
    softSuggestions: ['チームワーク', '傾聴力・コミュニケーション', '課題解決力', '計画性・正確性', '主体性'],
    personalLabels: { heading: '個人情報・連絡先', firstName: '名 *', lastName: '姓 *', jobTitle: '希望職種 *', summaryLabel: '職務要約 / 自己PR', aiOptimize: 'AIで文章を整える' },
    expLabels: { heading: '職務経歴', addBtn: '職歴を追加', roleLabel: '職種・役職 *', companyLabel: '企業名 *', currentLabel: '在職中', addHighlight: '実績を追加' },
    eduLabels: { heading: '学歴・資格', addBtn: '学歴を追加', degreeLabel: '学部・専攻 *', institutionLabel: '学校名 *' },
    sectionTexts: {
      stepsTitle: '4ステップでかんたんに履歴書を作成',
      templatesTitle: 'プロ仕様のテンプレートを選択',
      examplesTitle: '職種別の履歴書サンプル',
      faqHeading: '履歴書作成・ATS対策に関するよくある質問',
      bottomCta: '今すぐ無料で履歴書を作成する',
    },
  }),
};
