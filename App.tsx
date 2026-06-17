
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, Mail, MapPin, 
  ArrowRight, CheckCircle2, 
  Settings, Shield, Zap, Battery, 
  Cpu, TrendingUp, ChevronRight, 
  Send, Camera, Sparkles, Quote,
  Globe, Award, Share2, MessageSquare,
  Plus, Minus, HelpCircle, History,
  Database, Server, Laptop, ClipboardCheck
} from 'lucide-react';
import { SERVICES, PROJECTS, CHANTIER_PHOTOS, TESTIMONIALS, STATS, FAQ, TIMELINE } from './constants';
import { Project, Service } from './types';
import { HuaweiShowroom, SolutionFlowSimulator, HuaweiVisualProposals } from './HuaweiComponents';
import { CleanEnergyEncyclopedia } from './src/components/CleanEnergyEncyclopedia';
import { ColorThemePanel } from './src/components/ColorThemePanel';

// Helper function for smooth scrolling to sections to avoid conflict with window.scrollTo
const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  }
};

// --- LOGOS ---
const CleanEnergyLogo = ({ scrolled = false }) => (
  <div className="flex items-center space-x-2 md:space-x-3 group cursor-pointer">
    <div className="relative w-10 h-10 md:w-14 md:h-14 flex items-center justify-center transition-all group-hover:scale-110">
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 20C25 20 15 30 15 50C15 70 25 80 40 80" stroke={scrolled ? "#1e40af" : "#f59e0b"} strokeWidth="10" strokeLinecap="round" />
        <path d="M45 25H75M45 50H70M45 75H75" stroke={scrolled ? "#f59e0b" : "#ffffff"} strokeWidth="10" strokeLinecap="round" />
      </svg>
    </div>
    <div className="flex flex-col">
      <span className={`font-black text-lg md:text-2xl tracking-tighter leading-none transition-colors ${scrolled ? 'text-blue-900' : 'text-white'}`}>CLEAN ENERGY</span>
      <span className={`text-[7px] md:text-[9px] font-bold uppercase tracking-[0.4em] transition-colors ${scrolled ? 'text-amber-600' : 'text-amber-400'}`}>Mali Industry</span>
    </div>
  </div>
);

const PartnershipLogos = () => (
  <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10">
    <div className="flex flex-col items-center">
      <span className="text-red-600 font-black text-2xl md:text-3xl tracking-tighter">HUAWEI</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">VAP PARTNER MALI</span>
    </div>
    <div className="flex flex-col items-center">
      <span className="text-blue-600 font-black text-2xl md:text-3xl tracking-tighter italic">victron energy</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">PREMIUM DISTRIBUTOR</span>
    </div>
    <div className="flex flex-col items-center">
      <span className="text-slate-800 font-bold text-2xl md:text-3xl tracking-tighter italic">Fronius</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">SOLAR ENERGY</span>
    </div>
    <div className="flex flex-col items-center">
      <span className="text-blue-900 font-black text-2xl md:text-3xl tracking-tighter">ENVOL</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">TECHNOLOGY</span>
    </div>
    <div className="flex flex-col items-center">
      <span className="text-slate-900 font-bold text-2xl md:text-3xl tracking-tighter">EMS</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">POWER SOLUTIONS</span>
    </div>
    <div className="flex flex-col items-center">
      <span className="text-amber-600 font-black text-2xl md:text-3xl tracking-tighter">FELICITY</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">SOLAR STORAGE</span>
    </div>
    <div className="flex flex-col items-center">
      <span className="text-blue-600 font-bold text-2xl md:text-3xl tracking-tighter">DEYE</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">INVERTERS</span>
    </div>
    <div className="flex flex-col items-center">
      <span className="text-slate-800 font-black text-2xl md:text-3xl tracking-tighter">SNRE</span>
      <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">SOLAR CONTROL</span>
    </div>
  </div>
);

