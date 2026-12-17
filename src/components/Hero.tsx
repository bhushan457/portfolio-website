import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { resolvePublicAsset } from '../utils/assetPath';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const { personal, socials, heroHighlights, resume } = portfolioConfig;
  const resumeHref = resolvePublicAsset(resume.pdfPath);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Primary Hero Bento Tile */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="bento-card relative flex flex-col justify-between overflow-hidden p-7 sm:p-10 lg:col-span-8"
          >
            {/* Subtle ambient glow inside hero bento card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-400/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/15"
            />

            <div className="relative">
              <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{personal.badgeText}</span>
              </div>

              <h1
                id="hero-heading"
                className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
              >
                {personal.name}
                <span className="mt-2 block text-2xl font-bold sm:text-3xl">
                  <span className="gradient-text">{personal.headline}</span>
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                {personal.subheadline}
              </p>

              {/* Target roles for technical recruiters */}
              <div className="mt-6">
                <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" aria-hidden="true" />
                  Target Engineering Roles
                </p>
                <div className="flex flex-wrap gap-2">
                  {personal.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-slate-200 bg-slate-100/90 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-navy-800/80 dark:text-slate-200"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="relative mt-8 flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#projects"
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>

              <a
                href={resumeHref}
                download={resume.fileName}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-violet-500/50 hover:text-violet-700 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <a
                href="#contact"
                className="focus-ring inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>
          </motion.div>

          {/* Right Bento Column: Snapshot + Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-4 lg:col-span-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {heroHighlights.map((item, idx) => (
                <div
                  key={item.label}
                  className="bento-card-interactive flex flex-col justify-between p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        idx % 2 === 0
                          ? 'bg-cyan-500 dark:bg-cyan-400'
                          : 'bg-violet-500 dark:bg-violet-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Profile Links / Location Bento Tile */}
            <div className="bento-card flex flex-col gap-3 p-5">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                <span>{socials.location}</span>
              </div>

              {(socials.githubUrl || socials.linkedinUrl) && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {socials.githubUrl ? (
                    <a
                      href={socials.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/40 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>
                  ) : null}

                  {socials.linkedinUrl ? (
                    <a
                      href={socials.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-violet-500/40 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
