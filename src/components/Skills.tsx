import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Cpu, Eye, EyeOff } from 'lucide-react';
import { CSSProperties, useMemo, useState } from 'react';
import { SKILL_CATEGORIES, SKILLS, SkillCategory } from '../data/portfolioData';
import { SkillLogo } from './Icons';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  const allVisibleRevealed =
    filteredSkills.length > 0 && filteredSkills.every((s) => revealedIds.has(s.id));

  const toggleSkill = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAllVisible = () => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleRevealed) {
        filteredSkills.forEach((s) => next.delete(s.id));
      } else {
        filteredSkills.forEach((s) => next.add(s.id));
      }
      return next;
    });
  };

  return (
    <section id="skills" className="relative pt-8 md:pt-10 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, x: -42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-full border border-pink-400/50 bg-pink-400/10 text-pink-500 dark:text-pink-300 flex items-center justify-center shrink-0">
                <Cpu className="w-4 h-4" />
              </span>
              <p className="text-sm font-semibold text-pink-600 dark:text-pink-300">
                Skills &amp; Technologies
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Click any skill card to reveal proficiency levels.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Filter by technical domain across frontend, backend, database, DevOps, and programming languages.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300/90 dark:border-white/15 bg-white/40 dark:bg-white/[0.04] backdrop-blur-md text-slate-800 dark:text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-500/60 hover:text-rose-600 dark:hover:text-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {allVisibleRevealed ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                Hide Levels
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                Reveal All Levels
              </>
            )}
          </button>
        </motion.div>

        {/* Clean Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-2 mb-10 pb-2"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-700 dark:text-zinc-300 border border-slate-200/90 dark:border-white/10 bg-white/45 dark:bg-white/[0.03] backdrop-blur-md hover:border-slate-400 dark:hover:border-white/25'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillTabIndicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    style={{
                      background: `linear-gradient(135deg, ${cat.color}, #ff7b00)`,
                      boxShadow: `0 10px 24px -8px ${cat.color}`,
                    }}
                    className="absolute inset-0 rounded-xl -z-10"
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Transparent Glowing Skill Cards Grid — Compact Sizing */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const isExpanded = revealedIds.has(skill.id);
              const categoryLabel =
                SKILL_CATEGORIES.find((c) => c.id === skill.category)?.label ?? skill.category;

              return (
                <motion.button
                  layout
                  key={skill.id}
                  type="button"
                  onClick={() => toggleSkill(skill.id)}
                  aria-expanded={isExpanded}
                  data-expanded={isExpanded}
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  style={
                    {
                      '--skill-color': skill.color,
                      '--skill-glow': skill.glow,
                      '--skill-border': skill.border,
                    } as CSSProperties
                  }
                  className="skill-glass group text-left w-full p-3.5 rounded-xl border border-slate-300/65 dark:border-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 cursor-pointer flex flex-col justify-between"
                >
                  {/* Top Row: Compact Rounded Transparent Tech Logo + Title + Chevron */}
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="h-9 w-9 rounded-full shrink-0 flex items-center justify-center bg-transparent border border-current/35 transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_0_16px_-4px_var(--skill-color)]"
                        style={{ color: skill.color }}
                      >
                        <SkillLogo id={skill.id} className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white truncate leading-tight">
                          {skill.name}
                        </h3>
                        <p className="text-[10.5px] text-slate-500 dark:text-zinc-400 truncate mt-0.5">
                          {categoryLabel === 'Programming Languages' ? 'Language' : categoryLabel}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-3.5 h-3.5 shrink-0 text-slate-400 dark:text-zinc-500 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : 'group-hover:text-slate-700 dark:group-hover:text-zinc-200'
                      }`}
                    />
                  </div>

                  {/* Click-to-Reveal Proficiency Section */}
                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-2.5 pt-2.5 border-t border-slate-200/80 dark:border-white/10 w-full space-y-2"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold truncate" style={{ color: skill.color }}>
                            {skill.tier}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Animated Glowing Progress Bar (transform scaleX only) */}
                        <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: skill.level / 100 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                              transformOrigin: 'left center',
                              background: `linear-gradient(90deg, ${skill.color}, #ff7b00)`,
                              boxShadow: `0 0 10px ${skill.color}`,
                            }}
                            className="h-full w-full rounded-full"
                          />
                        </div>

                        <p className="text-[11px] leading-snug text-slate-600 dark:text-zinc-400">
                          {skill.experience}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.p
                        key="hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-white/[0.06] text-[10px] font-medium text-slate-500 dark:text-zinc-500 group-hover:text-slate-700 dark:group-hover:text-zinc-300 transition-colors"
                      >
                        Click for level
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
