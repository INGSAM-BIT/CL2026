
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, Mail, MapPin, 
  ArrowRight, CheckCircle2, 
  Settings, Shield, Zap, Battery, 
  Cpu, TrendingUp, ChevronRight, 
  Send, Camera, Sparkles, Quote,
  Globe, Award, Share2, MessageSquare,
  Plus, Minus, HelpCircle, History
} from 'lucide-react';
import { SERVICES, PROJECTS, CHANTIER_PHOTOS, TESTIMONIALS, STATS, FAQ, TIMELINE } from './constants';
import { Project, Service } from './types';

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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileMenu(false);
  };

  return (
    <>
      <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'py-3 md:py-4' : 'py-6 md:py-8'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className={`flex justify-between items-center transition-all duration-500 rounded-2xl px-6 py-3 ${scrolled ? 'glass shadow-2xl border-white/20' : 'bg-transparent'}`}>
            <CleanEnergyLogo scrolled={scrolled} />
            
            <div className="hidden lg:flex items-center space-x-10">
              {['Expertise', 'Galerie', 'Projets', 'Histoire', 'FAQ', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => handleNavClick(item.toLowerCase())}
                  className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-amber-500 ${scrolled ? 'text-slate-800' : 'text-white'}`}
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => handleNavClick('contact')}
                className="bg-blue-700 hover:bg-amber-600 text-white px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95"
              >
                Audit Gratuit
              </button>
            </div>

            <button className="lg:hidden p-2 rounded-xl bg-white/10" onClick={() => setMobileMenu(true)}>
              <Menu size={24} className={scrolled ? 'text-slate-900' : 'text-white'} />
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[110] bg-white transition-transform duration-500 lg:hidden ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-16">
            <CleanEnergyLogo scrolled={true} />
            <button onClick={() => setMobileMenu(false)} className="p-2 bg-slate-100 rounded-full"><X size={28} /></button>
          </div>
          <div className="space-y-8 flex flex-col items-start">
            {['Expertise', 'Galerie', 'Projets', 'Histoire', 'FAQ', 'Contact'].map((item) => (
              <button key={item} onClick={() => handleNavClick(item.toLowerCase())} className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
                {item}
              </button>
            ))}
          </div>
          <button onClick={() => handleNavClick('contact')} className="mt-auto w-full bg-blue-700 text-white py-6 rounded-2xl font-black uppercase tracking-widest shadow-2xl">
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

const SolarCalculator = () => {
  const [bill, setBill] = useState(50000);
  const [savings, setSavings] = useState(0);
  const [panels, setPanels] = useState(0);

  useEffect(() => {
    // Simple estimation logic for Mali context
    // Average 1kWc produces ~1500kWh/year
    // Price per kWh in Mali is ~100-150 FCFA
    const monthlySavings = bill * 0.85; // Assume 85% reduction
    setSavings(Math.round(monthlySavings));
    
    // 1kWc costs roughly 1M FCFA, produces ~125kWh/month
    // Needed kWc = bill / price_per_kwh / 125
    const neededKWc = bill / 125 / 125; 
    setPanels(Math.ceil(neededKWc * 2.5)); // 1kWc is roughly 2.5 large panels
  }, [bill]);

  return (
    <div className="bg-slate-900 rounded-[48px] p-8 md:p-16 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95] mb-8">
            Simulez vos <span className="text-gradient-gold">Économies.</span>
          </h3>
          <p className="text-slate-400 font-medium text-lg mb-12">
            Entrez le montant moyen de votre facture d'électricité mensuelle (EDM) pour estimer l'impact du solaire sur votre budget.
          </p>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Facture Mensuelle (FCFA)</label>
                <span className="text-2xl font-black text-amber-500 tracking-tighter">{bill.toLocaleString()} FCFA</span>
              </div>
              <input 
                type="range" 
                min="10000" 
                max="1000000" 
                step="5000"
                value={bill}
                onChange={(e) => setBill(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/10 p-10 rounded-[32px] text-center">
            <TrendingUp className="text-amber-500 mx-auto mb-6" size={32} />
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Économie Estimée / Mois</p>
            <p className="text-3xl font-black text-white tracking-tighter">~{savings.toLocaleString()} FCFA</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-10 rounded-[32px] text-center">
            <Zap className="text-blue-500 mx-auto mb-6" size={32} />
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Panneaux Recommandés</p>
            <p className="text-3xl font-black text-white tracking-tighter">{panels} Unités</p>
          </div>
          <div className="sm:col-span-2 bg-blue-700 p-10 rounded-[32px] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-xl font-black uppercase tracking-tighter">Prêt pour l'autonomie ?</p>
              <p className="text-blue-200 text-sm font-medium">Obtenez une étude technique détaillée gratuite.</p>
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-blue-700 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-amber-500 hover:text-white transition-all transform hover:scale-105"
            >
              Lancer l'audit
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
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/30 blur-[120px] rounded-full"
          ></motion.div>
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-600/20 blur-[100px] rounded-full"
          ></motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 inline-flex items-center space-x-3 bg-white/5 backdrop-blur-2xl border border-white/10 px-6 py-2 rounded-full"
          >
            <Sparkles className="text-amber-400" size={16} />
            <span className="text-white text-[10px] font-black uppercase tracking-[0.4em]">Expert Certifié Huawei au Mali</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl lg:text-[110px] font-black text-white leading-[0.95] tracking-tighter uppercase mb-10"
          >
            L'ÉNERGIE <span className="text-gradient-gold">DURABLE</span><br />
            AU CŒUR DU <span className="inline-block border-b-[6px] md:border-b-[10px] border-blue-600">MALI</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium mb-12"
          >
            Plus de 150 installations réalisées. Nous propulsons l'industrie, les banques et les hôpitaux maliens vers l'autonomie énergétique.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button 
              onClick={() => scrollToSection('expertise')}
              className="w-full sm:w-auto px-12 py-6 bg-white rounded-2xl text-slate-900 font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-amber-500 hover:text-white transition-all transform hover:scale-105"
            >
              Découvrir nos solutions
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-12 py-6 bg-white/5 backdrop-blur-md border border-white/20 text-white font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-white/10 transition-all"
            >
              Contactez-nous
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
      <section className="py-24 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SolarCalculator />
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

          <div className="grid md:grid-cols-2 gap-10">
            {PROJECTS.map((p) => (
              <div 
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
                        className="p-3 bg-white border border-slate-200 rounded-full text-slate-400 hover:text-blue-700 hover:border-blue-200 transition-all shadow-sm group/share"
                        title="Partager ce projet"
                      >
                        <Share2 size={16} className="group-hover/share:scale-110 transition-transform" />
                      </button>
                      <button className="flex items-center text-slate-900 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                        Étude de cas <ChevronRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all text-white"><Mail size={28}/></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">E-mail Officiel</p>
                      <p className="text-lg md:text-2xl font-black text-white">cleanenergy066@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 md:p-16 rounded-[40px] shadow-2xl">
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Merci ! Un expert vous contactera sous 48h.'); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Nom Complet</label>
                      <input required className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Téléphone</label>
                      <input required className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Secteur d'Activité</label>
                    <select className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all appearance-none">
                      <option>Banque & Assurance</option>
                      <option>Industrie Lourde</option>
                      <option>Santé / Hôpital</option>
                      <option>Particulier / Résidentiel</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Votre Besoin</label>
                    <textarea rows={4} className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white px-8 py-5 rounded-2xl font-bold outline-none transition-all resize-none"></textarea>
                  </div>
                  <button className="w-full py-6 bg-blue-700 hover:bg-black text-white font-black rounded-2xl text-xs uppercase tracking-[0.3em] transition-all shadow-2xl flex items-center justify-center space-x-4">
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
        onClick={() => scrollToSection('contact')}
        className="fixed bottom-8 right-8 z-[90] w-16 h-16 bg-blue-700 text-white rounded-full shadow-3xl flex items-center justify-center hover:bg-amber-500 transition-colors"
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
