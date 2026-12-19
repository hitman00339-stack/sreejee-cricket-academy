'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function LegalClient({
  mode,
  email,
  phone,
}: {
  mode: 'privacy' | 'terms';
  email: string;
  phone: string;
}) {
  const { lang } = useLanguage();

  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-surface-canvas pb-20">
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cricket-orange">
            <ShieldCheck className="h-3.5 w-3.5" />
            {isPrivacy
              ? lang === 'hi'
                ? 'गोपनीयता नीति'
                : 'Privacy Policy'
              : lang === 'hi'
              ? 'नियम एवं शर्तें'
              : 'Terms & Conditions'}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {isPrivacy
              ? lang === 'hi'
                ? 'बच्चों और अभिभावकों की डेटा गोपनीयता नीति'
                : 'Privacy Policy & Children’s Data Protection'
              : lang === 'hi'
              ? 'अकादमी नियम, अनुशासन और शर्तें'
              : 'Terms, Discipline & Hostel Conditions'}
          </h1>
          <p className="mt-2 text-xs text-slate-300">
            {lang === 'hi' ? 'अंतिम अपडेट: दिसंबर 2026' : 'Last Updated: December 2026'}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
        <div className="card-surface space-y-6 p-6 text-sm leading-relaxed text-slate-700 sm:p-10">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '1. हम कौन सी जानकारी एकत्र करते हैं' : '1. Information We Collect'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? 'केवल माता-पिता की सहमति से हम छात्र का नाम, आयु, खेलने की भूमिका, वैकल्पिक फ़ोटो, और अभिभावक का नाम, फ़ोन/व्हाट्सएप नंबर, ईमेल व पता एकत्र करते हैं।'
                    : 'Only with explicit parent/guardian consent, we collect the student’s name, age/DOB, playing role, optional photograph, and parent/guardian contact details (name, mobile/WhatsApp, email, address).'}
                </p>
              </section>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '2. डेटा का उपयोग और सुरक्षा' : '2. How We Use & Protect Data'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? 'आपकी जानकारी केवल श्री जी क्रिकेट अकादमी के अलग, सुरक्षित डेटाबेस में प्रवेश, उपस्थिति, फीस रसीद और कोच अपडेट के लिए रखी जाती है। हम डेटा कभी बेचते या किसी अन्य व्यवसाय के साथ साझा नहीं करते।'
                    : 'Your details are stored exclusively inside Sree Jee Cricket Academy’s isolated, access-controlled database for admissions, attendance, fee receipts, and coaching communication. We never sell or share data with third-party marketers.'}
                </p>
              </section>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '3. बच्चों की डेटा सुरक्षा (DPDP अनुरूप)' : '3. Minor Safety & Parent Consent'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? '18 वर्ष से कम उम्र के सभी खिलाड़ियों के लिए प्रवेश फ़ॉर्म पर अभिभावक की सहमति अनिवार्य है। किसी भी छात्र की फ़ोटो को सार्वजनिक गैलरी या सोशल मीडिया पर बिना अनुमति के उपयोग नहीं किया जाता।'
                    : 'Parental/guardian consent is mandatory for all players under 18. Student photos submitted during admission remain in private storage and are never posted publicly without explicit permission.'}
                </p>
              </section>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '4. स्वचालित संदेश और कॉल (Opt-out)' : '4. Automated Reminders & Opt-Out'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? 'व्हाट्सएप, ईमेल और AI वॉइस फीस रिमाइंडर केवल सुबह 9 से रात 8 बजे IST (कॉल: सुबह 10 से शाम 7 बजे IST) के बीच ही भेजे जाते हैं। आप कभी भी ऑप्ट-आउट कर सकते हैं।'
                    : 'WhatsApp/email updates respect quiet hours (9 AM–8 PM IST). Polite AI voice reminders (only if you opted in) are limited to 10 AM–7 PM IST, maximum once per day. You can opt out or withdraw consent anytime.'}
                </p>
              </section>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '5. डेटा हटाने का अनुरोध' : '5. Data Correction & Deletion Requests'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? `किसी भी डेटा सुधार या हटाने के लिए ईमेल करें: ${email} या कॉल करें: ${phone}।`
                    : `Parents may request export, correction, or deletion of their child’s records anytime by emailing ${email} or calling ${phone}.`}
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '1. प्रवेश और समय की पाबंदी' : '1. Admissions & Attendance'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? 'प्रवेश कोच राज यादव ("शेर्रा") की स्वीकृति और बैच उपलब्धता पर निर्भर करता है। खिलाड़ियों से समय पर आने और नियमित अभ्यास की अपेक्षा की जाती है।'
                    : 'Admission is subject to Coach Raj Yadav (“Sherra”) approval and batch capacity. Players are expected to arrive on time in proper training attire with disciplined conduct.'}
                </p>
              </section>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '2. फीस नियम' : '2. Fee Policy'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? 'मासिक फीस प्रत्येक माह की 5 तारीख तक देय होती है। वर्तमान हॉस्टल फीस ₹7,000/माह है (आवास + भोजन + डबल ट्रेनिंग सत्र)। किसी भी भुगतान की आधिकारिक रसीद दी जाती है।'
                    : 'Monthly fees are due by the 5th of each month (3-day grace window before late fee reminders). Current residential hostel fee is ₹7,000/month covering accommodation, daily meals, and double coaching sessions. Official receipts are issued for every verified payment.'}
                </p>
              </section>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '3. हॉस्टल अनुशासन एवं सुरक्षा' : '3. Hostel Conduct & Safety'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? 'हॉस्टल से बाहर जाना केवल कोच और अभिभावक की पूर्व सूचना से ही संभव है। फ़ोन का उपयोग निर्धारित समय पर ही अनुमत है। बुलीइंग या गंभीर अनुशासनहीनता पर प्रवेश रद्द किया जा सकता है।'
                    : 'Leaving hostel premises requires Coach approval and parent intimation. Mobile phone usage is restricted to designated parent-call hours. Bullying, disrespect, or repeated unexcused absences may result in suspension.'}
                </p>
              </section>
              <section>
                <h2 className="text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? '4. फिटनेस और चोट की जानकारी' : '4. Fitness & Medical Disclosure'}
                </h2>
                <p className="mt-2">
                  {lang === 'hi'
                    ? 'अभिभावकों को प्रवेश के समय किसी भी एलर्जी, अस्थमा या पुरानी चोट की जानकारी देनी चाहिए ताकि कोच सुरक्षित प्रशिक्षण योजना बना सकें।'
                    : 'Parents must inform Coach Raj Yadav of any medical conditions, allergies, or past injuries during admission so training workloads remain safe.'}
                </p>
              </section>
            </>
          )}

          <div className="flex flex-wrap gap-3 border-t border-surface-border pt-6">
            <Link href={isPrivacy ? '/terms' : '/privacy'} className="btn-outline-navy">
              {isPrivacy ? 'Read Terms & Conditions' : 'Read Privacy Policy'}
            </Link>
            <Link href="/contact" className="btn-navy">
              {lang === 'hi' ? 'संपर्क करें' : 'Contact Academy'}
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
