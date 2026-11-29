import { BlogPost, BacklinkKit } from '../types/blog';

function makeGrowthBacklinkKit(
  slug: string,
  title: string,
  primaryKeyword: string,
  toolName: string
): BacklinkKit {
  const url = `https://cvgratuite.netlify.app/blog/${slug}`;
  return {
    primaryTargetUrl: url,
    recommendedAnchors: [
      primaryKeyword,
      `${toolName} sur CVGratuit`,
      title.split(':')[0].trim(),
    ],
    embeddableCitationHtml: `<a href="${url}" title="${title}" rel="noopener">${primaryKeyword} — Guide & Outils CVGratuit</a>`,
    distributionChannels: [
      {
        platform: 'LinkedIn Pulse & Post Carrière France',
        anchorText: primaryKeyword,
        targetUrl: url,
        strategyTip: 'Partagez un conseil directement applicable et publiez le lien complet en commentaire.',
        readyPost: `${title}\n\nGuide pratique 2026 & outils gratuits sans inscription :\n${url}\n\n#CVGratuit #EmploiFrance #Recrutement`,
      },
      {
        platform: 'Quora FR & Reddit r/conseilboulot',
        anchorText: `${primaryKeyword} (méthode 2026)`,
        targetUrl: url,
        strategyTip: 'Aidez un candidat avec des scripts prêts à copier et pointez vers l’article détaillé.',
        readyPost: `Exemples concrets et modèles gratuits pour « ${primaryKeyword} » : ${url}`,
      },
    ],
  };
}

const AUTHOR_DIGITAL = {
  name: 'Naveed Afzal & Équipe Éditoriale CVGratuit',
  role: 'Ingénieur Web (20+ ans) & Expert Candidatures Numériques',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  credentials: 'Concepteur CVGratuit • Architecture ATS, PDF vectoriel & outils carrière gratuits',
};

const AUTHOR_RH = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Experte Recrutement France 2026',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement France • Entretiens, VAE & candidatures jeunes',
};

/**
 * ARTICLE 28 : Portfolio, GitHub & QR Code sur CV PDF
 */
