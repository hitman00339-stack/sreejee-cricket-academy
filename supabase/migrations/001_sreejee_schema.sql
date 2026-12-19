-- ============================================================================
-- SREE JEE CRICKET ACADEMY — COMPLETE SUPABASE POSTGRES MIGRATION (ISOLATED)
-- Version: 001_sreejee_schema.sql
--
-- IMPORTANT: Run this ONLY inside a NEW, SEPARATE Supabase project created
-- exclusively for Sree Jee Cricket Academy. Never share a database with any
-- other business or website.
--
-- Security Design:
-- - Every public table has Row Level Security (RLS) enabled.
-- - Uses private schema `app_private` for SECURITY DEFINER auth helpers.
-- - Never uses deprecated auth.role() or unsafe user_metadata JWT claims.
-- - Uses TO anon / TO authenticated + explicit ownership/role predicates.
-- - All UPDATE policies include both USING and WITH CHECK clauses.
-- - Foreign key columns are indexed for fast queries.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Dedicated non-exposed schema for internal RLS helper functions
CREATE SCHEMA IF NOT EXISTS app_private;
REVOKE ALL ON SCHEMA app_private FROM PUBLIC;
GRANT USAGE ON SCHEMA app_private TO authenticated, anon;

-- Generic updated_at trigger function
CREATE OR REPLACE FUNCTION app_private.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

-- ============================================================================
-- 1. ADMIN USERS (RBAC: owner | assistant)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'assistant' CHECK (role IN ('owner', 'assistant')),
  phone TEXT DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_admin_users_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- Helper: Is current user an active academy admin (owner or assistant)?
CREATE OR REPLACE FUNCTION app_private.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users a
    WHERE a.id = (SELECT auth.uid())
      AND a.active = true
  );
$$;

-- Helper: Is current user an active academy owner?
CREATE OR REPLACE FUNCTION app_private.is_owner()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users a
    WHERE a.id = (SELECT auth.uid())
      AND a.active = true
      AND a.role = 'owner'
  );
$$;

REVOKE ALL ON FUNCTION app_private.is_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION app_private.is_owner() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION app_private.is_admin() TO authenticated, anon;
GRANT EXECUTE ON FUNCTION app_private.is_owner() TO authenticated, anon;

