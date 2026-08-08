import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Service Unavailable',
  description: 'Bring the Diet is temporarily unavailable. Please try again shortly.',
  robots: { index: false, follow: false },
};

export default function ServiceUnavailableLayout({ children }: { children: React.ReactNode }) {
  return children;
}
