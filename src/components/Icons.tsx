interface IconProps {
  className?: string;
}

export function InstagramLogo({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function XLogo({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function LinkedInLogo({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function SocialLogo({ id, className }: { id: 'instagram' | 'x' | 'linkedin'; className?: string }) {
  switch (id) {
    case 'instagram':
      return <InstagramLogo className={className} />;
    case 'x':
      return <XLogo className={className} />;
    case 'linkedin':
      return <LinkedInLogo className={className} />;
  }
}

export function SkillLogo({ id, className = 'w-6 h-6' }: { id: string; className?: string }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 16.5V7.5L16.5 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5V12.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 7.5H8.5l.4 3.5h6.7l-.6 4.8L12 16.8l-3-.9-.2-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.2 7.5h7.8l-.6 3.5H9.5m5.8 0-.5 4.8-2.8.9-2.8-.9-.2-1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 14.5v-5l5 5v-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 8h7M4 12h5.5M4 16h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14 9l6 6M20 9l-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'graphql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="12,3.5 19.3,16.2 4.7,16.2" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="12" cy="3" r="1.4" fill="currentColor" />
          <circle cx="19.8" cy="7.5" r="1.4" fill="currentColor" />
          <circle cx="19.8" cy="16.5" r="1.4" fill="currentColor" />
          <circle cx="12" cy="21" r="1.4" fill="currentColor" />
          <circle cx="4.2" cy="16.5" r="1.4" fill="currentColor" />
          <circle cx="4.2" cy="7.5" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'restapi':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 5l-4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 6.2v11.6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5C12 2.5 17.5 8 17.5 13.5c0 3.7-2.6 6.2-5.5 7.5-2.9-1.3-5.5-3.8-5.5-7.5C6.5 8 12 2.5 12 2.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 7v15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="5.8" rx="7" ry="2.6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 5.8v6.2c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6V5.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 12v6.2c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6V12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4L3 8.5 12 13l9-4.5L12 4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M3 12.5L12 17l9-4.5M3 16.5L12 21l9-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="10" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1.4" />
          <rect x="7.8" y="10" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1.4" />
          <rect x="11.6" y="10" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1.4" />
          <rect x="7.8" y="6.3" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1.4" />
          <rect x="11.6" y="6.3" width="3" height="3" rx="0.4" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2.5 13.8h15.5c1.5 0 2.8-.6 3.5-1.8-.8-.5-1.9-.6-2.8-.2M3 13.8c.5 3.6 3.4 5.7 7.8 5.7 4.7 0 7.7-2.2 8.7-5.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,2.5 20,6.5 21.2,15 15.8,21 8.2,21 2.8,15 4,6.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 5.5v3.1M12 15.4v3.1M6.4 8.8l2.7 1.6M14.9 13.6l2.7 1.6M17.6 8.8l-2.7 1.6M9.1 13.6l-2.7 1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="6.5" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="6.5" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.5" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 8.2v7.6M17.5 11.2c0 3.2-4.5 2.4-11 4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'actions':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="10.2,8.4 16.2,12 10.2,15.6" fill="currentColor" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 9.5l3 2.5-3 2.5M12.5 14.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.2" stroke="currentColor" strokeWidth="1.6" />
          <text x="12" y="15.8" textAnchor="middle" fill="currentColor" fontSize="9.2" fontWeight="700" fontFamily="Outfit, sans-serif">
            TS
          </text>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.2" stroke="currentColor" strokeWidth="1.6" />
          <text x="12" y="15.8" textAnchor="middle" fill="currentColor" fontSize="9.2" fontWeight="700" fontFamily="Outfit, sans-serif">
            JS
          </text>
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.2c-3 0-3.2 1.3-3.2 2.8v2h6.4v1H6.5C4.5 9 3.5 10.6 3.5 12.6s1 3.6 3 3.6h2v-2.1c0-1.6 1.2-2.9 2.9-2.9h4.8c1.3 0 2.3-1 2.3-2.3V6c0-1.5-1.5-2.8-4.5-2.8h-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 20.8c3 0 3.2-1.3 3.2-2.8v-2H8.8v-1h8.7c2 0 3-1.6 3-3.6s-1-3.6-3-3.6h-2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="10.2" cy="6.1" r="0.8" fill="currentColor" />
          <circle cx="13.8" cy="17.9" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 11.5h10v4.2a4.3 4.3 0 0 1-4.3 4.3H9.8a4.3 4.3 0 0 1-4.3-4.3v-4.2z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15.5 12.5h1.8a2.2 2.2 0 0 1 0 4.4h-1.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 8.2c0-1.4 1.6-1.4 1.6-2.9M12.5 8.2c0-1.4 1.6-1.4 1.6-2.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,2.8 20,7.4 20,16.6 12,21.2 4,16.6 4,7.4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12.2 9.4a3.2 3.2 0 1 0 0 5.2M14.2 12h3M15.7 10.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'sql':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="currentColor" strokeWidth="1.6" />
          <text x="12" y="15.3" textAnchor="middle" fill="currentColor" fontSize="6" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            SQL
          </text>
        </svg>
      );
  }
}