-- ============================================================================
-- 2. SETTINGS (SINGLETON CMS + FEE RULES + AUTOMATION TOGGLES + SEO)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.settings (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  academy_name TEXT NOT NULL DEFAULT 'Sree Jee Cricket Academy',
  academy_name_hi TEXT NOT NULL DEFAULT 'श्री जी क्रिकेट अकादमी',
  tagline TEXT NOT NULL DEFAULT 'Building Disciplined Cricketers, Beyond Certification.',
  tagline_hi TEXT NOT NULL DEFAULT 'सर्टिफिकेशन से आगे बढ़कर, अनुशासित क्रिकेटरों का निर्माण।',
  logo_url TEXT DEFAULT '',
  phone TEXT NOT NULL DEFAULT '+91 99999 99999',
  whatsapp TEXT NOT NULL DEFAULT '919999999999',
  email TEXT NOT NULL DEFAULT 'coach@sreejeecricket.com',
  address TEXT NOT NULL DEFAULT 'Sree Jee Cricket Ground, Near City Sports Complex (Update in Admin Settings)',
  address_hi TEXT NOT NULL DEFAULT 'श्री जी क्रिकेट ग्राउंड, सिटी स्पोर्ट्स कॉम्प्लेक्स के पास (एडमिन सेटिंग्स में अपडेट करें)',
  map_link TEXT DEFAULT 'https://maps.google.com/?q=India',
  map_embed_url TEXT DEFAULT '',
  working_hours TEXT NOT NULL DEFAULT 'Mon–Sat: 6:00 AM – 9:30 AM & 3:30 PM – 6:30 PM | Sun: Match Day',
  working_hours_hi TEXT NOT NULL DEFAULT 'सोम–शनि: सुबह 6:00 – 9:30 और शाम 3:30 – 6:30 | रवि: मैच डे',
  fee_rules JSONB NOT NULL DEFAULT '{
    "due_day": 5,
    "grace_days": 3,
    "late_fee_amount": 100,
    "hostel_monthly_fee": 7000,
    "day_scholar_monthly_fee": 2000,
    "admission_fee": 1500,
    "sibling_discount_pct": 10,
    "allow_immediate_admission_fee": false
  }'::jsonb,
  quiet_hours JSONB NOT NULL DEFAULT '{
    "messages_start_hour_ist": 9,
    "messages_end_hour_ist": 20,
    "calls_start_hour_ist": 10,
    "calls_end_hour_ist": 19,
    "max_reminders_per_day": 1
  }'::jsonb,
  automation_toggles JSONB NOT NULL DEFAULT '{
    "fee_reminders": true,
    "ai_voice_calls": false,
    "absence_followup": true,
    "birthday_wishes": true,
    "enquiry_autoreply": true,
    "daily_coach_summary": true,
    "monthly_invoice_gen": true
  }'::jsonb,
  message_templates JSONB NOT NULL DEFAULT '{}'::jsonb,
  seo_metadata JSONB NOT NULL DEFAULT '{
    "title": "Sree Jee Cricket Academy | Coach Raj Yadav (Sherra) | Hostel & Day Training",
    "description": "Join Sree Jee Cricket Academy coached by Level 1 certified Coach Raj Yadav (Sherra) with 5+ years experience. Day scholar & hostel training (₹7,000/month) for ages 8–22.",
    "keywords": ["cricket academy", "Sree Jee Cricket Academy", "Raj Yadav Sherra", "hostel cricket academy", "cricket coaching"]
  }'::jsonb,
  languages TEXT[] NOT NULL DEFAULT ARRAY['en', 'hi'],
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_settings_updated_at
  BEFORE UPDATE ON public.settings
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ============================================================================
-- 3. BATCHES
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_hi TEXT DEFAULT '',
  level TEXT NOT NULL DEFAULT 'All Levels',
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  days TEXT NOT NULL DEFAULT 'Mon–Sat',
  days_hi TEXT DEFAULT 'सोम–शनि',
  capacity INTEGER NOT NULL DEFAULT 25 CHECK (capacity > 0),
  coach_notes TEXT DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_batches_updated_at
  BEFORE UPDATE ON public.batches
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ============================================================================
-- 4. PARENTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.parents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT DEFAULT '',
  email TEXT DEFAULT '',
  address TEXT DEFAULT '',
  opt_out_whatsapp BOOLEAN NOT NULL DEFAULT false,
  opt_out_email BOOLEAN NOT NULL DEFAULT false,
  opt_out_calls BOOLEAN NOT NULL DEFAULT false,
  consent_records JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_parents_phone ON public.parents(phone);
CREATE INDEX IF NOT EXISTS idx_parents_email ON public.parents(email);

CREATE TRIGGER trg_parents_updated_at
  BEFORE UPDATE ON public.parents
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

CREATE OR REPLACE FUNCTION app_private.current_parent_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT p.id FROM public.parents p
  WHERE p.auth_user_id = (SELECT auth.uid())
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION app_private.current_parent_id() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION app_private.current_parent_id() TO authenticated;

-- ============================================================================
-- 5. STUDENTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  dob DATE,
  age SMALLINT CHECK (age IS NULL OR (age >= 5 AND age <= 30)),
  playing_role TEXT DEFAULT 'All-Rounder',
  experience_level TEXT DEFAULT 'Beginner',
  batch_id UUID REFERENCES public.batches(id) ON DELETE SET NULL,
  type TEXT NOT NULL DEFAULT 'day' CHECK (type IN ('day', 'hostel')),
  photo_url TEXT DEFAULT '',
  joining_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'left')),
  parent_id UUID REFERENCES public.parents(id) ON DELETE SET NULL,
  kit_notes TEXT DEFAULT '',
  referral_code_used TEXT DEFAULT '',
  referral_code TEXT UNIQUE,
  lead_source TEXT DEFAULT 'direct',
  monthly_fee_override NUMERIC(10, 2),
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_students_parent_id ON public.students(parent_id);
CREATE INDEX IF NOT EXISTS idx_students_batch_id ON public.students(batch_id);
CREATE INDEX IF NOT EXISTS idx_students_status_type ON public.students(status, type);

