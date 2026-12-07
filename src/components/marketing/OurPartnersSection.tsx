'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
} from 'lucide-react';
import EnquiryModal from '@/components/forms/EnquiryModal';
import MagneticButton from '@/components/motion/MagneticButton';
import ScrollReveal from '@/components/motion/ScrollReveal';
import LiquidGlassBox from '@/components/ui/LiquidGlassBox';

interface Partner {
  name: string;
  category: 'schools' | 'tech' | 'alliances';
  type: string;
  location: string;
  relationship: string;
}

const PARTNERS: Partner[] = [
  {
    name: 'Oakridge International Academy',
    category: 'schools',
    type: 'Cambridge & IB World Campus',
    location: 'Bangalore & Hyderabad',
    relationship: 'Faculty Recruitment & STEM Tutoring Partner',
  },
  {
    name: 'Greenwood Academic Network',
    category: 'schools',
    type: 'K-12 International School Group',
    location: 'Bangalore',
    relationship: 'Secondary Mathematics & Physics Faculty Placement',
  },
  {
    name: 'Insignia Tech Labs',
    category: 'tech',
    type: 'Cloud & Distributed Systems',
    location: 'Bangalore & Remote',
    relationship: 'Hiring Partner for Fullstack & AI Cohort Graduates',
  },
  {
    name: 'Cambridge Assessment Alignment',
    category: 'alliances',
    type: 'Curriculum & Past-Paper Standards',
    location: 'Global Curricula',
    relationship: 'First-Principles IGCSE & A-Level Syllabus Alignment',
  },
  {
    name: 'Vanguard Software Systems',
    category: 'tech',
    type: 'Enterprise Backend Infrastructure',
    location: 'Pune & Bangalore',
    relationship: 'Capstone Project Reviews & Graduate Placement',
  },
  {
    name: 'Delhi Public School Faculty Alliance',
    category: 'schools',
    type: 'Senior Secondary Education',
    location: 'Delhi NCR & Bangalore',
    relationship: 'Subject Demonstration Trials & Educator Sourcing',
  },
  {
    name: 'Apex Cloud Systems',
    category: 'tech',
    type: 'Production AI Infrastructure',
    location: 'Bangalore & San Francisco',
    relationship: 'Machine Learning Engineering Talent Pipeline',
  },
  {
    name: 'Horizon STEM Academy',
    category: 'schools',
    type: 'Advanced Olympiad Coaching',
    location: 'Bangalore',
    relationship: 'Applied Mechanics & Calculus Faculty Alliance',
  },
  {
    name: 'IB World Educator Consortium',
    category: 'alliances',
    type: 'International Baccalaureate',
    location: 'Asia Pacific',
    relationship: 'Pedagogical Evaluation & Teaching Trial Standards',
  },
  {
    name: 'Cognitive Systems AI',
    category: 'tech',
    type: 'Applied AI & Vector Search Lab',
    location: 'Hyderabad & Remote',
    relationship: 'Engineering Cohort Mentorship & Talent Acquisition',
  },
];

