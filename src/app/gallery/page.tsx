import type { Metadata } from 'next';
import PublicShell from '@/components/layout/PublicShell';
import GalleryClient from '@/components/pages/GalleryClient';
import { getPublicSiteData } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Gallery — Training, Matches & Hostel',
  description: 'Explore training sessions, weekend matches, fitness drills, and hostel photos from Sree Jee Cricket Academy.',
};

export const revalidate = 60;

export default async function GalleryPage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <GalleryClient items={data.gallery} />
    </PublicShell>
  );
}