CREATE TRIGGER trg_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ============================================================================
-- 6. ENQUIRIES & ADMISSIONS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref_code TEXT UNIQUE DEFAULT ('SJ-' || UPPER(SUBSTRING(REPLACE(gen_random_uuid()::TEXT, '-', ''), 1, 6))),
  student_name TEXT NOT NULL,
  dob DATE,
  age SMALLINT CHECK (age IS NULL OR (age >= 5 AND age <= 30)),
  playing_role TEXT DEFAULT 'All-Rounder',
  experience TEXT DEFAULT 'Beginner',
  parent_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT DEFAULT '',
  email TEXT DEFAULT '',
  address TEXT DEFAULT '',
  program_type TEXT NOT NULL DEFAULT 'day' CHECK (program_type IN ('day', 'hostel')),
  preferred_batch TEXT DEFAULT '',
  message TEXT DEFAULT '',
  photo_url TEXT DEFAULT '',
  referral_code_used TEXT DEFAULT '',
  consent_terms BOOLEAN NOT NULL DEFAULT false,
  consent_comms BOOLEAN NOT NULL DEFAULT false,
  consent_ai_calls BOOLEAN NOT NULL DEFAULT false,
  consent_timestamp TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Trial Booked', 'Approved', 'Joined', 'Rejected')),
  lead_source TEXT DEFAULT 'website',
  notes TEXT DEFAULT '',
  converted_student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON public.enquiries(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_phone ON public.enquiries(phone);

CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ============================================================================
-- 7. TRIAL SESSIONS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.trial_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE SET NULL,
  student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
  student_name TEXT NOT NULL DEFAULT '',
  parent_name TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  whatsapp TEXT DEFAULT '',
  age SMALLINT,
  playing_role TEXT DEFAULT '',
  date DATE NOT NULL,
  slot TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Requested' CHECK (status IN ('Requested', 'Confirmed', 'Completed', 'Cancelled')),
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_trial_sessions_date_status ON public.trial_sessions(date, status);
CREATE INDEX IF NOT EXISTS idx_trial_sessions_enquiry_id ON public.trial_sessions(enquiry_id);

CREATE TRIGGER trg_trial_sessions_updated_at
  BEFORE UPDATE ON public.trial_sessions
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ============================================================================
-- 8. FEE PLANS, INVOICES, PAYMENTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.fee_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_hi TEXT DEFAULT '',
  type TEXT NOT NULL CHECK (type IN ('day', 'hostel', 'admission', 'kit', 'other')),
  amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
  billing_cycle TEXT NOT NULL DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'one_time', 'quarterly', 'yearly')),
  description TEXT DEFAULT '',
  description_hi TEXT DEFAULT '',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_fee_plans_updated_at
  BEFORE UPDATE ON public.fee_plans
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  fee_plan_id UUID REFERENCES public.fee_plans(id) ON DELETE SET NULL,
  month TEXT NOT NULL, -- YYYY-MM
  due_date DATE NOT NULL,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
  discount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (discount >= 0),
  late_fee NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (late_fee >= 0),
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Paid', 'Overdue', 'Partial')),
  paid_amount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (paid_amount >= 0),
  payment_link TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_invoices_student_month ON public.invoices(student_id, month);
CREATE INDEX IF NOT EXISTS idx_invoices_status_due ON public.invoices(status, due_date);

CREATE TRIGGER trg_invoices_updated_at
  BEFORE UPDATE ON public.invoices
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
  method TEXT NOT NULL CHECK (method IN ('cash', 'upi', 'razorpay', 'bank')),
  txn_ref TEXT DEFAULT '',
  paid_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  receipt_number TEXT NOT NULL UNIQUE,
  receipt_url TEXT DEFAULT '',
  recorded_by UUID REFERENCES public.admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payments_invoice_id ON public.payments(invoice_id);
CREATE INDEX IF NOT EXISTS idx_payments_student_id ON public.payments(student_id);

