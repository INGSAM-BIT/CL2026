import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Shield, Users, Compass, 
  Layers, CheckCircle2, ChevronRight, Zap, 
  Battery, AlertTriangle, FileText, Settings, 
  HelpCircle, Sparkles, TrendingUp, RefreshCw, 
  ArrowRight, HeartPulse, HardDrive, Waves,
  ClipboardCheck, Eye, Phone, Mail, Award, MapPin, Gauge
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// --- DATA FROM THE CORPORATE SLIDES PDF (EXTRACTED FULLY) ---
export interface ExcludedProject {
  id: string;
  title: string;
  category: string;
  sector: 'finance' | 'public' | 'industrial' | 'humanitarian';
  capacityPv: string;
  storageCapacity: string;
  details: string[];
  equipment: { name: string; qty: string; desc: string }[];
  impactText: string;
  caseStudyTitle?: string;
  caseStudyDetails?: { label: string; value: string; desc: string }[];
  steps?: { title: string; desc: string }[];
  image: string;
  colorTheme: string;
}

export const CORPORATE_EXTRACTED_PROJECTS: ExcludedProject[] = [
  {
    id: 'bim_sa',
    title: 'Banque BIM s.a. (Groupe Attijariwafa Bank)',
    category: 'Centrale Carport & Stockage Haute Capacité',
    sector: 'finance',
    capacityPv: '545,6 kWc',
    storageCapacity: '860 kWh',
    image: '/src/assets/images/huawei_roof_clinic_1781620464044.jpg', // Using generated images or placeholders
    colorTheme: 'from-blue-600 to-indigo-900',
    impactText: 'Premier grand carport solaire de parking avec stockage au Mali pour pérenniser l\'autonomie du siège régional bancaire.',
    details: [
      '880 Panneaux monocristallins hautes performances de 620 Wc.',
      '5 Onduleurs intelligents Huawei SUN2000 de 100 kW chacun.',
      '4 Modules de batteries Huawei LUNA2000 totalisant 860 kWh.',
      'Zéro fluctuation et transition instantanée sans interruption de service.'
    ],
    equipment: [
      { name: 'Panneaux solaires Jinko', qty: '880', desc: 'Série robuste de 620 Wc pour carports' },
      { name: 'Onduleurs Huawei SUN2000', qty: '5', desc: 'Modèle 100KTL de niveau industriel' },
      { name: 'Batteries LUNA2000', qty: '4', desc: 'Gestion fine et sécurité active des cellules LFP' }
    ]
  },
  {
    id: 'afg_bank',
    title: 'Banque AFG (Atlantic Financial Group)',
    category: 'Centrale Solaire & Stockage (Envol Mali)',
    sector: 'finance',
    capacityPv: '335,8 kWc',
    storageCapacity: '800 kWh',
    image: '/src/assets/images/huawei_control_room_1781620430126.jpg',
    colorTheme: 'from-emerald-700 to-teal-950',
    impactText: 'Une solution EPC complète pour sécuriser à 100% les serveurs transactionnels et raccordements électriques délicats.',
    details: [
      '533 Panneaux solaires ultra-qualitatifs de 630 Wc.',
      '4 Cabines de stockage autonomes d\'une capacité de 200 kWh chacune.',
      'Gestion redondée intégrée au Cloud FusionSolar pour alertes 24h/24.'
    ],
    equipment: [
      { name: 'Panneaux solaires premium', qty: '533', desc: 'Série monocristalline 630 Wc' },
      { name: 'Armoires Batteries LUNA', qty: '4', desc: '200 kWh par unité, climatisation liquide intégrée' }
    ],
    caseStudyTitle: 'Un Rayon d\'Innovation Solaire',
    caseStudyDetails: [
      { label: 'Puissance Solaire Maximale', value: '533 Panneaux (630 Wc)', desc: 'Pour capter une abondance d\'énergie sous l\'ensoleillement de Bamako' },
      { label: 'Autonomie Garantie', value: '4 Batteries de 200 kWh', desc: 'Une indépendance absolue face aux interruptions et micro-coupures de l\'EDM' },
      { label: 'Ingénierie Huawei', value: 'Fiabilité 100% Certifiée', desc: 'Stabilité remarquable de la fréquence réseau et élimination des harmoniques' }
    ]
  },
  {
    id: 'croix_rouge',
    title: 'Croix-Rouge Malienne',
    category: 'Installation de Continuité Humanitaire Critique',
    sector: 'humanitarian',
    capacityPv: '126,85 kWc',
    storageCapacity: '100 kWh',
    image: '/src/assets/images/huawei_smart_storage_1781620448244.jpg',
    colorTheme: 'from-red-650 to-rose-900',
    impactText: 'Alimentation autonome du siège national pour sécuriser le fonctionnement des chambres froides à vaccins et serveurs d\'urgence.',
    details: [
      'Puissance solaire stable montée sur toitures étanchées.',
      'Optimisation par onduleur intelligent Huawei et coffrets d\'isolement avancés.',
      'Transformateur moyenne tension de 150 kVA intégré.'
    ],
    equipment: [
      { name: 'Centrale Solaire Toiture', qty: '126,85 kWc', desc: 'Structure aéronautique anti-tempête' },
      { name: 'Système LUNA ESS', qty: '100 kWh', desc: 'Couplage direct et bascule d\'urgence active' },
      { name: 'Transformateur d\'isolement', qty: '150 kVA', desc: 'Stabilité galvanique contre les surcharges' }
    ]
  },
  {
    id: 'pmu_mali',
    title: 'PMU Ségou & Koutiala (Projet Clé en Main)',
    category: 'Énergies Régionales Décentralisées',
    sector: 'public',
    capacityPv: '55 kWc (2 sites)',
    storageCapacity: '100 kWh',
    image: '/src/assets/images/huawei_savannah_power_1781620476917.jpg',
    colorTheme: 'from-amber-600 to-amber-950',
    impactText: 'Double déploiement régional pour éliminer le bruit et la facture gasoil des anciens générateurs thermiques en province.',
    details: [
      '100 Modules solaires de 550 Wc installés à Ségou et à Koutiala.',
      'Onduleurs Huawei de 50 kW à haut rendement thermique.',
      'Batteries de stockage autonomes de 100 kWh avec armoire sécurisée.'
    ],
    equipment: [
      { name: 'Panneaux Solaires Monocristallins', qty: '100', desc: 'Modules 550 Wc résistants à la poussière du Sahel' },
      { name: 'Onduleur Smart String', qty: '50 kW', desc: 'Huawei de classe internationale assurant le monitoring complet' },
      { name: 'Batterie de secours', qty: '100 kWh', desc: 'Technologie LUNA pour une continuité 24h/24' }
    ],
    caseStudyTitle: 'Harmonie & Cœur de Système aux Agences Régionales',
    caseStudyDetails: [
      { label: 'Rendement Ségou', value: '50 modules installés', desc: 'Intégration architecturale sur toiture d\'agence' },
      { label: 'Rendement Koutiala', value: '50 modules installés', desc: 'Production d\'appoint stable' },
      { label: 'Monitoring global', value: 'FusionSolar 24/7', desc: 'Diagnostic à distance en direct de Clean Energy' }
    ]
  },
  {
    id: 'koutiala_3mwh',
    title: 'Koutiala — Centrale Industrielle 3 MWh',
    category: 'Centrale Solaire & Stockage ESS Majeur',
    sector: 'industrial',
    capacityPv: '1 000 kW AC',
    storageCapacity: '3 MWh',
    image: '/src/assets/images/huawei_savannah_power_1781620476917.jpg',
    colorTheme: 'from-stone-800 to-stone-950',
    impactText: 'Une infrastructure énergétique d\'envergure combinant production massive, stockage haute capacité et distribution sécurisée pour l\'industrie lourde.',
    details: [
      '10 Onduleurs Huawei SUN2000-100KTL-M2 totalisant 1 000 kW AC.',
      '14 Unités de stockage de batterie Huawei LUNA2000-215-2S10 (Total de 3 000 kWh).',
      'TGBT centralisé intelligent avec Inverseur de Source Automatique (ATS).',
      'UPS critique de 15 kVA et secours géré par raccordement transformateur 1000 kVA + Groupe Électrogène 850 kVA.'
    ],
    equipment: [
      { name: 'Onduleurs Huawei Industriels', qty: '10', desc: 'Modèles SUN2000-100KTL' },
      { name: 'Système LUNA2000-215', qty: '14 unités', desc: 'Total stockage d\'énergie de 3 MWh pour lissage de charge' },
      { name: 'UPS central', qty: '15 kVA', desc: 'Alimentation ininterrompue des serveurs d\'armoire' },
      { name: 'Coupleur Transformateur', qty: '1000 kVA', desc: 'Couplage synchronisé avec groupe diesel 850 kVA' }
    ]
  },
  {
    id: 'bsic_mali',
    title: 'BSIC (Banque Sahélo-Saharienne pour l\'Investissement)',
    category: 'Diagnostic & Renforcement d\'Infrastructures Solaire',
    sector: 'finance',
    capacityPv: '64 Panneaux (590 Wc d\'extension)',
    storageCapacity: '90 kWh + 30 kWh extension',
    image: '/src/assets/images/huawei_control_room_1781620430126.jpg',
    colorTheme: 'from-violet-650 to-indigo-950',
    impactText: 'Audit de performance et extension pour stabiliser les climatiseurs et d\'un onduleur critique de 66 kVA à 11 kVA additionnels.',
    details: [
      'Analyse des surcharges de phase pour localiser l\'origine des coupures d\'énergie.',
      'Stabilisation globale de l\'installation solaire sans remplacer le parc préexistant.',
      'Mise à niveau avec onduleurs isolés et protections AC/DC conformes aux normes Huawei.'
    ],
    equipment: [
      { name: 'Panneaux d\'Extension', qty: '64', desc: 'Série 590 Wc pour optimiser l\'ancienne toiture' },
      { name: 'Onduleur additionnel', qty: '11 kVA', desc: 'Huawei Smart String couplé à l\'existant' },
      { name: 'Parc batterie', qty: '+30 kWh', desc: 'Extension LUNA LFP pour sécuriser les serveurs' }
    ],
    steps: [
      { title: 'Mesures terrain d\'urgence', desc: 'Relevés électriques détaillés par phase, analyse thermique des conducteurs et cartographie des charges sensibles.' },
      { title: 'Plan de correction', desc: 'Ajustement fin des onduleurs existants, intégration des fusibles rapides et nouvelle stratégie intelligente de recharge.' },
      { title: 'Génération de Valeur client', desc: 'Stabilisation totale du réseau bancaire en préservant 90% des composants déjà achetés par la BSIC.' }
    ]
  },
  {
    id: 'tolmali_industrial',
    title: 'TOLMALI — Projet Solaire Industriel',
    category: 'Génie Énergétique Commercial & Industriel',
    sector: 'industrial',
    capacityPv: '352 panneaux prévus',
    storageCapacity: '215 kWh',
    image: '/src/assets/images/huawei_smart_storage_1781620448244.jpg',
    colorTheme: 'from-blue-900 to-slate-900',
    impactText: 'Dimensionnement pour charges inductives de moteurs d\'usine et raccordements haute protection.',
    details: [
      '352 Modules photovoltaïques à haute rigidité contre les orages.',
      '2 Onduleurs Huawei de forte puissance de 100 kW chacun.',
      'Bases maçonnéés spécifiques pour la protection phonique et vibratoire de l\'armoire de batterie.'
    ],
    equipment: [
      { name: 'Panneaux Industriels', qty: '352', desc: 'Modules d\'acier montés sur charpente renforcée' },
      { name: 'Onduleurs synchrones', qty: '2 x 100 kW', desc: ' Huawei avec lissage de courant réactif' },
      { name: 'Fondations batteries', qty: 'Génie civil', desc: 'Socle en béton de niveau technique avec conduits de ventilation' }
    ]
  }
];

