import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import AdmissionWizard from '@/components/forms/AdmissionWizard';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Admission Form — Join Sree Jee Cricket Academy',
  description: 'Apply online in 4 simple steps for Day Scholar or Hostel (₹7,000/month) cricket training under Coach Raj Yadav.',
};

export const dynamic = 'force-dynamic';

export default async function AdmissionPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string }>;
}) {
  const [data, sp] = await Promise.all([getPublicSiteData(), searchParams]);
  const defaultProgram = sp.program === 'hostel' ? 'hostel' : 'day';

  return (
    <PublicShell settings={data.settings}>
      <AdmissionWizard
        batches={data.batches}
        hostelFee={data.settings.fee_rules.hostel_monthly_fee}
        dayFee={data.settings.fee_rules.day_scholar_monthly_fee}
        whatsapp={data.settings.whatsapp}
        isLiveDb={data.isLiveDb}
        defaultProgram={defaultProgram}
      />
    </PublicShell>
  );
}
