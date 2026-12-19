import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import ContactForm from '@/components/forms/ContactForm';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contact Coach Raj Yadav',
  description: 'Reach Sree Jee Cricket Academy by phone, WhatsApp, email, or quick enquiry form.',
};

export const revalidate = 60;

export default async function ContactPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <ContactForm settings={data.settings} isLiveDb={data.isLiveDb} />
    </PublicShell>
  );
}
