import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderKanban,
  X,
} from 'lucide-react';
import { CSSProperties, useEffect, useMemo, useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Set<string>>(() => new Set());

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  // Keyboard handling for lightbox
  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
        if (idx !== -1) {
          setSelectedProject(filteredProjects[(idx + 1) % filteredProjects.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
        if (idx !== -1) {
          setSelectedProject(
            filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedProject, filteredProjects]);

  const navigateModal = (direction: 1 | -1) => {
    if (!selectedProject || filteredProjects.length < 2) return;
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  return (
    <section id="projects" className="relative py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Filter Controls */}
        <motion.div
          initial={{ opacity: 0, x: -42 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-full border border-yellow-400/55 bg-yellow-400/10 text-yellow-600 dark:text-yellow-300 flex items-center justify-center shrink-0">
                <FolderKanban className="w-4 h-4" />
              </span>
              <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-300">
                Selected Projects
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Interactive builds with live previews and clean architecture.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
              Filter projects by focus area or click any card to explore details, architecture highlights, and links.
            </p>
          </div>

          {/* Smooth Sliding Project Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] backdrop-blur-md self-start lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectTabIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      style={{
                        background: `linear-gradient(135deg, ${cat.color}, #ff7b00)`,
                        boxShadow: `0 8px 20px -6px ${cat.color}`,
                      }}
                      className="absolute inset-0 rounded-xl -z-10"
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isBroken = brokenImages.has(project.id);
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, x: -42, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 32, scale: 0.96 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={
                    {
                      '--proj-accent': project.accent,
                      '--proj-glow': project.glow,
                      '--proj-border': project.border,
                    } as CSSProperties
                  }
                  className="project-card group rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-white/70 dark:bg-[#141013]/80 backdrop-blur-md flex flex-col"
                >
                  {/* Visual Preview */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-500"
                  >
                    {!isBroken ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => new Set(prev).add(project.id))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-107"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white"
                        style={{
                          background: `linear-gradient(135deg, #181014 0%, ${project.accent}55 100%)`,
                        }}
                      >
                        <Code2 className="w-10 h-10 mb-2 opacity-90" />
                        <span className="font-display text-lg font-bold">{project.title}</span>
                      </div>
                    )}

                    {/* Subtle dark scrim for hover prompt */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                      <span className="font-medium">{project.kicker}</span>
                      <span className="font-mono tabular-nums opacity-85">{project.year}</span>
                    </div>
                  </button>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left cursor-pointer focus-visible:outline-none"
                      >
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-[var(--proj-accent)] transition-colors">
                          {project.title}
                        </h3>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Open ${project.title} details`}
                        className="h-8 w-8 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-zinc-400 shrink-0 transition-all duration-200 group-hover:border-[var(--proj-accent)] group-hover:text-[var(--proj-accent)] cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Clean Tech Stack Badges */}
                    <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border border-slate-200/90 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] text-slate-700 dark:text-zinc-300 whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Action Links */}
                    <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-slate-200/75 dark:border-white/8">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:opacity-80"
                        style={{ color: project.accent }}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        Source Code
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Case-Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden border border-white/15 bg-white dark:bg-[#130f12] shadow-2xl my-auto max-h-[90vh] flex flex-col"
            >
              {/* Modal Image Header */}
              <div className="relative aspect-[16/9] max-h-[340px] w-full bg-slate-950 shrink-0 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} showcase`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="absolute top-4 right-4 h-10 w-10 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="flex items-center gap-2 text-xs text-white/80 mb-1">
                    <span style={{ color: selectedProject.accent }} className="font-semibold">
                      {selectedProject.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.kicker}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{selectedProject.year}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-300">
                  {selectedProject.overview}
                </p>

                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-300">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: selectedProject.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium border border-slate-200 dark:border-white/12 bg-slate-100/80 dark:bg-white/[0.05] text-slate-800 dark:text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Action Bar */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                      style={{
                        background: `linear-gradient(135deg, ${selectedProject.accent}, #ef233c)`,
                      }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open Live Demo
                    </a>
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-white/15 text-slate-800 dark:text-zinc-100 hover:border-slate-500 dark:hover:border-white/30 transition-all"
                    >
                      <Code2 className="w-4 h-4" />
                      View Source
                    </a>
                  </div>

                  {filteredProjects.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigateModal(-1)}
                        aria-label="Previous project"
                        className="h-9 w-9 rounded-full border border-slate-300 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-zinc-300 hover:border-rose-500 hover:text-rose-500 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateModal(1)}
                        aria-label="Next project"
                        className="h-9 w-9 rounded-full border border-slate-300 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-zinc-300 hover:border-rose-500 hover:text-rose-500 transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