export const METHOD_STEPS = [
  {
    id: 'audit',
    name: 'Audit & Analyse',
    desc: 'Analyse fine des charges du site, puissance souscrite EDM, régimes de neutre, structure de la charpente, et relevé thermique des disjoncteurs.',
    deliverable: 'Note de cadrage technique, profils de charge d\'ingénierie.'
  },
  {
    id: 'design',
    name: 'Design & Dimensionnement',
    desc: 'Simulation sous PVSyst. Sélection des inclinaisons optimales face au soleil du Mali et modélisation thermique 3D de l\'accumulateur.',
    deliverable: 'Plans de câblage unifilaires, calcul de section des câbles d\'aluminium AC/DC.'
  },
  {
    id: 'sourcing',
    name: 'Approvisionnement & Sourcing',
    desc: 'Sélection rigoureuse des pièces chez Huawei Enterprise et JinkoSolar. Transit douane géré directement jusqu\'à Bamako.',
    deliverable: 'Fiches et certificats de garantie d\'origine, planning de livraison logistique.'
  },
  {
    id: 'installation',
    name: 'Installation & Montage',
    desc: 'Mise en œuvre des structures (ombrières, toitures, dalles beton pour batteries) par notre propre équipe interne certifiée.',
    deliverable: 'Rapport d\'avancement de chantier, tests d\'isolement de continuité de terre.'
  },
  {
    id: 'commissioning',
    name: 'Mise en Service (Commissioning)',
    desc: 'Paramétrage des micro-variateurs, raccordement SmartLogger, et configuration finale des cartes réseau réseau de surveillance.',
    deliverable: 'Procès-verbal de réception, levée des réserves, connexion au Cloud FusionSolar.'
  },
  {
    id: 'om',
    name: 'Maintenance O&M',
    desc: 'Visites thermographiques périodiques des panneaux par caméras infrarouge, resserrement des bornes et dépoussiérage du sable du Sahel.',
    deliverable: 'Rapport trimestriel d\'efficacité énergétique, historique des alertes prédictives.'
  }
];

