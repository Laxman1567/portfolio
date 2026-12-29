import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  AtSign,
  Briefcase,
  Check,
  Copy,
  Handshake,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { ComponentType, CSSProperties, FormEvent, useState } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { SocialLogo } from './Icons';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

const TOPICS: {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  color: string;
  glow: string;
}[] = [
  {
    id: 'project',
    label: 'Project Idea',
    icon: Sparkles,
    color: '#facc15',
    glow: 'rgba(250, 204, 21, 0.35)',
  },
  {
    id: 'hiring',
    label: 'Hiring / Role',
    icon: Briefcase,
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.35)',
  },
  {
    id: 'collab',
    label: 'Collaboration',
    icon: Handshake,
    color: '#f9a8d4',
    glow: 'rgba(249, 168, 212, 0.38)',
  },
  {
    id: 'hello',
    label: 'Quick Hello',
    icon: MessageSquare,
    color: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.35)',
  },
];

const MAX_MESSAGE_LEN = 500;

export function ContactFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicId, setTopicId] = useState<string>('project');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<ContactMessage | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const selectedTopic = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setError('Please enter your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const entry: ContactMessage = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      topic: selectedTopic.label,
      message: trimmedMsg,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('laxman-contact-messages') || '[]');
      localStorage.setItem('laxman-contact-messages', JSON.stringify([entry, ...existing]));
    } catch {
      // Ignore storage quota issues
    }

    setSubmitted(entry);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      <section id="connect" className="relative py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Socials & Direct Contact Column */}
            <motion.div
              initial={{ opacity: 0, x: -42 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-7"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-8 w-8 rounded-full border border-pink-400/50 bg-pink-400/10 text-pink-500 dark:text-pink-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <p className="text-sm font-semibold text-pink-600 dark:text-pink-300">Connect</p>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                  Let&apos;s build something memorable together.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-300">
                  Pick a topic on the right to send a note directly, or connect via social channels below.
                </p>
              </div>

              {/* Direct Email Copy Card */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-slate-200/90 dark:border-white/12 bg-white/55 dark:bg-white/[0.04] backdrop-blur-md">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-full border border-sky-400/45 text-sky-500 dark:text-sky-300 bg-transparent flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-zinc-400">Direct email</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300/80 dark:border-white/15 text-slate-700 dark:text-zinc-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Transparent Rounded Social Media Cards */}
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                  Social channels
                </p>
                <div className="space-y-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={
                        {
                          '--social-color': social.color,
                          '--social-glow': social.glow,
                          '--social-border': social.border,
                        } as CSSProperties
                      }
                      className="social-glow-btn group flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/45 dark:bg-white/[0.03] backdrop-blur-md text-slate-900 dark:text-white"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-10 w-10 rounded-full shrink-0 flex items-center justify-center bg-transparent border border-current/35 transition-transform duration-200 group-hover:scale-105"
                          style={{ color: social.color }}
                        >
                          <SocialLogo id={social.id} className="w-4.5 h-4.5" />
                        </span>
                        <p className="font-display text-sm font-semibold">{social.label}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Unique Interactive Message Composer */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div
                style={{
                  boxShadow: `0 26px 64px -26px ${selectedTopic.glow}`,
                }}
                className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-white/14 bg-white/65 dark:bg-[#171520]/65 backdrop-blur-2xl transition-shadow duration-300"
              >
                {/* Signature Multi-Hue Top Gradient Ribbon */}
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-gradient-to-r from-yellow-400 via-orange-400 via-pink-300 to-sky-400"
                  style={{
                    background: 'linear-gradient(90deg, #facc15, #fb923c, #f9a8d4, #38bdf8)',
                  }}
                />

                <div className="p-6 sm:p-8 md:p-9">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="receipt"
                        initial={{ opacity: 0, x: -24, scale: 0.97 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 24, scale: 0.97 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="py-6 space-y-6"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className="h-13 w-13 rounded-2xl flex items-center justify-center text-slate-950 shrink-0 shadow-lg"
                            style={{
                              background: 'linear-gradient(135deg, #facc15, #fb923c, #f9a8d4)',
                            }}
                          >
                            <Check className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                              Sent cleanly, {submitted.name}!
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                              {submitted.topic} · {submitted.createdAt}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/50 dark:bg-black/25 space-y-2">
                          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                            Saved note preview
                          </p>
                          <p className="text-sm leading-relaxed text-slate-700 dark:text-zinc-200">
                            {submitted.message}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-zinc-400 pt-2 border-t border-slate-200/70 dark:border-white/10">
                            Reply email: <span className="text-slate-900 dark:text-white">{submitted.email}</span>
                          </p>
                        </div>

                        <p className="text-xs text-slate-500 dark:text-zinc-400">
                          Saved locally in this browser preview. You can also write directly to{' '}
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="text-sky-600 dark:text-sky-300 hover:underline"
                          >
                            {PROFILE.email}
                          </a>
                          .
                        </p>

                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white hover:-translate-y-0.5 hover:border-pink-300 transition-all cursor-pointer"
                        >
                          Write another note
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="composer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        noValidate
                        className="space-y-6"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                              Send me a message
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                              Choose a topic and drop a quick note below.
                            </p>
                          </div>
                        </div>

                        {/* Interactive Topic Quick-Pick Selector */}
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-slate-600 dark:text-zinc-300">
                            What is this about?
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {TOPICS.map((topic) => {
                              const active = topicId === topic.id;
                              const TopicIcon = topic.icon;
                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  onClick={() => setTopicId(topic.id)}
                                  style={
                                    active
                                      ? {
                                          borderColor: topic.color,
                                          color: topic.color,
                                          boxShadow: `0 10px 22px -10px ${topic.glow}`,
                                        }
                                      : undefined
                                  }
                                  className={`group flex flex-col items-start gap-2 p-3 rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                                    active
                                      ? 'bg-white/75 dark:bg-white/[0.08]'
                                      : 'border-slate-200/80 dark:border-white/10 bg-white/35 dark:bg-white/[0.02] text-slate-600 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-white/25'
                                  }`}
                                >
                                  <TopicIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
                                  <span className="text-xs font-semibold leading-tight text-slate-900 dark:text-white">
                                    {topic.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Icon-Enhanced Minimal Glass Inputs */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          <label className="group block space-y-1.5">
                            <span className="text-xs font-medium text-slate-600 dark:text-zinc-300">
                              Your name
                            </span>
                            <div className="relative">
                              <User className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-orange-400" />
                              <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Aarav"
                                required
                                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm bg-white/75 dark:bg-black/25 border border-slate-300/80 dark:border-white/12 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all"
                              />
                            </div>
                          </label>

                          <label className="group block space-y-1.5">
                            <span className="text-xs font-medium text-slate-600 dark:text-zinc-300">
                              Email address
                            </span>
                            <div className="relative">
                              <AtSign className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-sky-400" />
                              <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm bg-white/75 dark:bg-black/25 border border-slate-300/80 dark:border-white/12 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 transition-all"
                              />
                            </div>
                          </label>
                        </div>

                        <label className="group block space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-600 dark:text-zinc-300">
                              Message
                            </span>
                            <span className="font-mono tabular-nums text-slate-400 dark:text-zinc-500">
                              {message.length}/{MAX_MESSAGE_LEN}
                            </span>
                          </div>
                          <textarea
                            rows={4}
                            maxLength={MAX_MESSAGE_LEN}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={`Tell me about your ${selectedTopic.label.toLowerCase()}...`}
                            required
                            className="w-full px-4 py-3.5 rounded-xl text-sm bg-white/75 dark:bg-black/25 border border-slate-300/80 dark:border-white/12 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-pink-300 focus:ring-2 focus:ring-pink-300/25 transition-all resize-y"
                          />
                        </label>

                        {error && (
                          <p role="alert" className="text-xs font-medium text-rose-500 dark:text-rose-300">
                            {error}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <span className="text-xs text-slate-500 dark:text-zinc-400">
                            Topic:{' '}
                            <strong
                              className="font-semibold"
                              style={{ color: selectedTopic.color }}
                            >
                              {selectedTopic.label}
                            </strong>
                          </span>

                          <motion.button
                            type="submit"
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                              background:
                                'linear-gradient(110deg, #facc15 0%, #fb923c 38%, #f9a8d4 72%, #38bdf8 100%)',
                              boxShadow: `0 14px 32px -10px ${selectedTopic.glow}`,
                            }}
                            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold text-slate-950 transition-shadow cursor-pointer"
                          >
                            Send Message
                            <Send className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="relative border-t border-slate-200/80 dark:border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-base font-bold text-slate-900 dark:text-white">
              {PROFILE.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
              © 2026 {PROFILE.name}. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                style={
                  {
                    '--social-color': social.color,
                    '--social-glow': social.glow,
                    '--social-border': social.border,
                  } as CSSProperties
                }
                className="social-glow-btn h-9 w-9 rounded-full bg-transparent border border-slate-300/80 dark:border-white/15 flex items-center justify-center text-slate-600 dark:text-zinc-300"
              >
                <SocialLogo id={social.id} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
