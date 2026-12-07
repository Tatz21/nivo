'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Users,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileCheck2,
  Terminal,
} from 'lucide-react';
import ScrollReveal from '@/components/motion/ScrollReveal';
import LiquidGlassBox from '@/components/ui/LiquidGlassBox';

export default function AudiencePathwaySection() {
  return (
    <section className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header (no eyebrow pill) */}
        <ScrollReveal>
          <div className="max-w-3xl space-y-4 mb-14 text-left">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-[-0.025em] leading-[1.08] text-balance">
              Built for Learners, Engineers,{' '}
              <span className="text-red-600 dark:text-red-500">
                and Academic Institutions.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              Every learner and partner has distinct goals. Each pathway runs with its own vetted faculty, instruction format, and accountability standard.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Sculpted 3D Liquid Glass Pathway Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">

          {/* BOX 1: ONE-TO-ONE STUDENT TUTORING */}
          <ScrollReveal delay={40}>
            <LiquidGlassBox tone="crystal" padded className="h-full flex flex-col justify-between">
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-red-600/10 text-red-600 dark:text-red-400 flex items-center justify-center border border-red-500/20">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-red-600 dark:text-red-400 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20">
                      1-on-1 Teaching
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white leading-snug">
                      One-to-One Student Tutoring
                    </h3>
                    <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mt-1">
                      Cambridge, IB, CBSE, and University STEM
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['Pure Math', 'Mechanics', 'Physics', 'Organic Chem', 'Computer Science'].map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    One verified educator dedicated to one student. We identify conceptual roadblocks, work through derivations step by step, and pace every session around the student.
                  </p>

                  <div className="pt-3 border-t border-black/[0.06] dark:border-white/10 space-y-2">
                    {[
                      'Undivided 1:1 pairing with a vetted subject specialist',
                      'Diagnostic roadmap targeting individual concept gaps',
                      'Past-paper problem sets and exam technique',
                    ].map((pt) => (
                      <div key={pt} className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-7">
                  <Link
                    href="/education"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-zinc-950 dark:text-white bg-black/[0.05] dark:bg-white/[0.08] hover:bg-red-600 hover:text-white dark:hover:bg-red-600 transition-all border border-black/[0.08] dark:border-white/10"
                  >
                    <span>Explore 1-on-1 Tutoring</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </LiquidGlassBox>
          </ScrollReveal>

          {/* BOX 2: MODERN SOFTWARE & AI SYSTEMS (OBSIDIAN LIQUID GLASS) */}
          <ScrollReveal delay={100}>
            <LiquidGlassBox tone="obsidian" padded className="h-full flex flex-col justify-between text-left">
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-red-400" />
                      <span className="text-xs font-semibold text-zinc-300">
                        Engineering Cohorts
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">
                      ai-systems
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      Modern Software &amp; AI Systems
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Production Fullstack, Cloud Architecture, and LLM Pipelines
                    </p>
                  </div>

                  {/* Real PR Diff Snippet */}
                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 font-mono text-[11px] space-y-1 text-zinc-300">
                    <div className="text-zinc-500 text-[10px]">Mentor PR review · vector-search.ts</div>
                    <div className="text-red-400 line-through text-[10px]">{'- const results = await db.query(rawVector);'}</div>
                    <div className="text-emerald-400 font-semibold text-[10px]">{'+ const results = await vectorIndex.query({ topK: 5, minScore: 0.88 });'}</div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['Next.js', 'Python', 'Rust', 'PostgreSQL', 'Vector Search', 'Redis'].map((tech) => (
                      <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.06] text-zinc-200 border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    Built for developers mastering real production systems. Ship scalable services and receive line-by-line pull request reviews from staff engineers.
                  </p>

                  <div className="pt-3 border-t border-white/10 space-y-2">
                    {[
                      'Live mentor code reviews on real GitHub repositories',
                      'System design simulations modeled on senior rounds',
                      'Resume Studio integration to showcase verified work',
                    ].map((pt) => (
                      <div key={pt} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-7">
                  <Link
                    href="/professional-courses"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-700 transition-all shadow-md"
                  >
                    <span>View Cohort Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </LiquidGlassBox>
          </ScrollReveal>

          {/* BOX 3: VERIFIED FACULTY STAFFING & AUDITS */}
          <ScrollReveal delay={160}>
            <LiquidGlassBox tone="crystal" padded className="h-full flex flex-col justify-between text-left">
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-5">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-black/[0.05] dark:bg-white/[0.08] text-red-600 dark:text-red-400 flex items-center justify-center border border-black/[0.08] dark:border-white/10">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 inline-flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>SLA Guaranteed</span>
                      </span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono block mt-1">
                        48-Hour Response
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white leading-snug">
                      Verified Faculty Staffing &amp; Audits
                    </h3>
                    <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mt-1">
                      Educator Recruitment, Micro-Teaching Trials &amp; Subject Testing
                    </p>
                  </div>

                  {/* Audit Scorecard */}
                  <div className="p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/10 space-y-2 text-xs">
                    <div className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 flex items-center justify-between">
                      <span>Audit Scorecard</span>
                      <span className="text-red-600 dark:text-red-400 font-mono font-bold">Top 2% Pass</span>
                    </div>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between text-zinc-800 dark:text-zinc-200">
                        <span>Live 45-Min Teaching Demo</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">9.8 / 10</span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-800 dark:text-zinc-200">
                        <span>Subject Competency Exam</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">Passed</span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-800 dark:text-zinc-200">
                        <span>Degree &amp; Reference Audit</span>
                        <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">Verified</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    Hiring teachers who combine subject mastery with classroom command is hard. We pre-vet every educator through live demonstration trials before introducing them to your committee.
                  </p>

                  <div className="pt-3 border-t border-black/[0.06] dark:border-white/10 space-y-2">
                    {[
                      'Pre-vetted faculty for primary, secondary, and college terms',
                      'Demonstration scorecards delivered before interviews',
                      'Replacement guarantees on formal staffing contracts',
                    ].map((pt) => (
                      <div key={pt} className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                        <FileCheck2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-7">
                  <Link
                    href="/hr-and-recruitment"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-zinc-950 dark:text-white bg-black/[0.05] dark:bg-white/[0.08] hover:bg-zinc-950 hover:text-white dark:hover:bg-red-600 transition-all border border-black/[0.08] dark:border-white/10"
                  >
                    <span>Institutional Staffing Desk</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </LiquidGlassBox>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
