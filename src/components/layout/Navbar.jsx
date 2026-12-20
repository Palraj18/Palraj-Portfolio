import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { FileText, Menu, X } from 'lucide-react';
import { Monogram } from '../ui/Monogram';
import { profile } from '../../data/profile';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onSelectSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 24;
    setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
  });

  useEffect(() => {
    if (!mobileOpen) return;

    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    if (id && onSelectSection) {
      onSelectSection(id);
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#22D3EE] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#05060C]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`relative mx-auto max-w-6xl overflow-hidden rounded-2xl border transition-all duration-300 ${
            scrolled
              ? 'border-slate-300/18 bg-[#090C15]/82 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.9),0_0_32px_-16px_rgba(34,211,238,0.2)] backdrop-blur-xl'
              : 'border-slate-400/12 bg-[#090C15]/62 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.75)] backdrop-blur-lg'
          }`}
        >
          {/* Top luminous hairline & scroll progress */}
          <div aria-hidden="true" className="h-[2px] w-full bg-white/[0.04]">
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]"
              style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
            />
          </div>

          <div className="flex h-15 items-center justify-between px-4 sm:px-5">
            {/* Brand */}
            <a
              href="#home"
              onClick={() => handleLinkClick('home')}
              className="group flex items-center gap-3 rounded-xl py-1 pr-2"
              aria-label={`${profile.brand} Home`}
            >
              <Monogram
                size={34}
                className="transition-transform duration-200 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-display text-sm font-bold tracking-wider text-[#F8FAFC]">
                  {profile.brand}
                </span>
                <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#94A3B8] sm:block">
                  {profile.concept}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Primary Navigation" className="relative hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#F8FAFC]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'nav-active-pill'}
                        className="absolute inset-0 z-0 rounded-xl border border-[#22D3EE]/35 bg-gradient-to-r from-[#22D3EE]/14 to-[#8B5CF6]/14 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Desktop Resume Action */}
            <div className="hidden items-center lg:flex">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-gradient-to-r from-[#22D3EE]/15 to-[#3B82F6]/15 px-4 py-2 text-sm font-medium text-[#F8FAFC] shadow-[0_0_24px_-8px_rgba(34,211,238,0.4)] transition-all hover:border-[#22D3EE]/65 hover:shadow-[0_0_28px_-4px_rgba(34,211,238,0.55)]"
              >
                <FileText className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center lg:hidden">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/20 bg-[#111827]/80 text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile Navigation"
              className="border-t border-slate-400/15 bg-[#090C15]/95 px-4 py-4 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={`#${item.id}`}
                      onClick={() => handleLinkClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#22D3EE]/35 bg-[#22D3EE]/12 text-[#F8FAFC]'
                          : 'text-[#94A3B8] hover:bg-[#111827] hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#22D3EE]/40 bg-gradient-to-r from-[#22D3EE]/15 to-[#3B82F6]/15 px-4 py-2.5 text-sm font-medium text-[#F8FAFC]"
                >
                  <FileText className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
