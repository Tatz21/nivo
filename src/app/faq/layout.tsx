import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers on Nivó 1-on-1 student tutoring, mentor-led engineering cohorts, institutional faculty vetting, and private Resume Studio.',
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children;
}
