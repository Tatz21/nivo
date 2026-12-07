import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Enquiries',
  description:
    'Connect with Nivó academic coordinators, engineering cohort instructors, or institutional faculty staffing advisors. Operating continuously since 2020.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