-- ============================================================================
-- 9. ATTENDANCE (unique per student per date)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  batch_id UUID REFERENCES public.batches(id) ON DELETE SET NULL,
  date DATE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('present', 'absent')),
  marked_by UUID REFERENCES public.admin_users(id) ON DELETE SET NULL,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, date)
);

CREATE INDEX IF NOT EXISTS idx_attendance_batch_date ON public.attendance(batch_id, date);
CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON public.attendance(student_id, date DESC);

-- ============================================================================
-- 10. HOSTEL ROOMS & ALLOCATIONS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.hostel_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_no TEXT NOT NULL UNIQUE,
  beds INTEGER NOT NULL DEFAULT 4 CHECK (beds > 0),
  floor TEXT DEFAULT 'Ground',
  notes TEXT DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.hostel_allocations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  room_id UUID NOT NULL REFERENCES public.hostel_rooms(id) ON DELETE RESTRICT,
  bed_no TEXT NOT NULL,
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_hostel_allocations_student ON public.hostel_allocations(student_id, active);
CREATE INDEX IF NOT EXISTS idx_hostel_allocations_room ON public.hostel_allocations(room_id, active);

-- ============================================================================
-- 11. ANNOUNCEMENTS, MESSAGES LOG, CALL LOG
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  audience TEXT NOT NULL DEFAULT 'all' CHECK (audience IN ('all', 'hostel', 'batch', 'student')),
  batch_id UUID REFERENCES public.batches(id) ON DELETE SET NULL,
  student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
  channels TEXT NOT NULL DEFAULT 'whatsapp' CHECK (channels IN ('whatsapp', 'email', 'both')),
  scheduled_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'sent', 'cancelled')),
  created_by UUID REFERENCES public.admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_announcements_updated_at
  BEFORE UPDATE ON public.announcements
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

CREATE TABLE IF NOT EXISTS public.messages_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_type TEXT NOT NULL, -- 'parent' | 'student' | 'coach' | 'enquiry'
  recipient_id UUID,
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  channel TEXT NOT NULL CHECK (channel IN ('whatsapp', 'email', 'sms', 'voice')),
  template_key TEXT DEFAULT '',
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'sent', 'failed', 'dry_run')),
  provider_id TEXT DEFAULT '',
  error TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_messages_log_created ON public.messages_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_log_recipient ON public.messages_log(recipient_type, recipient_id);

CREATE TABLE IF NOT EXISTS public.call_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES public.parents(id) ON DELETE SET NULL,
  student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
  invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
  provider TEXT NOT NULL DEFAULT 'mock',
  outcome TEXT NOT NULL DEFAULT 'other' CHECK (outcome IN ('will_pay_date', 'no_answer', 'refused', 'needs_coach', 'other')),
  promised_date DATE,
  notes TEXT DEFAULT '',
  called_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  duration_sec INTEGER DEFAULT 0,
  recording_url TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_call_log_parent_called ON public.call_log(parent_id, called_at DESC);
CREATE INDEX IF NOT EXISTS idx_call_log_student ON public.call_log(student_id);
CREATE INDEX IF NOT EXISTS idx_call_log_invoice ON public.call_log(invoice_id);

-- ============================================================================
-- 12. PROGRESS REPORTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.progress_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  month TEXT NOT NULL, -- YYYY-MM
  notes TEXT DEFAULT '',
  ratings JSONB NOT NULL DEFAULT '{"batting":3,"bowling":3,"fielding":3,"fitness":3,"discipline":4}'::jsonb,
  sent_to_parent_at TIMESTAMPTZ,
  created_by UUID REFERENCES public.admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, month)
);

CREATE INDEX IF NOT EXISTS idx_progress_reports_student ON public.progress_reports(student_id, month DESC);

CREATE TRIGGER trg_progress_reports_updated_at
  BEFORE UPDATE ON public.progress_reports
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

