import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Suspense } from 'react';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import RouteProgressBar from '@/components/layout/RouteProgressBar';
import SmoothScrollProvider from '@/components/motion/SmoothScrollProvider';
import RollingCricketProgress from '@/components/motion/RollingCricketProgress';
import { DEFAULT_SETTINGS } from '@/lib/defaults';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sreejee.niranshtechnologies.com';

export const viewport: Viewport = {
  themeColor: '#0B1F3A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: DEFAULT_SETTINGS.seo_metadata.title,
    template: '%s | Sree Jee Cricket Academy',
  },
  description: DEFAULT_SETTINGS.seo_metadata.description,
  keywords: DEFAULT_SETTINGS.seo_metadata.keywords,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Sree Jee Cricket Academy',
    title: DEFAULT_SETTINGS.seo_metadata.title,
    description: DEFAULT_SETTINGS.seo_metadata.description,
    images: [{ url: '/images/hero.jpg', width: 1200, height: 675, alt: 'Sree Jee Cricket Academy turf nets' }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: DEFAULT_SETTINGS.academy_name,
    alternateName: DEFAULT_SETTINGS.academy_name_hi,
    description: DEFAULT_SETTINGS.seo_metadata.description,
    url: siteUrl,
    telephone: DEFAULT_SETTINGS.phone,
    email: DEFAULT_SETTINGS.email,
    image: `${siteUrl}/images/hero.jpg`,
    sport: 'Cricket',
    founder: {
      '@type': 'Person',
      name: 'Raj Yadav ("Sherra")',
      jobTitle: 'Head Coach (Level 1 Certified)',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: DEFAULT_SETTINGS.address,
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Sa 06:00-09:30, Mo-Sa 15:30-18:30, Su 07:00-13:00',
    priceRange: '₹2,000 - ₹7,000 / month',
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <SmoothScrollProvider>
            <Suspense fallback={null}>
              <RouteProgressBar />
            </Suspense>
            <RollingCricketProgress />
            {children}
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
