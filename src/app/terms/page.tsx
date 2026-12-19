import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import LegalClient from '@/components/pages/LegalClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Academy rules, fee policy, and hostel discipline guidelines at Sree Jee Cricket Academy.',
};

export default async function TermsPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <LegalClient mode="terms" email={data.settings.email} phone={data.settings.phone} />
    </PublicShell>
  );
}
