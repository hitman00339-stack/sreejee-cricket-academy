export type Lang = 'en' | 'hi';

export interface AcademySettings {
  id: number;
  academy_name: string;
  academy_name_hi: string;
  tagline: string;
  tagline_hi: string;
  logo_url: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  address_hi: string;
  map_link: string;
  map_embed_url: string;
  working_hours: string;
  working_hours_hi: string;
  fee_rules: {
    due_day: number;
    grace_days: number;
    late_fee_amount: number;
    hostel_monthly_fee: number;
    day_scholar_monthly_fee: number;
    admission_fee: number;
    sibling_discount_pct: number;
    allow_immediate_admission_fee: boolean;
  };
  seo_metadata: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface Batch {
  id: string;
  name: string;
  name_hi: string;
  level: string;
  start_time: string;
  end_time: string;
  days: string;
  days_hi: string;
  capacity: number;
  coach_notes: string;
  active: boolean;
}

export interface FeePlan {
  id: string;
  name: string;
  name_hi: string;
  type: 'day' | 'hostel' | 'admission' | 'kit' | 'other';
  amount: number;
  billing_cycle: 'monthly' | 'one_time' | 'quarterly' | 'yearly';
  description: string;
  description_hi: string;
  features: string[];
  active: boolean;
}

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  url: string;
  thumbnail_url?: string;
  caption: string;
  caption_hi: string;
  category: 'training' | 'match' | 'event' | 'hostel';
  sort_order: number;
  active: boolean;
}

export interface NewsAchievement {
  id: string;
  title: string;
  title_hi: string;
  body: string;
  body_hi: string;
  image_url?: string;
  badge: string;
  published_at: string;
  active: boolean;
}

export interface Tournament {
  id: string;
  title: string;
  title_hi: string;
  date: string;
  venue: string;
  venue_hi: string;
  result_summary: string;
  result_summary_hi: string;
  active: boolean;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_name_hi: string;
  role: 'parent' | 'student';
  quote: string;
  quote_hi: string;
  rating: number;
  active: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  question_hi: string;
  answer: string;
  answer_hi: string;
  category: string;
  active: boolean;
}

export interface StudentOfMonth {
  id: string;
  display_name: string;
  month: string;
  reason: string;
  reason_hi: string;
  photo_url?: string;
  active: boolean;
}

export type EnquiryStatus = 'New' | 'Contacted' | 'Trial Booked' | 'Approved' | 'Joined' | 'Rejected';

export interface EnquiryRecord {
  id: string;
  ref_code: string;
  student_name: string;
  dob: string | null;
  age: number | null;
  playing_role: string;
  experience: string;
  parent_name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  program_type: 'day' | 'hostel';
  preferred_batch: string;
  message: string;
  photo_url: string;
  referral_code_used: string;
  consent_terms: boolean;
  consent_comms: boolean;
  consent_ai_calls: boolean;
  consent_timestamp: string | null;
  status: EnquiryStatus;
  lead_source: string;
  notes: string;
  converted_student_id: string | null;
  created_at: string;
  updated_at: string;
}

export type TrialStatus = 'Requested' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface TrialSessionRecord {
  id: string;
  student_name: string;
  parent_name: string;
  phone: string;
  whatsapp: string;
  age: number | null;
  playing_role: string;
  date: string;
  slot: string;
  status: TrialStatus;
  notes: string;
  created_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: 'owner' | 'assistant';
  phone: string;
  active: boolean;
}
