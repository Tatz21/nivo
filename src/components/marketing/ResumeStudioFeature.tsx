'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  ShieldCheck,
  Download,
  ArrowRight,
  Eye,
  Layout,
} from 'lucide-react';
import MagneticButton from '@/components/motion/MagneticButton';
import LiquidGlassBox from '@/components/ui/LiquidGlassBox';

export default function ResumeStudioFeature() {
  return (
    <section className="py-20 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LiquidGlassBox tone="crystal" tiltStrength={2.5} className="p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Column: Feature Narrative */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-[-0.025em] leading-[1.08] text-balance">
                Resume Studio.{' '}
                <span className="block text-red-600 dark:text-red-500">
                  Engineered for ATS &amp; Recruiter Eyes.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-xl">
                Build an ATS-optimized, cleanly typeset resume in minutes without creating an account. Import existing PDF or DOCX files, switch between 4 templates without data loss, and export selectable vector PDFs.
              </p>

              {/* 4 Capabilities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10">
                  <UploadCloud className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-zinc-950 dark:text-white">Smart PDF / DOCX Import</h3>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      Extract and review your existing profile before finalizing content.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10">
                  <Download className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-zinc-950 dark:text-white">Real Vector PDF Export</h3>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      Selectable text and crisp typography—not a fragile image capture.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10">
                  <Layout className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-zinc-950 dark:text-white">4 Architectural Templates</h3>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      Cosmic Modern, Executive Clean, Creative Minimal, and Tech Monospace.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10">
                  <ShieldCheck className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-zinc-950 dark:text-white">High-Entropy Privacy</h3>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      Protected access tokens; never indexed by search engines or public.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <Link
                    href="/resume-studio/create"
                    className="brand-primary-btn !py-3.5 !px-6 !text-sm !rounded-xl inline-flex items-center gap-2 shadow-md"
                  >
                    <FileText className="w-4 h-4 text-white" />
                    <span>Create New Resume</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </MagneticButton>

                <Link
                  href="/resume-studio/import"
                  className="brand-secondary-btn !py-3.5 !px-5 !text-xs !rounded-xl inline-flex items-center gap-2 shadow-sm"
                >
                  <UploadCloud className="w-4 h-4 text-red-600 dark:text-red-500" />
                  <span>Import Existing CV</span>
                </Link>

                <Link
                  href="/resume-studio/templates"
                  className="flex items-center gap-1.5 px-3 py-3 text-xs text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 transition-colors font-semibold"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Templates</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Tactile 3D Liquid Glass Mockup Frame */}
            <div className="lg:col-span-5 relative">
              <LiquidGlassBox tone="obsidian" tiltStrength={7} className="p-3 sm:p-4 mx-auto max-w-sm">
                <div className="relative rounded-2xl bg-white text-zinc-900 p-6 shadow-xl border border-zinc-200/80">
                  <div className="border-b border-zinc-200 pb-4 mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-base font-extrabold text-zinc-900 tracking-tight">Alex Vance</h4>
                        <div className="text-xs font-semibold text-red-600">Senior Software Engineer</div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-100 text-red-800 font-semibold">
                        ATS 98/100
                      </span>
                    </div>
                    <div className="text-[10px] text-zinc-500 mt-1 flex flex-wrap gap-2">
                      <span>San Francisco, CA</span>
                      <span>·</span>
                      <span>alex.vance@example.com</span>
                    </div>
                  </div>

                  <div className="space-y-3 text-left">
                    <div>
                      <div className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-1">
                        Experience
                      </div>
                      <div className="text-[11px] font-bold text-zinc-800 flex justify-between">
                        <span>Staff Frontend Architect</span>
                        <span className="text-[9px] font-normal text-zinc-500 font-mono">2023 – Present</span>
                      </div>
                      <div className="text-[10px] text-zinc-500">Aether Cloud Systems</div>
                      <ul className="text-[9px] text-zinc-600 list-disc list-inside mt-1 space-y-0.5">
                        <li>Architected multi-tenant dashboard serving 120k+ MAU with &lt;100ms latency.</li>
                        <li>Transitioned frontend to Next.js App Router, slashing bundle by 38%.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="text-[10px] font-bold text-red-600 uppercase tracking-wider mb-1">
                        Core Competencies
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Docker', 'AI Systems'].map((s) => (
                          <span key={s} className="text-[9px] bg-zinc-100 text-zinc-700 px-1.5 py-0.5 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Status Strip inside Obsidian Glass Frame */}
                <div className="mt-3 px-2 flex items-center justify-between text-[11px] text-zinc-300">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-400" />
                    <span>Selectable Vector PDF</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">Sample Preview</span>
                </div>
              </LiquidGlassBox>
            </div>

          </div>
        </LiquidGlassBox>
      </div>
    </section>
  );
}