-- ============================================================================
-- 13. CMS TABLES (Gallery, News/Achievements, Testimonials, FAQ, Tournaments, Spotlight)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL DEFAULT 'photo' CHECK (type IN ('photo', 'video')),
  url TEXT NOT NULL,
  thumbnail_url TEXT DEFAULT '',
  caption TEXT DEFAULT '',
  caption_hi TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'training' CHECK (category IN ('training', 'match', 'event', 'hostel')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.news_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  title_hi TEXT DEFAULT '',
  body TEXT NOT NULL,
  body_hi TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  badge TEXT DEFAULT 'Achievement',
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_news_achievements_updated_at
  BEFORE UPDATE ON public.news_achievements
  FOR EACH ROW EXECUTE FUNCTION app_private.set_updated_at();

CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  author_name_hi TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'parent' CHECK (role IN ('parent', 'student')),
  quote TEXT NOT NULL,
  quote_hi TEXT DEFAULT '',
  rating SMALLINT NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.tournaments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  title_hi TEXT DEFAULT '',
  date DATE NOT NULL,
  venue TEXT NOT NULL,
  venue_hi TEXT DEFAULT '',
  result_summary TEXT DEFAULT '',
  result_summary_hi TEXT DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.student_of_month (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
  display_name TEXT NOT NULL DEFAULT '',
  month TEXT NOT NULL,
  reason TEXT NOT NULL,
  reason_hi TEXT DEFAULT '',
  photo_url TEXT DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.faq_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  question_hi TEXT DEFAULT '',
  answer TEXT NOT NULL,
  answer_hi TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'general',
  sort_order INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 14. KIT ITEMS, REFERRALS, NOTIFICATIONS, DATA DELETION REQUESTS
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.kit_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  issued_date DATE NOT NULL DEFAULT CURRENT_DATE,
  returned_date DATE,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_kit_items_student ON public.kit_items(student_id);

CREATE TABLE IF NOT EXISTS public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
  referred_name TEXT NOT NULL,
  referred_phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Contacted', 'Joined', 'Rewarded')),
  reward_note TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_referrals_referrer ON public.referrals(referrer_student_id);

CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_role TEXT NOT NULL DEFAULT 'admin' CHECK (user_role IN ('owner', 'assistant', 'admin', 'parent')),
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  link TEXT DEFAULT '/admin',
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_role_unread ON public.notifications(user_role, is_read, created_at DESC);

CREATE TABLE IF NOT EXISTS public.data_deletion_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  student_name TEXT DEFAULT '',
  reason TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Processing', 'Completed', 'Rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 15. ROW LEVEL SECURITY (RLS) ON EVERY PUBLIC TABLE
-- ============================================================================
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trial_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fee_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hostel_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hostel_allocations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.call_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tournaments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_of_month ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faq_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kit_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_deletion_requests ENABLE ROW LEVEL SECURITY;

-- Admin Users: admins see themselves, owners manage all
CREATE POLICY "admin_users_self_select" ON public.admin_users
  FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()) OR app_private.is_owner());

CREATE POLICY "admin_users_owner_all" ON public.admin_users
  FOR ALL TO authenticated
  USING (app_private.is_owner())
  WITH CHECK (app_private.is_owner());

-- Public Read-Only CMS Tables (active rows only) + Admin Full Manage
CREATE POLICY "settings_public_read" ON public.settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "settings_owner_write" ON public.settings FOR ALL TO authenticated USING (app_private.is_owner()) WITH CHECK (app_private.is_owner());

CREATE POLICY "batches_public_read" ON public.batches FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "batches_admin_write" ON public.batches FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "fee_plans_public_read" ON public.fee_plans FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "fee_plans_admin_write" ON public.fee_plans FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "gallery_public_read" ON public.gallery_items FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "gallery_admin_write" ON public.gallery_items FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "news_public_read" ON public.news_achievements FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "news_admin_write" ON public.news_achievements FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "testimonials_public_read" ON public.testimonials FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "testimonials_admin_write" ON public.testimonials FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "tournaments_public_read" ON public.tournaments FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "tournaments_admin_write" ON public.tournaments FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "student_of_month_public_read" ON public.student_of_month FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "student_of_month_admin_write" ON public.student_of_month FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "faq_public_read" ON public.faq_items FOR SELECT TO anon, authenticated USING (active = true OR app_private.is_admin());
CREATE POLICY "faq_admin_write" ON public.faq_items FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

