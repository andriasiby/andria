import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, ExternalLink, FileBadge2, Hash } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="relative border-t border-[#C9A27E]/12 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Certifications & Achievements"
          title="Verified Credentials Showcase"
          description="Structured, editable credential cards ready for your verified cybersecurity, Linux, and networking certificates. No credentials are fabricated."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="coffee-card coffee-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A27E]/25 bg-[#3B2419]/60 text-[#C9A27E]">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-dashed border-[#A66B42]/45 bg-[#170F0B]/90 px-3 py-1 font-mono text-[10px] tracking-wider text-[#C9A27E] uppercase">
                    {cert.isPlaceholder ? 'Editable Slot' : 'Verified'}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#F1E6D8]">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#C9A27E]">
                  {cert.issuer}
                </p>

                <div className="mt-5 space-y-2.5 border-t border-[#C9A27E]/12 pt-4 text-xs text-[#B5A394]">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#A66B42]" />
                    <span>Date: {cert.completionDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Hash className="h-3.5 w-3.5 text-[#A66B42]" />
                    <span className="font-mono">ID: {cert.credentialId}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileBadge2 className="h-3.5 w-3.5 text-[#A66B42]" />
                    <span className="truncate">Asset: {cert.assetPath}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#C9A27E]/12 pt-4">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A27E] transition-colors hover:text-[#F1E6D8]"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#B5A394]/80">
                    <ExternalLink className="h-3.5 w-3.5 text-[#A66B42]" />
                    Verification link editable in portfolio.ts
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
