import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { SectionHeading } from './SectionHeading';

export function Education() {
  if (portfolioConfig.education.length === 0) {
    return null;
  }

  return (
    <section id="education" aria-labelledby="education-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="education-heading"
          eyebrow="Academic Background"
          title="Education"
          description="Graduate software engineering studies at VJTI Mumbai paired with an undergraduate Computer Engineering degree."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioConfig.education.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="bento-card-interactive flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                      index === 0
                        ? 'bg-cyan-500/12 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300'
                        : 'bg-violet-500/12 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300'
                    }`}
                  >
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    {edu.status}
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                  {edu.institution}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {edu.location}
                  </span>
                  {edu.grade ? <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">{edu.grade}</span> : null}
                </div>

                <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500 dark:bg-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
