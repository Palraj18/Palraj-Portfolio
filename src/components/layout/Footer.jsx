import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Monogram } from '../ui/Monogram';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { profile } from '../../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05060C]/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div className="flex items-center gap-4">
            <Monogram size={42} />
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-display text-base font-bold tracking-wider text-[#F8FAFC]">
                  {profile.brand}
                </span>
                <span className="rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#22D3EE]">
                  {profile.concept}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                {profile.tagline}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/70 px-4 text-sm text-[#94A3B8] transition-colors hover:border-[#22D3EE]/45 hover:text-[#F8FAFC]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/70 px-4 text-sm text-[#94A3B8] transition-colors hover:border-[#22D3EE]/45 hover:text-[#F8FAFC]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email to Palraj Thevar"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/70 px-4 text-sm text-[#94A3B8] transition-colors hover:border-[#22D3EE]/45 hover:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/12 px-4 text-sm font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE]/20"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {profile.name} ({profile.brand}). All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#94A3B8]">
            {profile.location} &bull; React, Tailwind CSS &amp; Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
