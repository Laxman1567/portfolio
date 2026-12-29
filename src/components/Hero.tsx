import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CSSProperties, useState } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { SocialLogo } from './Icons';

const MARQUEE_ITEMS = [
  'Full-Stack Engineering',
  'React & TypeScript',
  'Node.js & Express',
  'PostgreSQL & MongoDB',
  'Docker & DevOps',
  'Fluid Motion UI',
];

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative pt-28 md:pt-36 pb-10 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-zinc-400">
              <span className="text-rose-600 dark:text-amber-400 font-semibold">{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span>Based in {PROFILE.location}</span>
            </div>

            <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-slate-900 dark:text-white text-balance">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#ef233c] via-[#ff7b00] to-[#06b6d4] bg-clip-text text-transparent animate-gradient-text">
                {PROFILE.name}
              </span>
              .
            </h1>

            {/* Primary CTA + Secondary Action */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#ef233c] via-[#ff5500] to-[#ff7b00] shadow-[0_14px_30px_-10px_rgba(239,35,60,0.65)] hover:shadow-[0_20px_38px_-10px_rgba(255,107,26,0.75)] transition-shadow whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4" />
              </motion.button>

              <button
                type="button"
                onClick={() => scrollTo('connect')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-800 dark:text-zinc-100 border border-slate-300 dark:border-white/15 bg-white/50 dark:bg-white/5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/60 hover:text-cyan-600 dark:hover:text-cyan-300 hover:shadow-[0_12px_24px_-10px_rgba(6,182,212,0.45)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Let&apos;s Connect
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Transparent Rounded Social Media Logos */}
            <div className="pt-4 flex flex-wrap items-center gap-3.5">
              <span className="text-xs font-medium text-slate-500 dark:text-zinc-400 mr-1">
                Find me on
              </span>
              {SOCIAL_LINKS.map((social, idx) => (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + idx * 0.08, duration: 0.4 }}
                  style={
                    {
                      '--social-color': social.color,
                      '--social-glow': social.glow,
                      '--social-border': social.border,
                    } as CSSProperties
                  }
                  className="social-glow-btn h-11 w-11 rounded-full bg-white/35 dark:bg-white/[0.04] backdrop-blur-md border border-slate-300/80 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <SocialLogo id={social.id} className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Avatar Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] lg:w-[390px] lg:h-[390px]">
              {/* Soft outer ambient glow synced to avatar palette */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#ef233c]/35 via-[#ff7b00]/28 to-[#06b6d4]/30 blur-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Rotating multi-hue gradient rim */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,#ef233c,#ff7b00,#eab308,#06b6d4,#8b5cf6,#ef233c)] animate-spin-slow opacity-90 group-hover:opacity-100"
              />

              {/* Inner dark bezel framing the anime avatar */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative w-full h-full rounded-full overflow-hidden border-[5px] border-[#f3f4f6] dark:border-[#14151a] bg-[#181014] shadow-[0_24px_60px_-15px_rgba(239,35,60,0.45)]"
              >
                {!imgError ? (
                  <img
                    src={PROFILE.avatar}
                    alt={`${PROFILE.name} profile avatar`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2a1218] to-[#0e1522] text-white">
                    <span className="font-display text-5xl font-extrabold tracking-tight">LK</span>
                    <span className="text-xs text-zinc-400 mt-1">{PROFILE.name}</span>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-16 py-4 border-y border-slate-200/80 dark:border-white/8 bg-white/40 dark:bg-white/[0.02] backdrop-blur-sm overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((phrase, idx) => (
            <div key={`${phrase}-${idx}`} className="flex items-center shrink-0">
              <span className="px-7 font-display text-sm sm:text-base font-medium tracking-wide text-slate-500 dark:text-zinc-400 whitespace-nowrap">
                {phrase}
              </span>
              <span className="text-rose-500/70 dark:text-amber-400/70 text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
