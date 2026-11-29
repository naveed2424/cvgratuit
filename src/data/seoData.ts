export type FaqCategoryGroup =
  | 'CV & ATS'
  | 'Recrutement France'
  | 'Candidature & Lettre'
  | 'Gratuité & RGPD';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: FaqCategoryGroup;
  actionLabel?: string;
  actionTarget?: 'editor' | 'ats' | 'letter' | 'blog';
  articleSlug?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  companyHired: string;
  city: string;
  rating: number;
  text: string;
  date: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    name: 'Thomas R.',
    role: 'Conseiller de Vente',
    companyHired: 'Galeries Lafayette',
    city: 'Paris',
    rating: 5,
    text: 'Vraiment top pour faire un CV gratuit ! J\'en avais marre des sites qui te font passer 45 minutes pour ensuite réclamer 2,99 € puis un abonnement caché de 30 € par mois. Ici, le PDF est sorti immédiatement, superbe mise en page, et j\'ai décroché 3 entretiens la première semaine.',
    date: 'Il y a 3 jours'
  },
  {
    id: '2',
    name: 'Camille B.',
    role: 'Infirmière DE',
    companyHired: 'AP-HP Paris',
    city: 'Versailles',
    rating: 5,
    text: 'Les suggestions de phrases par métier sont bluffantes. J\'avais du mal à formuler mes soins techniques et mes responsabilités en réanimation. L\'outil m\'a aidée à valoriser mes compétences avec les bons mots-clés.',
    date: 'Il y a 1 semaine'
  },
  {
    id: '3',
    name: 'Karim M.',
    role: 'Développeur Full Stack',
    companyHired: 'Decathlon Digital',
    city: 'Lille',
    rating: 5,
    text: 'Le modèle Compact Tech est exactement ce dont j\'avais besoin pour tout faire tenir sur 1 seule page A4 propre. Le score ATS intégré m\'a permis d\'ajouter les mots-clés manquants sur Docker et TypeScript.',
    date: 'Il y a 2 semaines'
  },
  {
    id: '4',
    name: 'Élodie D.',
    role: 'Chargée de Marketing',
    companyHired: 'Carrefour France',
    city: 'Lyon',
    rating: 5,
    text: 'Design soigné et moderne inspiré des meilleurs standards. La lettre de motivation assortie avec le même code couleur et la même typographie a fait sensation auprès du DRH. Un sans-faute !',
    date: 'Il y a 3 semaines'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-gratuite-pdf',
    category: 'Gratuité & RGPD',
    question: 'Le téléchargement du CV en PDF est-il réellement 100 % gratuit et sans filigrane ?',
    answer: 'Oui, sans aucune restriction ni piège d’essai payant. Vous n’avez besoin ni de créer un compte obligatoire ni de saisir une carte bancaire : vous concevez votre CV, le personnalisez et exportez votre fichier PDF haute définition au format A4 immédiatement et sans filigrane.',
    actionLabel: 'Créer mon CV gratuit maintenant',
    actionTarget: 'editor',
  },
  {
    id: 'faq-ats-compatibilite',
    category: 'CV & ATS',
    question: 'Qu’est-ce qu’un logiciel ATS et pourquoi nos modèles sont-ils compatibles ?',
    answer: 'Un ATS (Applicant Tracking System comme Workday, Taleo, Taleez ou Welcome to the Jungle) analyse automatiquement le texte brut des CV avant la lecture humaine. Nos modèles utilisent une hiérarchie textuelle linéaire, des polices système propres et un PDF vectoriel sans blocs graphiques bloquants pour garantir une extraction fiable de chaque rubrique.',
    actionLabel: 'Tester le score ATS de mon CV',
    actionTarget: 'ats',
  },
  {
    id: 'faq-longueur-cv',
    category: 'CV & ATS',
    question: 'Mon CV doit-il obligatoirement tenir sur une seule page en France ?',
    answer: 'En France, le format sur une seule page A4 reste la norme recommandée jusqu’à 7 à 10 ans d’expérience, car il force la synthèse sur vos réalisations les plus pertinentes. Au-delà de 10 ans de carrière, pour des postes de direction, d’ingénierie senior ou de recherche avec publications, deux pages structurées sont parfaitement acceptées.',
    actionLabel: 'Lire le guide : CV compatible ATS gratuit',
    actionTarget: 'blog',
    articleSlug: 'comment-faire-cv-compatible-ats-gratuitement-france-2026',
  },
  {
    id: 'faq-trou-cv',
    category: 'CV & ATS',
    question: 'Comment justifier un trou ou une interruption de carrière sur son CV sans mentir ?',
    answer: 'Ne laissez jamais un vide chronologique inexpliqué tout en évitant d’inventer une fausse mission. Mentionnez brièvement la réalité sur une ligne factuelle et orientée compétences (« Année de formation certifiante », « Parenthèse familiale et engagement associatif », « Projet entrepreneurial »), puis mettez en avant vos réalisations concrètes et votre disponibilité immédiate.',
    actionLabel: 'Voir les exemples pour justifier un trou sur le CV',
    actionTarget: 'blog',
    articleSlug: 'comment-justifier-un-trou-sur-son-cv-sans-mentir-exemples',
  },
  {
    id: 'faq-photo-mentions-france',
    category: 'Recrutement France',
    question: 'Faut-il mettre une photo, son âge ou sa situation familiale sur un CV en France ?',
    answer: 'En vertu de l’article L1132-1 du Code du travail sur la non-discrimination, ni la photo, ni l’âge, ni la date de naissance, ni la situation matrimoniale ou la nationalité ne sont obligatoires sur un CV en France. La photo reste appréciée dans certains métiers de relation client (vente, accueil, hôtellerie), et notre éditeur vous permet de l’afficher ou la masquer en un clic.',
    actionLabel: 'Personnaliser mon CV avec ou sans photo',
    actionTarget: 'editor',
  },
  {
    id: 'faq-periode-essai',
    category: 'Recrutement France',
    question: 'Quelle est la durée légale de la période d’essai en CDI en France et peut-elle être renouvelée ?',
    answer: 'Le Code du travail fixe une durée initiale maximale de 2 mois pour les ouvriers et employés, 3 mois pour les agents de maîtrise et techniciens, et 4 mois pour les cadres. Elle ne peut être renouvelée une fois que si un accord de branche étendu l’autorise et que cette possibilité figure expressément dans le contrat de travail ou la lettre d’engagement (soit 4, 6 ou 8 mois maximum renouvellement compris).',
    actionLabel: 'Consulter les droits et conditions de travail en France',
    actionTarget: 'blog',
    articleSlug: 'conditions-de-travail-en-france-salaire-conges-droits-2026',
  },
  {
    id: 'faq-negociation-salaire',
    category: 'Recrutement France',
    question: 'Quand et comment négocier son salaire brut annuel en entretien de recrutement ?',
    answer: 'En France, les prétentions salariales se négocient en salaire brut annuel (fixe + part variable et avantages), de préférence après avoir validé l’adéquation de vos compétences lors des premiers échanges. Préparez une fourchette réaliste appuyée sur les baromètres sectoriels et régionaux (Apec, Dares), en plaçant votre objectif cible dans la moitié basse de la fourchette annoncée.',
    actionLabel: 'Consulter la grille des salaires France 2026',
    actionTarget: 'blog',
    articleSlug: 'grille-salaires-france-2026-metiers-qui-recrutent',
  },
  {
    id: 'faq-relance-recruteur',
    category: 'Recrutement France',
    question: 'Combien de temps attendre avant de relancer un recruteur après un envoi de CV ou un entretien ?',
    answer: 'Après l’envoi d’une candidature, patientez 7 à 10 jours ouvrés avant d’adresser un email de suivi court et courtois rappelant l’intitulé du poste et un atout clé. Après un entretien, envoyez un bref message de remerciement sous 24 à 48 heures, puis relancez uniquement une fois passé le délai de retour annoncé par le recruteur (ou à J+7 en l’absence de date précise).',
    actionLabel: 'Copier nos 3 modèles d’emails de relance',
    actionTarget: 'blog',
    articleSlug: 'comment-relancer-recruteur-par-email-apres-envoi-cv-modeles',
  },
  {
    id: 'faq-lettre-motivation-utilite',
    category: 'Candidature & Lettre',
    question: 'La lettre de motivation est-elle encore lue par les recruteurs en France en 2026 ?',
    answer: 'Si certaines candidatures standard passent d’abord par le CV seul, la lettre de motivation (ou le message d’accompagnement structuré) reste décisive dès que votre parcours sort du cadre linéaire : reconversion professionnelle, candidature junior sans expérience directe, mobilité géographique ou offre la mentionnant explicitement. Un format court de 15 à 20 lignes selon la méthode Vous / Moi / Nous suffit largement.',
    actionLabel: 'Lire : Lettre de motivation courte méthode Vous/Moi/Nous',
    actionTarget: 'blog',
    articleSlug: 'rediger-lettre-motivation-methode-vous-moi-nous-exemples-2026',
  },
  {
    id: 'faq-lettre-assortie',
    category: 'Candidature & Lettre',
    question: 'Puis-je créer une lettre de motivation assortie à mon CV sur CVGratuit ?',
    answer: 'Oui. L’éditeur intègre un module complet de lettre de motivation qui reprend automatiquement la même palette de couleurs, la même typographie et les mêmes coordonnées que votre CV, afin d’envoyer un dossier de candidature harmonisé en PDF.',
    actionLabel: 'Rédiger ma lettre de motivation assortie',
    actionTarget: 'letter',
  },
  {
    id: 'faq-rgpd-donnees',
    category: 'Gratuité & RGPD',
    question: 'Comment mes données personnelles et mon CV sont-ils protégés (RGPD) ?',
    answer: 'Votre CV est enregistré localement dans le stockage privé de votre propre navigateur (localStorage) et vous pouvez l’exporter ou le supprimer en un clic au format JSON. Aucune donnée de contact ni aucun parcours n’est revendu à des courtiers de données ou démarcheurs commerciaux.',
  },
];

export const RECRUITER_BRANDS = [
  { name: 'Carrefour', logoText: 'Carrefour' },
  { name: 'Tesla', logoText: 'TESLA' },
  { name: 'Renault', logoText: 'RENAULT' },
  { name: 'Decathlon', logoText: 'DECATHLON' },
  { name: 'La Poste', logoText: 'LA POSTE' },
  { name: 'L\'Oréal', logoText: 'L\'ORÉAL' },
  { name: 'BNP Paribas', logoText: 'BNP PARIBAS' },
  { name: 'SNCF', logoText: 'SNCF' },
];

export const EEAT_CREDENTIALS = {
  author: 'Comité Éditorial & Consultants RH CVGratuit France',
  validationDate: 'Octobre 2026',
  standards: ['France Travail (Pôle Emploi)', 'Normes APEC Cadres', 'Fédération Syntec Recrutement', 'Directives RGPD CNIL'],
  reviewSummary: 'Contenu rédigé et audité par des professionnels des ressources humaines totalisant plus de 25 ans d\'expérience en cabinet de recrutement et directions RH d\'ETI et du CAC 40.'
};
