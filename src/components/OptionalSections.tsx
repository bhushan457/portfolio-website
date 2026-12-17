import { Award, BookMarked, Briefcase, ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  if (portfolioConfig.experience.length === 0) {
    return null;
  }

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Career"
          title="Experience"
          description="Industry internships, engineering roles, and applied software delivery."
        />

        <div className="grid gap-5">
          {portfolioConfig.experience.map((item) => (
            <article key={item.id} className="bento-card p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                    <Briefcase className="h-4 w-4 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                    {item.organization} • {item.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {item.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.summary}
              </p>

              {item.highlights.length > 0 ? (
                <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {item.techStack.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-xs dark:border-slate-700 dark:bg-navy-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResearchSection() {
  if (portfolioConfig.research.length === 0) {
    return null;
  }

  return (
    <section id="research" aria-labelledby="research-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="research-heading"
          eyebrow="Publications"
          title="Research & Technical Writing"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioConfig.research.map((paper) => (
            <article key={paper.id} className="bento-card p-6">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-semibold text-violet-600 dark:text-violet-300">
                  <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                  {paper.venue}
                </span>
                <span className="font-mono">{paper.year}</span>
              </div>
              <h3 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
                {paper.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {paper.abstract}
              </p>
              {paper.link ? (
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300"
                >
                  <span>Read Publication</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection() {
  if (portfolioConfig.certifications.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="certifications-heading"
          eyebrow="Credentials"
          title="Certifications"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.certifications.map((cert) => (
            <article key={cert.id} className="bento-card-interactive p-5">
              <div className="flex items-start justify-between gap-2">
                <Award className="h-5 w-5 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                {cert.issueDate ? (
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {cert.issueDate}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                {cert.title}
              </h3>
              {cert.issuer ? (
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{cert.issuer}</p>
              ) : null}
              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
