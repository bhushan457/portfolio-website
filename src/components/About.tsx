import { motion } from 'framer-motion';
import { Bot, Code2, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { SectionHeading } from './SectionHeading';

const focusIcons = [Bot, Code2, ShieldCheck];

export function About() {
  const { personal } = portfolioConfig;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Engineering across Full-Stack & Generative AI"
          description="Combining software engineering rigor at VJTI Mumbai with hands-on systems across web development, Python services, RAG pipelines, and security."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Bio Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="bento-card p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {personal.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Focus Areas Bento Stack */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {personal.focusAreas.map((area, index) => {
              const Icon = focusIcons[index % focusIcons.length];
              const isCyan = index % 2 === 0;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="bento-card-interactive flex items-start gap-4 p-5"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isCyan
                        ? 'bg-cyan-500/12 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-300'
                        : 'bg-violet-500/12 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {area.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
