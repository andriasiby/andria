import { ArrowUp, Mail, ShieldCheck } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#C9A27E]/15 bg-[#120B08] py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A27E]/25 bg-[#21150F] text-[#C9A27E]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold tracking-[0.16em] text-[#F1E6D8]">
                {PERSONAL_INFO.fullName}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs tracking-wider text-[#C9A27E]">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          {/* Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B5A394]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-[#F1E6D8]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Back to top */}
          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-xl border border-[#C9A27E]/20 bg-[#21150F] px-4 py-2 text-xs font-medium text-[#C9A27E] transition-colors hover:border-[#A66B42] hover:text-[#F1E6D8]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#C9A27E]/12 pt-6 text-xs text-[#B5A394] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.displayName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F1E6D8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#A66B42]" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.name === 'GitHub' ? GitHubIcon : LinkedInIcon;
                return (
                  <a
                    key={social.name}
                    href={social.isPlaceholder ? '#contact' : social.url}
                    target={social.isPlaceholder ? undefined : '_blank'}
                    rel={social.isPlaceholder ? undefined : 'noopener noreferrer'}
                    aria-label={social.name}
                    title={social.isPlaceholder ? social.placeholderNote : social.name}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A27E]/20 bg-[#21150F] text-[#C9A27E] transition-colors hover:border-[#A66B42] hover:text-[#F1E6D8]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
