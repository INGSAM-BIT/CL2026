import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Sparkles, Check, RefreshCw, Sliders, Hexagon, RotateCcw } from 'lucide-react';

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  primary: string;
  primaryHover: string;
  accent: string;
  accentHover: string;
  glow: string;
  isDark: boolean;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'huawei-crimson',
    name: 'Huawei Crimson',
    description: 'Rouge technologie officiel VAP Partner & Or Solaire d\'Afrique',
    primary: '#dc2626', // Red 600
    primaryHover: '#991b1b', // Red 800
    accent: '#f59e0b', // Amber 500
    accentHover: '#d97706', // Amber 600
    glow: 'rgba(220, 38, 38, 0.15)',
    isDark: true,
  },
  {
    id: 'sahel-gold',
    name: 'Soleil du Sahel',
    description: 'Jaune ambré & Or pur, inspiré par l\'ensoleillement maximal du Mali',
    primary: '#f59e0b', // Amber 500
    primaryHover: '#b45309', // Amber 700
    accent: '#10b981', // Emerald 500
    accentHover: '#047857', // Emerald 700
    glow: 'rgba(245, 158, 11, 0.2)',
    isDark: true,
  },
  {
    id: 'eco-emerald',
    name: 'Émeraude Transition',
    description: 'Vert écologique pour l\'avenir durable et l\'énergie renouvelable',
    primary: '#10b981', // Emerald 500
    primaryHover: '#065f46', // Emerald 800
    accent: '#3b82f6', // Blue 500
    accentHover: '#1d4ed8', // Blue 700
    glow: 'rgba(16, 185, 129, 0.18)',
    isDark: true,
  },
  {
    id: 'sovereign-blue',
    name: 'Prestige Bancaire',
    description: 'Bleu cobalt royal idéal pour les projets de banques (BIM, AFG, BSIC)',
    primary: '#1d4ed8', // Blue 700
    primaryHover: '#172554', // Blue 950
    accent: '#ea580c', // Orange 600
    accentHover: '#c2410c', // Orange 700
    glow: 'rgba(29, 78, 216, 0.18)',
    isDark: true,
  },
  {
    id: 'cyber-obsidian',
    name: 'Obsidienne Solaire',
    description: 'Une tonalité sombre ultra-tech avec des accents néon ultra-haute tension',
    primary: '#8b5cf6', // Violet 500
    primaryHover: '#5b21b6', // Violet 800
    accent: '#06b6d4', // Cyan 500
    accentHover: '#0891b2', // Cyan 600
    glow: 'rgba(139, 92, 246, 0.25)',
    isDark: true,
  }
];

