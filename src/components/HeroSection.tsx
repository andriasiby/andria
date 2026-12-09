import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG, SOCIAL_LINKS } from '../data/portfolio';
import { CyberShieldVisual } from './CyberShieldVisual';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const PARTICLES = [
  { id: 1, top: '16%', left: '8%', size: 4, delay: 0 },
  { id: 2, top: '28%', left: '42%', size: 3, delay: 0.8 },
  { id: 3, top: '72%', left: '14%', size: 5, delay: 1.4 },
  { id: 4, top: '65%', left: '48%', size: 3, delay: 2.1 },
  { id: 5, top: '22%', right: '12%', size: 4, delay: 0.4 },
  { id: 6, top: '78%', right: '18%', size: 3, delay: 1.7 },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Background layers: grid + warm coffee-amber radial gradients */}
      <div aria-hidden="true" className="bg-coffee-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(166,107,66,0.18)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(81,51,33,0.28)_0%,transparent_70%)] blur-3xl"
      />

      {/* Subtle floating particles */}
      {!prefersReducedMotion &&
        PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden="true"
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              width: p.size,
              height: p.size,
            }}
            animate={{ y: [0, -14, 0], opacity: [0.25, 0.7, 0.25] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
            className="pointer-events-none absolute rounded-full bg-[#C9A27E]/50"
          />
        ))}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Content Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          {/* Identity pill */}
          <motion.div variants={itemVariants} className="mb-5">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A27E]/25 bg-[#21150F]/90 px-4 py-1.5 text-xs font-mono tracking-wider text-[#C9A27E]">
              <span className="h-2 w-2 rounded-full bg-[#A66B42]" />
              {PERSONAL_INFO.heroSubtitle}
            </span>
          </motion.div>

          {/* Main Name */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-sm font-medium tracking-[0.26em] text-[#C9A27E] uppercase"
          >
            {PERSONAL_INFO.fullName}
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F1E6D8] sm:text-5xl lg:text-6xl lg:leading-[1.06]"
          >
            Securing the Digital World,{' '}
            <span className="bg-gradient-to-r from-[#F1E6D8] via-[#C9A27E] to-[#A66B42] bg-clip-text text-transparent">
              One Step at a Time.
            </span>
          </motion.h1>

          {/* Supporting Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#B5A394] sm:text-lg"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          {/* Motto Strip */}
          <motion.p
            variants={itemVariants}
            className="mt-4 font-mono text-xs tracking-wide text-[#C9A27E]/90"
          >
            // {PERSONAL_INFO.motto}
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#A66B42] to-[#8C5632] px-6 py-3.5 text-sm font-semibold text-[#F1E6D8] shadow-[0_12px_30px_-10px_rgba(166,107,66,0.55)] transition-all duration-300 hover:translate-y-[-2px] hover:from-[#B7774B] hover:to-[#A66B42]"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={RESUME_CONFIG.filePath}
              download={RESUME_CONFIG.fileName}
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#C9A27E]/28 bg-[#21150F]/85 px-6 py-3.5 text-sm font-semibold text-[#F1E6D8] transition-all duration-300 hover:translate-y-[-2px] hover:border-[#C9A27E]/60 hover:bg-[#3B2419]/60"
            >
              <Download className="h-4 w-4 text-[#C9A27E]" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Metadata & Social Links */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#C9A27E]/15 pt-6 text-sm text-[#B5A394]"
          >
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#A66B42]" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-2 transition-colors hover:text-[#F1E6D8]"
            >
              <Mail className="h-4 w-4 text-[#A66B42]" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.name === 'GitHub' ? GitHubIcon : LinkedInIcon;
                return (
                  <a
                    key={social.name}
                    href={social.isPlaceholder ? '#contact' : social.url}
                    target={social.isPlaceholder ? undefined : '_blank'}
                    rel={social.isPlaceholder ? undefined : 'noopener noreferrer'}
                    title={
                      social.isPlaceholder
                        ? `${social.name} (${social.placeholderNote})`
                        : social.name
                    }
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A27E]/20 bg-[#21150F] text-[#C9A27E] transition-all hover:border-[#A66B42] hover:text-[#F1E6D8]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Illustration Column */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <CyberShieldVisual />
        </motion.div>
      </div>
    </section>
  );
}
