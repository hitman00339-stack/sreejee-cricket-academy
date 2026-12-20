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

export const DEFAULT_SETTINGS: AcademySettings = {
  id: 1,
  academy_name: 'Sree Jee Cricket Academy',
  academy_name_hi: 'श्री जी क्रिकेट अकादमी',
  tagline: 'Building Disciplined Cricketers, Beyond Certification.',
  tagline_hi: 'सर्टिफिकेशन से आगे बढ़कर, अनुशासित क्रिकेटरों का निर्माण।',
  logo_url: '',
  phone: process.env.NEXT_PUBLIC_ACADEMY_PHONE || '+91 99999 99999',
  whatsapp: process.env.NEXT_PUBLIC_COACH_WHATSAPP || '919999999999',
  email: process.env.NEXT_PUBLIC_ACADEMY_EMAIL || 'coach@sreejeecricket.com',
  address: 'Sree Jee Cricket Ground, Near City Sports Complex (Update exact address in Admin Settings)',
  address_hi: 'श्री जी क्रिकेट ग्राउंड, सिटी स्पोर्ट्स कॉम्प्लेक्स के पास (एडमिन सेटिंग्स में पता अपडेट करें)',
  map_link: 'https://maps.google.com/?q=Cricket+Ground+India',
  map_embed_url: '',
  working_hours: 'Mon–Sat: 6:00 AM – 9:30 AM & 3:30 PM – 6:30 PM | Sun: Match Day',
  working_hours_hi: 'सोम–शनि: सुबह 6:00 – 9:30 और शाम 3:30 – 6:30 | रवि: मैच डे',
  fee_rules: {
    due_day: 5,
    grace_days: 3,
    late_fee_amount: 100,
    hostel_monthly_fee: 7000,
    day_scholar_monthly_fee: 2000,
    admission_fee: 1500,
    sibling_discount_pct: 10,
    allow_immediate_admission_fee: false,
  },
  seo_metadata: {
    title: 'Sree Jee Cricket Academy | Coach Raj Yadav (Sherra) | Hostel & Day Training',
    description:
      'Join Sree Jee Cricket Academy led by Level 1 Certified Coach Raj Yadav ("Sherra") with 5+ years of hands-on experience. ~35 active players, residential hostel at ₹7,000/month, ages 8–22.',
    keywords: [
      'Sree Jee Cricket Academy',
      'Coach Raj Yadav Sherra',
      'cricket academy with hostel',
      'cricket coaching India',
      'hostel cricket training 7000',
    ],
  },
};

export const DEFAULT_BATCHES: Batch[] = [
  {
    id: 'batch-morning',
    name: 'Morning Foundation (Ages 8–13)',
    name_hi: 'सुबह का फाउंडेशन बैच (8–13 वर्ष)',
    level: 'Beginner',
    start_time: '06:00',
    end_time: '08:30',
    days: 'Mon–Sat',
    days_hi: 'सोम–शनि',
    capacity: 20,
    coach_notes: 'Grip, stance, bowling action, hand-eye coordination & fun agility drills.',
    active: true,
  },
  {
    id: 'batch-evening',
    name: 'Afternoon Development (Ages 14–17)',
    name_hi: 'दोपहर डेवलपमेंट बैच (14–17 वर्ष)',
    level: 'Intermediate',
    start_time: '15:30',
    end_time: '18:00',
    days: 'Mon–Sat',
    days_hi: 'सोम–शनि',
    capacity: 20,
    coach_notes: 'Match situations, strike rotation, seam/spin variation & mental toughness.',
    active: true,
  },
  {
    id: 'batch-hostel',
    name: 'Hostel Intensive & Match Batch',
    name_hi: 'हॉस्टल इंटेंसिव और मैच बैच',
    level: 'All Levels (Hostel)',
    start_time: '05:45',
    end_time: '18:30',
    days: 'Mon–Sun',
    days_hi: 'सोम–रवि',
    capacity: 25,
    coach_notes: 'Double daily sessions, strength & conditioning, supervised diet & rest.',
    active: true,
  },
];

