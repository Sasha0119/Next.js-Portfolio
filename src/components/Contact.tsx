import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Send, Terminal, ShieldCheck, Mail, User, MessageSquare, Sparkles } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import Badge from './ui/Badge';

export default function Contact() {
  const { language } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isSent, setIsSent] = useState(false);

  const loc = {
    en: {
      tag: "05 . CONTACT_INTERFACE",
      title: "Establish Connection",
      sub: "SECURE PORTAL TO ROUTE MESSAGES TO CORE ARCHITECT",
      name: "Your Designation (Name)",
      email: "Communications Frequency (Email)",
      msg: "Transmission Content (Message)",
      placeName: "e.g., Commander Shepard",
      placeEmail: "frequency@alliance.org",
      placeMsg: "Incorporate system metrics validation or telemetry designs...",
      btn: "Transmit Payload",
      sending: "Initiating Connection Handshake...",
      success: "Transmission complete. Core frequencies secured."
    },
    uz: {
      tag: "05 . ALOQA_TIZIMI",
      title: "Aloqa O'rnatish",
      sub: "XABARLARNI BOSH ARXITEKTORGA YO'NALTIRISH PORTALI",
      name: "Sizning Ismingiz (Nomi)",
      email: "Aloqa Chastotasi (Elektron pochta)",
      msg: "Uzatmalar Matni (Xabar)",
      placeName: "Masalan: Alisher Navoiy",
      placeEmail: "chastota@tizim.uz",
      placeMsg: "Bizga yangi loyiha yoki tizim telemetriyasini yuboring...",
      btn: "Payloadni Uzatish",
      sending: "Aloqa Protokoli Ishga Tushmoqda...",
      success: "Uzatish yakunlandi. Aloqa muvaffaqiyatli saqlandi."
    },
    ru: {
      tag: "05 . ИНТЕРФЕЙС_СВЯЗИ",
      title: "Установить Связь",
      sub: "ЗАЩИЩЕННЫЙ ПОРТАЛ ДЛЯ ПЕРЕДАЧИ ДАННЫХ АРХИТЕКТОРУ",
      name: "Ваше Имя (Позывной)",
      email: "Частота связи (Эл. почта)",
      msg: "Передаваемые Данные (Сообщение)",
      placeName: "Например: Капитан Соло",
      placeEmail: "frequency@galact.ru",
      placeMsg: "Введите детали вашего системного запроса или проекта...",
      btn: "Передать Пакет Данных",
      sending: "Установка защищенного соединения...",
      success: "Передача завершена. Все частоты зафиксированы."
    }
  };

  const text = loc[language] || loc.en;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("All fields are required to secure telemetry routing!");
      return;
    }

    setIsSending(true);
    setProgress(15);

    // Simulate connection handshake progress stages
    const pTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(pTimer);
          return 100;
        }
        return prev + 15;
      });
    }, 300);

    setTimeout(() => {
      // Save Message to localStorage (Simulating persistent MongoDB Collection offline)
      const existing = localStorage.getItem('nexus_contact_messages');
      const messages = existing ? JSON.parse(existing) : [];
      
      const newMessage = {
        id: 'msg_' + Date.now(),
        name: form.name,
        email: form.email,
        message: form.message,
        timestamp: new Date().toISOString(),
        read: false
      };

      messages.unshift(newMessage);
      localStorage.setItem('nexus_contact_messages', JSON.stringify(messages));

      // Trigger visitor views / stat incrementers to simulate active visitor database
      const existingStats = localStorage.getItem('nexus_stats');
      const stats = existingStats ? JSON.parse(existingStats) : { views: 42, likes: 7, countryStats: {} };
      stats.views += 1;
      localStorage.setItem('nexus_stats', JSON.stringify(stats));

      setIsSending(false);
      setIsSent(true);
      setForm({ name: '', email: '', message: '' });

      // Reset success status message after brief period
      setTimeout(() => {
        setIsSent(false);
        setProgress(0);
      }, 5000);
    }, 2400);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden px-4">
      {/* Decorative coordinate ring highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent-secondary)]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <Badge variant="primary" className="mb-2">
            {text.tag}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[var(--text-primary)] tracking-tight">
            {text.title}
          </h2>
          <p className="font-mono text-xs text-[var(--text-secondary)] tracking-widest uppercase">
            // {text.sub}
          </p>
        </div>

        {/* Floating card containing interactive form */}
        <div className="max-w-2xl mx-auto">
          <Card variant="glow" hoverEffect={false}>
            
            <AnimatePresence mode="wait">
              {!isSent ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                >
                  
                  {/* Row: Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <User size={12} className="text-[var(--color-accent)]" /> {text.name}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder={text.placeName}
                          className="w-full bg-[#030611]/85 border border-white/10 rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] font-sans focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] bg-white/5 transition-all"
                        />
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Mail size={12} className="text-[var(--color-accent)]" /> {text.email}
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder={text.placeEmail}
                          className="w-full bg-[#030611]/85 border border-white/10 rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] font-sans focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] bg-white/5 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <MessageSquare size={12} className="text-[var(--color-accent-secondary)]" /> {text.msg}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={text.placeMsg}
                      className="w-full bg-[#030611]/85 border border-white/10 rounded-xl p-4 text-sm text-[var(--text-primary)] font-sans focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] bg-white/5 resize-none transition-all"
                    />
                  </div>

                  {/* Operational warnings and Button action */}
                  <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Terminal size={12} className="text-yellow-500 animate-pulse" /> SATELLITE FREQUENCY ACTIVE
                    </span>

                    <Button
                      variant="glow"
                      size="lg"
                      isMono
                      type="submit"
                      disabled={isSending}
                      className="w-full sm:w-auto min-w-[180px]"
                    >
                      {isSending ? text.sending : <><Send size={14} className="mr-1.5" /> {text.btn}</>}
                    </Button>
                  </div>

                  {/* Handshake progression bar */}
                  {isSending && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-1.5 pt-2"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span>TRANSMISSION HANDSHAKE GAUGE</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          className="h-full bg-linear-to-r from-blue-500 to-indigo-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </motion.div>
                  )}

                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mx-auto rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <ShieldCheck size={24} />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[var(--text-primary)] uppercase tracking-wide">
                    Connection Confirmed
                  </h3>
                  <p className="max-w-md mx-auto text-xs text-[var(--text-secondary)] leading-relaxed">
                    {text.success}
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => setIsSent(false)}>
                    Submit New Payload
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

          </Card>
        </div>

      </div>
    </section>
  );
}
