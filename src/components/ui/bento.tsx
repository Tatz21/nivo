"use client";

import React from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { ArrowRight, GraduationCap, Briefcase, Users, FileText, ShieldCheck } from "lucide-react";
import LiquidGlassBox from "@/components/ui/LiquidGlassBox";

export interface BentoCardProps {
  tone?: "crystal" | "obsidian" | "crimson";
  className?: string;
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  graphic?: React.ReactNode;
  href?: string;
  ctaText?: string;
}

export function BentoCard({
  tone = "crystal",
  className = "",
  eyebrow,
  title,
  description,
  graphic,
  href,
  ctaText = "Explore Pillar",
}: BentoCardProps) {
  const isObsidian = tone === "obsidian";

  const innerCard = (
    <LiquidGlassBox
      tone={tone}
      tiltStrength={4}
      className="h-full overflow-hidden flex flex-col justify-between"
    >
      <div className="flex flex-col justify-between h-full">
        {/* Visual Graphic Layer */}
        <div className="relative h-56 sm:h-64 w-full shrink-0 overflow-hidden rounded-t-[inherit]">
          {graphic}
          <div
            aria-hidden="true"
            className={clsx(
              "absolute inset-0 pointer-events-none",
              isObsidian
                ? "bg-gradient-to-t from-[#0C0D12] via-[#0C0D12]/35 to-transparent"
                : "bg-gradient-to-t from-white/95 via-white/25 to-transparent dark:from-[#0d0d11]/95 dark:via-[#0d0d11]/30 dark:to-transparent"
            )}
          />
        </div>

        {/* Narrative Content */}
        <div className="relative p-6 sm:p-7 flex flex-col justify-between flex-grow">
          <div>
            <div className="text-[11px] font-bold tracking-wider uppercase text-red-600 dark:text-red-400 mb-2 flex items-center gap-1.5">
              {eyebrow}
            </div>
            <h3
              className={clsx(
                "text-xl font-bold tracking-tight transition-colors",
                isObsidian
                  ? "text-white group-hover:text-red-400"
                  : "text-zinc-950 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400"
              )}
            >
              {title}
            </h3>
            <p
              className={clsx(
                "mt-2 text-xs sm:text-sm leading-relaxed",
                isObsidian ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-300"
              )}
            >
              {description}
            </p>
          </div>

          {href && (
            <div
              className={clsx(
                "pt-4 mt-5 border-t flex items-center justify-between text-xs font-semibold transition-colors",
                isObsidian
                  ? "border-white/10 text-white group-hover:text-red-400"
                  : "border-black/[0.06] dark:border-white/10 text-zinc-950 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400"
              )}
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </div>
      </div>
    </LiquidGlassBox>
  );

  if (href) {
    return (
      <Link href={href} className={clsx("block h-full", className)}>
        {innerCard}
      </Link>
    );
  }

  return <div className={className}>{innerCard}</div>;
}

/**
 * Nivó Service Architecture Bento Grid
 * Presents the 4 Pillars + Operating Ethos in an asymmetric 6-column layout.
 */
export default function FUIBentoGridDark() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Editorial Section Header (no eyebrow pill) */}
      <div className="text-left space-y-4 mb-12 max-w-3xl">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.025em] leading-[1.08] text-zinc-950 dark:text-white text-balance">
          Four Core Pillars of{' '}
          <span className="text-red-600 dark:text-red-500">
            Excellence &amp; Growth.
          </span>
        </h2>

        <p className="max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
          From foundational one-to-one tuition to intensive cloud engineering cohorts, verified educator placement, and ATS resume engineering.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
        <BentoCard
          tone="crystal"
          eyebrow={
            <>
              <GraduationCap className="w-3.5 h-3.5" />
              <span>1-on-1 Student Tutoring</span>
            </>
          }
          title="Dedicated One-to-One Academic Teaching"
          description="One verified educator dedicated to one student. Tailored diagnostic roadmaps for Cambridge, IB, CBSE, and university STEM examinations."
          graphic={
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop')",
              }}
            />
          }
          href="/education"
          ctaText="Explore 1-on-1 Programs"
          className="lg:col-span-3"
        />

        <BentoCard
          tone="obsidian"
          eyebrow={
            <>
              <Briefcase className="w-3.5 h-3.5" />
              <span>Technical Mastery</span>
            </>
          }
          title="Software Engineering & AI Systems Cohorts"
          description="Intensive mentor-led tracks in modern web architecture, production LLM pipelines, vector databases, and scalable distributed microservices."
          graphic={
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop')",
              }}
            />
          }
          href="/professional-courses"
          ctaText="View Course Tracks"
          className="lg:col-span-3"
        />

        <BentoCard
          tone="crystal"
          eyebrow={
            <>
              <Users className="w-3.5 h-3.5" />
              <span>Institutional Staffing</span>
            </>
          }
          title="Verified Educators & Technical Trainers"
          description="Sourcing and vetting verified educators, university faculty, and specialized instructors with demonstrated mock-teaching trials."
          graphic={
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop')",
              }}
            />
          }
          href="/hr-and-recruitment"
          ctaText="Staffing Solutions"
          className="lg:col-span-2"
        />

        <BentoCard
          tone="crimson"
          eyebrow={
            <>
              <FileText className="w-3.5 h-3.5" />
              <span>Career Tooling</span>
            </>
          }
          title="Nivó Resume Studio"
          description="First-party ATS-engineered workspace. Zero account friction, PDF/DOCX parsing, 4 architectural templates, and selectable vector PDF export."
          graphic={
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop')",
              }}
            />
          }
          href="/resume-studio"
          ctaText="Launch Resume Studio"
          className="lg:col-span-2"
        />

        <BentoCard
          tone="crystal"
          eyebrow={
            <>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Operating Ethos</span>
            </>
          }
          title="Privacy by Architecture & Verified SLAs"
          description="Continuous operations since 2020. No public search scraping, high-entropy tokens, and milestone-audited institutional partnerships."
          graphic={
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop')",
              }}
            />
          }
          href="/about"
          ctaText="Our Ethos & Story"
          className="lg:col-span-2"
        />
      </div>
    </div>
  );
}
