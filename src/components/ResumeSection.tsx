import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Eye, FileText, Info, X } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolio';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="resume"
      className="relative border-t border-[#C9A27E]/12 bg-[#21150F]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="coffee-card relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(166,107,66,0.22)_0%,transparent_70%)] blur-2xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C9A27E]/25 bg-[#170F0B]/90 px-3.5 py-1 font-mono text-xs tracking-widest text-[#C9A27E] uppercase">
                <FileText className="h-3.5 w-3.5 text-[#A66B42]" />
                Curriculum Vitae
              </div>
              <h2 className="font-display text-3xl font-bold text-[#F1E6D8] sm:text-4xl">
                {RESUME_CONFIG.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B5A394]">
                {RESUME_CONFIG.subtitle}
              </p>
              <p className="mt-4 flex items-start gap-2 font-mono text-[11px] text-[#C9A27E]/85">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A66B42]" />
                <span>{RESUME_CONFIG.lastUpdatedNote}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={RESUME_CONFIG.filePath}
                download={RESUME_CONFIG.fileName}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#A66B42] to-[#8C5632] px-6 py-3.5 text-sm font-semibold text-[#F1E6D8] shadow-[0_12px_30px_-10px_rgba(166,107,66,0.5)] transition-all hover:translate-y-[-2px] hover:from-[#B7774B] hover:to-[#A66B42]"
              >
                <Download className="h-4.5 w-4.5" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#C9A27E]/30 bg-[#170F0B]/85 px-5 py-3.5 text-sm font-semibold text-[#F1E6D8] transition-all hover:border-[#C9A27E]/60 hover:bg-[#3B2419]/60"
              >
                <Eye className="h-4.5 w-4.5 text-[#C9A27E]" />
                <span>Preview Summary</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Resume Summary Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0806]/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              className="coffee-card relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close resume preview"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9A27E]/20 bg-[#170F0B] text-[#B5A394] hover:border-[#A66B42] hover:text-[#F1E6D8]"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <span className="font-mono text-xs tracking-widest text-[#A66B42] uppercase">
                Resume Placeholder Preview
              </span>
              <h3
                id="resume-preview-title"
                className="mt-2 font-display text-2xl font-bold text-[#F1E6D8]"
              >
                {PERSONAL_INFO.fullName}
              </h3>
              <p className="text-sm text-[#C9A27E]">{PERSONAL_INFO.identity}</p>

              <div className="mt-5 space-y-3 rounded-2xl border border-[#C9A27E]/15 bg-[#170F0B]/90 p-5 text-sm text-[#B5A394]">
                <p>
                  <strong className="text-[#F1E6D8]">Location:</strong>{' '}
                  {PERSONAL_INFO.location}
                </p>
                <p>
                  <strong className="text-[#F1E6D8]">Email:</strong>{' '}
                  {PERSONAL_INFO.email}
                </p>
                <p>
                  <strong className="text-[#F1E6D8]">Core Programming &amp; OS:</strong>{' '}
                  C, Python, Java, Linux
                </p>
                <p>
                  <strong className="text-[#F1E6D8]">Focus Areas:</strong> SOC
                  Analysis, Ethical Hacking, Network Security, Phishing Detection,
                  AI + Cybersecurity
                </p>
                <p className="border-t border-[#C9A27E]/12 pt-3 font-mono text-xs text-[#C9A27E]">
                  Note: This is a placeholder resume file. No unverified
                  qualifications or employment history are included.
                </p>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <a
                  href={RESUME_CONFIG.filePath}
                  download={RESUME_CONFIG.fileName}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#A66B42] to-[#8C5632] px-5 py-2.5 text-xs font-semibold text-[#F1E6D8]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Placeholder PDF</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
