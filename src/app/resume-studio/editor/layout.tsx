import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume Editor',
  robots: { index: false, follow: false },
};

export default function ResumeEditorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
