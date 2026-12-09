import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

function ProjectIllustration({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'dementia-care') {
    return (
      <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-[#C9A27E]/15 bg-gradient-to-br from-[#21150F] via-[#170F0B] to-[#3B2419]/50 p-5">
        <div className="bg-coffee-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 w-full max-w-xs space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-[#C9A27E]/20 bg-[#170F0B]/90 px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="h-5 w-5 text-[#C9A27E]" />
              <div>
                <p className="text-xs font-semibold text-[#F1E6D8]">Daily Care Companion</p>
                <p className="font-mono text-[10px] text-[#B5A394]">CONCEPT UI // ACCESSIBLE</p>
              </div>
            </div>
            <span className="rounded-full bg-[#A66B42]/20 px-2 py-0.5 font-mono text-[10px] text-[#C9A27E]">
              CALM
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[#C9A27E]/15 bg-[#21150F]/90 p-3">
              <p className="font-mono text-[10px] text-[#C9A27E]">ROUTINE</p>
              <p className="mt-1 text-xs font-medium text-[#F1E6D8]">Gentle Reminders</p>
            </div>
            <div className="rounded-xl border border-[#C9A27E]/15 bg-[#21150F]/90 p-3">
              <p className="font-mono text-[10px] text-[#C9A27E]">CAREGIVER</p>
              <p className="mt-1 text-xs font-medium text-[#F1E6D8]">Supportive View</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-[#C9A27E]/15 bg-gradient-to-br from-[#21150F] via-[#170F0B] to-[#513321]/45 p-5">
      <div className="bg-coffee-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative z-10 w-full max-w-xs space-y-2.5 font-mono">
        <div className="flex items-center justify-between rounded-xl border border-[#C9A27E]/25 bg-[#170F0B]/95 px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4.5 w-4.5 text-[#C9A27E]" />
            <span className="text-[11px] font-semibold text-[#F1E6D8]">
              AI THREAT MONITOR
            </span>
          </div>
          <span className="flex items-center gap-1 text-[10px] text-[#A66B42]">
            <Activity className="h-3 w-3" />
            DEMO
          </span>
        </div>

        <div className="rounded-xl border border-[#A66B42]/30 bg-[#170F0B]/90 px-3.5 py-2.5 text-[11px]">
          <div className="flex items-center gap-2 text-[#C9A27E]">
            <AlertTriangle className="h-3.5 w-3.5 text-[#A66B42]" />
            <span>Phishing Pattern Check (Simulated)</span>
          </div>
          <p className="mt-1 text-[10px] text-[#B5A394]">
            Flags suspicious URLs &amp; surfaces user alerts
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project, index, onInspect }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="coffee-card coffee-card-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8"
    >
      <div>
        {/* Top Meta */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A66B42]">
            {project.number}
          </span>
          <span className="rounded-full border border-[#C9A27E]/20 bg-[#170F0B]/85 px-3 py-1 font-mono text-[11px] text-[#C9A27E]">
            {project.classification}
          </span>
        </div>

        {/* Custom Illustration */}
        <ProjectIllustration type={project.visualType} />

        {/* Title & Description */}
        <h3 className="mt-6 font-display text-2xl font-bold text-[#F1E6D8]">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#B5A394] sm:text-base">
          {project.description}
        </p>

        {/* Key Highlights */}
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-xs leading-relaxed text-[#F1E6D8]/90 sm:text-[13px]"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A66B42]" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Tech / Focus Tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-[#C9A27E]/18 bg-[#3B2419]/45 px-2.5 py-1 font-mono text-[11px] text-[#C9A27E]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-7 border-t border-[#C9A27E]/15 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#A66B42] to-[#8C5632] px-4 py-2.5 text-xs font-semibold text-[#F1E6D8] transition-all hover:from-[#B7774B] hover:to-[#A66B42] sm:text-sm"
          >
            <Eye className="h-4 w-4" />
            <span>View Project</span>
          </button>

          <a
            href={project.links.github.url}
            target={project.links.github.isPlaceholder ? undefined : '_blank'}
            rel={project.links.github.isPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={(e) => {
              if (project.links.github.isPlaceholder) {
                e.preventDefault();
                onInspect(project);
              }
            }}
            title={
              project.links.github.isPlaceholder
                ? project.links.github.placeholderLabel
                : 'View on GitHub'
            }
            className="inline-flex items-center gap-2 rounded-xl border border-[#C9A27E]/25 bg-[#170F0B]/80 px-4 py-2.5 text-xs font-medium text-[#F1E6D8] transition-colors hover:border-[#C9A27E]/55 hover:bg-[#3B2419]/60 sm:text-sm"
          >
            <GitHubIcon className="h-4 w-4 text-[#C9A27E]" />
            <span>GitHub</span>
          </a>

          <a
            href={project.links.liveDemo.url}
            target={project.links.liveDemo.isPlaceholder ? undefined : '_blank'}
            rel={project.links.liveDemo.isPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={(e) => {
              if (project.links.liveDemo.isPlaceholder) {
                e.preventDefault();
                onInspect(project);
              }
            }}
            title={
              project.links.liveDemo.isPlaceholder
                ? project.links.liveDemo.placeholderLabel
                : 'Open Live Demo'
            }
            className="inline-flex items-center gap-2 rounded-xl border border-[#C9A27E]/25 bg-[#170F0B]/80 px-4 py-2.5 text-xs font-medium text-[#F1E6D8] transition-colors hover:border-[#C9A27E]/55 hover:bg-[#3B2419]/60 sm:text-sm"
          >
            <ExternalLink className="h-4 w-4 text-[#C9A27E]" />
            <span>Live Demo</span>
          </a>
        </div>

        {(project.links.github.isPlaceholder || project.links.liveDemo.isPlaceholder) && (
          <p className="mt-3 font-mono text-[11px] text-[#B5A394]/80">
            * GitHub &amp; Live Demo links use editable placeholders in{' '}
            <code className="text-[#C9A27E]">src/data/portfolio.ts</code>.
          </p>
        )}
      </div>
    </motion.article>
  );
}