-- Public INSERT Forms (rate-limited via Next.js server routes; RLS permits INSERT with consent/status checks)
CREATE POLICY "enquiries_public_insert" ON public.enquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'New' AND consent_terms = true);
CREATE POLICY "enquiries_admin_all" ON public.enquiries
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "trials_public_insert" ON public.trial_sessions
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'Requested');
CREATE POLICY "trials_admin_all" ON public.trial_sessions
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "data_deletion_public_insert" ON public.data_deletion_requests
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'Pending');
CREATE POLICY "data_deletion_admin_all" ON public.data_deletion_requests
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

-- Parents & Children's Data (Strict Isolation: Admin OR owning Parent only!)
CREATE POLICY "parents_select_own_or_admin" ON public.parents
  FOR SELECT TO authenticated
  USING (app_private.is_admin() OR auth_user_id = (SELECT auth.uid()));
CREATE POLICY "parents_update_own_or_admin" ON public.parents
  FOR UPDATE TO authenticated
  USING (app_private.is_admin() OR auth_user_id = (SELECT auth.uid()))
  WITH CHECK (app_private.is_admin() OR auth_user_id = (SELECT auth.uid()));
CREATE POLICY "parents_admin_insert_delete" ON public.parents
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "students_select_parent_or_admin" ON public.students
  FOR SELECT TO authenticated
  USING (app_private.is_admin() OR parent_id = app_private.current_parent_id());
CREATE POLICY "students_admin_write" ON public.students
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "invoices_select_parent_or_admin" ON public.invoices
  FOR SELECT TO authenticated
  USING (
    app_private.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.students s
      WHERE s.id = invoices.student_id AND s.parent_id = app_private.current_parent_id()
    )
  );
CREATE POLICY "invoices_admin_write" ON public.invoices
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "payments_select_parent_or_admin" ON public.payments
  FOR SELECT TO authenticated
  USING (
    app_private.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.students s
      WHERE s.id = payments.student_id AND s.parent_id = app_private.current_parent_id()
    )
  );
CREATE POLICY "payments_admin_write" ON public.payments
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "attendance_select_parent_or_admin" ON public.attendance
  FOR SELECT TO authenticated
  USING (
    app_private.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.students s
      WHERE s.id = attendance.student_id AND s.parent_id = app_private.current_parent_id()
    )
  );
CREATE POLICY "attendance_admin_write" ON public.attendance
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "progress_select_parent_or_admin" ON public.progress_reports
  FOR SELECT TO authenticated
  USING (
    app_private.is_admin()
    OR (
      sent_to_parent_at IS NOT NULL
      AND EXISTS (
        SELECT 1 FROM public.students s
        WHERE s.id = progress_reports.student_id AND s.parent_id = app_private.current_parent_id()
      )
    )
  );
CREATE POLICY "progress_admin_write" ON public.progress_reports
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

CREATE POLICY "announcements_select_parent_or_admin" ON public.announcements
  FOR SELECT TO authenticated
  USING (
    app_private.is_admin()
    OR (
      status = 'sent'
      AND (
        audience = 'all'
        OR (
          audience = 'hostel'
          AND EXISTS (
            SELECT 1 FROM public.students s
            WHERE s.parent_id = app_private.current_parent_id() AND s.type = 'hostel' AND s.status = 'active'
          )
        )
        OR (
          audience = 'batch'
          AND EXISTS (
            SELECT 1 FROM public.students s
            WHERE s.parent_id = app_private.current_parent_id() AND s.batch_id = announcements.batch_id
          )
        )
        OR (
          audience = 'student'
          AND EXISTS (
            SELECT 1 FROM public.students s
            WHERE s.id = announcements.student_id AND s.parent_id = app_private.current_parent_id()
          )
        )
      )
    )
  );
CREATE POLICY "announcements_admin_write" ON public.announcements
  FOR ALL TO authenticated
  USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

