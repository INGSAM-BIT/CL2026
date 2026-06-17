
import React from 'react';
import { Shield, Zap, Battery, Building2, Droplets, Globe, Quote } from 'lucide-react';
import { Project, Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'turnkey',
    title: 'Centrales PV Clé en Main',
    description: 'Conception, installation et maintenance de centrales photovoltaïques de pointe.',
    detailedContent: 'Basés à Bamako, nos ingénieurs experts déploient des technologies solaires innovantes adaptées aux besoins énergétiques du Mali.',
    icon: <Zap className="w-8 h-8 text-amber-500" />,
    benefits: ['Étude PVSyst certifiée', 'Ingénierie de précision', 'Maintenance préventive']
  },
  {
    id: 'hybrid',
    title: 'Systèmes Hybrides & Stockage',
    description: 'Combinaison PV + Groupe électrogène pour une fourniture ininterrompue.',
    detailedContent: 'Nous maximisons l\'autonomie en couplant le solaire avec vos sources existantes, garantissant une fiabilité et une continuité de service absolue.',
    icon: <Battery className="w-8 h-8 text-blue-600" />,
    benefits: ['Économie de carburant', 'Stockage intelligent', 'Zéro coupure']
  },
  {
    id: 'industrial',
    title: 'Solutions Industrielles',
    description: 'Conversions solaires pour sites industriels, banques et salles serveurs.',
    detailedContent: 'Expertise haute puissance (plus de 150 installations) pour les infrastructures critiques et le secteur tertiaire.',
    icon: <Shield className="w-8 h-8 text-blue-900" />,
    benefits: ['Réduction empreinte carbone', 'Fiabilité réseau', 'Certifié Huawei/Victron']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'croix-rouge',
    title: 'Croix-Rouge Malienne',
    client: 'Humanitaire',
    capacity: '126.85 kWc',
    hardware: ['Architecture Huawei', '100 kWh Stockage', 'Transfo 150 kVA'],
    impact: 'Autonomie énergétique totale pour une infrastructure critique.',
    description: 'Une installation exemplaire garantissant la continuité des services humanitaires.',
    imageUrl: '/src/assets/images/croix_rouge_project_1781606569206.jpg',
    status: 'Complété',
    kpis: [{ label: 'Puissance', value: '126.8 kWc' }, { label: 'Stockage', value: '100 kWh' }, { label: 'Statut', value: 'Référence' }]
  },
  {
    id: 'pmu-mali',
    title: 'PMU Ségou & Koutiala',
    client: 'Secteur Public',
    capacity: '55 kWc',
    hardware: ['100 modules de 550 Wc', 'Onduleur Huawei 50 kW', 'Batterie 100 kWh'],
    impact: 'Sécurisation de l\'alimentation électrique de deux agences régionales et réduction d\'exposition aux coupures.',
    description: 'Déploiement de systèmes solaires de pointe pour sécuriser l\'exploitation publique au Mali.',
    imageUrl: '/src/assets/images/pmu_mali_project_1781606583382.jpg',
    status: 'Complété',
    kpis: [{ label: 'Client', value: 'PMU Mali' }, { label: 'Type', value: 'Huawei 50kW' }, { label: 'Autonomie', value: '100 kWh' }]
  },
  {
    id: 'hospital-kati',
    title: 'Hôpital de Kati & CSREF Bamako',
    client: 'Secteur Santé',
    capacity: 'Multi-sites (Kati, CSREF)',
    hardware: ['Systèmes critiques', 'Redondance énergétique'],
    impact: 'Sécurisation de l\'alimentation électrique des blocs opératoires.',
    description: 'Déploiement à l\'Hôpital de Kati et dans les Centres de Référence des Communes de Bamako (CSREF CII / CIII).',
    imageUrl: '/src/assets/images/hospital_mali_project_1781606650413.jpg',
    status: 'Complété',
    kpis: [{ label: 'Sites', value: 'Kati / CSREF Bamako' }, { label: 'Usage', value: 'Médical' }, { label: 'Fiabilité', value: '100%' }]
  },
  {
    id: 'afg-bank',
    title: 'AFG Bank (Mali)',
    client: 'Secteur Bancaire',
    capacity: '335.8 kWc',
    hardware: ['533 modules de 630 Wc', 'Stockage : 4 x 200 kWh'],
    impact: 'Réduction des coûts énergétiques et renforcement de l\'autonomie opérationnelle d\'un site sensible.',
    description: 'Projet solaire bancaire dimensionné pour les besoins critiques du siège.',
    imageUrl: '/src/assets/images/afg_bank_project_1781606598418.jpg',
    status: 'Complété',
    kpis: [{ label: 'Modules', value: '533 x 630W' }, { label: 'Capactité', value: '335.8 kWc' }, { label: 'Stockage', value: '800 kWh' }]
  },
  {
    id: 'bim-sa',
    title: 'Centrale Solaire Siège BIM s.a.',
    client: 'BIM s.a. (Groupe Attijariwafa Bank)',
    capacity: '545.6 kWc',
    storage: '860 kWh',
    hardware: [
      '880 Modules JinkoSolar 620W',
      '5 Onduleurs Huawei 100KTL',
      '4 Batteries LUNA2000 (860kWh)'
    ],
    impact: 'Premier siège bancaire au Mali alimenté à 100% par le solaire. Autonomie totale et décarbonation majeure.',
    description: 'Une infrastructure de pointe intégrant des ombrières de parking et un système de stockage massif pour sécuriser les opérations bancaires critiques.',
    imageUrl: '/src/assets/images/bim_bank_carport_1781606614465.jpg',
    status: 'Complété',
    kpis: [
      { label: 'Puissance', value: '545.6 kWc' },
      { label: 'Stockage', value: '860 kWh' },
      { label: 'CO2 Évité', value: '347 t/an' }
    ]
  }
];

