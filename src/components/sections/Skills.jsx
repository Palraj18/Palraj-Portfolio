import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { primarySkillsList, secondarySkillsList, skillDomains } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';
import { SkillIcon } from '../ui/SkillIcon';
import { AuroraCard } from '../ui/AuroraCard';

const DOMAIN_ACCENTS = {
  frontend: 'cyan',
  backend: 'violet',
  databases: 'emerald',
  tools: 'amber',
  cloud: 'blue',
};

const SKILL_BRAND_GLOW = {
  javascript: '#FACC15',
  react: '#22D3EE',
  html: '#FB923C',
  css: '#38BDF8',
  tailwind: '#22D3EE',
  nodejs: '#4ADE80',
  express: '#94A3B8',
  api: '#8B5CF6',
  java: '#FB923C',
  mongodb: '#4ADE80',
  mysql: '#38BDF8',
  git: '#F97316',
  github: '#F8FAFC',
  docker: '#38BDF8',
  supabase: '#4ADE80',
};

export function Skills() {
  const [tierFilter, setTierFilter] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="relative overflow-x-clip py-24 sm:py-32">
      {/* Ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[12%] h-96 w-96 rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.11), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technology Ecosystem"
            title="Skills & Stack Architecture"
            description="Primary foundations and secondary engineering technologies organized by domain, without invented ratings."
            accentColor="#3B82F6"
            className="mb-0 md:mb-0"
          />

          {/* Priority Filter */}
          <div
            role="group"
            aria-label="Filter skills by category tier"
            className="inline-flex w-fit flex-wrap rounded-2xl border border-white/12 bg-[#090C15]/80 p-1.5 backdrop-blur-md"
          >
            {[
              { id: 'all', label: 'All Technologies' },
              { id: 'primary', label: `Primary (${primarySkillsList.length})` },
              { id: 'secondary', label: `Secondary (${secondarySkillsList.length})` },
            ].map((tab) => {
              const active = tierFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTierFilter(tab.id)}
                  aria-pressed={active}
                  className={`rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-[#22D3EE]/20 to-[#3B82F6]/20 text-[#F8FAFC] shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Domain Showcase */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {skillDomains.map((domain, index) => {
              const visibleSkills = domain.skills.filter((s) =>
                tierFilter === 'all' ? true : s.tier === tierFilter
              );

              if (visibleSkills.length === 0) return null;

              const accent = DOMAIN_ACCENTS[domain.id] || 'cyan';
              const colSpan =
                index === 0
                  ? 'lg:col-span-7'
                  : index === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4';

              return (
                <motion.div
                  key={domain.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className={colSpan}
                >
                  <AuroraCard
                    accent={accent}
                    intensity="medium"
                    className="h-full p-6 sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                          {domain.label}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
                          {domain.description}
                        </p>
                      </div>
                      <span className="rounded-full border border-white/15 bg-[#05060C]/70 px-3 py-1 font-mono text-xs text-[#F8FAFC]">
                        {visibleSkills.length}
                      </span>
                    </div>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {visibleSkills.map((skill) => {
                        const brandColor = SKILL_BRAND_GLOW[skill.iconKey] || '#22D3EE';
                        const isPrimary = skill.tier === 'primary';

                        return (
                          <li
                            key={skill.name}
                            className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-white/10 bg-[#05060C]/65 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#111827]/85"
                          >
                            {/* Subtle brand-colored left accent glow */}
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-2 left-0 w-0.5 rounded-full opacity-60 transition-opacity group-hover:opacity-100"
                              style={{ backgroundColor: brandColor }}
                            />

                            <div className="flex items-center gap-3 pl-1.5 min-w-0">
                              <div
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#090C15] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3"
                                style={{
                                  boxShadow: `0 0 20px -8px ${brandColor}66`,
                                }}
                              >
                                <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                              </div>
                              <div className="min-w-0">
                                <span className="block truncate text-sm font-semibold text-[#F8FAFC]">
                                  {skill.name}
                                </span>
                                <span
                                  className={`block font-mono text-[10px] uppercase tracking-wider ${
                                    isPrimary ? 'text-[#22D3EE]' : 'text-[#C4B5FD]'
                                  }`}
                                >
                                  {skill.tier}
                                </span>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </AuroraCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
