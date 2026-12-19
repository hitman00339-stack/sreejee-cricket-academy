import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import FaqClient from '@/components/pages/FaqClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'FAQ — Admissions, Hostel & Coaching',
  description: 'Answers about Sree Jee Cricket Academy admissions, ₹7,000/month hostel, age groups, and free trials.',
};

export const revalidate = 60;

export default async function FaqPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <FaqClient items={data.faqs} whatsapp={data.settings.whatsapp} />
    </PublicShell>
  );
}