// Exporting CHANTIER_PHOTOS to fix the import error in App.tsx
export const CHANTIER_PHOTOS = [
  {
    title: 'Centrale en carports Siège BIM',
    location: 'BIM s.a., Bamako',
    category: 'Extérieur',
    url: '/src/assets/images/bim_bank_carport_1781606614465.jpg'
  },
  {
    title: 'Armoires de batteries industrielles LFP',
    location: 'AFG Bank, Bamako',
    category: 'Technique',
    url: '/src/assets/images/afg_bank_project_1781606598418.jpg'
  },
  {
    title: 'Équipe d\'ingénieurs de Clean Energy',
    location: 'Bamako, Mali',
    category: 'Savoir-Faire',
    url: '/src/assets/images/engineering_team_mali_1781606629673.jpg'
  }
];

export const TESTIMONIALS = [
  {
    quote: "Clean Energy a su déployer une centrale fiable avec un suivi de maintenance exemplaire. Nous les recommandons vivement.",
    author: "PMU Mali (Envol Technologie SA)"
  },
  {
    quote: "L'engagement envers la qualité et la durabilité est remarquable. Leurs installations sont performantes et fiables.",
    author: "Croix Rouge Malienne"
  },
  {
    quote: "Leur expertise a été essentielle pour notre projet. Nous sommes très satisfaits de la solution installée.",
    author: "EDM SA"
  }
];

export const STATS = [
  { label: "Installations", value: 150, suffix: "+", icon: <Zap size={20} /> },
  { label: "Puissance Totale", value: 5, suffix: "MW+", icon: <Battery size={20} /> },
  { label: "Clients Industriels", value: 40, suffix: "+", icon: <Building2 size={20} /> },
  { label: "CO2 Évité / an", value: 1200, suffix: "t", icon: <Globe size={20} /> },
];

export const FAQ = [
  {
    question: "Pourquoi choisir Huawei pour mon installation solaire ?",
    answer: "Huawei est le leader mondial des onduleurs intelligents. Leurs solutions offrent une efficacité supérieure, une sécurité accrue (AFCI) et une gestion intelligente de l'énergie via l'IA."
  },
  {
    question: "Quelle est la durée de vie d'une installation solaire ?",
    answer: "Les panneaux solaires ont une garantie de performance de 25 ans. Les onduleurs Huawei et les batteries LUNA2000 sont conçus pour durer plus de 10 à 15 ans avec une maintenance appropriée."
  },
  {
    question: "Proposez-vous un service de maintenance ?",
    answer: "Oui, Clean Energy propose des contrats de maintenance préventive et curative. Nous disposons d'une équipe technique basée à Bamako pour intervenir rapidement sur tout le territoire malien."
  },
  {
    question: "Peut-on devenir totalement autonome avec le solaire au Mali ?",
    answer: "Absolument. Avec nos systèmes hybrides (Solaire + Batteries + Groupe), vous pouvez atteindre une autonomie totale, même pendant les périodes de délestage ou la nuit."
  }
];

export const TIMELINE = [
  { year: "2018", title: "Fondation", description: "Lancement de Clean Energy à Bamako avec une vision d'indépendance énergétique." },
  { year: "2020", title: "Partenariat Huawei", description: "Certification en tant qu'intégrateur VAP Huawei au Mali." },
  { year: "2022", title: "Expansion Industrielle", description: "Réalisation de plus de 50 projets pour le secteur bancaire et industriel." },
  { year: "2024", title: "Leader Solaire", description: "Plus de 150 installations et 5MW de puissance cumulée déployée." }
];
