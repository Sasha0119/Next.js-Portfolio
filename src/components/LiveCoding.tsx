import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Code, Cpu, ShieldAlert, Sparkles, Binary } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';

interface FileSnippet {
  title: string;
  icon: typeof Code;
  language: string;
  lines: string[];
}

export default function LiveCoding() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [currentLineIdx, setCurrentLineIdx] = useState<number>(0);

  const snippets: FileSnippet[] = [
    {
      title: 'server/models/Visitor.ts',
      icon: Code,
      language: 'TypeScript',
      lines: [
        'import mongoose, { Schema, Document } from "mongoose";',
        '',
        'export interface IVisitor extends Document {',
        '  ipAddress: string;',
        '  visitedAt: Date;',
        '  location: string;',
        '  likes: number;',
        '}',
        '',
        'const VisitorSchema: Schema = new Schema({',
        '  ipAddress: { type: String, required: true },',
        '  visitedAt: { type: Date, default: Date.now },',
        '  location: { type: String, default: "Galaxy Grid" },',
        '  likes: { type: Number, default: 0 }',
        '});',
        '',
        'export default mongoose.models.Visitor || ',
        '  mongoose.model<IVisitor>("Visitor", VisitorSchema);'
      ]
    },
    {
      title: 'src/components/Reactor.tsx',
      icon: Binary,
      language: 'TypeScript',
      lines: [
        'import { useState, useEffect } from "react";',
        'import { motion } from "motion/react";',
        '',
        'export function Reactor({ fuelLevel }: { fuelLevel: number }) {',
        '  const isOverheating = fuelLevel > 90;',
        '  ',
        '  return (',
        '    <motion.div ',
        '      animate={{ scale: isOverheating ? 1.05 : 1 }}',
        '      className="p-6 glass-panel rounded-xl text-center"',
        '    >',
        '      <span className="text-glow font-bold text-cyan-400">',
        '        REACTOR LEVEL: {fuelLevel}%',
        '      </span>',
        '    </motion.div>',
        '  );',
        '}'
      ]
    }
  ];

  // Animate line-by-line typing when tab switches
  useEffect(() => {
    setTypedLines([]);
    setCurrentLineIdx(0);
  }, [activeTab]);

  useEffect(() => {
    const currentSnippet = snippets[activeTab];
    if (!currentSnippet) return;

    if (currentLineIdx < currentSnippet.lines.length) {
      const timer = setTimeout(() => {
        setTypedLines((prev) => [...prev, currentSnippet.lines[currentLineIdx]]);
        setCurrentLineIdx((prev) => prev + 1);
      }, 250); // Speed of simulated typing
      return () => clearTimeout(timer);
    }
  }, [currentLineIdx, activeTab]);

  return (
    <section id="live-coding" className="py-20 relative overflow-hidden px-4">
      {/* Visual coordinates layer background */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5" />
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white/5" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Badge variant="glowing" className="mb-2">
            04 . COALITION_SANDBOX
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[var(--text-primary)] tracking-tight">
            Live Coding workspace
          </h2>
          <p className="font-mono text-xs text-[var(--text-secondary)] tracking-widest uppercase">
            // ACTIVE TYPING LOGS SIMULATING FRONTEND & BACKEND COUPLING
          </p>
        </div>

        {/* Layout: Sidebar selectors + terminal viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Card variant="glow" className="flex-1 flex flex-col justify-between text-left">
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--color-accent)]">
                    sandbox controller panel
                  </span>
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mt-1">
                    Synchronous Files compilation
                  </h3>
                </div>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  We bridge client-side reactive components with Mongoose models, showcasing full-stack alignment. Select a workspace file to simulate typing and compile matrices.
                </p>

                {/* Vertical Snippet Tabs */}
                <div className="space-y-2">
                  {snippets.map((snip, index) => {
                    const Icon = snip.icon;
                    return (
                      <button
                        key={snip.title}
                        onClick={() => setActiveTab(index)}
                        className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 ${
                          activeTab === index
                            ? 'bg-white/5 border-[var(--color-accent)]/30 text-[var(--color-accent)] shadow-md'
                            : 'bg-transparent border-transparent text-[var(--text-secondary)] hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <Icon size={16} />
                        <div className="truncate">
                          <p className="font-mono text-[10px] text-slate-500 uppercase">ACTIVE PROTOCOL</p>
                          <p className="font-sans font-semibold text-xs truncate">{snip.title}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status footer inside card */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500 mt-6Url">
                <span className="flex items-center gap-1.5"><Cpu size={12} className="text-[var(--color-accent)]" /> FPS: 60.0</span>
                <span>COMPILATION: UNIFIED PASS</span>
              </div>
            </Card>
          </div>

          {/* Core code Terminal screen */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="glass-panel border-white/10 rounded-2xl overflow-hidden shadow-2xl flex-1 flex flex-col justify-between">
              
              {/* Compiler Header */}
              <div className="bg-black/40 px-6 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs text-slate-400 font-semibold ml-2">
                    {snippets[activeTab]?.title || 'Compilation Sandbox'}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500">
                  <span>LANG: {snippets[activeTab]?.language}</span>
                  <span>|</span>
                  <span className="text-emerald-400">TYPING: RUNNING</span>
                </div>
              </div>

              {/* Terminal Code lines */}
              <div className="p-6 bg-[#04060d]/95 font-mono text-[11px] sm:text-xs text-left text-slate-350 min-h-[350px] overflow-y-auto space-y-1.5 flex-1 relative">
                
                {typedLines.map((line, idx) => (
                  <div key={idx} className="flex items-start gap-4 hover:bg-white/5 px-2 py-0.5 rounded transition-colors">
                    <span className="w-6 text-slate-600 shrink-0 text-right select-none">{idx + 1}</span>
                    <pre className="whitespace-pre-wrap text-emerald-300 font-medium">{line}</pre>
                  </div>
                ))}

                {/* Typing status check */}
                {typedLines.length === snippets[activeTab]?.lines.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 font-mono text-xs flex items-center gap-3"
                  >
                    <Sparkles size={16} className="animate-bounce" />
                    <span>✓ Sandbox payload compiled successfully offline. Ready for active telemetry integration.</span>
                  </motion.div>
                )}

                {/* Pulsing prompt cursor */}
                {typedLines.length < (snippets[activeTab]?.lines?.length || 0) && (
                  <div className="flex items-start gap-4 px-2">
                    <span className="w-6 text-slate-600 text-right select-none">{typedLines.length + 1}</span>
                    <motion.div
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-1.5 h-4 bg-[var(--color-accent)] shrink-0"
                    />
                  </div>
                )}
              </div>

              {/* Console operational panel footer */}
              <div className="bg-black/30 px-6 py-2 border-t border-white/5 flex flex-wrap items-center justify-between text-[10px] font-mono text-slate-500 gap-2">
                <span>COMPILED ENGINES: OK</span>
                <span className="flex items-center gap-1.5 text-blue-400"><ShieldAlert size={12} /> SAFE EXECUTION ENVIRONMENT</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
