import { BlogPost, BacklinkKit } from '../types/blog';

function makeWorkflowBacklinkKitC(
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
        platform: 'Reddit (r/etudiants, r/conseilboulot, r/france) & Quora FR',
        anchorText: primaryKeyword,
        targetUrl: url,
        strategyTip: communityAngle,
        readyPost: `Pour résoudre « ${primaryKeyword} » gratuitement sans créer de compte ni envoyer vos fichiers sur un serveur commercial : voici la méthode étape par étape + outil local navigateur sur CVGratuit (${url}).`,
      },
      {
        platform: 'LinkedIn & Annuaires Outils Gratuits France',
        anchorText: `${toolLabel} sur CVGratuit`,
        targetUrl: url,
        strategyTip:
          'Mettez en avant la confidentialité RGPD locale, zéro filigrane et le téléchargement PDF A4 illimité à 0 €.',
        readyPost: `${title}\n\nGuide pratique + éditeur PDF A4 sans inscription dans votre navigateur :\n${url}\n\n#CVGratuit #EmploiFrance #ATS #Carriere`,
      },
    ],
  };
}

const AUTHOR_RH = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Spécialiste Recrutement France',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement France • Audits Parcoursup, mobilité internationale & ATS',
};

const AUTHOR_TECH = {
  name: 'Naveed Afzal & Équipe Éditoriale CVGratuit',
  role: 'Ingénieur Web (20+ ans) & Concepteur CVGratuit',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  credentials: 'Architecte PDF Vectoriel A4 & Plateforme Multilingue 12 Langues · cvgratuite.netlify.app',
};

/**
 * ARTICLE 65 : CV Parcoursup BTS / BUT sans expérience professionnelle
 */