-- Admin-Only Internal Operational Tables
CREATE POLICY "hostel_rooms_admin_all" ON public.hostel_rooms FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());
CREATE POLICY "hostel_allocations_admin_all" ON public.hostel_allocations FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());
CREATE POLICY "messages_log_admin_all" ON public.messages_log FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());
CREATE POLICY "call_log_admin_all" ON public.call_log FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());
CREATE POLICY "kit_items_admin_all" ON public.kit_items FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());
CREATE POLICY "referrals_admin_all" ON public.referrals FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());
CREATE POLICY "notifications_admin_all" ON public.notifications FOR ALL TO authenticated USING (app_private.is_admin()) WITH CHECK (app_private.is_admin());

-- ============================================================================
-- 16. STORAGE BUCKETS & POLICIES
-- ============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('gallery-media', 'gallery-media', true),
  ('student-photos', 'student-photos', false),
  ('receipts', 'receipts', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "gallery_media_public_read" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'gallery-media');

CREATE POLICY "gallery_media_admin_write" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'gallery-media' AND app_private.is_admin())
  WITH CHECK (bucket_id = 'gallery-media' AND app_private.is_admin());

CREATE POLICY "student_photos_admin_all" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'student-photos' AND app_private.is_admin())
  WITH CHECK (bucket_id = 'student-photos' AND app_private.is_admin());

CREATE POLICY "receipts_admin_all" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'receipts' AND app_private.is_admin())
  WITH CHECK (bucket_id = 'receipts' AND app_private.is_admin());

-- ============================================================================
-- 17. INITIAL SEED DATA (IDEMPOTENT)
-- ============================================================================
INSERT INTO public.settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.batches (name, name_hi, level, start_time, end_time, days, days_hi, capacity, coach_notes, sort_order)
SELECT * FROM (VALUES
  ('Morning Foundation (Ages 8–13)', 'सुबह का फाउंडेशन बैच (8–13 वर्ष)', 'Beginner', '06:00'::time, '08:30'::time, 'Mon–Sat', 'सोम–शनि', 20, 'Basics of grip, stance, bowling action & agility', 1),
  ('Afternoon Development (Ages 14–17)', 'दोपहर डेवलपमेंट बैच (14–17 वर्ष)', 'Intermediate', '15:30'::time, '18:00'::time, 'Mon–Sat', 'सोम–शनि', 20, 'Match scenarios, power hitting & seam/spin control', 2),
  ('Hostel Intensive & Match Batch', 'हॉस्टल इंटेंसिव और मैच बैच', 'All Levels (Hostel)', '05:45'::time, '18:30'::time, 'Mon–Sun', 'सोम–रवि', 25, 'Double daily sessions + strength & mental conditioning', 3)
) AS v(name, name_hi, level, start_time, end_time, days, days_hi, capacity, coach_notes, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.batches);

INSERT INTO public.fee_plans (name, name_hi, type, amount, billing_cycle, description, description_hi, features, sort_order)
SELECT * FROM (VALUES
  ('Day Scholar Training', 'डे स्कॉलर ट्रेनिंग', 'day', 2000.00, 'monthly',
   'Daily turf nets, fielding drills, fitness & weekend practice matches.',
   'दैनिक टर्फ नेट्स, फील्डिंग ड्रिल्स, फिटनेस और सप्ताहांत अभ्यास मैच।',
   '["Daily 2.5 hr net session", "Coach Raj Yadav guidance", "Fitness & agility drills", "Weekend match exposure"]'::jsonb, 1),
  ('Hostel + Full Training', 'हॉस्टल + फुल ट्रेनिंग', 'hostel', 7000.00, 'monthly',
   'Complete residential cricket training for ~25 players with accommodation & meals.',
   '~25 खिलाड़ियों के लिए आवास और भोजन सहित पूर्ण आवासीय क्रिकेट प्रशिक्षण।',
   '["Safe accommodation & beds", "Nutritious daily meals", "Morning & evening sessions", "Supervised study & discipline"]'::jsonb, 2),
  ('One-Time Admission Fee', 'वन-टाइम प्रवेश शुल्क', 'admission', 1500.00, 'one_time',
   'Registration, initial player assessment, and academy onboarding.',
   'पंजीकरण, प्रारंभिक खिलाड़ी मूल्यांकन और अकादमी ऑनबोर्डिंग।',
   '["Skill assessment report", "Batch placement", "Parent portal onboarding"]'::jsonb, 3),
  ('Academy Training Kit', 'अकादमी ट्रेनिंग किट', 'kit', 1800.00, 'one_time',
   'Two official practice jerseys, track lower, cap, and basic kit tracking.',
   'दो आधिकारिक अभ्यास जर्सी, ट्रैक लोअर, कैप और किट ट्रैकिंग।',
   '["2 breathable training jerseys", "1 match cap", "1 academy track lower"]'::jsonb, 4)
) AS v(name, name_hi, type, amount, billing_cycle, description, description_hi, features, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.fee_plans);

