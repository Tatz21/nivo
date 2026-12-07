import Link from 'next/link';
import { ArrowLeft, Compass, FileText } from 'lucide-react';
import LiquidGlassBox from '@/components/ui/LiquidGlassBox';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-xl w-full">
        <LiquidGlassBox tone="crystal" tiltStrength={4} className="p-8 sm:p-12 text-center">
          <div className="space-y-6">
            <div className="font-mono text-sm font-bold tracking-widest uppercase text-red-600 dark:text-red-400">
              404 — Page Not Found
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-[-0.025em] leading-tight">
              This page doesn&apos;t exist.
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-md mx-auto">
              The link may have moved or been mistyped. You can return to the homepage or jump directly to our programs or Resume Studio.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/"
                className="brand-primary-btn !py-3 !px-6 !text-sm !rounded-xl w-full sm:w-auto inline-flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Homepage</span>
              </Link>

              <Link
                href="/services"
                className="brand-secondary-btn !py-3 !px-5 !text-xs !rounded-xl w-full sm:w-auto inline-flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-red-600 dark:text-red-400" />
                <span>All Programs</span>
              </Link>

              <Link
                href="/resume-studio"
                className="brand-secondary-btn !py-3 !px-5 !text-xs !rounded-xl w-full sm:w-auto inline-flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-red-600 dark:text-red-400" />
                <span>Resume Studio</span>
              </Link>
            </div>
          </div>
        </LiquidGlassBox>
      </div>
    </div>
  );
}
