'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Code2, FileText } from 'lucide-react';
import LottiePlayer from '@/components/animations/LottiePlayer';
import LiquidGlassBox from '@/components/ui/LiquidGlassBox';
import studentAnimationData from '@/lib/animations/student_transparent.json';

export default function NivoPortalPreview() {
  return (
    <div className="w-full flex items-center justify-center relative select-none py-4">
      {/* Subtle crimson ambient light behind the glass stage */}
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-red-600/15 dark:bg-red-600/20 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="relative w-full max-w-[460px]">
        {/* Main 3D Liquid Glass Stage */}
        <LiquidGlassBox
          tone="crystal"
          tiltStrength={5}
          className="p-4 sm:p-6 overflow-visible"
        >
          <div className="w-full aspect-square flex items-center justify-center relative">
            <LottiePlayer
              animationData={studentAnimationData}
              loop
              autoplay
              className="w-full h-full filter drop-shadow-[0_20px_45px_rgba(220,38,38,0.22)] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </LiquidGlassBox>

        {/* Little 3D Liquid Glass Box 1: Top-Left */}
        <Link
          href="/education"
          className="hidden sm:block absolute -top-4 -left-6 z-30"
        >
          <LiquidGlassBox
            tone="crystal"
            tiltStrength={10}
            className="px-3.5 py-2.5 rounded-2xl hover:border-red-500/40"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-red-600/12 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-zinc-950 dark:text-white leading-tight">
                  1-on-1 Tutoring
                </div>
                <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  Cambridge · IB · STEM
                </div>
              </div>
            </div>
          </LiquidGlassBox>
        </Link>

        {/* Little 3D Liquid Glass Box 2: Mid-Right */}
        <Link
          href="/professional-courses"
          className="hidden sm:block absolute top-1/2 -right-6 -translate-y-1/2 z-30"
        >
          <LiquidGlassBox
            tone="obsidian"
            tiltStrength={10}
            className="px-3.5 py-2.5 rounded-2xl hover:border-red-500/50"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-red-600/20 text-red-400 flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white leading-tight">
                  Tech Cohorts
                </div>
                <div className="text-[11px] text-zinc-400">
                  Fullstack & AI Systems
                </div>
              </div>
            </div>
          </LiquidGlassBox>
        </Link>

        {/* Little 3D Liquid Glass Box 3: Bottom-Left */}
        <Link
          href="/resume-studio"
          className="hidden sm:block absolute -bottom-4 left-4 z-30"
        >
          <LiquidGlassBox
            tone="crimson"
            tiltStrength={10}
            className="px-3.5 py-2.5 rounded-2xl"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-zinc-950 dark:text-white leading-tight">
                  Resume Studio
                </div>
                <div className="text-[11px] text-zinc-600 dark:text-zinc-300">
                  Vector PDF · Private
                </div>
              </div>
            </div>
          </LiquidGlassBox>
        </Link>
      </div>
    </div>
  );
}
