import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, RefreshCw, MailOpen, Trash2, Cpu, Eye, BarChart2 } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Badge from './ui/Badge';

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export default function AdminPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [stats, setStats] = useState({ views: 124, likes: 38, messagesSent: 0 });
  const [refreshCycle, setRefreshCycle] = useState(0);

  useEffect(() => {
    // Read local storage state logs
    const existingMessagesCount = localStorage.getItem('nexus_contact_messages');
    let parsedMessages: Message[] = [];
    if (existingMessagesCount) {
      parsedMessages = JSON.parse(existingMessagesCount);
      setMessages(parsedMessages);
    }

    const existingStats = localStorage.getItem('nexus_stats');
    if (existingStats) {
      const parsedStats = JSON.parse(existingStats);
      setStats({
        views: parsedStats.views || 124,
        likes: parsedStats.likes || 38,
        messagesSent: parsedMessages.length
      });
    } else {
      // Setup base dummy configs
      const defaultStats = { views: 124, likes: 38, countryStats: {} };
      localStorage.setItem('nexus_stats', JSON.stringify(defaultStats));
      setStats({ views: 124, likes: 38, messagesSent: parsedMessages.length });
    }
  }, [refreshCycle]);

  const handleToggleRead = (id: string) => {
    const updated = messages.map((m) => {
      if (m.id === id) return { ...m, read: !m.read };
      return m;
    });
    setMessages(updated);
    localStorage.setItem('nexus_contact_messages', JSON.stringify(updated));
  };

  const handleDeleteMessage = (id: string) => {
    if (!confirm("Are you sure you wish to purge this message from server matrices?")) return;
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    localStorage.setItem('nexus_contact_messages', JSON.stringify(updated));
    setRefreshCycle((prev) => prev + 1);
  };

  const handleSimulateVisitor = () => {
    const nextStats = {
      views: stats.views + 12,
      likes: stats.likes + 3,
      countryStats: { "USA": 4, "Uzbekistan": 12, "Germany": 2 }
    };
    localStorage.setItem('nexus_stats', JSON.stringify(nextStats));
    setRefreshCycle((prev) => prev + 1);
  };

  return (
    <section className="py-12 bg-black/60 border border-red-500/15 rounded-3xl my-12 overflow-hidden px-4 relative max-w-5xl mx-auto">
      {/* Absolute warning indicators representing locked admin terminal */}
      <div className="absolute top-4 right-6 flex items-center gap-1.5 font-mono text-[9px] text-red-500 tracking-wider">
        <Shield size={10} className="animate-pulse" /> ADMIN METRIC CHANNEL SECURED
      </div>

      <div className="relative z-10 space-y-8">
        {/* Title */}
        <div className="text-left space-y-2">
          <Badge variant="glowing" className="bg-red-500/10 border-red-500/20 text-red-400">
            SYSTEM_ADMIN_MAIN_GATE
          </Badge>
          <h2 className="text-2xl font-display font-extrabold text-[var(--text-primary)] tracking-tight">
            Decrypted Core Command Desk
          </h2>
          <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
            // TELEMETRY METRICS DISCOVERED IN PERSISTENT SANDBOX STATE
          </p>
        </div>

        {/* Analytic Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* views */}
          <div className="bg-white/5 border border-white/5 p-4 rounded-xl text-left space-y-1.5">
            <span className="font-mono text-[10px] text-slate-500 uppercase flex items-center gap-1.5">
              <Eye size={12} className="text-cyan-400" /> TOTAL VISUAL ACTIONS
            </span>
            <div className="flex items-baseline justify-between">
              <span className="font-display font-extrabold text-2xl text-[var(--text-primary)]">{stats.views}</span>
              <span className="font-mono text-[10px] text-emerald-400 font-semibold">+18.2%</span>
            </div>
          </div>

          {/* likes */}
          <div className="bg-white/5 border border-white/5 p-4 rounded-xl text-left space-y-1.5">
            <span className="font-mono text-[10px] text-slate-500 uppercase flex items-center gap-1.5">
              <BarChart2 size={12} className="text-indigo-400" /> SIMULATED SYSTEM LIKES
            </span>
            <div className="flex items-baseline justify-between">
              <span className="font-display font-extrabold text-2xl text-[var(--text-primary)]">{stats.likes}</span>
              <span className="font-mono text-[10px] text-emerald-400 font-semibold">+5.4%</span>
            </div>
          </div>

          {/* Messages */}
          <div className="bg-white/5 border border-white/5 p-4 rounded-xl text-left space-y-1.5">
            <span className="font-mono text-[10px] text-slate-500 uppercase flex items-center gap-1.5">
              <Terminal size={12} className="text-emerald-400" /> ARCHIVED payloads
            </span>
            <div className="flex items-baseline justify-between">
              <span className="font-display font-extrabold text-2xl text-[var(--text-primary)]">{stats.messagesSent}</span>
              <span className="font-mono text-[10px] text-slate-400">MESSAGES</span>
            </div>
          </div>

        </div>

        {/* Inbox Section and Administration Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4 border-t border-white/5">
          
          {/* Admin Operations side-menu */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left justify-between">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm text-[var(--text-primary)] uppercase tracking-wider">
                System Commands
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Manually coordinate user statistics, trace client requests, or clear mock messages generated within this secure sandboxed context.
              </p>

              <div className="flex flex-col gap-2 pt-2">
                <Button variant="glow" size="sm" isMono onClick={handleSimulateVisitor} className="w-full">
                  <RefreshCw size={12} className="mr-1 inline-block animate-spin" /> Simulate visitor Event
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setRefreshCycle((prev) => prev + 1)} className="w-full">
                  Refresh telemetry logs
                </Button>
              </div>
            </div>

            <div className="mt-6 p-4 bg-red-500/5 border border-red-500/10 rounded-xl space-y-2">
              <span className="font-mono text-[10px] text-red-400 font-bold block">// PROTOCOL WARNING</span>
              <p className="text-[10px] text-slate-500 leading-normal">
                These telemetry packages are running using offline local structures. Clearing standard browser cache logs will wipe these collections.
              </p>
            </div>
          </div>

          {/* Messages List Inbox viewer */}
          <div className="lg:col-span-8 flex flex-col text-left space-y-4">
            <h3 className="font-display font-bold text-sm text-[var(--text-primary)] uppercase tracking-wider">
              Decrypted Inbox Content
            </h3>

            <div className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-3 min-h-[220px] max-h-[350px] overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {messages.length === 0 ? (
                  <div className="py-12 text-center text-slate-600 font-mono text-xs space-y-2">
                    <p>// NO COMMUNICATIONS TRANSMITTED YET</p>
                    <p className="text-[10px] text-slate-700">Submit a handshake in the contact section below to trace logs!</p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        msg.read
                          ? 'bg-white/2 border-white/5 opacity-60'
                          : 'bg-white/5 border-red-500/15 shadow-[0_0_10px_rgba(239,68,68,0.05)]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <div>
                          <span className="font-display text-xs font-bold text-[var(--text-primary)]">
                            {msg.name}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500 ml-2">
                            ({msg.email})
                          </span>
                        </div>
                        <span className="font-mono text-[9px] text-slate-500">
                          {new Date(msg.timestamp).toLocaleString()}
                        </span>
                      </div>

                      <p className="font-mono text-xs text-slate-350 leading-relaxed mb-4 whitespace-pre-wrap">
                        {msg.message}
                      </p>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleRead(msg.id)}
                          className={`px-2 py-1 rounded text-[10px] font-mono flex items-center gap-1.5 transition-all ${
                            msg.read
                              ? 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                              : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                          }`}
                        >
                          <MailOpen size={10} /> {msg.read ? 'Mark Unread' : 'Mark Read'}
                        </button>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="px-2 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-[10px] font-mono flex items-center gap-1.5 transition-all ml-auto"
                        >
                          <Trash2 size={10} /> Purge
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
