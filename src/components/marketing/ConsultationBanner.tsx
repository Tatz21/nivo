'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Send, PhoneCall, CheckCircle2, ArrowRight } from 'lucide-react';
import EnquiryModal from '@/components/forms/EnquiryModal';
import MagneticButton from '@/components/motion/MagneticButton';
import ScrollReveal from '@/components/motion/ScrollReveal';
import LiquidGlassBox from '@/components/ui/LiquidGlassBox';

export default function ConsultationBanner() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <LiquidGlassBox tone="crimson" tiltStrength={2.5} className="p-8 sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                {/* Left: Direct Human Headline & Reassurance */}
                <div className="lg:col-span-8 space-y-5 text-left">
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-[-0.025em] leading-[1.12] text-balance">
                    Speak Directly With an Academic Coordinator.{' '}
                    <span className="block text-red-600 dark:text-red-500">
                      No Sales Pressure. Real Guidance.
                    </span>
                  </h2>

                  <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 max-w-2xl font-normal leading-relaxed">
                    Have questions about school syllabus requirements, one-to-one tutor pairing, or technical cohorts? Book a free 15-minute diagnostic consultation to understand your student&apos;s goals and match them with the right educator.
                  </p>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                      <span>Dedicated 1:1 educator matching</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                      <span>Personalized learning diagnostic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                      <span>Zero compulsory lock-in</span>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 justify-center">
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="brand-primary-btn !py-3.5 !px-6 !text-sm !rounded-xl w-full inline-flex items-center justify-center gap-2.5 shadow-md cursor-pointer"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Book Diagnostic Call</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </MagneticButton>

                  <Link
                    href="/contact"
                    className="brand-secondary-btn !py-3.5 !px-6 !text-sm !rounded-xl w-full inline-flex items-center justify-center gap-2 text-center"
                  >
                    <Send className="w-4 h-4 text-red-600 dark:text-red-400" />
                    <span>Send Written Enquiry</span>
                  </Link>

                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center font-mono pt-1">
                    Operating continuously since 2020
                  </p>
                </div>

              </div>
            </LiquidGlassBox>
          </ScrollReveal>
        </div>
      </section>

      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