export const DEFAULT_FEE_PLANS: FeePlan[] = [
  {
    id: 'fee-day',
    name: 'Day Scholar Training',
    name_hi: 'डे स्कॉलर ट्रेनिंग',
    type: 'day',
    amount: 2000,
    billing_cycle: 'monthly',
    description: 'Daily turf net sessions, fielding drills, fitness conditioning & weekend practice matches.',
    description_hi: 'दैनिक टर्फ नेट सत्र, फील्डिंग ड्रिल्स, फिटनेस और सप्ताहांत अभ्यास मैच।',
    features: [
      'Daily 2.5-hour net & field session',
      'Direct mentoring by Coach Raj Yadav',
      'Speed, agility & fielding drills',
      'Weekend practice match exposure',
    ],
    active: true,
  },
  {
    id: 'fee-hostel',
    name: 'Hostel + Full Training',
    name_hi: 'हॉस्टल + फुल ट्रेनिंग',
    type: 'hostel',
    amount: 7000,
    billing_cycle: 'monthly',
    description: 'Complete residential cricket academy living for ~25 players with accommodation & nutritious meals.',
    description_hi: '~25 खिलाड़ियों के लिए आवास और पौष्टिक भोजन सहित पूर्ण आवासीय क्रिकेट प्रशिक्षण।',
    features: [
      'Safe supervised hostel accommodation',
      'Fresh, balanced daily athlete meals',
      'Morning & evening intensive coaching',
      'Dedicated study hours & disciplined routine',
    ],
    active: true,
  },
  {
    id: 'fee-admission',
    name: 'One-Time Admission Fee',
    name_hi: 'वन-टाइम प्रवेश शुल्क',
    type: 'admission',
    amount: 1500,
    billing_cycle: 'one_time',
    description: 'Includes player registration, baseline skills evaluation & parent portal onboarding.',
    description_hi: 'खिलाड़ी पंजीकरण, प्रारंभिक कौशल मूल्यांकन और पैरेंट पोर्टल ऑनबोर्डिंग शामिल।',
    features: [
      'Baseline batting/bowling assessment',
      'Personalized batch placement',
      'Parent communication onboarding',
    ],
    active: true,
  },
  {
    id: 'fee-kit',
    name: 'Academy Training Kit',
    name_hi: 'अकादमी ट्रेनिंग किट',
    type: 'kit',
    amount: 1800,
    billing_cycle: 'one_time',
    description: 'Official Sree Jee practice apparel for a unified, disciplined team identity.',
    description_hi: 'अनुशासित टीम पहचान के लिए आधिकारिक श्री जी अभ्यास किट।',
    features: [
      '2 breathable training jerseys',
      '1 academy track lower',
      '1 official team cap',
    ],
    active: true,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    type: 'photo',
    url: '/images/hero.jpg',
    caption: 'Turf Net Practice',
    caption_hi: 'टर्फ नेट अभ्यास',
    category: 'training',
    sort_order: 1,
    active: true,
  },
  {
    id: 'gal-2',
    type: 'photo',
    url: '/images/coach.jpg',
    caption: 'One-on-One with Coach Raj',
    caption_hi: 'कोच राज के साथ प्रशिक्षण',
    category: 'training',
    sort_order: 2,
    active: true,
  },
  {
    id: 'gal-3',
    type: 'photo',
    url: '/images/fast-bowl.jpg',
    caption: 'Match Temperament & Drills',
    caption_hi: 'बॉलिंग व मैच अभ्यास',
    category: 'match',
    sort_order: 3,
    active: true,
  },
  {
    id: 'gal-4',
    type: 'photo',
    url: '/images/fitness-drills.jpg',
    caption: 'Speed & Agility Camp',
    caption_hi: 'स्पीड व फिटनेस कैंप',
    category: 'event',
    sort_order: 4,
    active: true,
  },
  {
    id: 'gal-5',
    type: 'photo',
    url: '/images/weekend-match.jpg',
    caption: 'Weekend Match Practice',
    caption_hi: 'सप्ताहांत मैच अभ्यास',
    category: 'match',
    sort_order: 5,
    active: true,
  },
  {
    id: 'gal-6',
    type: 'photo',
    url: '/images/batting-action.jpg',
    caption: 'Running Between Wickets',
    caption_hi: 'विकेट के बीच दौड़ अभ्यास',
    category: 'training',
    sort_order: 6,
    active: true,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author_name: 'Suresh Verma',
    author_name_hi: 'सुरेश वर्मा',
    role: 'parent',
    quote:
      'Since joining Coach Raj Yadav’s hostel program, my son’s discipline, fitness, and confidence have transformed completely. The hostel is spotless and parents get regular updates.',
    quote_hi:
      'कोच राज यादव के हॉस्टल प्रोग्राम से जुड़ने के बाद मेरे बेटे का अनुशासन, फिटनेस और आत्मविश्वास पूरी तरह बदल गया है। हॉस्टल स्वच्छ है और हमें नियमित अपडेट मिलते हैं।',
    rating: 5,
    active: true,
  },
  {
    id: 'test-2',
    author_name: 'Sunita Devi',
    author_name_hi: 'सुनीता देवी',
    role: 'parent',
    quote:
      'Sherra Sir treats every child like family while pushing them to give 100%. Truly honest coaching with transparent fees and genuine care for studies and cricket.',
    quote_hi:
      'शेर्रा सर हर बच्चे को परिवार की तरह मानते हुए मेहनत के लिए प्रेरित करते हैं। पारदर्शी फीस और पढ़ाई व क्रिकेट दोनों का पूरा ध्यान।',
    rating: 5,
    active: true,
  },
  {
    id: 'test-3',
    author_name: 'Aman Chauhan (U-17)',
    author_name_hi: 'अमन चौहान (अंडर-17)',
    role: 'student',
    quote:
      'Before Sree Jee I had no proper batting trigger or fitness routine. Daily morning turf nets and match-pressure drills helped me earn my district trial call-up.',
    quote_hi:
      'श्री जी से पहले मेरे पास सही बैटिंग रूटीन नहीं था। रोज़ सुबह के टर्फ नेट्स और मैच-प्रेशर ड्रिल्स से मुझे डिस्ट्रिक्ट ट्रायल तक पहुँचने में मदद मिली।',
    rating: 5,
    active: true,
  },
];

