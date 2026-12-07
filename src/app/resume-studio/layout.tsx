import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume Studio — ATS-Engineered Vector PDF Builder',
  description:
    'Create an ATS-optimized resume in minutes with zero account friction, PDF/DOCX import, 4 architectural templates, and selectable vector PDF export.',
};

export default function ResumeStudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
