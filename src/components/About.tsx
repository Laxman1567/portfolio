import { motion } from 'framer-motion';
import { Code2, Layers, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PILLARS = [
  {
    title: 'Interactive Frontend',
    description: 'Accessible React & TypeScript interfaces with tactile spring transitions and responsive craft.',
    icon: Layers,
    color: '#ef233c',
    glow: 'rgba(239, 35, 60, 0.28)',
  },
  {
    title: 'Scalable Backend',
    description: 'Clean REST and GraphQL services in Node.js, Express, and Python designed for reliability.',
    icon: Code2,
    color: '#ff7b00',
    glow: 'rgba(255, 123, 0, 0.28)',
  },
];

export function About() {
  return (
    <section id="about" className="relative pt-14 md:pt-20 pb-6 md:pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: -42 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-full border border-orange-400/50 bg-orange-400/10 text-orange-500 dark:text-orange-300 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <p className="text-sm font-semibold text-orange-600 dark:text-orange-300">About Me</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Engineering products that feel sharp under the hood and alive on screen.
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-zinc-300">
              {PROFILE.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
              <span>Full-Stack Web</span>
              <span aria-hidden="true">·</span>
              <span>UI Motion Design</span>
              <span aria-hidden="true">·</span>
              <span>Open to Collaborations</span>
            </div>
          </motion.div>

          {/* 2-Card Engineering Pillars Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5 lg:mt-10">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: -34 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6 }}
                  style={{
                    '--pillar-color': pillar.color,
                    '--pillar-glow': pillar.glow,
                  } as React.CSSProperties}
                  className="group p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-md transition-all duration-200 hover:border-[var(--pillar-color)] hover:shadow-[0_18px_36px_-16px_var(--pillar-glow)]"
                >
                  <div
                    className="h-11 w-11 rounded-full border border-current/30 bg-white/40 dark:bg-white/[0.04] flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110"
                    style={{ color: pillar.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
