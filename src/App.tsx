import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProviders } from './providers/AppProviders';
import { useLanguage } from './context/LanguageContext';
import { Cpu } from 'lucide-react';

// Live Custom Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import LiveCoding from './components/LiveCoding';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';

function MainMainframe() {
  const { t } = useLanguage();
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div id="mainframe-root" className="min-h-screen cosmic-grid relative flex flex-col justify-between selection:bg-[var(--color-accent)] selection:text-[var(--bg-primary)]">
      
      {/* Decorative ambient background glowing spheres */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-[var(--color-accent)]/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[350px] h-[350px] bg-[var(--color-accent-secondary)]/6 rounded-full blur-[100px] pointer-events-none" />

      {/* 1. Header Navigation System */}
      <Navbar 
        isAdminOpen={isAdminOpen} 
        onAdminToggle={() => setIsAdminOpen(!isAdminOpen)} 
      />

      {/* Main content wrapper */}
      <main className="w-full max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-12 overflow-x-hidden relative z-10 space-y-12">
        
        {/* Toggleable Decrypted Terminal Admin Deck */}
        <AnimatePresence>
          {isAdminOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -15 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <AdminPanel />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2. Hero cinematic panel */}
        <Hero />

        {/* 3. About vision block */}
        <About />

        {/* 4. Synapse skills metrics */}
        <Skills />

        {/* 5. Projects matrix catalog */}
        <Projects />

        {/* 6. Active typing workspace compile environment */}
        <LiveCoding />

        {/* 7. Contact portal connection */}
        <Contact />

      </main>

      {/* Absolute footer system bar */}
      <footer className="w-full max-w-6xl mx-auto border-t border-white/5 py-6 px-4 md:px-8 mt-12 flex flex-col md:flex-row items-center justify-between gap-4 relative z-20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[10px] text-[var(--text-secondary)] uppercase tracking-widest">
            {t('footer.rights')}
          </span>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono text-[var(--text-secondary)]">
          <span className="flex items-center gap-1"><Cpu size={12} className="text-[var(--color-accent)]" /> LATENCY: 8ms</span>
          <span>●</span>
          <span>PORT 3000 SECURED</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProviders>
      <MainMainframe />
    </AppProviders>
  );
}
