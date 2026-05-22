import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { FolderGit2, Terminal, ExternalLink, Cpu, Database, Eye } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Badge from './ui/Badge';

type Category = 'all' | 'frontend' | 'backend' | 'fullstack';

export default function Projects() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filterButtons = [
    { id: 'all', label: 'ALL PROJECTS' },
    { id: 'frontend', label: 'FRONTEND VECTORS' },
    { id: 'backend', label: 'BACKEND REGISTRIES' },
    { id: 'fullstack', label: 'FULLSTACK CORES' },
  ];

  const projects_data = [
    {
      id: 'p1',
      category: 'fullstack',
      tags: ['Next.js', 'React 19', 'Tailwind CSS', 'Framer Motion', 'MongoDB'],
      githubUrl: 'https://github.com/nexus-dev/nexus-stack',
      liveUrl: '#',
      title: {
        en: 'Nexus Terminal space',
        uz: 'NEXUS Terminal Fazosi',
        ru: 'Пространство Нексус Терминал'
      },
      description: {
        en: 'Cinematic glassmorphic system built from scratch. Integrated with a simulated server tracking system and high-contrast ambient cyber glowing interfaces.',
        uz: 'Noldan boshlab qurilgan kinematik va shaffof tizim. Tizim server monitoringi va yuqori kontrastli kiber-yorug\'lik interfeyslari bilan to\'liq ta\'minlangan.',
        ru: 'Кинематографичная глассморфная система, созданная с нуля. Интегрирована с симуляцией серверного трекинга и неоновыми элементами управления.'
      },
      features: {
        en: ['Custom glassmorphism design parameters', 'Simulated visitor live statistics console', 'Multilingual controller engine', 'Framer micro-movement matrices'],
        uz: ['Glassmorfizm maxsus dizayn parametrlari', 'Simulyatsiya qilingan tashrif buyuruvchilar statistikasi', 'Ko\'p tilli til boshqaruvchisi', 'Framer mikrodvigatellar harakati'],
        ru: ['Индивидуальные настройки глассморфизма', 'Симуляция статистики посетителей в реальном времени', 'Улучшенный мультиязычный обработчик', 'Анимационные матрицы Framer']
      }
    },
    {
      id: 'p2',
      category: 'frontend',
      tags: ['React 18', 'Tailwind', 'R3F', 'Web Audio API'],
      githubUrl: 'https://github.com/nexus-dev/cosmic-synth',
      liveUrl: '#',
      title: {
        en: 'Cosmic Audio Synthesizer',
        uz: 'Kosmik Audio Sintezator',
        ru: 'Космический Синтезатор Звука'
      },
      description: {
        en: 'Interactive sound generator and galaxy visualizer utilizing particle states. Renders customizable celestial frequencies using pure client React state control.',
        uz: 'Zarralar holatidan foydalangan holda interaktiv tovush generatori va galaktika vizualizatori. Mijoz brauzerida ishlaydigan chastota sintezatori.',
        ru: 'Интерактивный звуковой генератор и визуализатор созвездий на основе частиц. Рендерит настраиваемые звуковые частоты.'
      },
      features: {
        en: ['Canvas interactive particle generator', 'Realtime synthesiser loop frequency', 'Audio nodes spectrum capture', 'Dynamic scale customization'],
        uz: ['Interaktiv koinot zarralari generatsiyasi', 'Haqiqiy vaqtdagi chastotalar sintezi', 'Audio spektrini aniqlash', 'Dinamik o\'lchamlarni sozlash'],
        ru: ['Генератор частиц на холсте', 'Синтез аудиочастот в реальном времени', 'Захват спектра аудиоданных', 'Динамическое масштабирование галактик']
      }
    },
    {
      id: 'p3',
      category: 'backend',
      tags: ['Node.js', 'Express', 'JWT Auth', 'MongooseSchemas', 'Docker'],
      githubUrl: 'https://github.com/nexus-dev/core-backend-registry',
      liveUrl: '#',
      title: {
        en: 'Core Gateway & Registry',
        uz: 'Yadro Gateway va Registratura',
        ru: 'Системный Шлюз и Реестр'
      },
      description: {
        en: 'A structured microservice gate for validating user identities and telemetry packages. Outlines database access levels and features sandbox testing protocols.',
        uz: 'Foydalanuvchilar identifikatsiyasi va telemetrik ma\'lumotlarni tasdiqlash uchun xizmat qiladigan gateway. Xavfsiz test tizimlariga ega.',
        ru: 'Структурированный микросервисный шлюз для валидации прав доступа и системной телеметрии. Тестирование баз данных в песочнице.'
      },
      features: {
        en: ['Secure JWT access tokens schema', 'Unified Docker registry files config', 'Mongoose aggregate statistics schemas', 'Telemetry stream validations'],
        uz: ['Xavfsiz JWT tokenlar sxemasi', 'Docker registratura sozlamalari fayllari', 'Mongoose statistika sxemalari va jamg\'armalari', 'Telemetriya oqimi tasdiqlash tizimi'],
        ru: ['Схема защищенных JWT токенов доступа', 'Общие конфигурации Docker-реестров', 'Агрегационные схемы Mongoose', 'Валидация потоков телеметрии']
      }
    }
  ];

  const filteredProjects = projects_data.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  );

  const activeProject = projects_data.find((p) => p.id === selectedProjectId);

  return (
    <section id="projects" className="py-20 relative overflow-hidden px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Badge variant="outline" className="mb-2">
            03 . CORE_MISSIONS
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[var(--text-primary)] tracking-tight">
            Cinematic Projects Catalog
          </h2>
          <p className="font-mono text-xs text-[var(--text-secondary)] tracking-widest uppercase">
            // FILTER BY CORES AND EXPLORE FUNCTIONAL SPECTRUMS
          </p>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              onClick={() => setActiveCategory(btn.id as Category)}
              className={`px-4 py-2 text-[10px] font-mono rounded-xl border transition-all duration-300 ${
                activeCategory === btn.id
                  ? 'bg-[var(--color-accent-secondary)] text-white border-[var(--color-accent-secondary)]/30 font-bold shadow-lg'
                  : 'glass-panel text-[var(--text-secondary)] border-white/5 hover:text-[var(--text-primary)] hover:border-white/10'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p, idx) => (
            <Card
              key={p.id}
              delay={idx * 0.05}
              variant="glass"
              hoverEffect
            >
              <div className="text-left flex flex-col justify-between h-full min-h-[300px]">
                <div className="space-y-4">
                  
                  {/* Category + Icon Line */}
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="font-mono text-[9px] uppercase tracking-widest flex items-center gap-1.5">
                      {p.category === 'frontend' && <Cpu size={12} className="text-blue-400" />}
                      {p.category === 'backend' && <Database size={12} className="text-indigo-400" />}
                      {p.category === 'fullstack' && <FolderGit2 size={12} className="text-emerald-400" />}
                      {p.category} node
                    </span>
                    <span className="font-mono text-[9px]">MISSION_0{idx + 1}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)] tracking-tight">
                    {p.title[language] || p.title.en}
                  </h3>

                  <p className="font-sans text-[var(--text-secondary)] text-xs leading-relaxed min-h-[50px]">
                    {p.description[language] || p.description.en}
                  </p>

                  {/* Badges/Tags list */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono text-slate-400 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Card CTA Actions */}
                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/5">
                  <Button
                    variant="glow"
                    size="sm"
                    isMono
                    onClick={() => setSelectedProjectId(p.id)}
                    className="flex-1"
                  >
                    <Eye size={12} /> SCAN DEEP DETAILS
                  </Button>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-[var(--text-secondary)] hover:text-white transition-all flex items-center justify-center"
                    title="View Source on GitHub"
                  >
                    <Terminal size={14} />
                  </a>
                </div>

              </div>
            </Card>
          ))}
        </div>

        {/* Cinematic Details Backdrop Modal */}
        <AnimatePresence>
          {selectedProjectId && activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop mask overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProjectId(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-lg w-full glass-panel border border-white/15 rounded-2xl overflow-hidden shadow-2xl z-10 text-left"
              >
                {/* Modal Header */}
                <div className="bg-black/30 px-6 py-4 border-b border-white/5 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
                    SYSTEMS TELEMETRY ANALYSIS
                  </span>
                  <button
                    onClick={() => setSelectedProjectId(null)}
                    className="p-1 rounded bg-white/5 hover:bg-white/10 hover:text-white text-slate-400 text-xs font-mono border border-white/5 transition-all"
                  >
                    [ ESCAPE ]
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-6">
                  <div>
                    <span className="font-mono text-[10px] text-[var(--color-accent)] uppercase tracking-widest h-2.5">
                      {activeProject.category} category
                    </span>
                    <h2 className="font-display font-extrabold text-2xl text-[var(--text-primary)] tracking-tight mt-1">
                      {activeProject.title[language] || activeProject.title.en}
                    </h2>
                  </div>

                  <p className="font-sans text-[var(--text-secondary)] text-sm leading-relaxed">
                    {activeProject.description[language] || activeProject.description.en}
                  </p>

                  {/* Feature Breakdown logs */}
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block">
                      // OPERATIONAL FEATURES MATRIX
                    </span>
                    <div className="space-y-2 bg-[#05070f]/90 p-4 rounded-xl border border-white/5 font-mono text-[11px] text-slate-300">
                      {(activeProject.features[language] || activeProject.features.en).map((feat: string, index: number) => (
                        <div key={index} className="flex items-start gap-2">
                          <span className="text-emerald-400">✓</span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags list */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeProject.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-[9px] font-mono border border-[var(--color-accent)]/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Controls */}
                <div className="bg-black/20 px-6 py-4 border-t border-white/5 flex items-center justify-between gap-4">
                  <div className="font-mono text-[9px] text-slate-500 uppercase">
                    STATUS: VALIDATED PASS
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Button variant="secondary" size="sm">
                        Source Code
                      </Button>
                    </a>
                    <Button variant="glow" size="sm" isMono onClick={() => {
                      alert("Successfully established a secure link route to localized sandbox frame!");
                      setSelectedProjectId(null);
                    }}>
                      <ExternalLink size={12} className="mr-1" /> RUN REPLICA
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
