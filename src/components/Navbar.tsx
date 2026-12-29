import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Cpu,
  FolderKanban,
  Home,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { ComponentType, CSSProperties, useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
  onNavigate?: (sectionId: string) => void;
}

const NAV_META: Record<
  string,
  { icon: ComponentType<{ className?: string }>; color: string; glow: string }
> = {
  home: { icon: Home, color: '#facc15', glow: 'rgba(250, 204, 21, 0.45)' },
  about: { icon: User, color: '#fb923c', glow: 'rgba(251, 146, 60, 0.45)' },
  skills: { icon: Cpu, color: '#f9a8d4', glow: 'rgba(249, 168, 212, 0.48)' },
  experience: { icon: Briefcase, color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.45)' },
  projects: { icon: FolderKanban, color: '#facc15', glow: 'rgba(250, 204, 21, 0.45)' },
  connect: { icon: Mail, color: '#f9a8d4', glow: 'rgba(249, 168, 212, 0.48)' },
};

export function Navbar({ isDark, onToggleTheme, activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    onNavigate?.(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/65 dark:bg-[#121118]/70 backdrop-blur-xl border-b border-pink-300/25 dark:border-white/10 shadow-[0_10px_30px_-18px_rgba(249,168,212,0.35)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-base sm:text-lg md:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 text-slate-900 dark:text-white transition-all duration-200 hover:-translate-y-0.5 hover:drop-shadow-[0_4px_14px_rgba(251,146,60,0.5)]"
        >
          {PROFILE.name}
        </a>

        {/* Upper-Right Icon Logos (names appear smoothly on hover) + Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto shrink-0">
          <nav aria-label="Primary navigation" className="flex items-center gap-1.5 sm:gap-2.5">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              const meta = NAV_META[item.id] ?? NAV_META.home;
              const Icon = meta.icon;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-label={item.label}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  style={
                    {
                      '--nav-color': meta.color,
                      '--nav-glow': meta.glow,
                    } as CSSProperties
                  }
                  className={`group relative h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center border backdrop-blur-md transition-all duration-200 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    active
                      ? 'border-[var(--nav-color)] bg-white/55 dark:bg-white/10 text-[var(--nav-color)] shadow-[0_10px_22px_-6px_var(--nav-glow)]'
                      : 'border-slate-300/80 dark:border-white/15 bg-white/35 dark:bg-white/[0.04] text-slate-700 dark:text-zinc-200 hover:border-[var(--nav-color)] hover:text-[var(--nav-color)] hover:shadow-[0_10px_24px_-6px_var(--nav-glow)]'
                  }`}
                >
                  <Icon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] transition-transform duration-200 group-hover:scale-110" />

                  {/* Hover Label Tooltip */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide whitespace-nowrap text-slate-900 dark:text-white bg-white/95 dark:bg-[#1a1824]/95 border border-slate-200 dark:border-white/15 shadow-lg opacity-0 -translate-y-1 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
                    style={{ boxShadow: `0 8px 18px -8px ${meta.glow}` }}
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Subtle Divider */}
          <span
            aria-hidden="true"
            className="h-5 w-px bg-slate-300/70 dark:bg-white/15 mx-0.5 sm:mx-1"
          />

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="group relative h-9 w-9 sm:h-10 sm:w-10 rounded-full shrink-0 border border-slate-300/80 dark:border-white/15 bg-white/45 dark:bg-white/[0.05] backdrop-blur-md flex items-center justify-center text-slate-800 dark:text-yellow-300 transition-all duration-200 hover:-translate-y-1.5 hover:border-yellow-400/70 hover:shadow-[0_10px_24px_-6px_rgba(250,204,21,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <Sun className="w-[18px] h-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center text-sky-600"
                >
                  <Moon className="w-[18px] h-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}