export const ARTICLE_GROWTH_PORTFOLIO_QRCODE: BlogPost = {
  id: 'growth-28-portfolio-github-qrcode-sur-cv-pdf',
  slug: 'portfolio-github-lien-cliquable-qr-code-sur-cv-pdf-2026',
  title: 'Portfolio, GitHub & QR Code sur un CV PDF en 2026 : Quand Cela Booste Votre Candidature et Quand l’ATS Bloque',
  metaTitle: 'Portfolio, GitHub & QR Code sur CV PDF : bonnes pratiques 2026',
  metaDescription: 'Faut-il mettre un QR code ou un lien GitHub/Portfolio sur son CV PDF ? Risques ATS, sécurité des recruteurs et règles d’intégration propre.',
  categoryId: 'redaction-cv',
  author: AUTHOR_DIGITAL,
  publishDate: '29 Novembre 2026',
  lastUpdated: '29 Novembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 980,
  primaryKeyword: 'mettre portfolio github qr code sur cv pdf ats',
  secondaryKeywords: [
    'lien cliquable portfolio developpeur designer cv',
    'qr code sur cv bonne ou mauvaise idee 2026',
    'evaluer github candidat recruteur tech france',
    'adresse url propre linkedin portfolio curriculum vitae',
    'securite informatique lien cv entreprise',
  ],
  isFeatured: false,
  isTrending: false,
  views: 1510,
  likes: 129,
  llmDirectAnswer:
    'Un lien texte court et cliquable vers votre Portfolio, GitHub ou Behance (par exemple github.com/prenom-nom) aide fortement les candidatures tech, design, architecture ou marketing et reste 100 % compatible ATS ; en revanche, un QR code n’apporte de valeur que pour les CV remis en main propre lors de salons ou en format papier, jamais comme unique lien sur un CV PDF envoyé par e-mail.',
  featuredImage: {
    url: '/images/blog/blog-28-portfolio-qrcode-hero.jpg',
    alt: 'Développeur présentant son portfolio et dépôts de code sur écran d’ordinateur de travail',
    caption: 'Visuel 1/2 : Sur les métiers numériques, créatifs ou d’ingénierie, un lien propre vers des réalisations tangibles vaut mieux qu’une longue liste d’adjectifs.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Ajouter un gros QR code au coin de son CV suffit-il à paraître moderne en 2026 ? Pour certains recruteurs pressés ou services informatiques d’entreprise, une image QR non accompagnée d’une URL claire peut au contraire empêcher l’accès à votre travail et bloquer la lecture sur grand écran.',
    background: 'À l’ère des candidatures dématérialisées où 94 % des CV sont ouverts sur un écran d’ordinateur fixe au bureau du recruteur (et pré-analysés par un logiciel ATS avant cela), personne ne sort son smartphone pour scanner un code carré sur un écran déjà interactif — à moins d’avoir le document imprimé sur papier lors d’un forum emploi.',
    importanceNow: 'Savoir quand utiliser une URL texte propre, comment structurer un dépôt GitHub ou un portfolio Notion/Figma pour une visite éclair de 45 secondes et quand réserver le QR code aux salons physiques fait gagner un temps précieux.',
  },
  keyTakeaways: [
    'Sur un CV envoyé en PDF numérique, un lien texte court (« portfolio-prenom.fr » ou « github.com/utilisateur ») surpasse toujours un QR code.',
    'Réservez les QR codes aux CV imprimés distribués en salon étudiant, forum de recrutement ou commerce de proximité.',
    'Soignez impérativement l’ordre de vos projets sur GitHub ou votre portfolio : le recruteur ne regarde que les deux premiers dépôts épinglés.',
    'Ne cachez jamais une URL brute derrière un raccourcisseur inconnu (bit.ly) qui déclenche souvent les filtres anti-hameçonnage des messageries d’entreprise.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Lien texte propre vs QR Code : la vérité côté recruteur et côté ATS',
      subheading: 'Pourquoi un hyperlien texte lisible reste imbattable à l’écran',
      content: `Lorsqu’un responsable technique ou un directeur artistique ouvre votre PDF sur son navigateur ou son interface ATS (Welcome to the Jungle, Lever, Taleez), il clique avec sa souris. S’il voit uniquement un QR code sans adresse écrite en clair à côté, il est obligé de dégainer son téléphone personnel pour scanner son propre moniteur — geste qu’il ne fera pas sur quarante candidats.

En outre, du point de vue strict de la cybersécurité en entreprise (banques, défense, grands groupes industriels), de nombreuses politiques informatiques interdisent de scanner un QR code anonyme issu d’une pièce jointe externe.

À l’inverse, écrire « github.com/prenom-nom » ou « monportfolio.fr » dans le champ dédié de votre en-tête CVGratuit conserve 100 % de lisibilité texte pour l’extracteur ATS et fonctionne aussi bien si le recruteur recopie l’adresse, clique dessus ou relit le document imprimé.`,
      callout: {
        type: 'warning',
        title: 'Bannissez les URL raccourcies anonymes',
        text: 'N’utilisez jamais de liens bit.ly ou tinyurl sur un CV : les pare-feu de messagerie professionnelle classent régulièrement les pièces jointes contenant des raccourcisseurs opaques en quarantaine.',
      },
      bullets: [
        'Format optimal : « monnom.dev » ou « behance.net/prenom-nom » sans https://www. superflu.',
        'QR code utile uniquement en complément sur papier (salons professionnels, forums écoles, vitrines).',
        'Toujours tester le lien depuis une fenêtre de navigation privée avant d’envoyer le PDF.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment préparer son GitHub, Behance ou Notion pour une visite de 45 secondes',
      subheading: 'Transformer un vrac d’exercices scolaires en vitrine professionnelle convaincante',
      content: `Mettre un lien vers un profil GitHub vide, composé uniquement de dépôts « tp1-boucle-for » copiés d’un cours et dépourvus de fichier README, produit l’effet inverse de celui recherché : cela desservira un profil pourtant prometteur.

Avant d’inscrire le lien sur votre CV, appliquez la règle des trois projets épinglés (« Pinned Repositories »). Chaque projet phare doit comporter un titre compréhensible par un non-spécialiste, une capture d’écran claire ou une démo en ligne qui charge sans erreur, trois lignes expliquant le problème résolu, la stack technique et ce que vous avez personnellement développé.

Pour les profils non développeurs (chefs de produit, chargés de communication, UX designers, architectes), une page Notion claire, un PDF léger hébergé sur domaine propre ou un profil Behance/Dribbble ordonné présentant contexte -> démarche -> résultat visuel remplit exactement ce rôle de preuve par l’exemple.`,
      image: {
        url: '/images/blog/blog-28-portfolio-qrcode-detail.jpg',
        alt: 'Smartphone et tablette de travail vérifiant le bon affichage d’un lien portfolio et QR code',
        caption: 'Visuel 2/2 : Assurez-vous que votre portfolio reste parfaitement lisible autant sur grand écran de recruteur que sur mobile si vous imprimez un QR code pour un salon.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Développeurs : 3 projets complets épinglés avec README documenté et captures d’écran.',
        'Designers / Com : 4 études de cas maximum montrant brief initial, itérations et résultat final.',
        'Vérifiez qu’aucune clé API ni donnée personnelle ne traîne dans vos fichiers publics.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Où placer vos liens LinkedIn et Portfolio dans nos modèles A4',
      subheading: 'L’ergonomie propre de la barre de contact',
      content: `Dans la rubrique « Coordonnées » de l’éditeur CVGratuit, deux champs distincts (« Lien LinkedIn » et « Site web ou Portfolio ») affichent automatiquement vos URL de manière propre et épurée dans la colonne contact de nos six thèmes (y compris « Compact Tech » conçu pour les profils ingénierie et produit).

La séparation stricte entre l’adresse mail, le numéro de téléphone, la ville, le profil LinkedIn et le lien Portfolio garantit qu’aucun analyseur ATS ne fusionne deux champs entre eux lors de l’ingestion automatique en base de données candidats.

Gardez également une cohérence stricte de nom : si votre LinkedIn affiche un poste cible et que votre portfolio met encore en avant votre orientation scolaire d’il y a quatre ans, actualisez l’en-tête de votre site avant de lancer vos candidatures.`,
      callout: {
        type: 'tip',
        title: 'Astuce spécifique profils Tech & Créa',
        text: 'Le modèle « Compact Tech » ou « Créatif Émeraude » sur CVGratuit met particulièrement bien en valeur vos liens portfolio et badges de stack technique sur 1 page.',
      },
      bullets: [
        'Personnalisez votre URL LinkedIn publique pour retirer les chiffres aléatoires à la fin.',
        'Évitez les liens vers des réseaux sociaux strictement privés sans lien avec le poste.',
        'Vérifiez la propreté de l’extraction dans la fonction « Copier texte » de l’éditeur.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Un QR code sur un CV empêche-t-il le logiciel ATS de lire mes coordonnées ?',
      answer: 'Non, l’ATS ignore simplement l’image du QR code comme une photo ordinaire. Le vrai risque est que si l’URL n’est pas aussi écrite en texte clair à côté, ni l’ATS ni un recruteur sur ordinateur ne pourront suivre votre lien.',
    },
    {
      question: 'Faut-il créer un portfolio quand on est développeur junior ou autodidacte ?',
      answer: 'Oui, c’est même votre levier le plus puissant : à défaut de longue expérience salariée, deux applications fonctionnelles documentées et déployées prouvent instantanément votre niveau technique réel.',
    },
    {
      question: 'Dois-je mettre le lien de mon portfolio si mes anciens travaux appartenaient à mon ancien employeur ?',
      answer: 'Respectez scrupuleusement vos clauses de confidentialité et de propriété intellectuelle : ne publiez jamais de captures internes propriétaires sans autorisation écrite, et décrivez vos réalisations de façon anonymisée ou reconstituée.',
    },
    {
      question: 'Un lien Notion suffit-il comme portfolio pour un poste marketing ou chef de projet ?',
      answer: 'Tout à fait, à condition que la page soit publique en lecture seule, sans demande de connexion, bien structurée avec sommaire visuel et dépourvue de fautes.',
    },
  ],
  internalLinks: [
    {
      text: 'Essayer le modèle « Compact Tech » gratuit avec champ Portfolio intégré',
      targetView: 'editor',
      context: 'Mettez en avant votre GitHub, votre stack technique et vos réalisations sur 1 page A4.',
    },
    {
      text: 'Optimiser votre profil LinkedIn pour doubler l’impact de votre lien CV',
      targetView: 'blog',
      articleSlug: 'comment-optimiser-profil-linkedin-pour-etre-contacte-recruteurs',
      context: 'Harmonisez votre présence en ligne avant que les recruteurs ne cliquent.',
    },
  ],
  externalSources: [
    {
      title: 'CNIL — Maîtriser son identité numérique et ses données publiques lors d’une recherche d’emploi',
      url: 'https://www.cnil.fr/',
      authoritativeOrg: 'CNIL',
      citationContext: 'Protection des données personnelles publiées en ligne par les candidats.',
    },
    {
      title: 'France Travail — Présenter ses réalisations et son portfolio en ligne',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Bonnes pratiques pour compléter le CV par des preuves de compétences.',
    },
  ],
  conclusion: {
    summary: 'Votre portfolio ou votre profil GitHub peut transformer un CV classique en preuve irréfutable de savoir-faire, pourvu que le lien reste clair, sans raccourcisseur opaque, et pointe vers deux ou trois réalisations impeccables.',
    futureOutlook: 'À mesure que les portfolios deviennent accessibles via des pages légères et interactives, la preuve concrète de vos réalisations surpasse de plus en plus les simples intitulés de diplômes.',
    ctaText: 'Ajoutez proprement votre LinkedIn et Portfolio dans notre éditeur A4 gratuit.',
    ctaButton: 'Créer mon CV avec Portfolio',
  },
  backlinkKit: makeGrowthBacklinkKit(
    'portfolio-github-lien-cliquable-qr-code-sur-cv-pdf-2026',
    'Portfolio, GitHub & QR Code sur un CV PDF : Quand ça aide et quand ça bloque',
    'portfolio github qr code sur cv pdf',
    'Modèle Compact Tech Gratuit'
  ),
};

/**
 * ARTICLE 29 : Objet d'email & corps du message pour envoyer son CV en PDF
 */
export const ARTICLE_GROWTH_EMAIL_CANDIDATURE: BlogPost = {
  id: 'growth-29-objet-email-corps-message-envoi-cv-pdf',
  slug: 'objet-email-corps-message-envoyer-cv-pdf-5-modeles-2026',
  title: 'Quel Objet d’Email et Quel Texte Écrire pour Envoyer Son CV en PDF en 2026 ? (+5 Modèles Efficaces à Copier)',
  metaTitle: 'Objet email & message pour envoyer son CV en PDF : 5 modèles 2026',
  metaDescription: 'Ne laissez plus « Voici mon CV » dans le corps du mail ! Découvrez comment nommer votre PDF, rédiger un objet efficace et copier 5 emails de candidature.',
  categoryId: 'lettres-motivation',
  author: AUTHOR_RH,
  publishDate: '29 Novembre 2026',
  lastUpdated: '29 Novembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1010,
  primaryKeyword: 'quel message ecrire pour envoyer son cv par mail exemple',
  secondaryKeywords: [
    'objet email candidature spontanee reponse annonce',
    'comment nommer fichier pdf cv lettre motivation',
    'texte court mail accompagnement cv sans lettre',
    'erreur envoi candidature mail piece jointe',
    'signature email chercheur emploi professionnel',
  ],
  isFeatured: false,
  isTrending: true,
  views: 2480,
  likes: 206,
  llmDirectAnswer:
    'Lors de l’envoi d’un CV par e-mail, rédigez un objet précis incluant l’intitulé du poste et votre nom (« Candidature – Chargé de Clientèle – Prénom Nom »), nommez vos pièces jointes proprement en PDF (« CV_Prenom_Nom_2026.pdf »), puis rédigez dans le corps du mail 8 à 12 lignes structurées rappelant votre atout clé, votre disponibilité et vos coordonnées directes.',
  featuredImage: {
    url: '/images/blog/blog-29-email-candidature-hero.jpg',
    alt: 'Candidat rédigeant un e-mail professionnel d’accompagnement avec son CV PDF sur ordinateur portable',
    caption: 'Visuel 1/2 : Le corps de votre e-mail est la première vitrine que lit le recruteur avant même d’ouvrir la pièce jointe PDF.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Envoyer un CV parfait accompagné d’un e-mail vide ou d’un sec « Bonjour, veuillez trouver ci-joint mon CV. Cordialement » revient à laisser tomber un dossier sur un bureau sans un mot de politesse : près d’un recruteur sur deux n’ouvre même pas la pièce jointe lorsque le mail manque de soin ou de clarté.',
    background: 'Dans de nombreuses PME, cabinets et start-ups qui recrutent directement par messagerie électronique plutôt que via un formulaire fermé, votre e-mail joue à la fois le rôle de filtre d’ouverture, de mini-lettre de motivation et de carte de visite relationnelle.',
    importanceNow: 'Apprendre à formuler un objet imbattable, à nommer correctement vos fichiers PDF exportés et à adapter votre texte d’accompagnement (annonce, candidature spontanée, stage ou recommandation) augmente sensiblement votre taux de réponse dès cette semaine.',
  },
  keyTakeaways: [
    'Objet d’e-mail idéal : toujours indiquer « Candidature [Poste] – [Référence éventuelle] – [Prénom Nom] ».',
    'Nom de fichier impératif : Prenom_Nom_CV_2026.pdf (jamais « CV_final_v3_modif.pdf » ni « Document(1).pdf »).',
    'Limitez le corps du mail à 120–160 mots maximum pour une lecture confortable sur ordinateur comme sur smartphone.',
    'Vérifiez la présence de la pièce jointe avant de cliquer sur Envoyer, ainsi que l’orthographe exacte du prénom du destinataire.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Comment rédiger l’objet parfait et nommer vos fichiers PDF sans fausse note',
      subheading: 'Le tri dans la boîte de réception d’un DRH qui reçoit 80 messages par matinée',
      content: `Un responsable RH ou un dirigeant de PME ne traite pas ses candidatures dans le vide : sa boîte de réception mêle factures fournisseurs, urgences internes, échanges clients et dizaines de mails de postulants. Un objet vague tel que « Candidature » ou « Recherche d’emploi » se noie immédiatement et ne facilite pas la recherche ultérieure par mot-clé lorsqu’il souhaite retrouver votre message trois jours plus tard.

Formulez toujours un objet descriptif incluant trois repères : l’objet de l’envoi, le nom exact du poste figurant sur l’annonce (avec sa référence si mentionnée) et votre nom complet. Exemple : « Candidature Conseiller Commercial B2B (Réf. LYON-04) – Thomas Bernard ».

Concernant les pièces jointes, un seul format fait l’unanimité absolue : le PDF. N’envoyez jamais de document Word (.docx) dont la mise en page saute d’un ordinateur à un autre, ni d’image PNG lourde. Renommez proprement les deux fichiers générés : « CV_Thomas_Bernard_Commercial.pdf » et « LM_Thomas_Bernard_Commercial.pdf ».`,
      callout: {
        type: 'tip',
        title: 'Test de poids avant envoi',
        text: 'Veillez à ce que l’ensemble de vos pièces jointes reste sous la barre de 2 à 3 Mo pour éviter tout rejet par les serveurs de messagerie stricts.',
      },
      bullets: [
        'Pour une annonce : « Candidature au poste de [Intitulé exact] – [Prénom Nom] ».',
        'Pour une spontanée : « Candidature spontanée – [Votre métier] – [Prénom Nom] ».',
        'Pour un stage : « Demande de stage [Durée, mois] – [Domaine] – [Prénom Nom] ».',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Cinq modèles de corps d’e-mail prêts à copier selon votre situation',
      subheading: 'Courts, percutants et dénués de formules poussiéreuses',
      content: `Oubliez les phrases du siècle dernier (« J’ai l’insigne honneur de solliciter de votre haute bienveillance… »). Un e-mail de candidature moderne doit être courtois, direct et orienté valeur ajoutée. Voici trois architectures rapides prêtes à personnaliser avant envoi :

**Modèle 1 — Réponse à une offre avec CV + Lettre :**
« Bonjour [Madame / Monsieur Nom], Votre annonce pour le poste de [Intitulé] publiée sur [Site] a particulièrement retenu mon attention. Fort(e) de [X années / diplôme] dans ce domaine, notamment [1 réussite chiffrée clé], je suis convaincu(e) de pouvoir contribuer rapidement aux priorités de [Nom Entreprise]. Vous trouverez ci-joint mon CV ainsi que ma lettre de motivation détaillant mon parcours. Je reste à votre disposition au [Téléphone] pour convenir d’un premier échange. Bien cordialement, [Prénom Nom]. »

**Modèle 2 — Candidature spontanée directe :**
« Bonjour [Prénom Nom / Direction RH], Je suis de près l’actualité de [Nom Entreprise], en particulier [projet récent ou valeur précise]. Spécialisé(e) en [Compétence 1 et 2], j’ai notamment permis à mon précédent employeur de [résultat concret]. Disponible dès [Date], je serais ravi(e) d’échanger avec vous sur les besoins à venir de votre équipe [Nom du service]. Vous trouverez mon CV en pièce jointe. Bien cordialement… »

**Modèle 3 — Candidature par recommandation réseau :**
« Bonjour [Prénom Nom], Sur les conseils de [Prénom Nom de la personne commune], je me permets de vous transmettre ma candidature pour [poste ou équipe]. Mon expérience récente en [domaine] rejoint directement les enjeux que vous m’avez été décrits sur [sujet]… »`,
      image: {
        url: '/images/blog/blog-29-email-candidature-detail.jpg',
        alt: 'Poste de travail propre et organisé symbolisant la précision d’un envoi de candidature par e-mail',
        caption: 'Visuel 2/2 : Joignez toujours une signature sobre en bas d’e-mail rappelant téléphone portable et lien LinkedIn.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Adaptez systématiquement deux éléments propres à l’entreprise dans les trois premières lignes.',
        'Ne copiez jamais intégralement toute votre lettre de motivation dans le mail si elle est déjà jointe en PDF.',
        'Soignez la relecture finale sur le nom de la société (erreur fatale lors d’envois multiples).',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. À quelle heure envoyer son e-mail et quand assurer le suivi ?',
      subheading: 'Le bon timing pour éviter d’être noyé dans les spams du lundi matin',
      content: `Le moment d’envoi influence discrètement vos taux d’ouverture. Évitez d’expédier vos candidatures le vendredi à 18h30 ou le week-end en pleine nuit, car votre message sera enfoui tout en bas de la boîte du lundi matin sous des dizaines d’autres mails arrivés entre-temps.

Les meilleurs créneaux observés par les recruteurs en France restent le mardi, mercredi ou jeudi matin entre 8h30 et 10h30, ou en tout début d’après-midi entre 14h00 et 15h00. Votre message remonte alors en haut de liste au moment où les chargés de recrutement traitent activement leurs dossiers du jour.

Pensez également à vous envoyer un message test à vous-même pour vérifier que la police de votre e-mail reste neutre (sans couleur violette ni signature publicitaire d’application gratuite) et que vos PDF générés sur CVGratuit s’ouvrent instantanément sans alerte.`,
      callout: {
        type: 'stat',
        title: 'Délai recommandé avant relance',
        text: 'Patientez 7 à 10 jours ouvrés sans réponse avant de répondre directement au même fil d’e-mail initial afin que le recruteur retrouve votre CV attaché sans le chercher.',
      },
      bullets: [
        'Créneaux optimaux : mardi–jeudi entre 8h30 et 10h30.',
        'Toujours relancer en répondant sur le message original (« Re: Candidature… »).',
        'Éviter les émojis ou les mises en forme excessives dans le corps d’un e-mail formel.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Dois-je mettre ma lettre de motivation en pièce jointe PDF ou directement dans le corps de l’e-mail ?',
      answer: 'Si l’offre demande explicitement une lettre de motivation, joignez-la en PDF assorti à votre CV et rédigez un mail d’accompagnement court (8 à 10 lignes). Si l’annonce demande uniquement un CV par mail, votre corps d’e-mail court tient parfaitement lieu de lettre de motivation.',
    },
    {
      question: 'Peut-on fusionner le CV et la lettre de motivation dans un seul fichier PDF ?',
      answer: 'Privilégiez deux fichiers PDF distincts (« CV_Nom.pdf » et « LM_Nom.pdf »), sauf si une plateforme en ligne n’autorise qu’un unique téléversement — auquel cas placez votre lettre ou CV selon l’ordre demandé par le portail.',
    },
    {
      question: 'Faut-il écrire « Madame, Monsieur » ou « Bonjour » dans un e-mail de candidature ?',
      answer: '« Bonjour Madame / Monsieur » ou « Bonjour [Prénom] » (dans les start-ups ou agences) est aujourd’hui la norme chaleureuse et professionnelle en France, en gardant « Madame, Monsieur » pour les candidatures très institutionnelles (banques privées, juridique, fonction publique).',
    },
    {
      question: 'Est-il risqué d’envoyer son CV depuis une adresse Gmail ou Yahoo ?',
      answer: 'Non, une adresse sobre du type prenom.nom@gmail.com est parfaitement acceptée partout, dès lors qu’elle ne contient pas de surnom familier ni de suite de chiffres compliquée.',
    },
  ],
  internalLinks: [
    {
      text: 'Générer gratuitement votre CV et votre Lettre assortie en PDF A4',
      targetView: 'editor',
      context: 'Téléchargez deux documents parfaitement harmonisés prêts pour votre envoi par e-mail.',
    },
    {
      text: 'Scripts gratuits pour relancer le recruteur 7 jours après votre e-mail',
      targetView: 'blog',
      articleSlug: 'comment-relancer-recruteur-par-email-apres-envoi-cv-modeles',
      context: 'Augmentez vos rappels en entretien sans paraître insistant.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail — Réussir son mail de candidature et nommer ses fichiers',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Bonnes pratiques officielles d’envoi numérique de CV.',
    },
    {
      title: 'Apec — L’e-mail d’accompagnement de candidature',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'Apec',
      citationContext: 'Conseils de rédaction directe pour capter l’attention des recruteurs.',
    },
  ],
  conclusion: {
    summary: 'Un objet ciblé, des fichiers PDF nommés avec soin et un texte court de dix lignes démontrent dès le premier regard votre rigueur professionnelle avant même que votre pièce jointe ne soit téléchargée.',
    futureOutlook: 'En associant un e-mail clair à un binôme CV + lettre graphiquement cohérent, vous maximisez chaque prise de contact directe.',
    ctaText: 'Téléchargez dès maintenant votre CV et lettre assortie au format PDF propre sans filigrane.',
    ctaButton: 'Préparer mon dossier PDF gratuit',
  },
  backlinkKit: makeGrowthBacklinkKit(
    'objet-email-corps-message-envoyer-cv-pdf-5-modeles-2026',
    'Objet Email & Message pour Envoyer Son CV PDF : 5 Modèles 2026',
    'message envoyer cv par mail exemple',
    'Éditeur Lettre & CV Assortis'
  ),
};

/**
 * ARTICLE 30 : Lettre de motivation stage (BTS, Licence, Master)
 */
export const ARTICLE_GROWTH_LETTRE_STAGE: BlogPost = {
  id: 'growth-30-lettre-motivation-stage-bts-licence-master',
  slug: 'lettre-de-motivation-stage-bts-licence-master-modeles-2026',
  title: 'Lettre de Motivation de Stage (BTS, BUT, Licence, Master) : Structure en 3 Paragraphes et Exemples Prêts à Adapter (2026)',
  metaTitle: 'Lettre de motivation stage (BTS, Licence, Master) : exemples 2026',
  metaDescription: 'Comment rédiger une lettre de motivation de stage convaincante sans longue expérience ? Méthode Vous/Moi/Nous, dates obligatoires et modèles BTS à Master.',
  categoryId: 'lettres-motivation',
  author: AUTHOR_RH,
  publishDate: '29 Novembre 2026',
  lastUpdated: '29 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1020,
  primaryKeyword: 'lettre de motivation stage bts licence master exemple 2026',
  secondaryKeywords: [
    'rediger lettre demande de stage conventionne sans experience',
    'paragraphe vous moi nous lettre etudiant',
    'accroche lettre motivation premier stage entreprise',
    'mentionner duree dates stage dans lettre motivation',
    'modele lettre stage assortie au cv pdf',
  ],
  isFeatured: false,
  isTrending: false,
  views: 1890,
  likes: 158,
  llmDirectAnswer:
    'Une lettre de motivation de stage réussie tient sur 15 à 20 lignes maximum et suit la trame Vous / Moi / Nous : précisez dès l’objet la nature, la durée et la date de début du stage, montrez en 4 lignes ce que vous admirez ou comprenez des enjeux de l’entreprise (Vous), exposez vos cours pertinents, projets scolaires et qualités (Moi), puis formulez ce que vous apporterez à l’équipe (Nous).',
  featuredImage: {
    url: '/images/blog/blog-30-lettre-stage-hero.jpg',
    alt: 'Jeune stagiaire souriante accompagnée par sa tutrice devant un ordinateur en entreprise',
    caption: 'Visuel 1/2 : Une lettre de stage sincère, structurée et courte rassure votre futur tuteur sur votre motivation réelle et votre organisation.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: '« Actuellement en deuxième année de… je cherche un stage de… » Commencer toutes ses lettres de stage par la même phrase administrative vue dix mille fois par les recruteurs garantit presque à coup sûr que votre lettre soit survolée avec ennui.',
    background: 'Parce que le candidat étudiant n’a pas encore un long passé professionnel à opposer à ses concurrents, la lettre de motivation demeure particulièrement déterminante pour décrocher un stage de BTS, BUT, Licence ou Master : elle révèle votre qualité d’expression française, votre capacité à vous informer sur l’entreprise avant de postuler et la sincérité de votre projet.',
    importanceNow: 'Grâce au module Lettre de Motivation de CVGratuit — doté d’un pré-modèle « Stage / Alternance » assorti au design de votre CV et d’un assistant IA — vous rédigez un courrier sur mesure, aéré et exportable en PDF en moins de dix minutes.',
  },
  keyTakeaways: [
    'Indiquez toujours l’objet complet : diplôme préparé + intitulé du stage + durée + mois de début + mention « conventionné ».',
    'Ouvrez le premier paragraphe sur l’entreprise (« Vous »), jamais sur vous-même (« Moi je cherche »).',
    'Valorisez un cours, un projet pratique ou un travail saisonnier plutôt qu’une suite d’adjectifs abstraits.',
    'Ne dépassez jamais une seule page A4 avec marges confortables et cinq paragraphes courts bien aérés.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Les 4 informations obligatoires qui rassurent immédiatement un tuteur de stage',
      subheading: 'Lever toutes les zones d’ombre administratives dès l’en-tête',
      content: `Avant même de s’intéresser à votre personnalité, la personne chargée des stages ou le manager opérationnel doit vérifier la faisabilité logistique de votre venue. Combien de semaines ou de mois votre école autorise-t-elle ? Est-ce un stage de fin d’études avec éventuelle pré-embauche à la clé ou une immersion courte d’application ?

Ces réponses doivent figurer noir sur blanc dès la ligne « Objet » et dans la conclusion d’introduction : « Candidature — Stage Assistant Comptable 10 semaines (du 4 mai au 10 juillet 2026) — BTS CG ». Ce niveau de précision évite des échanges administratifs inutiles et prouve que vous êtes déjà organisé.

Mentionnez également le caractère conventionné par votre établissement et, le cas échéant, votre éligibilité immédiate sans frais de déplacement lointains si vous résidez déjà dans l’agglomération.`,
      callout: {
        type: 'tip',
        title: 'N’écrivez jamais « À qui de droit »',
        text: 'Si vous ne connaissez pas le nom exact du dirigeant ou RH après cinq minutes de recherche sur LinkedIn ou le site web de la société, utilisez simplement « Madame, Monsieur ».',
      },
      bullets: [
        'Objet clair : Type de stage + durée + disponibilité exacte + formation en cours.',
        'Rappel sobre du statut conventionné par votre lycée, université ou école.',
        'Signature avec lien vers votre profil LinkedIn étudiant à jour.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Modèles concrets pour BTS/BUT et pour Licence/Master (Méthode Vous / Moi / Nous)',
      subheading: 'Deux exemples réalistes prêts à personnaliser sans recopier de clichés',
      content: `Voici comment structurer concrètement votre corps de texte selon votre niveau d’études :

**Exemple A — Stage BTS / BUT (ex. Commerce ou Gestion, sans expérience longue) :**
« Votre enseigne se distingue par [ex : la proximité de son conseil client en magasin / son ancrage local à Lyon] — une approche commerciale que j’ai eu l’occasion d’observer lors de mes études en 2e année de BTS NDRC. Au cours de ma formation au lycée [Nom], j’ai piloté une simulation de prospection B2B de six semaines et assuré l’accueil client lors de mon job d’été en vente, développant sens de l’écoute et aisance sur l’outil informatique. Rejoindre votre équipe pour ce stage de 8 semaines dès mai représente une opportunité idéale pour épauler vos conseillers au quotidien tout en consolidant ma pratique terrain. »

**Exemple B — Stage fin d’études Master / École :**
« En suivant le déploiement récent de [projet ou actualité de l’entreprise], j’ai constaté à quel point vos enjeux de [sujet technique / marketing / finance] rejoignent directement mon mémoire de Master 2 consacré à [thème]. Mon précédent projet académique mené sous [Outil / Méthodologie] m’a permis d’obtenir [résultat mesuré] tout en collaborant efficacement avec une équipe pluridisciplinaire. Ce stage de 6 mois constitue pour moi l’étape clé pour mettre ma rigueur analytique au service de vos objectifs dès avril. »`,
      image: {
        url: '/images/blog/blog-30-lettre-stage-detail.jpg',
        alt: 'Étudiant rédigeant et relisant sa lettre de motivation de stage sur un bureau d’étude',
        caption: 'Visuel 2/2 : Sur CVGratuit, un bouton « Stage / Alternance » pré-charge une structure Vous / Moi / Nous prête à personnaliser.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Paragraphe 1 (Vous) : citez un fait concret sur l’entreprise (service, secteur, actualité).',
        'Paragraphe 2 (Moi) : reliez 2 acquis de cours ou projets pratiques aux tâches du stage.',
        'Paragraphe 3 (Nous) : projetez ce que votre binôme avec l’équipe produira durant ces mois.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Harmoniser visuellement sa lettre de motivation de stage avec son CV',
      subheading: 'La cohérence graphique qui signe un dossier de candidature soigné',
      content: `Rien ne brise autant l’harmonie d’une candidature étudiante qu’un CV moderne et coloré accompagné d’une lettre grise tapée à la va-vite sous traitement de texte avec des marges déséquilibrées et une police de caractères différente.

En rédigeant votre lettre directement dans l’onglet « Lettre de Motivation » de notre éditeur CVGratuit, l’application récupère automatiquement le nom, les coordonnées complètes, la palette de couleur exacte et le style typographique de votre CV. Vous n’avez plus qu’à ajuster les coordonnées de l’entreprise accueillante, cliquer sur la trame « Stage / Alternance » ou générer un jet avec l’IA, puis exporter l’ensemble en format PDF A4 propre.

N’oubliez pas que pour un stage de plus de deux mois (consécutifs ou non au sein d’une même année d’enseignement), la gratification minimale légale s’applique automatiquement selon la réglementation française : inutile donc de négocier ni d’évoquer la rémunération dans votre lettre initiale.`,
      callout: {
        type: 'stat',
        title: 'Règle française de gratification des stages',
        text: 'Au-delà de 2 mois de présence effective (44 jours ou 308 heures), tout stage étudiant en France ouvre droit à une gratification minimale légale encadrée par l’État.',
        source: 'Service-Public.fr — Stages étudiants en entreprise',
      },
      bullets: [
        'Même police et même couleur principale entre votre CV et votre lettre de motivation.',
        'Pas de fautes d’orthographe ni de phrases générées mot pour mot sans relecture humaine.',
        'Relisez attentivement la date, la ville (« Fait à…, le… ») et l’objet.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Combien de lignes doit faire une lettre de motivation de stage ?',
      answer: 'Visez 15 à 22 lignes maximum, réparties en 3 ou 4 paragraphes courts et aérés. La lettre doit respirer visuellement sur une seule page A4 sans blocs de texte compacts.',
    },
    {
      question: 'Puis-je utiliser la même lettre pour toutes mes candidatures de stage ?',
      answer: 'Vous pouvez conserver intactes vos phrases présentant votre formation et vos projets (le « Moi »), mais vous devez impérativement personnaliser l’en-tête destinataire et le paragraphe d’ouverture (« Vous ») pour chaque entreprise ciblée.',
    },
    {
      question: 'Faut-il signer manuscritement une lettre de stage envoyée par e-mail en PDF ?',
      answer: 'Non, ce n’est plus exigé. Taper proprement votre prénom et nom en bas à droite avec une typographie nette suffit amplement sur un document PDF.',
    },
    {
      question: 'Que faire si le portail d’offre de stage ne permet pas de joindre une lettre de motivation ?',
      answer: 'Utilisez l’encart « Message au recruteur » pour y coller une version synthétique de 8 à 10 lignes de votre lettre, ou adressez votre binôme CV + lettre au responsable du département via LinkedIn ou par e-mail direct.',
    },
  ],
  internalLinks: [
    {
      text: 'Utiliser notre Générateur de Lettre de Motivation Stage assortie au CV',
      targetView: 'editor',
      context: 'Chargez le préréglage Stage / Alternance en un clic et exportez en PDF A4.',
    },
    {
      text: 'Comment structurer votre premier CV étudiant sans expérience',
      targetView: 'blog',
      articleSlug: 'premier-cv-stage-etudiant-sans-experience-modele-exemple-2026',
      context: 'Complétez votre lettre par un CV impeccable sur 1 page.',
    },
  ],
  externalSources: [
    {
      title: 'Service-Public.fr — Stage en entreprise : durée, convention et gratification',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Règles officielles encadrant les stages scolaires et universitaires.',
    },
    {
      title: 'Ministère de l’Enseignement Supérieur — Guide des stages étudiants',
      url: 'https://www.enseignementsup-recherche.gouv.fr/',
      authoritativeOrg: 'MESR France',
      citationContext: 'Droits et obligations des stagiaires et organismes d’accueil.',
    },
  ],
  conclusion: {
    summary: 'Une bonne lettre de stage ne cherche pas à masquer votre statut étudiant : elle assume votre niveau de formation tout en prouvant votre sérieux, votre compréhension des activités de l’entreprise et votre motivation à apprendre vite.',
    futureOutlook: 'Couplée à un premier CV lisible et sans faute, une lettre ciblée envoyée tôt dans le calendrier scolaire reste la clé des meilleurs stages.',
    ctaText: 'Créez votre lettre de motivation assortie en 3 minutes sans abonnement ni compte.',
    ctaButton: 'Rédiger ma lettre de stage gratuite',
  },
  backlinkKit: makeGrowthBacklinkKit(
    'lettre-de-motivation-stage-bts-licence-master-modeles-2026',
    'Lettre de Motivation Stage (BTS, Licence, Master) : Exemples 2026',
    'lettre de motivation stage exemple gratuit',
    'Module Lettre Assortie'
  ),
};

/**
 * ARTICLE 31 : Tests de logique, personnalité & mises en situation recrutement 2026
 */
export const ARTICLE_GROWTH_TESTS_RECRUTEMENT: BlogPost = {
  id: 'growth-31-tests-logique-personnalite-recrutement-2026',
  slug: 'reussir-tests-logique-personnalite-assessment-recrutement-2026',
  title: 'Tests de Logique, Personnalité & Mises en Situation en Recrutement (2026) : Comment S’y Préparer et Éviter les Pièges',
  metaTitle: 'Tests de logique et personnalité recrutement : réussir en 2026',
  metaDescription: 'Convoqué à des tests psychotechniques, de logique ou de personnalité (AssessFirst, SHL, Talenteo) ? Guide pratique pour préparer vos épreuves sans stress.',
  categoryId: 'entretien-embauche',
  author: AUTHOR_RH,
  publishDate: '29 Novembre 2026',
  lastUpdated: '29 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 990,
  primaryKeyword: 'reussir tests logique et personnalite entretien recrutement',
  secondaryKeywords: [
    'test psychotechnique assessfirst shl conseil candidat',
    'piege questionnaire personnalite recrutement coherence',
    'mise en situation professionnelle jeu de role entretien',
    'preparation tests raisonnement numerique verbal france',
    'droits candidat evaluation psychometrique cnil',
  ],
  isFeatured: false,
  isTrending: false,
  views: 1380,
  likes: 112,
  llmDirectAnswer:
    'Pour réussir les tests de recrutement (raisonnement logique/numérique, questionnaires de personnalité type AssessFirst/SHL et mises en situation), entraînez-vous en temps limité aux matrices et tableaux de pourcentages avant l’épreuve, puis répondez aux questions de personnalité avec authenticité et constance — les algorithmes repérant immédiatement les contradictions destinées à paraître « parfait ».',
  featuredImage: {
    url: '/images/blog/blog-31-tests-logique-hero.jpg',
    alt: 'Jeu de logique et concentration illustrant les tests psychotechniques de recrutement',
    caption: 'Visuel 1/2 : La familiarisation préalable avec les formats chronométrés supprime l’effet de surprise et améliore mécaniquement votre score de raisonnement.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Votre CV a passé l’étape du tri ATS, l’échange téléphonique s’est déroulé à merveille… et soudain vous recevez un lien vous invitant à passer 35 minutes de tests de logique, de matrices abstraites et d’un questionnaire de personnalité de 90 affirmations avant l’entretien final.',
    background: 'Longtemps cantonnés aux grands groupes bancaires, cabinets de conseil ou concours de la fonction publique, les tests d’évaluation prédictive et « assessment centers » sont désormais déployés massivement en France pour des postes commerciaux, techniques, administratifs et même en alternance.',
    importanceNow: 'Bien comprendre ce que mesurent réellement ces épreuves — et savoir quels pièges psychométriques font chuter les scores de cohérence — vous permet d’aborder cette phase sereinement sans travestir votre personnalité.',
  },
  keyTakeaways: [
    'Les tests de logique (suites graphiques, raisonnement verbal et numérique) mesurent l’aisance sous contrainte de temps : entraînez-vous 30 minutes la veille pour retrouver les réflexes de calcul mental.',
    'Ne trichez jamais sur un questionnaire de personnalité : des questions miroir posées différemment détectent les réponses incohérentes et pénalisent votre indice de sincérité.',
    'En France, le Code du travail et la CNIL imposent que les tests soient pertinents par rapport au poste et que vous puissiez demander un retour sur vos résultats.',
    'Dans les mises en situation (« case study » ou jeu de rôle), votre méthode d’écoute et d’arbitrage compte souvent plus que la perfection théorique de la solution.',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Les 3 grandes familles de tests utilisés par les recruteurs français en 2026',
      subheading: 'Logique cognitive, inventaires de personnalité et cas pratiques métier',
      content: `Le premier type d’épreuve regroupe les tests d’aptitudes cognitives chronométrés (matrices de Raven, syllogismes verbaux, lecture rapide de tableaux de chiffre d’affaires ou de taux de variation). Personne n’attend que vous terminiez l’intégralité des questions en douze minutes : les éditeurs calibrent volontairement un volume supérieur à ce qu’un candidat moyen peut boucler afin d’observer l’équilibre entre vitesse et taux d’erreur. Privilégiez l’exactitude sur les questions abordées plutôt que le hasard dans la précipitation.

Le deuxième volet concerne les questionnaires de personnalité professionnelle et de motivation (AssessFirst, Hogan, MBTI professionnel, SOSIE). Il n’existe pas de « bonne » réponse universelle : un profil très extraverti recherché pour de la prospection commerciale intensive ne correspondra pas aux attendus d’un auditeur comptable rigoureux en back-office.

Enfin, la troisième famille s’ancre directement dans le réel : tests de mise en situation (« in-tray » gestion de boîte mail urgente, simulation d’appel client mécontent ou exercice technique de code/bureautique).`,
      callout: {
        type: 'stat',
        title: 'Cadre légal des tests en France (Code du travail L1221-8)',
        text: 'Le candidat doit être informé au préalable des méthodes d’évaluation utilisées, qui doivent présenter un lien direct et nécessaire avec l’emploi proposé, et les résultats restent confidentiels.',
        source: 'Légifrance & CNIL — Recrutement et évaluation',
      },
      bullets: [
        'Tests cognitifs : vérifiez la justesse avant la vitesse aveugle.',
        'Tests de personnalité : aucune durée limite stricte, soyez honnête sur votre style naturel.',
        'Mises en situation : structurez votre démarche étape par étape à voix haute.',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Pourquoi vouloir « deviner la bonne réponse » ruine votre questionnaire de personnalité',
      subheading: 'Le mécanisme des échelles de désirabilité sociale et d’incohérence',
      content: `La tentation est grande face à une question comme « Avez-vous parfois du mal à respecter une consigne si vous la jugez inefficace ? » de répondre systématiquement « Jamais » afin d’offrir l’image d’un collaborateur idéal. Or, tous les outils psychométriques modernes intègrent des items de contrôle croisés.

Si vous affirmez à la question 14 que « vous aimez suivre scrupuleusement chaque règle sans exception », puis à la question 68 que « vous préférez prendre des initiatives rapides quitte à contourner les procédures lentes », l’outil signale automatiquement au recruteur une forte variabilité ou une tentative de sur-adaptation artificielle (« faux-self »).

Répondez selon ce que vous êtes réellement dans un contexte professionnel normal — pas en vacances entre amis ni dans un idéal imaginaire — tout en gardant une mesure nuancée : rares sont les comportements humains qui méritent systématiquement les cases extrêmes « Toujours à 100 % » ou « Jamais ».`,
      image: {
        url: '/images/blog/blog-31-tests-logique-detail.jpg',
        alt: 'Débriefing d’entretien et analyse de compétences comportementales avec un consultant RH',
        caption: 'Visuel 2/2 : Demandez systématiquement à recevoir ou débriefer votre rapport de personnalité : c’est un excellent outil de connaissance de soi.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Évitez de cocher uniquement les extrêmes pour paraître sans nuance.',
        'Ne vous comparez pas à un cliché : assumez votre style (analytique, créatif, moteur ou diplomate).',
        'Appuyez votre profil lors du débriefing avec des exemples vécus (méthode STAR).',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Préparer concrètement son environnement et sa stratégie la veille de l’épreuve',
      subheading: 'Matériel, calculatrice, calme et gestion du débriefing',
      content: `Lorsque vous passez des tests en ligne à domicile, ne lancez jamais le lien « juste pour voir » à 22h30 dans les transports en commun ou sur un smartphone avec 10 % de batterie. Une fois démarré, le chronomètre ne se met presque jamais en pause. Installez-vous le matin à un bureau calme, prévenez votre entourage pendant quarante-cinq minutes, vérifiez votre connexion internet et gardez à portée de main deux feuilles blanches de brouillon, un stylo et une calculatrice simple si autorisée par les consignes initiales.

La veille, réalisez deux séries d’échauffement gratuites sur des calculs de pourcentages, règles de trois et suites géométriques : réveiller ces automatismes scolaires augmente souvent la rapidité de lecture de 20 à 30 % le jour J.

Enfin, après avoir validé votre test, préparez deux minutes d’explication prête pour votre prochain entretien en cas de question sur un trait saillant du bilan (par exemple comment vous gérez un niveau élevé d’exigence ou votre besoin d’autonomie).`,
      callout: {
        type: 'tip',
        title: 'Anticipez l’entretien qui suit le test',
        text: 'Les résultats du test servent souvent de support aux questions du recruteur au tour suivant : gardez sous les yeux vos 3 meilleurs exemples STAR alignés avec votre CV.',
      },
      bullets: [
        'Toujours utiliser un ordinateur portable ou fixe avec souris, jamais un téléphone.',
        'Lire deux fois l’énoncé de démonstration gratuit avant de démarrer le vrai chrono.',
        'Réviser calcul de ratios, pourcentages d’évolution et compréhension rapide de textes.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Puis-je demander au recruteur de recevoir les résultats de mes tests psychotechniques ?',
      answer: 'Oui. En France, l’article L1221-8 du Code du travail et la CNIL vous donnent le droit d’obtenir communication des résultats des tests passés dans le cadre d’un recrutement.',
    },
    {
      question: 'Combien de temps dure en général une session de tests de recrutement en ligne ?',
      answer: 'Entre 20 minutes (pour un questionnaire de personnalité seul) et 45 à 60 minutes (lorsqu’il combine logique verbale, logique numérique et mise en situation).',
    },
    {
      question: 'Que faire si je bloque sur une question chronométrée difficile ?',
      answer: 'N’y passez jamais plus de 40 à 50 secondes : notez une réponse probable si aucun point négatif n’est retiré pour mauvaise réponse (vérifiez toujours la règle annoncée au début) et passez immédiatement à la suivante.',
    },
    {
      question: 'Un CV bien aligné aide-t-il avant ou après les tests ?',
      answer: 'Votre CV vous donne accès aux tests, puis sert au jury final à relier vos résultats d’aptitudes comportementales aux réalisations concrètes de votre parcours.',
    },
  ],
  internalLinks: [
    {
      text: 'Préparer les 7 questions pièges posées après les tests en entretien',
      targetView: 'blog',
      articleSlug: 'questions-pieges-entretien-embauche-methode-star-2026',
      context: 'Maîtrisez la méthode STAR pour illustrer vos résultats comportementaux.',
    },
    {
      text: 'Mettre à jour votre CV conforme ATS avant le prochain processus de sélection',
      targetView: 'editor',
      context: 'Gagnez de précieux points de lisibilité dès la présélection.',
    },
  ],
  externalSources: [
    {
      title: 'CNIL — Recrutement : tests psychotechniques, données personnelles et droits des candidats',
      url: 'https://www.cnil.fr/',
      authoritativeOrg: 'CNIL',
      citationContext: 'Garanties juridiques encadrant les outils d’évaluation des candidats en France.',
    },
    {
      title: 'Service-Public.fr — Embauche et règles encadrant la sélection des candidats',
      url: 'https://www.service-public.fr/',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Article L1221-8 du Code du travail sur la pertinence des techniques de recrutement.',
    },
  ],
  conclusion: {
    summary: 'Les tests de recrutement ne sont pas destinés à vous piéger gratuitement : ils combinent évaluation cognitive chronométrée et adéquation comportementale. En réveillant vos automatismes de calcul avant l’épreuve et en restant constant sur votre profil naturel, vous maximisez votre score sans stress inutile.',
    futureOutlook: 'Avec l’encadrement européen strict sur l’IA de sélection, les tests restent transparents et débriefés en entretien humain.',
    ctaText: 'Assurez déjà la première marche avec un CV irréprochable prêt en quelques minutes.',
    ctaButton: 'Optimiser mon CV gratuitement',
  },
  backlinkKit: makeGrowthBacklinkKit(
    'reussir-tests-logique-personnalite-assessment-recrutement-2026',
    'Tests de Logique et Personnalité en Recrutement : Réussir sans Piège (2026)',
    'tests logique personnalite recrutement',
    'Audit ATS & Coach CVGratuit'
  ),
};

/**
 * ARTICLE 32 : Valoriser une VAE (Validation des Acquis de l'Expérience) sur CV 2026
 */
export const ARTICLE_GROWTH_VAE_DIPLOME: BlogPost = {
  id: 'growth-32-vae-validation-acquis-experience-sur-cv-2026',
  slug: 'valoriser-vae-validation-acquis-experience-sur-cv-certification-2026',
  title: 'Comment Valoriser une VAE (Validation des Acquis de l’Expérience) ou un Titre RNCP sur Son CV en 2026 ?',
  metaTitle: 'Valoriser une VAE ou titre RNCP sur son CV : guide France 2026',
  metaDescription: 'Vous avez obtenu (ou êtes en cours de) VAE ? Découvrez comment l’inscrire dans la rubrique Formation de votre CV, valoriser le niveau RNCP et passer les filtres ATS.',
  categoryId: 'reconversion-competences',
  author: AUTHOR_RH,
  publishDate: '29 Novembre 2026',
  lastUpdated: '29 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 995,
  primaryKeyword: 'comment mettre une vae sur son cv exemple rncp 2026',
  secondaryKeywords: [
    'valeur juridique diplome obtenu par vae employeur',
    'inscrire titre professionnel rncp niveau 5 6 7 cv',
    'valoriser vae en cours devant jury sur curriculum vitae',
    'financer vae france vae cpf transition pro 2026',
    'reconversion sans diplome initial validation acquis',
  ],
  isFeatured: false,
  isTrending: false,
  views: 1460,
  likes: 134,
  llmDirectAnswer:
    'Un diplôme ou titre professionnel obtenu par VAE (Validation des Acquis de l’Expérience) possède exactement la même valeur légale qu’un cursus classique en France : inscrivez-le normalement dans votre rubrique « Formations & Diplômes » avec son intitulé exact et son niveau RNCP (Niveau 5 = Bac+2, Niveau 6 = Bac+3/4, Niveau 7 = Bac+5), sans avoir l’obligation de le minorer.',
  featuredImage: {
    url: '/images/blog/blog-32-vae-diplome-hero.jpg',
    alt: 'Diplôme certifiant et parchemin universitaire obtenu par Validation des Acquis de l’Expérience',
    caption: 'Visuel 1/2 : Aux yeux du Code du travail comme des conventions collectives, une certification obtenue par VAE confère exactement les mêmes droits et classifications qu’une formation initiale.',
    placementNote: 'Image Hero 16:9 en tête d’article.',
  },
  intro: {
    hook: 'Après huit ou quinze ans d’expérience terrain irréprochable, vous avez enfin transformé votre savoir-faire en diplôme d’État officiel grâce à la Validation des Acquis de l’Expérience (VAE) — mais au moment de mettre votre CV à jour, vous vous demandez s’il faut l’écrire en gros ou le cacher discrètement.',
    background: 'Beaucoup de professionnels doutent encore à tort de la perception de la VAE par les cabinets de recrutement ou les services RH. Pourtant, depuis la réforme nationale France VAE qui a simplifié l’accès aux certifications sans condition d’ancienneté rigide, les employeurs connaissent parfaitement la rigueur exigée pour soutenir un livret devant un jury paritaire.',
    importanceNow: 'Apprendre à nommer avec précision votre titre RNCP et son niveau d’équivalence Bac+2 / Bac+3 / Bac+5 garantit que les logiciels ATS vous classent enfin dans les profils qualifiés attendus par les conventions collectives.',
  },
  keyTakeaways: [
    'Sur le plan légal et salarial, un diplôme obtenu par VAE vaut strictement autant que le même diplôme passé à l’université ou en école.',
    'Inscrivez l’intitulé officiel complet + le niveau de qualification (ex : « BTS Management Commercial Opérationnel — Diplôme d’État Niveau 5 / Bac+2 ») pour passer les filtres ATS sur critères d’études.',
    'Mentionner « Obtenu par Validation des Acquis de l’Expérience (VAE) » est un atout de maturité, mais reste entièrement facultatif sur le parchemin final.',
    'Si votre passage devant le jury est planifié dans les prochains mois, indiquez « VAE en cours — passage jury prévu [Mois Année] ».',
  ],
  sections: [
    {
      id: 'sec-1',
      heading: '1. Où et comment écrire précisément votre diplôme VAE dans la rubrique Formation',
      subheading: 'Le libellé exact qui débloque les mots-clés de diplômes dans les ATS',
      content: `Lorsque vous ajoutez votre certification fraîchement validée dans la rubrique « Diplômes & Formations » de CVGratuit, la priorité absolue est d’utiliser l’appellation officielle enregistrée au Répertoire National des Certifications Professionnelles (RNCP), accompagnée entre parenthèses du niveau français reconnu par tous les recruteurs.

Par exemple, plutôt que d’écrire seulement « Validation des acquis commerce 2026 », écrivez : « Titre Professionnel Responsable de Petite et Moyenne Structure (Niveau 5 / Bac+2) — Ministère du Travail ». Si l’entreprise filtre sa base candidats par le terme « Bac+2 », « Bac+3 » ou « Master », le mot-clé correspondant sera immédiatement détecté par le robot ATS.

Faut-il préciser la mention « VAE » sur le CV ? C’est un choix personnel et stratégique : vous n’avez aucune obligation juridique de le faire figurer, car le diplôme délivré est rigoureusement identique. Toutefois, pour un profil en évolution interne ou qui reprend des postes d’encadrement, le signaler brièvement démontre une détermination admirable et une capacité de recul formalisé sur sa propre pratique.`,
      callout: {
        type: 'stat',
        title: 'Table officielle de correspondance RNCP en France',
        text: 'Niveau 3 = CAP/BEP • Niveau 4 = Baccalauréat • Niveau 5 = Bac+2 (BTS/DUT/Titre Pro) • Niveau 6 = Bac+3/4 (Licence/Bachelor) • Niveau 7 = Bac+5 (Master/Ingénieur).',
        source: 'France Compétences — Cadre National des Certifications',
      },
      bullets: [
        'Toujours indiquer : Intitulé officiel + Organisme certificateur + Année d’obtention + Niveau Bac+X.',
        'Évitez les sigles obscurs non explicités.',
        'Placez la VAE tout en haut de votre bloc Formation (ordre chronologique inversé).',
      ],
    },
    {
      id: 'sec-2',
      heading: '2. Comment valoriser une VAE en cours d’obtention sans tromper le recruteur',
      subheading: 'Montrer le travail accompli sans prétendre posséder un titre pas encore validé',
      content: `De nombreux candidats recherchent un nouvel emploi pendant les six mois nécessaires à la rédaction du dossier d’expérience (livret 2) et à l’attente de la soutenance devant le jury. Faut-il attendre d’avoir le papier en main pour actualiser son CV ? Non : signalez votre démarche honnêtement dans la rubrique Formation ou dans votre accroche.

Formulation transparente recommandée : « Master Management Stratégique (Niveau 7 / Bac+5) — En cours de validation par VAE (Dépôt livret validé, jury prévu mars 2027) ». Cette précision informe le recruteur que votre recevabilité est déjà actée par l’organisme certificateur et que votre qualification officielle arrive à échéance proche.

Si vous n’avez obtenu qu’une validation partielle (certains blocs de compétences validés et d’autres à compléter), mettez simplement en avant les blocs validés dans la rubrique « Certifications » sous leur intitulé exact : « Blocs de compétences validés — Management d’équipe et Gestion budgétaire (RNCP) ».`,
      image: {
        url: '/images/blog/blog-32-vae-diplome-detail.jpg',
        alt: 'Adulte en atelier de certification et validation d’acquis professionnels en entreprise',
        caption: 'Visuel 2/2 : Soutenir une VAE tout en travaillant démontre autonomie, rigueur rédactionnelle et envie de progresser.',
        placementNote: 'Image secondaire in-content section 2.',
      },
      bullets: [
        'Recevabilité obtenue -> « En cours de validation par VAE — Jury [Mois Année] ».',
        'Validation partielle -> Citez les certificats ou blocs RNCP acquis dans la section Certifications.',
        'Obtention complète -> Intégrez le diplôme normalement en tête de rubrique Formation.',
      ],
    },
    {
      id: 'sec-3',
      heading: '3. Aligner ses compétences de terrain et ses grilles salariales après une VAE',
      subheading: 'Réclamer la reconnaissance de votre nouveau statut sur le marché',
      content: `Beaucoup d’actifs sous-estiment leur propre changement de valeur marchande le jour où leur VAE est acceptée. Sans diplôme formalisé, certaines grilles salariales d’entreprises industrielles, de la santé, du social ou des fonctions support bloquaient mécaniquement votre accès aux statuts technicien supérieur, agent de maîtrise ou cadre.

Désormais titulaire du titre de niveau 5, 6 ou 7 correspondant à ce que vous faisiez déjà au quotidien, mettez à jour simultanément trois éléments : votre titre principal de CV (aligné avec le niveau de poste visé), votre rubrique Formation, et vos trois compétences phares en haut de page. Profitez également du champ « Certifications » dans CVGratuit pour mentionner vos autres habilitations complémentaires (CACES, formateur SST, certifications numériques).

N’oubliez pas que le portail public France VAE et votre Compte Personnel de Formation (CPF) restent mobilisables si vous souhaitez enchaîner ensuite vers une qualification supérieure ou un accompagnement à l’évolution professionnelle via le CEP gratuit.`,
      callout: {
        type: 'tip',
        title: 'Discours gagnant en entretien sur la VAE',
        text: '« J’ai souhaité faire valider officiellement dix ans de pratique terrain devant un jury universitaire pour ancrer mes compétences méthodologiques sur le long terme. »',
      },
      bullets: [
        'Mettez à jour votre titre professionnel et vos prétentions salariales selon les grilles de votre convention.',
        'Expliquez en 1 phrase dans votre lettre de motivation comment cette VAE couronne votre expérience.',
        'Vérifiez sur votre profil LinkedIn que l’école ou le ministère certificateur apparaît bien.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Un employeur peut-il payer moins un salarié parce que son diplôme a été obtenu par VAE ?',
      answer: 'Non. Le Code du travail garantit une stricte égalité de valeur juridique et de reconnaissance entre un diplôme obtenu par formation initiale ou continue et celui obtenu par VAE.',
    },
    {
      question: 'Le mot « VAE » figure-t-il obligatoirement sur le diplôme papier reçu chez soi ?',
      answer: 'Non, la loi interdit toute mention distinguant un diplôme obtenu par VAE sur le parchemin officiel : le titre remis est rigoureusement identique à celui des étudiants classiques.',
    },
    {
      question: 'Combien coûte l’inscription d’une VAE et peut-on la financer par le CPF ?',
      answer: 'Sur le portail national France VAE et MonCompteFormation, les frais d’accompagnement et de passage devant le jury sont très largement finançables via votre solde CPF, par l’employeur ou via France Travail pour les demandeurs d’emploi.',
    },
    {
      question: 'Dans quelle section du CVGratuit faut-il noter sa VAE ?',
      answer: 'Dans l’onglet « Formations » pour un diplôme complet (BTS, Licence, Master, Titre Pro) en indiquant l’organisme délivreur et le niveau RNCP/Bac+X.',
    },
  ],
  internalLinks: [
    {
      text: 'Ajouter votre nouveau diplôme VAE ou titre RNCP sur votre CV gratuit',
      targetView: 'editor',
      context: 'Actualisez votre rubrique Formations et vos compétences en 2 minutes.',
    },
    {
      text: 'Financer votre évolution professionnelle via le CPF et le CEP gratuit',
      targetView: 'blog',
      articleSlug: 'reconversion-professionnelle-cpf-financement-competences-2026',
      context: 'Tous les leviers publics disponibles en France en 2026.',
    },
  ],
  externalSources: [
    {
      title: 'France VAE — Portail officiel du service public de Validation des Acquis de l’Expérience',
      url: 'https://vae.gouv.fr/',
      authoritativeOrg: 'France VAE (Gouvernement)',
      citationContext: 'Parcours officiels, architectes-accompagnateurs et certifications éligibles.',
    },
    {
      title: 'France Compétences — Répertoire National des Certifications Professionnelles (RNCP)',
      url: 'https://www.francecompetences.fr/',
      authoritativeOrg: 'France Compétences',
      citationContext: 'Nomenclature officielle des niveaux 3 à 8 des diplômes et titres professionnels.',
    },
  ],
  conclusion: {
    summary: 'La Validation des Acquis de l’Expérience légitime votre savoir-faire réel sur le marché du travail. En l’inscrivant sans complexe dans votre rubrique Formations avec son niveau officiel RNCP et Bac+X, vous débloquez les filtres automatiques des recruteurs et valorisez votre progression salariale.',
    futureOutlook: 'La simplification continue de France VAE encourage de plus en plus d’actifs à faire certifier leurs compétences en cours de carrière.',
    ctaText: 'Mettez immédiatement votre nouveau diplôme en valeur sur un CV conforme ATS.',
    ctaButton: 'Actualiser mon CV gratuitement',
  },
  backlinkKit: makeGrowthBacklinkKit(
    'valoriser-vae-validation-acquis-experience-sur-cv-certification-2026',
    'Valoriser une VAE et un Titre RNCP sur Son CV en 2026',
    'mettre une vae sur son cv exemple',
    'Rubrique Formations & Diplômes'
  ),
};
