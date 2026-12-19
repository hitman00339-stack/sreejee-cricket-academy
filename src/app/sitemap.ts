import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sreejee.niranshtechnologies.com';
  const routes = [
    '',
    '/about',
    '/programs',
    '/hostel',
    '/gallery',
    '/achievements',
    '/admission',
    '/trial',
    '/contact',
    '/faq',
    '/privacy',
    '/terms',
    '/parent',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/admission' || route === '/trial' ? 0.9 : 0.7,
  }));
}