// --- COMPONENTS ---
const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose} />
      <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in zoom-in duration-300">
        <div className="sticky top-0 bg-white/90 backdrop-blur-md p-6 border-b border-slate-100 flex justify-between items-center z-10">
          <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tighter">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={24} /></button>
        </div>
        <div className="p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<'solutions' | 'showroom' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setHoveredMenu(null);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileMenu(false);
    setHoveredMenu(null);
  };

  return (
    <>
      <nav 
        onMouseLeave={() => setHoveredMenu(null)}
        className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'py-3 md:py-4' : 'py-6 md:py-8'}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className={`relative flex justify-between items-center transition-all duration-500 rounded-2xl px-6 py-3 ${scrolled ? 'glass shadow-2xl border-white/20' : 'bg-transparent'}`}>
            <CleanEnergyLogo scrolled={scrolled} />
            
            <div className="hidden lg:flex items-center space-x-10">
              {/* Normal nav with hover triggers */}
              <button 
                onMouseEnter={() => setHoveredMenu('solutions')}
                onClick={() => handleNavClick('expertise')}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-primary flex items-center gap-1 cursor-pointer ${scrolled ? 'text-slate-800' : 'text-white'}`}
              >
                <span>Solutions</span>
                <span className="text-[9px] text-[#f59e0b] font-black font-mono">⚡</span>
              </button>

              <button 
                onMouseEnter={() => setHoveredMenu('showroom')}
                onClick={() => handleNavClick('showroom')}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-primary flex items-center gap-1 cursor-pointer ${scrolled ? 'text-slate-800' : 'text-white'}`}
              >
                <span>Division Huawei</span>
                <span className="px-1.5 py-0.5 bg-primary text-white rounded text-[7px] font-extrabold tracking-normal">Tech</span>
              </button>

              {['Galerie', 'Projets', 'Histoire', 'FAQ', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onMouseEnter={() => setHoveredMenu(null)}
                  onClick={() => handleNavClick(item.toLowerCase())}
                  className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-primary cursor-pointer ${scrolled ? 'text-slate-800' : 'text-white'}`}
                >
                  {item}
                </button>
              ))}

              <button 
                onClick={() => handleNavClick('contact')}
                className="bg-primary hover:bg-primary-hover border border-transparent hover:border-white/10 text-white px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 cursor-pointer"
              >
                Audit Gratuit
              </button>
            </div>

            <button className="lg:hidden p-2 rounded-xl bg-white/10 cursor-pointer" onClick={() => setMobileMenu(true)}>
              <Menu size={24} className={scrolled ? 'text-slate-900' : 'text-white'} />
            </button>
          </div>

          {/* Megamenu Slidedown panel */}
          <AnimatePresence>
            {hoveredMenu && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.25 }}
                className="absolute left-4 right-4 md:left-8 md:right-8 mt-4 bg-slate-950 backdrop-blur-3xl text-white rounded-[32px] p-10 border border-white/10 shadow-3xl overflow-hidden pointer-events-auto"
              >
                <div className="absolute top-0 left-0 w-full h-[3px] bg-linear-to-r from-red-600 to-amber-500" />
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-red-600/10 blur-[80px] rounded-full pointer-events-none" />

                {hoveredMenu === 'solutions' && (
                  <div className="grid md:grid-cols-4 gap-8 relative z-10 text-left">
                    <div className="space-y-4 md:border-r border-white/5 pr-4">
                      <span className="text-[9px] font-black uppercase text-red-500 tracking-widest block">Division Banque</span>
                      <h4 className="text-lg font-black tracking-tight uppercase">Secteur Bancaire</h4>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">
                        Pour les sièges sociaux et distributeurs de billets. Onduleurs intelligents et transferts ultra-rapides sans micro-coupures de courant.
                      </p>
                      <button 
                        onClick={() => {
                          handleNavClick('projets');
                        }}
                        className="text-[10px] font-black text-amber-500 uppercase flex items-center hover:translate-x-1 transition-transform"
                      >
                        Voir projets <ChevronRight size={14} className="ml-1" />
                      </button>
                    </div>

                    <div className="space-y-4 md:border-r border-white/5 pr-4">
                      <span className="text-[9px] font-black uppercase text-red-500 tracking-widest block">Infrastructures de Vie</span>
                      <h4 className="text-lg font-black tracking-tight uppercase">Santé / Hôpitaux</h4>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">
                        Redondance complète pour les blocs opératoires et couveuses de Kati et de Bamako, garantissant zéro arrêt machine lors des actes chirurgicaux.
                      </p>
                      <button onClick={() => handleNavClick('projets')} className="text-[10px] font-black text-amber-500 uppercase flex items-center hover:translate-x-1 transition-transform">
                        Voir chantiers <ChevronRight size={14} className="ml-1" />
                      </button>
                    </div>

                    <div className="space-y-4 md:border-r border-white/5 pr-4">
                      <span className="text-[9px] font-black uppercase text-red-500 tracking-widest block">Digital Microgrid</span>
                      <h4 className="text-lg font-black tracking-tight uppercase">Secteur Public</h4>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">
                        Centrales autonomes pour l'électrification rurale, écoles, dispensaires publics, forages et pompages agricoles décentralisés au Mali.
                      </p>
                      <button onClick={() => handleNavClick('projets')} className="text-[10px] font-black text-amber-500 uppercase flex items-center hover:translate-x-1 transition-transform">
                        Découvrir <ChevronRight size={14} className="ml-1" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <span className="text-[9px] font-black uppercase text-red-500 tracking-widest block">Haute Technologie</span>
                      <h4 className="text-lg font-black tracking-tight uppercase">Mines & Industrie</h4>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">
                        Synchronisation avec groupes électrogènes pour de grandes d'économies de fioul fossile, avec suppression des baisses de tension.
                      </p>
                      <button onClick={() => handleNavClick('contact')} className="text-[10px] font-black text-amber-500 uppercase flex items-center hover:translate-x-1 transition-transform">
                        Lancer Simulation <ChevronRight size={14} className="ml-1" />
                      </button>
                    </div>
                  </div>
                )}

                {hoveredMenu === 'showroom' && (
                  <div className="grid md:grid-cols-4 gap-8 relative z-10 text-left">
                    <div className="space-y-3 bg-white/2 hover:bg-white/5 p-5 rounded-2xl border border-white/5 transition-all">
                      <span className="px-2 py-1 bg-red-600/20 text-red-500 text-[8px] font-black uppercase rounded tracking-wider">Onduleur Smart</span>
                      <h4 className="text-base font-black tracking-tight uppercase">SUN2000-100KTL</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                        98.8% d'efficacité constructive, refroidissement naturel à l'abri du sable, détection active d'arcs par IA embarquée.
                      </p>
                    </div>

                    <div className="space-y-3 bg-white/2 hover:bg-white/5 p-5 rounded-2xl border border-white/5 transition-all">
                      <span className="px-2 py-1 bg-[#10b981]/20 text-[#10b981] text-[8px] font-black uppercase rounded tracking-wider">Stockage Smart</span>
                      <h4 className="text-base font-black tracking-tight uppercase">LUNA2000 ESS</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                        Conteneur LFP à contrôle thermique liquide constant pour éviter toute usure par forte chaleur à Kayes/Bamako.
                      </p>
                    </div>

                    <div className="space-y-3 bg-white/2 hover:bg-white/5 p-5 rounded-2xl border border-white/5 transition-all">
                      <span className="px-2 py-1 bg-blue-600/20 text-blue-400 text-[8px] font-black uppercase rounded tracking-wider">Alim Secours Monobloc</span>
                      <h4 className="text-base font-black tracking-tight uppercase">iSitePower-M</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                        Système modulaire chic pour bureaux et télécoms. Commute les circuits d'urgences sans extinction de serveurs en &lt; 10ms.
                      </p>
                    </div>

                    <div className="space-y-3 bg-white/2 hover:bg-white/5 p-5 rounded-2xl border border-white/5 transition-all flex flex-col justify-between">
                      <div>
                        <span className="px-2 py-1 bg-amber-500/20 text-amber-500 text-[8px] font-black uppercase rounded tracking-wider font-mono">IA Cloud twin</span>
                        <h4 className="text-base font-black tracking-tight uppercase">FusionSolar Cloud</h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                          Supervision des rendements, diagnostics d'alarmes en temps réel sans déplacement sur le terrain malien.
                        </p>
                      </div>
                      <button 
                        onClick={() => handleNavClick('showroom')}
                        className="text-[10px] font-black text-primary uppercase mt-4 text-left flex items-center hover:translate-x-1 transition-transform"
                      >
                        Ouvrir le Showroom <ChevronRight size={14} className="ml-1" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[110] bg-slate-950 text-white transition-transform duration-500 lg:hidden ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full bg-[linear-gradient(to_bottom,rgba(2,6,23,0.95),rgba(15,23,42,0.95))]">
          <div className="flex justify-between items-center mb-16">
            <CleanEnergyLogo scrolled={true} />
            <button onClick={() => setMobileMenu(false)} className="p-2 bg-white/5 rounded-full"><X size={28} className="text-white" /></button>
          </div>
          <div className="space-y-8 flex flex-col items-start overflow-y-auto pr-2">
            <button onClick={() => handleNavClick('expertise')} className="text-3xl font-black text-white hover:text-primary text-left uppercase tracking-tighter">
              Expertises
            </button>
            <button onClick={() => handleNavClick('showroom')} className="text-3xl font-black text-white hover:text-primary text-left uppercase tracking-tighter flex items-center gap-2">
              <span>Showroom Huawei</span>
              <span className="px-2 py-0.5 bg-primary text-white rounded text-xs font-black tracking-normal">Tech</span>
            </button>
            {['Galerie', 'Projets', 'Histoire', 'FAQ', 'Contact'].map((item) => (
              <button key={item} onClick={() => handleNavClick(item.toLowerCase())} className="text-3xl font-black text-white hover:text-primary text-left uppercase tracking-tighter">
                {item}
              </button>
            ))}
          </div>
          <button onClick={() => handleNavClick('contact')} className="mt-auto w-full bg-primary hover:bg-primary-hover text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl transition-all">
            Lancer un Audit
          </button>
        </div>
      </div>
    </>
  );
};

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <>{count}{suffix}</>;
};

const AccordionItem = ({ question, answer }: { question: string; answer: string; key?: React.Key }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left group"
      >
        <span className="text-lg font-black text-slate-900 uppercase tracking-tighter group-hover:text-blue-700 transition-colors">{question}</span>
        <div className={`p-2 rounded-full transition-all ${isOpen ? 'bg-blue-700 text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-slate-600 font-medium leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SolarCalculator = ({ onSimulationChange }: { onSimulationChange?: (data: { bill: number; savings: number; panels: number; type: string; roi: string }) => void }) => {
  const [bill, setBill] = useState(150000);
  const [profile, setProfile] = useState<'resident' | 'commercial' | 'industrial'>('resident');
  const [savings, setSavings] = useState(0);
  const [panels, setPanels] = useState(0);
  const [roi, setRoi] = useState('3.8');

  useEffect(() => {
    let tariff = 115; // Mean electricity cost per kWh in FCFA for Mali (residential)
    let coeffSavings = 0.85; // Percent of bill offset
    let costPerKWc = 1100000; // Average cost in FCFA of 1kWc under top-grade components

    if (profile === 'commercial') {
      tariff = 145; // Commercial tariff is higher
      coeffSavings = 0.90;
      costPerKWc = 1000000; // Bulk discount
    } else if (profile === 'industrial') {
      tariff = 180; // High force/industrial peak averages
      coeffSavings = 0.95;
      costPerKWc = 1350000; // Redundant battery configuration / heavy industrial engineering
    }

    const monthlySavings = bill * coeffSavings;
    const annualSavings = monthlySavings * 12;

    // kwh offset estimation
    const annualKWhSaved = annualSavings / tariff;
    const neededKWc = annualKWhSaved / 1550; // Bamako has excellent Solar Irradiation (~1550 kWh/kWc/year)
    
    // Panel count (using Jinko 620W specs)
    const numPanels = Math.max(2, Math.ceil((neededKWc * 1000) / 620));

    // Investment estimation
    const estCost = neededKWc * costPerKWc;
    // ROI calculation: Investment / Annual Savings
    const estimatedRoi = annualSavings > 0 ? (estCost / annualSavings).toFixed(1) : '3.5';

    setSavings(Math.round(monthlySavings));
    setPanels(numPanels);
    setRoi(estimatedRoi);

    if (onSimulationChange) {
      onSimulationChange({
        bill,
        savings: Math.round(monthlySavings),
        panels: numPanels,
        type: profile === 'resident' ? 'Résidentiel' : profile === 'commercial' ? 'Commercial (Bureaux)' : 'Industriel / Bancaire',
        roi: estimatedRoi
      });
    }
  }, [bill, profile]);

  return (
    <div className="bg-slate-900 rounded-[48px] p-8 md:p-16 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[125px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-amber-500 font-black text-xs uppercase tracking-[0.5em] block mb-4">Simulateur Solaire Intégré</span>
          <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95] mb-8">
            Estimez Votre <span className="text-gradient-gold">Rendement.</span>
          </h3>
          <p className="text-slate-400 font-medium text-base md:text-lg mb-10">
            Sélectionnez votre profil d'activité et ajustez votre facture d'électricité mensuelle moyenne d'Énergie du Mali (EDM) pour simuler votre d'autonomie et d'amortissement.
          </p>

          <div className="space-y-10">
            {/* Profile Selection */}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">Profil de consommation</label>
              <div className="grid grid-cols-3 gap-3 bg-slate-950 p-2 rounded-2xl border border-white/5">
                {(['resident', 'commercial', 'industrial'] as const).map((prof) => (
                  <button
                    key={prof}
                    type="button"
                    onClick={() => setProfile(prof)}
                    className={`py-3 px-4 rounded-xl font-bold uppercase text-[9px] md:text-[10px] tracking-wider transition-all ${
                      profile === prof 
                        ? 'bg-blue-700 text-white shadow-lg' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {prof === 'resident' ? 'Résidentiel' : prof === 'commercial' ? 'Bureaux' : 'Industriel'}
                  </button>
                ))}
              </div>
            </div>

            {/* Bill Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Facture Mensuelle (EDM)</label>
                <span className="text-xl md:text-2xl font-black text-amber-500 tracking-tighter">{bill.toLocaleString()} FCFA</span>
              </div>
              <input 
                type="range" 
                min={profile === 'resident' ? "20000" : profile === 'commercial' ? "100000" : "500000"} 
                max={profile === 'resident' ? "500000" : profile === 'commercial' ? "2500000" : "15000000"} 
                step={profile === 'resident' ? "5000" : profile === 'commercial' ? "50000" : "250000"}
                value={bill}
                onChange={(e) => setBill(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[9px] font-bold text-slate-500">
                <span>Min: {(profile === 'resident' ? 20000 : profile === 'commercial' ? 100000 : 500000).toLocaleString()} FCFA</span>
                <span>Max: {(profile === 'resident' ? 500000 : profile === 'commercial' ? 2500000 : 15000000).toLocaleString()} FCFA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] text-center hover:bg-white/10 transition-colors duration-300">
            <TrendingUp className="text-amber-500 mx-auto mb-4" size={28} />
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Économie Mensuelle</p>
            <p className="text-2xl font-black text-white tracking-tighter">~{savings.toLocaleString()} FCFA</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] text-center hover:bg-white/10 transition-colors duration-300">
            <Zap className="text-blue-500 mx-auto mb-4" size={28} />
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Modules de 620W Recommandés</p>
            <p className="text-2xl font-black text-white tracking-tighter">{panels} Unités</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] text-center hover:bg-white/10 transition-colors duration-300 sm:col-span-2">
            <div className="flex flex-col sm:flex-row items-center justify-around gap-4">
              <div>
                <Award className="text-green-500 mx-auto mb-2" size={28} />
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Amortissement Estimé (ROI)</p>
                <p className="text-3xl font-black text-green-400 tracking-tighter">{roi} Ans</p>
              </div>
              <div className="h-px sm:h-12 w-full sm:w-px bg-white/10"></div>
              <div className="text-center sm:text-left">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Taux de Couverture Directe</p>
                <p className="text-lg font-black text-white">Jusqu'à 95% des besoins</p>
                <p className="text-xs text-slate-400 font-medium">Basé sur le rayonnement optimal à Bamako</p>
              </div>
            </div>
          </div>

          <div className="sm:col-span-2 bg-blue-700 p-8 rounded-[32px] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-lg font-black uppercase tracking-tighter">Utiliser ces données de simulation ?</p>
              <p className="text-blue-200 text-xs font-medium">Projetez ces résultats dans votre devis instantané et gratuit.</p>
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-blue-700 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-900 hover:text-white transition-all transform hover:scale-105 active:scale-95"
            >
              Envoyer l'étude
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [simulationData, setSimulationData] = useState<{ bill: number; savings: number; panels: number; type: string; roi: string } | null>(null);
  const [projectFilter, setProjectFilter] = useState<'tous' | 'sante' | 'bancaire' | 'infra_public'>('tous');

  const handleShare = async (project: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    const shareData = {
      title: `Clean Energy Mali - ${project.title}`,
      text: `Découvrez notre projet : ${project.title} (${project.capacity}) réalisé pour ${project.client}.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        const mailtoLink = `mailto:?subject=${encodeURIComponent(shareData.title)}&body=${encodeURIComponent(shareData.text + "\n\n" + shareData.url)}`;
        window.location.href = mailtoLink;
      }
    } catch (err) {
      console.log('Share failed or cancelled');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden hero-mesh">
        {/* Subtle grid network background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 pointer-events-none" />
        
        {/* Animated grid glowing dot overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-[20%] left-[30%] w-2 h-2 rounded-full bg-primary animate-ping" />
          <div className="absolute top-[60%] right-[25%] w-2 h-2 rounded-full bg-blue-500 animate-ping animate-duration-3s" />
        </div>

        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full"
          ></motion.div>
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/25 blur-[100px] rounded-full"
          ></motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 inline-flex items-center space-x-3 bg-white/5 backdrop-blur-2xl border border-white/10 px-6 py-2 rounded-full"
          >
            <Sparkles className="text-primary" size={16} />
            <span className="text-white text-[10px] font-black uppercase tracking-[0.4em]">Partenaire Certifié VAP Huawei Digital Power au Mali</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl lg:text-[100px] font-black text-white leading-[0.95] tracking-tighter uppercase mb-10"
          >
            L'INTELLIGENCE <span className="text-gradient-gold">SOLAIRE</span><br />
            AU SERVICE DU <span className="inline-block border-b-[6px] md:border-b-[10px] border-primary">MALI</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto font-medium mb-12 leading-relaxed"
          >
            Plus de 150 infrastructures industrielles, bancaires et médicales sécurisées. Accélérez l'autonomie et la productivité de votre entreprise.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button 
              onClick={() => scrollToSection('showroom')}
              className="w-full sm:w-auto px-12 py-6 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-slate-900 transition-all transform hover:scale-105 cursor-pointer"
            >
              Explorer les Produits Huawei
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-12 py-6 bg-white/5 backdrop-blur-md border border-white/20 text-white font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-white/10 transition-all cursor-pointer"
            >
              Conseil & Devis Instantané
            </button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-40"
        >
          <ChevronRight size={32} className="rotate-90 text-white" />
        </motion.div>
      </section>

      {/* --- MISSION & VISION (FROM PDF) --- */}
      <section className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20">
            <div className="group bg-white p-12 rounded-[40px] border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-colors">
                <TrendingUp className="text-blue-600 group-hover:text-white" size={32} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter uppercase">Notre Mission</h2>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">
                Offrir aux entreprises et collectivités maliennes des solutions durables et performantes en énergies renouvelables, réduisant coûts et empreinte carbone.
              </p>
            </div>
            <div className="group bg-slate-900 p-12 rounded-[40px] shadow-2xl transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-500 transition-colors">
                <Globe className="text-amber-500 group-hover:text-white" size={32} />
              </div>
              <h2 className="text-4xl font-black text-white mb-6 tracking-tighter uppercase">Notre Vision</h2>
              <p className="text-xl text-slate-400 leading-relaxed font-medium">
                Devenir le leader national dans la transition énergétique au Mali, en développant des infrastructures innovantes garantissant un service après-vente réactif.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {STATS.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:bg-blue-50 hover:border-blue-100 transition-all group"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform text-blue-700">
                  {stat.icon}
                </div>
                <p className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- EXPERTISE SECTION --- */}
      <section id="expertise" className="py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-2xl">
              <span className="text-blue-700 font-black text-xs uppercase tracking-[0.5em] block mb-4">Ingénierie Solaire</span>
              <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.95] tracking-tighter uppercase">Solutions de <span className="text-gradient-blue">Pointe.</span></h2>
            </div>
            <p className="text-xl text-slate-500 font-medium max-w-sm">
              Conception, installation et maintenance de centrales photovoltaïques haute performance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div 
                key={s.id} 
                onClick={() => setSelectedService(s)}
                className="group cursor-pointer bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-bl-full translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    {s.icon}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase">{s.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed mb-8">{s.description}</p>
                  <button className="flex items-center text-blue-700 font-black text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                    Détails techniques <ArrowRight className="ml-2" size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PARTNERSHIP --- */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.6em] mb-12">Nos Partenaires Technologiques</p>
          <PartnershipLogos />
        </div>
      </section>

      {/* --- HUAWEI SHOWROOM --- */}
      <section id="showroom" className="scroll-mt-20">
        <HuaweiShowroom />
        <HuaweiVisualProposals />
      </section>

      {/* --- GALERIE (CHANTIERS) --- */}
      <section id="galerie" className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-5 py-2 rounded-full mb-6">
              <Camera size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">Réalisations Récentes</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase">Nos <span className="text-amber-500">Chantiers.</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {CHANTIER_PHOTOS.map((photo, idx) => (
              <div key={idx} className="group relative rounded-[40px] overflow-hidden shadow-xl aspect-square">
                <img src={photo.url} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={photo.title} referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute bottom-10 left-10 right-10">
                  <span className="bg-amber-500 text-white text-[9px] font-black px-4 py-2 rounded-lg uppercase tracking-widest mb-4 inline-block">
                    {photo.category}
                  </span>
                  <h4 className="text-2xl font-black text-white tracking-tighter">{photo.title}</h4>
                  <p className="text-slate-300 font-medium text-sm flex items-center mt-2">
                    <MapPin size={14} className="mr-2" /> {photo.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-24 md:py-40 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <Quote size={80} className="text-amber-500 mb-10 opacity-50" />
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mb-10">
                Ce que nos <span className="text-gradient-gold">Clients</span> disent.
              </h2>
              <div className="flex items-center space-x-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-950 bg-slate-800 flex items-center justify-center font-bold">C</div>
                  ))}
                </div>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Plus de 150 entreprises satisfaites</p>
              </div>
            </div>
            <div className="lg:col-span-7 grid gap-8">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="bg-white/5 p-10 rounded-[32px] border border-white/10 hover:bg-white/10 transition-all duration-500">
                  <p className="text-xl italic text-slate-300 mb-8 leading-relaxed font-medium">"{t.quote}"</p>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-black">{t.author.charAt(0)}</div>
                    <span className="font-black text-amber-500 uppercase text-xs tracking-widest">{t.author}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- TIMELINE SECTION --- */}
      <section id="histoire" className="py-24 md:py-40 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-amber-50 text-amber-700 px-5 py-2 rounded-full mb-6">
              <History size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">Notre Parcours</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase">Une <span className="text-blue-700">Histoire</span> de Confiance.</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
            {TIMELINE.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-blue-700 text-white rounded-2xl flex items-center justify-center mb-6 font-black text-xl group-hover:bg-amber-500 transition-colors">
                  {item.year}
                </div>
                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-4">{item.title}</h4>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SOLAR CALCULATOR SECTION --- */}
      <section className="py-24 md:py-40 bg-white border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SolarCalculator onSimulationChange={setSimulationData} />
        </div>
      </section>

      {/* --- PORTFOLIO INDUSTRIAL FLOW SIMULATOR --- */}
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SolutionFlowSimulator />
        </div>
      </section>

      {/* --- CLEAN ENERGY CORPORATE ENCYCLOPEDIA (EXTRACTED DECK DATA) --- */}
      <section id="projets" className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <CleanEnergyEncyclopedia />
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section id="faq" className="py-24 md:py-40 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-5 py-2 rounded-full mb-6">
              <HelpCircle size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">Questions Fréquentes</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase">Vos <span className="text-amber-500">Réponses.</span></h2>
          </div>

          <div className="bg-slate-50 rounded-[48px] p-8 md:p-12 border border-slate-100">
            {FAQ.map((item, i) => (
              <AccordionItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projets" className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div>
              <span className="text-blue-700 font-black text-xs uppercase tracking-[0.5em] block mb-4">Références Nationales</span>
              <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase leading-[0.95]">Impact <span className="text-gradient-blue">Réel.</span></h2>
            </div>
            <p className="text-xl text-slate-500 font-medium max-w-sm">
              Découvrez les projets qui transforment le Mali, des banques aux hôpitaux.
            </p>
          </div>

          {/* Centered Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {(['tous', 'bancaire', 'sante', 'infra_public'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setProjectFilter(filter)}
                className={`px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 ${
                  projectFilter === filter
                    ? 'bg-blue-700 text-white shadow-xl'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {filter === 'tous' && 'Tous les projets'}
                {filter === 'bancaire' && 'Bancaire & Finance'}
                {filter === 'sante' && 'Santé & Hôpitaux'}
                {filter === 'infra_public' && 'Infrastructures & Public'}
              </button>
            ))}
          </div>

          <motion.div layout className="grid md:grid-cols-2 gap-10">
            <AnimatePresence mode="popLayout">
              {PROJECTS.filter((p) => {
                if (projectFilter === 'tous') return true;
                if (projectFilter === 'sante') return p.id === 'hospital-kati';
                if (projectFilter === 'bancaire') return p.id === 'bim-sa' || p.id === 'afg-bank';
                if (projectFilter === 'infra_public') return p.id === 'croix-rouge' || p.id === 'pmu-mali';
                return true;
              }).map((p) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={p.id} 
                  onClick={() => setSelectedProject(p)}
                  className="group cursor-pointer bg-slate-50 rounded-[48px] overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2"
                >
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img src={p.imageUrl} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={p.title} referrerPolicy="no-referrer" />
                    <div className="absolute top-8 left-8">
                      <span className="px-6 py-2.5 bg-blue-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl">
                        {p.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-12">
                    <h4 className="text-3xl font-black text-slate-900 mb-2 tracking-tighter uppercase">{p.title}</h4>
                    <p className="text-blue-700 font-black text-[10px] uppercase tracking-widest mb-6">{p.client}</p>
                    <p className="text-lg text-slate-500 font-medium mb-8 line-clamp-2">{p.description}</p>
                    <div className="flex justify-between items-center pt-8 border-t border-slate-200">
                      <div className="flex items-center space-x-2">
                        <Zap size={16} className="text-amber-500" />
                        <span className="font-black text-slate-900">{p.capacity}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <button 
                          onClick={(e) => handleShare(p, e)}
                          className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-600 hover:text-blue-700 hover:border-blue-200 transition-all shadow-sm group/share"
                        >
                          <Share2 size={14} className="group-hover/share:scale-110 transition-transform" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Partager</span>
                        </button>
                        <button className="flex items-center text-slate-900 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                          Étude de cas <ChevronRight size={16} className="ml-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-950 rounded-[60px] p-8 md:p-24 relative overflow-hidden shadow-3xl">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            <div className="grid lg:grid-cols-2 gap-20 relative z-10">
              <div className="space-y-12">
                <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.95] tracking-tighter uppercase">
                  VOTRE <span className="text-gradient-gold">AVENIR</span> <br />COMMENCE ICI.
                </h2>
                
                <div className="space-y-10">
                  <div className="flex items-center space-x-6 group">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 transition-all text-white"><MapPin size={28}/></div>
                    <p className="text-slate-300 font-medium max-w-xs text-sm md:text-base leading-relaxed">Kalaban Coura 3 Route de l'Aéroport, face à la station Yara Oil, Bamako, Mali</p>
                  </div>
                  <div className="flex items-center space-x-6 group">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all text-white"><Phone size={28}/></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Directeur Technique</p>
                      <p className="text-lg md:text-2xl font-black text-white">(+223) 77 02 85 93 / 91 82 86 27</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 group">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-green-600 transition-all text-white"><MessageSquare size={28}/></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">WhatsApp Direct</p>
                      <a href="https://wa.me/22391828627" target="_blank" rel="noreferrer" className="text-lg md:text-2xl font-black text-white hover:text-green-500 transition-colors">Discuter sur WhatsApp</a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 group">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all text-white"><Mail size={28}/></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">E-mail Officiel</p>
                      <p className="text-lg md:text-2xl font-black text-white">cleanenergy066@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 md:p-16 rounded-[40px] shadow-2xl">
                {simulationData && (
                  <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mb-8 flex items-start space-x-3.5">
                    <Sparkles className="text-blue-700 shrink-0 mt-0.5 animate-pulse" size={18} />
                    <div className="text-xs">
                      <p className="font-black text-blue-900 uppercase tracking-widest mb-1">PROFIL SIMULATION SOLAIRE INCLUS</p>
                      <p className="text-slate-600 font-medium">
                        Profil : <strong className="font-bold text-slate-800">{simulationData.type}</strong> • Facture : <strong className="font-bold text-slate-800">{simulationData.bill.toLocaleString()} FCFA</strong> • Économie : <strong className="font-bold text-slate-800">~{simulationData.savings.toLocaleString()} FCFA/mois</strong> • Modules : <strong className="font-bold text-slate-800">{simulationData.panels} Modules ({simulationData.panels * 0.62} kWc)</strong>
                      </p>
                    </div>
                  </div>
                )}
                <form className="space-y-6" onSubmit={(e) => { 
                  e.preventDefault(); 
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get('name');
                  const phone = formData.get('phone');
                  const sector = formData.get('sector');
                  const need = formData.get('need');
                  let message = `*Nouveau Contact Clean Energy Mali*%0A%0A*Nom:* ${name}%0A*Téléphone:* ${phone}%0A*Secteur:* ${sector}%0A*Besoin:* ${need}`;
                  if (simulationData) {
                    message += `%0A%0A*Données de simulation solaire :*%0A• Activité : ${simulationData.type}%0A• Facture EDM : ${simulationData.bill.toLocaleString()} FCFA/mois%0A• Économie d'énergie estimée : ~${simulationData.savings.toLocaleString()} FCFA/mois%0A• Nombre de panneaux recommandé : ${simulationData.panels} modules (Jinko 620W)%0A• Période d'amortissement estimée (ROI) : ${simulationData.roi} ans%0A• Irradiation prise en compte : Bamako (1550 kWh/kWc/an)`;
                  }
                  window.open(`https://wa.me/22391828627?text=${message}`, '_blank');
                }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Nom Complet</label>
                      <input name="name" required className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Téléphone</label>
                      <input name="phone" required className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Secteur d'Activité</label>
                    <select name="sector" className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all appearance-none">
                      <option>Banque & Assurance</option>
                      <option>Industrie Lourde</option>
                      <option>Santé / Hôpital</option>
                      <option>Particulier / Résidentiel</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Votre Besoin</label>
                    <textarea name="need" rows={4} className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full py-6 bg-blue-700 hover:bg-black text-white font-black rounded-2xl text-xs uppercase tracking-[0.3em] transition-all shadow-2xl flex items-center justify-center space-x-4">
                    <span>Lancer l'audit technique</span> <Send size={20} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
            <CleanEnergyLogo scrolled={true} />
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {['Expertise', 'Galerie', 'Projets', 'Contact'].map(i => (
                <button key={i} onClick={() => scrollToSection(i.toLowerCase())} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-700 transition-colors">
                  {i}
                </button>
              ))}
            </div>
          </div>
          <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest text-center md:text-left">
              © {new Date().getFullYear()} Clean Energy Mali. Votre partenaire pour un avenir énergétique plus propre.
            </p>
            <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg">
              <Award size={14} className="text-blue-700" />
              <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">Partenaire VAP Huawei</span>
            </div>
          </div>
        </div>
      </footer>

      {/* --- FLOATING CONTACT --- */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.open('https://wa.me/22391828627', '_blank')}
        className="fixed bottom-8 right-8 z-[90] w-16 h-16 bg-green-600 text-white rounded-full shadow-3xl flex items-center justify-center hover:bg-green-500 transition-colors"
      >
        <MessageSquare size={28} />
      </motion.button>

      {/* --- MODALS --- */}
      <AnimatePresence>
        {selectedService && (
          <Modal isOpen={!!selectedService} onClose={() => setSelectedService(null)} title={selectedService?.title || ''}>
            <div className="space-y-10">
              <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium">{selectedService?.detailedContent}</p>
              <div className="grid md:grid-cols-2 gap-6">
                {selectedService?.benefits.map((b, i) => (
                  <div key={i} className="flex items-center space-x-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <CheckCircle2 className="text-blue-600" size={24} />
                    <span className="font-bold text-slate-800 uppercase text-xs tracking-wider">{b}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => { setSelectedService(null); scrollToSection('contact'); }} className="w-full py-6 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs">Demander un devis sur mesure</button>
            </div>
          </Modal>
        )}

        {selectedProject && (
          <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} title={`PROJET : ${selectedProject?.title}`}>
            <div className="space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {selectedProject?.kpis?.map((k, i) => (
                  <div key={i} className="bg-amber-50 p-8 rounded-3xl text-center border border-amber-100">
                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-3">{k.label}</p>
                    <p className="text-3xl font-black text-slate-900 tracking-tighter">{k.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <h4 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Description du Projet</h4>
                  <p className="text-xl text-slate-600 leading-relaxed font-medium">{selectedProject?.impact}</p>
                  <div className="space-y-4">
                    <h5 className="font-black text-[10px] uppercase tracking-widest text-slate-400">Composants Déployés</h5>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject?.hardware.map((h, i) => (
                        <span key={i} className="bg-slate-100 px-6 py-3 rounded-xl text-[10px] font-black text-slate-700 uppercase tracking-widest border border-slate-200">{h}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video relative group">
                  <img src={selectedProject?.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Project detail" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      <ColorThemePanel />

      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .hero-mesh {
          background-color: #020617;
          background-image: 
            radial-gradient(at 0% 0%, hsla(217,100%,15%,1) 0, transparent 50%), 
            radial-gradient(at 100% 0%, hsla(45,100%,15%,1) 0, transparent 50%);
        }
      `}</style>
    </div>
  );
}
