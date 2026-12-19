import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import LegalClient from '@/components/pages/LegalClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Children’s data protection, consent, and privacy policy for Sree Jee Cricket Academy.',
};

export default async function PrivacyPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <LegalClient mode="privacy" email={data.settings.email} phone={data.settings.phone} />
    </PublicShell>
  );
}