export const DEFAULT_ACHIEVEMENTS: NewsAchievement[] = [
  {
    id: 'news-1',
    title: 'Strong Squad Presence at Inter-Academy U-16 & U-19 Trials',
    title_hi: 'इंटर-अकादमी अंडर-16 और अंडर-19 ट्रायल्स में दमदार प्रदर्शन',
    body: 'Several academy trainees delivered disciplined bowling spells and composed batting performances during seasonal competitive trials.',
    body_hi: 'कई खिलाड़ियों ने मौसमी प्रतियोगी ट्रायल्स में अनुशासित गेंदबाजी और संतुलित बल्लेबाजी का शानदार प्रदर्शन किया।',
    image_url: '/images/weekend-match.jpg',
    badge: 'Trial Highlight',
    published_at: '2026-11-18',
    active: true,
  },
  {
    id: 'news-2',
    title: 'Hostel Capacity Upgraded for ~25 Dedicated Athletes',
    title_hi: '~25 खिलाड़ियों के लिए हॉस्टल सुविधाओं का विस्तार',
    body: 'Freshly maintained rooms, dedicated study hours, nutritious home-style meals, and round-the-clock supervision at ₹7,000/month.',
    body_hi: 'स्वच्छ कमरे, निर्धारित अध्ययन समय, पौष्टिक घर जैसा भोजन और पूर्ण निगरानी ₹7,000/माह में।',
    image_url: '/images/hero.jpg',
    badge: 'Campus Update',
    published_at: '2026-10-05',
    active: true,
  },
  {
    id: 'news-3',
    title: 'Weekend White-Ball Match Series Announced',
    title_hi: 'सप्ताहांत व्हाइट-बॉल मैच सीरीज़ की घोषणा',
    body: 'Every Sunday players test their skills in structured 30-over and T20 practice matches with detailed post-match feedback from Coach Raj Yadav.',
    body_hi: 'हर रविवार खिलाड़ी 30-ओवर और टी20 अभ्यास मैचों में कोच राज यादव के फीडबैक के साथ खेलते हैं।',
    image_url: '/images/fitness-drills.jpg',
    badge: 'Tournament',
    published_at: '2026-09-20',
    active: true,
  },
];

export const DEFAULT_TOURNAMENTS: Tournament[] = [
  {
    id: 'tour-1',
    title: 'Winter Practice Cup (U-14 & U-19)',
    title_hi: 'विंटर प्रैक्टिस कप (अंडर-14 और अंडर-19)',
    date: '2027-01-12',
    venue: 'Sree Jee Home Ground',
    venue_hi: 'श्री जी होम ग्राउंड',
    result_summary: 'Upcoming — Registration open for academy squads',
    result_summary_hi: 'आगामी — अकादमी टीमों के लिए पंजीकरण जारी',
    active: true,
  },
  {
    id: 'tour-2',
    title: 'Autumn Friendly 30-Over Series',
    title_hi: 'ऑटम फ्रेंडली 30-ओवर सीरीज़',
    date: '2026-10-26',
    venue: 'City Sports Ground',
    venue_hi: 'सिटी स्पोर्ट्स ग्राउंड',
    result_summary: 'Sree Jee XI won 3 of 4 matches — Strong top-order batting',
    result_summary_hi: 'श्री जी XI ने 4 में से 3 मैच जीते — शानदार टॉप-ऑर्डर प्रदर्शन',
    active: true,
  },
];

