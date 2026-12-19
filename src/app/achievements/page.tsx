import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import AchievementsClient from '@/components/pages/AchievementsClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Achievements & Tournaments',
  description: 'Tournament results, player highlights, and Student of the Month at Sree Jee Cricket Academy.',
};

export const revalidate = 60;

export default async function AchievementsPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <AchievementsClient data={data} />
    </PublicShell>
  );
}
