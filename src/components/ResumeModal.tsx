import { useEffect, useState } from 'react';
import { Download, Eye, FileText, Info, Printer, X } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { resolvePublicAsset } from '../utils/assetPath';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'structured' | 'pdf'>('structured');
  const {
    personal,
    education,
    skillCategories,
    projects,
    certifications,
    resume,
    socials,
  } = portfolioConfig;
  const resumeHref = resolvePublicAsset(resume.pdfPath);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="bento-card flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h3
              id="resume-modal-title"
              className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white"
            >
              <FileText className="h-5 w-5 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
              <span>Resume — {personal.name}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Preview structured summary or inspect and download the PDF file.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-navy-800">
              <button
                type="button"
                onClick={() => setViewMode('structured')}
                className={`focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  viewMode === 'structured'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-navy-900 dark:text-cyan-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Summary View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  viewMode === 'pdf'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-navy-900 dark:text-cyan-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PDF Preview</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="focus-ring hidden items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:bg-navy-800"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <a
              href={resumeHref}
              download={resume.fileName}
              className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-95"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="focus-ring flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-navy-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Optional reminder for template PDF */}
        {resume.isTemplatePlaceholder ? (
          <div className="flex items-start gap-2.5 border-b border-amber-500/20 bg-amber-500/10 px-6 py-2.5 text-xs text-amber-800 dark:text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{resume.lastUpdatedNote}</span>
          </div>
        ) : null}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === 'pdf' ? (
            <div className="mx-auto flex h-[62vh] max-w-3xl flex-col gap-3">
              <div className="flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-navy-950">
                <object
                  data={resumeHref}
                  type="application/pdf"
                  title={`${personal.name} Resume PDF`}
                  className="h-full w-full"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <FileText className="h-10 w-10 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Inline PDF preview is not available in this browser view.
                    </p>
                    <p className="max-w-md text-xs text-slate-500 dark:text-slate-400">
                      You can open the PDF in a new tab or download it directly using the buttons below.
                    </p>
                    <div className="mt-1 flex flex-wrap justify-center gap-2">
                      <a
                        href={resumeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-navy-800"
                      >
                        Open PDF in New Tab
                      </a>
                      <a
                        href={resumeHref}
                        download={resume.fileName}
                        className="focus-ring rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                      >
                        Download PDF
                      </a>
                    </div>
                  </div>
                </object>
              </div>
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                If your browser blocks inline PDF previews, use{' '}
                <a
                  href={resumeHref}
                  download={resume.fileName}
                  className="font-semibold text-cyan-600 underline dark:text-cyan-400"
                >
                  Download PDF
                </a>{' '}
                or switch to Summary View.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 text-slate-800 shadow-sm dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 sm:p-8">
              <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
                <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {personal.name}
                </h4>
                <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                  {personal.headline}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {[
                    socials.location,
                    socials.phone?.trim(),
                    socials.email?.trim(),
                    socials.secondaryEmail?.trim(),
                  ]
                    .filter(Boolean)
                    .join(' • ')}
                </p>
              </div>

              <div className="mt-5">
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  Education
                </h5>
                <div className="mt-2.5 space-y-2.5">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-wrap justify-between gap-2 text-sm">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{edu.degree}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {edu.institution} — {edu.location}
                        </p>
                      </div>
                      <div className="text-right font-mono text-xs text-slate-500 dark:text-slate-400">
                        <p>{edu.period}</p>
                        {edu.grade ? <p>{edu.grade}</p> : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  Technical Skills
                </h5>
                <div className="mt-2.5 space-y-1.5 text-xs">
                  {skillCategories.map((cat) => (
                    <p key={cat.id} className="leading-relaxed">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {cat.title}:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {cat.skills.join(', ')}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  Projects
                </h5>
                <div className="mt-2.5 space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {proj.title}
                        </p>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {proj.techStack.join(' • ')}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {proj.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {certifications.length > 0 ? (
                <div className="mt-5">
                  <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                    Certifications
                  </h5>
                  <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {certifications.map((cert) => (
                      <li key={cert.id}>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {cert.title}
                        </span>
                        {cert.issuer ? ` — ${cert.issuer}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