export const DEFAULT_STUDENT_OF_MONTH: StudentOfMonth = {
  id: 'som-1',
  display_name: 'Featured Trainee (Editable in Admin)',
  month: 'December 2026',
  reason: 'Recognized for 100% morning attendance, sharpest fielding effort, and helping younger batch mates during nets.',
  reason_hi: 'सुबह की 100% उपस्थिति, सर्वश्रेष्ठ फील्डिंग प्रयास और जूनियर खिलाड़ियों की मदद के लिए सम्मानित।',
  photo_url: '/images/fast-bowl.jpg',
  active: true,
};

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What age groups can join Sree Jee Cricket Academy?',
    question_hi: 'श्री जी क्रिकेट अकादमी में किस उम्र के खिलाड़ी शामिल हो सकते हैं?',
    answer:
      'We train aspiring cricketers from ages 8 to 22, grouped carefully into Foundation, Development, and Hostel Intensive batches so every child progresses safely.',
    answer_hi:
      'हम 8 से 22 वर्ष के खिलाड़ियों को फाउंडेशन, डेवलपमेंट और हॉस्टल इंटेंसिव बैचों में सुरक्षित व योजनाबद्ध तरीके से प्रशिक्षित करते हैं।',
    category: 'admissions',
    active: true,
  },
  {
    id: 'faq-2',
    question: 'What is included in the ₹7,000/month Hostel program?',
    question_hi: '₹7,000/माह हॉस्टल प्रोग्राम में क्या-क्या शामिल है?',
    answer:
      'The residential program (~25 students capacity) covers safe beds & lockers, nutritious daily meals, morning and evening coaching sessions, weekend matches, and supervised daily study/rest routine.',
    answer_hi:
      'आवासीय प्रोग्राम (~25 छात्र क्षमता) में सुरक्षित बेड व लॉकर, पौष्टिक दैनिक भोजन, सुबह-शाम की ट्रेनिंग, सप्ताहांत मैच और निगरानी में पढ़ाई/आराम की दिनचर्या शामिल है।',
    category: 'hostel',
    active: true,
  },
  {
    id: 'faq-3',
    question: 'Who is the head coach and what is his experience?',
    question_hi: 'मुख्य कोच कौन हैं और उनका अनुभव कितना है?',
    answer:
      'Head Coach Raj Yadav ("Sherra") is a Level 1 Certified Cricket Coach with 5+ years of dedicated ground coaching. His mentorship goes far beyond textbook certification—focusing on match temperament, character, fitness, and personal attention.',
    answer_hi:
      'मुख्य कोच राज यादव ("शेर्रा") 5+ वर्षों के व्यावहारिक अनुभव वाले लेवल 1 प्रमाणित क्रिकेट कोच हैं। उनका मार्गदर्शन केवल सर्टिफिकेशन तक सीमित नहीं है—बल्कि मैच टेम्परामेंट, फिटनेस, चरित्र और व्यक्तिगत ध्यान पर आधारित है।',
    category: 'coaching',
    active: true,
  },
  {
    id: 'faq-4',
    question: 'Can we book a free trial before paying the admission fee?',
    question_hi: 'क्या प्रवेश शुल्क से पहले फ्री ट्रायल बुक कर सकते हैं?',
    answer:
      'Yes! Click "Book Free Trial" to select a date and slot. Coach Raj Yadav assesses the player personally and guides parents on the best batch.',
    answer_hi:
      'जी हाँ! "फ्री ट्रायल बुक करें" पर क्लिक करके तारीख और समय चुनें। कोच राज यादव स्वयं खिलाड़ी को परखेंगे और सही बैच का सुझाव देंगे।',
    category: 'trial',
    active: true,
  },
  {
    id: 'faq-5',
    question: 'How do parents stay informed about fees, attendance, and progress?',
    question_hi: 'माता-पिता को फीस, उपस्थिति और प्रगति की जानकारी कैसे मिलती है?',
    answer:
      'Parents receive WhatsApp and email updates with reminders, receipts, and Coach notes. Our dedicated Parent Portal (Phone + OTP) provides instant access to invoices, attendance, and progress reports.',
    answer_hi:
      'माता-पिता को व्हाट्सएप और ईमेल पर रिमाइंडर, रसीदें व कोच नोट्स मिलते हैं। हमारा पैरेंट पोर्टल (फ़ोन + ओटीपी) फीस, उपस्थिति और प्रगति रिपोर्ट तुरंत दिखाता है।',
    category: 'parents',
    active: true,
  },
  {
    id: 'faq-6',
    question: 'How is my child’s personal data protected?',
    question_hi: 'मेरे बच्चे की व्यक्तिगत जानकारी कैसे सुरक्षित रहती है?',
    answer:
      'All admission records and contact numbers are stored securely inside Sree Jee’s isolated database with explicit parent consent. We never sell or share data, and parents can request opt-out or data deletion anytime.',
    answer_hi:
      'सभी प्रवेश रिकॉर्ड और संपर्क नंबर माता-पिता की सहमति के साथ हमारे सुरक्षित व अलग डेटाबेस में रखे जाते हैं। हम कभी डेटा साझा या बेचते नहीं हैं और आप कभी भी ऑप्ट-आउट या डेटा डिलीशन का अनुरोध कर सकते हैं।',
    category: 'privacy',
    active: true,
  },
];
