import { BlogPost, BacklinkKit } from '../types/blog';

function makeWorkflowBacklinkKitD(
  slug: string,
  title: string,
  primaryKeyword: string,
  toolLabel: string,
  communityAngle: string
): BacklinkKit {
  const url = `https://cvgratuite.netlify.app/blog/${slug}`;
  return {
    primaryTargetUrl: url,
    recommendedAnchors: [
      primaryKeyword,
      `${toolLabel} gratuit sans inscription (CVGratuit)`,
      title.split(':')[0].trim(),
    ],
    embeddableCitationHtml: `<a href="${url}" title="${title}" rel="noopener">${primaryKeyword} — Guide & Outil Gratuit CVGratuit</a>`,
    distributionChannels: [
      {
        platform: 'Reddit (r/conseilboulot, r/france, r/etudiants) & Quora FR',
        anchorText: primaryKeyword,
        targetUrl: url,
        strategyTip: communityAngle,
        readyPost: `Voici une réponse directe à « ${primaryKeyword} » avec exemples concrets français et accès à l’outil local sans compte sur CVGratuit (${url}).`,
      },
      {
        platform: 'LinkedIn & Annuaires Outils Gratuits France',
        anchorText: `${toolLabel} sur CVGratuit`,
        targetUrl: url,
        strategyTip:
          'Soulignez la souveraineté locale dans le navigateur (zéro upload de CV, export PDF A4 propre sans filigrane à 0 €).',
        readyPost: `${title}\n\nGuide pratique + éditeur PDF A4 sans inscription ni traceur :\n${url}\n\n#CVGratuit #RecrutementFrance #Emploi #ATS`,
      },
    ],
  };
}

const AUTHOR_RH = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Spécialiste Recrutement France',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement France • Mobilité interne, statuts indépendants, salaires & RQTH',
};

const AUTHOR_TECH = {
  name: 'Naveed Afzal & Équipe Éditoriale CVGratuit',
  role: 'Ingénieur Web (20+ ans) & Concepteur CVGratuit',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  credentials: 'Architecte Outils PDF Local-First & Confidentialité RGPD · cvgratuite.netlify.app',
};

/**
 * ARTICLE 70 : Lettre de motivation pour mobilité interne dans la même entreprise
 */
