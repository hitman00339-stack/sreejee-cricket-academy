import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import AboutClient from '@/components/pages/AboutClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Coach Raj Yadav (Sherra)',
  description: 'Meet Coach Raj Yadav ("Sherra"), Level 1 Certified Cricket Coach with 5+ years of mentoring experience beyond certification.',
};

export const revalidate = 60;

export default async function AboutPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <AboutClient data={data} />
    </PublicShell>
  );
}
