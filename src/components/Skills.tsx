import { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Layers, Cpu, Database, Award, Settings } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';

type Category = 'all' | 'frontend' | 'backend' | 'tools';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories = [
    { id: 'all', label: 'ALL FREQUENCIES', icon: Layers },
    { id: 'frontend', label: 'FRONTEND VECTORS', icon: Cpu },
    { id: 'backend', label: 'BACKEND ARCHITECTURE', icon: Database },
    { id: 'tools', label: 'OPERATION UTILITIES', icon: Settings },
  ];

  const skills_data = [
    // Frontend
    { name: 'React 18/19', category: 'frontend', level: 5, details: 'Dynamic hooks, custom rendering, ref stabilization' },
    { name: 'Next.js App Router', category: 'frontend', level: 5, details: 'Server Actions, streaming HTML, nested layout designs' },
    { name: 'TypeScript', category: 'frontend', level: 5, details: 'Type matrices, conditional generics, runtime assertions' },
    { name: 'Tailwind CSS', category: 'frontend', level: 5, details: 'Theming variables, responsive layouts, modular styles' },
    { name: 'Framer Motion', category: 'frontend', level: 4, details: 'Stagger anims, gesture tracking, layout morphs' },
    // Backend
    { name: 'Node.js & Express', category: 'backend', level: 3.5, details: 'RESTful API routers, route guards, stream handling' },
    { name: 'MongoDB & Mongoose', category: 'backend', level: 3, details: 'Document schemas, aggregate queries, secure indices' },
    { name: 'JWT & Security Protocols', category: 'backend', level: 3.5, details: 'Auth schemas, token rotation, request sanitization' },
    { name: 'RESTful API Engineering', category: 'backend', level: 4, details: 'Structured requests, rate limit controls, response status structures' },
    // Tools
    { name: 'Git & Command Line', category: 'tools', level: 4, details: 'Main branch workflows, merge strategies, advanced grep utility' },
    { name: 'Vercel Deployment', category: 'tools', level: 4.5, details: 'Serverless functions, cache controls, domain linking' },
    { name: 'containerization (Docker)', category: 'tools', level: 3, details: 'Dockerfile templates, local multi-environment testing' },
  ];

  const filteredSkills = skills_data.filter(
    (s) => activeCategory === 'all' || s.category === activeCategory
  );

  return (
    <section id="skills" className="py-20 bg-slate-1000/20 backdrop-blur-3xl relative overflow-hidden px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Badge variant="secondary" className="mb-2">
            02 . SYNAPSE_MATRICES
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[var(--text-primary)] tracking-tight">
            Technical Skill Inventory
          </h2>
          <p className="font-mono text-xs text-[var(--text-secondary)] tracking-widest uppercase">
            // INTERACTIVE CAPABILITY LEVEL AND METRIC REPORT
          </p>
        </div>

        {/* Categories Tab Selector buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as Category)}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-xl border transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[var(--color-accent)] text-[var(--bg-primary)] border-[var(--color-accent)]/30 font-bold shadow-[0_0_15px_var(--color-glow)]'
                    : 'glass-panel text-[var(--text-secondary)] border-white/5 hover:text-[var(--text-primary)] hover:border-white/10'
                }`}
              >
                <Icon size={14} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <Card
              key={skill.name}
              delay={index * 0.05}
              variant={skill.level >= 4.5 ? 'glow' : 'glass'}
              hoverEffect
            >
              <div className="text-left space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)] tracking-tight">
                    {skill.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < Math.floor(skill.level)
                            ? 'bg-[var(--color-accent)]'
                            : i < skill.level
                            ? 'bg-[var(--color-accent)]/50'
                            : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="font-mono text-[11px] text-[var(--text-secondary)]/90 leading-relaxed min-h-[34px]">
                  {skill.details}
                </p>

                {/* Micro operational level indicator */}
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-white/5">
                  <span className="uppercase">{skill.category} node</span>
                  <span>lvl_0{skill.level}/05</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