INSERT INTO public.faq_items (question, question_hi, answer, answer_hi, category, sort_order)
SELECT * FROM (VALUES
  ('What age groups can join Sree Jee Cricket Academy?', 'श्री जी क्रिकेट अकादमी में किस उम्र के खिलाड़ी शामिल हो सकते हैं?',
   'We train young cricketers from ages 8 to 22 across beginner, intermediate, and competitive match-ready batches.',
   'हम 8 से 22 वर्ष के युवा क्रिकेटरों को शुरुआती, मध्यम और मैच-रेडी बैचों में प्रशिक्षित करते हैं।', 'admissions', 1),
  ('What is the hostel fee and what is included?', 'हॉस्टल की फीस क्या है और इसमें क्या शामिल है?',
   'The hostel fee is ₹7,000 per month (for ~25 residential students). It includes clean accommodation, nutritious daily meals, morning and evening coaching sessions, and supervised daily discipline.',
   'हॉस्टल फीस ₹7,000 प्रति माह है (~25 आवासीय छात्रों के लिए)। इसमें स्वच्छ आवास, पौष्टिक दैनिक भोजन, सुबह व शाम के प्रशिक्षण सत्र और अनुशासित दिनचर्या शामिल है।', 'hostel', 2),
  ('Can we book a free trial before admission?', 'क्या प्रवेश से पहले फ्री ट्रायल बुक किया जा सकता है?',
   'Yes! Use our Book Free Trial page to pick a convenient date and time slot. Coach Raj Yadav will assess your child personally.',
   'हाँ! हमारे बुक फ्री ट्रायल पेज से अपनी सुविधानुसार तारीख और समय चुनें। कोच राज यादव स्वयं खिलाड़ी का मूल्यांकन करेंगे।', 'trial', 3),
  ('Is Coach Raj Yadav certified?', 'क्या कोच राज यादव प्रमाणित हैं?',
   'Yes, Coach Raj Yadav ("Sherra") is a Level 1 Certified Cricket Coach with 5+ years of hands-on coaching experience. Our training goes far beyond textbook certification—focusing on match temperament, discipline, and personal mentoring.',
   'हाँ, कोच राज यादव ("शेर्रा") 5+ वर्षों के व्यावहारिक अनुभव वाले लेवल 1 प्रमाणित क्रिकेट कोच हैं। हमारा प्रशिक्षण केवल सर्टिफिकेशन तक सीमित नहीं है—हम मैच टेम्परामेंट, अनुशासन और व्यक्तिगत मार्गदर्शन पर विशेष ध्यान देते हैं।', 'coaching', 4)
) AS v(question, question_hi, answer, answer_hi, category, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.faq_items);

-- Reload PostgREST schema cache
NOTIFY pgrst, 'reload schema';

-- ============================================================================
-- AFTER RUNNING THIS MIGRATION, CREATE YOUR FIRST OWNER ADMIN ACCOUNT:
-- 1. In Supabase Dashboard -> Authentication -> Users -> Add User (email + strong password)
-- 2. Copy the created user's UUID and run:
--    INSERT INTO public.admin_users (id, email, full_name, role, phone, active)
--    VALUES ('<PASTE-UUID-HERE>', 'coach@sreejeecricket.com', 'Raj Yadav (Sherra)', 'owner', '+91XXXXXXXXXX', true);
-- ============================================================================
