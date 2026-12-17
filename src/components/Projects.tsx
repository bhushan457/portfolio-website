import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ExternalLink, Github, Layers } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'AI & GenAI', 'Full Stack', 'Data & Analytics'];

export function Projects({ onSelectProject }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return portfolioConfig.projects;
    }
    return portfolioConfig.projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: portfolioConfig.projects.length,
      'AI & GenAI': 0,
      'Full Stack': 0,
      'Data & Analytics': 0,
    };
    for (const project of portfolioConfig.projects) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected Work"
            title="Projects & Case Studies"
            description="Filter by domain and open any project card to inspect its problem statement, architecture, and technical highlights."
          />

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`focus-ring inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isSelected
                      ? 'border-cyan-500/50 bg-gradient-to-r from-cyan-500/15 to-violet-500/15 text-cyan-800 dark:border-cyan-400/50 dark:text-cyan-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-200'
                        : 'bg-slate-100 text-slate-500 dark:bg-navy-800 dark:text-slate-400'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid of Projects */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isFeaturedWide =
              selectedCategory === 'All' && project.featured && index === 0;
            const isAI = project.category === 'AI & GenAI';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                className={`bento-card-interactive flex flex-col justify-between p-6 ${
                  isFeaturedWide ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${
                        isAI
                          ? 'bg-violet-500/12 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300'
                          : 'bg-cyan-500/12 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300'
                      }`}
                    >
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      {project.category}
                    </span>

                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-navy-800/90 dark:text-slate-200"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:bg-cyan-500/25"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="focus-ring inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/40 dark:border-slate-700 dark:text-slate-200"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    ) : null}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
