import { motion } from 'framer-motion';
import {
  BookOpen,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Wrench,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { SectionHeading } from './SectionHeading';

const categoryIconMap: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  technologies: BrainCircuit,
  'aiml-libraries': Cpu,
  databases: Database,
  'tools-platforms': Wrench,
  concepts: BookOpen,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Stack"
          title="Categorized Technical Skills"
          description="Languages, frameworks, Generative AI technologies, AI/ML libraries, databases, platforms, and CS fundamentals."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.skillCategories.map((category, index) => {
            const Icon = categoryIconMap[category.id] ?? Code2;
            const isCyan = category.accent === 'cyan';
            const isWide = category.skills.length >= 10;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`bento-card-interactive flex flex-col justify-between p-6 ${
                  isWide ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isCyan
                          ? 'bg-cyan-500/12 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-300'
                          : 'bg-violet-500/12 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={category.title}>
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium ${
                          isCyan
                            ? 'border-cyan-500/25 bg-cyan-500/8 text-cyan-800 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200'
                            : 'border-violet-500/25 bg-violet-500/8 text-violet-800 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200'
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
