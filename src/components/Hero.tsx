import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Terminal, Cpu, Database, Play, ArrowRight, ShieldCheck } from 'lucide-react';
import Button from './ui/Button';
import InteractiveStage from './InteractiveStage';

export default function Hero() {
  const { t } = useLanguage();

  const terminalLines = [
    { type: 'input', text: 'npx create-nexus-stack --latest' },
    { type: 'system', text: 'Initializing portfolio mainframe...' },
    { type: 'system', text: '✓ Core: react-19 & next-router mounted' },
    { type: 'system', text: '✓ Theme Engine: active (Frosted Glass mode)' },
    { type: 'system', text: '✓ Learning State: frontend [95%] -> backend [45%]' },
    { type: 'input', text: 'npm run dev --optimize-cinematics' },
    { type: 'ready', text: '🚀 NEXUS CORE READY ON PORT 3000' }
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-4">
      {/* Absolute futuristic alignment grids */}
      <div className="absolute top-10 right-10 w-[300px] h-[300px] border border-dashed border-[var(--color-accent)]/8 rounded-full animate-spin [animation-duration:60s] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] border border-dashed border-[var(--color-accent-secondary)]/5 rounded-full animate-spin [animation-duration:90s] pointer-events-none" />
      
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left column: Core Typographic Call out */}
        <div className="lg:col-span-5 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] text-xs font-mono font-medium tracking-widest uppercase"
          >
            <ShieldCheck size={14} className="animate-pulse" />
            SECURE ACCESS GRANTED
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.05]">
              {t('hero.title')}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-secondary)] text-glow-secondary">
                {t('nav.projects')}
              </span>
            </h1>
            <p className="text-sm font-mono text-[var(--text-secondary)] tracking-widest uppercase">
              // {t('hero.subtitle')}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base text-[var(--text-secondary)] max-w-lg leading-relaxed font-sans"
          >
            {t('hero.tagline')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#projects">
              <Button variant="glow" size="lg" isMono>
                {t('hero.cta.projects')} <Play size={14} className="fill-current" />
              </Button>
            </a>
            <a href="#contact">
              <Button variant="secondary" size="lg">
                {t('hero.cta.contact')} <ArrowRight size={15} />
              </Button>
            </a>
          </motion.div>

          {/* Core Interactive Statistics indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5"
          >
            <div>
              <span className="font-display text-2xl md:text-3xl font-extrabold text-[var(--text-primary)]">95%</span>
              <p className="font-mono text-[10px] uppercase text-[var(--text-secondary)] tracking-wider mt-1">Frontend Proficiency</p>
            </div>
            <div>
              <span className="font-display text-2xl md:text-3xl font-extrabold text-[var(--text-primary)]">45%</span>
              <p className="font-mono text-[10px] uppercase text-[var(--text-secondary)] tracking-wider mt-1">Backend Exploration</p>
            </div>
            <div>
              <span className="font-display text-2xl md:text-3xl font-extrabold text-[var(--text-primary)]">12+</span>
              <p className="font-mono text-[10px] uppercase text-[var(--text-secondary)] tracking-wider mt-1">Missions Accomplished</p>
            </div>
          </motion.div>
        </div>

        {/* Central 3D Interactive Resonance Mesh */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 relative flex flex-col items-stretch w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-accent)]/8 to-[var(--color-accent-secondary)]/12 rounded-2xl blur-3xl -z-10" />
          <InteractiveStage />
        </motion.div>

        {/* Right column: Active Live Terminal Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-3 relative h-full flex flex-col justify-center"
        >
          <div className="glass-panel border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
            
            {/* Terminal Window Header Bar */}
            <div className="bg-black/40 px-4 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-[9px] text-[var(--text-secondary)] tracking-widest uppercase flex items-center gap-1">
                <Terminal size={10} className="text-[var(--color-accent)] animate-pulse" /> shell.log
              </span>
            </div>

            {/* Terminal Screen Body */}
            <div className="p-4 bg-[#04060d]/90 font-mono text-[11px] text-left space-y-2.5 min-h-[220px] max-h-[350px] overflow-y-auto">
              {terminalLines.map((line, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.12 }}
                  className="flex items-start gap-1"
                >
                  {line.type === 'input' && (
                    <span className="text-[var(--color-accent-secondary)] shrink-0">&gt;&nbsp;</span>
                  )}
                  {line.type === 'ready' && (
                    <span className="text-emerald-500 shrink-0">✓&nbsp;</span>
                  )}
                  <span className={`
                    leading-normal
                    ${line.type === 'input' ? 'text-slate-100 font-semibold' : ''}
                    ${line.type === 'system' ? 'text-slate-400' : ''}
                    ${line.type === 'ready' ? 'text-emerald-400 font-bold' : ''}
                  `}>
                    {line.text}
                  </span>
                </motion.div>
              ))}
              
              {/* Pulsing prompt indicator */}
              <motion.div
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="inline-block w-1.5 h-3 bg-[var(--color-accent)] ml-0.5"
              />
            </div>

            {/* Micro details panel at bottom of the console */}
            <div className="bg-black/30 px-3 py-2 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-slate-500 font-medium">
              <span className="flex items-center gap-1"><Cpu size={8} className="text-[var(--color-accent)]" /> CPU: 41°C</span>
              <span className="flex items-center gap-1"><Database size={8} /> MDB: OK</span>
            </div>
          </div>

          {/* Dynamic Floating Glass Badge */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 -bottom-2 glass-panel border-[var(--color-accent)]/20 p-2.5 rounded-xl shadow-lg flex items-center gap-2 max-w-[130px]"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <div className="text-left">
              <p className="font-mono text-[8px] text-slate-400 uppercase">TELEMETRY</p>
              <p className="font-display font-medium text-[10px] text-[var(--text-primary)] leading-tight">SYS_SECURED</p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
