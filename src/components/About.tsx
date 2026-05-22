import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { BookOpen, Award, Sparkles, Code2, Database, ShieldCheck } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';

export default function About() {
  const { language } = useLanguage();

  const bios = {
    en: {
      tagline: "Bridging Interactive Visual Artistry with Backend Stability",
      p1: "I am a frontend developer who crafts beautiful, responsive interfaces using modern component libraries, deep animation principles, and glassmorphism styling structures. Yet, complex applications require cohesive architectures, which is why I am currently mastering backend software engineering.",
      p2: "My educational mission is to grasp standard databases, persistent states, visitor tracking, microservice design, and high-performance routing. This dual spectrum lets me build fluid client interfaces backed by scalable server layers.",
      milestone1: "Visual Polish",
      milestone1_desc: "Translating layouts to smooth pixel-perfect motion vectors.",
      milestone2: "System Architect",
      milestone2_desc: "Formulating safe data schemas and express API architectures."
    },
    uz: {
      tagline: "Interaktiv Visual San'atni Bekend Barqarorligi Bilan Bog'lash",
      p1: "Men zamonaviy komponentlar, chuqur animatsiya prinsiplari va glassmorfizm dizayni yordamida chiroyli, moslashuvchan interfeyslarni yaratuvchi frontend muhandisiman. Biroq, murakkab tizimlar ishonchli arxitekturani talab qiladi, shu sababli men hozirda bekend dasturlashni o'rganmoqdaman.",
      p2: "Mening asosiy maqsadim – ma'lumotlar bazasi, foydalanuvchilarni kuzatish, barqaror API va tezkor yo'naltirish tizimlarini mukammal o'rganishdir. Bu menga mustahkam server qatlamiga ega bo'lgan interaktiv interfeyslarni yaratish imkonini beradi.",
      milestone1: "Maftunkor UI",
      milestone1_desc: "Dizayn maketlarini silliq, pikselli mukammal harakatlarga aylantirish.",
      milestone2: "Tizim Me'mori",
      milestone2_desc: "Xavfsiz ma'lumotlar sxemalari va Express API tuzilmalarini shakllantirish."
    },
    ru: {
      tagline: "Объединение Интерактивного Искусства с Бэкенд Стабильностью",
      p1: "Я фронтенд-разработчик, который создает изящные интерактивные интерфейсы с плавной анимацией и визуальной легкостью глассморфизма. Тем не менее, продвинутые приложения нуждаются в надежном фундаменте, именно поэтому сейчас я углубленно изучаю бэкенд.",
      p2: "Моя образовательная миссия — освоить базы данных, защищенное хранение состояний, трекинг посетителей и проектирование высокопроизводительного серверного кода. Этот путь позволяет мне создавать монолитные fullstack-решения.",
      milestone1: "Визуальный блеск",
      milestone1_desc: "Превращение статичных макетов в адаптивную плавную интерактивную систему.",
      milestone2: "Архитектура ядра",
      milestone2_desc: "Разработка надежных схем баз данных и защищенного серверного API."
    }
  };

  const currentBio = bios[language] || bios.en;

  return (
    <section id="about" className="py-20 relative overflow-hidden px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header decoration block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Badge variant="primary" className="mb-2">
            01 . TRANSMISSION_BIO
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[var(--text-primary)] tracking-tight">
            Who is <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-secondary)]">NEXUS.DEV</span>?
          </h2>
          <p className="font-mono text-xs text-[var(--text-secondary)] tracking-widest uppercase">
            // METRIC ANALYSIS OF AN APPRENTICE ARCHITECT
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main textual biography element */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Card variant="glow" hoverEffect={false} className="h-full flex flex-col justify-between">
              <div className="space-y-6 text-left">
                <span className="font-mono text-xs text-[var(--color-accent)] uppercase tracking-widest flex items-center gap-2">
                  <Code2 size={16} /> CORE MISSION OBJECTIVE
                </span>
                
                <h3 className="text-2xl font-display font-bold text-[var(--text-primary)] leading-snug">
                  {currentBio.tagline}
                </h3>
                
                <p className="font-sans text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
                  {currentBio.p1}
                </p>

                <p className="font-sans text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
                  {currentBio.p2}
                </p>
              </div>

              {/* Status display footer */}
              <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between text-xs font-mono text-slate-500">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck size={14} /> CURRENT_LEVEL: STUDY_ACTIVE
                </span>
                <span>DB: MongoDB Sandbox Ready</span>
              </div>
            </Card>
          </div>

          {/* Right column: Progression Milestones and interactive indicators */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Frontend Expertise Status Glass Card */}
            <Card variant="glass" className="text-left space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Award size={14} /> MISSION_01: FRONTEND
                </span>
                <span className="font-mono text-xs bg-blue-500/10 text-blue-400 px-2.5 py-0.5 rounded-md border border-blue-500/20">95%</span>
              </div>
              <h4 className="text-xl font-display font-bold text-[var(--text-primary)]">{currentBio.milestone1}</h4>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{currentBio.milestone1_desc}</p>
              
              {/* Dynamic simulated loading bar */}
              <div className="h-1.5 w-full bg-slate-850/60 rounded-full overflow-hidden border border-white/5">
                <div className="h-full w-[95%] bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              </div>
            </Card>

            {/* Backend Expansion Status Glass Card */}
            <Card variant="glass" className="text-left space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Database size={14} /> MISSION_02: BACKEND
                </span>
                <span className="font-mono text-xs bg-indigo-500/10 text-indigo-400 px-2.5 py-0.5 rounded-md border border-indigo-500/20">45%</span>
              </div>
              <h4 className="text-xl font-display font-bold text-[var(--text-primary)]">{currentBio.milestone2}</h4>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{currentBio.milestone2_desc}</p>
              
              {/* Dynamic simulated loading bar */}
              <div className="h-1.5 w-full bg-slate-850/60 rounded-full overflow-hidden border border-white/5">
                <div className="h-full w-[45%] bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
              </div>
            </Card>

            {/* Future Stack Projection Summary card */}
            <div className="bg-gradient-to-r from-[var(--color-accent)]/10 to-[var(--color-accent-secondary)]/10 border border-white/15 rounded-2xl p-5 flex items-center gap-4 text-left">
              <div className="p-3 rounded-lg bg-white/5 text-[var(--color-accent)]">
                <BookOpen size={20} />
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)]">CURRENT FOCUS REPERTOIRE</span>
                <p className="font-display font-bold text-[var(--text-primary)] text-sm">MongoDB Sandbox, Express Routers, Authentication Protocols, Docker & Cloud Run.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
