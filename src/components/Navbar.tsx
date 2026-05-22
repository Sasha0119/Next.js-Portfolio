import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Globe, Palette, Terminal, Cpu } from 'lucide-react';

interface NavbarProps {
  onAdminToggle: () => void;
  isAdminOpen: boolean;
}

export default function Navbar({ onAdminToggle, isAdminOpen }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'hero', label: t('nav.home'), href: '#hero' },
    { id: 'about', label: t('nav.about'), href: '#about' },
    { id: 'skills', label: t('nav.skills'), href: '#skills' },
    { id: 'projects', label: t('nav.projects'), href: '#projects' },
    { id: 'contact', label: t('nav.contact'), href: '#contact' },
  ];

  const themes: { id: typeof theme; label: string }[] = [
    { id: 'cyber', label: 'CYBER' },
    { id: 'dark', label: 'DARK' },
    { id: 'light', label: 'LIGHT' }
  ];

  const languages: { id: typeof language; label: string }[] = [
    { id: 'en', label: 'EN' },
    { id: 'uz', label: 'UZ' },
    { id: 'ru', label: 'RU' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-8">
      <div className="max-w-6xl mx-auto glass-panel border-white/10 rounded-2xl px-4 py-3 md:px-6 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.15)] backdrop-blur-md">
        
        {/* Logo / Calling Sign */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 flex items-center justify-center text-[var(--color-accent)] shadow-[0_0_15px_var(--border-glow)] transition-all duration-300 group-hover:scale-105">
            <Cpu size={18} />
          </div>
          <span className="text-sm font-display font-bold tracking-widest text-[var(--text-primary)] uppercase">
            NEXUS<span className="text-[var(--color-accent)]">.DEV</span>
          </span>
        </a>

        {/* Desktop Anchor Actions */}
        <div className="hidden md:flex items-center gap-6">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="font-display font-medium text-xs tracking-wider uppercase text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Global Control Switches */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Language Selector */}
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/20 border border-white/5">
            <Globe className="text-[var(--text-secondary)] ml-1.5" size={13} />
            {languages.map((l) => (
              <button
                key={l.id}
                onClick={() => setLanguage(l.id)}
                className={`px-2 py-0.5 text-[10px] font-mono rounded-md transition-all ${
                  language === l.id
                    ? 'bg-[var(--color-accent)] text-[var(--bg-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Theme Selector */}
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/20 border border-white/5">
            <Palette className="text-[var(--text-secondary)] ml-1.5" size={13} />
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`px-2 py-0.5 text-[10px] font-mono rounded-md transition-all ${
                  theme === t.id
                    ? 'bg-[var(--color-accent-secondary)] text-white font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Dev Terminal Button */}
          <button
            onClick={onAdminToggle}
            className={`p-1.5 rounded-lg border flex items-center justify-center transition-all ${
              isAdminOpen 
                ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10'
            }`}
            title="Toggle Secure Command Line"
          >
            <Terminal size={15} />
          </button>
        </div>

        {/* Mobile controls & toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onAdminToggle}
            className="p-1.5 rounded-lg bg-black/20 border border-white/5 text-[var(--color-accent)] hover:bg-black/40"
          >
            <Terminal size={14} />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-black/20 border border-white/5 text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full mt-2 glass-panel border-white/10 rounded-2xl p-4 shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
          >
            <div className="flex flex-col gap-3 mb-4">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display font-medium text-xs tracking-wider uppercase text-[var(--text-secondary)] hover:text-[var(--color-accent)] py-1.5 px-2 hover:bg-white/5 rounded-lg transition-all"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="border-t border-white/5 pt-3 flex flex-col gap-3">
              {/* Language switcher */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-[var(--text-secondary)]">Language</span>
                <div className="flex items-center gap-1">
                  {languages.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setLanguage(l.id)}
                      className={`px-3 py-1 text-[10px] font-mono rounded-md transition-all ${
                        language === l.id
                          ? 'bg-[var(--color-accent)] text-[var(--bg-primary)] font-bold'
                          : 'text-[var(--text-secondary)] bg-black/20'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme switcher */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-[var(--text-secondary)]">Interface</span>
                <div className="flex items-center gap-1">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`px-2.5 py-1 text-[10px] font-mono rounded-md transition-all ${
                        theme === t.id
                          ? 'bg-[var(--color-accent-secondary)] text-white font-bold'
                          : 'text-[var(--text-secondary)] bg-black/20'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
