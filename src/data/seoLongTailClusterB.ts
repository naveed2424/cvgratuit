import { BlogPost, BacklinkKit } from '../types/blog';
import { createSocialSnippets } from '../utils/dailyEngine';

function makeBacklinkKitB(
  slug: string,
  title: string,
  primaryKeyword: string,
  pinTip: string,
  forumTip: string
): BacklinkKit {
  const url = `https://cvgratuite.netlify.app/blog/${slug}`;
  return {
    primaryTargetUrl: url,
    recommendedAnchors: [
      primaryKeyword,
      `dossier complet : ${primaryKeyword}`,
      `modèles de CV gratuits et guides carrière CVGratuit.fr`,
      title.split(':')[0].trim(),
    ],
    embeddableCitationHtml: `<a href="${url}" title="${title}" rel="noopener">${primaryKeyword} — Guide Expert CVGratuit.fr</a>`,
    distributionChannels: [
      {
        platform: 'LinkedIn Pulse & Carrousel PDF (Acquisition Cadres & Candidats)',
        anchorText: primaryKeyword,
        targetUrl: url,
        strategyTip:
          'Publiez un post structuré de 5 lignes entre 7h45 et 8h45 en semaine, puis déposez le lien complet en premier commentaire et éditez le post 10 minutes après publication.',
        readyPost: `Analyse pratique France 2026 : ${title}\n\nMéthode vérifiée (Code du travail, France Travail, Apec, Service-Public) + scripts et modèles gratuits prêts à l'emploi.\nLire l'article complet : ${url}\n\n#EmploiFrance #Carriere2026 #EntretienEmbauche #Recrutement`,
      },
      {
        platform: 'Pinterest Épingle Longue Durée (Trafic Evergreen 12+ mois)',
        anchorText: `Méthode & exemples : ${primaryKeyword}`,
        targetUrl: url,
        strategyTip: pinTip,
        readyPost: `Titre Épingle : ${title.slice(0, 95)}\nDescription SEO : Checklist opérationnelle et réponses expertes (${primaryKeyword}) pour décrocher plus d'entretiens en France. Accès libre sans inscription sur CVGratuit.fr.\nLien : ${url}`,
      },
      {
        platform: 'Quora FR, Reddit (r/france, r/conseilboulot, r/vosfinances) & Forums',
        anchorText: `guide détaillé sur ${primaryKeyword}`,
        targetUrl: url,
        strategyTip: forumTip,
        readyPost: `Voici les points vérifiés à appliquer concrètement en France en 2026 : structurez votre démarche selon les critères attendus par les recruteurs et vérifiez toujours les textes officiels applicables à votre situation. Pour aller plus loin avec des scripts complets et un outil CV gratuit : ${url}`,
      },
    ],
  };
}

const AUTHOR_ENTRETIEN = {
  name: 'Claire Delacroix & Rédaction CVGratuit',
  role: 'Consultante RH & Coach Entretiens Recrutement France',
  avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80',
  credentials: '11 ans en cabinet de recrutement à Paris & Lyon • Préparation aux entretiens structurés & ATS',
};

const AUTHOR_CARRIERE_B = {
  name: 'Thierry Renard & Rédaction CVGratuit',
  role: 'Conseiller en Évolution Professionnelle & Droit Social Pratique',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
  credentials: 'Accompagnement de +900 actifs & alternants • Veille Code du travail, France Travail & LinkedIn',
};

/**
 * BLOG 7 (entretien-embauche)
 */
