import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import HostelClient from '@/components/pages/HostelClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Residential Cricket Hostel (₹7,000/month)',
  description: 'Safe, clean hostel accommodation for ~25 cricket athletes with daily meals, morning & evening coaching, and supervised routine.',
};

export const revalidate = 60;

export default async function HostelPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <HostelClient data={data} />
    </PublicShell>
  );
}
