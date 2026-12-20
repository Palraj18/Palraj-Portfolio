import React from 'react';
import {
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { AuroraCard } from '../ui/AuroraCard';
import { RevealBlock } from '../motion/MotionPrimitives';

export function About() {
  return (
    <section id="about" className="relative overflow-x-clip py-24 sm:py-32">
      {/* Subtle section atmospheric bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-[6%] h-80 w-80 rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Building Practical, Secure Software"
          description="Grounded in computer applications coursework, full-stack engineering, and a security-conscious mindset."
          accentColor="#C4B5FD"
        />

        {/* Personal Identity Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Large Personal Introduction Card */}
          <RevealBlock xOffset={-20} yOffset={8} className="min-w-0 lg:col-span-7">
            <AuroraCard
              accent="cyan"
              intensity="vivid"
              className="flex h-full flex-col justify-between p-7 sm:p-10"
              contentClassName="flex h-full flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-medium text-[#22D3EE]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profile.tagline}</span>
                </div>

                <h3 className="mt-6 font-display text-2xl leading-snug font-semibold text-[#F8FAFC] sm:text-3xl">
                  Focused on full-stack web engineering and software security.
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                  {profile.intro}
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {profile.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="rounded-2xl border border-white/10 bg-[#05060C]/65 px-4 py-3.5 backdrop-blur-sm"
                  >
                    <span className="block h-1.5 w-6 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#3B82F6]" />
                    <span className="mt-2.5 block text-sm font-medium text-[#F8FAFC]">
                      {area}
                    </span>
                  </div>
                ))}
              </div>
            </AuroraCard>
          </RevealBlock>

          {/* Right Column Stack: Education + Location */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <RevealBlock xOffset={20} yOffset={8} delay={0.06} className="flex-1">
              <AuroraCard accent="violet" className="h-full p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-3 py-1 font-mono text-xs text-[#C4B5FD]">
                    2025–2027
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  Master of Computer Applications
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#C4B5FD]">
                  {profile.collegeSummary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  Building on my B.Sc. in Information Technology from SIES College of Arts, Science and Commerce.
                </p>
              </AuroraCard>
            </RevealBlock>

            <RevealBlock xOffset={20} yOffset={8} delay={0.12} className="flex-1">
              <AuroraCard accent="blue" className="h-full p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/15 text-[#3B82F6]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Available
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {profile.location}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {profile.availability} in full-stack development, MERN stack engineering, and software development teams.
                </p>
              </AuroraCard>
            </RevealBlock>
          </div>

          {/* Current Learning Focus */}
          <RevealBlock delay={0.14} className="min-w-0 lg:col-span-6">
            <AuroraCard accent="blue" className="h-full p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/15 text-[#22D3EE]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    Current Learning Focus
                  </h3>
                  <p className="text-xs text-[#94A3B8]">
                    Continuous growth through practical builds
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3.5">
                {profile.learningFocus.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#05060C]/60 p-4 transition-colors hover:border-[#22D3EE]/30"
                  >
                    <h4 className="text-sm font-semibold text-[#F8FAFC] sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </AuroraCard>
          </RevealBlock>

          {/* Career Goal & Software Development Interests */}
          <RevealBlock delay={0.18} className="min-w-0 lg:col-span-6">
            <AuroraCard
              accent="violet"
              className="flex h-full flex-col justify-between p-7 sm:p-8"
              contentClassName="flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    Career Goal &amp; Engineering Interests
                  </h3>
                </div>

                <p className="mt-5 text-lg leading-relaxed font-medium text-[#F8FAFC] sm:text-xl">
                  &ldquo;{profile.careerGoal}&rdquo;
                </p>
              </div>

              <div className="mt-7">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C4B5FD]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Areas of Interest</span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {profile.interests.map((interest) => (
                    <div
                      key={interest}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#05060C]/60 px-3.5 py-2.5 text-sm text-[#F8FAFC]/90"
                    >
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                      <span>{interest}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AuroraCard>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
