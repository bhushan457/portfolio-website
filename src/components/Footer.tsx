import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import type { NavItem } from './Navbar';

interface FooterProps {
  navItems: NavItem[];
}

export function Footer({ navItems }: FooterProps) {
  const { personal, socials } = portfolioConfig;

  return (
    <footer className="border-t border-slate-200/80 bg-white/70 py-10 dark:border-slate-800/80 dark:bg-navy-950/80">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {personal.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            M.Tech Computer Engineering (Software Engineering) @ VJTI Mumbai • B.E. Computer Engineering (2025)
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="focus-ring rounded text-xs font-medium text-slate-600 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.githubUrl ? (
            <a
              href={socials.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          {socials.linkedinUrl ? (
            <a
              href={socials.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-violet-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          {socials.email?.trim() ? (
            <a
              href={`mailto:${socials.email.trim()}`}
              aria-label="Send email"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          <a
            href="#hero"
            aria-label="Back to top"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
