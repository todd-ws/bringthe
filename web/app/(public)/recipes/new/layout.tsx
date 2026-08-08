import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'New Recipe',
  description: 'Create a new recipe on Bring the Diet.',
  robots: { index: false, follow: false },
};

export default function NewRecipeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