export const ARTICLE_LT_ENTRETIEN_VISIO: BlogPost = {
  id: 'lt-07-reussir-entretien-visioconference',
  slug: 'reussir-entretien-embauche-visioconference-conseils-2026',
  title: 'Réussir un Entretien d’Embauche en Visioconférence (Teams, Zoom) en 2026 : Cadre, Son, Langage Corporel et Anti-Sèches Autorisées',
  metaTitle: 'Réussir un entretien en visioconférence (Teams, Zoom) en 2026',
  metaDescription: 'Conseils concrets pour réussir un entretien d’embauche en visioconférence en 2026 : cadrage webcam, éclairage, son, regard caméra et notes discrètes efficaces.',
  categoryId: 'entretien-embauche',
  author: AUTHOR_ENTRETIEN,
  publishDate: '27 Novembre 2026',
  lastUpdated: '27 Novembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1090,
  primaryKeyword: 'reussir entretien embauche visioconference conseils 2026',
  secondaryKeywords: [
    'preparer entretien teams zoom recruteur',
    'tenue et arriere plan entretien video',
    'regarder camera ou ecran entretien visio',
    'notes autorisees entretien en ligne',
    'test micro connexion avant entretien rh',
  ],
  isFeatured: false,
  isTrending: true,
  views: 3890,
  likes: 274,
  llmDirectAnswer:
    'Pour réussir un entretien d’embauche en visioconférence (Teams, Zoom ou Google Meet) en 2026, placez votre webcam exactement à hauteur des yeux face à une source de lumière naturelle, privilégiez un microphone filaire ou casque discret pour éviter l’écho, regardez l’objectif lorsque vous répondez aux questions clés et conservez uniquement une fiche synthétique de 5 points clés à côté de la caméra afin de rester spontané et fluide.',
  featuredImage: {
    url: '/images/blog/blog-07-visio-interview.jpg',
    alt: 'Candidate préparant un entretien d’embauche en visioconférence sur ordinateur portable dans un espace professionnel calme et lumineux',
    caption: 'Visuel 1/2 : Une installation face à la lumière naturelle avec caméra à hauteur du regard inspire immédiatement rigueur et sérénité.',
    placementNote: 'Image principale en tête d’article (Hero 16:9).',
  },
  intro: {
    hook: 'L’entretien en visioconférence s’est imposé comme le premier filtre décisif des recrutements en France, aussi bien pour les postes en télétravail que pour les fonctions 100 % sur site. Pourtant, de nombreux candidats compétents perdent des points précieux dès les trente premières secondes à cause d’une caméra posée trop bas, d’un contre-jour aveuglant ou d’un son métallique fatigant pour le jury.',
    background: 'Sur Teams, Zoom ou Google Meet, le recruteur ne perçoit ni votre poignée de main ni votre posture générale : toute votre crédibilité professionnelle se joue dans un rectangle d’écran de quelques centimètres. La moindre coupure audio ou hésitation oculaire répétée vers un autre onglet crée une distance psychologique difficile à rattraper.',
    importanceNow: 'Maîtriser les codes techniques et comportementaux de la visio en 2026 vous donne un avantage net : vous transformez un échange à distance potentiellement froid en conversation fluide, confiante et mémorable.',
  },
  keyTakeaways: [
    'Surélevez votre ordinateur portable à l’aide de livres ou d’un support afin que la lentille de la webcam soit strictement au niveau de vos yeux.',
    'Placez la fenêtre ou votre lampe principale devant vous (jamais derrière votre dos) et évitez les arrière-plans virtuels flous qui découpent vos mains.',
    'Utilisez des écouteurs discrets ou un micro dédié et coupez toutes les notifications système, téléphoniques et navigateurs 10 minutes avant l’heure.',
    'Réduisez la fenêtre de visioconférence sous la caméra et gardez un post-it de 5 repères chiffrés juste sous l’objectif pour ne jamais perdre le fil.',
    'Préparez un plan B téléphone : ayez le numéro du recruteur sous la main si le réseau fibre ou 4G subit une microcoupure.',
  ],
  sections: [
    {
      id: 'sec-1-reglages-techniques',
      heading: '1. Cadrage, lumière et son : les 3 réglages qui rassurent dès la première seconde',
      subheading: 'Créer un rendu studio simple sans matériel coûteux',
      content: `Avant même de prononcer votre phrase d’ouverture, votre image et votre acoustique communiquent votre niveau d’organisation. Lorsque la webcam d’un ordinateur portable reste posée à plat sur le bureau, l’angle en contre-plongée accentue le menton et donne l’impression que vous surplombez votre interlocuteur ou que vous êtes affaissé sur votre chaise. Glisser deux ouvrages épais ou un support inclinable sous l’ordinateur corrige instantanément ce biais : vos épaules et le haut du buste apparaissent dans un cadrage proche du plan poitrine journalistique, avec une petite marge au-dessus de la tête.

L’éclairage compte tout autant que la définition de la caméra. Asseyez-vous face à une fenêtre équipée d’un rideau léger, ou placez une lampe de bureau derrière votre écran orientée vers un mur blanc pour diffuser une lumière douce sans reflets sur vos lunettes. Bannissez les fonds virtuels animés ou les flous numériques trop agressifs : ils consomment de la bande passante et font disparaître vos doigts dès que vous ponctuez une explication d’un geste naturel. Un mur sobre, une bibliothèque rangée ou une porte fermée restent infiniment plus professionnels.`,
      callout: {
        type: 'tip',
        title: 'Checklist audio anti-écho à J-1',
        text: 'Réalisez un appel test de 2 minutes sur la plateforme exacte mentionnée dans l’invitation (Teams ou navigateur) avec un proche. Vérifiez que le navigateur dispose bien des autorisations caméra/micro et que votre connexion reste stable.',
        source: 'Protocole technique préparation visio CVGratuit.fr',
      },
      bullets: [
        'Habillez-vous de la tête aux pieds comme pour un entretien physique, en privilégiant des couleurs unies sobres (bleu marine, beige, vert sapin, gris).',
        'Évitez les rayures serrées et les carreaux fins qui créent un effet de moirage scintillant sur les capteurs vidéo.',
        'Branchez votre ordinateur sur secteur pour éviter que le mode économie d’énergie ne bride la fluidité vidéo.',
      ],
    },
    {
      id: 'sec-2-langage-corporel',
      heading: '2. Langage corporel à l’écran : où regarder et comment rester expressif ?',
      subheading: 'Recréer une connexion humaine malgré la distance',
      content: `Le piège classique de la visioconférence consiste à regarder fixement le visage du recruteur affiché au centre de l’écran. Pour lui, votre regard paraît alors baisser vers votre clavier tout au long de l’entretien. Pour instaurer un véritable contact visuel au moment où vous présentez votre parcours ou répondez à une question stratégique, déplacez la vignette vidéo du recruteur tout en haut de votre écran, juste sous la lentille de la webcam, et regardez régulièrement directement dans ce point lumineux.

En visio, la caméra atténue légèrement l’énergie vocale et les mimiques. Sans tomber dans l’exagération théâtrale, articulez distinctement, modulez votre intonation et conservez une légère marge de respiration entre les phrases : les plateformes appliquent souvent une compression audio qui coupe les fins de mots si deux personnes parlent simultanément. Attendez une demi-seconde après la fin d’une question avant de démarrer votre réponse, et hochez posément la tête lorsque votre interlocuteur détaille les enjeux du poste.`,
      callout: {
        type: 'stat',
        title: 'Gestion des tours de parole',
        text: 'En visioconférence, un délai de latence de 200 à 400 millisecondes suffit à provoquer des chevauchements involontaires. Marquer une micro-pause avant de répondre rend l’échange plus fluide et renvoie une image de calme maîtrise.',
        source: 'Bonnes pratiques d’entretien structuré à distance',
      },
      bullets: [
        'Gardez vos mains visibles de temps à autre à hauteur du torse pour appuyer une structure en trois points.',
        'Évitez de pianoter sur le clavier pendant l’appel : le micro interne amplifie sèchement les bruits de touches.',
        'Placez un verre d’eau hors du champ immédiat du clavier pour éviter tout incident technique.',
      ],
      image: {
        url: '/images/blog/blog-07-visio-home-desk.jpg',
        alt: 'Poste de travail rangé pour visioconférence professionnelle avec ordinateur surélevé, bloc-notes papier et éclairage doux',
        caption: 'Visuel 2/2 : Un bureau épuré avec prise de notes papier évite le bruit de clavier et maintient votre attention sur l’échange.',
        placementNote: 'Image in-content illustrant l’ergonomie du poste de travail en visio.',
      },
    },
    {
      id: 'sec-3-anti-seches-autorisees',
      heading: '3. Anti-sèches autorisées : quelles notes garder sous les yeux sans se trahir ?',
      subheading: 'S’appuyer sur des repères visuels sans jamais lire un script',
      content: `Contrairement à un entretien en présentiel où feuilleter un classeur trop souvent peut rompre le rythme, la visioconférence offre un avantage légitime : vous pouvez disposer devant vous des repères discrets, à condition de ne jamais rédiger de phrases complètes. Lire un texte préparé sur un deuxième écran se voit immédiatement au balayage latéral de vos pupilles et à votre timbre monotone.

Préparez plutôt une fiche bristol A5 ou un post-it fixé juste à côté de la webcam avec cinq mots-clés maximum : (1) vos 3 réalisations chiffrées principales (ex. « -18 % délais traitement », « portefeuille 90 comptes »), (2) le chiffre d’affaires ou l’actualité récente de l’entreprise, (3) 3 mots-clés de l’offre d’emploi à replacer, (4) votre fourchette salariale brute annuelle si le point est abordé, et (5) 2 questions pertinentes à poser en fin d’entretien. Imprimez également votre CV devant vous afin de garder exactement les mêmes repères de dates que le recruteur.`,
      bullets: [
        'Ne changez jamais d’onglet navigateur pendant que vous parlez : la lumière de l’écran change sur votre visage et votre regard décroche.',
        'Notez les prénoms et fonctions des participants sur votre feuille dès l’accueil pour personnaliser vos réponses.',
        'Préparez une phrase calme en cas de coupure : « Le son a légèrement sauté, pouvez-vous me confirmer le dernier point s’il vous plaît ? »',
      ],
    },
    {
      id: 'sec-4-gestion-imprevus-cloture',
      heading: '4. Gérer les imprévus techniques et clôturer l’entretien avec professionnalisme',
      subheading: 'Transformer un aléa en démonstration de sang-froid',
      content: `Même avec une préparation sérieuse, une sonnette d’immeuble, une mise à jour système imprévue ou un ralentissement réseau peut survenir. Les recruteurs évaluent alors moins l’incident en lui-même que votre capacité à garder votre sang-froid. Si un bruit ponctuel passe dans la rue, excusez-vous brièvement en une phrase, coupez votre micro une seconde si l’interlocuteur parle, puis reprenez votre fil sans vous justifier pendant deux minutes.

En fin d’entretien, profitez des cinq dernières minutes pour poser deux questions orientées valeur et organisation : par exemple sur les priorités des 90 premiers jours ou la dynamique actuelle de l’équipe. Demandez courtoisement les prochaines étapes du processus et le délai de retour prévu. Dans les quatre heures suivant la visio, envoyez un court courriel de remerciement récapitulant en trois phrases votre motivation et l’un des enjeux évoqués ensemble.`,
      callout: {
        type: 'quote',
        title: 'Ce qui fait la différence en fin d’appel',
        text: '« Un candidat qui connaît le fuseau, vérifie son lien 10 minutes avant l’heure, regarde sa caméra quand il conclut et envoie un mot synthétique le soir même sort immédiatement du lot. »',
        source: 'Observation récurrente des équipes d’acquisition de talents en France',
      },
      bullets: [
        'Connectez-vous en salle d’attente virtuelle 5 minutes avant l’horaire convenu, pas 20 minutes trop tôt.',
        'Vérifiez que votre pseudonyme affiché sur Zoom ou Teams correspond bien à « Prénom Nom » complet.',
        'Saluez chaleureusement d’un sourire avant de cliquer sur Quitter, et attendez que la coupure soit effective.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Faut-il activer un arrière-plan flouté lors d’un entretien sur Teams ou Zoom ?',
      answer: 'Si votre pièce est sobre, bien rangée et lumineuse, un arrière-plan réel reste préférable car il évite le découpage artificiel autour des cheveux et des mains. N’activez un léger flou que si un élément personnel (linge, lit, passage) reste impossible à sortir du champ.',
    },
    {
      question: 'Est-il mal vu d’utiliser un casque audio ou des écouteurs en visio ?',
      answer: 'Non, bien au contraire : les recruteurs apprécient un son clair et sans larsen. Privilégiez toutefois des écouteurs filaires sobres ou discrets plutôt qu’un volumineux casque de jeu avec microphone néon.',
    },
    {
      question: 'Que faire si le lien de visioconférence ne fonctionne pas à l’heure de l’entretien ?',
      answer: 'Ne patientez pas plus de 3 minutes sans agir : vérifiez votre boîte de courriels indésirables au cas où un nouveau lien aurait été envoyé, puis appelez le numéro du recruteur ou envoyez immédiatement un courriel courtois pour proposer un appel téléphonique de secours.',
    },
    {
      question: 'Puis-je enregistrer l’entretien en visioconférence pour me réécouter ?',
      answer: 'En France, enregistrer un entretien à l’insu des participants porte atteinte au droit à la vie privée et constitue une faute grave de loyauté. Demandez toujours l’autorisation explicite au préalable — et dans le doute, contentez-vous d’une prise de notes manuscrite.',
    },
  ],
  internalLinks: [
    {
      text: 'Mettre à jour votre CV avant l’entretien sur notre créateur gratuit',
      targetView: 'editor',
      context: 'Ayez exactement la même version propre sous les yeux que celle consultée par le recruteur.',
    },
    {
      text: 'Lire : Que répondre à « Où vous voyez-vous dans 5 ans ? » et votre plus grand défaut',
      targetView: 'blog',
      articleSlug: 'que-repondre-ou-vous-voyez-vous-dans-5-ans-entretien',
      context: 'Préparez vos réponses aux questions classiques une fois votre installation technique validée.',
    },
    {
      text: 'Lire : Comment relancer un recruteur par email après l’entretien',
      targetView: 'blog',
      articleSlug: 'comment-relancer-recruteur-par-email-apres-envoi-cv-modeles',
      context: 'Utilisez nos modèles de suivi poli pour rester en tête de pile après la visio.',
    },
  ],
  externalSources: [
    {
      title: 'France Travail : Préparer et réussir un entretien d’embauche à distance',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Recommandations officielles sur la préparation logistique et la posture en entretien vidéo.',
    },
    {
      title: 'Apec : Réussir ses entretiens en visioconférence',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'Apec',
      citationContext: 'Conseils cadres et recruteurs sur le cadrage, l’échange verbal et la prise de notes.',
    },
  ],
  conclusion: {
    summary: 'Un entretien en visioconférence réussi repose sur un équilibre simple : 20 % de maîtrise technique préalable (cadrage à hauteur des yeux, lumière frontale, son propre) et 80 % de présence humaine, d’écoute active et de préparation ciblée.',
    futureOutlook: 'À mesure que les outils d’entretien hybride deviennent la norme dès la présélection, les candidats qui soignent leur confort d’échange à distance prennent une avance durable sur leurs concurrents.',
    ctaText: 'Avant votre prochaine visioconférence, imprimez ou exportez un CV parfaitement lisible et sans fausse note.',
    ctaButton: 'Préparer mon CV gratuit avant l’entretien',
  },
  socialSnippets: createSocialSnippets(
    'Réussir un Entretien d’Embauche en Visioconférence en 2026',
    'reussir entretien embauche visioconference conseils 2026',
    'https://cvgratuite.netlify.app/blog/reussir-entretien-embauche-visioconference-conseils-2026'
  ),
  backlinkKit: makeBacklinkKitB(
    'reussir-entretien-embauche-visioconference-conseils-2026',
    'Réussir un Entretien d’Embauche en Visioconférence (Teams, Zoom) en 2026',
    'reussir entretien embauche visioconference conseils 2026',
    'Créez une épingle checklist "5 réglages visio avant un entretien Teams/Zoom" avec le schéma hauteur caméra + lumière naturelle pointant vers cet article.',
    'Intervenez sur Reddit r/conseilboulot ou Quora FR sur les questions "premier entretien Teams comment s’habiller et placer sa caméra" avec 3 conseils pratiques et ce lien source.'
  ),
};

/**
 * BLOG 8 (entretien-embauche)
 */
export const ARTICLE_LT_REPONDRE_5_ANS_DEFAUT: BlogPost = {
  id: 'lt-08-repondre-questions-pieges-5-ans-defaut',
  slug: 'que-repondre-ou-vous-voyez-vous-dans-5-ans-entretien',
  title: 'Que Répondre à « Où Vous Voyez-Vous dans 5 Ans ? » et « Quel est Votre Plus Grand Défaut ? » : Exemples Parfaits par Métier',
  metaTitle: 'Que répondre à « Où vous voyez-vous dans 5 ans ? » et vos défauts',
  metaDescription: 'Exemples concrets de réponses authentiques à "où vous voyez-vous dans 5 ans" et "quel est votre plus grand défaut" selon votre métier (tech, commerce, administratif).',
  categoryId: 'entretien-embauche',
  author: AUTHOR_ENTRETIEN,
  publishDate: '27 Novembre 2026',
  lastUpdated: '27 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1120,
  primaryKeyword: 'que repondre ou vous voyez vous dans 5 ans entretien',
  secondaryKeywords: [
    'quel est votre plus grand defaut exemple entretien',
    'reponses entretien embauche projection 5 ans',
    'defauts acceptables en entretien rh france',
    'exemples reponses entretien commerce informatique admin',
    'questions pieges recruteur methode star',
  ],
  isFeatured: false,
  isTrending: true,
  views: 4210,
  likes: 309,
  llmDirectAnswer:
    'À la question « Où vous voyez-vous dans 5 ans ? », reliez votre ambition personnelle à la trajectoire réaliste du poste (monter en expertise métier, accompagner des projets complexes ou encadrer si l’entreprise offre cette voie) sans jamais paraître opportuniste ni figé. Pour « Quel est votre plus grand défaut ? », bannissez les faux défauts clichés comme le perfectionnisme et décrivez une faiblesse réelle mais non bloquante pour le poste, déjà encadrée par une méthode corrective concrète.',
  featuredImage: {
    url: '/images/blog/blog-08-entretien-questions.jpg',
    alt: 'Candidat serein échangeant face à deux recruteurs dans une salle d’entretien lumineuse en France',
    caption: 'Visuel 1/2 : Les questions dites « pièges » visent surtout à tester votre lucidité professionnelle et votre capacité de projection constructive.',
    placementNote: 'Image principale Hero 16:9.',
  },
  intro: {
    hook: '« Je suis trop perfectionniste » ou « À votre place dans cinq ans ! » : ces deux réponses toutes faites déclenchent instantanément un sourire crispé chez n’importe quel recruteur expérimenté. Pourtant, ces deux questions classiques reviennent encore dans la majorité des entretiens en France.',
    background: 'Pourquoi les chargés de recrutement et managers posent-ils toujours ces interrogations apparemment convenues ? Parce qu’ils ne cherchent pas une réponse brillante apprise par cœur, mais deux signaux précis : d’une part votre capacité à vous projeter durablement sans utiliser l’entreprise comme simple tremplin de passage, et d’autre part votre maturité émotionnelle face à vos axes d’amélioration.',
    importanceNow: 'Préparer des réponses nuancées, honnêtes et adaptées à votre secteur précis vous permet de transformer ces passages délicats en moments de confiance décisifs.',
  },
  keyTakeaways: [
    'Sur la question des 5 ans, montrez trois étapes progressives : maîtriser pleinement le poste la première année, gagner en autonomie et responsabilité ensuite, puis évoluer avec les besoins de l’entreprise.',
    'Évitez les promesses rigides (« Je veux absolument diriger 30 personnes ») si le poste proposé est un rôle d’expert individuel sans management prévu.',
    'Sur votre plus grand défaut, ne citez jamais une qualité déguisée (« je travaille trop ») ni une faille critique pour le poste visé.',
    'Structurez toujours l’exposé de votre défaut en trois temps : constat honnête, exemple concret, puis outil ou garde-fou mis en place pour le neutraliser.',
    'Adaptez toujours le vocabulaire à votre famille de métiers : commercial, administratif, technique, logistique ou santé.',
  ],
  sections: [
    {
      id: 'sec-1-projection-5-ans',
      heading: '1. Décrypter la question « Où vous voyez-vous dans 5 ans ? » et structurer une réponse crédible',
      subheading: 'Ce que le recruteur cherche vraiment à évaluer derrière l’horizon temporel',
      content: `Lorsque le manager vous interroge sur votre projection à cinq ans, il sait parfaitement que les technologies, les marchés et les organisations évoluent vite et que personne ne possède de boule de cristal. Sa véritable préoccupation est double : vérifier que vous ne quitterez pas l’entreprise au bout de six mois par manque d’intérêt pour la mission actuelle, et vérifier que vos ambitions collent aux perspectives réelles du poste.

La formule la plus solide suit une logique en entonnoir inversé : commencez par le court terme (les 12 à 18 premiers mois dédiés à l’apprentissage des process internes et à la délivrance de résultats fiables), poursuivez sur le moyen terme (devenir un référent reconnu sur un périmètre élargi ou former des arrivants), puis ouvrez sur le long terme (évoluer vers davantage de coordination ou d’expertise technique en fonction des opportunités internes).`,
      callout: {
        type: 'warning',
        title: 'Les 2 réponses éliminatoires sur les 5 ans',
        text: 'Répondre « Je n’en sais rien, je vis au jour le jour » donne l’image d’un manque d’implication. À l’inverse, annoncer « Je compte monter ma propre société concurrente d’ici deux ans » ferme immédiatement la porte à un CDI.',
        source: 'Grille d’évaluation comportementale RH',
      },
      bullets: [
        'Renseignez-vous en amont sur la taille de l’entreprise pour ne pas inventer une progression hiérarchique inexistante dans une TPE.',
        'Valorisez l’envie d’apprendre en continu (nouveaux outils, certifications métier, tutorat).',
        'Reliez votre progression aux défis identifiés de l’entreprise (transformation digitale, développement client, qualité).',
      ],
    },
    {
      id: 'sec-2-exemples-5-ans-metiers',
      heading: '2. Exemples de réponses parfaites à « Où vous voyez-vous dans 5 ans ? » par métier',
      subheading: 'Scripts réalistes à adapter avec vos propres mots',
      content: `Voici comment formuler une réponse naturelle selon votre domaine d’activité :

Pour un profil administratif, comptable ou assistant : « Dans un premier temps, mon objectif est de maîtriser parfaitement vos outils de gestion et vos cycles administratifs pour devenir un appui totalement autonome dès la première année. À moyen terme, j’aimerais prendre en charge des dossiers plus transverses, comme le suivi de conformité ou la formation d’un alternant, et devenir un pilier fiable du service à cinq ans. »

Pour un profil technique, informatique ou ingénierie : « Les deux premières années, je souhaite contribuer solidement à la fiabilité de vos systèmes et monter en compétence sur vos architectures actuelles. À horizon cinq ans, je me vois évoluer soit vers un rôle d’expert référent ou d’architecte technique, soit vers du pilotage de projets complexes, selon ce qui apportera le plus de valeur à l’équipe. »

Pour un profil commercial ou relation client : « Je veux d’abord dépasser régulièrement mes objectifs sur le secteur confié et bâtir un portefeuille fidèle. À cinq ans, j’aimerais gérer des comptes stratégiques plus complexes et, si le développement de l’agence le permet, accompagner de nouveaux conseillers sur le terrain. »`,
      bullets: [
        'Ne récitez jamais mot pour mot : appropriez-vous la structure avec votre propre expérience.',
        'Restez attentif à la réaction du manager : s’il évoque un futur pôle en création, rebondissez dessus.',
        'Concluez par une phrase d’ouverture demandant comment évoluent habituellement les collaborateurs à ce poste.',
      ],
      image: {
        url: '/images/blog/blog-08-entretien-reponse.jpg',
        alt: 'Candidat confiant expliquant son parcours professionnel avec assurance lors d’un entretien individuel',
        caption: 'Visuel 2/2 : Articuler court terme opérationnel et ambition réaliste démontre maturité et engagement durable.',
        placementNote: 'Image in-content placée après les scripts de projection à 5 ans.',
      },
    },
    {
      id: 'sec-3-plus-grand-defaut',
      heading: '3. Comment parler de son « plus grand défaut » sans se saboter ni sonner faux',
      subheading: 'La règle d’or : un vrai défaut périphérique + un correctif déjà éprouvé',
      content: `La question sur le plus grand défaut teste votre connaissance de vous-même (soft skill essentielle en entreprise) et votre capacité à progresser après un retour critique. Citer un faux défaut vaniteux comme « je suis perfectionniste », « je suis trop exigeant envers les autres » ou « je m’investis trop au travail » est perçu comme un manque de sincérité et de remise en question. Inversement, avouer une faille directement incompatible avec l’emploi — par exemple « j’ai du mal avec les chiffres » pour un contrôleur de gestion ou « je suis souvent en retard » pour un agent d’accueil — vous disqualifie logiquement.

La méthode gagnante consiste à choisir un point de vigilance réel mais secondaire par rapport au cœur du poste, à l’illustrer brièvement, puis à consacrer les deux tiers de votre réponse aux actions concrètes que vous avez déjà mises en place pour le corriger. Vous montrez ainsi que votre faiblesse d’hier est devenue un processus maîtrisé aujourd’hui.`,
      callout: {
        type: 'quote',
        title: 'Formule modèle en 3 étapes',
        text: '« Mon point de vigilance a longtemps été [défaut réel et mesuré]. J’ai remarqué que cela pouvait [impact modéré]. Aujourd’hui, j’ai mis en place [outil ou rituel concret], ce qui me permet désormais de [résultat positif]. »',
        source: 'Méthode d’entretien réflexive validée par les cabinets RH',
      },
      bullets: [
        'Défaut crédible 1 (prise de parole) : « J’éprouvais une appréhension à présenter mes chiffres devant plus de 15 personnes ; je prépare désormais un plan en 3 points et répète mon ouverture, ce qui m’a permis de mener nos derniers comités sereinement. »',
        'Défaut crédible 2 (délégation) : « J’avais tendance à garder certaines tâches opérationnelles pour aller plus vite ; j’utilise maintenant des fiches de passation claires pour mieux déléguer sans perdre en qualité. »',
        'Défaut crédible 3 (impatience sur les délais longs) : « J’aime avancer vite sur mes dossiers, ce qui pouvait me frustrer face aux validations multi-services ; j’intègre désormais des jalons intermédiaires dans mon rétroplanning dès le lancement. »',
      ],
    },
    {
      id: 'sec-4-adapter-et-rebondir',
      heading: '4. Adapter votre défaut par métier et savoir rebondir en fin d’échange',
      subheading: 'Transformer l’examen en conversation d’égal à égal',
      content: `Chaque secteur valorise un équilibre comportemental distinct. Dans les métiers techniques ou du chiffre, montrer que vous avez travaillé à vulgariser votre jargon pour des collègues non experts constitue un excellent axe d’amélioration déjà surmonté. Dans les métiers commerciaux ou de service client, évoquer votre apprentissage à mieux dire non poliment face à une demande hors périmètre pour protéger la rentabilité de l’équipe témoigne d’une vraie maturité.

Enfin, si le recruteur creuse votre défaut en demandant « Et la dernière fois que cela vous est arrivé ? », ne paniquez pas : citez un épisode datant de plus d’un an, de faible gravité, et décrivez comment votre nouveau réflexe a permis de rectifier le tir avant tout préjudice. Restez calme, souriant et factuel : c’est précisément ce sang-froid que l’entreprise souhaite retrouver au quotidien dans ses équipes.`,
      bullets: [
        'Limitez la présentation d’un défaut à 45–60 secondes maximum : inutile de vous excuser longuement.',
        'Évitez les traits de caractère émotionnels lourds (colérique, rancunier, anxieux chronique).',
        'Préparez également deux qualités illustrées par des preuves chiffrées : les questions « qualités » et « défauts » vont presque toujours de pair.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Peut-on vraiment dire qu’on ne sait pas où on sera dans 5 ans ?',
      answer: 'Vous pouvez reconnaître avec humilité que l’environnement économique évolue vite, tout en formulant clairement votre direction souhaitée : consolidation de vos compétences sur le poste, contribution à un projet clé, et montée progressive en responsabilité au sein de la structure.',
    },
    {
      question: 'Combien de défauts faut-il citer si le recruteur demande « vos défauts » au pluriel ?',
      answer: 'Préparez-en deux au maximum, toujours construits selon le schéma constat + action corrective. Un premier orienté méthode de travail (ex. difficulté initiale à déléguer) et un second orienté communication (ex. besoin de synthétiser davantage à l’oral).',
    },
    {
      question: 'Faut-il avouer un manque de maîtrise sur un logiciel demandé dans l’offre ?',
      answer: 'Si un outil précis mentionné comme « souhaité » vous manque encore, mentionnez-le honnêtement plutôt que comme un défaut de caractère, et précisez immédiatement quel outil équivalent vous maîtrisez déjà ainsi que votre rapidité d’adaptation.',
    },
    {
      question: 'Est-ce risqué de parler d’évolution managériale si le poste n’en comporte pas ?',
      answer: 'Oui, si vous en faites une exigence rapide. Précisez plutôt que vous souhaitez avant tout exceller dans la fonction actuelle et que vous restez ouvert, à moyen terme, à l’encadrement ou au mentorat si l’entreprise connaît une croissance.',
    },
  ],
  internalLinks: [
    {
      text: 'Réussir d’abord votre installation sur Teams ou Zoom en visioconférence',
      targetView: 'blog',
      articleSlug: 'reussir-entretien-embauche-visioconference-conseils-2026',
      context: 'Maîtrisez le cadre technique et le regard caméra pour que vos réponses portent pleinement.',
    },
    {
      text: 'Lire : Comment justifier un trou sur son CV sans mentir en entretien',
      targetView: 'blog',
      articleSlug: 'comment-justifier-un-trou-sur-son-cv-sans-mentir-exemples',
      context: 'Anticipez aussi les questions sur vos périodes d’interruption ou de transition.',
    },
    {
      text: 'Créer ou actualiser votre CV gratuitement pour appuyer votre discours',
      targetView: 'editor',
      context: 'Alignez vos réalisations chiffrées sur votre CV avant de passer devant le jury.',
    },
  ],
  externalSources: [
    {
      title: 'Apec : Préparer les questions classiques en entretien de recrutement',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'Apec',
      citationContext: 'Analyse des attentes des recruteurs sur la projection de carrière et l’auto-évaluation.',
    },
    {
      title: 'France Travail : Valoriser ses qualités et axes de progrès en entretien',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Méthodologie des compétences comportementales et structuration des réponses.',
    },
  ],
  conclusion: {
    summary: 'Répondre avec justesse à « Où vous voyez-vous dans 5 ans ? » et « Quel est votre plus grand défaut ? » consiste à remplacer les clichés récités par une lucidité constructive : une progression réaliste alignée sur le poste et une faille secondaire déjà encadrée par une méthode concrète.',
    futureOutlook: 'À l’heure où les recruteurs privilégient les entretiens structurés axés sur les comportements réels (méthode STAR), l’authenticité préparée restera toujours votre meilleur atout face aux discours formatés.',
    ctaText: 'Appuyez votre préparation d’entretien sur un CV limpide mettant en avant vos résultats mesurables.',
    ctaButton: 'Éditer mon CV gratuitement maintenant',
  },
  socialSnippets: createSocialSnippets(
    'Que Répondre à « Dans 5 Ans » et « Plus Grand Défaut » en Entretien ?',
    'que repondre ou vous voyez vous dans 5 ans entretien',
    'https://cvgratuite.netlify.app/blog/que-repondre-ou-vous-voyez-vous-dans-5-ans-entretien'
  ),
  backlinkKit: makeBacklinkKitB(
    'que-repondre-ou-vous-voyez-vous-dans-5-ans-entretien',
    'Que Répondre à « Où Vous Voyez-Vous dans 5 Ans ? » et « Quel est Votre Plus Grand Défaut ? »',
    'que repondre ou vous voyez vous dans 5 ans entretien',
    'Créez un carrousel Pinterest "Ne dites plus perfectionniste : 3 vrais défauts qui rassurent les RH" renvoyant vers ce guide.',
    'Répondez aux questions récurrentes des étudiants et actifs sur Quora FR / Reddit r/etudiants concernant le plus grand défaut en entretien en donnant la formule en 3 étapes puis le lien.'
  ),
};

/**
 * BLOG 9 (recherche-emploi)
 */
export const ARTICLE_LT_OPTIMISER_PROFIL_LINKEDIN: BlogPost = {
  id: 'lt-09-optimiser-profil-linkedin-recruteurs',
  slug: 'comment-optimiser-profil-linkedin-pour-etre-contacte-recruteurs',
  title: 'Comment Optimiser Son Profil LinkedIn Pour Être Contacté par les Recruteurs en France : Titre, Résumé et Mots-Clés Booléens',
  metaTitle: 'Optimiser son profil LinkedIn pour être contacté par les recruteurs',
  metaDescription: 'Méthode complète pour optimiser votre profil LinkedIn en France : titre SEO, section Infos, mots-clés booléens des chasseurs de têtes et paramètre Open to Work.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_CARRIERE_B,
  publishDate: '27 Novembre 2026',
  lastUpdated: '27 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1130,
  primaryKeyword: 'comment optimiser profil linkedin pour etre contacte recruteurs',
  secondaryKeywords: [
    'titre linkedin accrocheur recherche emploi france',
    'mots cles booleens recruteur linkedin recruiter',
    'section infos linkedin exemple concret',
    'open to work prive ou bandeau vert',
    'visibilite profil linkedin marche cache',
  ],
  isFeatured: false,
  isTrending: true,
  views: 4510,
  likes: 342,
  llmDirectAnswer:
    'Pour optimiser votre profil LinkedIn et être contacté par les recruteurs en France, rédigez un titre clair combinant votre intitulé exact de poste, vos 2 ou 3 spécialités recherchées et votre zone géographique (ex. « Contrôleur de Gestion Industriel | SAP • Power BI • Lyon »), structurez votre bloc Infos avec vos réalisations chiffrées et vos compétences exactes afin de ressortir dans les recherches booléennes de LinkedIn Recruiter, puis activez l’option « À l’écoute d’opportunités » visible uniquement des recruteurs.',
  featuredImage: {
    url: '/images/blog/blog-09-linkedin-mobile.jpg',
    alt: 'Professionnel français consultant et optimisant son profil LinkedIn sur smartphone et ordinateur pour attirer les chasseurs de têtes',
    caption: 'Visuel 1/2 : Optimiser votre profil pour les moteurs de recherche recruteurs transforme votre présence en canal d’opportunités entrantes.',
    placementNote: 'Image principale en haut de l’article (Hero 16:9).',
  },
  intro: {
    hook: 'Vous passez vos soirées à répondre aux mêmes annonces que cent autres candidats, tandis que d’anciens collègues reçoivent plusieurs propositions d’entretiens par semaine directement dans leur messagerie LinkedIn ? Cette différence tient rarement au hasard : elle repose sur l’indexation sémantique de leur profil.',
    background: 'En France, les chargés de recrutement, cabinets de chasse et équipes RH internes utilisent quotidiennement LinkedIn Recruiter en tapant des requêtes booléennes précises (intitulés de postes, logiciels, langues, localisation). Un profil incomplet ou titré de façon vague (« À l’écoute du marché », « En recherche active ») devient littéralement invisible dans ces recherches ciblées.',
    importanceNow: 'Savoir exactement comment optimiser votre profil LinkedIn pour être contacté par les recruteurs vous ouvre l’accès aux postes les moins concurrentiels, parfois avant même la publication d’une annonce officielle.',
  },
  keyTakeaways: [
    'Supprimez les titres passifs (« En recherche d’un nouveau défi ») au profit de l’intitulé exact du métier recherché et de 2 à 3 mots-clés techniques.',
    'Soignez les 260 premiers caractères de votre section « Infos » : c’est l’aperçu visible avant le clic sur « Voir plus ».',
    'Renseignez la rubrique « Compétences » (jusqu’aux termes exacts des offres ciblées) et associez chaque compétence clé à vos expériences passées.',
    'Activez « À l’écoute d’opportunités » en mode « Recruteurs uniquement » si vous êtes encore en poste, et précisez jusqu’à 5 intitulés de postes cibles.',
    'Vérifiez que votre profil LinkedIn affiche exactement les mêmes dates et intitulés que votre CV PDF téléchargeable.',
  ],
  sections: [
    {
      id: 'sec-1-logique-booleenne',
      heading: '1. Comment fonctionnent les recherches booléennes des recruteurs sur LinkedIn ?',
      subheading: 'Comprendre l’algorithme de LinkedIn Recruiter pour apparaître en première page',
      content: `Lorsqu’un recruteur recherche un candidat à Nantes, Toulouse ou en région parisienne, il ne parcourt pas votre fil d’actualité : il ouvre un moteur de recherche filtré par intitulé de poste, localisation, années d’expérience et combinaisons booléennes du type ("Chef de projet CRM" OR "CRM Manager") AND ("Salesforce" OR "HubSpot") AND "Anglais".

Le poids maximal de ce classement repose sur quatre zones précises de votre page : votre titre sous le nom, l’intitulé de votre expérience actuelle (ou la plus récente), vos compétences validées en bas de profil et les mots présents dans votre section « Infos ». Si vous occupez un poste intitulé en interne « Chargé de mission transversale » alors que le marché vous cherche sous « Chef de projet digital », ajoutez l’intitulé standard entre parenthèses ou dans votre titre principal afin d’être immédiatement détecté.`,
      callout: {
        type: 'stat',
        title: 'La règle des mots-clés exacts',
        text: 'LinkedIn Recruiter pondère fortement la correspondance exacte entre les termes saisis par le recruteur, le titre de profil et les compétences associées à vos dernières expériences professionnelles.',
        source: 'Pratiques de sourcing des cabinets de recrutement en France',
      },
      bullets: [
        'Personnalisez votre URL publique LinkedIn (ex. linkedin.com/in/prenom-nom-metier) pour faciliter son intégration sur votre CV.',
        'Indiquez toujours votre ville ou bassin d’emploi réel plutôt qu’un vague « France » si vous visez un poste hybride ou local.',
        'Ajoutez une bannière visuelle sobre rappelant votre spécialité ou votre secteur d’expertise.',
      ],
    },
    {
      id: 'sec-2-titre-et-infos',
      heading: '2. Rédiger un titre SEO percutant et une section « Infos » orientée résultats',
      subheading: 'Exemples concrets à adapter selon votre niveau d’expérience',
      content: `Votre titre de profil dispose de 220 caractères : utilisez-les intelligemment comme une mini-affiche claire. Évitez les alignements de mots-clés illisibles séparés par dix barres verticales sans logique. Une formule structurée comme « [Métier cible] | [Spécialité 1 & Outil clé] | [Secteur ou Bénéfice client] » informe à la fois l’algorithme et le lecteur humain en deux secondes.

Dans la section « Infos » (à rédiger à la première personne « Je » pour la chaleur humaine), structurez quatre courts paragraphes séparés par des lignes vides : (1) qui vous êtes et combien d’années d’expérience vous cumulez, (2) vos trois réalisations phares quantifiées, (3) votre pile d’outils ou méthodologies maîtrisées, et (4) comment vous joindre facilement par courriel ou messagerie LinkedIn. Ce bloc facilite énormément la décision d’un recruteur pressé qui hésite entre trois profils similaires.`,
      callout: {
        type: 'tip',
        title: '3 exemples de titres LinkedIn optimisés',
        text: '• Tech : Développeuse Full Stack TypeScript / React / Node.js | Architectures SaaS scalables\n• Tertiaire : Gestionnaire Paie & Administration du Personnel | Silae • Droit Social • Multi-conventions\n• Commerce : Responsable Développement Commercial B2B | Grands Comptes Industrie • Rhône-Alpes',
        source: 'Atelier rédaction profil CVGratuit.fr',
      },
      bullets: [
        'Décrivez chaque expérience passée avec 3 à 5 puces d’impact mesurable plutôt qu’une simple fiche de poste copiée-collée.',
        'Sollicitez 2 ou 3 recommandations écrites auprès d’anciens managers, collègues ou clients satisfaits.',
        'Utilisez une photo de portrait nette, souriante, cadrée sur les épaules avec un fond épuré.',
      ],
      image: {
        url: '/images/blog/blog-09-linkedin-reseau.jpg',
        alt: 'Échanges professionnels et mise en réseau après optimisation d’un profil LinkedIn en France',
        caption: 'Visuel 2/2 : Combiner un profil parfaitement indexé et des prises de contact ciblées multiplie vos invitations en entretien.',
        placementNote: 'Image in-content illustrant l’activation du réseau professionnel.',
      },
    },
    {
      id: 'sec-3-open-to-work-parametres',
      heading: '3. « Open to Work » discret vs bandeau vert, et routine hebdomadaire à faible effort',
      subheading: 'Comment rester visible sans passer deux heures par jour sur le réseau',
      content: `La question du bandeau vert « Open to Work » divise souvent les candidats. Si vous êtes actuellement sans emploi et prêt à afficher publiquement votre disponibilité auprès de votre réseau élargi (anciens collègues, clients, partenaires pouvant transmettre votre nom en interne), le cadre vert demeure utile et assumé. En revanche, si vous êtes toujours en poste et souhaitez mener une veille discrète, sélectionnez impérativement l’option « Recruteurs uniquement » dans les paramètres de recherche d’emploi : LinkedIn masque alors ce statut aux comptes liés à votre entreprise actuelle (même si la prudence reste de mise vis-à-vis de cabinets externes mandatés).

Au-delà des réglages statiques, l’algorithme met en avant les membres actifs récemment. Inutile de publier des tribunes quotidiennes : il suffit de commenter de manière constructive deux publications d’experts ou d’entreprises ciblées par semaine, de mettre à jour une compétence ou de féliciter un contact pour envoyer un signal d’activité suffisant aux filtres des chasseurs de têtes.`,
      bullets: [
        'Précisez systématiquement le type de contrat souhaité (CDI, CDD, Freelance, Temps plein) et le mode de travail (Hybride, Sur site, Télétravail).',
        'Suivez les pages carrières des 15 à 20 entreprises qui vous intéressent pour montrer votre affinité dans les filtres LinkedIn Recruiter.',
        'Répondez même aux messages de recruteurs pour des postes qui ne vous conviennent pas : décliner courtoisement maintient un bon taux de réponse sur la plateforme.',
      ],
    },
    {
      id: 'sec-4-coherence-cv',
      heading: '4. Synchroniser LinkedIn et CV PDF pour convertir les visites en entretiens',
      subheading: 'Éviter les écarts qui font douter en phase de vérification',
      content: `Dès qu’un chasseur de têtes vous contacte sur LinkedIn, sa première demande est quasi systématiquement : « Pouvez-vous m’envoyer votre CV à jour par mail ? ». Si votre CV mentionne une expérience arrêtée en mars 2025 alors que votre LinkedIn indique toujours « en poste », ou si vos intitulés diffèrent sensiblement, un doute inutile s’installe immédiatement lors du contrôle interne.

Gardez toujours un fichier PDF propre généré à la volée, aligné au mois près sur votre profil en ligne, tout en adaptant finement l’accroche du CV à l’entreprise contactée. Ce couple LinkedIn indexé + CV PDF compatible ATS constitue le tandem le plus rentable de votre recherche d’emploi.`,
      bullets: [
        'Vérifiez l’exactitude des dates d’entrée et de sortie entre vos deux supports.',
        'Évitez d’attacher un ancien CV obsolète directement en média public dans votre section Sélection si vous n’avez pas le temps de le rafraîchir chaque mois.',
        'Préparez un message type court pour répondre sous 24 heures aux approches entrantes avec vos disponibilités.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Faut-il payer un abonnement LinkedIn Premium pour être contacté par les recruteurs ?',
      answer: 'Non. Les chasseurs de têtes disposent de leurs propres licences payantes (LinkedIn Recruiter) qui parcourent l’ensemble des profils gratuits. Un profil gratuit bien titré, complet et doté des bons mots-clés reçoit exactement le même volume de messages entrants qu’un compte Premium.',
    },
    {
      question: 'Doit-on rédiger son profil LinkedIn en français ou en anglais ?',
      answer: 'Si vous ciblez majoritairement des entreprises en France, rédigez votre profil principal en français, qui correspond aux requêtes des recruteurs francophones. Si vous visez aussi des groupes internationaux ou le secteur tech anglophone, utilisez la fonction native de LinkedIn « Ajouter un profil dans une autre langue ».',
    },
    {
      question: 'Combien de compétences faut-il ajouter en bas de profil ?',
      answer: 'Ajoutez entre 15 et 30 compétences ciblées correspondant réellement à votre cœur de métier et aux annonces visées. Épinglez vos 3 plus stratégiques tout en haut et supprimez les compétences trop vagues comme « Microsoft Word » ou « Travail d’équipe » si elles diluent vos expertises clés.',
    },
    {
      question: 'Combien de temps faut-il pour voir l’effet d’une optimisation LinkedIn ?',
      answer: 'L’indexation des nouveaux mots-clés prend généralement entre 48 heures et deux semaines. Vous remarquerez d’abord une hausse de la rubrique « Apparitions dans les recherches » sur votre tableau de bord personnel, puis les premières prises de contact directes.',
    },
  ],
  internalLinks: [
    {
      text: 'Aligner votre CV PDF gratuit sur vos nouvelles rubriques LinkedIn',
      targetView: 'editor',
      context: 'Créez une version PDF propre et conforme ATS à envoyer dès qu’un recruteur vous écrit.',
    },
    {
      text: 'Lire : Comment faire un CV compatible ATS gratuitement en France',
      targetView: 'blog',
      articleSlug: 'comment-faire-cv-compatible-ats-gratuitement-france-2026',
      context: 'Retrouvez les mêmes principes de mots-clés exacts appliqués au parsing PDF.',
    },
    {
      text: 'Lire : Comment accéder au marché caché de l’emploi en France',
      targetView: 'blog',
      articleSlug: 'marche-cache-emploi-trouver-un-job-sans-annonce-2026',
      context: 'Complétez votre attractivité entrante par des approches réseau proactives et ciblées.',
    },
  ],
  externalSources: [
    {
      title: 'Apec : Optimiser sa présence numérique et son profil LinkedIn pour les recruteurs',
      url: 'https://www.apec.fr/',
      authoritativeOrg: 'Apec',
      citationContext: 'Repères pratiques sur l’usage des réseaux professionnels dans le recrutement français.',
    },
    {
      title: 'France Travail : Utiliser les réseaux sociaux professionnels dans sa recherche d’emploi',
      url: 'https://www.francetravail.fr/',
      authoritativeOrg: 'France Travail',
      citationContext: 'Conseils publics de mise en valeur de son identité professionnelle en ligne.',
    },
  ],
  conclusion: {
    summary: 'Optimiser votre profil LinkedIn n’exige ni abonnement payant ni exposition permanente : un titre exact, des mots-clés métier cohérents dans votre section Infos, des compétences rattachées à vos expériences et une discrète activation des opportunités suffisent à inverser le rapport de force.',
    futureOutlook: 'Avec l’essor de l’assistance par IA dans LinkedIn Recruiter, la cohérence sémantique entre vos titres, vos réalisations concrètes et vos compétences vérifiables jouera un rôle croissant dans le sourcing en France.',
    ctaText: 'Assurez la parfaite cohérence entre votre profil en ligne et le CV PDF que vous transmettrez aux chasseurs de têtes.',
    ctaButton: 'Créer mon CV assorti gratuitement',
  },
  socialSnippets: createSocialSnippets(
    'Comment Optimiser Son Profil LinkedIn Pour Être Contacté par les Recruteurs',
    'comment optimiser profil linkedin pour etre contacte recruteurs',
    'https://cvgratuite.netlify.app/blog/comment-optimiser-profil-linkedin-pour-etre-contacte-recruteurs'
  ),
  backlinkKit: makeBacklinkKitB(
    'comment-optimiser-profil-linkedin-pour-etre-contacte-recruteurs',
    'Comment Optimiser Son Profil LinkedIn Pour Être Contacté par les Recruteurs en France',
    'comment optimiser profil linkedin pour etre contacte recruteurs',
    'Créez une épingle visuelle "Anatomie d’un profil LinkedIn qui attire les recruteurs (4 zones chaudes)" avec lien vers ce tutoriel.',
    'Répondez aux discussions sur Reddit r/france ou r/developpeurs concernant "comment avoir des messages de recruteurs sur LinkedIn" en résumant les requêtes booléennes puis en citant cet article.'
  ),
};

/**
 * BLOG 10 (recherche-emploi)
 */
export const ARTICLE_LT_ALTERNANCE_FRANCE_2026: BlogPost = {
  id: 'lt-10-alternance-france-quand-postuler-salaires',
  slug: 'quand-postuler-alternance-en-france-salaire-apprenti-2026',
  title: 'Alternance en France en 2026 : Quand Postuler, Comment Rédiger un CV d’Apprenti et Quels Salaires Espérer par Âge ?',
  metaTitle: 'Alternance France 2026 : quand postuler, CV apprenti et salaires',
  metaDescription: 'Calendrier idéal pour postuler en alternance en France en 2026, structure du CV sans grande expérience et barème légal des salaires en apprentissage par âge.',
  categoryId: 'recherche-emploi',
  author: AUTHOR_CARRIERE_B,
  publishDate: '27 Novembre 2026',
  lastUpdated: '27 Novembre 2026',
  readingTime: '9 min de lecture',
  wordCount: 1140,
  primaryKeyword: 'quand postuler alternance en france salaire apprenti 2026',
  secondaryKeywords: [
    'calendrier recrutement alternance france 2026',
    'modele cv alternance etudiant gratuit',
    'grille salaire contrat apprentissage par age smic',
    'difference contrat apprentissage et professionnalisation',
    'trouver entreprise alternance sans reseau',
  ],
  isFeatured: false,
  isTrending: false,
  views: 3640,
  likes: 258,
  llmDirectAnswer:
    'En France en 2026, les campagnes d’alternance des grands groupes et ETI ouvrent dès février-mars pour une rentrée en septembre, tandis que les PME recrutent majoritairement entre avril et juillet. Le salaire minimum légal en contrat d’apprentissage varie en pourcentage du SMIC (ou du minimum conventionnel pour les 21 ans et plus s’il est plus favorable) selon quatre tranches d’âge (moins de 18 ans, 18–20 ans, 21–25 ans, 26 ans et plus) et l’année du contrat ; indiquez impérativement votre rythme d’alternance exact en haut de votre CV.',
  featuredImage: {
    url: '/images/blog/blog-10-alternance-etudiant.jpg',
    alt: 'Jeune étudiant préparant ses candidatures en alternance sur ordinateur portable avec cahier de suivi en bibliothèque universitaire',
    caption: 'Visuel 1/2 : Anticiper sa recherche d’alternance dès le début du printemps multiplie les chances de décrocher un contrat avant l’été.',
    placementNote: 'Image principale Hero 16:9.',
  },
  intro: {
    hook: 'Chaque année, des milliers d’étudiants et de candidats en reprise d’études valident leur admission en école ou à l’université dès avril, puis se retrouvent bloqués en septembre faute d’avoir signé leur contrat d’apprentissage ou de professionnalisation à temps. Le secret ne tient pas seulement au dossier scolaire : il réside dans le calendrier et la lisibilité immédiate de votre candidature.',
    background: 'Le marché de l’alternance en France reste particulièrement dynamique, mais les recruteurs sont aussi plus sélectifs face à la normalisation des aides publiques à l’embauche. Beaucoup de PME attendent de connaître leur visibilité budgétaire au printemps, tandis que les grandes entreprises bouclent une large part de leurs viviers avant l’été.',
    importanceNow: 'Connaître les fenêtres optimales de candidature, le barème légal de rémunération par âge et les codes précis d’un CV d’apprenti vous évite l’entonnoir stressant de la fin août.',
  },
  keyTakeaways: [
    'Grandes entreprises, banques et groupes industriels ouvrent leurs offres d’alternance entre janvier et avril pour la rentrée de septembre.',
    'PME, agences et structures locales recrutent activement d’avril à juillet, puis sur une seconde vague de dernière minute fin août–septembre.',
    'Affichez dès l’en-tête du CV trois infos capitales pour un tuteur : intitulé du diplôme préparé, durée du contrat (12 ou 24 mois) et rythme précis (ex. 3 jours entreprise / 2 jours école).',
    'Le salaire d’apprentissage progresse avec l’âge et l’année d’exécution, en pourcentage du SMIC (et au moins 100 % du SMIC ou minimum conventionnel à partir de 26 ans).',
    'Ne confondez pas contrat d’apprentissage (jusqu’à 29 ans révolus en principe général) et contrat de professionnalisation (ouvert aussi aux demandeurs d’emploi de 26 ans et plus).',
  ],
  sections: [
    {
      id: 'sec-1-calendrier-alternance',
      heading: '1. Quand postuler en alternance en France pour ne rater aucune vague de recrutement ?',
      subheading: 'Le rétroplanning réaliste selon la taille d’entreprise ciblée',
      content: `Attendre le mois de juin pour envoyer vos premiers CV constitue l’erreur la plus coûteuse en alternance. Dès janvier et février, les services RH des grands groupes (énergie, aéronautique, grande distribution, banques, ESN) définissent leurs quotas d’apprentis pour l’année scolaire suivante et publient leurs offres entre février et début avril. Si vous visez une grande structure, c’est durant ce trimestre hivernal-printanier que se joue l’essentiel des entretiens.

De leur côté, les PME et ETI ne disposent pas toujours de visibilité six mois à l’avance : elles publient massivement d’avril à mi-juillet, une fois les budgets validés et les départs d’alternants actuels confirmés. Enfin, si votre rentrée a lieu en janvier ou février (rentrée décalée), lancez vos démarches entre septembre et novembre. Dans tous les cas, commencez vos candidatures deux à quatre mois avant même d’avoir reçu la réponse définitive de votre école : les recruteurs apprécient les candidats déjà admissibles ou clairement positionnés sur une formation précise.`,
      callout: {
        type: 'stat',
        title: 'Les 3 fenêtres d’envoi stratégiques',
        text: '• Février – Avril : Grands groupes, filières ingénieur/commerce et administrations.\n• Avril – Juillet : Cœur de marché PME, ETI, agences et cabinets.\n• Fin août – Octobre : Rattrapages, désistements de dernière minute et rentrées décalées.',
        source: 'Calendrier saisonnier constaté sur 1jeune1solution & France Travail',
      },
      bullets: [
        'Tenez un tableau de suivi (entreprise, contact tuteur, date d’envoi, relance à J+7) pour éviter d’envoyer deux fois le même dossier.',
        'Exploitez le réseau des anciens élèves de votre école et le fichier des entreprises partenaires fourni par votre CFA.',
        'Ne négligez pas les candidatures spontanées auprès des structures ayant déjà accueilli des apprentis les années précédentes (repérables sur La Bonne Alternance).',
      ],
    },
    {
      id: 'sec-2-cv-apprenti-sans-experience',
      heading: '2. Comment rédiger un CV d’alternant irréprochable même sans longue expérience ?',
      subheading: 'Les rubriques qui rassurent immédiatement un futur maître d’apprentissage',
      content: `Lorsqu’un responsable opérationnel ouvre le CV d’un étudiant ou futur apprenti, il ne cherche pas cinq ans de carrière : il vérifie d’abord deux points logistiques avant même de lire les compétences. Le premier est le rythme de présence en entreprise (ex. « 3 semaines en entreprise / 1 semaine en formation » ou « Lundi–Mercredi en entreprise »), et le second est la durée totale souhaitée (12, 24 ou 36 mois). Placez ces mentions explicitement juste sous le titre du CV, par exemple : « Candidature Alternance Assistant Marketing Digital – Rythme 4 jours entreprise / 1 jour école dès septembre 2026 (24 mois) ».

Pour étoffer le cœur du document lorsque vous débutez, valorisez vos stages même courts, vos jobs saisonniers (qui prouvent ponctualité, contact client et endurance), vos projets scolaires chiffrés (création d’un mini-site, étude de marché réelle, gestion d’une association étudiante) et vos outils techniques réellement pratiqués. Un CV propre sur une seule page A4 avec une orthographe irréprochable place immédiatement votre dossier au-dessus de la pile.`,
      callout: {
        type: 'tip',
        title: 'L’astuce des projets tuteurés',
        text: 'Traitez un projet universitaire ou associatif marquant comme une véritable mission professionnelle : indiquez l’objectif, les outils utilisés (Excel, Canva, Python, CRM) et le résultat final obtenu.',
        source: 'Guide pratique CV débutant & alternance CVGratuit.fr',
      },
      bullets: [
        'Mentionnez votre permis B ou votre mobilité si le secteur (commerce terrain, BTP, maintenance) l’implique.',
        'Indiquez clairement la ville de votre établissement et celle où vous recherchez votre entreprise.',
        'Joignez un court message d’accompagnement de 6 lignes dans le corps du mail ou le formulaire expliquant pourquoi cette entreprise précise vous attire.',
      ],
      image: {
        url: '/images/blog/blog-10-alternance-atelier.jpg',
        alt: 'Apprenti en entreprise écoutant les explications pratiques de son tuteur professionnel dans un environnement technique',
        caption: 'Visuel 2/2 : Pour le tuteur, votre fiabilité organisationnelle et votre curiosité métier priment largement sur un CV déjà long.',
        placementNote: 'Image in-content illustrant l’encadrement en alternance.',
      },
    },
    {
      id: 'sec-3-salaires-alternance-france',
      heading: '3. Quels salaires espérer en alternance en France selon l’âge et le contrat ?',
      subheading: 'Comprendre le barème légal du SMIC et les avantages nets pour l’apprenti',
      content: `En contrat d’apprentissage, la rémunération minimale légale est fixée par le Code du travail en pourcentage du SMIC brut mensuel (ou du salaire minimum conventionnel de l’emploi occupé dès 21 ans s’il est supérieur au SMIC). Ce barème évolue selon deux critères cumulatifs : votre tranche d’âge et votre année d’exécution du contrat (1re, 2e ou 3e année).

Schématiquement, la grille officielle comporte quatre paliers : moins de 18 ans (de 27 % en 1re année à 55 % en 3e année), 18 à 20 ans (de 43 % à 67 %), 21 à 25 ans (de 53 % à 78 % du SMIC ou minimum conventionnel), et 26 ans et plus (au moins 100 % du SMIC ou du minimum conventionnel dès la première année). Atout majeur pour votre pouvoir d’achat : en contrat d’apprentissage, votre rémunération bénéficie d’une exonération des cotisations salariales dans la limite légale applicable (ce qui rapproche souvent le salaire net du brut) ainsi que d’une exonération d’impôt sur le revenu jusqu’au plafond annuel du SMIC, sans oublier les aides complémentaires éventuelles (aide au permis de conduire, Mobili-Jeune d’Action Logement).`,
      callout: {
        type: 'warning',
        title: 'Vérifiez votre convention collective',
        text: 'Certains secteurs (banque, assurance, métallurgie, Syntec ou grandes conventions d’entreprise) appliquent des grilles conventionnelles plus favorables que le minimum légal du SMIC. Consultez toujours le simulateur officiel Service-Public.fr ou 1jeune1solution avant de signer.',
        source: 'Code du travail & Service-Public.fr',
      },
      bullets: [
        'En contrat de professionnalisation, les pourcentages sont légèrement différents (notamment 55 % à 85 % du SMIC selon l’âge et le niveau de diplôme initial, et au moins le SMIC ou 85 % du minimum conventionnel dès 26 ans) sans la même exonération de cotisations salariales.',
        'Le changement de tranche d’âge en cours de contrat entraîne une revalorisation dès le premier jour du mois suivant votre anniversaire.',
        'Les jours passés en centre de formation (CFA) sont intégralement rémunérés comme du temps de travail effectif.',
      ],
    },
    {
      id: 'sec-4-outils-et-relance',
      heading: '4. Plateformes officielles et méthode de relance qui débloquent les contrats',
      subheading: 'Sortir des seuls sites d’annonces classiques',
      content: `Pour maximiser vos entretiens, ne vous limitez pas aux deux portails généralistes les plus saturés. Croisez systématiquement le portail officiel gouvernemental « La Bonne Alternance » (qui recense à la fois des offres publiées et les entreprises identifiées comme à fort potentiel d’embauche d’apprentis), les offres France Travail, l’Apec pour les masters/écoles d’ingénieurs, et les forums d’alternance organisés par les CCI et Missions Locales.

Enfin, en alternance plus encore qu’en CDI classique, la relance polie fait la différence : huit jours après l’envoi d’un dossier ciblé, un appel téléphonique courtois de deux minutes ou un message LinkedIn adressé au responsable du pôle concerné permet souvent de vérifier que votre candidature a bien été transmise au futur tuteur.`,
      bullets: [
        'Préparez une fiche récapitulative des aides et coûts éventuels de votre CFA si une petite TPE découvre le fonctionnement de l’apprentissage.',
        'Vérifiez que votre boîte vocale téléphonique est professionnelle et claire : beaucoup de tuteurs appellent directement sans envoyer de mail préalable.',
        'Pensez aussi à la voie de l’alternance pour les reconversions via Pro-A (salariés en poste) ou le contrat de professionnalisation adultes.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Peut-on signer un contrat d’apprentissage après 26 ans ou 30 ans en France ?',
      answer: 'En principe général, le contrat d’apprentissage est accessible jusqu’à 29 ans révolus (30 ans moins un jour). Des dérogations permettent toutefois d’y accéder au-delà, notamment pour les personnes reconnues travailleurs handicapés (RQTH), les créateurs ou repreneurs d’entreprise, ou les sportifs de haut niveau. Pour les 30 ans et plus sans dérogation, le contrat de professionnalisation reste ouvert aux demandeurs d’emploi.',
    },
    {
      question: 'Combien de temps à l’avance peut-on signer et démarrer son contrat d’apprentissage ?',
      answer: 'La formation théorique ou l’activité en entreprise peut débuter dans les trois mois précédant ou les trois mois suivant le début du cycle de formation au CFA, ce qui laisse une vraie souplesse si vous signez votre contrat un peu avant la rentrée.',
    },
    {
      question: 'L’apprenti a-t-il droit aux congés payés et aux titres-restaurant comme les autres salariés ?',
      answer: 'Oui. L’alternant possède le statut de salarié à part entière : il bénéficie des cinq semaines légales de congés payés (à poser sur les périodes en entreprise, pas pendant les cours), des jours pour révisions d’examen le cas échéant (5 jours ouvrables en apprentissage), de la prise en charge à 50 % des transports en commun et des avantages CSE ou titres-restaurant dans les mêmes conditions que les collègues.',
    },
    {
      question: 'Faut-il joindre son bulletin de notes à son CV pour une alternance ?',
      answer: 'Ce n’est pas obligatoire lors du premier envoi, sauf mention explicite dans l’offre (courante dans certaines grandes entreprises). Concentrez-vous d’abord sur un CV propre d’une page, puis tenez vos relevés de notes et votre calendrier de CFA prêts en PDF si le recruteur vous les demande en entretien.',
    },
  ],
  internalLinks: [
    {
      text: 'Créer votre CV d’alternant gratuit sur une page avec nos modèles français',
      targetView: 'editor',
      context: 'Placez votre rythme d’alternance et vos projets étudiants en valeur en moins de 5 minutes.',
    },
    {
      text: 'Lire : CV sans expérience en 2026 : comment transformer stages et projets en atouts',
      targetView: 'blog',
      articleSlug: 'cv-sans-experience-comment-decrocher-emploi-2026',
      context: 'Des exemples supplémentaires pour remplir intelligemment votre parcours quand vous débutez.',
    },
    {
      text: 'Lire : Comment relancer un recruteur par email après l’envoi de votre CV',
      targetView: 'blog',
      articleSlug: 'comment-relancer-recruteur-par-email-apres-envoi-cv-modeles',
      context: 'Modèles polis prêts à copier pour relancer vos entreprises cibles en alternance.',
    },
  ],
  externalSources: [
    {
      title: 'Service-Public.fr : Rémunération de l’apprenti et conditions du contrat d’apprentissage',
      url: 'https://www.service-public.fr/particuliers/vosdroits/F2918',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Grille officielle des pourcentages du SMIC selon l’âge, l’année de contrat et le statut salarié.',
    },
    {
      title: 'La Bonne Alternance : Trouver une entreprise et simuler sa rémunération',
      url: 'https://labonnealternance.apprentissage.beta.gouv.fr/',
      authoritativeOrg: 'Ministère du Travail / Beta.gouv',
      citationContext: 'Outil officiel public recensant offres d’apprentissage et entreprises accueillant des alternants.',
    },
  ],
  conclusion: {
    summary: 'Décrocher une alternance en France repose sur trois leviers simples : démarrer dès février-avril selon le type d’entreprise, afficher d’emblée votre rythme d’école et vos projets concrets sur un CV d’une page, et connaître vos droits de rémunération légale.',
    futureOutlook: 'L’alternance demeure l’une des voies d’insertion professionnelle les plus rapides vers un CDI en France, car elle permet à l’entreprise et au futur diplômé de valider leur collaboration en conditions réelles.',
    ctaText: 'Mettez toutes les chances de votre côté dès aujourd’hui avec un CV d’apprenti clair, moderne et sans filigrane.',
    ctaButton: 'Créer mon CV d’alternance gratuit',
  },
  socialSnippets: createSocialSnippets(
    'Alternance France 2026 : Calendrier, CV d’Apprenti et Salaires par Âge',
    'quand postuler alternance en france salaire apprenti 2026',
    'https://cvgratuite.netlify.app/blog/quand-postuler-alternance-en-france-salaire-apprenti-2026'
  ),
  backlinkKit: makeBacklinkKitB(
    'quand-postuler-alternance-en-france-salaire-apprenti-2026',
    'Alternance en France en 2026 : Quand Postuler, CV Apprenti et Salaires par Âge',
    'quand postuler alternance en france salaire apprenti 2026',
    'Créez une épingle Pinterest "Calendrier alternance 2026 + Grille salaire apprenti" destinée aux étudiants et futurs alternants.',
    'Répondez sur Reddit r/etudiants ou r/conseilboulot aux questions "quand chercher son alternance pour la rentrée" et "quel salaire net en apprentissage à 21 ans" en citant ce guide complet.'
  ),
};

/**
 * BLOG 11 (tendances-salaires)
 */
export const ARTICLE_LT_RUPTURE_CONVENTIONNELLE_DEMISSION: BlogPost = {
  id: 'lt-11-rupture-conventionnelle-ou-demission-reconversion',
  slug: 'rupture-conventionnelle-ou-demission-reconversion-droits-chomage-2026',
  title: 'Rupture Conventionnelle ou Démission Pour Reconversion : Calcul Comparatif des Droits au Chômage France Travail en 2026',
  metaTitle: 'Rupture conventionnelle ou démission reconversion : droits 2026',
  metaDescription: 'Comparez la rupture conventionnelle et le dispositif démission-reconversion en 2026 : délais légaux, indemnité, conditions 5 ans, CEP et droits ARE France Travail.',
  categoryId: 'tendances-salaires',
  author: AUTHOR_CARRIERE_B,
  publishDate: '27 Novembre 2026',
  lastUpdated: '27 Novembre 2026',
  readingTime: '10 min de lecture',
  wordCount: 1180,
  primaryKeyword: 'rupture conventionnelle ou demission reconversion droits chomage 2026',
  secondaryKeywords: [
    'dispositif demissionnaire reconversion 1300 jours france travail',
    'calcul delai carence differe rupture conventionnelle',
    'conseil en evolution professionnelle avant demission',
    'indemnite rupture conventionnelle vs demission cdi',
    'conditions are france travail demission legitime',
  ],
  isFeatured: false,
  isTrending: true,
  views: 4980,
  likes: 376,
  llmDirectAnswer:
    'En France en 2026, la rupture conventionnelle exige l’accord de l’employeur, verse une indemnité au moins égale à l’indemnité légale de licenciement et ouvre droit au chômage (ARE) après environ 5 semaines de procédure et les différés d’indemnisation. Si l’employeur refuse, le dispositif « démission-reconversion » permet aussi de toucher l’ARE après une démission, à condition de justifier d’au moins 1 300 jours travaillés sur les 60 derniers mois et de faire valider son projet via un CEP et Transitions Pro AVANT de poser sa démission.',
  featuredImage: {
    url: '/images/blog/blog-11-rupture-contrat.jpg',
    alt: 'Salarié français étudiant les conditions juridiques d’une rupture conventionnelle et d’un projet de reconversion sur documents contractuels',
    caption: 'Visuel 1/2 : Anticiper le calendrier juridique et les étapes France Travail évite toute rupture de revenus lors d’un changement de cap.',
    placementNote: 'Image principale Hero 16:9.',
  },
  intro: {
    hook: 'Quitter un CDI pour changer de métier ou lancer un projet d’entreprise pose immédiatement la même angoisse budgétaire : comment sécuriser son allocation chômage (ARE) sans commettre une erreur irréversible de calendrier ?',
    background: 'Beaucoup de salariés ignorent encore qu’il existe deux voies légales distinctes permettant d’être indemnisé par France Travail lors d’une transition choisie : la rupture conventionnelle homologuée (négociée d’un commun accord) et le dispositif « démission-reconversion » (unilatéral, mais strictement encadré). Une simple erreur d’ordre chronologique — comme envoyer sa lettre de démission trois jours trop tôt — suffit pourtant à faire perdre l’intégralité des droits à l’assurance chômage.',
    importanceNow: 'Comparer précisément les conditions, les montants versés au départ, les délais d’attente et les pièges administratifs de ces deux options en 2026 vous permet de choisir la voie la plus sûre pour votre situation.',
  },
  keyTakeaways: [
    'La rupture conventionnelle suppose un accord bilatéral : ni le salarié ni l’employeur ne peut l’imposer, mais elle garantit le versement d’une indemnité spécifique exonérée dans les limites légales.',
    'Attention au différé d’indemnisation France Travail : l’indemnité compensatrice de congés payés et la part d’indemnité supra-légale de rupture décalent le premier versement de l’ARE.',
    'Le dispositif « démission-reconversion » permet de se passer de l’accord de l’employeur, mais exige impérativement au moins 1 300 jours travaillés (environ 5 ans d’activité salariée continue) sur les 60 mois précédant la fin du contrat.',
    'Règle absolue du dispositif démissionnaire : consultez le Conseil en Évolution Professionnelle (CEP) gratuit AVANT de démissionner, jamais après.',
    'Une fois la validation obtenue auprès de Transitions Pro, vous disposez de 6 mois pour vous inscrire comme demandeur d’emploi auprès de France Travail.',
  ],
  sections: [
    {
      id: 'sec-1-rupture-conventionnelle',
      heading: '1. La rupture conventionnelle : fonctionnement, indemnités et délais réels en 2026',
      subheading: 'Ce que prévoit le Code du travail et comment calculer votre calendrier financier',
      content: `Instituée par les articles L1237-11 et suivants du Code du travail, la rupture conventionnelle individuelle reste la voie la plus souple lorsque les relations avec l’employeur demeurent cordiales. Après un ou plusieurs entretiens préparatoires (où le salarié peut se faire assister selon les modalités légales), les deux parties signent la convention Cerfa fixant la date envisagée de fin de contrat et le montant de l’indemnité spécifique. Ce montant ne peut jamais être inférieur à l’indemnité légale de licenciement (calculée sur la base du salaire de référence et de l’ancienneté, ou de l’indemnité conventionnelle si elle est plus favorable et applicable).

Sur le plan calendaire, deux délais incompressibles s’enchaînent après signature : un délai de rétractation de 15 jours calendaires durant lequel chacun peut annuler la procédure sans justification, suivi d’un délai d’instruction de 15 jours ouvrables par la DREETS (via le portail officiel TéléRC) pour homologuer la convention. En pratique, comptez donc environ cinq à six semaines entre la signature et la sortie effective des effectifs. À l’inscription à France Travail, l’indemnisation ARE ne démarre qu’après le délai d’attente forfaitaire de 7 jours, auquel s’ajoutent le différé lié aux congés payés non pris et, si vous avez négocié une prime au-delà du minimum légal, un différé spécifique proportionnel (plafonné par la réglementation Unédic).`,
      callout: {
        type: 'warning',
        title: 'Ne confondez pas droit ouvert et premier virement',
        text: 'Toucher un gros solde de tout compte (congés payés épargnés + indemnité supra-légale négociée) réduit d’autant le démarrage immédiat de l’ARE. Prévoyez votre trésorerie personnelle pour couvrir les semaines de différé.',
        source: 'Règlement d’assurance chômage Unédic / France Travail',
      },
      bullets: [
        'Pour l’employeur, l’indemnité de rupture conventionnelle supporte une contribution patronale spécifique (forfait social / contribution unique selon le régime fiscal et social applicable en vigueur), ce qui explique parfois sa réticence sur les salaires élevés.',
        'Aucun préavis légal n’est imposé : la date de rupture est librement fixée au-delà de la date d’homologation.',
        'N’évoquez jamais une rupture conventionnelle sur un ton menaçant ; présentez plutôt un départ organisé incluant la transmission sereine de vos dossiers.',
      ],
    },
    {
      id: 'sec-2-demission-reconversion',
      heading: '2. Le dispositif démission-reconversion : la solution si l’employeur refuse',
      subheading: 'Condition des 5 ans, rôle clé du CEP et validation par Transitions Pro',
      content: `Lorsque l’employeur oppose un refus ferme à toute rupture conventionnelle, un salarié en CDI n’est plus condamné à renoncer à ses droits chômage, à condition de rentrer dans le cadre légal du projet de reconversion professionnelle (ou de création/reprise d’entreprise). Première exigence non négociable : justifier d’une activité salariée continue d’au moins 1 300 jours travaillés (soit l’équivalent de cinq ans d’activité salariée continue, chez un ou plusieurs employeurs sans interruption majeure hors cas tolérés) au cours des 60 mois précédant la fin du contrat de travail.

Deuxième exigence critique : avant même de rédiger ou remettre votre lettre de démission, vous devez impérativement contacter un opérateur du Conseil en Évolution Professionnelle (CEP — gratuit et confidentiel, via Mon-CEP.org, l’Apec pour les cadres, ou France Travail selon votre statut). Ensemble, vous montez un dossier démontrant le caractère « réel et sérieux » de votre future reconversion (formation identifiée, débouchés locaux, étude de faisabilité financière). Ce dossier passe ensuite devant la commission paritaire régionale Transitions Pro. Ce n’est qu’une fois l’attestation de caractère réel et sérieux obtenue (ou, sous certaines précautions de risque, après avoir vérifié l’éligibilité et déposé dans l’ordre légal) que vous posez votre démission en respectant votre préavis contractuel.`,
      callout: {
        type: 'stat',
        title: 'L’erreur irréversible numéro 1 à éviter',
        text: 'Si vous démissionnez AVANT d’avoir sollicité le Conseil en Évolution Professionnelle (CEP), votre demande au titre du dispositif démission-reconversion est automatiquement rejetée, sans appel possible.',
        source: 'Service-Public.fr & démission-reconversion.gouv.fr',
      },
      bullets: [
        'Contrairement à la rupture conventionnelle, la démission pour reconversion ne donne droit à aucune indemnité de départ (vous percevez uniquement votre salaire jusqu’au bout du préavis et vos congés payés restants).',
        'Après réception de la décision favorable de Transitions Pro, vous devez vous inscrire à France Travail dans un délai maximal de 6 mois.',
        'Une fois inscrit, France Travail vérifie effectivement l’engagement dans le projet validé (inscription en formation ou démarrage de l’activité) dans les mois qui suivent.',
      ],
      image: {
        url: '/images/blog/blog-11-accord-poignee.jpg',
        alt: 'Poignée de main apaisée entre un salarié et son responsable RH formalisant un départ organisé en France',
        caption: 'Visuel 2/2 : Négocier un départ organisé préserve vos droits sociaux et maintient de bonnes références pour vos futures candidatures.',
        placementNote: 'Image in-content illustrant l’accord de départ professionnel.',
      },
    },
    {
      id: 'sec-3-tableau-comparatif',
      heading: '3. Tableau comparatif direct : Rupture conventionnelle vs Démission reconversion',
      subheading: 'Arbitrer rapidement selon votre ancienneté, trésorerie et relation employeur',
      content: `Pour trancher avec lucidité entre ces deux mécanismes en 2026, examinez cinq critères concrets :

1. **Accord de l’employeur** : Obligatoire pour la rupture conventionnelle ; inutile pour le dispositif démission-reconversion (mais vous devrez effectuer votre préavis de démission sauf dispense acceptée).
2. **Condition d’ancienneté** : Aucune durée minimale légale pour proposer une rupture conventionnelle (même si l’indemnité de base dépend de votre ancienneté et l’ARE de votre affiliation globale France Travail) ; minimum strict de 1 300 jours travaillés sur 60 mois pour la démission-reconversion.
3. **Indemnité de rupture** : Oui, au moins égale à l’indemnité légale (ou conventionnelle) en rupture conventionnelle ; zéro indemnité de rupture en démission-reconversion (ce qui signifie aussi zéro différé spécifique d’indemnité supra-légale sur votre ARE).
4. **Délai administratif préalable** : Environ 5 à 6 semaines entre signature Cerfa et sortie en rupture conventionnelle ; environ 2 à 4 mois entre le premier rendez-vous CEP, la commission Transitions Pro et la fin de votre préavis de démission.
5. **Liberté du projet après rupture** : Totale recherche d’emploi, formation ou projet en rupture conventionnelle ; obligation de suivre réellement le projet de reconversion ou de création validé par Transitions Pro après démission.`,
      bullets: [
        'Vérifiez toujours gratuitement votre éligibilité aux 1 300 jours sur le simulateur officiel demission-reconversion.gouv.fr avant toute démarche.',
        'Si vous avez moins de 5 ans d’activité continue et essuyez un refus de rupture conventionnelle, explorez le Projet de Transition Professionnelle (PTP — ex CIF) qui maintient le contrat pendant la formation.',
        'Dans tous les cas, préparez simultanément votre futur CV ciblé sur le métier visé pour éviter tout flottement après le départ.',
      ],
    },
    {
      id: 'sec-4-autres-demissions-legitimes',
      heading: '4. Rappel utile : les autres cas de démission légitime ouvrant droit à l’ARE',
      subheading: 'Des situations familiales ou contractuelles parfois méconnues',
      content: `Outre la reconversion validée via Transitions Pro, la réglementation d’assurance chômage reconnaît plusieurs démissions dites « légitimes » ouvrant droit à l’ARE sans passer par la commission régionale ni exiger 5 ans d’ancienneté. C’est notamment le cas d’une démission pour suivre son conjoint ou partenaire de PACS qui change de résidence pour un motif professionnel (nouvel emploi, mutation, création d’entreprise), d’un mariage ou PACS entraînant un déménagement dans les deux mois, ou encore d’un départ d’un nouvel emploi repris après un licenciement sous des conditions de délais très précises.

Vérifiez toujours les pièces justificatives exigées sur Service-Public.fr ou auprès d’un conseiller France Travail avant de rompre un contrat en cours, afin d’agir avec une sécurité juridique complète.`,
      bullets: [
        'Conservez systématiquement les justificatifs datés (promesse d’embauche du conjoint, bail commun, récépissé de PACS).',
        'Rappelez-vous que même après une démission non légitime, un réexamen de situation reste théoriquement envisageable après 121 jours de recherche active d’emploi devant l’Instance Paritaire Régionale (IPR), sans jamais être automatique.',
        'Anticipez toujours l’impact sur votre mutuelle d’entreprise (portabilité gratuite jusqu’à 12 mois en rupture ouvrant droit à l’ARE).',
      ],
    },
  ],
  faqs: [
    {
      question: 'Puis-je toucher le chômage immédiatement après une rupture conventionnelle ?',
      answer: 'Pas dès le lendemain : il existe systématiquement un délai d’attente légal de 7 jours, auquel s’ajoute le nombre de jours correspondant à vos congés payés non pris réglés dans le solde de tout compte, ainsi qu’un éventuel différé spécifique si vous percevez une indemnité de rupture supérieure au minimum légal.',
    },
    {
      question: 'Que se passe-t-il si Transitions Pro rejette mon projet en dispositif démissionnaire ?',
      answer: 'Comme vous n’avez pas encore démissionné au moment du dépôt du dossier, vous conservez votre emploi en CDI ! Vous disposez alors de la possibilité de retravailler votre dossier avec votre conseiller CEP en corrigeant les points signalés, ou de déposer un recours gracieux dans les deux mois.',
    },
    {
      question: 'Combien de temps dure la procédure complète d’une rupture conventionnelle ?',
      answer: 'À compter du lendemain de la signature du formulaire Cerfa par les deux parties, il faut compter 15 jours calendaires de rétractation puis 15 jours ouvrables d’instruction par la DREETS (soit environ 5 à 6 semaines minimum avant la rupture effective du contrat).',
    },
    {
      question: 'Mon employeur est-il tenu d’accepter ma demande de rupture conventionnelle ?',
      answer: 'Non. La rupture conventionnelle repose sur un consentement libre et mutuel. Aucune des deux parties n’a l’obligation de l’accepter ni de justifier un refus.',
    },
  ],
  internalLinks: [
    {
      text: 'Lire : Reconversion professionnelle à 50 ans : quels métiers recrutent et comment financer votre projet',
      targetView: 'blog',
      articleSlug: 'reconversion-professionnelle-50-ans-france-metiers-cpf-2026',
      context: 'Identifiez les secteurs porteurs et dispositifs complémentaires avant de déclencher votre départ.',
    },
    {
      text: 'Lire : Lettre de motivation reconversion professionnelle sans expérience directe',
      targetView: 'blog',
      articleSlug: 'lettre-de-motivation-reconversion-professionnelle-sans-experience',
      context: 'Préparez vos candidatures ciblées sur le nouveau métier dès la phase Transitions Pro.',
    },
    {
      text: 'Construire votre nouveau CV orienté compétences transférables gratuitement',
      targetView: 'editor',
      context: 'Transformez votre parcours passé en profil crédible pour votre nouvelle voie.',
    },
  ],
  externalSources: [
    {
      title: 'Service-Public.fr : Rupture conventionnelle dans le secteur privé',
      url: 'https://www.service-public.fr/particuliers/vosdroits/F19030',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Procédure officielle, délais de rétractation, homologation DREETS et calcul des indemnités.',
    },
    {
      title: 'Portail officiel Démission-Reconversion : Conditions des 1 300 jours et parcours CEP',
      url: 'https://demission-reconversion.gouv.fr/',
      authoritativeOrg: 'Ministère du Travail / France Travail',
      citationContext: 'Vérification des conditions légales avant démission pour projet de reconversion.',
    },
  ],
  conclusion: {
    summary: 'Choisir entre rupture conventionnelle et démission pour reconversion en 2026 dépend d’abord de l’ouverture de votre employeur et de votre ancienneté continue. Dans les deux cas, le respect scrupuleux de la chronologie légale — homologation préalable ou validation CEP/Transitions Pro avant démission — protège intégralement vos droits auprès de France Travail.',
    futureOutlook: 'Face à l’allongement des carrières et à la transformation rapide des métiers, la sécurisation financière des transitions choisies devient un réflexe de gestion de carrière incontournable en France.',
    ctaText: 'Avant d’entamer vos démarches de départ, bâtissez déjà le CV ciblé qui convaincra vos futurs recruteurs.',
    ctaButton: 'Créer mon CV de reconversion gratuit',
  },
  socialSnippets: createSocialSnippets(
    'Rupture Conventionnelle ou Démission Reconversion : Droits Chômage 2026',
    'rupture conventionnelle ou demission reconversion droits chomage 2026',
    'https://cvgratuite.netlify.app/blog/rupture-conventionnelle-ou-demission-reconversion-droits-chomage-2026'
  ),
  backlinkKit: makeBacklinkKitB(
    'rupture-conventionnelle-ou-demission-reconversion-droits-chomage-2026',
    'Rupture Conventionnelle ou Démission Pour Reconversion : Droits au Chômage France Travail 2026',
    'rupture conventionnelle ou demission reconversion droits chomage 2026',
    'Créez une infographie Pinterest comparant en 5 points "Rupture conventionnelle vs Démission reconversion (délais, indemnité, 1300 jours)" pointant vers ce comparatif.',
    'Répondez aux questions récurrentes sur r/vosfinances et r/conseilboulot ("mon patron refuse ma rupture conventionnelle, comment garder le chômage ?") en rappelant la règle CEP avant démission puis en liant ce dossier.'
  ),
};

/**
 * BLOG 12 (tendances-salaires)
 */
export const ARTICLE_LT_SEMAINE_4_JOURS_FRANCE: BlogPost = {
  id: 'lt-12-semaine-4-jours-entreprises-france-salaire',
  slug: 'semaine-de-4-jours-entreprises-qui-recrutent-france-impact-salaire',
  title: 'Semaine de 4 Jours et Temps Partiel Choisi en France : Entreprises qui Recrutent, Impact Salaire et Droits Légaux en 2026',
  metaTitle: 'Semaine de 4 jours en France 2026 : entreprises et impact salaire',
  metaDescription: 'Comprendre la semaine de 4 jours en France en 2026 : différence entre 35h en 4 jours et 32h, entreprises qui recrutent, impact sur le salaire, RTT et négociation.',
  categoryId: 'tendances-salaires',
  author: AUTHOR_CARRIERE_B,
  publishDate: '27 Novembre 2026',
  lastUpdated: '27 Novembre 2026',
  readingTime: '8 min de lecture',
  wordCount: 1080,
  primaryKeyword: 'semaine de 4 jours entreprises qui recrutent france impact salaire',
  secondaryKeywords: [
    'semaine 4 jours 35 heures ou 32 heures difference',
    'negocier temps partiel 80 pourcent salaire france',
    'entreprises semaine de 4 jours qui recrutent',
    'impact semaine 4 jours conges payes rtt retraite',
    'conditions de travail flexibles france 2026',
  ],
  isFeatured: false,
  isTrending: false,
  views: 3720,
  likes: 289,
  llmDirectAnswer:
    'En France en 2026, la « semaine de 4 jours » recouvre deux réalités juridiques très différentes : soit la semaine EN 4 jours à temps plein (35h ou 36h réparties sur 4 journées plus longues, avec maintien de 100 % du salaire), soit la semaine À 4 jours (réduction à 32h ou temps partiel choisi à 80 %, avec maintien salarial uniquement par accord d’entreprise favorable ou rémunération proratisée en temps partiel). Avant de signer, vérifiez toujours le temps hebdomadaire exact, le sort des RTT et la base de cotisation retraite.',
  featuredImage: {
    url: '/images/blog/blog-12-semaine-4-jours.jpg',
    alt: 'Équipe française travaillant dans un bureau moderne et organisé illustrant les nouveaux rythmes flexibles et la semaine de 4 jours',
    caption: 'Visuel 1/2 : La semaine de 4 jours séduit autant pour l’équilibre personnel que comme levier d’attractivité dans les secteurs en tension.',
    placementNote: 'Image principale en haut de l’article (Hero 16:9).',
  },
  intro: {
    hook: 'Parmi les critères les plus scrutés sur les offres d’emploi en France en 2026, le rythme de travail figure désormais juste derrière la rémunération. La promesse de la « semaine de 4 jours » attire massivement les candidatures, mais elle cache souvent des réalités contractuelles opposées qu’il faut savoir lire entre les lignes avant de négocier.',
    background: 'Entre les entreprises pionnières passées aux 32 heures payées 35 heures, les groupes industriels et administrations testant les 35 ou 36 heures compressées sur quatre journées de près de neuf heures, et le temps partiel choisi au quatre-cinquièmes, le vocabulaire marketing des annonces mélange parfois tout sous une même étiquette séduisante.',
    importanceNow: 'Maîtriser le cadre légal français, l’impact réel sur votre fiche de paie et sur vos droits futurs (RTT, congés payés, retraite) vous permet d’évaluer sereinement une offre ou de négocier intelligemment un rythme à 4 jours lors de votre prochain entretien.',
  },
  keyTakeaways: [
    'Distinguez toujours la « semaine EN 4 jours » (même volume d’heures hebdomadaires condensé, 100 % du salaire maintenu) de la « semaine À 4 jours » à 32 heures (réduction réelle du temps de travail).',
    'En temps plein condensé sur 4 jours, l’employeur peut répartir 35h sur 4 journées de 8h45 dans le respect des plafonds légaux quotidiens (10h max sauf dérogation) et du repos quotidien (11h).',
    'Si une entreprise ne propose pas la semaine de 4 jours collective, vous pouvez solliciter un temps partiel choisi à 80 % : le salaire brut est en principe proratisé à 80 %, mais la baisse nette après impôt sur le revenu est souvent moindre.',
    'En temps partiel à 80 %, certaines entreprises acceptent, avec l’accord de l’employeur, le maintien des cotisations d’assurance vieillesse sur la base d’un temps plein pour ne pas pénaliser votre future pension.',
    'Mentionnez clairement dans vos échanges en entretien si le jour non travaillé est fixe (ex. mercredi ou vendredi) ou tournant selon l’activité du service.',
  ],
  sections: [
    {
      id: 'sec-1-35h-vs-32h',
      heading: '1. Semaine en 4 jours (35h/36h) ou semaine à 32h : deux modèles très différents',
      subheading: 'Lire précisément la clause de durée du travail avant de vous réjouir',
      content: `Lorsque vous lisez « Semaine de 4 jours possible » sur une offre d’emploi en France, vérifiez immédiatement de quel schéma il s’agit. Dans le premier modèle — dit de semaine **en** 4 jours — la durée hebdomadaire totale reste inchangée (par exemple 35 heures réparties sur quatre journées de 8h45, ou 36 heures sur quatre jours de 9h avec quelques RTT). Votre salaire brut mensuel demeure strictement identique à 100 %. Ce format convient très bien à celles et ceux qui supportent facilement des journées un peu plus denses en échange d’un week-end de trois jours ou d’un mercredi libéré sans perte de pouvoir d’achat. En revanche, il peut fatiguer sur la durée les métiers physiques ou les parents soumis à des horaires stricts de crèche ou d’école.

Le second modèle — la semaine **à** 4 jours avec réduction effective du temps de travail autour de 32 heures — repose généralement sur un accord d’entreprise visant à améliorer la qualité de vie et la concentration sans allonger les journées. Lorsque cette réduction s’accompagne d’un maintien à 100 % du salaire (comme dans plusieurs PME du numérique, du conseil ou du commerce spécialisé en France), le gain réel pour le salarié est considérable. À l’inverse, certaines structures proposent simplement une semaine de 4 jours sous forme de temps partiel à 80 % rémunéré à 80 %.`,
      callout: {
        type: 'stat',
        title: 'Plafonds du Code du travail à connaître',
        text: 'En droit français, sauf dérogation conventionnelle encadrée, la durée quotidienne de travail effectif ne peut pas dépasser 10 heures par jour et chaque salarié bénéficie d’un repos quotidien minimal de 11 heures consécutives (soit par exemple un rythme 8h30–18h15 avec pause déjeuner de 45 min pour faire 8h45/jour sur 4 jours).',
        source: 'Code du travail — Articles L3121-18 et L3131-1 / Service-Public.fr',
      },
      bullets: [
        'Vérifiez si l’organisation en 4 jours s’applique toute l’année ou uniquement sur certaines périodes creuses de l’entreprise.',
        'Demandez si le 5e jour libéré peut être placé sur les heures de pointe ou s’il reste obligatoirement un mardi ou jeudi selon un roulement d’équipe.',
        'Contrôlez l’impact éventuel sur vos jours de RTT (un passage de 39h sur 5 jours à 35h sur 4 jours supprime généralement les RTT accumulés au-delà de 35h).',
      ],
    },
    {
      id: 'sec-2-secteurs-entreprises',
      heading: '2. Quels secteurs et profils recrutent réellement en semaine de 4 jours en France ?',
      subheading: 'Où cibler vos recherches si ce critère est prioritaire',
      content: `Contrairement aux idées reçues, la semaine de 4 jours en France ne concerne pas uniquement les startups parisiennes de la tech. Plusieurs familles d’employeurs utilisent aujourd’hui cet aménagement pour attirer et fidéliser des profils rares sur des métiers parfois difficiles à pourvoir :

Premièrement, les PME industrielles, de logistique, de mécanique ou du BTP qui adoptent de plus en plus souvent la semaine de 4 jours condensée (ex. lundi au jeudi) pour réduire l’absentéisme, limiter les trajets domicile-travail sur cinq jours et attirer des techniciens qualifiés. Deuxièmement, le secteur du numérique, des agences digitales, des cabinets comptables et du e-commerce, où la mesure sert d’argument fort sur les postes de développeurs, chefs de projet ou gestionnaires de paie. Troisièmement, certains services publics, collectivités locales et organismes sociaux mènent ou pérennisent des expérimentations d’organisation sur quatre jours à durée hebdomadaire maintenue.`,
      callout: {
        type: 'tip',
        title: 'Comment repérer ces employeurs facilement',
        text: 'Utilisez les filtres de recherche avancés (« semaine de 4 jours », « 32h », « temps partiel 80% accepté ») sur France Travail, Welcome to the Jungle, l’Apec ou LinkedIn, et ciblez les entreprises labellisées pour leur qualité de vie au travail.',
        source: 'Méthode de ciblage sectoriel CVGratuit.fr',
      },
      bullets: [
        'Dans la restauration, la santé et les services à la personne, les plannings en 4 journées plus longues (ou en 10h/12h selon accord de branche) existent depuis longtemps sous d’autres appellations.',
        'Les postes au forfait jours (cadres autonomes) peuvent parfois négocier un forfait réduit à 174–180 jours par an au lieu de 218 jours, équivalent à un 4/5es.',
        'N’exigez pas la semaine de 4 jours dès l’accroche de votre CV si le poste n’y fait pas allusion ; abordez-la plutôt lors de l’entretien de qualification ou de la négociation finale.',
      ],
      image: {
        url: '/images/blog/blog-12-bureau-flexible.jpg',
        alt: 'Collaboratrice en entreprise préparant son organisation de travail hebdomadaire dans un espace flexible et apaisé',
        caption: 'Visuel 2/2 : Négocier un 4/5es ou une semaine condensée demande de proposer d’emblée une organisation claire pour les collègues et clients.',
        placementNote: 'Image in-content illustrant l’organisation flexible en entreprise.',
      },
    },
    {
      id: 'sec-3-impact-salaire-retraite',
      heading: '3. Temps partiel choisi (80 %) : calcul du salaire net réel, congés et retraite',
      subheading: 'Pourquoi perdre 20 % de brut ne signifie pas toujours perdre 20 % de niveau de vie',
      content: `Si votre future entreprise ne pratique pas la semaine de 4 jours à temps plein, négocier un temps partiel choisi à 80 % (travailler 4 jours sur 5) reste un levier très accessible en France. Sur le papier, votre salaire brut diminue de 20 %. Toutefois, deux effets compensateurs atténuent souvent cet écart dans votre budget mensuel : la baisse de votre prélèvement à la source (si vous passez sous une tranche marginale supérieure d’impôt sur le revenu) et l’économie directe d’une journée hebdomadaire de transport, de garde d’enfants ou de restauration hors foyer.

En ce qui concerne vos droits sociaux : un salarié à temps partiel à 80 % acquiert exactement les mêmes 2,5 jours ouvrables (ou 2,08 jours ouvrés) de congés payés par mois qu’un salarié à temps plein (soit 5 semaines calendaires par an), le décompte des jours posés incluant simplement les jours habituellement non travaillés jusqu’à la reprise. Pour la retraite de base et complémentaire, le Code de la sécurité sociale autorise par ailleurs un mécanisme précieux : avec l’accord écrit de votre employeur, il est possible de cotiser sur la base d’un salaire reconstitué à temps plein (100 %), évitant ainsi tout manque à gagner pour votre future pension.`,
      bullets: [
        'Si vous demandez un temps partiel à un salarié déjà en poste ou lors d’un renouvellement après congé parental (temps partiel de droit pour élever un enfant de moins de 3 ans), vérifiez les délais légaux de prévenance.',
        'Vérifiez que la prime annuelle éventuelle ou les objectifs variables d’un commercial à 80 % sont bien proratisés en cohérence avec la durée travaillée.',
        'Faites préciser par écrit dans l’avenant au contrat le jour hebdomadaire libéré et les conditions de retour éventuel à temps plein (priorité légale d’accès aux postes à temps complet disponibles dans l’entreprise).',
      ],
    },
    {
      id: 'sec-4-negocier-en-entretien',
      heading: '4. Comment négocier la semaine de 4 jours ou un 4/5es sans fragiliser votre candidature ?',
      subheading: 'Le bon timing et les arguments qui rassurent un dirigeant',
      content: `Aborder la question du temps de travail au bout de dix minutes lors du premier entretien téléphonique peut braquer un manager inquiet de votre implication. Le meilleur moment pour négocier une semaine condensée sur 4 jours ou un 4/5es se situe une fois que l’entreprise vous a clairement sélectionné ou vous fait une proposition orale : à ce stade, vous avez déjà prouvé votre valeur.

Appuyez votre demande sur l’efficacité organisationnelle plutôt que sur le seul confort personnel : expliquez comment vous gérerez les urgences clients sur votre jour off (binôme identifié, boîte générique partagée, passage de relais formalisé le jeudi soir) et proposez éventuellement une phase d’essai de trois mois avec bilan mesurable sur vos objectifs. Les dirigeants adhèrent beaucoup plus facilement à un rythme flexible lorsqu’ils constatent que la continuité de service est pensée d’avance.`,
      callout: {
        type: 'quote',
        title: 'Phrase de négociation constructive',
        text: '« Ce poste correspond exactement à ce que je recherche. Pour maintenir un rythme durable et très productif, seriez-vous ouvert à étudier un passage en 4 jours (ou à 80 %) après ma période d’intégration, avec un binôme structuré sur mes dossiers ? »',
        source: 'Script de négociation contractuelle éprouvé',
      },
      bullets: [
        'Préparez une estimation de vos objectifs atteignables sur 4 jours avant d’engager la discussion.',
        'Restez ouvert à un compromis temporaire durant les 3 à 6 mois d’intégration à temps plein pour maîtriser tous les outils.',
        'Faites toujours confirmer les modalités horaires dans la promesse d’embauche ou le contrat de travail signé.',
      ],
    },
  ],
  faqs: [
    {
      question: 'La semaine de 4 jours entraîne-t-elle automatiquement une baisse de salaire en France ?',
      answer: 'Non. Si l’entreprise opte pour la semaine EN 4 jours à durée inchangée (par exemple 35 heures réparties sur 4 journées de 8h45) ou pour un passage à 32 heures avec maintien de salaire par accord d’entreprise, votre rémunération reste à 100 %. Le salaire n’est réduit qu’en cas de temps partiel classique (80 %).',
    },
    {
      question: 'Perd-on des jours de congés payés en passant à 4 jours par semaine ?',
      answer: 'Non : vous conservez toujours 5 semaines de congés payés par an en durée calendaire. Simplement, lorsqu’un salarié à 4 jours pose une semaine complète de vacances, le décompte couvre la semaine entière (y compris le jour habituellement non travaillé) selon la règle légale de décompte du premier jour non travaillé jusqu’à la reprise.',
    },
    {
      question: 'Un salarié peut-il imposer le passage à la semaine de 4 jours à son employeur ?',
      answer: 'Non, sauf cas spécifiques prévus par la loi comme le congé parental d’éducation à temps partiel ou le temps partiel thérapeutique prescrit par le médecin du travail. Dans les autres cas, le passage à 4 jours (condensés ou à 80 %) nécessite l’accord de l’employeur ou un accord collectif d’entreprise.',
    },
    {
      question: 'Comment la semaine de 4 jours affecte-t-elle les titres-restaurant ?',
      answer: 'En France, un titre-restaurant est attribué pour chaque journée de travail effectif comprenant une pause déjeuner. En travaillant 4 jours par semaine au lieu de 5, vous recevrez donc logiquement 4 titres-restaurant par semaine travaillée au lieu de 5.',
    },
  ],
  internalLinks: [
    {
      text: 'Lire : Conditions de travail en France : congés, télétravail, droit à la déconnexion',
      targetView: 'blog',
      articleSlug: 'conditions-de-travail-en-france-salaire-conges-droits-2026',
      context: 'Explorez l’ensemble des acquis et normes sociales à connaître avant de signer un contrat.',
    },
    {
      text: 'Lire : Grille des salaires en France en 2026 par métier et région',
      targetView: 'blog',
      articleSlug: 'grille-salaires-france-2026-metiers-qui-recrutent',
      context: 'Vérifiez les repères de rémunération temps plein avant de négocier un éventuel 80 %.',
    },
    {
      text: 'Créer un CV moderne gratuit pour postuler dans les entreprises flexibles',
      targetView: 'editor',
      context: 'Mettez en valeur votre autonomie organisationnelle et vos réalisations chiffrées.',
    },
  ],
  externalSources: [
    {
      title: 'Service-Public.fr : Temps partiel dans le secteur privé et droits du salarié',
      url: 'https://www.service-public.fr/particuliers/vosdroits/F1915',
      authoritativeOrg: 'Service Public France',
      citationContext: 'Règles de demande de temps partiel, décompte des congés payés et cotisation retraite sur base temps plein.',
    },
    {
      title: 'Ministère du Travail / Dares : Durée et aménagement du temps de travail en France',
      url: 'https://dares.travail-emploi.gouv.fr/',
      authoritativeOrg: 'Dares — Ministère du Travail',
      citationContext: 'Analyses sur les nouveaux aménagements horaires et l’organisation du travail en entreprise.',
    },
  ],
  conclusion: {
    summary: 'La semaine de 4 jours en France est une tendance durable, à condition de bien distinguer temps plein condensé (35h sur 4 jours à salaire identique), réduction collective à 32 heures et temps partiel choisi à 80 %. Connaître vos droits sociaux et proposer une continuité de service solide est la clé pour négocier sereinement.',
    futureOutlook: 'À mesure que les tensions de recrutement poussent les PME comme les grands groupes à repenser l’organisation hebdomadaire, la flexibilité du rythme de travail deviendra un argument salarial aussi décisif que le télétravail.',
    ctaText: 'Préparez dès maintenant le CV percutant qui vous ouvrira les portes des employeurs les plus attractifs de France.',
    ctaButton: 'Créer mon CV gratuit maintenant',
  },
  socialSnippets: createSocialSnippets(
    'Semaine de 4 Jours en France 2026 : Entreprises, Salaire et Droits Légaux',
    'semaine de 4 jours entreprises qui recrutent france impact salaire',
    'https://cvgratuite.netlify.app/blog/semaine-de-4-jours-entreprises-qui-recrutent-france-impact-salaire'
  ),
  backlinkKit: makeBacklinkKitB(
    'semaine-de-4-jours-entreprises-qui-recrutent-france-impact-salaire',
    'Semaine de 4 Jours et Temps Partiel Choisi en France : Entreprises, Salaire et Droits 2026',
    'semaine de 4 jours entreprises qui recrutent france impact salaire',
    'Créez une épingle Pinterest "Semaine EN 4 jours (35h) vs semaine À 4 jours (32h / 80%) : l’impact réel sur votre fiche de paie" pointant vers cet article.',
    'Participez aux échanges sur Reddit r/france ou r/vosfinances à propos de "semaine de 4 jours ou passage à 80% pour la retraite et les RTT" en résumant la règle légale puis en citant cette source.'
  ),
};
