import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Info, ShieldAlert, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative border-t border-[#C9A27E]/12 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Projects & Concepts"
          title="Building With Purpose & Security in Mind"
          description="Student projects and security concepts exploring human-centered care and AI-assisted digital threat awareness."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Safe Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0806]/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="coffee-card relative w-full max-w-2xl rounded-3xl p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9A27E]/20 bg-[#170F0B] text-[#B5A394] transition-colors hover:border-[#A66B42] hover:text-[#F1E6D8]"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <span className="font-mono text-xs tracking-widest text-[#A66B42]">
                {selectedProject.number} — {selectedProject.classification}
              </span>
              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-display text-2xl font-bold text-[#F1E6D8]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#B5A394] sm:text-base">
                {selectedProject.previewSummary}
              </p>

              {/* Safe Demonstration Preview Panel */}
              <div className="mt-6 rounded-2xl border border-[#C9A27E]/20 bg-[#170F0B]/90 p-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#C9A27E]">
                  <ShieldAlert className="h-4 w-4 text-[#A66B42]" />
                  <span>SAFE CONCEPT PREVIEW (SIMULATED DATA)</span>
                </div>
                <div className="space-y-3">
                  {selectedProject.demoMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex flex-col justify-between gap-1 rounded-xl border border-[#C9A27E]/12 bg-[#21150F]/80 px-4 py-3 sm:flex-row sm:items-center"
                    >
                      <span className="text-xs font-medium text-[#B5A394]">
                        {metric.label}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          metric.status === 'attention'
                            ? 'text-[#A66B42]'
                            : metric.status === 'safe'
                              ? 'text-[#C9A27E]'
                              : 'text-[#F1E6D8]'
                        }`}
                      >
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Honest Disclaimer */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#C9A27E]/15 bg-[#3B2419]/35 p-4 text-xs leading-relaxed text-[#B5A394]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A27E]" />
                <div>
                  <p>{selectedProject.disclaimer}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#C9A27E]">
                    Repository &amp; Live Demo URLs can be configured in{' '}
                    <code>src/data/portfolio.ts</code>.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
