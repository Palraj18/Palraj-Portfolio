import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { profile } from '../../data/profile';
import { AuroraCard } from '../ui/AuroraCard';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { RevealBlock, TextMaskReveal } from '../motion/MotionPrimitives';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('Software Development Opportunity');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject.trim() || 'Hello Palraj'
    )}&body=${encodeURIComponent(message.trim())}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative overflow-x-clip py-24 sm:py-32">
      {/* Cinematic ambient lighting composition behind contact */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, rgba(139, 92, 246, 0.12) 48%, transparent 74%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Large Editorial Heading */}
        <div className="mb-14 max-w-4xl">
          <RevealBlock yOffset={12}>
            <div className="mb-4 flex items-center gap-3">
              <span
                className="h-px w-8 rounded-full bg-gradient-to-r from-[#22D3EE] to-transparent"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
                <span className="text-[#22D3EE]">08</span> &mdash; Get In Touch
              </span>
            </div>
          </RevealBlock>

          <h2 className="font-display text-[clamp(2.15rem,5vw,4.1rem)] leading-[1.08] font-bold tracking-tight text-[#F8FAFC]">
            <TextMaskReveal>
              Let&apos;s build something{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#C4B5FD] bg-clip-text text-transparent">
                meaningful.
              </span>
            </TextMaskReveal>
          </h2>

          <RevealBlock delay={0.08} yOffset={12}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Open to software development roles, full-stack / MERN opportunities, and technical collaborations.
            </p>
          </RevealBlock>
        </div>

        <div className="grid gap-7 lg:grid-cols-12">
          {/* Direct Channels */}
          <RevealBlock className="min-w-0 lg:col-span-5">
            <AuroraCard accent="cyan" intensity="vivid" className="h-full p-7 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{profile.availability}</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Based in {profile.location}. Reach me directly via email, GitHub, or LinkedIn.
              </p>

              {/* Email Copy Box */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-[#05060C]/75 p-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                  Email Address
                </span>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all font-mono text-sm font-medium text-[#22D3EE] hover:underline"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#05060C]/70 px-4 py-3.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50"
                >
                  <span className="flex items-center gap-2.5">
                    <GitHubIcon className="h-4 w-4 text-[#22D3EE]" />
                    <span>GitHub</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#05060C]/70 px-4 py-3.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedInIcon className="h-4 w-4 text-[#22D3EE]" />
                    <span>LinkedIn</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                </a>
              </div>
            </AuroraCard>
          </RevealBlock>

          {/* Mailto Composer */}
          <RevealBlock delay={0.08} className="min-w-0 lg:col-span-7">
            <AuroraCard accent="violet" intensity="medium" className="h-full p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    Direct Email Composer
                  </h3>
                </div>
                <span className="rounded-full border border-white/15 bg-[#05060C]/75 px-3 py-1 font-mono text-[11px] text-[#94A3B8]">
                  Opens your email app
                </span>
              </div>

              <form onSubmit={handleMailtoSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-[#94A3B8]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#05060C]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 focus:border-[#22D3EE] focus:outline-none sm:text-base"
                    placeholder="Role or inquiry subject"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#94A3B8]"
                  >
                    Message Draft
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#05060C]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 focus:border-[#22D3EE] focus:outline-none sm:text-base"
                    placeholder="Write your note here. Clicking 'Compose Email' opens a pre-filled draft to palrajthevar.tech@gmail.com."
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#94A3B8]">
                    Uses standard <code className="text-[#22D3EE]">mailto:</code> so no messages are silently dropped.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#05060C] shadow-[0_0_28px_-6px_rgba(34,211,238,0.55)] transition-all hover:opacity-95"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Compose Email</span>
                  </button>
                </div>
              </form>
            </AuroraCard>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
