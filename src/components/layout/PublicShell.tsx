import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import FloatingActions from './FloatingActions';
import type { AcademySettings } from '@/lib/types';

export default function PublicShell({
  settings,
  children,
}: {
  settings: AcademySettings;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader academyName={settings.academy_name} academyNameHi={settings.academy_name_hi} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
      <FloatingActions phone={settings.phone} whatsapp={settings.whatsapp} />
    </div>
  );
}