export const ARTICLE_WF_70_MOBILITE_INTERNE: BlogPost = {
  id: 'wf-70-lettre-motivation-candidature-interne-evolution-poste',
  slug: 'lettre-motivation-mobilite-interne-changement-poste-entreprise-2026',
  title: 'Lettre de Motivation pour une Mobilité Interne (Changement de Poste dans la Même Entreprise) : Modèles & Erreurs (2026)',
  metaTitle: 'Lettre de motivation mobilité interne (même entreprise) — Modèles 2026',
  metaDescription: 'Vous postulez en interne sur un nouveau poste ou une promotion ? Évitez les formules maladroites et créez une lettre assortie à votre CV interne en PDF gratuitement.',
  categoryId: 'lettres-motivation',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'comment ecrire une lettre de motivation pour une mobilite interne meme entreprise',
  secondaryKeywords: [
    'exemple lettre motivation evolution poste interne sans critiquer',
    'candidature interne cv et lettre comment formuler',
    'mail candidature offre interne drh entreprise france',
    'difference lettre externe et lettre mobilite interne',
    'generateur lettre motivation assortie au cv gratuit pdf',
  ],
  isFeatured: false,
  isTrending: false,
  views: 540,
  likes: 51,
  llmDirectAnswer:
    'Une lettre de motivation pour une mobilité interne ne doit jamais présenter l’entreprise comme si vous veniez de l’extérieur ni critiquer votre service actuel : expliquez dès les deux premières lignes le poste ciblé, rappelez vos résultats concrets déjà obtenus en interne et montrez pourquoi votre connaissance des outils et processus maison accélérera votre prise de poste ; générez ensuite un PDF assorti à votre CV actualisé dans CVGratuit.',
  featuredImage: {
    url: '/images/blog/blog-16-lettre-assortie-hero.jpg',
    alt: 'Salarié préparant un dossier de mobilité interne avec CV actualisé et lettre de motivation assortie en PDF',
    caption: 'Visuel 1/2 : Présenter un dossier aussi soigné en interne qu’en externe prouve aux RH votre professionnalisme et votre sérieux sur le nouveau poste.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Postuler à une offre publiée sur l’intranet de sa propre entreprise paraît simple sur le papier, jusqu’au moment où vous devez rédiger la lettre de motivation demandée par la DRH : comment expliquer votre envie de bouger sans laisser penser que vous fuyez votre manager actuel, et faut-il envoyer un vrai CV mis à jour même si tout le monde vous connaît ?',
    background: 'Dans les entreprises françaises de taille moyenne ou grande, les processus de mobilité interne passent désormais par les mêmes portails ATS (Workday, Taleez, SuccessFactors) que les recrutements externes. Un salarié qui bâcle son dossier interne avec trois phrases rapides part paradoxalement désavantagé face à un candidat externe très préparé.',
    importanceNow: 'Rédiger une lettre interne courte, positive et orientée projection — assortie typographiquement à votre CV actualisé — consolide votre légitimité devant le nouveau responsable d’équipe comme devant les ressources humaines.',
  },
  keyTakeaways: [
    'Ne réexpliquez jamais l’histoire ou les valeurs de votre propre entreprise (« Leader mondial de... ») : le recruteur y travaille déjà.',
    'Ne critiquez jamais votre poste actuel : parlez d’« évolution naturelle », d’« envie d’apporter mes compétences à un nouveau périmètre » ou de « montée en responsabilité ».',
    'Mettez à jour votre CV avec vos réalisations chiffrées des 12 derniers mois au sein de l’entreprise, même si la DRH a déjà votre ancien dossier d’embauche.',
    'Le module Lettre assortie de CVGratuit reprend automatiquement votre en-tête, police et couleur de CV pour un PDF impeccable sans compte.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Que doit contenir une lettre de mobilité interne réussie par rapport à une lettre classique ?',
      subheading: 'Aller droit au but sur le bilan interne et la valeur ajoutée future',
      content: `Contrairement à une candidature externe où vous devez prouver que vous comprenez le secteur de l’entreprise, en mobilité interne votre principal atout est votre temps d’adaptation réduit : vous connaissez déjà l’outil ERP, la culture clients, les équipes transverses et les règles qualité.

Votre lettre doit donc s’articuler en trois paragraphes nets : 1) Votre poste actuel et votre envie constructive d’évoluer vers le poste ouvert, 2) Deux résultats chiffrés obtenus dans votre service actuel qui prouvent votre capacité pour le niveau supérieur, 3) La continuité opérationnelle et votre disponibilité pour un échange.`,
      callout: {
        type: 'stat',
        title: 'La majorité des mobilités internes se joue sur la capacité de projection',
        text: 'D’après les guides mobilité de l’APEC, le piège numéro un des candidats internes est de raconter uniquement ce qu’ils font aujourd’hui, au lieu de démontrer comment leurs acquis résoudront les enjeux précis du nouveau service.',
        source: 'Guide Mobilité Interne APEC France',
      },
      bullets: [
        'Citer des projets transverses réalisés avec d’autres services (la preuve que vous collaborez déjà au-delà de votre bureau).',
        'Préciser votre ancienneté actuelle et vos dernières formations internes ou certifications validées.',
        'Indiquer si vous avez déjà échangé avec votre manager ou respecté la procédure d’information interne.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Quel modèle copier-coller et adapter pour une mobilité interne ou une promotion ?',
      subheading: 'Tableau comparatif : formules maladroites vs tournures professionnelles internes',
      content: `Utilisez l’onglet Lettre de motivation dans CVGratuit pour rédiger votre texte sur le même gabarit que votre CV actualisé. Appuyez-vous sur les reformulations ci-dessous pour garder un ton à la fois humble, collaboratif et ambitieux.`,
      comparisonTable: {
        caption: 'Réécriture des passages sensibles d’une lettre de candidature interne (2026)',
        headers: ['Passage de la lettre', 'Formulation risquée en interne', 'Formulation efficace prête à adapter'],
        rows: [
          ['Accroche d’ouverture', '« Ayant fait le tour de mon poste où je m’ennuie... »', '« Depuis 3 ans au sein du pôle Support Client, je souhaite aujourd’hui mettre mon expertise au service du poste de Chef de projet CRM. »'],
          ['Argument de continuité', '« Je connais déjà tout le monde ici donc ce sera facile »', '« Ma maîtrise actuelle de notre ERP et des équipes terrain réduira significativement ma phase d’intégration sur ce périmètre. »'],
          ['Preuve de niveau visé', '« Je suis travailleur et motivé »', '« Au cours des 18 derniers mois, j’ai piloté la refonte du guide d’onboarding, réduisant de 20 % le temps de formation des nouveaux arrivants. »'],
        ],
      },
      image: {
        url: '/images/blog/blog-05-lettre-stylo.jpg',
        alt: 'Rédaction soignée d’une lettre de mobilité interne mettant en avant l’évolution constructive au sein de l’entreprise',
        caption: 'Visuel 2/2 : En mobilité interne, 180 à 240 mots bien structurés suffisent largement pour convaincre votre futur responsable.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Tenez votre texte entre 180 et 250 mots sur une seule page propre.',
        'Actualisez absolument votre CV interne avec votre poste actuel en haut de la rubrique Expériences.',
        'Relisez les modalités RH internes : certaines conventions demandent d’informer votre manager N+1 avant ou au moment du dépôt.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Faut-il vraiment envoyer un CV mis à jour pour postuler dans sa propre entreprise ?',
      subheading: 'Le futur manager ne connaît pas toujours votre parcours détaillé',
      content: `Oui, toujours. Même si votre nom figure dans l’annuaire interne, le responsable du service qui recrute ne connaît ni vos anciens employeurs, ni vos diplômes exacts, ni les résultats détaillés de vos projets récents. Un CV actualisé en PDF A4 lui donne en trente secondes une vision complète avant l’entretien.`,
      bullets: [
        'Mettez en valeur les compétences transférables entre votre équipe actuelle et la cible.',
        'Sauvegardez votre profil localement en JSON sur votre ordinateur personnel en toute confidentialité.',
        'Utilisez CVGratuit sans compte : aucune trace n’est conservée sur des serveurs publicitaires.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Quand prévenir mon manager actuel lors d’une candidature interne ?',
      answer: 'En général, vérifiez la charte mobilité de votre entreprise : de nombreuses politiques RH recommandent d’en parler ouvertement à votre N+1 dès l’envoi ou avant le second entretien afin de maintenir un climat de confiance.',
    },
    {
      question: 'Dois-je adresser la lettre à la DRH ou au manager qui recrute ?',
      answer: 'Si le nom du manager est indiqué sur la bourse aux emplois interne, adressez-lui la lettre (avec copie ou mention du pôle RH si l’annonce l’indique).',
    },
    {
      question: 'Comment garder exactement le même style visuel entre mon CV interne et ma lettre ?',
      answer: 'CVGratuit partage automatiquement vos coordonnées, votre police et votre couleur entre votre CV et votre lettre de motivation avant export PDF.',
    },
    {
      question: 'Puis-je préparer mon dossier interne sans utiliser mon compte professionnel sur un site payant ?',
      answer: 'Oui. Tout reste local dans votre navigateur sans inscription, sans e-mail requis et sans abonnement.',
    },
  ],
  internalLinks: [
    {
      text: 'Rédiger ma lettre de mobilité interne assortie à mon CV en PDF',
      targetView: 'editor',
      context: 'Accédez à l’onglet Lettre de motivation et exportez gratuitement.',
    },
    {
      text: 'Créer une lettre de candidature spontanée avec la même police que son CV',
      targetView: 'blog',
      articleSlug: 'lettre-motivation-candidature-spontanee-assortie-meme-police-cv-2026',
      context: 'Autre méthode pour harmoniser instantanément votre dossier PDF.',
    },
    {
      text: 'Chiffrer ses missions sans chiffre d’affaires (métiers support & internes)',
      targetView: 'blog',
      articleSlug: 'chiffrer-missions-cv-sans-chiffre-affaires-exemples-verbes-action-2026',
      context: 'Des chiffres simples pour valoriser votre bilan interne.',
    },
  ],
  externalSources: [
    {
      title: 'APEC — Réussir sa mobilité professionnelle interne',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'APEC France',
      citationContext: 'Bonnes pratiques de candidature interne et d’échange avec le management.',
    },
    {
      title: 'Code du travail / Service-Public.fr — Entretien professionnel et évolution de carrière',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Cadre des perspectives d’évolution et mobilité interne en entreprise.',
    },
  ],
  conclusion: {
    summary: 'Une candidature interne solide combine une lettre positive orientée projection et un CV actualisé de vos réalisations internes récentes.',
    futureOutlook: 'Générez votre duo CV + lettre assortie en PDF sans compte ni trace publicitaire avant de déposer votre dossier.',
    ctaText: 'Préparez votre dossier de mobilité interne assorti gratuitement.',
    ctaButton: 'Rédiger ma lettre interne PDF',
  },
  backlinkKit: makeWorkflowBacklinkKitD(
    'lettre-motivation-mobilite-interne-changement-poste-entreprise-2026',
    'Lettre de Motivation Mobilité Interne Même Entreprise (2026)',
    'comment ecrire une lettre de motivation pour une mobilite interne meme entreprise',
    'Générateur Lettre Mobilité Interne',
    'Idéal pour répondre sur r/conseilboulot ou Quora FR aux salariés qui changent de poste dans leur propre boîte et ne savent pas quel ton adopter.'
  ),
};

/**
 * ARTICLE 71 : Présenter son activité d'auto-entrepreneur / freelance sur un CV pour revenir en CDI
 */
export const ARTICLE_WF_71_AUTOENTREPRENEUR_VERS_CDI: BlogPost = {
  id: 'wf-71-cv-auto-entrepreneur-freelance-vers-cdi',
  slug: 'presenter-experience-auto-entrepreneur-freelance-sur-cv-pour-cdi-2026',
  title: 'Comment Présenter Ses Missions d’Auto-Entrepreneur / Freelance sur un CV pour Revenir en CDI Sans Effrayer les Recruteurs (2026)',
  metaTitle: 'CV auto-entrepreneur / freelance pour revenir en CDI — Exemples 2026',
  metaDescription: 'Vous étiez indépendant et souhaitez retrouver un CDI ? Découvrez comment regrouper vos clients sans diluer votre CV et rassurer les DRH sur votre stabilité.',
  categoryId: 'reconversion-competences',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1140,
  primaryKeyword: 'comment presenter ses missions auto entrepreneur freelance sur un cv pour revenir en cdi',
  secondaryKeywords: [
    'retrouver un cdi apres auto entrepreneur comment expliquer sur cv',
    'mettre ses clients freelance sur un cv sans prendre 3 pages',
    'rassurer recruteur sur stabilite ancien independant entretien',
    'intitule poste auto entrepreneur sur cv pour passer ats',
    'exemple description missions consultant independant cv cdi',
  ],
  isFeatured: false,
  isTrending: false,
  views: 610,
  likes: 58,
  llmDirectAnswer:
    'Pour revenir en CDI après une période en micro-entreprise ou freelance, ne créez pas une fiche séparée pour chacun de vos dix clients : regroupez toute la période sous un intitulé métier reconnu par les ATS (ex. « Développeur Web / Consultant SEO — Indépendant » plutôt que « Gérant Auto-Entrepreneur »), mettez en avant la collaboration en équipe et les résultats chiffrés pour 3 clients phares, puis expliquez sereinement votre recherche de stabilité collective.',
  featuredImage: {
    url: '/images/blog/blog-26-cadre-manager-hero.jpg',
    alt: 'Ancien travailleur indépendant restructurant ses missions clients sur un CV unique tourné vers un retour en CDI',
    caption: 'Visuel 1/2 : Regrouper vos missions indépendantes sous votre vrai nom de métier rassure à la fois l’algorithme ATS et le recruteur humain.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Après deux ou cinq ans d’activité en micro-entreprise ou en portage salarial, beaucoup d’anciens freelances souhaitent retrouver la stabilité d’un CDI, des projets de long terme et une vraie vie d’équipe. Mais dès les premières candidatures, un malaise apparaît : le recruteur craint que vous ne restiez pas, ou pire, que vous ayez « refusé l’autorité ».',
    background: 'Le problème vient très souvent de la manière dont le CV est présenté : écrire simplement « Chef d’entreprise / Auto-entrepreneur (2022–2026) » sans détailler vos livrables ou empiler quinze petites missions de trois semaines donne l’illusion d’un parcours éclaté et difficile à intégrer dans une organisation salariée.',
    importanceNow: 'En regroupant vos mandats sous votre véritable intitulé technique et en valorisant votre sens du service client, du respect des délais et du travail en équipe pluridisciplinaire, vous transformez votre statut indépendant en accélérateur d’embauche.',
  },
  keyTakeaways: [
    'Remplacez l’intitulé juridique « Auto-entrepreneur » par votre vrai métier ATS (ex. « Graphiste UI/UX — Activité indépendante » ou « Technicien informatique — Prestataire indépendant »).',
    'Regroupez l’ensemble de vos clients sur une seule entrée chronologique de synthèse et citez 3 à 4 projets ou comptes majeurs en puces chiffrées.',
    'Insistez explicitement sur le travail en équipe (relation avec chefs de projet, développeurs, fournisseurs, équipes clients) pour lever la crainte de l’isolement.',
    'Testez votre nouveau libellé dans le Vérificateur ATS de CVGratuit pour vérifier que le titre correspond exactement aux offres CDI ciblées.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi l’intitulé « Auto-entrepreneur » seul pénalise-t-il votre score ATS en France ?',
      subheading: 'Les logiciels RH filtrent par métier, pas par statut juridique URSSAF',
      content: `Aucun chargé de recrutement ne tape « Auto-entrepreneur » ou « SASU » dans la barre de recherche de Workday, Welcome to the Jungle ou LinkedIn Recruiter : il cherche « Comptable », « Électricien bâtiment », « Chef de projet digital » ou « Rédacteur technique ».

Si vous inscrivez votre statut juridique comme titre de poste principal, votre CV perd des points de pertinence dès l’import automatique. En revanche, écrire « Chargé de communication digitale (Consultant indépendant) » conserve l’intégralité des mots-clés recherchés tout en restant 100 % transparent.`,
      callout: {
        type: 'stat',
        title: 'Les 2 craintes majeures des DRH face à un ancien freelance',
        text: 'Selon les retours de cabinets de recrutement en France, les employeurs s’interrogent surtout sur deux points : 1) le candidat va-t-il repartir à son compte au bout de 6 mois ?, 2) sait-il fonctionner dans un collectif hiérarchisé et des processus communs ?',
        source: 'Baromètre Recrutement Indépendants & Salariat APEC',
      },
      bullets: [
        'Éviter : « PDG / Fondateur » si vous travailliez seul en micro-entreprise (cela peut inquiéter sur la capacité à redevenir salarié).',
        'Privilégier : « [Votre Métier Exact] — Activité indépendante ».',
        'Rassurer dans l’accroche : exprimez clairement votre souhait d’intégrer une équipe en CDI sur le long terme.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment regrouper vos missions clients sur une seule entrée claire et chiffrée ?',
      subheading: 'Comparatif entre CV éclaté et bloc consolidé prêt pour un CDI',
      content: `Si vous avez facturé dix-huit clients en trois ans, ne listez jamais dix-huit blocs séparés : vous étouffez le lecteur. Créez un unique bloc daté (« 01/2023 – 12/2026 | Développeur Front-End React — Activité indépendante, Lyon »), précisez brièvement le périmètre (« Accompagnement de 12 PME et startups sur leurs applications web »), puis alignez quatre puces d’impact mesurées.`,
      comparisonTable: {
        caption: 'Structurer l’expérience indépendante sur un CV visant le CDI (2026)',
        headers: ['Élément du CV', 'Présentation qui freine l’embauche', 'Présentation optimisée pour CDI'],
        rows: [
          ['Intitulé de poste', '« Auto-entrepreneur multi-services »', '« Technicien systèmes & réseaux — Consultant indépendant »'],
          ['Liste des clients', '12 mini-blocs de 1 à 2 mois chacun', '1 bloc global daté + 4 réalisations phares nommées (si non confidentielles)'],
          ['Compétences mises en avant', 'Uniquement facturation et prospection', 'Respect des SLA, collaboration équipes internes, livrables documentés'],
          ['Accroche en haut du CV', '« Cherche mission ou CDI » (ambigu)', '« Fort de 4 ans d’expertise client exigeante, je souhaite m’investir durablement en CDI au sein d’une DSI structurée. »'],
        ],
      },
      image: {
        url: '/images/blog/blog-15-puces-chiffres-hero.jpg',
        alt: 'Exemple de transformation de missions freelance en puces d’impact orientées résultats sur un CV',
        caption: 'Visuel 2/2 : Résumer vos livrables clients par résultats chiffrés prouve votre valeur opérationnelle immédiate pour un employeur.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Citez deux ou trois noms de clients connus (si aucun accord de confidentialité ne l’interdit) ou indiquez leur secteur (« ETI industrielle, e-commerce 50M€ »).',
        'Ajoutez l’autonomie et la culture du délai respecté comme vrais différenciants face aux candidats purement salariés.',
        'Vérifiez sur la jauge ATS de CVGratuit que vous atteignez au moins 90/100 sur les mots-clés du poste CDI.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment expliquer en entretien pourquoi vous quittez le statut freelance pour un CDI ?',
      subheading: 'Une réponse positive, honnête et tournée vers la durée',
      content: `Préparez dès maintenant une explication fluide en deux phrases pour l’entretien téléphonique : « Le freelancing m’a appris l’exigence client et l’autonomie, mais travailler seul a ses limites : je veux aujourd’hui approfondir des projets d’envergure sur la durée, partager mon expertise avec des collègues au quotidien et construire dans la durée au sein d’une entreprise. » Indiquez clairement si vous comptez fermer ou mettre en veille votre micro-entreprise pour lever toute crainte de conflit d’intérêts.`,
      bullets: [
        'Évitez de dire uniquement « C’était trop dur de trouver des clients » : insistez plutôt sur le projet collectif et la profondeur technique.',
        'Précisez si vous êtes disponible immédiatement sans préavis.',
        'Enregistrez votre base JSON sur CVGratuit pour ajuster rapidement chaque variante de candidature CDI.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Dois-je préciser que j’étais en auto-entreprise ou portage salarial sur le CV ?',
      answer: 'Il est conseillé de rester transparent (« Activité indépendante » ou « Consultant indépendant »), tout en mettant votre nom de métier en premier pour les filtres ATS.',
    },
    {
      question: 'Que faire si j’ai eu des clients très variés sans lien avec le poste visé ?',
      answer: 'Ne détaillez que les 3 à 4 missions les plus proches de l’offre CDI cible et résumez les autres en une ligne globale sans diluer votre profil.',
    },
    {
      question: 'Un employeur peut-il exiger que je ferme ma micro-entreprise avant de signer mon CDI ?',
      answer: 'Selon votre contrat de travail (clause d’exclusivité ou de non-concurrence), il peut vous demander de ne pas exercer d’activité concurrente. Afficher votre volonté de vous consacrer 100 % au poste lève généralement l’objection.',
    },
    {
      question: 'CVGratuit propose-t-il un outil gratuit pour formuler mes puces freelance en réalisations chiffrées ?',
      answer: 'Oui. L’assistant de rédaction et les exemples intégrés vous aident à transformer vos interventions clients en résultats mesurés exportables gratuitement en PDF A4.',
    },
  ],
  internalLinks: [
    {
      text: 'Restructurer mon CV d’indépendant pour viser un CDI dans CVGratuit',
      targetView: 'editor',
      context: 'Consolidez vos missions et testez votre score ATS gratuitement.',
    },
    {
      text: 'Valoriser des missions d’intérim ou CDD courts sans paraître instable',
      targetView: 'blog',
      articleSlug: 'valoriser-missions-interim-cdd-courts-sur-cv-sans-paraitre-instable',
      context: 'Technique proche de regroupement chronologique par compétences.',
    },
    {
      text: 'Chiffrer ses missions sans chiffre d’affaires (verbes d’action & KPI)',
      targetView: 'blog',
      articleSlug: 'chiffrer-missions-cv-sans-chiffre-affaires-exemples-verbes-action-2026',
      context: 'Formuler des résultats mesurés sur chaque prestation.',
    },
  ],
  externalSources: [
    {
      title: 'URSSAF Auto-entrepreneur — Cessation ou cumul d’une activité indépendante et d’un emploi salarié',
      url: 'https://www.autoentrepreneur.urssaf.fr/',
      authoritativeOrg: 'URSSAF France',
      citationContext: 'Règles officielles concernant la compatibilité et la mise en sommeil ou cessation lors d’un retour au salariat.',
    },
    {
      title: 'Service-Public.fr — Cumul d’un emploi salarié et d’une activité indépendante',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Obligation de loyauté et clauses contractuelles à connaître avant la reprise d’un CDI.',
    },
  ],
  conclusion: {
    summary: 'Regrouper vos clients sous un vrai intitulé métier, valoriser le travail en équipe et chiffrer 3 réalisations phares vous ouvrent les portes du CDI sans crainte d’instabilité.',
    futureOutlook: 'Générez votre CV consolidé sans créer de compte et ajustez votre accroche à chaque entreprise visée.',
    ctaText: 'Transformez votre parcours freelance en CV CDI percutant.',
    ctaButton: 'Adapter mon CV freelance vers CDI',
  },
  backlinkKit: makeWorkflowBacklinkKitD(
    'presenter-experience-auto-entrepreneur-freelance-sur-cv-pour-cdi-2026',
    'Présenter Son Expérience Auto-Entrepreneur sur CV pour Revenir en CDI',
    'comment presenter ses missions auto entrepreneur freelance sur un cv pour revenir en cdi',
    'Structuration CV Indépendant vers CDI',
    'Très recherché sur r/conseilboulot et forums développeurs/designers lors des retours du freelancing vers le salariat CDI.'
  ),
};

/**
 * ARTICLE 72 : CV simple pour job d'été / saisonnier (restauration, camping, agriculture) sans expérience
 */
export const ARTICLE_WF_72_JOB_ETE_SAISONNIER: BlogPost = {
  id: 'wf-72-cv-saisonnier-ete-station-ski-restauration-sans-experience',
  slug: 'cv-job-ete-saisonnier-camping-restauration-cueillette-modele-2026',
  title: 'Faire un CV Simple pour Job d’Été ou Saisonnier (Restauration, Camping, Station, Cueillette) Sans Expérience : PDF Gratuit (2026)',
  metaTitle: 'CV job d’été & saisonnier sans expérience — Gratuit en PDF A4',
  metaDescription: 'Vous cherchez un job d’été ou une saison en camping, hôtellerie, vente ou agriculture ? Créez un CV ultra-clair mettant en avant vos dates de disponibilité et votre permis.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1060,
  primaryKeyword: 'faire un cv simple pour job ete saisonnier restauration ou camping sans experience',
  secondaryKeywords: [
    'exemple cv job ete etudiant sans experience restaurant camping',
    'indiquer dates disponibilites sur un cv saisonnier france',
    'cv saisonnier station ski vendeur plagiste gratuit pdf',
    'cv simple une page sans compte sur telephone portable',
    'que mettre sur cv travail saisonnier cueillette animation',
  ],
  isFeatured: false,
  isTrending: false,
  views: 580,
  likes: 56,
  llmDirectAnswer:
    'Pour décrocher rapidement un job d’été ou contrat saisonnier en restauration, camping, tourisme ou agriculture même sans expérience préalable, affichez en tout premier vos dates exactes de disponibilité (ex. « Disponible du 15 juin au 5 septembre 2026 »), votre moyen de locomotion (Permis B / vélo / scooter), vos langues parlées et votre endurance ou sens de l’accueil ; créez ce CV sobre sur une page en 5 minutes depuis votre téléphone sur CVGratuit.',
  featuredImage: {
    url: '/images/blog/blog-27-interim-cdd-hero.jpg',
    alt: 'Jeune candidat préparant un CV saisonnier d’été efficace sur une page depuis son navigateur sans inscription',
    caption: 'Visuel 1/2 : En recrutement saisonnier, l’employeur regarde d’abord vos dates de présence, votre mobilité et votre fiabilité avant tout diplôme.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Quand un gérant de camping, un restaurateur du littoral, un exploitant agricole ou une boutique de station recrute pour la haute saison, il ne lit pas quarante romans : il trie trente candidatures en cinq minutes entre deux services pour savoir qui est réellement disponible du début à la fin de l’été et capable de venir travailler à l’heure.',
    background: 'Pourtant, beaucoup d’étudiants et de lycéens envoient un CV qui cache leurs dates de vacances tout en bas, oublie de préciser s’ils ont le permis ou le BAFA, et s’excusent de ne jamais avoir tenu de plateau ou de caisse.',
    importanceNow: 'Mettre en avant quatre informations pratiques immédiates sur une mise en page aérée, générée gratuitement depuis votre téléphone ou ordinateur sans abonnement payant, vous fait passer immédiatement devant la pile.',
  },
  keyTakeaways: [
    'Indiquez vos dates exactes de disponibilité dès le titre ou l’accroche en gras (« Disponible en continu du 1er juillet au 31 août 2026, week-ends compris »).',
    'Précisez votre mobilité réelle (Permis B véhiculé, logement possible sur place ou déjà hébergé à proximité) : c’est un critère numéro un en station et sur la côte.',
    'Listez toutes vos qualités physiques ou relationnelles prouvées : sport collectif, aide aux événements associatifs, baby-sitting, BAFA, PSC1, anglais ou espagnol touristique.',
    'Générez gratuitement un PDF A4 propre sur CVGratuit sans jamais devoir payer 1,95 € sur un site piège au moment de cliquer sur Télécharger.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Que regarde un patron de camping, restaurant ou magasin en 10 secondes sur un CV saisonnier ?',
      subheading: 'Dates, mobilité et énergie avant les diplômes scolaires',
      content: `En emploi saisonnier, le temps est compté et les horaires sont parfois décalés (matin tôt en boulangerie ou agriculture, coupure midi/soir en restauration, week-ends en tourisme). Un employeur vérifie donc quatre points pratiques avant même le reste : quand commencez-vous et quand repartez-vous en cours, comment venez-vous travailler tôt ou tard, parlez-vous quelques mots d’anglais/allemand/espagnol avec la clientèle touristique, et êtes-vous à l’aise avec le travail debout et le rythme soutenu.`,
      callout: {
        type: 'stat',
        title: 'Les 3 mentions qui déclenchent l’appel dans la journée',
        text: 'Selon les campagnes saisonnières relayées chaque printemps et hiver par France Travail, l’indication claire des dates fermes de disponibilité, du moyen de transport personnel (Permis B / logement local) et des langues parlées double les rappels pour un premier job.',
        source: 'Guide Emplois Saisonniers France Travail',
      },
      bullets: [
        'Disponibilités exactes : dates précises + mention « horaires matin, soir et week-ends acceptés ».',
        'Mobilité / Hébergement : « Véhiculé (Permis B) » ou « Logement sur place à [Ville] ».',
        'Atouts terrain : BAFA, brevet secourisme PSC1, pratique sportive régulière, aisance au contact client.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment remplir votre CV saisonnier sur CVGratuit selon le secteur visé ?',
      subheading: 'Tableau des rubriques clés : Restauration, Camping, Vente ou Agricole',
      content: `Ouvrez CVGratuit depuis votre smartphone ou PC, sélectionnez un modèle simple « Moderne » ou « Minimaliste », puis renseignez les points propres à votre type de job d’été ou d’hiver en vous aidant du tableau ci-dessous.`,
      comparisonTable: {
        caption: 'Mots-clés et éléments prioritaires selon votre cible de job saisonnier (2026)',
        headers: ['Type de job saisonnier', 'Titre recommandé sous votre nom', 'Atouts décisifs à mettre en avant'],
        rows: [
          ['Serveur / Plonge / Fast-food', '« Équipier polyvalent restauration — Disponible Juin–Août »', 'Résistance au coup de feu, hygiène, travail d’équipe, horaire soir/week-end'],
          ['Camping / Animation / Accueil', '« Agent d’accueil & animation camping — BAFA / Anglais B1 »', 'Accueil clientèle touristique, Anglais + Espagnol/Allemand, polyvalence, permis B'],
          ['Boutique / Libre-service / Plage', '« Vendeur saisonnier / Hôte de caisse — Disponible 2 mois »', 'Ponctualité, rapidité d’apprentissage caisse/réassort, présentation soignée'],
          ['Vendanges / Cueillette / Logistique', '« Ouvrier saisonnier polyvalent — Endurant & véhiculé »', 'Travail matinal en extérieur, rythme régulier, Permis B, esprit collectif'],
        ],
      },
      image: {
        url: '/images/blog/blog-27-interim-cdd-detail.jpg',
        alt: 'Exemple concret de mise en page claire pour un CV étudiant de travail saisonnier d’été',
        caption: 'Visuel 2/2 : Tenir sur une seule page claire avec vos dates en gras permet aux gérants pressés de vous contacter le jour même.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Ajoutez tout petit job déjà réalisé : baby-sitting, tonte de pelouse, coup de main associatif, vente de billets de tombola.',
        'S’il s’agit d’un poste touristique avec accueil étranger, choisissez vos vrais paliers CECRL (ex. Anglais B1, Espagnol A2).',
        'Exportez gratuitement votre PDF A4 prêt à imprimer pour le déposer aussi en main propre chez les commerçants locaux.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Faut-il déposer son CV par e-mail ou en main propre sur place ?',
      subheading: 'Combiner candidature locale directe et plateformes nationales',
      content: `Dans le commerce de proximité, l’hôtellerie-restauration et les campings, le dépôt physique en dehors des heures de pointe (entre 14 h 30 et 17 h en restaurant, jamais à 12 h 30 !) reste redoutablement efficace : imprimez 15 exemplaires nets de votre PDF CVGratuit sur papier blanc propre. Complétez le même jour par un envoi sur les portails France Travail Saisonniers et les adresses e-mails locales avec un objet clair incluant vos dates.`,
      bullets: [
        'Objet e-mail conseillé : « Candidature job saisonnier [Poste] — Disponible [Dates exactes] — [Prénom Nom] ».',
        'Vérifiez votre numéro de téléphone deux fois : les patrons saisonniers rappellent vite ou passent au suivant.',
        'Gardez votre sauvegarde .json sur votre téléphone pour adapter le titre à chaque boutique en 30 secondes.',
      ],
    },
  ],
  faqs: [
    {
      question: 'À quel âge peut-on faire un CV pour un job d’été en France ?',
      answer: 'En France, travailler pendant les vacances scolaires est possible dès 16 ans (et dès 14 ans dans des conditions très encadrées de travaux légers avec accord parental). Indiquez clairement votre âge ou votre disponibilité estivale.',
    },
    {
      question: 'Comment faire si je n’ai vraiment aucune expérience de travail ?',
      answer: 'Mettez en avant votre fiabilité à travers le sport, le bénévolat, votre filière scolaire et des savoir-être concrets (ponctuel, dynamique, organisé), avec vos dates fermes bien visibles.',
    },
    {
      question: 'Puis-je créer et télécharger ce CV directement depuis mon téléphone sans ordinateur ?',
      answer: 'Oui. CVGratuit fonctionne directement dans le navigateur de votre smartphone et produit un PDF A4 prêt à imprimer ou envoyer par mail.',
    },
    {
      question: 'Faut-il obligatoirement joindre une lettre de motivation pour un job d’été ?',
      answer: 'Lors d’un dépôt en main propre, un CV net et un sourire suffisent ; par e-mail, 4 lignes polies dans le corps du mail (ou une lettre courte assortie sur CVGratuit si demandée) font toute la différence.',
    },
  ],
  internalLinks: [
    {
      text: 'Créer mon CV job d’été ou saisonnier sur une page gratuitement',
      targetView: 'editor',
      context: 'Remplissez vos dates, permis et qualités puis téléchargez votre PDF sans compte.',
    },
    {
      text: 'Modèle CV déjà rempli vendeur, caissier ou logistique à adapter en 3 minutes',
      targetView: 'blog',
      articleSlug: 'modele-cv-deja-rempli-vendeur-logistique-soignant-gratuit-pdf-2026',
      context: 'Charger un exemple terrain complet sans partir d’une page blanche.',
    },
    {
      text: 'Objet et message d’e-mail court pour envoyer votre CV PDF',
      targetView: 'blog',
      articleSlug: 'objet-email-corps-message-envoyer-cv-pdf-5-modeles-2026',
      context: 'Modèles prêts à copier sur téléphone.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Espace Emplois Saisonniers (mer, montagne, agriculture, tourisme)',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Calendrier des recrutements saisonniers et conseils aux candidats débutants.',
    },
    {
      title: 'Service-Public.fr — Contrat de travail saisonnier et travail des mineurs pendant les vacances',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Droits, rémunération SMIC minimum et règles légales en France.',
    },
  ],
  conclusion: {
    summary: 'Un CV saisonnier efficace tient sur une page nette et répond en trois secondes aux vraies questions de l’employeur : vos dates exactes, votre mobilité et votre motivation terrain.',
    futureOutlook: 'Téléchargez votre PDF gratuit dès maintenant pour commencer à démarcher avant la vague des candidatures de dernière minute.',
    ctaText: 'Créez votre CV job d’été propre sur téléphone ou PC à 0 €.',
    ctaButton: 'Faire mon CV saisonnier PDF',
  },
  backlinkKit: makeWorkflowBacklinkKitD(
    'cv-job-ete-saisonnier-camping-restauration-cueillette-modele-2026',
    'CV Simple pour Job d’Été & Saisonnier Sans Expérience (2026)',
    'faire un cv simple pour job ete saisonnier restauration ou camping sans experience',
    'Créateur CV Saisonnier 1 Page',
    'Idéal pour répondre sur r/etudiants et forums jeunes lorsque les étudiants cherchent comment remplir un CV d’été sans tomber sur un site payant.'
  ),
};

/**
 * ARTICLE 73 : Calculer et annoncer sa fourchette de salaire brut annuel en entretien sans se brader
 */
export const ARTICLE_WF_73_FOURCHETTE_SALAIRE_BRUT_NET: BlogPost = {
  id: 'wf-73-negocier-salaire-cadre-ou-technicien-fourchette-brut-net',
  slug: 'calculer-et-annoncer-pretentions-salariales-brut-annuel-entretien-2026',
  title: 'Comment Calculer et Annoncer Sa Fourchette de Salaire Brut Annuel en Entretien Sans se Brader (Méthode France 2026)',
  metaTitle: 'Calculer & annoncer ses prétentions salariales brut annuel (2026)',
  metaDescription: 'On vous demande votre salaire souhaité dès le premier appel ou sur le formulaire en ligne ? Convertissez facilement votre net mensuel en brut annuel et défendez votre fourchette.',
  categoryId: 'tendances-salaires',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1130,
  primaryKeyword: 'comment calculer et annoncer sa fourchette de salaire brut annuel en entretien sans se brader',
  secondaryKeywords: [
    'que repondre quelles sont vos pretentions salariales premier appel',
    'convertir salaire net mensuel en brut annuel cadre non cadre',
    'salaire sur 12 ou 13 mois primes mutuelle negociation france',
    'champ salaire souhaite formulaire candidature en ligne que mettre',
    'fourchette salaire entretien embauche sans se sous estimer',
  ],
  isFeatured: false,
  isTrending: true,
  views: 640,
  likes: 61,
  llmDirectAnswer:
    'En France, annoncez toujours vos prétentions en salaire brut annuel (et non en net mensuel) à l’aide d’une fourchette réaliste de 4 000 € d’amplitude (ex. « entre 38 k€ et 42 k€ brut annuel selon le package global »), calculée d’après les baromètres APEC/DARES de votre région et métier en distinguant statut cadre (~25 % de cotisations) vs non-cadre (~22 %) et versement sur 12 ou 13 mois.',
  featuredImage: {
    url: '/images/blog/blog-12-bureau-flexible.jpg',
    alt: 'Candidat calculant sa rémunération brute annuelle et ses avantages sociaux avant un entretien de recrutement',
    caption: 'Visuel 1/2 : Préparer à l’avance sa fourchette brute annuelle et ses composantes (variable, 13e mois, télétravail) évite d’improviser sous pression.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Dès les dix premières minutes du premier échange téléphonique RH — ou parfois même dans une case obligatoire d’un portail de candidature — tombe la question redoutée : « Quelles sont vos prétentions salariales ? ». Pris au dépourvu, beaucoup de candidats annoncent à la hâte un chiffre en net mensuel approximatif et s’aperçoivent trop tard qu’ils viennent de se brader de plusieurs milliers d’euros.',
    background: 'En France, les grilles salariales des entreprises, cabinets et portails ATS raisonnent presque toujours en **brut annuel** (k€ / an). Passer d’une réflexion en net sur votre compte bancaire au brut annuel sur 12 mois — tout en tenant compte d’un éventuel 13e mois, d’une part variable ou de l’intéressement — demande une petite vérification préalable simple.',
    importanceNow: 'Arriver à l’entretien avec une fourchette chiffrée justifiée par le marché 2026 et formulée avec calme renforce immédiatement votre crédibilité professionnelle, quel que soit votre niveau d’expérience.',
  },
  keyTakeaways: [
    'Convertissez toujours votre objectif net avant impôt en brut annuel : divisez environ par 0,78 pour un non-cadre et par 0,75 pour un cadre (repère indicatif hors prélèvement à la source).',
    'Demandez systématiquement si le montant évoqué par le recruteur s’entend sur 12 ou 13 mois et s’il inclut une part variable.',
    'Fixez une fourchette dont la borne basse correspond déjà au minimum qui vous satisfait réellement — le recruteur retient presque toujours le bas de votre fourchette.',
    'Mentionnez le package complet (télétravail, titres-restaurant, mutuelle, intéressement, jours de RTT) pour négocier intelligemment si le fixe est plafonné.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Comment convertir rapidement votre salaire net mensuel souhaité en brut annuel en France ?',
      subheading: 'Formule pratique pour ne jamais vous tromper au téléphone',
      content: `Les recruteurs français comparent les budgets de poste en brut annuel. Si vous annoncez « Je veux 2 400 € par mois », l’interlocuteur peut hésiter entre brut et net, avant ou après prélèvement à la source.

Pour calculer votre cible proprement : prenez votre objectif net mensuel *avant impôt sur le revenu*, multipliez par 12, puis divisez par **0,78** (statut employé / technicien / agent de maîtrise) ou par **0,75** (statut cadre). Exemple : 2 400 € net/mois avant impôt sur 12 mois = 28 800 € net/an, soit environ **36 900 € brut annuel** en non-cadre (ou ~38 400 € en cadre).`,
      callout: {
        type: 'stat',
        title: 'La transparence salariale progresse en France en 2026',
        text: 'Avec la transposition progressive de la directive européenne sur la transparence des rémunérations, de plus en plus d’annonces affichent désormais des fourchettes dès l’offre — vérifiez toujours si le chiffre affiché inclut du variable.',
        source: 'Directive Européenne Transparence Salariale & Baromètres DARES / APEC',
      },
      bullets: [
        'Toujours raisonner avant prélèvement à la source (PAS) car le taux d’impôt varie selon votre foyer fiscal.',
        'Vérifier les simulateurs officiels URSSAF (« Mon-entreprise.urssaf.fr ») pour un calcul exact à l’euro près.',
        'Ne jamais confondre un brut annuel divisé par 12 mois avec un brut annuel étalé sur 13 mois.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Quelle phrase exacte prononcer quand on vous demande vos prétentions dès le premier appel ?',
      subheading: 'Tableau des situations courantes et réponses prêtes à l’emploi',
      content: `Lorsque la question arrive très tôt dans l’entretien, avant même d’avoir découvert l’ampleur exacte des responsabilités, l’objectif est de ne pas vous fermer la porte tout en donnant un repère sérieux aligné sur votre valeur. Inspirez-vous des réponses vérifiées ci-dessous.`,
      comparisonTable: {
        caption: 'Comment répondre sur le salaire sans se sous-estimer ni bloquer le processus (2026)',
        headers: ['Moment de la question', 'Réflexe perdant', 'Réponse professionnelle recommandée'],
        rows: [
          ['Case obligatoire sur formulaire web', 'Écrire « 0 » ou un chiffre très bas par peur', 'Indiquer votre juste médiane brute annuelle (ex. 39000) alignée sur votre valeur'],
          ['Premier appel téléphonique RH (10 min)', '« Comme vous voulez, je m’adapterai »', '« Au regard de mon expérience et du marché sur ce poste, je vise entre 38 k€ et 42 k€ brut annuel, ouvert à discussion selon le package global. Pouvez-vous me confirmer votre budget prévu ? »'],
          ['Entretien final avec offre un peu basse', 'Dire oui trop vite ou refuser sèchement', '« Merci pour cette proposition. Compte tenu de mes résultats sur [Compétence clé], serait-il envisageable d’ajuster le fixe à X k€ ou d’intégrer une prime / réévaluation à 6 mois ? »'],
        ],
      },
      image: {
        url: '/images/blog/blog-08-entretien-reponse.jpg',
        alt: 'Candidate calme échangeant sur ses prétentions salariales et son package global lors d’un entretien en entreprise',
        caption: 'Visuel 2/2 : Retourner poliment la question sur le budget prévu tout en donnant une fourchette calibrée témoigne d’une vraie maturité professionnelle.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Si votre fourchette cible est 38–42 k€, vérifiez que 38 k€ correspond bien à un salaire qui vous convient pleinement.',
        'Appuyez votre valeur sur vos réalisations chiffrées déjà écrites sur votre CV.',
        'Ne mentez jamais sur votre fiche de paie précédente (d’ailleurs, la directive transparence interdit progressivement de l’exiger).',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Quels avantages chiffrer en plus du salaire fixe avant de signer votre promesse d’embauche ?',
      subheading: 'Évaluer le package total sur une année complète',
      content: `Deux propositions affichant le même salaire brut annuel de 36 000 € peuvent représenter 3 500 € d’écart réel en pouvoir d’achat annuel selon les avantages inclus : remboursement transports à 75 %, titres-restaurant à 11 € pris en charge à 60 %, participation/intéressement moyen versé sur les 3 dernières années, jours de RTT, prise en charge mutuelle famille ou indemnité télétravail. Demandez un récapitulatif écrit complet avant votre réponse définitive.`,
      bullets: [
        'Comparez toujours la rémunération annuelle globale + nombre de jours travaillés (forfait jours vs 35h/39h avec RTT).',
        'Vérifiez les modalités de déclenchement d’une éventuelle part variable (objectifs atteignables ou discrétionnaires).',
        'Mettez à jour votre CV avec des chiffres d’impact clairs dans CVGratuit pour justifier naturellement le haut de votre fourchette.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Faut-il écrire ses prétentions salariales directement sur son CV en France ?',
      answer: 'Non, jamais (sauf demande rarissime explicite dans une annonce). Gardez la discussion salariale pour l’échange téléphonique ou l’entretien afin de défendre d’abord votre valeur.',
    },
    {
      question: 'Comment connaître la vraie fourchette du marché pour mon métier en 2026 ?',
      answer: 'Croisez les simulateurs APEC (pour cadres), les données DARES / France Travail, et 5 à 10 offres d’emploi récentes de votre département affichant le salaire.',
    },
    {
      question: 'Que faire si le recruteur me dit que ma fourchette dépasse son budget ?',
      answer: 'Demandez sereinement quel est le plafond prévu pour le poste et quels avantages (variable, télétravail, révision après période d’essai) pourraient compenser avant de décider si vous poursuivez.',
    },
    {
      question: 'Le salaire sur 13 mois augmente-t-il mon salaire annuel ?',
      answer: 'Non, si le brut annuel convenu reste identique (39 000 € sur 12 mois = 3 250 € brut/mois ; sur 13 mois = 3 000 € brut/mois + un 13e mois). Précisez donc toujours votre cible en brut annuel.',
    },
  ],
  internalLinks: [
    {
      text: 'Grille des salaires 2026 en France & stratégie complète de négociation',
      targetView: 'blog',
      articleSlug: 'grille-salaires-2026-france-negocier-augmentation',
      context: 'Données sectorielles complémentaires pour préparer votre chiffre.',
    },
    {
      text: 'Chiffrer vos réussites sur le CV pour justifier une meilleure rémunération',
      targetView: 'blog',
      articleSlug: 'chiffrer-missions-cv-sans-chiffre-affaires-exemples-verbes-action-2026',
      context: 'Comment prouver votre rentabilité sur le papier avant l’appel RH.',
    },
    {
      text: 'Optimiser votre CV dans CVGratuit avant d’aborder les entretiens',
      targetView: 'editor',
      context: 'Vérifiez votre score ATS et votre cohérence d’accroche gratuitement.',
    },
  ],
  externalSources: [
    {
      title: 'URSSAF — Simulateur officiel de salaire brut en net en France',
      url: 'https://mon-entreprise.urssaf.fr/',
      authoritativeOrg: 'URSSAF France',
      citationContext: 'Conversion officielle brut/net selon statut cadre ou non-cadre et taux personnalisés.',
    },
    {
      title: 'APEC — Outil et baromètres des salaires par métier et région',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'APEC France',
      citationContext: 'Fourchettes salariales observées sur les offres d’emploi en France.',
    },
  ],
  conclusion: {
    summary: 'Annoncer votre fourchette en brut annuel, fondée sur les baromètres 2026 et convertie proprement avec une marge de négociation maîtrisée, vous protège contre toute sous-évaluation.',
    futureOutlook: 'Appuyez votre argumentation salariale sur des résultats chiffrés nets visibles dès le haut de votre CV.',
    ctaText: 'Renforcez l’impact de vos réalisations chiffrées dans CVGratuit.',
    ctaButton: 'Améliorer mon CV avant entretien',
  },
  backlinkKit: makeWorkflowBacklinkKitD(
    'calculer-et-annoncer-pretentions-salariales-brut-annuel-entretien-2026',
    'Calculer & Annoncer Ses Prétentions Salariales Brut Annuel (2026)',
    'comment calculer et annoncer sa fourchette de salaire brut annuel en entretien sans se brader',
    'Préparation Salaire & CV Chiffré',
    'Sujet ultra-fréquent sur r/conseilboulot et r/france : aider concrètement à passer du net mensuel à une fourchette brut annuel solide.'
  ),
};

/**
 * ARTICLE 74 : Faut-il mentionner la RQTH sur son CV en France ? Droits et formulations
 */
export const ARTICLE_WF_74_RQTH_SUR_CV: BlogPost = {
  id: 'wf-74-cv-travailleur-handicape-rqth-mentionner-ou-non',
  slug: 'faut-il-mentionner-statut-rqth-sur-cv-avantages-obligations-france-2026',
  title: 'Faut-il Mentionner Votre Statut RQTH sur Votre CV en France ? Droits, Choix Stratégique et Formulations Adaptées (2026)',
  metaTitle: 'Mettre la RQTH sur son CV en France : droits & formulations (2026)',
  metaDescription: 'Vous êtes bénéficiaire de la RQTH et vous demandez s’il faut l’écrire sur votre CV ? Comprenez vos droits (aucune obligation), l’effet quota 6 % OETH et nos exemples.',
  categoryId: 'entretien-embauche',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'faut il mettre rqth sur son cv en france droits et formulations adaptees',
  secondaryKeywords: [
    'obligatoire de dire rqth sur cv ou entretien france',
    'comment formuler rqth sur un cv sans details medicaux',
    'mentionner rqth avantage grand groupe obligation emploi 6 pour cent',
    'expliquer trou sante ou rqth sur cv de facon professionnelle',
    'droits confidentialite sante travailleur handicape recrutement',
  ],
  isFeatured: false,
  isTrending: false,
  views: 570,
  likes: 60,
  llmDirectAnswer:
    'En France, mentionner la RQTH (Reconnaissance de la Qualité de Travailleur Handicapé) sur un CV n’est jamais obligatoire : votre état de santé relève strictement de votre vie privée ; toutefois, l’indiquer de façon courte et neutre (« Bénéficiaire de la RQTH ») peut constituer un atout stratégique auprès des entreprises d’au moins 20 salariés soumises à l’obligation d’emploi de 6 % (OETH) et dotées d’une Mission Handicap dédiée.',
  featuredImage: {
    url: '/images/blog/blog-03-bilan-competences.jpg',
    alt: 'Candidat préparant sereinement son CV en France avec conseil sur la mention ou non du statut RQTH',
    caption: 'Visuel 1/2 : Vous choisissez librement à quel moment parler de votre RQTH — jamais par obligation, toujours selon l’entreprise visée.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Quand on obtient une Reconnaissance de la Qualité de Travailleur Handicapé (RQTH) — souvent pour un handicap invisible, une maladie chronique stabilisée ou à la suite d’une reconversion — la même question revient à chaque candidature : faut-il inscrire « RQTH » directement sur le CV, attendre l’entretien, ou n’en parler qu’après la signature si aucun aménagement n’est utile ?',
    background: 'Le sujet génère beaucoup de confusion parce que deux réalités coexistent en France : d’un côté, le Code du travail protège strictement la confidentialité de la santé des candidats ; de l’autre, les entreprises privées et publiques d’au moins 20 salariés sont soumises à l’Obligation d’Emploi des Travailleurs Handicapés (OETH) de 6 % et recherchent activement ces profils via des référents handicap ou des forums dédiés.',
    importanceNow: 'Connaître le cadre légal exact et adapter facilement vos deux versions de CV — une sobre avec mention neutre pour les grands groupes ou Missions Handicap, une autre centrée uniquement sur vos compétences métier — vous rend maître de votre stratégie sans stress.',
  },
  keyTakeaways: [
    'Aucune obligation légale : vous n’avez jamais à déclarer votre RQTH ni sur le CV, ni en entretien, ni même après l’embauche si vous n’avez pas besoin d’aménagement de poste.',
    'Ne donnez jamais de détails médicaux sur votre pathologie sur le CV : si vous choisissez d’en parler, seul l’intitulé administratif « Bénéficiaire de la RQTH » suffit.',
    'L’inscription sur le CV peut être un vrai plus face aux grandes entreprises, banques, collectivités, cabinets Cap Emploi et salons Handicafé ayant un quota OETH de 6 % à atteindre.',
    'Avec CVGratuit et la sauvegarde JSON locale, préparez vos deux variantes de CV en quelques secondes en toute confidentialité dans votre navigateur.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. La loi française oblige-t-elle à inscrire la RQTH sur son CV ou à la déclarer ?',
      subheading: 'Protection absolue de votre vie privée médicale (article L1132-1)',
      content: `Non, à aucun stade. Selon le Code du travail et les fiches officielles de Service-Public.fr et de l’Agefiph, la RQTH est un droit personnel que vous êtes libre d’utiliser ou de garder confidentiel. Un recruteur n’a d’ailleurs pas le droit de vous poser de questions sur votre état de santé ni sur la nature de votre handicap lors d’un entretien d’embauche.

La seule exception pratique concerne le cas où vous souhaitez bénéficier dès l’entretien ou la prise de poste d’un aménagement concret (matériel ergonomique, temps de pause adapté, accessibilité), ou faire valoir un recrutement via la voie dédiée de l’entreprise.`,
      callout: {
        type: 'stat',
        title: 'Quota de 6 % OETH dans les structures de 20 salariés et plus',
        text: 'En France, tout employeur public ou privé occupant au moins 20 salariés doit employer des bénéficiaires de l’obligation d’emploi à hauteur de 6 % de son effectif total, sous peine de contribution financière Agefiph/FIPHFP.',
        source: 'Service-Public.fr & Agefiph France',
      },
      bullets: [
        'Vie privée garantie : aucune mention médicale ou justification de pathologie ne doit apparaître sur un CV.',
        'La RQTH n’implique pas forcément une incapacité : plus de 80 % des handicaps sont invisibles.',
        'Le médecin du travail reste votre seul interlocuteur confidentiel concernant les adaptations médicales du poste.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Dans quels cas faut-il afficher ou omettre la mention RQTH sur votre CV ?',
      subheading: 'Tableau stratégique : adapter votre choix selon la taille et la culture de l’employeur',
      content: `Le choix le plus efficace consiste à adopter une stratégie à deux vitesses plutôt qu’une règle rigide. Utilisez le tableau ci-dessous pour décider selon chaque offre d’emploi, et préparez vos deux versions sans effort grâce aux fichiers JSON locaux de CVGratuit.`,
      comparisonTable: {
        caption: 'Stratégie de candidature selon le type d’employeur en France (2026)',
        headers: ['Type de candidature visée', 'Inscrire RQTH sur le CV ?', 'Formulation recommandée (neutre & pro)'],
        rows: [
          ['Grand groupe / Banque / Secteur public / Mission Handicap', 'Oui, conseillé en bas de l’en-tête ou en pied de rubrique', '« Bénéficiaire de la RQTH (aucun aménagement spécifique requis) » ou mention sobre « Statut RQTH »'],
          ['Salon emploi handicap, Cap Emploi, offre dédiée OETH', 'Oui, bien visible dès le haut ou l’accroche', '« Candidat bénéficiaire de la RQTH — Expertise [Métier] de 5 ans »'],
          ['Très petite entreprise (< 20 salariés) peu familiarisée RH', 'Facultatif : souvent préférable d’aborder d’abord vos compétences', 'Ne pas inscrire sur le CV ; en parler sereinement plus tard si aménagement utile'],
          ['Candidature si vous craignez un a priori sur un poste précis', 'Non (vos compétences parlent en premier)', 'Omettre du CV tout en conservant vos droits intacts'],
        ],
      },
      image: {
        url: '/images/blog/blog-04-cpf-session.jpg',
        alt: 'Préparation d’un dossier de candidature structuré sur mesure avec option de sauvegarde confidentielle locale',
        caption: 'Visuel 2/2 : Disposer de deux variantes sauvegardées localement sur votre ordinateur vous laisse maître de votre communication.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Si vous précisez « aucun aménagement spécifique requis » (lorsque c’est votre cas réel), vous rassurez aussitôt les petites structures craignant des travaux coûteux.',
        'Si un aménagement simple est nécessaire (ex. siège ergonomique ou logiciel de lecture), précisez plutôt à l’oral qu’il existe des aides financières Agefiph/FIPHFP pour l’employeur.',
        'Éditez votre CV en local dans votre navigateur sur CVGratuit : aucune donnée sensible n’est envoyée sur un serveur commercial.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment gérer les trous liés à une période de soin ou de reconversion sur le CV ?',
      subheading: 'Rester factuel sans exposer de dossier médical',
      content: `Si votre parcours comporte un arrêt long avant d’obtenir votre RQTH, ne mentionnez jamais les détails médicaux ni « arrêt maladie ». Utilisez une formule neutre orientée formation ou transition : « 2024 – 2025 | Bilan de compétences, transition professionnelle & remise à niveau [Outil] ». En entretien, recentrez rapidement votre discours sur votre stabilisation actuelle et votre pleine capacité à tenir les missions du poste visé.`,
      bullets: [
        'Valorisez votre reconversion éventuelle financée par le CPF, Transition Pro ou l’Agefiph.',
        'Faites relire votre CV à votre conseiller Cap Emploi ou France Travail pour vérifier l’alignement avec le métier cible.',
        'Exportez un PDF propre A4 en 1 clic sur CVGratuit sans création de compte.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Un employeur peut-il me reprocher de ne pas avoir dit que j’avais la RQTH lors de l’embauche ?',
      answer: 'Absolument pas. La loi protège le secret médical et vous laisse libre d’informer ou non votre employeur de votre statut RQTH à tout moment de votre contrat.',
    },
    {
      question: 'La mention « RQTH » aide-t-elle vraiment à décrocher plus d’entretiens dans les grandes entreprises ?',
      answer: 'Oui, dans de nombreux grands groupes, collectivités et ETI dotés d’une Mission Handicap ou d’un accord agréé, les candidatures RQTH font l’objet d’une attention active pour répondre au quota de 6 % — à condition bien sûr de correspondre aux compétences du poste.',
    },
    {
      question: 'Où placer la mention RQTH sur un CV si je décide de l’ajouter ?',
      answer: 'Placez-la discrètement sur une ligne d’en-tête à côté de votre ville et permis, ou à la fin du résumé d’accroche, sans en faire le titre principal de votre profil.',
    },
    {
      question: 'Mes données personnelles restent-elles confidentielles si j’édite mon CV sur CVGratuit ?',
      answer: 'Oui. CVGratuit fonctionne sans compte utilisateur : tout reste stocké uniquement dans la mémoire locale de votre navigateur et dans votre fichier JSON personnel.',
    },
  ],
  internalLinks: [
    {
      text: 'Créer deux versions de CV confidentielles en local sur CVGratuit (JSON)',
      targetView: 'editor',
      context: 'Préparez une variante avec mention RQTH et une variante standard sans upload serveur.',
    },
    {
      text: 'Sauvegarder et modifier son CV localement sans compte ni appli payante',
      targetView: 'blog',
      articleSlug: 'modifier-sauvegarder-cv-sans-compte-ni-application-payante-navigateur-2026',
      context: 'Comprendre la gestion multi-versions par petits fichiers JSON.',
    },
    {
      text: 'Justifier un trou sur son CV sans mentir ni exposer sa vie privée',
      targetView: 'blog',
      articleSlug: 'comment-justifier-un-trou-sur-son-cv-sans-mentir-exemples',
      context: 'Formules neutres pour les périodes de transition ou de santé.',
    },
  ],
  externalSources: [
    {
      title: 'Service-Public.fr — Reconnaissance de la qualité de travailleur handicapé (RQTH) et emploi',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Droits des bénéficiaires, absence d’obligation de déclaration et aides à l’adaptation.',
    },
    {
      title: 'Agefiph — Obligation d’emploi (OETH) et accompagnement des candidats RQTH en France',
      url: 'https://www.agefiph.fr/',
      authoritativeOrg: 'Agefiph France',
      citationContext: 'Fonctionnement des Missions Handicap et dispositifs d’aménagement pour les employeurs.',
    },
  ],
  conclusion: {
    summary: 'Inscrire la RQTH sur votre CV relève de votre seul choix : utilisez-la comme levier stratégique auprès des structures soumises au quota OETH de 6 %, tout en gardant vos données médicales strictement privées.',
    futureOutlook: 'Conservez vos deux versions prêtes localement en JSON pour adapter chaque candidature en trente secondes.',
    ctaText: 'Préparez votre CV en toute confidentialité locale dans votre navigateur.',
    ctaButton: 'Éditer mon CV en privé',
  },
  backlinkKit: makeWorkflowBacklinkKitD(
    'faut-il-mentionner-statut-rqth-sur-cv-avantages-obligations-france-2026',
    'Faut-il Mettre la RQTH sur Son CV en France ? Droits & Exemples (2026)',
    'faut il mettre rqth sur son cv en france droits et formulations adaptees',
    'Édition Confidentielle Locale JSON',
    'Question très sensible et récurrente sur r/france et r/conseilboulot : apporter une réponse claire, légale et rassurante.'
  ),
};

export const WORKFLOW_LONGTAIL_BATCH_D: BlogPost[] = [
  ARTICLE_WF_70_MOBILITE_INTERNE,
  ARTICLE_WF_71_AUTOENTREPRENEUR_VERS_CDI,
  ARTICLE_WF_72_JOB_ETE_SAISONNIER,
  ARTICLE_WF_73_FOURCHETTE_SALAIRE_BRUT_NET,
  ARTICLE_WF_74_RQTH_SUR_CV,
];
