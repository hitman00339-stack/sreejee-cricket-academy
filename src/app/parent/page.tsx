import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import ParentPortalClient from '@/components/pages/ParentPortalClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Parent Portal',
  description: 'Sree Jee Cricket Academy Parent Portal shell — Phone + OTP access activates in Phase 2.',
};

export default async function ParentPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <ParentPortalClient whatsapp={data.settings.whatsapp} />
    </PublicShell>
  );
}
