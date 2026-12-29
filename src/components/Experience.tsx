import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export function Experience() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE_ITEMS[0].id);

  return (
    <section id="experience" className="relative py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, x: -42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl mb-12"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-full border border-sky-400/50 bg-sky-400/10 text-sky-500 dark:text-sky-300 flex items-center justify-center shrink-0">
              <Briefcase className="w-4 h-4" />
            </span>
            <p className="text-sm font-semibold text-sky-600 dark:text-sky-300">Experience</p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Hands-on roles, engineering milestones, and learning journey.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
            Select any milestone below to inspect key outcomes and technologies used.
          </p>
        </motion.div>

        {/* Interactive Vertical Timeline */}
        <div className="relative">
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            style={{
              background: 'linear-gradient(to bottom, #ef233c, #ff7b00, #06b6d4, #8b5cf6)',
            }}
            className="hidden sm:block absolute left-[17px] top-3 bottom-3 w-px opacity-45"
          />

          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isOpen = expandedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -38 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative sm:pl-14"
                >
                  {/* Timeline glowing ring node */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex absolute left-0 top-6 h-[35px] w-[35px] rounded-full items-center justify-center bg-[#f3f4f6] dark:bg-[#14151a] border-2 transition-transform duration-300"
                    style={{
                      borderColor: item.accent,
                      boxShadow: isOpen ? `0 0 22px -2px ${item.accent}` : 'none',
                      transform: isOpen ? 'scale(1.1)' : 'scale(1)',
                    }}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                  </div>

                  {/* Interactive card */}
                  <div
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedId(isOpen ? '' : item.id);
                      }
                    }}
                    style={{
                      '--exp-accent': item.accent,
                    } as React.CSSProperties}
                    className={`group rounded-2xl border p-6 backdrop-blur-md transition-all duration-250 cursor-pointer hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                      isOpen
                        ? 'bg-white/80 dark:bg-white/[0.05] border-[var(--exp-accent)] shadow-[0_20px_42px_-20px_var(--exp-accent)]'
                        : 'bg-white/50 dark:bg-white/[0.025] border-slate-200/90 dark:border-white/10 hover:border-[var(--exp-accent)]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-zinc-400">
                          <span
                            className="font-mono font-semibold tabular-nums"
                            style={{ color: item.accent }}
                          >
                            {item.period}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-slate-600 dark:text-zinc-300">
                          {item.organization}
                        </p>
                      </div>

                      <div className="self-start h-8 w-8 rounded-full border border-slate-300/70 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-zinc-400 shrink-0 transition-colors group-hover:text-slate-900 dark:group-hover:text-white">
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {item.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-5 pt-5 border-t border-slate-200/80 dark:border-white/10 space-y-4"
                        >
                          <ul className="space-y-2.5 text-sm text-slate-700 dark:text-zinc-300">
                            {item.achievements.map((point, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                                  style={{ backgroundColor: item.accent }}
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500 dark:text-zinc-400">
                            {item.stack.map((tech, i) => (
                              <span key={tech} className="inline-flex items-center gap-3">
                                <span>{tech}</span>
                                {i < item.stack.length - 1 && (
                                  <span aria-hidden="true" className="opacity-40">
                                    /
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
