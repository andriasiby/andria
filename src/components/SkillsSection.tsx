import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Compass, Shield, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  os: Terminal,
  'cybersecurity-interests': Shield,
};

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative border-t border-[#C9A27E]/12 bg-[#21150F]/35 py-24 sm:py-28"
    >
      <div aria-hidden="true" className="bg-coffee-dots pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Skills & Learning Focus"
            title="Technical Foundation & Security Curiosity"
            description="A transparent overview distinguishing my current programming and OS foundations from the cybersecurity domains I am actively exploring."
          />

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A27E]/25 bg-[#170F0B]/90 px-3.5 py-1.5 text-[#F1E6D8]">
              <span className="h-2 w-2 rounded-full bg-[#C9A27E]" />
              Current Foundation
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#A66B42]/35 bg-[#170F0B]/90 px-3.5 py-1.5 text-[#C9A27E]">
              <Compass className="h-3.5 w-3.5 text-[#A66B42]" />
              Active Learning &amp; Interest
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Shield;
            const isInterest = category.categoryType === 'interest';

            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="coffee-card coffee-card-hover flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A27E]/25 bg-[#3B2419]/60 text-[#C9A27E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] ${
                      isInterest
                        ? 'border border-[#A66B42]/35 bg-[#A66B42]/12 text-[#C9A27E]'
                        : 'border border-[#C9A27E]/25 bg-[#3B2419]/70 text-[#F1E6D8]'
                    }`}
                  >
                    {category.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#F1E6D8]">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B5A394]">
                  {category.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#C9A27E]/12 pt-5">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group rounded-xl border border-[#C9A27E]/12 bg-[#170F0B]/70 p-3.5 transition-colors hover:border-[#C9A27E]/30 hover:bg-[#170F0B]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[#F1E6D8]">
                          {item.name}
                        </span>
                        <span className="font-mono text-[10px] tracking-wider text-[#A66B42] uppercase">
                          {item.categoryType === 'interest' ? 'Learning' : 'Core'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#B5A394]">
                        {item.context}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
