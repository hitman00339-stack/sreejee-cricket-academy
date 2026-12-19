import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_BATCHES,
  DEFAULT_FAQS,
  DEFAULT_FEE_PLANS,
  DEFAULT_GALLERY,
  DEFAULT_SETTINGS,
  DEFAULT_STUDENT_OF_MONTH,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TOURNAMENTS,
} from './defaults';
import { createServerSupabase } from './supabase/server';
import type {
  AcademySettings,
  Batch,
  FaqItem,
  FeePlan,
  GalleryItem,
  NewsAchievement,
  StudentOfMonth,
  Testimonial,
  Tournament,
} from './types';

export interface PublicSiteData {
  settings: AcademySettings;
  batches: Batch[];
  feePlans: FeePlan[];
  gallery: GalleryItem[];
  achievements: NewsAchievement[];
  tournaments: Tournament[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
  studentOfMonth: StudentOfMonth;
  isLiveDb: boolean;
}

/**
 * Loads public CMS data from Sree Jee's isolated Supabase project when configured,
 * otherwise cleanly falls back to static academy defaults (zero crashes before DB setup).
 */
export async function getPublicSiteData(): Promise<PublicSiteData> {
  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      settings: DEFAULT_SETTINGS,
      batches: DEFAULT_BATCHES,
      feePlans: DEFAULT_FEE_PLANS,
      gallery: DEFAULT_GALLERY,
      achievements: DEFAULT_ACHIEVEMENTS,
      tournaments: DEFAULT_TOURNAMENTS,
      testimonials: DEFAULT_TESTIMONIALS,
      faqs: DEFAULT_FAQS,
      studentOfMonth: DEFAULT_STUDENT_OF_MONTH,
      isLiveDb: false,
    };
  }

  try {
    const [
      settingsQ,
      batchesQ,
      feesQ,
      galleryQ,
      newsQ,
      tournamentsQ,
      testimonialsQ,
      faqQ,
      somQ,
    ] = await Promise.all([
      supabase.from('settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('batches').select('*').eq('active', true).order('sort_order', { ascending: true }),
      supabase.from('fee_plans').select('*').eq('active', true).order('sort_order', { ascending: true }),
      supabase.from('gallery_items').select('*').eq('active', true).order('sort_order', { ascending: true }),
      supabase.from('news_achievements').select('*').eq('active', true).order('published_at', { ascending: false }),
      supabase.from('tournaments').select('*').eq('active', true).order('date', { ascending: false }),
      supabase.from('testimonials').select('*').eq('active', true).order('sort_order', { ascending: true }),
      supabase.from('faq_items').select('*').eq('active', true).order('sort_order', { ascending: true }),
      supabase.from('student_of_month').select('*').eq('active', true).order('created_at', { ascending: false }).limit(1).maybeSingle(),
    ]);

    return {
      settings: (settingsQ.data as AcademySettings | null) || DEFAULT_SETTINGS,
      batches: batchesQ.data?.length ? (batchesQ.data as Batch[]) : DEFAULT_BATCHES,
      feePlans: feesQ.data?.length ? (feesQ.data as FeePlan[]) : DEFAULT_FEE_PLANS,
      gallery: galleryQ.data?.length ? (galleryQ.data as GalleryItem[]) : DEFAULT_GALLERY,
      achievements: newsQ.data?.length ? (newsQ.data as NewsAchievement[]) : DEFAULT_ACHIEVEMENTS,
      tournaments: tournamentsQ.data?.length ? (tournamentsQ.data as Tournament[]) : DEFAULT_TOURNAMENTS,
      testimonials: testimonialsQ.data?.length ? (testimonialsQ.data as Testimonial[]) : DEFAULT_TESTIMONIALS,
      faqs: faqQ.data?.length ? (faqQ.data as FaqItem[]) : DEFAULT_FAQS,
      studentOfMonth: (somQ.data as StudentOfMonth | null) || DEFAULT_STUDENT_OF_MONTH,
      isLiveDb: !settingsQ.error,
    };
  } catch {
    return {
      settings: DEFAULT_SETTINGS,
      batches: DEFAULT_BATCHES,
      feePlans: DEFAULT_FEE_PLANS,
      gallery: DEFAULT_GALLERY,
      achievements: DEFAULT_ACHIEVEMENTS,
      tournaments: DEFAULT_TOURNAMENTS,
      testimonials: DEFAULT_TESTIMONIALS,
      faqs: DEFAULT_FAQS,
      studentOfMonth: DEFAULT_STUDENT_OF_MONTH,
      isLiveDb: false,
    };
  }
}
