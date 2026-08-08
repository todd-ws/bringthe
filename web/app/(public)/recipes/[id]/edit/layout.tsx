import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Edit Recipe',
  description: 'Edit a recipe on Bring the Diet.',
  robots: { index: false, follow: false },
};

export default function EditRecipeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