export const QUALITY_STANDARDS = [
  {
    title: 'Protections Électriques Avancées',
    desc: 'Mise en œuvre obligatoire de coffrets de sectionnement AC/DC, de parafoudres de Type 2 de haute sensibilité, de fusibles de string par pôle et d\'un système de protection active AFCI assisté par intelligence artificielle capable d\'arrêter un arc électrique en moins de 0.5 seconde.',
    icon: <Shield className="text-red-500" size={24} />
  },
  {
    title: 'Mise à la Terre Intégrale',
    desc: 'Chaque module et structure métallique est relié individuellement à une boucle de terre globale. Nous garantissons une résistance de terre inférieure à 3 Ohms lors des raccordements sur le sol rocheux ou argileux malien.',
    icon: <Waves className="text-emerald-500" size={24} />
  },
  {
    title: 'Contrôle Chantier Rigoureux (Quality Gate)',
    desc: 'Audit de conformité interne de serrage au couple dynamométrique de toutes les connexions. Vérification des rayons de courbure des câbles DC dans les gaines étanches de type cannelé anti-UV.',
    icon: <ClipboardCheck className="text-blue-500" size={24} />
  },
  {
    title: 'Essais & Réception Formelle',
    desc: 'Réalisation des relevés de performance string par string via mesure de la courbe I-V d\'ingénierie. Un dossier technique complet scellé pour raccordement direct sur réseau EDM ou hors-réseau.',
    icon: <Award className="text-amber-500" size={24} />
  }
];