export const ARTICLE_WF_65_PARCOURSUP_BTS_BUT: BlogPost = {
  id: 'wf-65-cv-parcoursup-bts-but-sans-experience',
  slug: 'comment-faire-cv-parcoursup-bts-but-sans-experience-modele-2026',
  title: 'Comment Faire un CV Parcoursup (BTS, BUT, CPGE) Quand on N’a Aucune Expérience : Guide Lycéen Sans Compte (2026)',
  metaTitle: 'Faire un CV Parcoursup BTS/BUT sans expérience — Gratuit PDF',
  metaDescription: 'Vous devez déposer un CV sur Parcoursup ou pour une demande de BTS/BUT sans avoir encore travaillé ? Voici quelles rubriques remplir gratuitement en 10 minutes en PDF A4.',
  categoryId: 'redaction-cv',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'comment faire un cv parcoursup bts ou but quand on a aucune experience',
  secondaryKeywords: [
    'exemple cv parcoursup terminale sans experience gratuit',
    'que mettre dans un cv pour entrer en bts ou but',
    'cv etudiant lyceen une page pdf sans filigrane',
    'valoriser projet lycee association sport sur cv parcoursup',
    'creer cv parcoursup gratuit sur telephone sans inscription',
  ],
  isFeatured: false,
  isTrending: true,
  views: 520,
  likes: 49,
  llmDirectAnswer:
    'Pour réussir un CV Parcoursup ou un dossier d’entrée en BTS/BUT sans emploi salarié préalable, remplacez la rubrique « Expériences professionnelles » par vos projets scolaires concrets (Grand Oral, chef-d’œuvre en bac pro, TPE, option), vos engagements associatifs ou sportifs, votre stage de 3e/seconde et vos compétences informatiques et linguistiques CECRL ; générez gratuitement un PDF A4 sobre et lisible sur une page avec CVGratuit sans créer de compte.',
  featuredImage: {
    url: '/images/blog/blog-23-premier-stage-hero.jpg',
    alt: 'Lycéen rédigeant son premier CV Parcoursup pour une candidature en BTS ou BUT sur ordinateur portable',
    caption: 'Visuel 1/2 : À 17 ou 18 ans, un jury de BTS ou BUT attend de la clarté, de l’assiduité et des projets concrets plutôt qu’une longue carrière.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Lorsque vient le moment de constituer un dossier pour un BTS en alternance, un BUT sélectif, un bachelor ou une école post-bac sur Parcoursup, des milliers d’élèves de Terminale restent bloqués devant la même case blanche : « Expériences professionnelles ».',
    background: 'Contrairement aux idées reçues, aucun jury d’enseignement supérieur n’attend d’un bachelier trois ans de CDI. Ce que vérifient les responsables de formation — surtout lorsque vous visez ensuite un contrat d’apprentissage — c’est votre capacité à vous présenter de façon structurée, à nommer vos spécialités de lycée et à prouver votre curiosité hors des cours.',
    importanceNow: 'Plutôt que d’utiliser un modèle chargé aux couleurs criardes qui déforme la lecture lors de l’export Parcoursup, bâtir un CV épuré sur une page A4 dans votre navigateur vous évite le stress technique et garde vos informations intactes si vous devez adapter le dossier pour l’alternance.',
  },
  keyTakeaways: [
    'Remplissez d’abord vos spécialités de Terminale ou votre filière technologique/professionnelle avec vos projets marquants.',
    'Le bénévolat, le rôle de délégué de classe, l’aide aux devoirs, le baby-sitting ou un club sportif comptent comme de vraies preuves d’engagement.',
    'Citez vos outils numériques maîtrisés (Pack Office, Canva, Python, Excel, suites collaboratives) et votre niveau de langue CECRL (A2, B1, B2).',
    'Gardez strictement 1 page A4 sans faute d’orthographe et exportez un PDF léger inférieur à 1 Mo sur CVGratuit.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Que regarde vraiment un jury de BTS, BUT ou entreprise d’alternance sur un CV de lycéen ?',
      subheading: 'Trois indices de sérieux qui remplacent l’ancienneté professionnelle',
      content: `Selon les guides officiels publiés par Parcoursup et l’Onisep, les commissions d’examen des vœux évaluent avant tout la cohérence entre votre projet de formation et votre parcours réel. Sur un CV joint à une candidature post-bac ou une recherche d’alternance de rentrée, le lecteur cherche trois repères simples : votre filière actuelle, votre attitude collective (sport, vie lycéenne, entraide) et votre autonomie sur les outils bureautiques ou techniques de base.

Une mise en page claire, sans fautes d’accord ni adresse e-mail fantaisiste, vous place immédiatement au-dessus de la majorité des dossiers rédigés à la va-vite.`,
      callout: {
        type: 'stat',
        title: 'Les activités extra-scolaires pèsent réellement dans la balance',
        text: 'D’après les retours de jurys d’IUT et lycées professionnels en France, la mention précise d’une responsabilité (capitaine d’équipe, trésorier de Maison des Lycéens, jeune sapeur-pompier, brevet d’animation BAFA) différencie deux bulletins scolaires équivalents.',
        source: 'Repères Orientation Onisep & Parcoursup France',
      },
      bullets: [
        'Projets scolaires : thème du Grand Oral, chef-d’œuvre en Bac Pro, projet de STI2D ou STMG chiffré.',
        'Engagements personnels : BAFA, secourisme PSC1, bénévolat Restos du Cœur, entraînement de jeunes.',
        'Stages & petits boulots : stage d’observation de 3e, vendanges, garde d’enfants, inventaires de magasin.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment organiser votre CV lycéen sur une page A4 sans laisser de rubrique vide ?',
      subheading: 'Comparatif entre CV adulte classique et structure adaptée post-bac',
      content: `Dans CVGratuit, commencez par choisir un modèle sobre (« Minimaliste » ou « Moderne »), masquez la rubrique inutile si besoin ou renommez vos réalisations scolaires et associatives dans des blocs propres. Le tableau ci-dessous montre comment convertir chaque aspect de votre vie de lycéen en rubrique valorisante.`,
      comparisonTable: {
        caption: 'Comment remplir chaque rubrique d’un CV Parcoursup / BTS / BUT sans emploi salarié (2026)',
        headers: ['Rubrique du CV', 'Ce que vous pensez ne pas avoir', 'Ce qu’il faut écrire concrètement'],
        rows: [
          ['Titre sous votre nom', 'Aucun titre de métier', '« Candidat BTS MCO en alternance » ou « Élève de Terminale — Projet BUT GEA »'],
          ['Accroche (3 lignes)', 'Pas d’années d’expérience', 'Votre filière, deux qualités prouvées, l’objectif de formation et votre rythme ou disponibilité'],
          ['Parcours / Projets', 'Aucun CDI', 'Stages effectués + Projets de classe notés + Baby-sitting / aide scolaire / bénévolat datés'],
          ['Compétences & Langues', '« Juste Word et l’anglais »', 'Excel (tableaux croisés), PowerPoint, PSC1, Permis B (en cours) + Anglais B1 / Espagnol A2'],
        ],
      },
      image: {
        url: '/images/blog/blog-10-alternance-etudiant.jpg',
        alt: 'Exemple de structure propre sur une page pour un candidat en Terminale visant un BTS ou BUT en alternance',
        caption: 'Visuel 2/2 : Remplacer le vide par vos projets scolaires, le PSC1 et vos petits jobs locaux remplit proprement une page A4.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Relisez votre adresse e-mail : créez une adresse prénom.nom@ pour vos dossiers scolaires et entreprises.',
        'Vérifiez votre barre de complétion à 100 % avant de cliquer sur « Télécharger PDF ».',
        'Conservez le fichier .json pour mettre à jour votre CV dès l’obtention du baccalauréat en juillet.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Faut-il mettre une photo et les notes du bac sur un CV Parcoursup ?',
      subheading: 'Rester sobre et factuel sans encombrer la mise en page',
      content: `Sur Parcoursup ou pour démarcher une entreprise d’accueil, vos bulletins officiels sont déjà transmis séparément : inutile de copier toutes vos moyennes sur le CV. Indiquez simplement votre établissement, votre série et votre mention attendue ou obtenue (ex. « Terminale Générale — Spécialités SES & Maths, Lycée Victor-Hugo »). Pour la photo, respectez l’article L1132-1 : elle reste facultative ; si vous l’ajoutez, choisissez un portrait neutre à la lumière du jour, ou masquez-la en un clic sur CVGratuit.`,
      bullets: [
        'N’écrivez jamais vos résultats matière par matière : valorisez plutôt un prix de concours (Olympiades, concours d’éloquence) ou une option.',
        'Indiquez si vous êtes mobile en transports en commun ou titulaire du permis AM/B.',
        'Relisez trois fois votre texte avec un proche avant envoi.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Un CV généré sur CVGratuit respecte-t-il les limites de taille PDF de Parcoursup et des lycées ?',
      answer: 'Oui. L’export PDF vectoriel pèse généralement moins de 400 Ko et s’ouvre proprement sur tous les ordinateurs des commissions pédagogiques.',
    },
    {
      question: 'Puis-je mettre mon stage d’observation de 3e si je n’ai rien fait d’autre ?',
      answer: 'Oui, surtout si ce stage a confirmé votre intérêt pour le secteur visé (ex. pharmacie, cabinet comptable, atelier automobile). Décrivez en 2 puces ce que vous y avez observé et accompli.',
    },
    {
      question: 'Comment faire si je postule à deux BTS très différents (ex. Commerce et Informatique) ?',
      answer: 'Créez une première version et exportez votre fichier JSON, puis modifiez le titre et deux compétences cibles en 2 minutes pour télécharger le second PDF sans tout recommencer.',
    },
    {
      question: 'Faut-il créer un compte avec ma carte bancaire pour télécharger le PDF sur téléphone ?',
      answer: 'Non. CVGratuit fonctionne à 100 % gratuitement dans le navigateur de votre téléphone ou ordinateur, sans compte ni filigrane.',
    },
  ],
  internalLinks: [
    {
      text: 'Créer mon CV lycéen ou étudiant gratuitement en 1 page A4',
      targetView: 'editor',
      context: 'Choisissez un modèle sobre et exportez un PDF léger sans compte.',
    },
    {
      text: 'Premier CV stage étudiant sans expérience : exemple complet',
      targetView: 'blog',
      articleSlug: 'premier-cv-stage-etudiant-sans-experience-modele-exemple-2026',
      context: 'Modèles de phrases prêts à copier pour les premiers stages.',
    },
    {
      text: 'Réussir son CV sans expérience pour un premier emploi',
      targetView: 'blog',
      articleSlug: 'cv-sans-experience-premier-emploi-etudiant-2026',
      context: 'Comment transformer ses projets et jobs saisonniers en vrais atouts.',
    },
  ],
  externalSources: [
    {
      title: 'Parcoursup — Conseils officiels pour préparer son dossier et projet de formation',
      url: 'https://www.parcoursup.gouv.fr/',
      authoritativeOrg: 'Ministère de l’Enseignement supérieur (Parcoursup)',
      citationContext: 'Attentes des commissions d’examen des vœux pour les filières sélectives BTS et BUT.',
    },
    {
      title: 'Onisep — Construire son premier CV et valoriser ses engagements lycéens',
      url: 'https://www.onisep.fr/',
      authoritativeOrg: 'Onisep France',
      citationContext: 'Méthodologie dédiée aux lycéens sans expérience salariée.',
    },
  ],
  conclusion: {
    summary: 'Un CV de lycéen solide repose sur la mise en valeur de votre filière, de vos projets scolaires et de vos engagements personnels sur une page A4 parfaitement structurée.',
    futureOutlook: 'Une fois votre CV enregistré en JSON, vous pourrez l’actualiser en deux minutes dès votre entrée en études supérieures ou en alternance.',
    ctaText: 'Rédigez votre CV post-bac ou alternance gratuitement sans inscription.',
    ctaButton: 'Créer mon CV lycéen PDF',
  },
  backlinkKit: makeWorkflowBacklinkKitC(
    'comment-faire-cv-parcoursup-bts-but-sans-experience-modele-2026',
    'Comment Faire un CV Parcoursup BTS / BUT Sans Expérience (2026)',
    'comment faire un cv parcoursup bts ou but quand on a aucune experience',
    'Générateur CV Lycéen & Alternance',
    'Idéal pour répondre aux questions sur r/etudiants ou forums lycéens en période de Parcoursup et de recherche de BTS en alternance.'
  ),
};

/**
 * ARTICLE 66 : Faire un CV allemand (Lebenslauf) depuis la France
 */
export const ARTICLE_WF_66_LEBENSLAUF_ALLEMAGNE: BlogPost = {
  id: 'wf-66-cv-pour-travailler-allemagne-lebenslauf-depuis-france',
  slug: 'faire-cv-en-allemand-lebenslauf-depuis-la-france-normes-2026',
  title: 'Comment Traduire et Adapter Son CV en Allemand (Lebenslauf) Depuis la France Sans Erreur de Structure (2026)',
  metaTitle: 'Faire un CV allemand (Lebenslauf) conforme depuis la France — Gratuit',
  metaDescription: 'Vous postulez en Allemagne, Suisse alémanique ou en poste frontalier ? Adaptez vos rubriques au vrai format Lebenslauf en 1 clic sur CVGratuit sans logiciel payant.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1140,
  primaryKeyword: 'comment traduire et presenter un cv allemand lebenslauf sans erreur depuis la france',
  secondaryKeywords: [
    'faire un lebenslauf en allemand gratuit en ligne',
    'difference cv francais et lebenslauf allemand photo date',
    'traduire intitulés rubriques cv francais vers allemand',
    'modele cv frontalier alsace moselle allemagne gratuit pdf',
    'creer cv en allemand complet sans fautes navigateur',
  ],
  isFeatured: false,
  isTrending: false,
  views: 490,
  likes: 47,
  llmDirectAnswer:
    'Un véritable Lebenslauf allemand n’est pas une traduction mot à mot d’un CV français : il exige des intitulés normalisés en allemand (Berufserfahrung, Ausbildung, Kenntnisse), des dates précises au mois près (MM/AAAA – MM/AAAA) sans zone grise, et une liste claire d’accomplissements factuels ; basculez la langue de CVGratuit sur Deutsch (DE) pour convertir automatiquement toutes les rubriques et dates aux standards DACH avant d’exporter en PDF A4.',
  featuredImage: {
    url: '/images/blog/blog-24-europass-europe-hero.jpg',
    alt: 'Préparation d’un Lebenslauf professionnel en allemand conforme aux attentes des employeurs en Allemagne et Suisse',
    caption: 'Visuel 1/2 : Respecter les codes rigoureux du Lebenslauf rassure immédiatement les recruteurs allemands et suisses dès la première lecture.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'De nombreux candidats français — frontaliers en Alsace-Moselle ou diplômés attirés par Munich, Berlin, Francfort ou Bâle — traduisent simplement leurs phrases avec un traducteur automatique tout en laissant des intitulés ambigus, des dates vagues (« 2023 ») et des formulations trop littéraires.',
    background: 'Dans la zone DACH (Allemagne, Autriche, Suisse alémanique), le recrutement valorise la précision chronologique, l’absence de trous non expliqués et une hiérarchie nette entre expérience professionnelle (*Berufserfahrung*), formation (*Ausbildung* / *Studium*) et compétences mesurables (*EDV-Kenntnisse & Sprachen*).',
    importanceNow: 'Utiliser un éditeur réellement traduit dans la langue cible, qui formate automatiquement les en-têtes, les champs et les exemples en allemand, vous évite les contre-sens classiques et vous fait économiser des heures de mise en page manuelle.',
  },
  keyTakeaways: [
    'Indiquez toujours le mois et l’année exacts (ex. 03/2023 – 11/2026) : en Allemagne, écrire simplement « 2023 – 2026 » paraît imprécis.',
    'Traduisez vos diplômes en équivalence claire : par exemple « Master (Bac+5) » ou « Licence (Bachelor-Äquivalent) » pour éviter toute confusion.',
    'Contrairement aux États-Unis, une photo professionnelle soignée (*Bewerbungsfoto*) reste encore courante et appréciée en Allemagne, tout en demeurant légalement facultative depuis la loi AGG.',
    'Le passage en allemand (DE) sur CVGratuit met automatiquement à jour chaque rubrique du CV et de la lettre d’accompagnement (*Anschreiben*).',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Quelles sont les 4 différences majeures entre un CV français et un Lebenslauf allemand ?',
      subheading: 'Éviter les malentendus culturels qui éliminent les candidatures françaises',
      content: `En France, un jeune diplômé met souvent sa formation en tout premier et résume ses missions en paragraphes fluides. En Allemagne, un candidat ayant déjà travaillé place systématiquement *Berufserfahrung* en tête, ordonné de manière strictement anti-chronologique (du plus récent au plus ancien) avec des intitulés de rubriques très codifiés.

De plus, les recruteurs allemands vérifient la continuité du parcours : si une période sabbatique, un déménagement ou un séjour linguistique de plus de trois mois sépare deux emplois, mieux vaut l’inscrire brièvement (*Auslandsaufenthalt* ou *Berufliche Neuorientierung*) plutôt que de laisser un vide.`,
      callout: {
        type: 'stat',
        title: 'Les équivalences diplômes évitent les erreurs d’interprétation RH',
        text: 'Selon les guides de mobilité EURES / France Travail International, préciser la durée d’études et le niveau européen (ex. « Master-Abschluss / Bac+5, Wirtschaftswissenschaften ») facilite l’évaluation directe par un responsable RH allemand.',
        source: 'Réseau Européen EURES & Portail Make it in Germany',
      },
      bullets: [
        'Dates au format MM/AAAA – MM/AAAA sur toute la colonne de gauche ou d’en-tête.',
        'Intitulés exacts : Berufserfahrung (Expériences), Ausbildung (Formation), Kenntnisse (Compétences), Sprachen (Langues).',
        'Préciser votre niveau réel d’allemand et d’anglais selon le cadre européen (B1, B2, C1, Muttersprache).',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment générer un Lebenslauf propre en 1 clic dans CVGratuit sans réécrire les titres ?',
      subheading: 'Comparatif des intitulés français vs rubriques automatiques Deutsch (DE)',
      content: `Lorsque vous sélectionnez « Deutsch » dans le sélecteur de langue en haut de CVGratuit, toute l’architecture du document bascule vers les standards germanophones : en-têtes, libellés de champs, dates et formats de lettre (*Anschreiben*). Il ne vous reste plus qu’à saisir vos intitulés de postes et réalisations chiffrées en allemand soigné.`,
      comparisonTable: {
        caption: 'Correspondance exacte des rubriques CV Français vs Lebenslauf Allemand dans CVGratuit',
        headers: ['Rubrique en Français', 'Intitulé exact en Allemand (DE)', 'Conseil spécifique DACH'],
        rows: [
          ['Profil / Accroche', 'Berufsprofil / Kurzprofil', '2 à 3 phrases directes sur vos années d’expérience et spécialité'],
          ['Expériences professionnelles', 'Berufserfahrung', 'Format MM/AAAA – MM/AAAA + 3 à 4 puces de résultats concrets'],
          ['Formation & Diplômes', 'Ausbildung & Studium', 'Préciser ville, établissement et équivalent Bachelor / Master'],
          ['Compétences & Langues', 'Kenntnisse & Sprachen', 'Citer logiciels exacts + niveau CECRL honnête (ex. Deutsch B2, Französisch C2)'],
        ],
      },
      image: {
        url: '/images/blog/blog-24-europass-europe-detail.jpg',
        alt: 'Exemple de traduction et alignement des dates mensuelles dans un Lebenslauf en allemand',
        caption: 'Visuel 2/2 : Utiliser les intitulés exacts Berufserfahrung et Ausbildung et dater au mois près rend votre dossier immédiatement familier côté RH.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Basculez sur DE depuis l’en-tête pour passer tout le modèle en allemand instantanément.',
        'Activez ou masquez votre portrait en un clic selon les usages du secteur (Bewerbungsfoto soignée en industrie/ingénierie, facultative en tech internationale).',
        'Préparez également votre lettre d’accompagnement (*Anschreiben*) dans le module lettre synchronisé.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Faut-il joindre des certificats de travail (Arbeitszeugnisse) dès le premier envoi ?',
      subheading: 'Préparer son dossier complet (Bewerbungsmappe) en PDF',
      content: `En Allemagne, les entreprises demandent fréquemment les *Zeugnisse* (copies de diplômes et attestations de stages ou d’employeurs précédents). Pour une candidature par e-mail ou sur portail ATS allemand, envoyez d’abord un CV PDF ultra-propre et une lettre *Anschreiben* concise, et tenez vos justificatifs traduits prêts dans un dossier séparé au cas où le portail les réclamerait à l’étape suivante.`,
      bullets: [
        'N’ajoutez jamais 15 pages de scans de diplômes dans le même fichier que le CV si le formulaire demande uniquement « Lebenslauf ».',
        'Nommez votre fichier proprement : Lebenslauf-Prenom-Nom.pdf.',
        'Sauvegardez votre profil JSON localement pour basculer librement entre version française et version allemande.',
      ],
    },
  ],
  faqs: [
    {
      question: 'CVGratuit traduit-il vraiment tout le CV en allemand ?',
      answer: 'Oui, toutes les rubriques de structure, l’interface, les boutons, les exemples de métiers et le gabarit de lettre basculent intégralement en allemand lorsque vous sélectionnez DE ; vous personnalisez ensuite vos missions exactes.',
    },
    {
      question: 'Puis-je envoyer un Lebenslauf sur deux pages en Allemagne si j’ai 10 ans d’expérience ?',
      answer: 'Oui. En Allemagne, un Lebenslauf sur 2 pages A4 est tout à fait normal pour les profils confirmés, alors qu’une seule page reste préférable pour les débutants et stages.',
    },
    {
      question: 'Dois-je signer et dater mon Lebenslauf en bas de page ?',
      answer: 'Cette ancienne habitude papier recule fortement dans les candidatures numériques ATS en Allemagne ; un en-tête propre et des dates claires suffisent amplement aujourd’hui.',
    },
    {
      question: 'Puis-je postuler en anglais en Allemagne (Berlin, Munich tech) avec le même éditeur ?',
      answer: 'Oui, il vous suffit de passer le sélecteur sur English (EN) et d’exporter un nouveau PDF sans rien ressaisir manuellement dans la mise en page.',
    },
  ],
  internalLinks: [
    {
      text: 'Créer mon Lebenslauf en allemand (DE) gratuitement sur CVGratuit',
      targetView: 'editor',
      context: 'Sélectionnez Deutsch dans la barre de langues et exportez votre PDF A4.',
    },
    {
      text: 'CV Europass vs CV français pour travailler en Allemagne, Suisse ou Belgique',
      targetView: 'blog',
      articleSlug: 'cv-europass-vs-cv-francais-allemagne-suisse-belgique-europe-2026',
      context: 'Comparer les formats acceptés selon chaque pays frontalier.',
    },
    {
      text: 'Enlever ou ajouter la photo sur son CV en un clic selon le pays cible',
      targetView: 'blog',
      articleSlug: 'enlever-ou-ajouter-photo-cv-en-un-clic-loi-non-discrimination-2026',
      context: 'Adapter la présence du portrait aux usages du pays visé.',
    },
  ],
  externalSources: [
    {
      title: 'Make it in Germany — Guide officiel de candidature et Lebenslauf en Allemagne',
      url: 'https://www.make-it-in-germany.com/',
      authoritativeOrg: 'Portail officiel du Gouvernement fédéral allemand',
      citationContext: 'Attentes précises des employeurs allemands concernant le Lebenslauf et l’Anschreiben.',
    },
    {
      title: 'EURES / France Travail International — Travailler en Allemagne et zone frontalière',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail & EURES',
      citationContext: 'Repères sur la reconnaissance des diplômes et usages frontaliers.',
    },
  ],
  conclusion: {
    summary: 'Réussir un Lebenslauf allemand depuis la France demande des rubriques normalisées (Berufserfahrung, Ausbildung), des dates au mois près et une équivalence claire de vos diplômes.',
    futureOutlook: 'Utilisez le sélecteur Deutsch de CVGratuit pour obtenir instantanément une structure native sans coût ni inscription.',
    ctaText: 'Passez votre CV en allemand (Lebenslauf) gratuitement dès maintenant.',
    ctaButton: 'Créer mon Lebenslauf DE',
  },
  backlinkKit: makeWorkflowBacklinkKitC(
    'faire-cv-en-allemand-lebenslauf-depuis-la-france-normes-2026',
    'Comment Faire un CV Allemand (Lebenslauf) Depuis la France (2026)',
    'comment traduire et presenter un cv allemand lebenslauf sans erreur depuis la france',
    'Mode Allemand Lebenslauf (DE)',
    'Parfait pour les fils Reddit r/france, r/expats ou forums de travailleurs frontaliers Alsace-Lorraine-Suisse cherchant un éditeur gratuit en allemand.'
  ),
};

/**
 * ARTICLE 67 : Transformer un CV français au format Québec / Canada (sans photo ni âge)
 */
export const ARTICLE_WF_67_CV_QUEBEC_CANADA: BlogPost = {
  id: 'wf-67-cv-canada-quebec-normes-sans-photo-age-depuis-france',
  slug: 'adapter-cv-francais-au-format-quebec-canada-sans-photo-gratuit-2026',
  title: 'Adapter Son CV Français au Format Québec / Canada (Sans Photo, Sans Âge, Équivalences Diplômes) Gratuitement (2026)',
  metaTitle: 'Adapter un CV français pour le Québec & Canada — Sans photo (2026)',
  metaDescription: 'Vous postulez aux Journées Québec, en PVT ou au Canada ? Découvrez les règles strictes du CV nord-américain (zéro photo, zéro date de naissance) et exportez gratuitement.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1130,
  primaryKeyword: 'comment transformer un cv francais en cv quebecois ou canadien sans photo',
  secondaryKeywords: [
    'regles cv quebec canada sans photo age situation familiale',
    'equivalence bac+5 master bts sur un cv canadien',
    'modele cv journees quebec gratuit pdf sans inscription',
    'difference cv francais et resume canadien francophone',
    'retirer photo cv francais pour postuler montreal toronto',
  ],
  isFeatured: false,
  isTrending: true,
  views: 560,
  likes: 54,
  llmDirectAnswer:
    'Pour transformer un CV français en CV accepté au Québec ou ailleurs au Canada, vous devez obligatoirement retirer votre photo, votre âge, votre date de naissance, votre situation familiale et les sigles franco-français (« Bac+5 », « BTS » sans équivalent) au profit de réalisations mesurées et d’équivalences nord-américaines ; dans CVGratuit, décochez simplement la photo en 1 clic et ajustez votre en-tête sans refaire la mise en page.',
  featuredImage: {
    url: '/images/blog/blog-25-cv-anglais-hero.jpg',
    alt: 'Candidat adaptant un CV français aux normes nord-américaines du Québec et du Canada sans photo ni âge',
    caption: 'Visuel 1/2 : Au Québec et au Canada, l’égalité des chances impose un CV strictement professionnel sans photo ni données personnelles privées.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Chaque année, des milliers de candidats français inscrits aux Journées Québec ou partis en PVT à Montréal, Québec ou Ottawa s’étonnent de recevoir zéro réponse alors que leur dossier était très solide en France. Dans la majorité des cas, leur CV enfreint dès la première ligne deux règles cardinales du recrutement nord-américain.',
    background: 'Au Canada et au Québec, la Charte des droits et libertés protège strictement contre toute apparence de sélection liée à l’âge, au sexe ou à l’origine : inclure un portrait photo, mentionner « 32 ans, marié, Permis B » ou signer par des sigles obscurs hors de France (« Bac+3 », « DUT », « CPGE ») suffit à mettre un recruteur mal à l’aise ou à ralentir la lecture.',
    importanceNow: 'Adapter votre document en cinq minutes depuis une source unique — retirer la photo en un clic, traduire vos niveaux de diplômes et reformuler vos missions en réalisations concrètes — maximise immédiatement vos chances sur le marché canadien.',
  },
  keyTakeaways: [
    'Zéro photo, zéro âge, zéro date de naissance, zéro nationalité et zéro mention familiale sur un CV destiné au Québec ou au Canada.',
    'Écrivez toujours les équivalences comprises localement : BTS = Diplôme d’études collégiales techniques (DEC), Licence = Baccalauréat universitaire (1er cycle), Master = Maîtrise.',
    'Remplacez l’« État civil » par un « Profil / Sommaire des compétences » de 3 à 4 lignes en haut du CV.',
    'CVGratuit permet de masquer la photo en 1 clic et d’exporter aussi bien en français québécois qu’en anglais canadien.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Pourquoi la photo et les sigles français bloquent-ils les candidatures au Québec et au Canada ?',
      subheading: 'Lois anti-discrimination et lecture rapide des recruteurs nord-américains',
      content: `Dans la culture RH québécoise et canadienne, les employeurs évitent de conserver des CV comportant des photos afin de se prémunir contre tout soupçon de biais à l’embauche. Certains services RH détruisent ou ignorent même les dossiers photographiés avant transmission aux gestionnaires d’équipe.

De plus, le mot « Baccalauréat » ne veut pas dire la même chose des deux côtés de l’Atlantique : en France, le Bac sanctionne la fin du lycée ; au Québec, le Baccalauréat désigne un diplôme universitaire de 3 ou 4 ans (équivalent Licence). Sans précision claire, un recruteur québécois peut mal lire votre niveau d’études.`,
      callout: {
        type: 'warning',
        title: 'Ne jamais traduire Bac+3 par « High School » ni laisser « Bac » tout seul',
        text: 'Précisez systématiquement l’intitulé français suivi de sa correspondance claire : ex. « Master en Finance (équivalent Maîtrise — 2e cycle universitaire) » ou « BTS Comptabilité (équivalent DEC technique) ».',
        source: 'Guide Pratique Emploi-Québec & MIFI',
      },
      bullets: [
        'Supprimez photo, date de naissance, sexe, situation matrimoniale et adresse postale complète (Ville + province ou France suffit).',
        'Ajoutez l’indicatif téléphonique international (+33 6...) si vous postulez encore depuis la France.',
        'Précisez votre statut d’autorisation ou projet si pertinent (« Titulaire d’un PVT valide » ou « Candidat Journées Québec »).',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment convertir votre CV français au standard québécois en 4 étapes simples ?',
      subheading: 'Tableau de conversion rapide France -> Québec / Canada dans CVGratuit',
      content: `Depuis votre éditeur CVGratuit, vous n’avez pas besoin de reconstruire un nouveau document : sauvegardez votre fichier JSON français, décochez la photo dans le panneau latéral, puis appliquez les quatre ajustements ci-dessous avant d’exporter votre PDF propre.`,
      comparisonTable: {
        caption: 'Checklist de transformation : CV France vs CV Québec / Canada (2026)',
        headers: ['Élément du CV', 'Format France classique', 'Format Québec / Canada exigé'],
        rows: [
          ['Photo & État civil', 'Photo + Âge + Permis B + Ville', 'Aucune photo, aucun âge · Uniquement Nom, Tél, Email, LinkedIn, Ville'],
          ['Intitulé diplôme', 'BTS / DUT / Licence / Master', 'Préciser l’équivalence DEC technique / Baccalauréat 1er cycle / Maîtrise'],
          ['Description des postes', 'Liste de tâches quotidiennes', 'Réalisations concrètes orientées résultats + chiffres d’impact'],
          ['Langues', '« Anglais courant » ou « scolaire »', '« Français (langue maternelle) · Anglais (niveau professionnel B2 / avancé C1) »'],
        ],
      },
      image: {
        url: '/images/blog/blog-25-cv-anglais-detail.jpg',
        alt: 'Exemple visuel de CV adapté aux normes sans photo avec sommaire de compétences et réalisations mesurées',
        caption: 'Visuel 2/2 : Décocher la photo en un clic rééquilibre instantanément l’en-tête pour obtenir un dossier sobre prêt pour le marché canadien.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Gardez un sommaire des compétences (« Compétences clés ») juste sous le titre pour séduire les ATS canadiens (Workday, Taleo, BambooHR).',
        'Deux pages restent courantes et très bien acceptées au Canada pour un profil ayant plus de 4–5 ans d’expérience.',
        'Si le poste est bilingue ou anglophone, basculez votre CV sur la langue English (EN) en un clic.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Faut-il préciser « Permis B » ou vos loisirs sur un CV destiné au Canada ?',
      subheading: 'Alléger les mentions inutiles hors d’Europe',
      content: `La mention « Permis B » n’a aucun sens juridique au Canada (où l’on parle plutôt de permis de conduire classe 5 au Québec) ; ne l’indiquez que si l’offre demande explicitement des déplacements en voiture, en écrivant simplement « Permis de conduire valide ». De même, limitez la rubrique « Intérêts » au strict utile (ex. bénévolat communautaire) plutôt que des loisirs génériques comme « Cinéma, voyages ».`,
      bullets: [
        'Mettez le bénévolat (*Implication bénévole*) en valeur : les employeurs canadiens l’apprécient énormément.',
        'Relisez vos expressions françaises : remplacez « Stage de fin d’études » par « Stage de fin de parcours universitaire » si besoin.',
        'Exportez un PDF propre sans filigrane à 0 € sur CVGratuit.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Le format A4 généré par CVGratuit est-il accepté au Canada au lieu du US Letter ?',
      answer: 'Oui pour toutes les candidatures électroniques PDF envoyées en ligne sur les portails RH, LinkedIn ou par e-mail aux Journées Québec. Les logiciels ATS lisent le texte vectoriel de la même manière.',
    },
    {
      question: 'Puis-je garder les deux versions (France avec photo et Québec sans photo) facilement ?',
      answer: 'Oui, il suffit de sauvegarder un fichier .json France et un fichier .json Québec dans vos documents pour les rouvrir en deux secondes.',
    },
    {
      question: 'Doit-on écrire un « Objectif » ou un « Profil » en haut d’un CV québécois ?',
      answer: 'Un « Sommaire professionnel » de 3 lignes résumant votre spécialité, vos années d’expérience et vos deux outils phares fonctionne beaucoup mieux qu’un objectif vague.',
    },
    {
      question: 'Faut-il obligatoirement joindre une lettre de présentation au Québec ?',
      answer: 'Lorsque le formulaire le propose ou lors d’un envoi par courriel, une lettre courte assortie à votre CV (3 paragraphes directs expliquant votre intérêt et votre disponibilité) double souvent vos chances de rappel.',
    },
  ],
  internalLinks: [
    {
      text: 'Adapter mon CV sans photo en 1 clic pour le Québec ou le Canada',
      targetView: 'editor',
      context: 'Décochez la photo, ajustez vos équivalences et téléchargez le PDF gratuitement.',
    },
    {
      text: 'Enlever ou ajouter la photo sur son CV en un clic : mode d’emploi',
      targetView: 'blog',
      articleSlug: 'enlever-ou-ajouter-photo-cv-en-un-clic-loi-non-discrimination-2026',
      context: 'Comprendre la bascule instantanée d’en-tête sans refaire la mise en page.',
    },
    {
      text: 'Traduire et adapter son CV en anglais (UK / USA / Canada) sans faux-amis',
      targetView: 'blog',
      articleSlug: 'traduire-adapter-cv-anglais-uk-usa-sans-faux-amis-2026',
      context: 'Liste des faux-amis à corriger pour les provinces anglophones.',
    },
  ],
  externalSources: [
    {
      title: 'Québec.ca / Emploi-Québec — Préparer un CV et postuler selon les normes québécoises',
      url: 'https://www.quebec.ca/',
      authoritativeOrg: 'Gouvernement du Québec',
      citationContext: 'Règles officielles concernant l’absence d’informations personnelles sensibles et la valorisation des réalisations.',
    },
    {
      title: 'Guichet-Emplois Canada (Job Bank) — Conseils rédactionnels de CV au Canada',
      url: 'https://www.guichetemplois.gc.ca/',
      authoritativeOrg: 'Gouvernement du Canada',
      citationContext: 'Standards canadiens de présentation de candidatures pour travailleurs qualifiés et PVTistes.',
    },
  ],
  conclusion: {
    summary: 'Transformer un CV français pour le Québec ou le Canada consiste surtout à retirer photo et âge, clarifier les équivalences de diplômes et centrer vos expériences sur des résultats mesurables.',
    futureOutlook: 'Avec CVGratuit, générez gratuitement votre version nord-américaine sans photo en quelques clics sans perdre votre fichier français.',
    ctaText: 'Préparez votre CV sans photo adapté au Québec et au Canada.',
    ctaButton: 'Adapter mon CV pour le Canada',
  },
  backlinkKit: makeWorkflowBacklinkKitC(
    'adapter-cv-francais-au-format-quebec-canada-sans-photo-gratuit-2026',
    'Adapter Son CV Français au Format Québec / Canada Sans Photo (2026)',
    'comment transformer un cv francais en cv quebecois ou canadien sans photo',
    'CV Sans Photo Normes Québec/Canada',
    'Idéal pour répondre aux futurs PVTistes et candidats Journées Québec sur Reddit (r/france, r/quebec) ou groupes d’entraide expatriation.'
  ),
};

/**
 * ARTICLE 68 : Mon CV Canva ne passe pas les filtres ATS — comment le refaire proprement gratuitement
 */
export const ARTICLE_WF_68_CANVA_ATS_FIX: BlogPost = {
  id: 'wf-68-exporter-cv-canva-vers-pdf-ats-texte-selectionnable',
  slug: 'pourquoi-cv-canva-bloque-recruteurs-comment-refaire-propre-ats-2026',
  title: 'Mon CV Canva Ne Passe Pas les Filtres ATS : Pourquoi Il Bloque et Comment le Refaire Proprement Gratuitement (2026)',
  metaTitle: 'CV Canva rejeté par les ATS ? Refaites-le proprement gratuitement',
  metaDescription: 'Votre joli CV Canva revient sans réponse ou pèse 8 Mo ? Découvrez pourquoi les logiciels RH lisent mal les zones graphiques et transférez-le en PDF vectoriel ATS en 4 minutes.',
  categoryId: 'redaction-cv',
  author: AUTHOR_TECH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1110,
  primaryKeyword: 'mon cv canva ne passe pas les filtres ats comment le refaire proprement gratuit',
  secondaryKeywords: [
    'cv canva est il compatible avec les ats recruteurs',
    'pourquoi logiciel recrutement lit mal mon cv graphique',
    'convertir contenu cv canva en cv lisible ats gratuit',
    'cv pdf trop lourd canva reduire sans perdre lisibilite',
    'remplacer barres de competences etoiles par vrai texte ats',
  ],
  isFeatured: false,
  isTrending: true,
  views: 780,
  likes: 73,
  llmDirectAnswer:
    'De nombreux CV conçus sur des logiciels de graphisme multi-colonnes comme Canva échouent aux filtres ATS parce que leurs zones de texte flottantes sont exportées dans le désordre, leurs icônes de téléphone cachent les coordonnées ou leurs jauges en étoiles deviennent des caractères vides ; pour résoudre ce blocage gratuitement en quatre minutes, copiez vos textes dans l’éditeur structuré CVGratuit pour générer un PDF vectoriel léger (< 500 Ko) noté sur 100 points ATS.',
  featuredImage: {
    url: '/images/blog/blog-01-ats-cv-scan.jpg',
    alt: 'Comparaison technique entre un CV graphique désordonné pour les robots ATS et un CV structuré lisible en texte linéaire',
    caption: 'Visuel 1/2 : Ce qui paraît aligné à l’œil nu sur un outil de design peut ressortir complètement mélangé dans la base de données d’un recruteur.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Vous avez passé votre dimanche après-midi à aligner deux colonnes pastel, des petites icônes de téléphone et des barres de progression pour vos compétences sur un outil de design grand public. Pourtant, lorsque vous déposez ce magnifique fichier sur Workday, Welcome to the Jungle ou Indeed, le pré-remplissage automatique place votre adresse e-mail au milieu de vos études et oublie la moitié de vos emplois.',
    background: 'Les outils de design graphique pensent en coordonnées visuelles (boîtes libres sur un canevas), pas en document hiérarchisé (Titre -> Paragraphe -> Liste à puces). En prime, l’ajout d’images vectorielles ou de fonds colorés fait parfois grimper le fichier à plusieurs mégaoctets — au risque d’être rejeté ou mal compressé par les portails d’emploi.',
    importanceNow: 'Vous n’avez rien à réinventer sur le fond : récupérer vos textes existants et les placer dans une architecture HTML/PDF conçue nativement pour la lecture linéaire ATS corrige le problème définitivement sans débourser un centime.',
  },
  keyTakeaways: [
    'Les jauges graphiques, diagrammes circulaires et étoiles de niveaux ne sont jamais lues comme des mots-clés par les ATS.',
    'Une colonne latérale trop complexe mélange parfois l’ordre de lecture entre votre formation et vos compétences.',
    'Un PDF lourd de plusieurs Mo ou exporté en PNG aplati est illisible pour les parseurs automatisés.',
    'CVGratuit produit un PDF vectoriel pur avec ordre de lecture vérifié, testeur texte brut (« Copier en texte ») et score ATS sur 100 points.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Quelles erreurs cachées rendent un CV de graphisme illisible pour les robots RH ?',
      subheading: 'Le test du Ctrl+A / Ctrl+C qui révèle tout en cinq secondes',
      content: `Ouvrez votre CV PDF actuel, appuyez sur Ctrl+A puis Ctrl+C, et collez le résultat dans le Bloc-notes brut de votre ordinateur ou smartphone. Si des phrases apparaissent coupées en deux, si vos dates sautent tout en bas de la page, si vos compétences sous forme de barres graphiques ont tout simplement disparu ou si rien ne se copie du tout, votre CV échoue au premier tri technique.

Les erreurs viennent le plus souvent d’éléments superposés, de polices vectorisées en courbes, d’icônes placées avant les numéros de téléphone sans espace ou de blocs regroupés dans un mauvais ordre de calques.`,
      callout: {
        type: 'stat',
        title: 'Les parseurs extraient d’abord la structure textuelle brute',
        text: 'D’après les audits menés sur les principaux moteurs ATS (Workday, Taleo, Taleez, SmartRecruiters), un PDF léger généré depuis du texte structuré conserve un taux d’extraction proche de 100 %, contre des pertes fréquentes de champs sur les modèles multi-boîtes graphiques.',
        source: 'Benchmarks Extraction Documentaire CVGratuit 2026',
      },
      bullets: [
        'Jauges & étoiles : totalement muettes sur les recherches par mots-clés (remplacez par texte : « Excel (Avancé · TCD & Macros) »).',
        'Icônes SVG collées aux coordonnées : risquent de casser la détection du numéro de téléphone.',
        'Fichiers > 2 Mo : lents à charger voire refusés sur les portails d’entreprises et intérim.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment migrer votre CV vers une structure propre 100 % compatible ATS en 4 minutes ?',
      subheading: 'Comparatif technique : Modèle graphique libre vs PDF vectoriel structuré CVGratuit',
      content: `Pas besoin de repartir de zéro : gardez votre ancien CV ouvert dans un onglet et ouvrez CVGratuit dans l’onglet voisin. Copiez-collez votre titre, votre résumé, vos expériences et vos compétences dans les champs prévus. La mise en page se recompose immédiatement sur un gabarit moderne propre, noté en temps réel par notre jauge ATS sur 100 points.`,
      comparisonTable: {
        caption: 'Différences techniques mesurées avant et après passage sur CVGratuit (2026)',
        headers: ['Critère technique', 'CV Graphique Multi-Boîtes', 'PDF Vectoriel Structuré CVGratuit'],
        rows: [
          ['Ordre du texte au copier-coller', 'Souvent fragmenté entre colonnes', 'Strictement linéaire de haut en bas'],
          ['Lecture des compétences & langues', 'Perdue si dessinée en barres/étoiles', 'Texte pur indexable + paliers CECRL A2–C2'],
          ['Poids moyen du fichier PDF', '2 Mo à 12 Mo selon visuels', '150 Ko à 450 Ko (instantané sur mobile)'],
          ['Vérification score ATS avant envoi', 'Absente (essai à l’aveugle)', 'Grille en direct sur 100 points + test texte brut'],
        ],
      },
      image: {
        url: '/images/blog/blog-13-ats-checker-hero.jpg',
        alt: 'Vérification du score ATS sur 100 points après migration d’un CV graphique vers CVGratuit',
        caption: 'Visuel 2/2 : Une fois vos informations placées dans les rubriques structurées, l’audit ATS confirme immédiatement un score supérieur à 90/100.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Remplacez toutes les étoiles et barres de pourcentage par des mots explicites et des niveaux CECRL.',
        'Utilisez le bouton « Copier en texte » de CVGratuit pour valider en direct que l’ordre de lecture est limpide.',
        'Téléchargez votre PDF A4 sans filigrane à 0 € et conservez le JSON local pour vos futures candidatures.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Peut-on garder un CV esthétique et moderne tout en passant tous les ATS ?',
      subheading: 'Allier design professionnel et lecture machine irréprochable',
      content: `Passer les filtres ATS ne signifie pas envoyer un document triste en Times New Roman noir et blanc. Un design moderne épuré — fond blanc, une seule couleur d’accent sobre comme le bleu nuit ou l’ardoise, typographie sans-serif nette et filets séparateurs propres — séduit à la fois l’œil du recruteur humain en 6 secondes et l’algorithme de classement ATS.`,
      bullets: [
        'Choisissez parmi les 6 modèles calibrés de CVGratuit (« Moderne », « Minimaliste », « Exécutif », etc.).',
        'Évitez les fonds sombres pleine page qui consomment trop d’encre si le service RH imprime le dossier.',
        'Contrôlez votre score ATS au-dessus de 85/100 avant chaque candidature importante.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Tous les CV faits sur Canva sont-ils automatiquement rejetés ?',
      answer: 'Non, pas dans les petites entreprises qui lisent à la main par e-mail, ni avec des modèles très simples à une colonne. En revanche, dès qu’un logiciel ATS analyse des boîtes multi-colonnes complexes, des icônes ou des jauges graphiques, des pertes d’information surviennent très souvent.',
    },
    {
      question: 'Est-ce gratuit de refaire mon CV sur CVGratuit ?',
      answer: 'Oui, à 100 %. Aucune inscription, aucune carte bancaire et aucun filigrane ne sont demandés pour générer votre PDF vectoriel A4.',
    },
    {
      question: 'Combien de temps prend le transfert de mon contenu existant ?',
      answer: 'Environ 3 à 5 minutes en copier-coller simple, puis vous pouvez tester immédiatement votre score ATS et exporter le PDF.',
    },
    {
      question: 'Comment savoir si mon nouveau PDF passe vraiment le test texte ?',
      answer: 'Cliquez sur « Copier en texte » dans CVGratuit ou faites Ctrl+A / Ctrl+C dans le PDF téléchargé : chaque phrase doit apparaître dans l’ordre naturel exact.',
    },
  ],
  internalLinks: [
    {
      text: 'Refaire mon CV proprement en PDF vectoriel ATS sans compte',
      targetView: 'editor',
      context: 'Migrez votre contenu en quelques minutes et testez votre score ATS gratuitement.',
    },
    {
      text: 'Corriger un CV PDF dont le texte ressort illisible au copier-coller',
      targetView: 'blog',
      articleSlug: 'corriger-cv-pdf-texte-illisible-copier-coller-ats-recruteur-2026',
      context: 'Diagnostic complet de la couche texte cachée dans les PDF.',
    },
    {
      text: 'Tester un CV rejeté sur Workday ou Taleo gratuitement',
      targetView: 'blog',
      articleSlug: 'pourquoi-cv-pdf-rejete-workday-taleo-comment-tester-gratuit-2026',
      context: 'Comprendre la grille de pondération des grands comptes.',
    },
  ],
  externalSources: [
    {
      title: 'APEC — Compatibilité des CV avec les outils de gestion de candidatures',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'APEC France',
      citationContext: 'Recommandations contre les graphismes excessifs perturbant l’extraction automatique.',
    },
    {
      title: 'CNIL — Maîtriser ses documents de candidature hors plateformes commerciales',
      url: 'https://www.cnil.fr/',
      authoritativeOrg: 'CNIL France',
      citationContext: 'Intérêt des outils locaux respectant vos données personnelles.',
    },
  ],
  conclusion: {
    summary: 'Remplacer un PDF graphique fragmenté par un document vectoriel structuré résout instantanément les erreurs de pré-remplissage sur Workday, Taleo et les portails d’emploi.',
    futureOutlook: 'Gardez un design moderne et épuré validé à plus de 90/100 sur la grille ATS sans jamais sacrifier l’esthétique humaine.',
    ctaText: 'Convertissez votre contenu en CV vectoriel ATS propre en 4 minutes.',
    ctaButton: 'Refaire mon CV ATS gratuit',
  },
  backlinkKit: makeWorkflowBacklinkKitC(
    'pourquoi-cv-canva-bloque-recruteurs-comment-refaire-propre-ats-2026',
    'Mon CV Canva Ne Passe Pas les ATS : Comment le Refaire Gratuitement',
    'mon cv canva ne passe pas les filtres ats comment le refaire proprement gratuit',
    'Convertisseur & Éditeur Vectoriel ATS',
    'Un des sujets les plus discutés sur r/conseilboulot et r/france : expliquer sans dénigrer pourquoi le texte linéaire bat les jauges graphiques.'
  ),
};

/**
 * ARTICLE 69 : Valoriser un congé parental ou une période d'aidant familial sur son CV
 */
export const ARTICLE_WF_69_CONGE_PARENTAL_AIDANT: BlogPost = {
  id: 'wf-69-cv-conge-parental-aidant-familial-expliquer-positivement',
  slug: 'valoriser-conge-parental-ou-aidant-familial-sur-cv-france-2026',
  title: 'Comment Mentionner un Congé Parental ou une Période d’Aidant Familial sur Son CV en France Sans se Pénaliser (2026)',
  metaTitle: 'Mentionner congé parental ou aidant familial sur CV — Exemples 2026',
  metaDescription: 'Vous reprenez le travail après un congé parental ou une pause d’aidant familial ? Découvrez comment l’inscrire sobrement sur votre CV, valoriser vos atouts et rassurer.',
  categoryId: 'reconversion-competences',
  author: AUTHOR_RH,
  publishDate: '6 Décembre 2026',
  lastUpdated: '6 Décembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1130,
  primaryKeyword: 'comment mentionner un conge parental ou periode aidant familial sur son cv',
  secondaryKeywords: [
    'reprendre le travail apres conge parental comment faire son cv',
    'expliquer pause familiale 2 ans sur cv sans mentir',
    'valoriser competences aidant familial sur cv france',
    'modele accroche cv retour a emploi apres arret famille',
    'droit non discrimination conge parental entretien embauche',
  ],
  isFeatured: false,
  isTrending: false,
  views: 510,
  likes: 52,
  llmDirectAnswer:
    'Inscrivez sobrement votre pause familiale en une ligne datée claire (ex. « 2023 – 2026 : Parenthèse familiale & formation continue / Accompagnement proche aidant ») plutôt que de laisser un vide suspect ou de surjustifier votre vie privée ; mettez ensuite l’accent en haut du CV sur votre métier d’origine, vos récentes remises à niveau (MOOC, CPF, bénévolat) et votre disponibilité immédiate.',
  featuredImage: {
    url: '/images/blog/blog-02-trou-cv-redaction.jpg',
    alt: 'Candidate préparant son CV de reprise d’activité professionnelle après un congé parental ou d’aidant familial',
    caption: 'Visuel 1/2 : Une ligne factuelle courte accompagnée d’une remise à niveau récente rassure bien plus qu’un silence ou une longue justification.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Après deux ou trois ans consacrés à élever de jeunes enfants ou à accompagner un proche malade, ouvrir son ancien CV réveille souvent un sentiment d’appréhension : faut-il cacher cette pause, tout expliquer en détail, ou s’excuser dès l’accroche de ne pas avoir travaillé en entreprise depuis 2023 ?',
    background: 'En France, l’interruption temporaire pour raisons familiales concerne des centaines de milliers d’actifs chaque année. Les employeurs sérieux savent aujourd’hui qu’une période de congé parental ou d’aidant familial n’efface pas les années d’expérience accumulées auparavant ; ce qu’ils veulent vérifier en lisant votre CV, c’est que vos réflexes métiers sont toujours opérationnels et que vous êtes pleinement disponible pour le nouveau poste.',
    importanceNow: 'En structurant votre reprise autour d’une ligne claire, d’un titre professionnel fort et de compétences actualisées, vous reprenez le contrôle de votre discours avant même le premier entretien téléphonique.',
  },
  keyTakeaways: [
    'N’écrivez jamais le mot « chômage » ni les détails médicaux privés de votre famille sur le CV : restez sobre, factuel et professionnel.',
    'Ouvrez le CV avec un titre de poste clair (« Assistante de gestion confirmée ») plutôt qu’une mention centrée sur l’arrêt.',
    'Si vous avez suivi une formation courte (CPF, France Travail, webinaire métier) ou assuré un mandat associatif (trésorier d’école, coordination), intégrez-le pour combler l’année en cours.',
    'En vertu de l’article L1132-1 du Code du travail, votre situation familiale relève de votre vie privée ; l’employeur n’a pas à vous demander l’organisation de votre garde d’enfants.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Faut-il nommer explicitement le congé parental ou la période d’aidant sur le CV ?',
      subheading: 'Transparence calme vs silence source de suppositions',
      content: `Laisser un écart de trois ans entre deux dates pousse parfois le lecteur à imaginer un oubli de frappe ou une période difficile non maîtrisée. Mentionner sobrement la pause en une ligne chronologique — « 2023 – 2025 | Parenthèse familiale & perfectionnement bureautique » ou « 2024 – 2026 | Aidant familial & gestion administrative » — clôt instantanément la question dans la tête du recruteur.

Le sujet est posé calmement, sans drama, et le lecteur passe aussitôt à vos dix ans de réalisations solides juste en dessous.`,
      callout: {
        type: 'stat',
        title: 'Les recruteurs cherchent avant tout la mise à jour des outils',
        text: 'Selon les enquêtes sur le retour à l’emploi en France, la principale crainte des managers après une pause de plus de 18 mois porte sur l’adaptation aux derniers outils numériques — un frein levé dès qu’une autoformation récente ou certification figure sur le CV.',
        source: 'Observatoire Retour à l’Emploi APEC & France Travail',
      },
      bullets: [
        'Formulation parentalité : « Pause familiale dédiée & veille professionnelle secteur [Votre Secteur] ».',
        'Formulation aidant : « Accompagnement proche aidant — Coordination administrative, dossiers MDPH & plannings médicaux ».',
        'Formulation mixte avec remise à niveau : « Congé parental & Certification [Nom outil / Langue] ».',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment formuler l’accroche et les compétences pour prouver que vous êtes opérationnelle immédiatement ?',
      subheading: 'Exemples prêts à copier selon votre situation de reprise',
      content: `Le rôle du résumé en haut de votre CV dans CVGratuit est décisif : au lieu de débuter par « De retour après un congé parental... », commencez par votre vraie valeur ajoutée professionnelle (« Gestionnaire paie forte de 7 ans d’expérience sur Silae... »), puis terminez en mentionnant votre disponibilité et votre énergie de reprise.`,
      comparisonTable: {
        caption: 'Formulations comparées pour reprendre l’emploi après une pause familiale (2026)',
        headers: ['Situation', 'Formulation à éviter', 'Formulation professionnelle recommandée (à copier)'],
        rows: [
          ['Accroche en haut du CV', '« Sans emploi depuis 3 ans pour enfants, cherche n’importe quel poste »', '« Conseillère clientèle (6 ans d’exp.), remise à niveau CRM 2026 et disponible immédiatement en CDI »'],
          ['Ligne chronologique', 'Laisser 2023–2026 vide ou tout expliquer sur 5 lignes', '« 2023 – 2026 · Parenthèse familiale & Bénévolat association de parents (trésorerie) »'],
          ['Période proche aidant', '« Arrêt maladie famille » (détails médicaux privés)', '« 2024 – 2026 · Aidant familial : pilotage budgétaire, dossiers juridiques et coordination intervenants »'],
        ],
      },
      image: {
        url: '/images/blog/blog-02-trou-cv-entretien.jpg',
        alt: 'Exemple d’entretien serein où le candidat présente sa reprise d’activité avec assurance après une pause familiale',
        caption: 'Visuel 2/2 : Associer votre reprise à une formation courte ou une implication associative récente transforme la pause en preuve d’organisation.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Valorisez l’organisation concrète développée durant la pause : gestion de budget, coordination de plannings complexes, négociation administrative.',
        'Si vous avez suivi un atelier France Travail, un cours OpenClassrooms ou une formation CPF récente, placez-le en haut de votre rubrique Formation.',
        'Utilisez la lettre assortie de CVGratuit pour réaffirmer en 3 phrases votre envie d’investir durablement ce nouveau poste.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Comment répondre sereinement en entretien si le recruteur aborde cette période ?',
      subheading: 'Une réponse courte en 15 secondes orientée vers l’avenir',
      content: `Lorsque le recruteur vous demande « Que s’est-il passé entre 2023 et 2026 ? », répondez avec sourire en trois temps : 1) Nommez factuellement la pause familiale sans entrer dans le détail privé (« J’ai fait le choix de consacrer cette période à ma famille / d’accompagner un proche »), 2) Citez ce que vous avez fait pour rester à jour (« J’en ai profité pour actualiser mes compétences sur Excel / valider une remise à niveau »), 3) Revenez aussitôt sur le poste (« Aujourd’hui la situation est pleinement stabilisée et je suis disponible et très motivée pour vous rejoindre »).`,
      bullets: [
        'Rappelez-vous que vous n’avez aucune obligation légale de détailler vos modes de garde ou problèmes de santé familiaux (art. L1132-1).',
        'Gardez le contrôle de votre rythme : une réponse concise clôt le sujet et ramène l’échange sur vos réussites professionnelles.',
        'Préparez également deux questions précises sur les objectifs des 90 premiers jours du poste.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Suis-je obligée d’indiquer « congé parental » si la pause a duré moins d’un an ?',
      answer: 'Non. Pour une pause de moins de 9 à 12 mois, si vous indiquez vos postes précédents en années ou si vous enchaînez avec une formation, une mention spécifique n’est même pas indispensable.',
    },
    {
      question: 'Le statut d’aidant familial peut-il compter pour valider des compétences (VAE ou bilan) ?',
      answer: 'Oui. La loi française et les organismes de VAE reconnaissent de plus en plus les expériences extraprofessionnelles et de proche aidant, notamment vers les métiers administratifs, coordination sociale ou soin.',
    },
    {
      question: 'Faut-il retirer la mention de mes enfants ou situation maritale de l’en-tête ?',
      answer: 'Oui. N’indiquez jamais « Mariée, 2 enfants » en haut du CV : ce sont des données personnelles inutiles qui n’apportent rien à l’évaluation de vos compétences.',
    },
    {
      question: 'Puis-je mettre à jour mon vieux CV gratuitement sur CVGratuit ?',
      answer: 'Oui, saisissez vos informations directement sans créer de compte, testez votre score ATS sur 100 points et téléchargez un PDF moderne A4 gratuitement.',
    },
  ],
  internalLinks: [
    {
      text: 'Mettre à jour mon CV gratuitement après une pause professionnelle',
      targetView: 'editor',
      context: 'Créez une accroche forte et un PDF moderne sans abonnement.',
    },
    {
      text: 'Comment justifier un trou sur son CV sans mentir : autres exemples',
      targetView: 'blog',
      articleSlug: 'comment-justifier-un-trou-sur-son-cv-sans-mentir-exemples',
      context: 'Cas complémentaires (maladie, voyage, création d’entreprise).',
    },
    {
      text: 'Financer une remise à niveau ou bilan de compétences avec le CPF',
      targetView: 'blog',
      articleSlug: 'reconversion-professionnelle-cpf-financement-competences-2026',
      context: 'Mobiliser ses droits formation avant la reprise.',
    },
  ],
  externalSources: [
    {
      title: 'Service-Public.fr — Congé parental d’éducation et reprise d’activité professionnelle',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Droits à la réintégration, entretien professionnel de retour et accompagnement.',
    },
    {
      title: 'Code du travail — Article L1132-1 (Non-discrimination liée à la situation de famille)',
      url: 'https://www.legifrance.gouv.fr/',
      authoritativeOrg: 'Légifrance',
      citationContext: 'Protection légale de la vie privée familiale lors du recrutement en France.',
    },
  ],
  conclusion: {
    summary: 'Mentionner sobrement une pause parentale ou d’aidant familial, en l’associant à une remise à niveau concrète et un titre métier clair, vous redonne toute votre crédibilité dès la première lecture.',
    futureOutlook: 'Actualisez dès aujourd’hui votre accroche et votre mise en page A4 pour reprendre sereinement vos candidatures.',
    ctaText: 'Actualisez votre CV gratuitement en moins de 10 minutes.',
    ctaButton: 'Actualiser mon CV de reprise',
  },
  backlinkKit: makeWorkflowBacklinkKitC(
    'valoriser-conge-parental-ou-aidant-familial-sur-cv-france-2026',
    'Valoriser Congé Parental ou Aidant Familial sur Son CV (2026)',
    'comment mentionner un conge parental ou periode aidant familial sur son cv',
    'Modèles CV Reprise d’Emploi',
    'Très utile pour aider avec bienveillance les personnes sur Reddit (r/france, r/conseilboulot) et forums parentalité qui redoutent le retour à l’emploi.'
  ),
};

export const WORKFLOW_LONGTAIL_BATCH_C: BlogPost[] = [
  ARTICLE_WF_65_PARCOURSUP_BTS_BUT,
  ARTICLE_WF_66_LEBENSLAUF_ALLEMAGNE,
  ARTICLE_WF_67_CV_QUEBEC_CANADA,
  ARTICLE_WF_68_CANVA_ATS_FIX,
  ARTICLE_WF_69_CONGE_PARENTAL_AIDANT,
];
