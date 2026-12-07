'use client';

import React from 'react';
import {
  ClipboardCheck,
  UserCheck,
  Cpu,
  LineChart,
  ArrowRight,
  Clock,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import ScrollReveal from '@/components/motion/ScrollReveal';
import LiquidGlassBox from '@/components/ui/LiquidGlassBox';

export default function HowItWorksSection() {
  return (
    <section className="py-20 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Header */}
        <ScrollReveal>
          <div className="max-w-3xl space-y-4 mb-14 text-left">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-[-0.025em] leading-[1.08] text-balance">
              Four Practical Steps.{' '}
              <span className="text-red-600 dark:text-red-500">
                From Diagnostic Assessment to Mastery.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              Real learning does not happen through crowded halls or pre-recorded playlists. We build a personalized one-to-one learning roadmap around your student&apos;s syllabus, current strengths, and target outcomes.
            </p>
          </div>
        </ScrollReveal>

        {/* Connected Pipeline of 4 Distinct Box Geometries */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 left-8 right-8 h-px bg-gradient-to-r from-transparent via-red-600/35 to-transparent -translate-y-8 pointer-events-none z-0"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">

            {/* STEP 1: Arched Capsule Top */}
            <ScrollReveal delay={40}>
              <LiquidGlassBox
                tone="crystal"
                padded
                className="h-full flex flex-col justify-between !rounded-t-[36px] !rounded-b-xl"
              >
                <div className="flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-full bg-red-600/10 text-red-600 dark:text-red-400 flex items-center justify-center border border-red-500/20">
                        <ClipboardCheck className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/10">
                        <Clock className="w-3 h-3 text-red-600 dark:text-red-400" />
                        <span>45 min</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white leading-snug">
                      Root-Cause Diagnostic
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      We sit down one-on-one with the student to review their conceptual grasp, exam targets, learning style, and specific stumbling blocks.
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-black/[0.06] dark:border-white/10 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                      <span className="text-[11px]">Pinpoints individual learning gaps</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                      <span className="text-[11px]">Evaluates problem-solving intuition</span>
                    </div>
                  </div>
                </div>
              </LiquidGlassBox>
            </ScrollReveal>

            {/* STEP 2: Sharp Architectural Crimson Slab */}
            <ScrollReveal delay={80}>
              <LiquidGlassBox
                tone="crimson"
                padded
                className="h-full flex flex-col justify-between lg:-translate-y-2 !rounded-xl"
              >
                <div className="flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-sm">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-red-600 dark:text-red-400">
                        Top 2% Vetted
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white leading-snug">
                      Dedicated Teacher Match
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      One teacher dedicated to one student. We match based on syllabus requirements and teaching demeanor—you meet before confirming.
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-black/[0.06] dark:border-white/10 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                      <span className="text-[11px]">Academic credential verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                      <span className="text-[11px]">Personal 1:1 fit trial</span>
                    </div>
                  </div>
                </div>
              </LiquidGlassBox>
            </ScrollReveal>

            {/* STEP 3: Diagonal Chamfered Box */}
            <ScrollReveal delay={120}>
              <LiquidGlassBox
                tone="crystal"
                padded
                className="h-full flex flex-col justify-between !rounded-tl-[32px] !rounded-br-[32px] !rounded-tr-lg !rounded-bl-lg"
              >
                <div className="flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-lg bg-red-600/10 text-red-600 dark:text-red-400 flex items-center justify-center border border-red-500/20">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/10">
                        <Zap className="w-3 h-3 text-amber-500" />
                        <span>Live Dialogue</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white leading-snug">
                      Active Problem Solving
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      No passive video watching or crowd lectures. Every session is a one-to-one dialogue tackling problems out loud with immediate guidance.
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-black/[0.06] dark:border-white/10 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                      <span className="text-[11px]">Real-time feedback loops</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                      <span className="text-[11px]">Guided derivations &amp; exercises</span>
                    </div>
                  </div>
                </div>
              </LiquidGlassBox>
            </ScrollReveal>

            {/* STEP 4: Obsidian Milestone Plaque */}
            <ScrollReveal delay={160}>
              <LiquidGlassBox
                tone="obsidian"
                padded
                className="h-full flex flex-col justify-between lg:-translate-y-2 text-white !rounded-2xl"
              >
                <div className="flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-white/10 text-red-400 flex items-center justify-center border border-white/15">
                        <LineChart className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-md border border-emerald-500/25">
                        Monthly Report
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug">
                      Transparent Progress
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      Parents, students, and cohort members receive monthly diagnostic progress reports with measurable concept mastery benchmarks.
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-white/10 space-y-1.5 text-xs text-zinc-300 font-mono">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-zinc-400">Concept Mastery</span>
                      <span className="text-emerald-400 font-bold">Audited</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-zinc-400">Next Target Exam</span>
                      <span className="text-white font-bold">Planned</span>
                    </div>
                  </div>
                </div>
              </LiquidGlassBox>
            </ScrollReveal>

          </div>
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-12 text-center">
            <Link
              href="/education"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
            >
              <span>Read more about our diagnostic assessment methods</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