export const CleanEnergyEncyclopedia = () => {
  const [activeTab, setActiveTab] = useState<'ref' | 'epc' | 'quality' | 'simulator'>('ref');
  const [selectedProjId, setSelectedProjId] = useState<string>('bim_sa');
  const [activeEpcStep, setActiveEpcStep] = useState<string>('audit');

  // Interactive Simulator States
  const [simBaseLoad, setSimBaseLoad] = useState<number>(200); // 200 kW base load
  const [simCoverage, setSimCoverage] = useState<number>(75); // 75% target solar coverage
  const [simStoreHours, setSimStoreHours] = useState<number>(4); // 4 hours battery autonomy

  // Calculating outputs based on input adjustments
  const calculatedPvCapacity = Math.round(simBaseLoad * (simCoverage / 100) * 1.35); // estimated kWc
  const calculatedStorageCapacity = Math.round(simBaseLoad * simStoreHours); // estimated kWh
  const estimSavings = Math.round(calculatedPvCapacity * 1630 * 0.19); // FCFA or Euros conversion
  const co2Red = Math.round(calculatedPvCapacity * 0.725 * 365); // kg CO2 avoided

  // Simplified simulated solar production curves over 24h
  const activeProject = CORPORATE_EXTRACTED_PROJECTS.find(p => p.id === selectedProjId) || CORPORATE_EXTRACTED_PROJECTS[0];

  const graphData = [
    { time: '00:00', EDM: 100, Solaire: 0, Temp: 24 },
    { time: '03:00', EDM: 100, Solaire: 0, Temp: 22 },
    { time: '06:00', EDM: 90, Solaire: 10, Temp: 23 },
    { time: '09:00', EDM: 30, Solaire: 120, Temp: 31 },
    { time: '12:00', EDM: 0, Solaire: 220, Temp: 39 },
    { time: '15:00', EDM: 5, Solaire: 200, Temp: 41 },
    { time: '18:00', EDM: 80, Solaire: 40, Temp: 34 },
    { time: '21:00', EDM: 100, Solaire: 0, Temp: 28 },
  ];

  return (
    <div className="bg-slate-900 text-white rounded-[40px] border border-slate-800 p-6 md:p-12 relative overflow-hidden select-none">
      
      {/* Background aesthetics */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />
      <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-60 -left-60 w-[500px] h-[500px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-10">
        
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 border-b border-white/5 pb-8">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-650 to-amber-600 px-4 py-1.5 rounded-full border border-red-600/20">
              <Sparkles size={12} className="text-white animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-wider text-white">L'ENCYCLOPÉDIE CONSTRUCTIVE DES SERVICES</span>
            </div>
            <h2 className="text-2xl md:text-5xl font-black uppercase tracking-tight">
              Profil Technique & <span className="text-gradient-gold">Références.</span>
            </h2>
            <p className="text-slate-400 font-medium text-xs md:text-sm max-w-2xl leading-relaxed">
              Consultez l'extraction exhaustive du document d'ingénierie Clean Energy au Mali : dimensionnements réels, piliers de qualité de conformité avec onduleurs Huawei, méthodologies constructives et fiches de chantiers clés.
            </p>
          </div>

          {/* Quick Metrics display */}
          <div className="flex gap-4 flex-wrap bg-slate-950 p-4 rounded-2xl border border-white/5 shrink-0">
            <div className="text-left px-2">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block">Capacité Solaire</span>
              <p className="text-sm font-black text-amber-500">5.2 MWp +</p>
            </div>
            <div className="text-left border-l border-white/5 pl-4 pr-2">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block">Accumulation LFP</span>
              <p className="text-sm font-black text-emerald-500">4.1 MWh +</p>
            </div>
            <div className="text-left border-l border-white/5 pl-4 pr-2">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block">Conformité Huawei</span>
              <p className="text-sm font-black text-red-500">100% VAP Partner</p>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-950/80 backdrop-blur-md rounded-2xl border border-white/5 self-center w-full max-w-4xl">
          <button 
            onClick={() => setActiveTab('ref')}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
              activeTab === 'ref' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Building2 size={14} />
            <span>Fiches Références & Chantiers</span>
          </button>
          <button 
            onClick={() => setActiveTab('epc')}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
              activeTab === 'epc' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers size={14} />
            <span>Méthode d'Exécution EPC</span>
          </button>
          <button 
            onClick={() => setActiveTab('quality')}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
              activeTab === 'quality' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield size={14} />
            <span>Qualité & Sécurité O&M</span>
          </button>
          <button 
            onClick={() => setActiveTab('simulator')}
            className={`flex-1 min-w-[150px] py-3.5 px-6 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
              activeTab === 'simulator' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Gauge size={14} />
            <span>Diagnostic & Chiffrage Extension</span>
          </button>
        </div>

        {/* Dynamic Inner Tab Content */}
        <div>
          <AnimatePresence mode="wait">
            
            {/* TAB 1: REFERENCE FOLDER (CONTAINING ALL DECK CASE-STUDIES) */}
            {activeTab === 'ref' && (
              <motion.div 
                key="references"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-12 gap-10 text-left"
              >
                {/* Left sub-selector: Projects directory */}
                <div className="lg:col-span-4 bg-slate-950/60 p-5 rounded-3xl border border-white/5 space-y-4">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block border-b border-white/5 pb-2">
                    RÉPERTOIRE DE CAPACITÉS
                  </span>
                  
                  <div className="space-y-2 max-h-[480px] overflow-y-auto pr-2 scrollbar-thin">
                    {CORPORATE_EXTRACTED_PROJECTS.map((proj) => {
                      const isSelected = proj.id === selectedProjId;
                      return (
                        <button
                          key={proj.id}
                          onClick={() => setSelectedProjId(proj.id)}
                          className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                            isSelected 
                              ? 'bg-slate-900 border-red-600/30 shadow-md' 
                              : 'bg-white/2 border-transparent hover:bg-white/5'
                          }`}
                        >
                          <span className="text-[8px] font-black uppercase tracking-wider text-slate-500">
                            {proj.sector === 'finance' ? 'SECTEUR BANCAIRE' : 
                             proj.sector === 'industrial' ? 'SECTEUR INDUSTRIEL' :
                             proj.sector === 'humanitarian' ? 'INFRASTRUCTURE HUMANITAIRE' : 'ORGANISATION PUBLIQUE'}
                          </span>
                          <h4 className={`font-extrabold text-[13px] leading-tight mt-1 truncate ${isSelected ? 'text-red-500' : 'text-slate-200'}`}>
                            {proj.title.split(' (')[0].replace('Banque ', '')}
                          </h4>
                          <div className="flex justify-between items-center mt-3 text-[10px] font-bold text-slate-400">
                            <span>PV: {proj.capacityPv}</span>
                            <span className="text-amber-500 font-mono">Stock: {proj.storageCapacity}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Summary key highlights count */}
                  <div className="bg-red-600/5 border border-red-600/10 p-4 rounded-2xl space-y-2 mt-4 text-[11px] leading-snug">
                    <p className="text-slate-300 font-medium">
                      <strong className="text-red-500">10+ Références Majeures</strong> de plus de 100 kW de puissance installées sur le sol de Bamako, Kati, Ségou, Koutiala, Kayes.
                    </p>
                  </div>
                </div>

                {/* Right: Detailed active project overview */}
                <div className="lg:col-span-8 flex flex-col justify-between bg-slate-950/30 border border-white/5 p-6 md:p-10 rounded-3xl relative overflow-hidden">
                  
                  <div className="space-y-8">
                    {/* Folder Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-white/5 pb-6">
                      <div className="space-y-1">
                        <span className="inline-block bg-white/5 border border-white/10 px-3 py-1 rounded text-[8px] font-black uppercase tracking-wider text-slate-400">
                          {activeProject.category}
                        </span>
                        <h3 className="text-xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight mt-1.5">
                          {activeProject.title}
                        </h3>
                      </div>
                      
                      {/* Big numerical capacities */}
                      <div className="flex gap-4">
                        <div className="bg-slate-950/80 border border-white/10 px-4 py-3 rounded-2xl text-center shadow-lg">
                          <span className="text-[8px] font-black uppercase text-slate-500">Puissance PV</span>
                          <p className="text-base font-black text-amber-500 tracking-tight mt-0.5">{activeProject.capacityPv}</p>
                        </div>
                        {activeProject.storageCapacity !== 'Aucun' && (
                          <div className="bg-slate-950/80 border border-white/10 px-4 py-3 rounded-2xl text-center shadow-lg">
                            <span className="text-[8px] font-black uppercase text-slate-500">Stockage ESS</span>
                            <p className="text-base font-black text-emerald-500 tracking-tight mt-0.5">{activeProject.storageCapacity}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Image Render Illustration */}
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/5">
                      <img 
                        src={activeProject.image} 
                        alt="Huawei Clean Energy installation rendering" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                      
                      {/* Technical specifications tag overlay */}
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[10px] font-bold text-white bg-slate-950/80 border border-white/10 backdrop-blur-md p-3.5 rounded-xl">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                          <span>Contrôle Qualité Validé d'Ingénierie</span>
                        </div>
                        <span className="font-mono text-[9px] uppercase text-amber-400">Dossier Certifié</span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 pt-2">
                      {/* Core features listing */}
                      <div className="space-y-4">
                        <span className="text-[10px] font-black uppercase text-red-600 block tracking-widest">RAPPORT TECHNIQUES DÉTAILLÉS</span>
                        <p className="text-xs text-slate-400 leading-relaxed font-semibold italic">
                          "{activeProject.impactText}"
                        </p>
                        
                        <div className="space-y-3">
                          {activeProject.details.map((detail, idx) => (
                            <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-200">
                              <CheckCircle2 className="text-red-500 shrink-0 mt-0.5" size={15} />
                              <span className="leading-relaxed">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Equipment manifest */}
                      <div className="bg-slate-950/90 p-6 rounded-2xl border border-white/5 space-y-4">
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest block border-b border-white/5 pb-2">
                          Nomenclature du Système Constructif
                        </span>
                        
                        <div className="space-y-4">
                          {activeProject.equipment.map((eq, idx) => (
                            <div key={idx} className="flex justify-between items-start gap-4">
                              <div className="text-left space-y-0.5">
                                <h5 className="text-xs font-black text-white">{eq.name}</h5>
                                <span className="text-[9px] font-medium text-slate-400 block">{eq.desc}</span>
                              </div>
                              <span className="bg-white/5 border border-white/10 text-slate-300 text-[10px] font-black px-2.5 py-1 rounded">
                                {eq.qty}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Extra case study block if exists */}
                        {activeProject.caseStudyTitle && (
                          <div className="border-t border-white/5 pt-4 mt-6 space-y-2">
                            <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest block">Focus : {activeProject.caseStudyTitle}</span>
                            <div className="space-y-2">
                              {activeProject.caseStudyDetails?.map((det, idx) => (
                                <div key={idx} className="bg-white/2 p-2 rounded border border-white/5 text-left">
                                  <div className="flex justify-between items-center text-[10px] font-black text-white">
                                    <span>{det.label}</span>
                                    <span className="text-amber-500">{det.value}</span>
                                  </div>
                                  <span className="text-[8px] text-slate-400 font-medium block mt-0.5">{det.desc}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Interactive Steps if BSIC */}
                        {activeProject.steps && (
                          <div className="border-t border-white/5 pt-4 mt-4 text-left space-y-3">
                            <span className="text-[9px] font-black text-violet-400 uppercase tracking-widest block">Processus de stabilisation BSIC</span>
                            <div className="space-y-3">
                              {activeProject.steps.map((st, idx) => (
                                <div key={idx} className="text-[10px] leading-relaxed">
                                  <span className="font-extrabold text-white block">Étape {idx+1}: {st.title}</span>
                                  <p className="text-slate-400 font-medium">{st.desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      </div>
                    </div>

                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[10px] text-slate-500 font-medium">Technologie Huawei Enterprise assemblée et pilotée au Mali par nos ingénieurs Clean Energy.</span>
                    <button 
                      onClick={() => {
                        const contactEl = document.getElementById('contact');
                        if (contactEl) {
                          contactEl.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-white hover:text-slate-950 text-white font-black text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                    >
                      Demande relative à ce chantier
                    </button>
                  </div>

                </div>
              </motion.div>
            )}

            {/* TAB 2: METHODOLOGY EPCS */}
            {activeTab === 'epc' && (
              <motion.div 
                key="epc-method"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-10 text-left"
              >
                <div className="max-w-3xl space-y-2">
                  <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">MÉTHODOLOGIE STANDARDISÉE EPC</span>
                  <h3 className="text-xl md:text-3xl font-black uppercase tracking-tight">Le Workflow d'Exécution de Clean Energy</h3>
                  <p className="text-slate-400 font-medium text-xs md:text-sm">
                    Afin de garantir et de maintenir de grands rendements financiers et de sécuriser la production d'énergie, nous suivons de manière stricte les 6 étapes de notre méthode d'exécution certifiée.
                  </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Step Selector List */}
                  <div className="lg:col-span-4 bg-slate-950/60 p-5 rounded-3xl border border-white/5 flex flex-col justify-between">
                    <div className="space-y-2">
                      {METHOD_STEPS.map((step, idx) => {
                        const isCurrent = step.id === activeEpcStep;
                        return (
                          <button
                            key={step.id}
                            onClick={() => setActiveEpcStep(step.id)}
                            className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                              isCurrent 
                                ? 'bg-red-600 border-red-600 text-white shadow-lg' 
                                : 'bg-transparent border-transparent hover:bg-white/5 text-slate-400'
                            }`}
                          >
                            <span className="font-extrabold text-[12px] uppercase tracking-wide">
                              {idx + 1}. {step.name}
                            </span>
                            <ChevronRight size={14} className={isCurrent ? 'text-white' : 'text-slate-600'} />
                          </button>
                        );
                      })}
                    </div>

                    <div className="bg-white/3 p-4 rounded-2xl border border-white/5 text-[11px] leading-snug mt-6 select-none">
                      <span className="font-black text-amber-500 uppercase tracking-widest block mb-1">PROMESSE DE PROFESSIONNALISME :</span>
                      <p className="text-slate-400 font-medium">Pour chaque projet, nous vous fournissons un dossier de fin de travaux contenant toutes les notes de calcul et schémas complexes.</p>
                    </div>
                  </div>

                  {/* Active Step Details */}
                  <div className="lg:col-span-8 bg-slate-950/30 border border-white/5 p-8 md:p-12 rounded-3xl flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[50px] rounded-full pointer-events-none" />
                    
                    {/* Step specific header */}
                    <div className="space-y-6">
                      <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Étape en détail</span>
                        <span className="bg-white/5 border border-white/10 px-3 py-1 rounded text-[10px] font-black uppercase text-slate-300">
                          {activeEpcStep.toUpperCase()} PHASE
                        </span>
                      </div>

                      <h4 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
                        {METHOD_STEPS.find(s => s.id === activeEpcStep)?.name}
                      </h4>

                      <p className="text-slate-300 text-xs md:text-sm font-medium leading-relaxed max-w-3xl">
                        {METHOD_STEPS.find(s => s.id === activeEpcStep)?.desc}
                      </p>

                      {/* Deliverables card */}
                      <div className="bg-slate-950/80 p-6 rounded-2xl border border-red-600/10 space-y-3">
                        <div className="flex items-center space-x-2 text-[10px] font-black text-[#f59e0b] uppercase tracking-widest">
                          <FileText size={16} />
                          <span>Documents Livrables contractuels signés</span>
                        </div>
                        <p className="text-xs text-white/95 font-semibold leading-relaxed">
                          {METHOD_STEPS.find(s => s.id === activeEpcStep)?.deliverable}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <span className="text-[10px] text-slate-500 font-medium">Nos études et dimensionnements sont systématiquement conformes aux exigences d'Énergie du Mali (EDM).</span>
                      <button 
                        onClick={() => {
                          const contactEl = document.getElementById('contact');
                          if (contactEl) {
                            contactEl.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="w-full sm:w-auto px-6 py-3 bg-white text-slate-950 hover:bg-red-650 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer"
                      >
                        Planifier une réunion technique
                      </button>
                    </div>

                  </div>

                </div>
              </motion.div>
            )}

            {/* TAB 3: QUALITY & SECURITY */}
            {activeTab === 'quality' && (
              <motion.div 
                key="quality-standards"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-12 text-left"
              >
                <div className="max-w-3xl space-y-2">
                  <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">QUALITÉ & CONFORMANCE DIRECTE</span>
                  <h3 className="text-xl md:text-3xl font-black uppercase tracking-tight">Sécurité Active, Gestion Thermique & Normes S06</h3>
                  <p className="text-slate-400 font-medium text-xs md:text-sm">
                    À la différence d'un simple vendeur de composants de commodité, Clean Energy assume la pleine responsabilité de la sécurité électrique globale et de la performance des raccordements au Mali.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {QUALITY_STANDARDS.map((std, idx) => (
                    <div key={idx} className="bg-slate-950/85 p-8 rounded-3xl border border-white/5 hover:border-red-600/35 transition-all duration-300 flex items-start gap-5 group select-none">
                      <div className="p-4 bg-white/3 rounded-2xl group-hover:bg-red-600/10 transition-colors shrink-0">
                        {std.icon}
                      </div>
                      <div className="space-y-2.5">
                        <span className="text-red-500 font-black text-[9px] uppercase tracking-widest block">PILIER DE SÉCURITÉ CONSTRUCTIVE {idx+1}</span>
                        <h4 className="text-base md:text-lg font-black uppercase text-white tracking-tight">
                          {std.title}
                        </h4>
                        <p className="text-[11px] md:text-xs text-slate-400 font-medium leading-relaxed">
                          {std.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Local Technical center highlights */}
                <div className="bg-amber-500/5 border border-amber-500/15 p-8 rounded-[32px] max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6 justify-between select-none">
                  <div className="space-y-2 max-w-2xl text-left">
                    <span className="inline-block bg-amber-500/10 text-amber-500 px-3 py-1 rounded text-[8px] font-black uppercase tracking-wider">
                      Centre de Maintenance Bamako
                    </span>
                    <h5 className="font-black text-sm uppercase tracking-tight text-amber-500">Service d'Intervention local H24/J7</h5>
                    <p className="text-xs text-slate-300 font-medium leading-relaxed">
                      Notre centre technique situé à Bamako surveille en direct toutes nos installations via le portail Cloud FusionSolar de Huawei. En cas d'alerte critique sur les onduleurs ou l'un de vos disjoncteurs, nos équipes locales basées au Mali interviennent immédiatement pour éliminer tout risque.
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      const contactEl = document.getElementById('contact');
                      if (contactEl) {
                        contactEl.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="px-6 py-4 bg-white hover:bg-amber-500 hover:text-white text-slate-950 text-[10px] font-black uppercase tracking-widest shrink-0 transition-all rounded-xl"
                  >
                    Vérifier l'éligibilité de mon site
                  </button>
                </div>

              </motion.div>
            )}

            {/* TAB 4: INTERACTIVE DIAGNOSTIC & EXTENSION SIMULATOR */}
            {activeTab === 'simulator' && (
              <motion.div 
                key="simulator-tool"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-12 gap-10 text-left"
              >
                
                {/* Left controls: Adjust parameters */}
                <div className="lg:col-span-5 bg-slate-950/60 p-6 md:p-10 rounded-3xl border border-white/5 space-y-8 flex flex-col justify-between">
                  
                  <div className="space-y-6">
                    <span className="text-[9px] font-black text-red-500 uppercase tracking-widest block border-b border-white/5 pb-2">
                      MODÉLISATION DE PROGÈS TECHNOLOGIQUE
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">Outil de Diagnostic & d'Extension de Site</h3>
                    <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                      Simulez de manière dynamique le niveau d'extension requis pour stabiliser la tension et pérenniser la productivité de votre banque ou usine (ex. Scénario BSIC ou TOLMALI du PDF).
                    </p>
                  </div>

                  {/* Range Sliders */}
                  <div className="space-y-6 pt-4">
                    
                    {/* Control 1: Base load */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 uppercase tracking-wider font-extrabold text-[10px]">1. Charge Moyenne de Pointe</span>
                        <strong className="text-white font-black text-xs">{simBaseLoad} kW</strong>
                      </div>
                      <input 
                        type="range" 
                        min={20} 
                        max={1000} 
                        step={10}
                        value={simBaseLoad}
                        onChange={(e) => setSimBaseLoad(parseInt(e.target.value))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-650"
                      />
                      <span className="text-[9px] text-slate-500 block leading-none">Puissance continue consommée par vos équipements.</span>
                    </div>

                    {/* Control 2: Solar target coverage */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 uppercase tracking-wider font-extrabold text-[10px]">2. Couverture Solaire Visée</span>
                        <strong className="text-amber-500 font-black text-xs">{simCoverage} %</strong>
                      </div>
                      <input 
                        type="range" 
                        min={20} 
                        max={100} 
                        step={5}
                        value={simCoverage}
                        onChange={(e) => setSimCoverage(parseInt(e.target.value))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                      />
                      <span className="text-[9px] text-slate-500 block leading-none">Part de l'alimentation assumée par le solaire en journée.</span>
                    </div>

                    {/* Control 3: Battery autonomy block */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 uppercase tracking-wider font-extrabold text-[10px]">3. Heures d'Autonomie Batterie</span>
                        <strong className="text-emerald-500 font-black text-xs">{simStoreHours} Heures</strong>
                      </div>
                      <input 
                        type="range" 
                        min={0} 
                        max={12} 
                        step={1}
                        value={simStoreHours}
                        onChange={(e) => setSimStoreHours(parseInt(e.target.value))}
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                      <span className="text-[9px] text-slate-500 block leading-none">Survie nocturne ou protection contre les coupures EDM.</span>
                    </div>

                  </div>

                  <div className="bg-white/3 p-4 rounded-xl border border-white/5 flex items-center space-x-3 text-[10px] leading-snug">
                    <AlertTriangle className="text-red-500 shrink-0" size={18} />
                    <span className="text-slate-400 font-medium">Les résultats ci-contre sont de fines estimations technico-économiques basées directement sur l'irradiation solaire du Mali.</span>
                  </div>

                </div>

                {/* Right: Dynamic KPIs & charts output of the extension study */}
                <div className="lg:col-span-7 bg-slate-950/30 border border-white/5 p-8 md:p-12 rounded-3xl flex flex-col justify-between relative overflow-hidden">
                  
                  <div className="space-y-8">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rapport de Conception & de Chiffrage</span>
                      <span className="flex items-center space-x-1.5 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>Étude de Faisabilité</span>
                      </span>
                    </div>

                    {/* Dimensioned figures output cards */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-slate-950 p-5 rounded-2xl border border-white/5">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Puissance Solaire Requise</span>
                        <p className="text-xl md:text-2xl font-black text-amber-500 tracking-tight leading-none">
                          {calculatedPvCapacity} kWc
                        </p>
                        <span className="text-[8px] text-slate-500 font-medium block mt-2">
                          Soit environ {Math.round(calculatedPvCapacity * 1.58)} Panneaux de 630W.
                        </span>
                      </div>
                      
                      <div className="bg-slate-950 p-5 rounded-2xl border border-white/5">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Capacité de Stockage batteries</span>
                        <p className="text-xl md:text-2xl font-black text-emerald-500 tracking-tight leading-none">
                          {calculatedStorageCapacity} kWh
                        </p>
                        <span className="text-[8px] text-slate-500 font-medium block mt-2">
                          Soit {Math.max(1, Math.round(calculatedStorageCapacity / 200))} x armoires de batteries LUNA2000.
                        </span>
                      </div>
                    </div>

                    {/* Simplified solar generation curve versus EDM over 24H (using Recharts) */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Simulation Graphique lissage de charge (24H)</span>
                      
                      <div className="h-[210px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={graphData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorSolaire" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorEDM" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                            <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                            <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                            <Area type="monotone" dataKey="Solaire" stroke="#f59e0b" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSolaire)" name="Production PV" />
                            <Area type="monotone" dataKey="EDM" stroke="#ef4444" strokeWidth={1.5} fillOpacity={1} fill="url(#colorEDM)" name="Soutirage EDM" strokeDasharray="4 4" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Performance outcomes stats */}
                    <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
                      <div className="text-left select-none">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Économies sur Facture visées</span>
                        <p className="text-lg font-black text-white">~{estimSavings.toLocaleString()} FCFA / An</p>
                        <span className="text-[8px] text-slate-500 font-medium block leading-normal mt-1">Calculé au tarif commercial d'Énergie du Mali.</span>
                      </div>
                      <div className="text-left border-l border-white/5 pl-6 select-none">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Émissions CO2 Réduites</span>
                        <p className="text-lg font-black text-green-500">~{co2Red.toLocaleString()} kg par an</p>
                        <span className="text-[8px] text-slate-500 font-medium block leading-normal mt-1">Remplacement d'électricité fossile par l'énergie propre.</span>
                      </div>
                    </div>

                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-medium">Bénéficiez d'un diagnostic d'ombrage et de phase gratuit de nos techniciens qualifiés.</span>
                    <button 
                      onClick={() => {
                        const contactEl = document.getElementById('contact');
                        if (contactEl) {
                          contactEl.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-white hover:text-slate-950 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer text-center"
                    >
                      Recevoir mon devis d'extension
                    </button>
                  </div>

                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
