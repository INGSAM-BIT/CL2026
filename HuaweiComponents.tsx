import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, Battery, Shield, Cpu, 
  CheckCircle2, ArrowRight, RefreshCw, 
  Sun, Settings, Eye, HelpCircle, AlertTriangle, 
  Cloud, LineChart, Sparkles, Building2, Flame
} from 'lucide-react';

// --- TYPES & INTERFACES ---
export interface HardwareProduct {
  id: string;
  name: string;
  category: string;
  tagline: string;
  imagePlaceholderColor: string;
  benefits: string[];
  specs: { label: string; value: string }[];
  description?: string;
  icon: React.ReactNode;
  maliAdap: string; // Adaptation description for Mali's climate
}

// Custom SVG path graphics representing actual Huawei hardware silhouettes
export const InverterGraphic = () => (
  <svg viewBox="0 0 120 100" className="w-24 h-24 text-slate-300 group-hover:text-amber-500 transition-colors" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="10" width="80" height="80" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
    <rect x="30" y="20" width="60" height="30" rx="4" fill="#0f172a" />
    <circle cx="45" cy="35" r="4" fill="#22c55e" className="animate-pulse" />
    <circle cx="60" cy="35" r="4" fill="#3b82f6" />
    <circle cx="75" cy="35" r="4" fill="#eab308" />
    {/* Cooling heat sink fins */}
    <line x1="30" y1="60" x2="90" y2="60" stroke="#475569" strokeWidth="2" />
    <line x1="30" y1="68" x2="90" y2="68" stroke="#475569" strokeWidth="2" />
    <line x1="30" y1="76" x2="90" y2="76" stroke="#475569" strokeWidth="2" />
  </svg>
);

export const BatteryGraphic = () => (
  <svg viewBox="0 0 100 120" className="w-20 h-24 text-slate-300 group-hover:text-amber-500 transition-colors" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="10" width="70" height="100" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
    {/* Battery Modules stacked inside */}
    <rect x="25" y="20" width="50" height="20" rx="2" fill="#0f172a" stroke="#334155" />
    <rect x="25" y="47" width="50" height="20" rx="2" fill="#0f172a" stroke="#334155" />
    <rect x="25" y="74" width="50" height="20" rx="2" fill="#0f172a" stroke="#334155" />
    {/* LEDs for capacity */}
    <rect x="35" y="28" width="30" height="4" rx="1" fill="#22c55e" />
    <rect x="35" y="55" width="20" height="4" rx="1" fill="#22c55e" />
    <rect x="35" y="82" width="10" height="4" rx="1" fill="#f97316" />
  </svg>
);

export const BackUpGraphic = () => (
  <svg viewBox="0 0 90 100" className="w-20 h-20 text-slate-300" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="10" width="50" height="80" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="2" />
    <rect x="30" y="20" width="30" height="15" rx="2" fill="#1e293b" />
    {/* Tech lines */}
    <circle cx="45" cy="27" r="2" fill="#10b981" />
    <line x1="30" y1="45" x2="60" y2="45" stroke="#334155" />
    <line x1="30" y1="55" x2="60" y2="55" stroke="#334155" />
    <line x1="30" y1="65" x2="60" y2="65" stroke="#334155" />
  </svg>
);

export const CloudGraphic = () => (
  <svg viewBox="0 0 120 100" className="w-24 h-24 text-blue-400" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 60C35 60 30 55 30 50C30 45 35 40 40 40C41 40 42 40 43 40C46 34 52 30 60 30C69 30 76 37 77 45C81 46 85 50 85 55C85 60 81 65 75 65H40V60Z" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
    <circle cx="60" cy="50" r="3" fill="#60a5fa" />
    <circle cx="48" cy="53" r="1.5" fill="#22c55e" />
    <circle cx="72" cy="51" r="1.5" fill="#3b82f6" />
    {/* Grid / Network nodes */}
    <line x1="60" y1="65" x2="60" y2="85" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" />
    <line x1="40" y1="60" x2="25" y2="80" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" />
    <line x1="75" y1="60" x2="90" y2="80" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" />
  </svg>
);

