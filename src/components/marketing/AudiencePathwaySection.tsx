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

        {/* Editorial Section Header */}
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

        {/* 3 Distinctly Shaped 3D Liquid Glass Pathway Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">

          {/* BOX 1: ACADEMIC DOSSIER (Asymmetric Notebook Silhouette) */}
          <ScrollReveal delay={40}>
            <LiquidGlassBox
              tone="crystal"
              className="h-full flex flex-col justify-between !rounded-tl-md !rounded-tr-[32px] !rounded-br-[32px] !rounded-bl-[32px] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-5">
                  {/* Top Dossier Index Strip */}
                  <div className="flex items-center justify-between pb-3 border-b border-black/[0.07] dark:border-white/10">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-red-600/12 text-red-600 dark:text-red-400 flex items-center justify-center border border-red-500/20">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold tracking-wide uppercase text-zinc-800 dark:text-zinc-200">
                        Academic Dossier
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-red-600 dark:text-red-400">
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
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10"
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

          {/* BOX 2: ENGINEER WORKSPACE (Crisp Technical IDE Frame) */}
          <ScrollReveal delay={100}>
            <LiquidGlassBox
              tone="obsidian"
              className="h-full flex flex-col justify-between text-left !rounded-xl p-6 sm:p-7"
            >
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-5">
                  {/* IDE Window Bar */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      <span className="ml-1.5 text-[11px] font-mono text-zinc-400">
                        ai-systems.ts
                      </span>
                    </div>
                    <Terminal className="w-4 h-4 text-red-400" />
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
                  <div className="p-3.5 rounded-lg bg-black/60 border border-white/10 font-mono text-[11px] space-y-1 text-zinc-300">
                    <div className="text-zinc-500 text-[10px]">Mentor PR review · vector-search.ts</div>
                    <div className="text-red-400 line-through text-[10px]">{'- const results = await db.query(rawVector);'}</div>
                    <div className="text-emerald-400 font-semibold text-[10px]">{'+ const results = await vectorIndex.query({ topK: 5, minScore: 0.88 });'}</div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {['Next.js', 'Python', 'Rust', 'PostgreSQL', 'Vector Search', 'Redis'].map((tech) => (
                      <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-zinc-200 border border-white/10">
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
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-700 transition-all shadow-md"
                  >
                    <span>View Cohort Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </LiquidGlassBox>
          </ScrollReveal>

          {/* BOX 3: INSTITUTIONAL PASSPORT (Chamfered Crimson-tinted Ledger) */}
          <ScrollReveal delay={160}>
            <LiquidGlassBox
              tone="crimson"
              className="h-full flex flex-col justify-between text-left !rounded-tl-[32px] !rounded-tr-md !rounded-br-[32px] !rounded-bl-md p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-5">
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-sm">
                      <Users className="w-5 h-5" />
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

                  {/* Recessed Audit Ledger */}
                  <div className="rounded-xl bg-black/[0.04] dark:bg-black/35 border border-black/[0.08] dark:border-white/10 divide-y divide-black/[0.06] dark:divide-white/10 text-[11px]">
                    <div className="px-3.5 py-2 flex items-center justify-between font-semibold text-zinc-600 dark:text-zinc-400">
                      <span>Audit Scorecard</span>
                      <span className="text-red-600 dark:text-red-400 font-mono">Top 2% Pass</span>
                    </div>
                    <div className="px-3.5 py-2 flex items-center justify-between text-zinc-800 dark:text-zinc-200">
                      <span>Live 45-Min Teaching Demo</span>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">9.8 / 10</span>
                    </div>
                    <div className="px-3.5 py-2 flex items-center justify-between text-zinc-800 dark:text-zinc-200">
                      <span>Subject Competency Exam</span>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">Passed</span>
                    </div>
                    <div className="px-3.5 py-2 flex items-center justify-between text-zinc-800 dark:text-zinc-200">
                      <span>Degree &amp; Reference Audit</span>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">Verified</span>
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
