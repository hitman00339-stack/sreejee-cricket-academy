import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import TrialForm from '@/components/forms/TrialForm';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Book a Free Trial Session',
  description: 'Reserve a free net session with Coach Raj Yadav ("Sherra") at Sree Jee Cricket Academy.',
};

export const revalidate = 60;

export default async function TrialPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <TrialForm whatsapp={data.settings.whatsapp} isLiveDb={data.isLiveDb} />
    </PublicShell>
  );
}