export const HUAWEI_PRODUCTS: HardwareProduct[] = [
  {
    id: 'sun2000',
    name: 'Huawei SUN2000-100KTL-M2',
    category: 'Smart PV Controller',
    tagline: 'L\'onduleur intelligent de référence pour grandes centrales.',
    imagePlaceholderColor: 'bg-slate-800',
    benefits: [
      'Sécurité AFCI renforcée par IA pour couper l\'arc électrique en moins de 0.5 sec',
      'Diagnostic des courbes I-V intelligent en 1 clic pour localiser les modules en panne',
      'Refroidissement naturel intelligent breveté (sans ventilateur externe vulnérable à la poussière)'
    ],
    specs: [
      { label: 'Efficacité Maximale', value: '98.8%' },
      { label: 'Nombre de MPPTs', value: '10' },
      { label: 'Indice de protection IP', value: 'IP66 Waterproof & Dustproof' },
      { label: 'Sécurité Réseau', value: 'Protection active contre surcharges EDM' }
    ],
    maliAdap: 'La conception sans aucun ventilateur exposé à l\'air empêche le sable ou le harmattan de s\'accumuler à l\'intérieur de l\'électronique. Le système de refroidissement s\'appuie entièrement sur des dissipateurs thermiques à ailettes passives en aluminium massif d\'un grade aéronautique, préservant des pannes thermiques sous 45°C à Bamako.',
    icon: <InverterGraphic />
  },
  {
    id: 'luna2000',
    name: 'Huawei LUNA2000-200KWH-2H1',
    category: 'Smart String Storage ESS',
    tagline: 'Batteries LiFePO4 intelligentes avec gestion au niveau module.',
    imagePlaceholderColor: 'bg-emerald-950',
    benefits: [
      'Gestion énergétique au niveau du module de batterie (+10% d\'énergie utilisable)',
      'Refroidissement liquide optimisé avec variations de T° internes de moins de 3°C',
      'Sécurité multicouche : capteurs de pression, gaz, et d\'extinction d\'incendie par module'
    ],
    specs: [
      { label: 'Capacité Utile', value: '200 kWh par unité (évolutif en parallèle)' },
      { label: 'Chimie des cellules', value: 'LFP (Lithium Fer Phosphate) ultra-stable' },
      { label: 'Durée de vie', value: 'Plus de 6000 cycles à 100% de DoD' },
      { label: 'Sécurité Passive', value: 'Élimination totale de l\'emballement thermique' }
    ],
    maliAdap: 'Le climat chaud du Mali accélère d\'ordinaire l\'autodégradation des batteries au lithium traditionnelles. Huawei intègre un circuit de climatisation liquide scellé à base d\'eau glycolée qui garantit que toutes les cellules restent à leur plage de fonctionnement optimale (25°C), doublant ainsi la rentabilité à long terme de l\'investissement.',
    icon: <BatteryGraphic />
  },
  {
    id: 'isitepowerm',
    name: 'Huawei iSitePower-M',
    category: 'Modular Power Solution',
    tagline: 'Alimentation secourue élégante et ultra-compacte.',
    imagePlaceholderColor: 'bg-blue-950',
    benefits: [
      'Conception monobloc compacte idéale pour les locaux administratifs ou de santé',
      'Bascule instantanée en mode secours en moins de 10ms (Zéro coupure serveur)',
      'Installation modulaire "plug-and-play" évolutive de 5 à 15 kW / kWh'
    ],
    specs: [
      { label: 'Puissance de Sortie', value: 'Jusqu\'à 15 kVA en monophasé / triphasé' },
      { label: 'Niveau sonore', value: '< 29 dB (Ultra silencieux, niveau bibliothèque)' },
      { label: 'Bascule Secours', value: '< 10 ms (Infrangible pour serveurs informatiques)' },
      { label: 'Intégration d\'énergie', value: 'Solaire + Réseau EDM + Groupe électrogène' }
    ],
    maliAdap: 'Idéal pour sécuriser l\'alimentation des blocs opératoires ou des centres informatiques au Mali. Ce module compact remplace les gros tableaux de transfert bruyants et protège l\'électrotechnique délicate des micros-variations de tension de l\'EDM.',
    icon: <BackUpGraphic />
  },
  {
    id: 'fusionsolar',
    name: 'Huawei FusionSolar Cloud',
    category: 'Intelligent Management System',
    tagline: 'Digital twin et supervision assistée par intelligence artificielle.',
    imagePlaceholderColor: 'bg-indigo-950',
    benefits: [
      'Contrôle à distance instantané de l\'analyse et de la baisse de charge sur smartphone/PC',
      'Algorithmes prédictifs pour identifier un ombrage ou un dépôt de poussière avant baisse de prod',
      'Génération automatique de rapports financiers et environnementaux (audit carbone)'
    ],
    specs: [
      { label: 'Modèle IA embarqué', value: 'Smart I-V Curve Diagnosis v4.0' },
      { label: 'Précision du suivi', value: 'Mesure de tension au niveau de la cellule' },
      { label: 'Disponibilité du Cloud', value: '99.99% avec redondance serveur Huawei' },
      { label: 'Alertes en temps réel', value: 'Notification push ou SMS sur Bamako' }
    ],
    maliAdap: 'Permet à notre équipe technique de Clean Energy située à Bamako de diagnostiquer à distance les panneaux solaires installés à Kayes, Ségou, ou Koutiala. En un clic, le système détecte si de la poussière accumulée ou du sable du Sahel bloque un panneau, limitant les besoins de déplacement physique.',
    icon: <CloudGraphic />
  }
];

// --- SOLUTION ARCHITECTURE TYPES ---
export interface FlowSector {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  loadLabel: string;
  metrics: { label: string; value: string; desc: string }[];
  steps: { title: string; desc: string; extraSpec?: string }[];
  color: string;
}

