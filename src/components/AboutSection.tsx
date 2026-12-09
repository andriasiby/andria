import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, BrainCircuit, ShieldAlert, Sparkles } from 'lucide-react';
import { ABOUT_FEATURES, PERSONAL_INFO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const FEATURE_ICONS = [ShieldAlert, BookOpen, BrainCircuit];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative border-t border-[#C9A27E]/12 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="About Me"
              title="Beyond the Firewall"
            />

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-8 space-y-5 text-base leading-relaxed text-[#B5A394] sm:text-[1.05rem]"
            >
              {PERSONAL_INFO.introduction.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Personal Mission Quote */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="coffee-card mt-8 rounded-2xl p-6"
            >
              <div className="mb-2 flex items-center gap-2 text-xs font-mono tracking-widest text-[#C9A27E] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#A66B42]" />
                <span>Personal Mission</span>
              </div>
              <p className="font-display text-lg leading-snug font-semibold text-[#F1E6D8]">
                &ldquo;{PERSONAL_INFO.personalMission}&rdquo;
              </p>
            </motion.div>
          </div>

          {/* Right Feature Cards */}
          <div className="grid gap-5 lg:col-span-6">
            {ABOUT_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[index] ?? ShieldAlert;
              return (
                <motion.div
                  key={feature.title}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="coffee-card coffee-card-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C9A27E]/25 bg-[#3B2419]/60 text-[#C9A27E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-widest text-[#A66B42]">
                        {feature.tag}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#F1E6D8]">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B5A394] sm:text-base">
                        {feature.description}
                      </p>
                    </div>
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
