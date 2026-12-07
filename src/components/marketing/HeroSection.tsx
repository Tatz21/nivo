'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileText, Send, CheckCircle2 } from 'lucide-react';
import NivoPortalPreview from '@/components/marketing/NivoPortalPreview';
import MagneticButton from '@/components/motion/MagneticButton';
import EnquiryModal from '@/components/forms/EnquiryModal';

export default function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.03em] leading-[1.04] text-zinc-950 dark:text-white text-balance">
              Cultivating Minds.{' '}
              <span className="block text-red-600 dark:text-red-500">
                Powering Careers.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 max-w-xl font-normal leading-relaxed">
              Operating since 2020. Nivó pairs students with dedicated educators for private one-to-one teaching, trains engineers in mentor-led cohorts, places vetted faculty with schools, and powers careers through Resume Studio.
            </p>

            {/* Grounded Commitments */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                <span>Dedicated 1-on-1 Teaching</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                <span>Mentor-Led Cohorts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                <span>Private Vector Resumes</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <MagneticButton>
                <Link
                  href="/resume-studio"
                  className="brand-primary-btn !py-3.5 !px-6 !text-sm !rounded-xl w-full sm:w-auto inline-flex items-center justify-center gap-2.5 shadow-md active:scale-95"
                >
                  <FileText className="w-4 h-4 text-white" />
                  <span>Launch Resume Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="brand-secondary-btn !py-3.5 !px-6 !text-sm !rounded-xl w-full sm:w-auto inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95"
              >
                <Send className="w-4 h-4 text-red-600 dark:text-red-500" />
                <span>Direct Enquiry</span>
              </button>

              <Link
                href="/education"
                className="flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition-colors font-semibold text-center"
              >
                <span>Explore Disciplines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive 3D Liquid Glass Stage */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <NivoPortalPreview />
          </div>

        </div>
      </div>

      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