export const SECTOR_FLOWS: FlowSector[] = [
  {
    id: 'bancaire',
    name: 'Secteur Bancaire (Siège & Agences)',
    subtitle: 'Assurer une continuité de service 24h/24 aux clients et guichets.',
    icon: 'Building2',
    loadLabel: 'Data Centers, Serveurs Swift & Distributeurs GAB',
    color: 'from-blue-600 to-indigo-900',
    metrics: [
      { label: 'Temps de commutation', value: '< 10 ms', desc: 'Commutation d\'urgence ininterrompue' },
      { label: 'Autonomie critique', value: '48 Heures', desc: 'Survie sur parc de batteries LUNA2000' },
      { label: 'Diminution EDM', value: '90%', desc: 'De votre facture de consommation' }
    ],
    steps: [
      { title: 'Production / Ombrières de Parking', desc: 'Les voitures des clients stationnent à l\'ombre d\'ombrières photovoltaïques de structure métallique robuste.', extraSpec: 'Modules Jinko 620W robustes.' },
      { title: 'Conversion Intelligente', desc: 'Les onduleurs Huawei SUN2000 lissent le flux d\'énergie instable et équilibrent les pics de charge.', extraSpec: 'Contrôle par 10 MPPT indépendants.' },
      { title: 'Accumulateur Haute Capacité', desc: 'L\'excédent solaire recharge nos armoires de batteries conteneurisées pour assurer les transactions de nuit.', extraSpec: 'Refroidissement liquide scellé.' },
      { title: 'Sécurité & Continuité Critique', desc: 'En cas de défaillance instantanée d\'Énergie du Mali (EDM), le réseau commute sans aucun impact sur les serveurs informatiques.', extraSpec: 'Bascule ultra-rapide validée.' }
    ]
  },
  {
    id: 'sante',
    name: 'Santé & Infrastructures Cliniques',
    subtitle: 'Éliminer le risque de coupure de courant lors d\'actes chirurgicaux majeurs.',
    icon: 'Shield',
    loadLabel: 'Bloc Opératoire, Couveuses & Laboratoires de Biologie',
    color: 'from-red-600 to-rose-900',
    metrics: [
      { label: 'Indice de fiabilité', value: '99.999%', desc: 'Garantie de continuité médicale' },
      { label: 'Régulation de tension', value: 'Zéro Fluctu.', desc: 'Protection active du matériel de pointe' },
      { label: 'Économie de Gasoil', value: '92%', desc: 'Diminution drastique de l\'usage de générateurs' }
    ],
    steps: [
      { title: 'Captation Solaire Prioritaire', desc: 'Les toitures cliniques captent le maximum de rayonnement pour alimenter en direct les compresseurs d\'oxygène.', extraSpec: 'Panneaux solaires monocristallins.' },
      { title: 'Système iSitePower Redondant', desc: 'L\'onduleur Huawei régule et stabilise la tension, absorbant toute surtension destructrice du réseau.', extraSpec: 'Isolation galvanique active.' },
      { title: 'Stockage LUNA Énergie Survie', desc: 'Les blocs d\'accumulateurs LUNA stockent l\'énergie hautement sécurisée avec des extincteurs internes automatiques par cellule.', extraSpec: 'Protection active 4 niveaux.' },
      { title: 'Bloc Opératoire Sécurisé', desc: 'Zéro vacillement des lampes scialytiques ou des respirateurs, même en cas de coupure de réseau de plusieurs heures.', extraSpec: 'Continuité de vie chirurgicale.' }
    ]
  },
  {
    id: 'public',
    name: 'Secteur Public & Microgrids Ruraux',
    subtitle: 'Électrifier des localités éloignées du réseau électrique national à moindre coût.',
    icon: 'Globe',
    loadLabel: 'Éclairage Public, Écoles & Pompage de l\'Eau Agricole',
    color: 'from-emerald-600 to-teal-950',
    metrics: [
      { label: 'Irradiation captée', value: '1550 kWh', desc: 'Par kWc par an selon le climat malien' },
      { label: 'Portée de service', value: 'Multi-local', desc: 'Écoles, dispensaires, forages' },
      { label: 'Empreinte carbone', value: '-347 t/an', desc: 'D\'émissions de gaz à effet de serre' }
    ],
    steps: [
      { title: 'Forage & Pompage de l\'Eau', desc: 'L\'énergie solaire alimente directement des pompes à eau immergées pour remplir les réservoirs municipaux.', extraSpec: 'Pompage au fil du soleil.' },
      { title: 'Onduleurs de Réseau Robustes', desc: 'Gestion des raccordements étendue de l\'éclairage public à 100% stable face aux pointes de démarrage.', extraSpec: 'Surveillance à distance GPRS.' },
      { title: 'Distribution Décentralisée', desc: 'Répartition de l\'électricité accumulée aux lampadaires urbains en période de nuit et au dispensaire.', extraSpec: 'Optimisation de charge intelligente.' },
      { title: 'Supervision Cloud FusionSolar', desc: 'Visualisation des défaillances via les réseaux de télécommunication mobiles maliens sans technicien sur place.', extraSpec: 'Suivi IA par Clean Energy.' }
    ]
  },
  {
    id: 'industrie',
    name: 'Industrie Énergivore (Mines & Usines)',
    subtitle: 'Stabiliser la charge électrique et écrêter les pointes énergétiques coûteuses.',
    icon: 'Zap',
    loadLabel: 'Lignes de Conditionnement, Compresseurs & Moteurs',
    color: 'from-amber-600 to-orange-950',
    metrics: [
      { label: 'Écrêtage de pointe', value: 'Active', desc: 'Limitation des surcoûts EDM de puissance' },
      { label: 'Couplage PV-Diesel', value: '100% Synchro', desc: 'Régulation fine avec le groupe' },
      { label: 'Temps de ROI', value: '~3.4 ans', desc: 'Amortissement financier ultra rapide' }
    ],
    steps: [
      { title: 'Centrale Solaire au Sol', desc: 'Vaste champ solaire installé au sol sur structures en acier profilé galvanisé anti-saleté.', extraSpec: 'Excellente tenue aux vents forts.' },
      { title: 'Onduleurs Multi-MPPT Huawei', desc: 'Plusieurs onduleurs SUN2000 synchronisent leur fréquence pour réduire la consommation industrielle.', extraSpec: 'Précision d\'injection active.' },
      { title: 'Couplage Énergétique Intelligent', desc: 'Régulation dynamique : si un nuage passe, le stockage LUNA prend le relais avant que le générateur diesel ne démarre.', extraSpec: 'Économie de carburant maximale.' },
      { title: 'Élimination des Harmonies', desc: 'Filtre actif des déformations de courant lié aux machines tournantes, protégeant l\'armoire générale.', extraSpec: 'Intégration d\'ingénierie avancée.' }
    ]
  }
];

