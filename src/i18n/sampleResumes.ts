import { ResumeData, JobPreset } from '../types/resume';
import { SiteLanguage } from './types';

const BASE_STYLE = {
  template: 'modern-cobalt' as const,
  primaryColor: '#2563eb',
  fontFamily: 'sans' as const,
  spacing: 'normal' as const,
  accentLight: '#eff6ff',
};

export const DEFAULT_RESUME_BY_LANG: Record<SiteLanguage, ResumeData> = {
  fr: {
    personalInfo: {
      firstName: 'Elsa',
      lastName: 'Manet',
      title: 'Conseillère de Vente Senior & Prêt-à-Porter',
      email: 'elsa.manet@email.com',
      phone: '06 14 28 92 01',
      address: '12 Rue de Rivoli',
      city: 'Paris',
      postalCode: '75004',
      country: 'France',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Permis B - Véhiculé',
      linkedin: 'linkedin.com/in/elsa-manet-retail',
      website: '',
      summary: 'Conseillère de vente passionnée avec 4 ans d\'expérience dans le prêt-à-porter haut de gamme. Expert en accueil personnalisé, merchandising visuel et fidélisation d\'une clientèle exigeante. Reconnu pour le dépassement constant des objectifs de chiffre d\'affaires.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Conseillère de vente Senior - Prêt-à-porter Féminin',
        company: 'Boutique Sandro Paris',
        location: 'Paris, France',
        startDate: 'Septembre 2023',
        endDate: 'Présent',
        current: true,
        description: 'Animation du point de vente et conseil sur-mesure d\'une clientèle internationale.',
        highlights: [
          'Dépassement de 118% des objectifs mensuels individuels de chiffre d\'affaires sur 12 mois consécutifs.',
          'Création d\'un fichier de 250+ clients VIP fidélisés avec un panier moyen supérieur de 35% à la moyenne boutique.',
          'Mise en place des vitrines hebdomadaires selon les directives du Visual Merchandising du groupe.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Conseillère de vente Produits de Luxe',
        company: 'Galeries Lafayette Haussmann',
        location: 'Paris, France',
        startDate: 'Octobre 2021',
        endDate: 'Août 2023',
        current: false,
        description: 'Vente assistée sur le corner maroquinerie et accessoires haut de gamme.',
        highlights: [
          'Accueil et conseil bilingue (français/anglais) auprès d\'une clientèle touristique et locale.',
          'Gestion quotidienne des flux d\'inventaire et réapprovisionnement sans aucune rupture constatée.',
          'Formation et tutorat de 3 nouveaux vendeurs juniors aux techniques d\'argumentaire de vente.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'BTS Négociation et Digitalisation de la Relation Client (NDRC)',
        field: 'Commerce & Vente',
        institution: 'Lycée Turgot',
        location: 'Paris',
        year: '2021',
        details: 'Major de promotion - Option relation client multicanal.'
      },
      {
        id: 'edu-2',
        degree: 'Baccalauréat Professionnel Métiers du Commerce',
        field: 'Commerce',
        institution: 'Lycée Jean Monnet',
        location: 'Montreuil',
        year: '2019',
        details: 'Mention Bien.'
      }
    ],
    skills: [
      'Techniques de vente consultative',
      'Gestion de caisse & encaissement',
      'Merchandising visuel',
      'Gestion des stocks & réassort',
      'Logiciels Retail (Cegid, Salesforce)',
      'Fidélisation VIP'
    ],
    softSkills: [
      'Sens du service client',
      'Excellente communication',
      'Esprit d\'équipe',
      'Résistance au stress',
      'Rigueur'
    ],
    languages: [
      { id: 'lang-1', language: 'Français', level: 'Langue maternelle' },
      { id: 'lang-2', language: 'Anglais', level: 'Courant professionnel (C1)' },
      { id: 'lang-3', language: 'Espagnol', level: 'Intermédiaire (B1)' }
    ],
    interests: [
      'Histoire de la mode & Haute Couture',
      'Photographie urbaine',
      'Course à pied (semi-marathon)'
    ],
    certifications: [
      'Certification Cegid Retail Y2',
      'Sauveteur Secouriste du Travail (SST)'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Madame la Directrice des Ressources Humaines',
      recipientCompany: 'Boutique Maje & Sandro',
      recipientAddress: '75008 Paris',
      date: '27 Octobre 2026',
      subject: 'Candidature au poste de Conseillère de Vente Senior',
      salutation: 'Madame, Monsieur',
      intro: 'Vivement intéressée par le rayonnement et l\'excellence de votre maison, je vous soumets avec enthousiasme ma candidature pour le poste de Conseillère de Vente Senior.',
      bodyParagraph1: 'Forte de 4 années d\'expérience réussies dans l\'univers de la mode et du prêt-à-porter haut de gamme, j\'ai su développer un sens pointu de l\'accueil personnalisé et du conseil sur-mesure. Lors de mon précédent poste, j\'ai régulièrement dépassé mes objectifs de chiffre d\'affaires de plus de 18% tout en développant un portefeuille de clients fidélisés.',
      bodyParagraph2: 'Rejoindre votre équipe représente pour moi l\'opportunité d\'exprimer mon dynamisme commercial au sein d\'un environnement stimulant et d\'incarner avec fierté les valeurs de qualité de votre enseigne.',
      conclusion: 'Je serais ravie de vous rencontrer lors d\'un entretien afin de vous exposer de vive voix ma motivation et ma vision du service client.',
      signoff: 'Je vous prie d\'agréer, Madame, Monsieur, l\'expression de mes salutations distinguées.',
    }
  },
  de: {
    personalInfo: {
      firstName: 'Hannah',
      lastName: 'Weber',
      title: 'Senior Verkaufsberaterin für Premium-Mode',
      email: 'hannah.weber@email.de',
      phone: '+49 170 4829104',
      address: 'Kurfürstendamm 45',
      city: 'Berlin',
      postalCode: '10719',
      country: 'Deutschland',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Führerschein Klasse B',
      linkedin: 'linkedin.com/in/hannah-weber-retail',
      website: '',
      summary: 'Engagierte Senior Verkaufsberaterin mit über 4 Jahren Erfahrung im Premium-Einzelhandel. Spezialisiert auf individuelle Stilberatung, Visual Merchandising und den Aufbau nachhaltiger VIP-Kundenbeziehungen. Bekannt für die konstante Übererfüllung monatlicher Umsatzziele.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Senior Verkaufsberaterin – Damenoberbekleidung',
        company: 'Sandro Boutique Berlin',
        location: 'Berlin, Deutschland',
        startDate: 'September 2023',
        endDate: 'Heute',
        current: true,
        description: 'Aktive Verkaufssteuerung und persönliche Beratung anspruchsvoller internationaler Kundschaft.',
        highlights: [
          'Übererfüllung der individuellen Monatsumsatzziele um durchschnittlich 118 % über 12 aufeinanderfolgende Monate.',
          'Aufbau eines VIP-Kundenstamms mit über 250 Stammkunden und einem um 35 % höheren Durchschnittsbon.',
          'Verantwortliche Umsetzung der wöchentlichen Schaufenstergestaltung gemäß Gruppenrichtlinien.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Verkaufsberaterin Luxus-Accessoires',
        company: 'KaDeWe Berlin',
        location: 'Berlin, Deutschland',
        startDate: 'Oktober 2021',
        endDate: 'August 2023',
        current: false,
        description: 'Fachberatung und Verkauf im Bereich Lederwaren und hochwertige Accessoires.',
        highlights: [
          'Zweisprachige Kundenberatung (Deutsch/Englisch) für internationale Besucher und Stammkunden.',
          'Lückenlose Bestandsführung und tägliche Warendisposition ohne Fehlbestände.',
          'Einarbeitung und Mentoring von 3 neuen Junior-Mitarbeitenden in beratenden Verkaufstechniken.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Ausbildung zur Kauffrau im Einzelhandel (IHK)',
        field: 'Handel & Kundenberatung',
        institution: 'OSZ Handel I Berlin',
        location: 'Berlin',
        year: '2021',
        details: 'Jahrgangsbeste – Schwerpunkt Omnichannel-Kundenbindung.'
      },
      {
        id: 'edu-2',
        degree: 'Allgemeine Hochschulreife (Abitur)',
        field: 'Wirtschaft & Sprachen',
        institution: 'Goethe-Gymnasium',
        location: 'Berlin',
        year: '2019',
        details: 'Abschlussnote 1,6.'
      }
    ],
    skills: [
      'Beratender Verkauf & Upselling',
      'Kassenführung & Abrechnung',
      'Visual Merchandising',
      'Warenwirtschaft & Bestandsmanagement',
      'POS-Systeme (Cegid, Salesforce)',
      'VIP-Kundenbindung'
    ],
    softSkills: [
      'Ausgeprägte Serviceorientierung',
      'Kommunikationsstärke',
      'Teamgeist',
      'Belastbarkeit',
      'Sorgfalt & Zuverlässigkeit'
    ],
    languages: [
      { id: 'lang-1', language: 'Deutsch', level: 'Muttersprache' },
      { id: 'lang-2', language: 'Englisch', level: 'Verhandlungssicher (C1)' },
      { id: 'lang-3', language: 'Französisch', level: 'Gute Kenntnisse (B1)' }
    ],
    interests: [
      'Modegeschichte & Nachhaltiges Design',
      'Stadtfotografie',
      'Laufsport (Berliner Halbmarathon)'
    ],
    certifications: [
      'IHK-Zertifikat Retail Management',
      'Ersthelfer im Betrieb'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Frau Becker, Personalleitung',
      recipientCompany: 'Breuninger & Premium Fashion GmbH',
      recipientAddress: '10117 Berlin',
      date: '27. Oktober 2026',
      subject: 'Bewerbung als Senior Verkaufsberaterin für Premium-Mode',
      salutation: 'Sehr geehrte Frau Becker',
      intro: 'Mit großem Interesse verfolge ich die Entwicklung Ihres Hauses und bewerbe mich hiermit mit voller Begeisterung auf die ausgeschriebene Position als Senior Verkaufsberaterin.',
      bodyParagraph1: 'Durch meine über vierjährige Berufserfahrung im gehobenen Modeeinzelhandel bei KaDeWe und Sandro habe ich ein ausgeprägtes Gespür für exzellenten Kundenservice und maßgeschneiderte Beratung entwickelt. In meiner aktuellen Position übertreffe ich regelmäßig meine monatlichen Umsatzvorgaben um über 18 % und betreue einen festen Stamm an VIP-Kundinnen.',
      bodyParagraph2: 'Gerne möchte ich meine Leidenschaft für hochwertige Mode, meine Abschlussstärke und meine Erfahrung im Visual Merchandising gewinnbringend in Ihr Team einbringen.',
      conclusion: 'Über die Einladung zu einem persönlichen Vorstellungsgespräch freue ich mich sehr.',
      signoff: 'Mit freundlichen Grüßen',
    }
  },
  en: {
    personalInfo: {
      firstName: 'Emily',
      lastName: 'Bennett',
      title: 'Senior Retail Sales Advisor & Luxury Fashion',
      email: 'emily.bennett@email.co.uk',
      phone: '+44 7700 900412',
      address: '24 Regent Street',
      city: 'London',
      postalCode: 'W1B 5AS',
      country: 'United Kingdom',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Full UK Driving Licence',
      linkedin: 'linkedin.com/in/emily-bennett-retail',
      website: '',
      summary: 'Results-driven Senior Sales Advisor with 4+ years of experience in luxury and contemporary womenswear. Proven track record in clienteling, visual merchandising, and exceeding monthly revenue targets by delivering bespoke shopping experiences.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Senior Sales Advisor – Womenswear',
        company: 'Sandro Flagship Boutique',
        location: 'London, UK',
        startDate: 'September 2023',
        endDate: 'Present',
        current: true,
        description: 'Delivering tailored styling consultations and driving store KPIs for international clientele.',
        highlights: [
          'Exceeded monthly individual sales targets by 118% across 12 consecutive months.',
          'Built and nurtured a VIP client book of 250+ repeat buyers with a 35% higher average transaction value.',
          'Executed weekly window and floor visual merchandising updates aligned with brand guidelines.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Luxury Sales Associate',
        company: 'Selfridges Oxford Street',
        location: 'London, UK',
        startDate: 'October 2021',
        endDate: 'August 2023',
        current: false,
        description: 'Consultative selling across designer leather goods and seasonal accessories.',
        highlights: [
          'Provided bilingual service (English/French) to international tourists and local clients.',
          'Maintained 100% stock accuracy through daily inventory audits and replenishment workflows.',
          'Trained and mentored 3 junior associates on consultative selling and POS operations.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'BA (Hons) Fashion Retail Management',
        field: 'Retail & Merchandising',
        institution: 'London College of Fashion',
        location: 'London',
        year: '2021',
        details: 'First Class Honours – Dissertation on omnichannel luxury clienteling.'
      },
      {
        id: 'edu-2',
        degree: 'A-Levels in Business, English Literature & French',
        field: 'Business & Humanities',
        institution: 'Westminster Sixth Form',
        location: 'London',
        year: '2018',
        details: 'Grades: A*AA.'
      }
    ],
    skills: [
      'Consultative & Luxury Sales',
      'POS & Cash Reconciliation',
      'Visual Merchandising',
      'Inventory & Stock Control',
      'Retail CRM (Cegid, Salesforce)',
      'VIP Clienteling'
    ],
    softSkills: [
      'Customer Centricity',
      'Persuasive Communication',
      'Team Leadership',
      'Resilience Under Pressure',
      'Attention to Detail'
    ],
    languages: [
      { id: 'lang-1', language: 'English', level: 'Native speaker' },
      { id: 'lang-2', language: 'French', level: 'Fluent (C1)' },
      { id: 'lang-3', language: 'Spanish', level: 'Intermediate (B1)' }
    ],
    interests: [
      'Sustainable Fashion History',
      'Street Photography',
      'Half-Marathon Running'
    ],
    certifications: [
      'Cegid Retail Y2 Certified Specialist',
      'Workplace First Aid Certificate'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Hiring Manager',
      recipientCompany: 'Harrods Luxury Retail Group',
      recipientAddress: 'Knightsbridge, London SW1X 7XL',
      date: '27 October 2026',
      subject: 'Application for Senior Retail Sales Advisor Position',
      salutation: 'Dear Hiring Manager',
      intro: 'With a strong admiration for your brand heritage and customer service excellence, I am delighted to submit my application for the Senior Retail Sales Advisor role.',
      bodyParagraph1: 'Over the past four years at Selfridges and Sandro, I have honed a consultative selling approach focused on personalized styling and long-term client retention. In my current position, I consistently exceed sales quotas by 18% and manage a portfolio of over 250 VIP clients.',
      bodyParagraph2: 'Joining your boutique team offers an exciting opportunity to bring my commercial drive, visual merchandising skills, and multilingual client care to an inspiring luxury retail environment.',
      conclusion: 'Thank you for considering my application. I would welcome the opportunity to discuss how my experience aligns with your team goals at interview.',
      signoff: 'Yours sincerely',
    }
  },
  es: {
    personalInfo: {
      firstName: 'Lucía',
      lastName: 'García',
      title: 'Asesora de Ventas Senior – Moda y Lujo',
      email: 'lucia.garcia@email.es',
      phone: '+34 612 849 302',
      address: 'Calle de Serrano 52',
      city: 'Madrid',
      postalCode: '28001',
      country: 'España',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Permiso de conducir B',
      linkedin: 'linkedin.com/in/lucia-garcia-retail',
      website: '',
      summary: 'Asesora de ventas con más de 4 años de experiencia en moda femenina de alta gama. Experta en atención personalizada, visual merchandising y fidelización VIP, con superación constante de los objetivos mensuales de facturación.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Asesora de Ventas Senior – Moda Femenina',
        company: 'Boutique Sandro Madrid',
        location: 'Madrid, España',
        startDate: 'Septiembre 2023',
        endDate: 'Actualidad',
        current: true,
        description: 'Gestión comercial en tienda y asesoramiento de imagen a clientela nacional e internacional.',
        highlights: [
          'Superación del 118 % de los objetivos mensuales individuales de venta durante 12 meses consecutivos.',
          'Creación de una cartera de 250+ clientes VIP con un ticket medio un 35 % superior al promedio de tienda.',
          'Implantación semanal de escaparates siguiendo las directrices de visual merchandising.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Asesora de Ventas Artículos de Lujo',
        company: 'El Corte Inglés Castellana',
        location: 'Madrid, España',
        startDate: 'Octubre 2021',
        endDate: 'Agosto 2023',
        current: false,
        description: 'Venta consultiva en el córner de marroquinería y accesorios de lujo.',
        highlights: [
          'Atención bilingüe (español/inglés) a turistas internacionales y clientes locales.',
          'Control diario de inventario y reposición sin roturas de stock.',
          'Formación y mentoría de 3 nuevos vendedores júnior en técnicas de cierre.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Grado Superior en Gestión de Ventas y Espacios Comerciales',
        field: 'Comercio y Marketing',
        institution: 'IES Clara del Rey',
        location: 'Madrid',
        year: '2021',
        details: 'Matrícula de honor en atención omnicanal al cliente.'
      },
      {
        id: 'edu-2',
        degree: 'Bachillerato de Ciencias Sociales',
        field: 'Economía',
        institution: 'Instituto Beatriz Galindo',
        location: 'Madrid',
        year: '2019',
        details: 'Nota media sobresaliente.'
      }
    ],
    skills: [
      'Venta consultiva',
      'Gestión de caja y cobros',
      'Visual Merchandising',
      'Control de stock e inventario',
      'CRM Retail (Cegid, Salesforce)',
      'Fidelización de clientes VIP'
    ],
    softSkills: [
      'Vocación de servicio',
      'Comunicación persuasiva',
      'Trabajo en equipo',
      'Tolerancia al estrés',
      'Organización'
    ],
    languages: [
      { id: 'lang-1', language: 'Español', level: 'Lengua materna' },
      { id: 'lang-2', language: 'Inglés', level: 'Nivel profesional avanzado (C1)' },
      { id: 'lang-3', language: 'Francés', level: 'Intermedio (B1)' }
    ],
    interests: [
      'Historia de la moda',
      'Fotografía urbana',
      'Running (Media Maratón de Madrid)'
    ],
    certifications: [
      'Certificación Cegid Retail Y2',
      'Curso de Primeros Auxilios'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Dirección de Recursos Humanos',
      recipientCompany: 'Grupo Inditex / Loewe Boutique',
      recipientAddress: '28001 Madrid',
      date: '27 de octubre de 2026',
      subject: 'Candidatura para el puesto de Asesora de Ventas Senior',
      salutation: 'Estimado/a responsable de selección',
      intro: 'Admiradora de la excelencia y trayectoria de su firma, le presento con gran entusiasmo mi candidatura para el puesto de Asesora de Ventas Senior.',
      bodyParagraph1: 'Con más de cuatro años de experiencia en el sector de la moda y el lujo en Madrid, he consolidado habilidades avanzadas de estilismo y venta consultiva. En mi puesto actual supero de forma sostenida mis metas comerciales en más de un 18 % y gestiono una cartera activa de clientes VIP.',
      bodyParagraph2: 'Formar parte de su equipo me permitiría aportar mi dinamismo comercial, dominio de idiomas y pasión por la excelencia en el punto de venta.',
      conclusion: 'Agradezco de antemano su tiempo y quedo a su entera disposición para mantener una entrevista personal.',
      signoff: 'Atentamente',
    }
  },
  it: {
    personalInfo: {
      firstName: 'Giulia',
      lastName: 'Conti',
      title: 'Consulente alle Vendite Senior – Moda & Lusso',
      email: 'giulia.conti@email.it',
      phone: '+39 347 829 1042',
      address: 'Via Montenapoleone 18',
      city: 'Milano',
      postalCode: '20121',
      country: 'Italia',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Patente B',
      linkedin: 'linkedin.com/in/giulia-conti-retail',
      website: '',
      summary: 'Consulente alle vendite Senior con 4 anni di esperienza nel settore abbigliamento di alta gamma. Specializzata in accoglienza personalizzata, visual merchandising e fidelizzazione clienti VIP con costante superamento dei KPI di vendita.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Consulente alle Vendite Senior – Abbigliamento Donna',
        company: 'Boutique Sandro Milano',
        location: 'Milano, Italia',
        startDate: 'Settembre 2023',
        endDate: 'Attuale',
        current: true,
        description: 'Gestione boutique e consulenza di stile su misura per una clientela internazionale.',
        highlights: [
          'Superamento del 118% degli obiettivi mensili individuali di fatturato per 12 mesi consecutivi.',
          'Creazione di un portafoglio di oltre 250 clienti VIP con scontrino medio superiore del 35% alla media.',
          'Allestimento settimanale delle vetrine secondo le linee guida Visual Merchandising del gruppo.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Addetta Vendite Lusso',
        company: 'La Rinascente Milano Duomo',
        location: 'Milano, Italia',
        startDate: 'Ottobre 2021',
        endDate: 'Agosto 2023',
        current: false,
        description: 'Vendita assistita nel reparto pelletteria e accessori di lusso.',
        highlights: [
          'Accoglienza e consulenza bilingue (italiano/inglese) per clienti internazionali.',
          'Gestione quotidiana dell’inventario e riassortimento senza rotture di stock.',
          'Formazione e affiancamento di 3 nuove risorse junior.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Laurea Triennale in Economia e Gestione delle Imprese Moda',
        field: 'Retail & Marketing',
        institution: 'Università Cattolica del Sacro Cuore',
        location: 'Milano',
        year: '2021',
        details: 'Votazione 110/110.'
      }
    ],
    skills: [
      'Tecniche di vendita consulenziale',
      'Gestione cassa e pagamenti',
      'Visual Merchandising',
      'Gestione magazzino e stock',
      'Software Retail (Cegid, Salesforce)',
      'Clienteling VIP'
    ],
    softSkills: [
      'Orientamento al cliente',
      'Comunicazione efficace',
      'Lavoro di squadra',
      'Gestione dello stress',
      'Precisione'
    ],
    languages: [
      { id: 'lang-1', language: 'Italiano', level: 'Madrelingua' },
      { id: 'lang-2', language: 'Inglese', level: 'Fluente professionale (C1)' },
      { id: 'lang-3', language: 'Francese', level: 'Intermedio (B1)' }
    ],
    interests: [
      'Storia della moda e Alta Sartoria',
      'Fotografia urbana',
      'Corsa (Mezza Maratona)'
    ],
    certifications: [
      'Certificazione Cegid Retail Y2',
      'Attestato Primo Soccorso Aziendale'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Responsabile Risorse Umane',
      recipientCompany: 'Maison Luxury Boutique Milano',
      recipientAddress: '20121 Milano',
      date: '27 Ottobre 2026',
      subject: 'Candidatura per il ruolo di Consulente alle Vendite Senior',
      salutation: 'Gentile Responsabile',
      intro: 'Con vivo interesse per l’eccellenza che contraddistingue la Vostra Maison, sottopongo la mia candidatura per la posizione di Consulente alle Vendite Senior.',
      bodyParagraph1: 'Forte di 4 anni di esperienza nel retail di alta gamma a Milano, ho maturato competenze solide nella vendita assistita e nella fidelizzazione della clientela VIP, superando costantemente i target commerciali assegnati di oltre il 18%.',
      bodyParagraph2: 'Entrare a far parte del Vostro team rappresenterebbe l’opportunità ideale per mettere al servizio del brand la mia passione per la moda e la mia capacità consulenziale.',
      conclusion: 'Resto a disposizione per un colloquio conoscitivo.',
      signoff: 'Cordiali saluti',
    }
  },
  pt: {
    personalInfo: {
      firstName: 'Sofia',
      lastName: 'Almeida',
      title: 'Consultora de Vendas Sénior – Moda & Retalho',
      email: 'sofia.almeida@email.pt',
      phone: '+351 914 829 301',
      address: 'Avenida da Liberdade 180',
      city: 'Lisboa',
      postalCode: '1250-146',
      country: 'Portugal',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Carta de Condução B',
      linkedin: 'linkedin.com/in/sofia-almeida-retail',
      website: '',
      summary: 'Consultora de vendas apaixonada com 4 anos de experiência em pronto-a-vestir premium. Especialista em atendimento personalizado, visual merchandising e fidelização de clientes VIP com superação consistente de metas.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Consultora de Vendas Sénior – Moda Feminina',
        company: 'Boutique Sandro Lisboa',
        location: 'Lisboa, Portugal',
        startDate: 'Setembro 2023',
        endDate: 'Atual',
        current: true,
        description: 'Atendimento consultivo e gestão comercial de clientela internacional.',
        highlights: [
          'Superação de 118% dos objetivos mensais individuais de faturação durante 12 meses consecutivos.',
          'Criação de carteira de 250+ clientes VIP com valor médio de compra 35% acima da média de loja.',
          'Execução semanal de montras seguindo as diretrizes de Visual Merchandising.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Consultora de Vendas Produtos de Luxo',
        company: 'El Corte Inglés Lisboa',
        location: 'Lisboa, Portugal',
        startDate: 'Outubro 2021',
        endDate: 'Agosto 2023',
        current: false,
        description: 'Venda assistida no espaço de marroquinaria e acessórios premium.',
        highlights: [
          'Atendimento bilingue (português/inglês) a turistas e clientes locais.',
          'Controlo diário de inventário e reposição sem ruturas de stock.',
          'Formação de 3 novos vendedores juniores em argumentação de venda.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Licenciatura em Gestão de Marketing e Retalho',
        field: 'Comércio & Gestão',
        institution: 'Instituto Politécnico de Lisboa',
        location: 'Lisboa',
        year: '2021',
        details: 'Média final de 17 valores.'
      }
    ],
    skills: [
      'Venda consultiva',
      'Gestão de caixa e faturação',
      'Visual Merchandising',
      'Gestão de stocks',
      'Software Retalho (Cegid, Salesforce)',
      'Fidelização VIP'
    ],
    softSkills: [
      'Foco no cliente',
      'Comunicação assertiva',
      'Espírito de equipa',
      'Resistência ao stress',
      'Rigor'
    ],
    languages: [
      { id: 'lang-1', language: 'Português', level: 'Língua materna' },
      { id: 'lang-2', language: 'Inglês', level: 'Fluente profissional (C1)' },
      { id: 'lang-3', language: 'Espanhol', level: 'Intermédio (B1)' }
    ],
    interests: [
      'História da moda',
      'Fotografia urbana',
      'Corrida (Meia Maratona)'
    ],
    certifications: [
      'Certificação Cegid Retail Y2',
      'Curso de Primeiros Socorros'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Direção de Recursos Humanos',
      recipientCompany: 'Grupo Fashion & Luxury Portugal',
      recipientAddress: '1250-146 Lisboa',
      date: '27 de Outubro de 2026',
      subject: 'Candidatura à função de Consultora de Vendas Sénior',
      salutation: 'Exmo.(a) Senhor(a)',
      intro: 'Com grande admiração pelo prestígio da Vossa marca, apresento com entusiasmo a minha candidatura para o cargo de Consultora de Vendas Sénior.',
      bodyParagraph1: 'Com 4 anos de experiência no retalho de luxo em Lisboa, desenvolvi competências sólidas em atendimento personalizado e gestão de carteira VIP, superando regularmente os meus objetivos comerciais em mais de 18%.',
      bodyParagraph2: 'Integrar a Vossa equipa será uma excelente oportunidade para contribuir com o meu dinamismo comercial e foco na excelência.',
      conclusion: 'Agradeço a atenção dispensada e fico inteiramente disponível para uma entrevista.',
      signoff: 'Com os melhores cumprimentos',
    }
  },
  nl: {
    personalInfo: {
      firstName: 'Lotte',
      lastName: 'de Vries',
      title: 'Senior Verkoopadviseur Mode & Luxe Retail',
      email: 'lotte.devries@email.nl',
      phone: '+31 6 4829 1034',
      address: 'P.C. Hooftstraat 88',
      city: 'Amsterdam',
      postalCode: '1071 CC',
      country: 'Nederland',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Rijbewijs B',
      linkedin: 'linkedin.com/in/lotte-devries-retail',
      website: '',
      summary: 'Gedreven Senior Verkoopadviseur met meer dan 4 jaar ervaring in het hoogwaardige damesmode-segment. Gespecialiseerd in persoonlijk stijladvies, visual merchandising en VIP-klantbinding met bewezen omzetgroei.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Senior Verkoopadviseur – Damesmode',
        company: 'Sandro Boutique Amsterdam',
        location: 'Amsterdam, Nederland',
        startDate: 'September 2023',
        endDate: 'Heden',
        current: true,
        description: 'Winkelvloermanagement en op maat gemaakt stylingadvies voor internationale klanten.',
        highlights: [
          '118% van de individuele maandelijkse omzetdoelstellingen behaald gedurende 12 opeenvolgende maanden.',
          'VIP-klantenbestand van 250+ trouwe klanten opgebouwd met 35% hogere gemiddelde orderwaarde.',
          'Wekelijkse etalage-inrichting volgens internationale visual merchandising richtlijnen.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Verkoopmedewerker Luxe Accessoires',
        company: 'De Bijenkorf Amsterdam',
        location: 'Amsterdam, Nederland',
        startDate: 'Oktober 2021',
        endDate: 'Augustus 2023',
        current: false,
        description: 'Adviserende verkoop op de afdeling lederwaren en luxe accessoires.',
        highlights: [
          'Tweetalige klantenservice (Nederlands/Engels) voor internationale en lokale bezoekers.',
          'Dagelijks voorraadbeheer zonder voorraadtekorten.',
          'Begeleiden en trainen van 3 nieuwe junior verkoopmedewerkers.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'HBO Commerciële Economie & Retail Management',
        field: 'Retail & Marketing',
        institution: 'Hogeschool van Amsterdam',
        location: 'Amsterdam',
        year: '2021',
        details: 'Cum laude afgestudeerd.'
      }
    ],
    skills: [
      'Adviserende verkoop',
      'Kassabeheer',
      'Visual Merchandising',
      'Voorraadbeheer',
      'Retail CRM (Cegid, Salesforce)',
      'VIP Clienteling'
    ],
    softSkills: [
      'Klantgerichtheid',
      'Sterke communicatie',
      'Teamspeler',
      'Stressbestendig',
      'Nauwkeurigheid'
    ],
    languages: [
      { id: 'lang-1', language: 'Nederlands', level: 'Moedertaal' },
      { id: 'lang-2', language: 'Engels', level: 'Vloeiend zakelijk (C1)' },
      { id: 'lang-3', language: 'Duits', level: 'Gemiddeld (B1)' }
    ],
    interests: [
      'Modegeschiedenis',
      'Straatfotografie',
      'Hardlopen (Halve Marathon)'
    ],
    certifications: [
      'Cegid Retail Y2 Certificaat',
      'BHV Bedrijfshulpverlening'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'HR Manager',
      recipientCompany: 'De Bijenkorf Luxury Retail',
      recipientAddress: '1012 JS Amsterdam',
      date: '27 oktober 2026',
      subject: 'Sollicitatie Senior Verkoopadviseur Mode',
      salutation: 'Geachte heer/mevrouw',
      intro: 'Met veel enthousiasme solliciteer ik naar de functie van Senior Verkoopadviseur binnen uw toonaangevende modehuis.',
      bodyParagraph1: 'Met vier jaar werkervaring in het luxe retailsegment bij De Bijenkorf en Sandro heb ik een sterke expertise opgebouwd in persoonlijke klantbenadering en het consequent overtreffen van verkoopdoelen met gemiddeld 18%.',
      bodyParagraph2: 'Ik kijk ernaar uit mijn commerciële gedrevenheid en passie voor gastvrijheid in te zetten voor uw team.',
      conclusion: 'Graag licht ik mijn motivatie toe in een persoonlijk kennismakingsgesprek.',
      signoff: 'Met vriendelijke groet',
    }
  },
  pl: {
    personalInfo: {
      firstName: 'Zuzanna',
      lastName: 'Kowalska',
      title: 'Starszy Doradca Klienta – Moda Premium',
      email: 'zuzanna.kowalska@email.pl',
      phone: '+48 602 481 920',
      address: 'ul. Mokotowska 49',
      city: 'Warszawa',
      postalCode: '00-542',
      country: 'Polska',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Prawo jazdy kat. B',
      linkedin: 'linkedin.com/in/zuzanna-kowalska-retail',
      website: '',
      summary: 'Zaangażowany Starszy Doradca Klienta z 4-letnim doświadczeniem w branży mody luksusowej. Ekspertka w doradztwie stylizacyjnym, visual merchandisingu oraz budowaniu relacji z klientami VIP, regularnie przekraczająca plany sprzedażowe.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Starszy Doradca Klienta – Moda Damska',
        company: 'Butik Sandro Warszawa',
        location: 'Warszawa, Polska',
        startDate: 'Wrzesień 2023',
        endDate: 'Obecnie',
        current: true,
        description: 'Prowadzenie sprzedaży oraz indywidualne doradztwo dla klientów krajowych i zagranicznych.',
        highlights: [
          'Realizacja indywidualnych planów sprzedażowych na poziomie 118% przez 12 kolejnych miesięcy.',
          'Zbudowanie bazy ponad 250 stałych klientów VIP ze średnim paragonem wyższym o 35%.',
          'Cotygodniowa aranżacja witryn zgodnie ze standardami Visual Merchandising.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Doradca ds. Sprzedaży Produktów Luksusowych',
        company: 'Vitkac Dom Handlowy',
        location: 'Warszawa, Polska',
        startDate: 'Październik 2021',
        endDate: 'Sierpień 2023',
        current: false,
        description: 'Sprzedaż doradcza w strefie galanterii skórzanej i akcesoriów premium.',
        highlights: [
          'Dwujęzyczna obsługa klientów (polski/angielski).',
          'Codzienna kontrola stanów magazynowych bez braków towarowych.',
          'Wdrożenie i mentoring 3 młodszych sprzedawców.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Licencjat z Zarządzania i Marketingu w Handlu',
        field: 'Zarządzanie',
        institution: 'Szkoła Główna Handlowa w Warszawie',
        location: 'Warszawa',
        year: '2021',
        details: 'Wyróżnienie za pracę dyplomową o lojalności klientów.'
      }
    ],
    skills: [
      'Sprzedaż doradcza i upselling',
      'Obsługa kasy fiskalnej i terminali',
      'Visual Merchandising',
      'Zarządzanie zapasami',
      'Systemy Retail (Cegid, Salesforce)',
      'Obsługa klientów VIP'
    ],
    softSkills: [
      'Wysoka kultura osobista',
      'Komunikatywność',
      'Praca zespołowa',
      'Odporność na stres',
      'Skrupulatność'
    ],
    languages: [
      { id: 'lang-1', language: 'Polski', level: 'Język ojczysty' },
      { id: 'lang-2', language: 'Angielski', level: 'Biegły biznesowy (C1)' },
      { id: 'lang-3', language: 'Niemiecki', level: 'Średniozaawansowany (B1)' }
    ],
    interests: [
      'Historia mody',
      'Fotografia miejska',
      'Bieganie (Półmaraton Warszawski)'
    ],
    certifications: [
      'Certyfikat Cegid Retail Y2',
      'Szkolenie z pierwszej pomocy'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Dział Rekrutacji HR',
      recipientCompany: 'LPP / Vitkac Luxury Group',
      recipientAddress: '00-503 Warszawa',
      date: '27 października 2026',
      subject: 'Aplikacja na stanowisko Starszego Doradcy Klienta',
      salutation: 'Szanowni Państwo',
      intro: 'Z dużym zainteresowaniem śledzę rozwój Państwa marki i pragnę złożyć swoją aplikację na stanowisko Starszego Doradcy Klienta.',
      bodyParagraph1: 'Przez ostatnie 4 lata zdobywałam doświadczenie w sektorze mody premium w Warszawie, regularnie przekraczając miesięczne cele sprzedażowe o 18% oraz budując lojalne relacje z klientami VIP.',
      bodyParagraph2: 'Chętnie wykorzystam swoją wiedzę z zakresu visual merchandisingu i standardów obsługi w Państwa zespole.',
      conclusion: 'Będę zaszczycona możliwością przedstawienia swojej kandydatury podczas rozmowy rekrutacyjnej.',
      signoff: 'Z poważaniem',
    }
  },
  ar: {
    personalInfo: {
      firstName: 'ليلى',
      lastName: 'المنصور',
      title: 'مستشارة مبيعات أولى – الأزياء الراقية والتجزئة',
      email: 'layla.almansour@email.com',
      phone: '+971 50 482 9104',
      address: 'شارع الشيخ زايد',
      city: 'دبي',
      postalCode: '00000',
      country: 'الإمارات العربية المتحدة',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'رخصة قيادة سارية',
      linkedin: 'linkedin.com/in/layla-almansour',
      website: '',
      summary: 'مستشارة مبيعات متميزة بخبرة تتجاوز 4 سنوات في قطاع الأزياء الفاخرة والتجزئة. متخصصة في خدمة العملاء المخصصة، وتنسيق العرض المرئي، وبناء ولاء كبار الشخصيات، مع سجل حافل في تجاوز أهداف المبيعات الشهرية.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'مستشارة مبيعات أولى – الأزياء النسائية',
        company: 'بوتيك ساندرو دبي مول',
        location: 'دبي، الإمارات',
        startDate: 'سبتمبر 2023',
        endDate: 'حتى الآن',
        current: true,
        description: 'إدارة تجربة العميل وتقديم استشارات الأزياء لعملاء محليين ودوليين.',
        highlights: [
          'تحقيق نسبة 118% من أهداف المبيعات الشهرية الفردية لمدة 12 شهراً متتالية.',
          'بناء قاعدة بيانات تضم أكثر من 250 عميلاً من كبار الشخصيات بمتوسط فاتورة أعلى بنسبة 35%.',
          'تنسيق واجهات العرض الأسبوعية وفق معايير العلامة التجارية العالمية.'
        ]
      },
      {
        id: 'exp-2',
        role: 'مستشارة مبيعات المنتجات الفاخرة',
        company: 'غاليري لافاييت دبي',
        location: 'دبي، الإمارات',
        startDate: 'أكتوبر 2021',
        endDate: 'أغسطس 2023',
        current: false,
        description: 'البيع الاستشاري في قسم الحقائب الجلدية والإكسسوارات الفاخرة.',
        highlights: [
          'استقبال وتوجيه العملاء باللغتين العربية والإنجليزية والفرنسية.',
          'إدارة المخزون اليومي وإعادة التزويد دون أي انقطاع في المعروضات.',
          'تدريب وتوجيه 3 موظفين جدد على مهارات الإقناع وخدمة العملاء.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'بكالوريوس إدارة الأعمال والتسويق',
        field: 'التجارة والتجزئة',
        institution: 'جامعة دبي للأعمال',
        location: 'دبي',
        year: '2021',
        details: 'تقدير امتياز مع مرتبة الشرف.'
      }
    ],
    skills: [
      'تقنيات البيع الاستشاري',
      'إدارة نقاط البيع والمحاسبة',
      'التنسيق المرئي للمتاجر',
      'إدارة المخزون',
      'أنظمة التجزئة (Cegid, Salesforce)',
      'إدارة علاقات كبار العملاء VIP'
    ],
    softSkills: [
      'التميز في خدمة العملاء',
      'مهارات تواصل ممتازة',
      'العمل بروح الفريق',
      'المرونة تحت الضغط',
      'الدقة والتنظيم'
    ],
    languages: [
      { id: 'lang-1', language: 'العربية', level: 'اللغة الأم' },
      { id: 'lang-2', language: 'الإنجليزية', level: 'طلاقة مهنية (C1)' },
      { id: 'lang-3', language: 'الفرنسية', level: 'متوسط (B1)' }
    ],
    interests: [
      'تاريخ الأزياء والتصميم',
      'التصوير الفوتوغرافي',
      'الجري واللياقة البدنية'
    ],
    certifications: [
      'شهادة Cegid Retail Y2',
      'شهادة الإسعافات الأولية المهنية'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'السيد/ة مدير الموارد البشرية',
      recipientCompany: 'مجموعة التجزئة الفاخرة',
      recipientAddress: 'دبي، الإمارات العربية المتحدة',
      date: '27 أكتوبر 2026',
      subject: 'طلب الترشح لوظيفة مستشارة مبيعات أولى',
      salutation: 'تحية طيبة وبعد',
      intro: 'انطلاقاً من إعجابي الكبير بتميز علامتكم التجارية ومكانتها الرائدة، يسرني التقدم بطلب للعمل لديكم بصفة مستشارة مبيعات أولى.',
      bodyParagraph1: 'بخبرة عملية تمتد لأربع سنوات في عالم الأزياء الراقية في دبي، طورت مهارات متقدمة في خدمة العملاء وبناء قاعدة عملاء دائمين، مع تحقيق زيادة تفوق 18% عن الأهداف البيعية الشهرية.',
      bodyParagraph2: 'أتطلع بحماس للانضمام إلى فريقكم والمساهمة في تعزيز المبيعات وتقديم تجربة تسوق استثنائية تعكس قيم مؤسستكم.',
      conclusion: 'أشكركم على وقتكم وأتطلع لفرصة لقائكم في مقابلة شخصية.',
      signoff: 'وتفضلوا بقبول فائق الاحترام والتقدير',
    }
  },
  tr: {
    personalInfo: {
      firstName: 'Zeynep',
      lastName: 'Yılmaz',
      title: 'Kıdemli Satış Danışmanı – Lüks Moda & Perakende',
      email: 'zeynep.yilmaz@email.com.tr',
      phone: '+90 532 481 92 04',
      address: 'Abdi İpekçi Cad. No: 34',
      city: 'İstanbul',
      postalCode: '34367',
      country: 'Türkiye',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'B Sınıfı Ehliyet',
      linkedin: 'linkedin.com/in/zeynep-yilmaz-retail',
      website: '',
      summary: 'Üst segment kadın giyim ve lüks perakende alanında 4 yılı aşkın deneyime sahip Kıdemli Satış Danışmanı. Kişiye özel stil danışmanlığı, görsel mağazacılık ve VIP müşteri sadakati oluşturma konularında uzman, aylık ciro hedeflerini düzenli olarak aşan profesyonel.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Kıdemli Satış Danışmanı – Kadın Giyim',
        company: 'Sandro Nişantaşı Butik',
        location: 'İstanbul, Türkiye',
        startDate: 'Eylül 2023',
        endDate: 'Devam Ediyor',
        current: true,
        description: 'Mağaza satış yönetimi ve uluslararası müşterilere özel stil danışmanlığı.',
        highlights: [
          '12 ay boyunca bireysel aylık ciro hedeflerinin ortalama %118 üzerinde performans.',
          'Ortalama sepet tutarı %35 daha yüksek 250+ kişilik sadık VIP müşteri portföyü oluşturma.',
          'Global marka standartlarına uygun haftalık vitrin ve görsel düzenleme yönetimi.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Lüks Ürünler Satış Danışmanı',
        company: 'Beymen Zorlu Center',
        location: 'İstanbul, Türkiye',
        startDate: 'Ekim 2021',
        endDate: 'Ağustos 2023',
        current: false,
        description: 'Deri ürünleri ve lüks aksesuar bölümünde danışmanlık odaklı satış.',
        highlights: [
          'Yabancı turist ve yerli müşterilere Türkçe/İngilizce iki dilli hizmet.',
          'Sıfır stok açığıyla günlük envanter takibi ve ürün ikmali.',
          '3 yeni junior satış danışmanına satış teknikleri konusunda mentorluk.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'İşletme ve Perakende Yönetimi Lisans',
        field: 'İşletme & Pazarlama',
        institution: 'İstanbul Üniversitesi',
        location: 'İstanbul',
        year: '2021',
        details: 'Yüksek Onur Öğrencisi.'
      }
    ],
    skills: [
      'Danışmanlık odaklı satış teknikleri',
      'Kasa ve ödeme süreçleri yönetimi',
      'Görsel Mağazacılık (Visual Merchandising)',
      'Stok ve envanter yönetimi',
      'Perakende CRM (Cegid, Salesforce)',
      'VIP Müşteri İlişkileri'
    ],
    softSkills: [
      'Müşteri odaklılık',
      'Güçlü iletişim',
      'Takım çalışması',
      'Stres yönetimi',
      'Titizlik ve planlama'
    ],
    languages: [
      { id: 'lang-1', language: 'Türkçe', level: 'Anadil' },
      { id: 'lang-2', language: 'İngilizce', level: 'İleri Düzey (C1)' },
      { id: 'lang-3', language: 'Fransızca', level: 'Orta Düzey (B1)' }
    ],
    interests: [
      'Moda tarihi',
      'Şehir fotoğrafçılığı',
      'Koşu (Yarı Maraton)'
    ],
    certifications: [
      'Cegid Retail Y2 Uzmanlık Sertifikası',
      'İlk Yardım Sertifikası'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'İnsan Kaynakları Müdürlüğü',
      recipientCompany: 'Beymen & Lüks Perakende Grubu',
      recipientAddress: '34340 Beşiktaş, İstanbul',
      date: '27 Ekim 2026',
      subject: 'Kıdemli Satış Danışmanı Pozisyonu Başvurusu',
      salutation: 'Sayın İlgili',
      intro: 'Markanızın perakende sektöründeki öncü konumunu yakından takip ederek, Kıdemli Satış Danışmanı pozisyonu için başvurumu bilgilerinize sunuyorum.',
      bodyParagraph1: 'İstanbul’un önde gelen lüks moda noktalarında geçirdiğim dört yıl boyunca kişiselleştirilmiş müşteri deneyimi ve VIP portföy yönetimi konularında uzmanlaştım; hedeflerimi düzenli olarak %18’in üzerinde aştım.',
      bodyParagraph2: 'Ticari dinamizmimi ve görsel mağazacılık birikimimi ekibinizin başarısı için değerlendirmeyi heyecanla bekliyorum.',
      conclusion: 'Değerli vaktiniz için teşekkür eder, uygun görmeniz halinde yüz yüze görüşmeyi dilerim.',
      signoff: 'Saygılarımla',
    }
  },
  ru: {
    personalInfo: {
      firstName: 'Анна',
      lastName: 'Соколова',
      title: 'Старший консультант по продажам – Мода и Люкс',
      email: 'anna.sokolova@email.ru',
      phone: '+7 916 482 91 04',
      address: 'ул. Петровка, д. 10',
      city: 'Москва',
      postalCode: '107031',
      country: 'Россия',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: 'Водительское удостоверение категории B',
      linkedin: 'linkedin.com/in/anna-sokolova-retail',
      website: '',
      summary: 'Целеустремлённый старший консультант по продажам с 4-летним опытом работы в сегменте премиальной моды. Эксперт в персональном стайлинге, визуальном мерчандайзинге и работе с VIP-клиентами. Регулярно перевыполняю ежемесячные планы продаж.',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'Старший продавец-консультант – Женская одежда',
        company: 'Бутик Sandro',
        location: 'Москва',
        startDate: 'Сентябрь 2023',
        endDate: 'По настоящее время',
        current: true,
        description: 'Активные продажи и индивидуальный подбор гардероба для постоянных и международных клиентов.',
        highlights: [
          'Выполнение личного плана продаж на уровне 118% на протяжении 12 месяцев подряд.',
          'Формирование базы из 250+ лояльных VIP-клиентов со средним чеком на 35% выше среднего по бутику.',
          'Еженедельное оформление витрин в соответствии со стандартами визуального мерчандайзинга.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Консультант по люксовым аксессуарам',
        company: 'ЦУМ',
        location: 'Москва',
        startDate: 'Октябрь 2021',
        endDate: 'Август 2023',
        current: false,
        description: 'Экспертное консультирование в корнере кожгалантереи и аксессуаров премиум-класса.',
        highlights: [
          'Двуязычное обслуживание гостей (русский/английский).',
          'Ежедневный контроль остатков и поддержание 100% точности инвентаризации.',
          'Обучение и наставничество 3 новых младших консультантов.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Бакалавр менеджмента в ритейле и маркетинге',
        field: 'Коммерция и маркетинг',
        institution: 'РЭУ им. Г.В. Плеханова',
        location: 'Москва',
        year: '2021',
        details: 'Диплом с отличием.'
      }
    ],
    skills: [
      'Консультативные продажи и апсейл',
      'Работа с кассой и отчётностью',
      'Визуальный мерчандайзинг',
      'Управление товарным запасом',
      'CRM-системы (Cegid, Salesforce)',
      'VIP-клиентинг'
    ],
    softSkills: [
      'Высокая клиентоориентированность',
      'Грамотная коммуникация',
      'Командная работа',
      'Стрессоустойчивость',
      'Внимательность к деталям'
    ],
    languages: [
      { id: 'lang-1', language: 'Русский', level: 'Родной' },
      { id: 'lang-2', language: 'Английский', level: 'Свободный (C1)' },
      { id: 'lang-3', language: 'Французский', level: 'Средний (B1)' }
    ],
    interests: [
      'История моды',
      'Городская фотография',
      'Бег (полумарафон)'
    ],
    certifications: [
      'Сертификат Cegid Retail Y2',
      'Курс первой помощи'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: 'Руководителю отдела персонала',
      recipientCompany: 'Luxury Fashion Group',
      recipientAddress: '125009 Москва',
      date: '27 октября 2026',
      subject: 'Отклик на вакансию Старшего консультанта по продажам',
      salutation: 'Уважаемый руководитель',
      intro: 'С большим интересом слежу за развитием вашей компании и рада представить свою кандидатуру на позицию Старшего консультанта по продажам.',
      bodyParagraph1: 'За четыре года работы в премиальном ритейле в ЦУМе и бутике Sandro я отточила навыки персонального сервиса и стабильно перевыполняю планы выручки более чем на 18%.',
      bodyParagraph2: 'Буду рада применить свой опыт визуального мерчандайзинга и работы с VIP-клиентами для достижения новых коммерческих вершин вашей команды.',
      conclusion: 'Благодарю за рассмотрение резюме и буду рада личному собеседованию.',
      signoff: 'С уважением',
    }
  },
  ja: {
    personalInfo: {
      firstName: '美咲',
      lastName: '佐藤',
      title: 'シニアセールスアドバイザー（ラグジュアリーファッション）',
      email: 'misaki.sato@email.jp',
      phone: '090-4829-1042',
      address: '神宮前5-7-21',
      city: '東京都渋谷区',
      postalCode: '150-0001',
      country: '日本',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      showPhoto: true,
      drivingLicense: '普通自動車第一種免許',
      linkedin: 'linkedin.com/in/misaki-sato-retail',
      website: '',
      summary: 'ハイエンドアパレル業界で4年以上の経験を持つシニアセールスアドバイザー。パーソナルスタイリング、VMD（ビジュアルマーチャンダイジング）、VIP顧客育成に強みを持ち、12ヶ月連続で個人売上目標を達成・超過しています。',
    },
    experiences: [
      {
        id: 'exp-1',
        role: 'シニアセールスアドバイザー（ウィメンズ）',
        company: 'Sandro 表参道ブティック',
        location: '東京都渋谷区',
        startDate: '2023年9月',
        endDate: '現在',
        current: true,
        description: '店頭での接客販売および国内外の顧客に対するパーソナルコーディネート提案。',
        highlights: [
          '12ヶ月連続で個人月間売上目標を118%達成。',
          '250名以上のVIP顧客リストを構築し、店舗平均より35%高い客単価を実現。',
          '本社VMDガイドラインに沿った週次ウィンドウディスプレイおよび店内レイアウトの統括。'
        ]
      },
      {
        id: 'exp-2',
        role: 'ラグジュアリー販売スタッフ',
        company: '伊勢丹新宿店',
        location: '東京都新宿区',
        startDate: '2021年10月',
        endDate: '2023年8月',
        current: false,
        description: 'レザーグッズ・高級アクセサリーコーナーにおけるコンサルティング販売。',
        highlights: [
          '日本語・英語のバイリンガル接客による訪日外国人および国内顧客への対応。',
          '日々の正確な在庫管理と欠品ゼロの発注運用を維持。',
          '新人スタッフ3名の接客ロールプレイングおよびPOS操作指導を担当。'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: '商学部 マーケティング・リテール専攻 学士取得',
        field: '商学・マーケティング',
        institution: '青山学院大学',
        location: '東京都',
        year: '2021',
        details: '成績優秀者表彰（オムニチャネル顧客体験に関する卒業論文執筆）。'
      }
    ],
    skills: [
      'コンサルティング販売・提案力',
      'POSレジ・精算業務',
      'ビジュアルマーチャンダイジング（VMD）',
      '在庫管理・棚卸し',
      'リテールCRM（Cegid, Salesforce）',
      'VIPクライアンテリング'
    ],
    softSkills: [
      '高いホスピタリティ精神',
      '傾聴力とコミュニケーション力',
      'チームワーク',
      'プレッシャー下での冷静な対応力',
      '細部へのこだわり'
    ],
    languages: [
      { id: 'lang-1', language: '日本語', level: 'ネイティブ' },
      { id: 'lang-2', language: '英語', level: 'ビジネス上級（C1 / TOEIC 910）' },
      { id: 'lang-3', language: 'フランス語', level: '日常会話（B1）' }
    ],
    interests: [
      'ファッション史・オートクチュール研究',
      'ストリートフォトグラフィー',
      'ハーフマラソン'
    ],
    certifications: [
      'リテールマーケティング（販売士）2級',
      '上級救命技能認定'
    ],
    style: BASE_STYLE,
    coverLetter: {
      recipientName: '採用ご担当者様',
      recipientCompany: 'ラグジュアリーファッションジャパン株式会社',
      recipientAddress: '東京都港区南青山5丁目',
      date: '2026年10月27日',
      subject: 'シニアセールスアドバイザー職への応募',
      salutation: '採用ご担当者様',
      intro: '貴社の洗練されたブランド世界観と卓越した顧客体験に深く共感し、このたびシニアセールスアドバイザー職に応募いたしました。',
      bodyParagraph1: 'これまで伊勢丹新宿店および表参道ブティックでの4年間の実務を通じて、お客様一人ひとりに寄り添う提案力とVIP顧客との長期的な信頼関係構築を培ってまいりました。現職では月間売上目標を継続的に18%以上上回る成果を出しております。',
      bodyParagraph2: '培ってきた販売実績、VMDスキル、語学力を活かし、貴社店舗のさらなる売上拡大と顧客満足度向上に貢献できると確信しております。',
      conclusion: 'ぜひ一度面接の機会をいただけますと幸いです。何卒よろしくお願い申し上げます。',
      signoff: '敬具',
    }
  },
};

const EXTRA_JOB_TITLES: Record<SiteLanguage, { devTitle: string; devSummary: string; devSkills: string[]; devExpRole: string; nurseTitle: string; nurseSummary: string; marketingTitle: string; marketingSummary: string }> = {
  fr: {
    devTitle: 'Développeur Full Stack React / Node.js',
    devSummary: 'Développeur Full Stack rigoureux avec 3 ans d\'expérience dans la conception d\'applications web réactives et performantes.',
    devSkills: ['TypeScript', 'React / Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Docker & CI/CD'],
    devExpRole: 'Développeur Full Stack',
    nurseTitle: 'Infirmier / Infirmière Diplômé(e) d\'État (IDE)',
    nurseSummary: 'Infirmière D.E. expérimentée en service de soins critiques et coordination de parcours patients.',
    marketingTitle: 'Chargé(e) de Marketing Digital & SEO',
    marketingSummary: 'Spécialiste en acquisition organique SEO/SEA et campagnes multicanales axées ROI.',
  },
  de: {
    devTitle: 'Full-Stack-Entwickler (React / Node.js)',
    devSummary: 'Strukturierter Full-Stack-Entwickler mit 3 Jahren Erfahrung in der Entwicklung skalierbarer Webanwendungen mit TypeScript, React und Node.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker & CI/CD'],
    devExpRole: 'Full-Stack-Entwickler',
    nurseTitle: 'Examinierte Pflegefachkraft / Gesundheits- & Krankenpflegerin',
    nurseSummary: 'Engagierte Pflegefachkraft mit fundierter Erfahrung in der Intensivmedizin und Patientenbetreuung.',
    marketingTitle: 'Online Marketing & SEO Manager',
    marketingSummary: 'Spezialist für organisches Wachstum, Performance-Kampagnen und datengetriebene Konversionsoptimierung.',
  },
  en: {
    devTitle: 'Full Stack Developer (React / Node.js)',
    devSummary: 'Detail-oriented Full Stack Engineer with 3+ years of experience building scalable TypeScript, React, and Node.js web applications.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker & CI/CD'],
    devExpRole: 'Full Stack Engineer',
    nurseTitle: 'Registered Nurse (RN – Critical Care)',
    nurseSummary: 'Compassionate Registered Nurse experienced in acute hospital care, triage, and multidisciplinary coordination.',
    marketingTitle: 'Digital Marketing & SEO Specialist',
    marketingSummary: 'Growth marketer driving organic search traffic, paid acquisition, and conversion optimization.',
  },
  es: {
    devTitle: 'Desarrollador Full Stack React / Node.js',
    devSummary: 'Desarrollador Full Stack con 3 años de experiencia en aplicaciones web modernas con TypeScript, React y Node.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'Desarrollador Full Stack',
    nurseTitle: 'Enfermero/a Graduado/a (Cuidados Intensivos)',
    nurseSummary: 'Profesional de enfermería con sólida experiencia hospitalaria y atención integral al paciente.',
    marketingTitle: 'Especialista en Marketing Digital y SEO',
    marketingSummary: 'Estratega digital enfocado en posicionamiento orgánico, SEM y analítica web.',
  },
  it: {
    devTitle: 'Sviluppatore Full Stack React / Node.js',
    devSummary: 'Sviluppatore Full Stack con 3 anni di esperienza in applicazioni web scalabili con TypeScript, React e Node.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'Sviluppatore Full Stack',
    nurseTitle: 'Infermiere Professionale Laureato',
    nurseSummary: 'Infermiere esperto in area critica, gestione terapie e coordinamento clinico.',
    marketingTitle: 'Digital Marketing & SEO Specialist',
    marketingSummary: 'Specialista in acquisizione organica SEO, campagne ADV e analisi KPI.',
  },
  pt: {
    devTitle: 'Programador Full Stack React / Node.js',
    devSummary: 'Engenheiro Full Stack com 3 anos de experiência em aplicações web com TypeScript, React e Node.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'Programador Full Stack',
    nurseTitle: 'Enfermeiro/a Licenciado/a',
    nurseSummary: 'Enfermeiro/a dedicado/a com experiência em cuidados hospitalares intensivos.',
    marketingTitle: 'Especialista em Marketing Digital & SEO',
    marketingSummary: 'Especialista em crescimento orgânico, campanhas digitais e otimização de conversão.',
  },
  nl: {
    devTitle: 'Full Stack Developer React / Node.js',
    devSummary: 'Nauwkeurige Full Stack Developer met 3 jaar ervaring in schaalbare webapplicaties met TypeScript, React en Node.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'Full Stack Developer',
    nurseTitle: 'Gediplomeerd Verpleegkundige',
    nurseSummary: 'Ervaren verpleegkundige op de afdeling intensieve zorg en patiëntcoördinatie.',
    marketingTitle: 'Digital Marketing & SEO Specialist',
    marketingSummary: 'Online marketeer gespecialiseerd in zoekmachineoptimalisatie en datagedreven campagnes.',
  },
  pl: {
    devTitle: 'Full Stack Developer React / Node.js',
    devSummary: 'Programista Full Stack z 3-letnim doświadczeniem w budowaniu aplikacji webowych w TypeScript, React i Node.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'Full Stack Developer',
    nurseTitle: 'Pielęgniarka Dyplomowana / Pielęgniarz',
    nurseSummary: 'Doświadczona pielęgniarka w opiece szpitalnej i koordynacji leczenia pacjentów.',
    marketingTitle: 'Specjalista ds. Marketingu Cyfrowego i SEO',
    marketingSummary: 'Ekspert w pozyskiwaniu ruchu organicznego, kampaniach performance i analityce.',
  },
  ar: {
    devTitle: 'مطور ويب متكامل Full Stack React / Node.js',
    devSummary: 'مطور برمجيات متكامل بخبرة 3 سنوات في بناء تطبيقات الويب الحديثة باستخدام TypeScript وReact وNode.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'مطور Full Stack',
    nurseTitle: 'ممرض / ممرضة قانونية – العناية المركزة',
    nurseSummary: 'ممرض مجاز ذو خبرة في أقسام العناية الحرجة وتنسيق الرعاية الصحية للمرضى.',
    marketingTitle: 'أخصائي التسويق الرقمي وتحسين محركات البحث SEO',
    marketingSummary: 'خبير تسويق رقمي متخصص في زيادة الزيارات العضوية وإدارة الحملات الإعلانية.',
  },
  tr: {
    devTitle: 'Full Stack Yazılım Geliştirici (React / Node.js)',
    devSummary: 'TypeScript, React ve Node.js ile yüksek performanslı web uygulamaları geliştirmede 3 yıl deneyimli Full Stack Geliştirici.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'Full Stack Developer',
    nurseTitle: 'Uzman Hemşire (Yoğun Bakım)',
    nurseSummary: 'Hastane yoğun bakım süreçlerinde ve hasta bakım koordinasyonunda deneyimli hemşire.',
    marketingTitle: 'Dijital Pazarlama ve SEO Uzmanı',
    marketingSummary: 'Organik arama büyümesi ve dönüşüm optimizasyonu odaklı dijital pazarlama uzmanı.',
  },
  ru: {
    devTitle: 'Full Stack разработчик (React / Node.js)',
    devSummary: 'Full Stack разработчик с 3-летним опытом создания высоконагруженных веб-приложений на TypeScript, React и Node.js.',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'Full Stack разработчик',
    nurseTitle: 'Медицинская сестра / Медбрат высшей категории',
    nurseSummary: 'Опытный специалист в отделении интенсивной терапии и сопровождении пациентов.',
    marketingTitle: 'Специалист по цифровому маркетингу и SEO',
    marketingSummary: 'Эксперт по органическому росту трафика, аналитике и performance-маркетингу.',
  },
  ja: {
    devTitle: 'フルスタックエンジニア（React / Node.js）',
    devSummary: 'TypeScript・React・Node.jsを用いたスケーラブルなWebアプリケーション開発に3年以上の実務経験を持つエンジニア。',
    devSkills: ['TypeScript / JavaScript', 'React / Next.js', 'Node.js / Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    devExpRole: 'フルスタックエンジニア',
    nurseTitle: '正看護師（急性期・ICU担当）',
    nurseSummary: '急性期病棟での看護経験と多職種連携による患者ケアに豊富な実績を持つ正看護師。',
    marketingTitle: 'デジタルマーケティング・SEOスペシャリスト',
    marketingSummary: 'オーガニック検索流入の最大化とデータ分析に基づくWeb広告運用を担当。',
  },
};

export function getLocalizedDefaultResume(lang: SiteLanguage): ResumeData {
  const base = DEFAULT_RESUME_BY_LANG[lang] || DEFAULT_RESUME_BY_LANG.fr;
  return JSON.parse(JSON.stringify(base));
}

export function isBuiltinSampleResume(data: ResumeData): boolean {
  const email = (data?.personalInfo?.email || '').trim().toLowerCase();
  const knownEmails = new Set(
    Object.values(DEFAULT_RESUME_BY_LANG).map((r) => r.personalInfo.email.toLowerCase())
  );
  return knownEmails.has(email);
}

export function getLocalizedJobPresets(lang: SiteLanguage, frenchPresets: JobPreset[]): JobPreset[] {
  if (lang === 'fr') return frenchPresets;
  const localizedSample = DEFAULT_RESUME_BY_LANG[lang];
  const extra = EXTRA_JOB_TITLES[lang];

  return frenchPresets.map((p, idx) => {
    if (idx === 0) {
      return {
        ...p,
        title: localizedSample.personalInfo.title,
        summary: localizedSample.personalInfo.summary,
        skills: localizedSample.skills,
        softSkills: localizedSample.softSkills,
        experiences: localizedSample.experiences.map(({ id: _id, ...rest }) => rest),
        education: localizedSample.education.map(({ id: _id, ...rest }) => rest),
        languages: localizedSample.languages.map(({ id: _id, ...rest }) => rest),
        interests: localizedSample.interests,
      };
    }
    if (idx === 1) {
      return {
        ...p,
        title: extra.devTitle,
        summary: extra.devSummary,
        skills: extra.devSkills,
        experiences: p.experiences.map((e, i) => ({
          ...e,
          role: i === 0 ? extra.devExpRole : e.role,
          endDate: e.current ? '' : e.endDate,
          location: localizedSample.personalInfo.city,
        })),
        languages: localizedSample.languages.map(({ id: _id, ...rest }) => rest),
      };
    }
    if (idx === 2) {
      return {
        ...p,
        title: extra.nurseTitle,
        summary: extra.nurseSummary,
        languages: localizedSample.languages.map(({ id: _id, ...rest }) => rest),
      };
    }
    if (idx === 3) {
      return {
        ...p,
        title: extra.marketingTitle,
        summary: extra.marketingSummary,
        languages: localizedSample.languages.map(({ id: _id, ...rest }) => rest),
      };
    }
    return {
      ...p,
      languages: localizedSample.languages.map(({ id: _id, ...rest }) => rest),
    };
  });
}
