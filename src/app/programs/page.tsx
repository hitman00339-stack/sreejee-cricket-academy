import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import ProgramsClient from '@/components/pages/ProgramsClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Programs, Batch Timings & Fees',
  description: 'Day Scholar & Residential Hostel (₹7,000/month) cricket training plans, batch timings, admission & kit fees.',
};

export const revalidate = 60;

export default async function ProgramsPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <ProgramsClient data={data} />
    </PublicShell>
  );
}