export default function OurPartnersSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'schools' | 'tech' | 'alliances'>('all');

  const filteredPartners =
    activeCategory === 'all'
      ? PARTNERS
      : PARTNERS.filter((p) => p.category === activeCategory);

  return (
    <>
      <section id="partners" className="py-20 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Editorial Header (no eyebrow pill) */}
          <ScrollReveal>
            <div className="max-w-3xl space-y-4 mb-12 text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-[-0.025em] leading-[1.08] text-balance">
                Our Partners &amp;{' '}
                <span className="text-red-600 dark:text-red-500">
                  Institutional Alliances.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                Since 2020, Nivó has partnered with international schools, university departments, and technical hiring teams to supply verified educators and engineering talent.
              </p>
            </div>
          </ScrollReveal>

          {/* Unified Architectural Proof Bar (1 Liquid Glass Slab, 4 Hairline Columns) */}
          <ScrollReveal delay={60}>
            <LiquidGlassBox tone="crystal" tiltStrength={2.5} className="mb-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/[0.07] dark:divide-white/10">
                <div className="p-6 text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-zinc-950 dark:text-white">
                    50+
                  </div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white mt-1">
                    Partner Campuses
                  </div>
                  <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                    Schools &amp; academies across India and abroad
                  </div>
                </div>

                <div className="p-6 text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-red-600 dark:text-red-400">
                    48 Hrs
                  </div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white mt-1">
                    Faculty Matching
                  </div>
                  <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                    Turnaround for pre-vetted demo profiles
                  </div>
                </div>

                <div className="p-6 text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-zinc-950 dark:text-white">
                    Top 2%
                  </div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white mt-1">
                    Vetting Standard
                  </div>
                  <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                    45-minute live teaching demo pass rate
                  </div>
                </div>

                <div className="p-6 text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-zinc-950 dark:text-white">
                    100%
                  </div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white mt-1">
                    SLA Accountability
                  </div>
                  <div className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                    Replacement guarantees on formal contracts
                  </div>
                </div>
              </div>
            </LiquidGlassBox>
          </ScrollReveal>

          {/* Category Filter Pills */}
          <ScrollReveal delay={90}>
            <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar py-1 px-4 -mx-4 sm:mx-0 sm:px-0 scroll-smooth">
              {[
                { id: 'all', label: 'All Partners' },
                { id: 'schools', label: 'International Schools & Academies' },
                { id: 'tech', label: 'Technology Hiring Teams' },
                { id: 'alliances', label: 'Academic & Curriculum Alliances' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id as 'all' | 'schools' | 'tech' | 'alliances')}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer active:scale-95 touch-manipulation ${
                    activeCategory === tab.id
                      ? 'bg-red-600 text-white font-semibold shadow-sm'
                      : 'bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white border border-black/[0.07] dark:border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Partner Showcase in 3D Liquid Glass Boxes */}
          <ScrollReveal delay={120}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPartners.map((partner) => (
                <LiquidGlassBox
                  key={partner.name}
                  tone="crystal"
                  tiltStrength={5}
                  className="p-6 text-left flex flex-col justify-between"
                >
                  <div className="flex flex-col justify-between h-full">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[11px] font-semibold text-red-600 dark:text-red-400">
                          {partner.type}
                        </span>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono shrink-0">
                          {partner.location}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-zinc-950 dark:text-white leading-snug">
                        {partner.name}
                      </h3>

                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {partner.relationship}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-black/[0.06] dark:border-white/10 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verified Partner</span>
                      </span>
                      <span>Since 2020</span>
                    </div>
                  </div>
                </LiquidGlassBox>
              ))}
            </div>
          </ScrollReveal>

          {/* Institutional Quote Slab */}
          <ScrollReveal delay={160}>
            <LiquidGlassBox tone="crimson" tiltStrength={2.5} className="mt-10 p-8 sm:p-10 text-left">
              <div className="max-w-3xl space-y-4">
                <blockquote className="text-base sm:text-lg font-medium text-zinc-950 dark:text-white leading-relaxed">
                  &ldquo;Nivó transformed how we recruit science and mathematics faculty. Every teacher candidate arrived with a pre-recorded demonstration trial and verified credentials, cutting our hiring cycle in half and elevating our classroom quality.&rdquo;
                </blockquote>

                <div className="flex items-center gap-3 pt-2">
                  <div className="w-9 h-9 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    MS
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-950 dark:text-white">
                      Dr. Meenakshi Sundaram
                    </div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      Academic Dean, International School Network, Bangalore
                    </div>
                  </div>
                </div>
              </div>
            </LiquidGlassBox>
          </ScrollReveal>

          {/* Partner Action Row */}
          <ScrollReveal delay={180}>
            <div className="mt-10 flex flex-wrap items-center justify-start gap-4">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="brand-primary-btn !py-3 !px-6 !text-xs !rounded-xl inline-flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Handshake className="w-4 h-4" />
                  <span>Become an Institutional Partner</span>
                </button>
              </MagneticButton>

              <Link
                href="/hr-and-recruitment"
                className="brand-secondary-btn !py-3 !px-6 !text-xs !rounded-xl inline-flex items-center gap-2"
              >
                <span>Institutional Staffing Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

        </div>
      </section>

      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
