import { motion, useReducedMotion } from 'framer-motion';
import { Building2, Edit3, Globe, GraduationCap } from 'lucide-react';
import { EDUCATION_ENTRIES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative border-t border-[#C9A27E]/12 bg-[#21150F]/35 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Education"
          title="Academic Foundation"
          description="Institutional affiliation and editable academic timeline placeholders."
        />

        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[#A66B42] via-[#C9A27E]/40 to-transparent sm:left-3.5"
          />

          <div className="space-y-8">
            {EDUCATION_ENTRIES.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#C9A27E] bg-[#170F0B] sm:-left-[33px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A66B42]" />
                </span>

                <div className="coffee-card coffee-card-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#C9A27E]/25 bg-[#3B2419]/60 text-[#C9A27E]">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl font-bold text-[#F1E6D8] sm:text-2xl">
                            {edu.institution}
                          </h3>
                          <span className="rounded-full border border-[#C9A27E]/25 bg-[#170F0B] px-2.5 py-0.5 font-mono text-[11px] text-[#C9A27E]">
                            {edu.shortName}
                          </span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-[#B5A394]">
                          <Building2 className="h-3.5 w-3.5 text-[#A66B42]" />
                          <span>{edu.location}</span>
                          <span className="text-[#C9A27E]/40">•</span>
                          <Globe className="h-3.5 w-3.5 text-[#A66B42]" />
                          <span className="font-mono text-xs text-[#C9A27E]">
                            {edu.domain}
                          </span>
                        </p>
                      </div>
                    </div>

                    {edu.isEditablePlaceholder && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A66B42]/35 bg-[#A66B42]/10 px-3 py-1 font-mono text-[11px] text-[#C9A27E]">
                        <Edit3 className="h-3 w-3" />
                        Editable Details
                      </span>
                    )}
                  </div>

                  {/* Editable Academic Fields */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-dashed border-[#C9A27E]/25 bg-[#170F0B]/70 p-4">
                      <p className="font-mono text-[10px] tracking-wider text-[#A66B42] uppercase">
                        Degree / Program
                      </p>
                      <p className="mt-1.5 text-sm text-[#F1E6D8]/85">
                        {edu.programPlaceholder}
                      </p>
                    </div>
                    <div className="rounded-xl border border-dashed border-[#C9A27E]/25 bg-[#170F0B]/70 p-4">
                      <p className="font-mono text-[10px] tracking-wider text-[#A66B42] uppercase">
                        Department
                      </p>
                      <p className="mt-1.5 text-sm text-[#F1E6D8]/85">
                        {edu.departmentPlaceholder}
                      </p>
                    </div>
                    <div className="rounded-xl border border-dashed border-[#C9A27E]/25 bg-[#170F0B]/70 p-4">
                      <p className="font-mono text-[10px] tracking-wider text-[#A66B42] uppercase">
                        Timeline
                      </p>
                      <p className="mt-1.5 text-sm text-[#F1E6D8]/85">
                        {edu.durationPlaceholder}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#B5A394]">
                    {edu.notes}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