export const ColorThemePanel = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>('huawei-crimson');
  const [isOpen, setIsOpen] = useState(false);
  const [customPrimary, setCustomPrimary] = useState('#dc2626');
  const [customAccent, setCustomAccent] = useState('#f59e0b');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Apply the selected theme properties to document element
  const applyTheme = (theme: ThemePreset) => {
    document.documentElement.style.setProperty('--primary-color', theme.primary);
    document.documentElement.style.setProperty('--primary-color-hover', theme.primaryHover);
    document.documentElement.style.setProperty('--accent-color', theme.accent);
    document.documentElement.style.setProperty('--accent-color-hover', theme.accentHover);
    document.documentElement.style.setProperty('--glow-color', theme.glow);
    
    // Save to local storage
    localStorage.setItem('selected-brand-theme', theme.id);
  };

  useEffect(() => {
    const savedThemeId = localStorage.getItem('selected-brand-theme');
    if (savedThemeId) {
      if (savedThemeId === 'custom') {
        setIsCustomMode(true);
        const cp = localStorage.getItem('custom-primary') || '#dc2626';
        const ca = localStorage.getItem('custom-accent') || '#f59e0b';
        setCustomPrimary(cp);
        setCustomAccent(ca);
        applyCustomTheme(cp, ca, false);
      } else {
        const preset = THEME_PRESETS.find(p => p.id === savedThemeId);
        if (preset) {
          setSelectedPreset(preset.id);
          applyTheme(preset);
        }
      }
    }
  }, []);

  const selectPreset = (theme: ThemePreset) => {
    setIsCustomMode(false);
    setSelectedPreset(theme.id);
    applyTheme(theme);
    triggerToast(`Nuancier "${theme.name}" activé avec succès !`);
  };

  const applyCustomTheme = (primary: string, accent: string, showToast = true) => {
    const primaryHover = adjustColorBrightness(primary, -30);
    const accentHover = adjustColorBrightness(accent, -30);
    const glow = `${primary}26`; // 15% opacity opacity

    document.documentElement.style.setProperty('--primary-color', primary);
    document.documentElement.style.setProperty('--primary-color-hover', primaryHover);
    document.documentElement.style.setProperty('--accent-color', accent);
    document.documentElement.style.setProperty('--accent-color-hover', accentHover);
    document.documentElement.style.setProperty('--glow-color', glow);

    localStorage.setItem('selected-brand-theme', 'custom');
    localStorage.setItem('custom-primary', primary);
    localStorage.setItem('custom-accent', accent);
    
    if (showToast) {
      triggerToast('Nuancier Personnalisé appliqué au design !');
    }
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Helper to dim hex color for hover state
  function adjustColorBrightness(hex: string, percent: number) {
    let R = parseInt(hex.substring(1, 3), 16);
    let G = parseInt(hex.substring(3, 5), 16);
    let B = parseInt(hex.substring(5, 7), 16);

    R = Math.max(0, Math.min(255, R + (R * percent / 100)));
    G = Math.max(0, Math.min(255, G + (G * percent / 100)));
    B = Math.max(0, Math.min(255, B + (B * percent / 100)));

    const rHex = Math.round(R).toString(16).padStart(2, '0');
    const gHex = Math.round(G).toString(16).padStart(2, '0');
    const bHex = Math.round(B).toString(16).padStart(2, '0');

    return `#${rHex}${gHex}${bHex}`;
  }

  return (
    <>
      {/* Dynamic Toast feedback on theme change */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] bg-slate-950/95 backdrop-blur-md border border-emerald-500/30 text-white py-3.5 px-6 rounded-2xl shadow-2xl flex items-center space-x-3 text-xs font-black uppercase tracking-wider"
          >
            <div className="bg-emerald-500/20 p-1.5 rounded-lg border border-emerald-500/30">
              <Check className="text-emerald-400" size={14} />
            </div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button layout */}
      <div className="fixed bottom-6 right-6 z-[110]">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-slate-950 text-white rounded-full p-4 border border-white/10 hover:border-red-500/30 shadow-2xl flex items-center space-x-2.5 cursor-pointer backdrop-blur-md relative"
        >
          {/* Accent light indicator */}
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-650 rounded-full border-2 border-slate-950 animate-pulse" style={{ backgroundColor: isCustomMode ? customPrimary : THEME_PRESETS.find(p => p.id === selectedPreset)?.primary }}></span>
          <Palette size={20} className="text-white shrink-0" />
          <span className="text-[10px] font-black uppercase tracking-widest leading-none hidden md:inline-block pr-1">Nuancier</span>
        </motion.button>

        {/* Customizer Slider Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="absolute bottom-16 right-0 w-[310px] md:w-[360px] bg-slate-950/95 border border-white/10 p-5 md:p-6 rounded-[28px] shadow-2xl backdrop-blur-lg text-left select-none"
            >
              <div className="space-y-4">
                
                {/* Header row */}
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="text-amber-500 shrink-0" size={16} />
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">PERSONNALISER LES COULEURS</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsCustomMode(false);
                      selectPreset(THEME_PRESETS[0]);
                    }}
                    title="Réinitialiser"
                    className="p-1 hover:bg-white/5 rounded text-slate-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw size={12} />
                  </button>
                </div>

                <p className="text-[9.5px] text-slate-400 font-medium leading-relaxed">
                  Basculez de la charte technologique <strong>Huawei Crimson</strong> vers d'autres propositions de design développées par notre équipe d'ingénierie.
                </p>

                {/* Preset List */}
                <div className="space-y-2">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => selectPreset(preset)}
                      className={`w-full p-3 rounded-xl border text-left transition-all duration-300 flex items-center justify-between cursor-pointer ${
                        !isCustomMode && selectedPreset === preset.id 
                          ? 'bg-white/5 border-white/20' 
                          : 'bg-transparent border-transparent hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center space-x-3 shrink-0">
                        {/* Two circles preview of colors */}
                        <div className="flex -space-x-1">
                          <span className="w-4 h-4 rounded-full border border-slate-950" style={{ backgroundColor: preset.primary }}></span>
                          <span className="w-4 h-4 rounded-full border border-slate-950" style={{ backgroundColor: preset.accent }}></span>
                        </div>
                        <div className="text-left space-y-0.5">
                          <h4 className="text-[11px] font-extrabold text-white leading-none">{preset.name}</h4>
                          <span className="text-[8px] text-slate-500 font-medium max-w-[200px] block truncate leading-none mt-0.5">{preset.description}</span>
                        </div>
                      </div>

                      {!isCustomMode && selectedPreset === preset.id && (
                        <Check className="text-red-500" size={14} style={{ color: preset.primary }} />
                      )}
                    </button>
                  ))}
                </div>

                {/* Custom Designer Controls */}
                <div className="border-t border-white/5 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-[9px] font-black uppercase text-slate-400">
                    <div className="flex items-center space-x-1.5">
                      <Sliders size={12} />
                      <span>Custom Lab</span>
                    </div>
                    {isCustomMode && <span className="text-amber-500 font-bold normal-case">Mode Palette Perso</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Primary Color Selector */}
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Primaire</label>
                      <div className="flex items-center space-x-2 bg-white/5 p-1.5 rounded-lg border border-white/5">
                        <input
                          type="color"
                          value={customPrimary}
                          onChange={(e) => {
                            setIsCustomMode(true);
                            setCustomPrimary(e.target.value);
                            applyCustomTheme(e.target.value, customAccent);
                          }}
                          className="w-5 h-5 rounded border-0 p-0 overflow-hidden cursor-pointer"
                        />
                        <span className="text-[9px] text-slate-300 font-mono font-bold">{customPrimary.toUpperCase()}</span>
                      </div>
                    </div>

                    {/* Accent Color Selector */}
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Secondaire</label>
                      <div className="flex items-center space-x-2 bg-white/5 p-1.5 rounded-lg border border-white/5">
                        <input
                          type="color"
                          value={customAccent}
                          onChange={(e) => {
                            setIsCustomMode(true);
                            setCustomAccent(e.target.value);
                            applyCustomTheme(customPrimary, e.target.value);
                          }}
                          className="w-5 h-5 rounded border-0 p-0 overflow-hidden cursor-pointer"
                        />
                        <span className="text-[9px] text-slate-300 font-mono font-bold">{customAccent.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-3.5 text-center">
                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider leading-none">
                    Tension de sortie unifiée • Mali Solar Solution
                  </span>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
