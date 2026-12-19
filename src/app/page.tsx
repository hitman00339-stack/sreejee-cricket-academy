import PublicShell from '@/components/layout/PublicShell';
import HomeClient from '@/components/home/HomeClient';
import { getPublicSiteData } from '@/lib/data';

export const revalidate = 60;

export default async function HomePage() {
  const data = await getPublicSiteData();
  return (
    <PublicShell settings={data.settings}>
      <HomeClient data={data} />
    </PublicShell>
  );
}