export const SolutionFlowSimulator = () => {
  const [selectedFlowId, setSelectedFlowId] = useState<string>('bancaire');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const selectedFlow = SECTOR_FLOWS.find(f => f.id === selectedFlowId) || SECTOR_FLOWS[0];

  // Auto-play steps simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStepIdx(prev => (prev + 1) % selectedFlow.steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [selectedFlowId]);

  return (
    <div className="bg-slate-950 rounded-[48px] p-8 md:p-16 border border-slate-900 text-white relative overflow-hidden shadow-3xl">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none"></div>
      
      {/* Decorative gradient sphere */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/30 px-4 py-2 rounded-full">
            <Flame className="text-red-500 animate-pulse" size={14} />
            <span className="text-red-400 text-[10px] font-black uppercase tracking-[0.3em]">HUAWEI DIGITAL POWER EXPERTISE</span>
          </div>
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-none">
            Simulateur d'Architecture <span className="text-gradient-gold">Solaire.</span>
          </h3>
          <p className="text-slate-400 font-medium text-sm md:text-base">
            Découvrez comment nous raccordons les technologies de conversion et de stockage intelligentes Huawei pour sécuriser l'activité de votre entreprise au Mali.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 bg-slate-900 p-2.5 rounded-3xl border border-white/5 max-w-4xl mx-auto w-full">
          {SECTOR_FLOWS.map((s) => {
            const isActive = s.id === selectedFlowId;
            return (
              <button
                key={s.id}
                onClick={() => { setSelectedFlowId(s.id); setActiveStepIdx(0); }}
                className={`flex-1 min-w-[150px] py-4 px-6 rounded-2xl font-black text-[10px] uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer active:scale-95 ${
                  isActive 
                    ? 'bg-linear-to-r from-red-600 to-amber-600 text-white shadow-xl scale-102' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{s.name.split(' (')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Layout Content */}
        <div className="grid lg:grid-cols-12 gap-10 items-stretch mt-4">
          
          {/* Left panel: Info & Metrics */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900/50 border border-white/5 p-8 md:p-10 rounded-[36px] backdrop-blur-md relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <span className="text-[10px] font-black bg-white/5 border border-white/10 px-4 py-1.5 rounded-full uppercase tracking-widest text-slate-400">
                PROFIL ACTIVE : {selectedFlow.name}
              </span>
              <h4 className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight">
                {selectedFlow.subtitle}
              </h4>
              <div className="text-xs bg-red-600/5 border border-red-600/10 p-5 rounded-2xl">
                <span className="font-extrabold text-red-400 uppercase tracking-wider block mb-1">Cible de sécurisation :</span>
                <span className="text-slate-300 font-medium">{selectedFlow.loadLabel}</span>
              </div>
            </div>

            {/* Simulated Live KPIs */}
            <div className="grid grid-cols-3 gap-3 mt-10 relative z-10">
              {selectedFlow.metrics.map((m, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-white/5 text-center">
                  <span className="text-[9px] font-black uppercase text-slate-500 block mb-1">{m.label}</span>
                  <p className="text-lg md:text-xl font-black text-amber-500 tracking-tight leading-tight">{m.value}</p>
                  <span className="text-[8px] font-medium text-slate-400 block mt-1.5 leading-tight">{m.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Visual pipeline diagram */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900/70 border border-white/5 p-8 md:p-12 rounded-[36px] backdrop-blur-md relative overflow-hidden">
            
            {/* Visual Animated Lines illustrating Flow direction */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path d="M 50,200 Q 200,50 400,200 T 700,200" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="10, 5" className="animate-pulse" />
              </svg>
            </div>

            <div className="space-y-8 relative z-10">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400">Étapes de raccordement technique</p>
                <div className="flex items-center space-x-2 text-red-500 text-[10px] font-bold uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                  <span>Flux Actif</span>
                </div>
              </div>

              {/* Timeline Steps layout */}
              <div className="space-y-5">
                {selectedFlow.steps.map((step, idx) => {
                  const isCurrent = idx === activeStepIdx;
                  return (
                    <div 
                      key={idx}
                      onClick={() => setActiveStepIdx(idx)}
                      className={`p-5 rounded-2xl border transition-all duration-500 cursor-pointer flex gap-4 items-start ${
                        isCurrent 
                          ? 'bg-slate-950 border-red-600/40 translate-x-2 shadow-lg shadow-red-950/20' 
                          : 'bg-white/2 border-transparent hover:bg-white/5'
                      }`}
                    >
                      {/* Step Number Badge */}
                      <div className={`w-8 h-8 rounded-full font-black text-xs flex items-center justify-center shrink-0 transition-all ${
                        isCurrent ? 'bg-red-600 text-white scale-110 shadow-lg' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {idx + 1}
                      </div>

                      {/* Content */}
                      <div className="space-y-1 text-left">
                        <span className={`text-xs font-black uppercase tracking-wide block ${
                          isCurrent ? 'text-red-400' : 'text-slate-300'
                        }`}>
                          {step.title}
                        </span>
                        <p className="text-xs text-slate-400 font-medium leading-relaxed">
                          {step.desc}
                        </p>
                        {isCurrent && step.extraSpec && (
                          <span className="inline-block bg-amber-500/15 border border-amber-500/20 text-[#f59e0b] px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-wider mt-2">
                            Ajustement : {step.extraSpec}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[10px] text-slate-500 font-medium">Flux automatique ou cliquable réglé à la fréquence de charge d'un site malien.</span>
              <button 
                onClick={() => {
                  const contactEl = document.getElementById('contact');
                  if (contactEl) {
                    contactEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full sm:w-auto px-6 py-3 bg-white text-slate-950 hover:bg-red-600 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md cursor-pointer"
              >
                Intégrer ce modèle
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export const HuaweiShowroom = () => {
  const [selectedProduct, setSelectedProduct] = useState<HardwareProduct | null>(null);

  return (
    <div className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-slate-100 pb-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-800 px-4 py-2 rounded-full">
              <Cpu size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">SHOWROOM TECH HAUT DE GAMME</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase leading-[0.95]">
              Showroom <span className="text-gradient-blue text-red-600">Huawei Enterprise.</span>
            </h2>
          </div>
          <p className="text-lg text-slate-500 font-medium max-w-sm">
            Explorez les composants haut de gamme de la division Huawei Digital Power qui constituent l'ossature solide de nos installations au Malien.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {HUAWEI_PRODUCTS.map((prod) => (
            <div 
              key={prod.id} 
              onClick={() => setSelectedProduct(prod)}
              className="group cursor-pointer bg-slate-50 rounded-[40px] border border-slate-100 hover:border-red-200 p-8 flex flex-col justify-between shadow-xs hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
            >
              {/* Card top banner hover glow */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-red-600/0 group-hover:bg-red-600 transition-colors" />

              <div className="space-y-6">
                {/* SVG Silhouette representation */}
                <div className={`${prod.imagePlaceholderColor} rounded-[28px] p-6 flex items-center justify-center relative shadow-inner overflow-hidden aspect-video transition-transform duration-500 group-hover:scale-[1.02]`}>
                  {/* Digital pulse indicator */}
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-red-600 animate-ping"></div>
                  {prod.icon}
                </div>

                <div className="space-y-2">
                  <span className="text-red-600 font-black text-[9px] uppercase tracking-widest">{prod.category}</span>
                  <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight group-hover:text-red-600 transition-colors">
                    {prod.name.replace('Huawei ', '')}
                  </h4>
                  <p className="text-slate-500 font-medium text-xs leading-relaxed line-clamp-2">
                    {prod.tagline}
                  </p>
                </div>
              </div>

              {/* Bottom specs trigger */}
              <div className="pt-6 border-t border-slate-200/60 mt-8 flex justify-between items-center text-slate-950 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                <span>Spécifications de pointe</span>
                <ArrowRight size={14} className="text-red-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Technical Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl" 
              />
              
              {/* Modal Card */}
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[36px] shadow-3xl border border-slate-100 z-10 text-left"
              >
                {/* Header inside Modal */}
                <div className="sticky top-0 bg-white/90 backdrop-blur-md px-8 py-6 border-b border-slate-100 flex justify-between items-center z-20">
                  <div className="flex items-center space-x-3">
                    <img src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&q=80&w=40" className="hidden" alt="Inverter logo" />
                    <div>
                      <span className="text-[10px] font-black uppercase text-red-600 tracking-widest block">{selectedProduct.category}</span>
                      <h3 className="text-xl md:text-3xl font-black text-slate-900 uppercase tracking-tighter">{selectedProduct.name}</h3>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedProduct(null)} 
                    className="p-3 bg-slate-50 hover:bg-slate-100 text-slate-900 rounded-full transition-colors cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>

                {/* Content Inside Modal */}
                <div className="p-8 md:p-12 space-y-10">
                  
                  {/* Top: Tagline & Specs Panel */}
                  <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="space-y-6">
                      <h4 className="text-2xl font-black text-slate-900 tracking-tight uppercase leading-snug">
                        {selectedProduct.tagline}
                      </h4>
                      <p className="text-slate-600 font-medium text-sm leading-relaxed">
                        {selectedProduct.description || "Composant sélectionné par Clean Energy pour sa grande réactivité aux conditions de tension du réseau électrique national d\'Énergie du Mali."}
                      </p>
                      
                      {/* Active Safety Specs list */}
                      <div className="space-y-4">
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest block">Fonctionnalités Clés</span>
                        {selectedProduct.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex gap-3 text-sm items-start">
                            <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={18} />
                            <span className="text-slate-700 font-medium leading-relaxed">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right column: Technical specs box */}
                    <div className="bg-slate-950 text-white p-8 rounded-3xl space-y-6 shadow-2xl relative overflow-hidden">
                      {/* Grid design background */}
                      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                      <span className="text-[10px] font-black tracking-widest uppercase text-red-500 block relative z-10">Fiche Spécifications Techniques</span>
                      
                      <div className="space-y-4 relative z-10">
                        {selectedProduct.specs.map((spec, idx) => (
                          <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                            <span className="text-[10px] font-black text-slate-400 tracking-tight text-left mr-2">{spec.label}</span>
                            <span className="text-[11px] font-bold text-white text-right shrink-0">{spec.value}</span>
                          </div>
                        ))}
                      </div>

                      <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 relative z-10">
                        <Shield className="text-red-500 shrink-0" size={20} />
                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest text-left">Garantie constructeur Huawei Enterprise directe</span>
                      </div>
                    </div>
                  </div>

                  {/* Mali adaptation spotlight (Yellow/Gold spotlight block) */}
                  <div className="bg-amber-50 border border-amber-200/60 p-8 rounded-[32px] space-y-4">
                    <div className="flex items-center space-x-3">
                      <Sun className="text-amber-600 animate-spin-slow animate-duration-12s" size={24} />
                      <h5 className="font-black text-xs uppercase tracking-widest text-amber-900">Adaptabilité au climat malien (Bamako/Ségou/Kayes)</h5>
                    </div>
                    <p className="text-slate-700 font-medium text-xs md:text-sm leading-relaxed text-left">
                      {selectedProduct.maliAdap}
                    </p>
                  </div>

                  {/* Call to action inside modal */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => {
                        setSelectedProduct(null);
                        const contactEl = document.getElementById('contact');
                        if (contactEl) {
                          contactEl.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="flex-1 py-5 bg-red-600 hover:bg-black text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all cursor-pointer text-center"
                    >
                      Intégrer ce matériel dans mon devis
                    </button>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="px-8 py-5 border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-widest rounded-2xl transition-all cursor-pointer"
                    >
                      Fermer la fiche
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

// --- TECHNICAL RENDERS & CONCEPT DESIGNS ---
export interface TechnicalRenderModel {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  description: string;
  deploymentTime: string;
  lifespan: string;
  efficiencyGain: string;
  idealFor: string;
  details: { label: string; value: string }[];
}

export const TECHNICAL_RENDERS: TechnicalRenderModel[] = [
  {
    id: 'center_ops',
    title: 'Centre d\'Opérations FusionSolar Intelligent',
    subtitle: 'Tableau de Supervision IA Temps Réel à distance',
    image: '/src/assets/images/huawei_control_room_1781620430126.jpg',
    tag: 'Digital Twin & Smart Grid',
    description: 'Une salle de contrôle miroir de vos actifs énergétiques interconnectant tous vos sites au Mali. Algorithmes d\'auto-apprentissage qui préviennent les pannes réseau et guident la maintenance préventive.',
    deploymentTime: '15 jours d\'intégration software',
    lifespan: 'Mises à jour Cloud à vie incluses',
    efficiencyGain: '+12% par diagnostic d\'ombrage intelligent',
    idealFor: 'Directeurs de Groupes, Banques Multi-agences, Mines',
    details: [
      { label: 'Technologie Principale', value: 'FusionSolar Cloud v4.0 Pro' },
      { label: 'Protocole de Communication', value: 'Fibre Optique, Liaison Satellite LTE redondée' },
      { label: 'Sécurité Réseau', value: 'Chiffrement AES-256 d\'un bout à l\'autre' },
      { label: 'Support Technique local', value: 'Clean Energy Bamako H24/J7' }
    ]
  },
  {
    id: 'smart_luna',
    title: 'Abri Énergétique LUNA2000 Haute Température',
    subtitle: 'Parc de Stockage Thermorégulé par Liquide Glycolé',
    image: '/src/assets/images/huawei_smart_storage_1781620448244.jpg',
    tag: 'Stockage Stationnaire d\'Élite',
    description: 'Une installation de stockage à l\'épreuve de la chaleur sahélienne. Équipée d\'une enveloppe double couche réfléchissante d\'une étanchéité IP66 totale contre les micro-poussières du Sahel.',
    deploymentTime: '3 à 5 semaines de génie civil et pose',
    lifespan: '20 ans (6500 cycles à 100% de décharge)',
    efficiencyGain: '98.5% d\'efficacité de charge/décharge',
    idealFor: 'Industries lourdes, Agro-alimentaire, Réseaux miniers',
    details: [
      { label: 'Système de Refroidissement', value: 'Circuit fermé liquide intelligent breveté' },
      { label: 'Sécurité Incendie', value: 'Éjection de gaz suppressant par module' },
      { label: 'Chimie de Batterie', value: 'LFP (Lithium Fer Phosphate) ultra-sécurisée' },
      { label: 'Type d\'installation', value: 'Modulaire extensible à l\'infini' }
    ]
  },
  {
    id: 'clinic_solar',
    title: 'Centrale de Toiture Clinique & Médicale SUN2000',
    subtitle: 'Garantie d\'Énergie Solaire Critique Ininterrompue',
    image: '/src/assets/images/huawei_roof_clinic_1781620464044.jpg',
    tag: 'Infrastructures Critiques de Vie',
    description: 'Structure d\'acier galvanisé à chaud de haute technicité capable d\'accueillir l\'irradiation maximale à Bamako. Système d\'autodétection de rupture d\'arc électrique AFCI pour assurer une protection absolue.',
    deploymentTime: '10 jours après raccordement sur site',
    lifespan: '25 ans de performance linéaire garantie',
    efficiencyGain: 'Zéro fluctuation en mode de chirurgie critique',
    idealFor: 'Hôpitaux régionaux, Laboratoires, Centres médicaux',
    details: [
      { label: 'Puissance Unitaire', value: 'Onduleur Smart String SUN2000-50KTL' },
      { label: 'Temps d\'interruption d\'arc', value: '< 0.5 secondes (IA active AFCI)' },
      { label: 'Résistance Vitesse Vent', value: 'Jusqu\'à 160 km/h calculés' },
      { label: 'Rendement Solaire', value: 'Modules Haut de Gamme à double verre' }
    ]
  },
  {
    id: 'savannah_grid',
    title: 'Microgrid Autonome Rural de la Savane',
    subtitle: 'Électrification de Communes & Forages de Pompage',
    image: '/src/assets/images/huawei_savannah_power_1781620476917.jpg',
    tag: 'Impact Social & Électrification Rurale',
    description: 'Une micro-centrale autonome conçue pour électrifier des villages entiers et propulser l\'agriculture locale par le pompage de l\'eau. Idéal pour faire face au harmattan.',
    deploymentTime: '4 à 6 semaines de déploiement multisite',
    lifespan: '25 ans de structures métalliques anti-corrosion',
    efficiencyGain: '-100% de dépendance au fuel polluant',
    idealFor: 'Collectivités, Communes, Projets de Développement',
    details: [
      { label: 'Architecture Solaire', value: 'Off-grid hybride intelligent' },
      { label: 'Gestion des Départs', value: 'Équilibrage de phase dynamique intelligent' },
      { label: 'Type d\'armoires', value: 'Contre-mesures sable et pluie de mousson' },
      { label: 'Pompage Intégré', value: 'Couplage variateur de fréquence direct' }
    ]
  }
];

export const HuaweiVisualProposals = () => {
  const [activeModelId, setActiveModelId] = useState<string>('center_ops');
  const [powerScale, setPowerScale] = useState<number>(150);

  const activeModel = TECHNICAL_RENDERS.find(m => m.id === activeModelId) || TECHNICAL_RENDERS[0];

  const calcKwhGenerated = (kw: number) => Math.round(kw * 4.6 * 365);
  const calcCo2Saved = (kw: number) => Math.round(kw * 0.72 * 365);

  return (
    <div className="py-24 md:py-36 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Header Block */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 bg-slate-900 text-white px-5 py-2.5 rounded-full select-none">
            <Sparkles size={14} className="text-amber-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">GALERIE DE RENDUS EXCLUSIFS 3D</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase leading-[0.95]">
            Modèles de <span className="text-red-600 block sm:inline">Rendus Techniques.</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
            Visualisez les architectures solaires phares de Huawei Digital Power conçues pour s'adapter parfaitement aux exigences et contraintes climatiques du Mali.
          </p>
        </div>

        {/* Big Interactive Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Interactive selector & Model details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-white border border-slate-150 p-8 md:p-12 rounded-[48px] shadow-xs">
            
            <div className="space-y-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-100 pb-3">
                Sélectionnez une architecture conceptuelle :
              </span>

              {/* Renders Buttons List */}
              <div className="space-y-3">
                {TECHNICAL_RENDERS.map((item) => {
                  const isActive = item.id === activeModelId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveModelId(item.id)}
                      className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between cursor-pointer ${
                        isActive 
                          ? 'bg-slate-950 border-slate-950 text-white shadow-lg' 
                          : 'bg-slate-50 hover:bg-slate-100 border-transparent text-slate-800'
                      }`}
                    >
                      <div className="space-y-1">
                        <span className={`text-[9px] font-bold uppercase tracking-wider block ${isActive ? 'text-amber-400' : 'text-slate-400'}`}>
                          {item.tag}
                        </span>
                        <h4 className="font-extrabold text-sm md:text-base uppercase tracking-tight">
                          {item.title}
                        </h4>
                      </div>
                      <ArrowRight size={16} className={isActive ? 'text-amber-500' : 'text-slate-400'} />
                    </button>
                  );
                })}
              </div>

              {/* Detail block */}
              <div className="pt-6 space-y-4">
                <span className="text-[10px] font-black uppercase text-red-650 tracking-wider block">SYNTHÈSE ARCHITECTURALE</span>
                <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900 leading-tight">
                  {activeModel.subtitle}
                </h3>
                <p className="text-slate-600 text-xs md:text-sm font-medium leading-relaxed">
                  {activeModel.description}
                </p>
              </div>
            </div>

            {/* Custom slider tool to simulate performance of this render */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">Puissance Déployée</span>
                <span className="px-3 py-1 bg-red-650 text-white text-xs font-black rounded-lg">
                  {powerScale} kWc
                </span>
              </div>
              <input 
                type="range" 
                min={50} 
                max={500} 
                step={25}
                value={powerScale} 
                onChange={(e) => setPowerScale(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
              
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="text-left">
                  <span className="text-[9px] font-black uppercase text-slate-400 block">Production Estimée</span>
                  <span className="text-sm font-black text-slate-900">{calcKwhGenerated(powerScale).toLocaleString()} kWh/An</span>
                </div>
                <div className="text-left border-l border-slate-200 pl-4">
                  <span className="text-[9px] font-black uppercase text-slate-400 block">CO2 Évité estimé</span>
                  <span className="text-sm font-black text-green-600">~{calcCo2Saved(powerScale).toLocaleString()} kg/An</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right: High-Res interactive image container & properties */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-150 p-8 md:p-12 rounded-[48px] shadow-xs relative overflow-hidden">
            
            <div className="space-y-8">
              {/* Image box frame with rich overlay */}
              <div className="relative aspect-video rounded-[32px] overflow-hidden bg-slate-900 group shadow-2xl">
                <img 
                  src={activeModel.image} 
                  alt={activeModel.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102" 
                />
                
                {/* Dark rich overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div className="text-left text-white">
                    <span className="bg-amber-500/20 text-amber-400 text-[8px] font-black uppercase px-2.5 py-1 rounded border border-amber-500/40 tracking-widest">
                      Rendu Certifié Huawei Digital Power
                    </span>
                    <h4 className="text-base md:text-xl font-black uppercase tracking-tight mt-1.5">
                      {activeModel.title}
                    </h4>
                  </div>
                  
                  <span className="hidden sm:inline-block bg-white/10 backdrop-blur-md text-white text-[9px] font-extrabold px-3 py-1.5 rounded-full border border-white/20 uppercase tracking-widest">
                    HQ RENDER
                  </span>
                </div>
              </div>

              {/* Features grid */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 select-none">
                  <span className="text-[9px] font-black text-slate-400 block uppercase mb-1">Durée déploiement</span>
                  <p className="text-xs font-black text-slate-800 uppercase leading-snug">{activeModel.deploymentTime}</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 select-none">
                  <span className="text-[9px] font-black text-slate-400 block uppercase mb-1">Rendement visé</span>
                  <p className="text-xs font-black text-slate-800 uppercase leading-snug">{activeModel.efficiencyGain}</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 select-none">
                  <span className="text-[9px] font-black text-slate-400 block uppercase mb-1">Expérience de vie</span>
                  <p className="text-xs font-black text-slate-800 uppercase leading-snug">{activeModel.lifespan}</p>
                </div>
              </div>

              {/* Extended Specs Sheet */}
              <div className="border-t border-slate-100 pt-6 space-y-4">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block text-left">
                  Spécification de l'Ingénierie Huawei Enterprise :
                </span>
                
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {activeModel.details.map((detail, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-slate-50 pb-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight text-left">{detail.label}</span>
                      <span className="text-[11px] font-black text-slate-800 text-right">{detail.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <span className="text-[10px] text-slate-400 font-medium text-left">
                Idéal aux : <strong className="text-slate-800">{activeModel.idealFor}</strong>
              </span>
              <button 
                onClick={() => {
                  const contactEl = document.getElementById('contact');
                  if (contactEl) {
                    contactEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-md cursor-pointer text-center"
              >
                Chiffrer ce type de modèle
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

