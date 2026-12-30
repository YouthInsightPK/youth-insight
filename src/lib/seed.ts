import type {
  Advisor,
  Article,
  Chapter,
  Department,
  EventItem,
  Faq,
  Figure,
  GalleryItem,
  OfficeBearer,
  ResourceItem,
  SiteContentMap,
} from "./types";

// ---------------------------------------------------------------------------
// Default content, transcribed from the Youth Insight brief.
// This is the fallback the public site renders before Supabase is connected,
// and the data used to seed the database (see supabase/seed.sql).
// ---------------------------------------------------------------------------

export const seedSettings: SiteContentMap["settings"] = {
  org_name: "Youth Insight",
  tagline: "Shaping Lives with Divine Guidance for Ultimate Success",
  footer_about:
    "Youth Insight is a non-profit students' organisation in Islamabad and Rawalpindi. Through volunteerism, patriotism and leadership, we are building a generation of young social leaders who strive to reshape Pakistan.",
  address: "Islamabad & Rawalpindi, Pakistan",
  announcement: "Coming up: Fastabiqul Khairat (Ramadan Drive) - Join Youth Insight today.",
};

export const seedHome: SiteContentMap["home"] = {
  hero_title: "Shaping Lives with Divine Guidance for Ultimate Success",
  hero_subtitle: "Youth Insight",
  hero_body:
    "Youth Insight is a non-profit students' organisation in Islamabad and Rawalpindi. Through volunteerism, patriotism and leadership, we are building a generation of young social leaders who strive to reshape Pakistan.",
  hero_image: "/brand/hero-expo.webp",
  primary_cta_label: "Join Youth Insight",
  primary_cta_href: "/join",
  secondary_cta_label: "See upcoming events",
  secondary_cta_href: "/events",
  president_name: "Asadullah Mughal",
  president_title: "President",
  president_message: [
    "Welcome to Youth Insight, a platform built on the passion, determination and dreams of students who aspire to make a difference. As President, I am proud to lead a team dedicated to empowering youth and working for the betterment of society.",
    "Youth Insight was founded on a simple yet powerful idea: young minds, given the right opportunities and support, can create meaningful change. Here you can grow as a leader, learn new skills and contribute to your community.",
    "I invite you to join us, contribute your talents and work with us to build a society rooted in empathy, innovation and excellence.",
  ],
  coming_up: ["Fastabiqul Khairat (Ramadan Drive)"],
};

export const seedAbout: SiteContentMap["about"] = {
  who_we_are:
    "Youth Insight is an Islamabad and Rawalpindi based non-profit students' organisation working in three domains: volunteerism, patriotism and leadership.",
  what_we_do:
    "We work to develop a positive mindset and a constructive attitude in students. Since 2012, we have organised events, study circles and skill-building activities for university students.",
  our_history:
    "Youth Insight was founded in 2012 by five students in Islamabad as a platform to empower the student community and help students grow, personally and together. What began as a small initiative quickly gained momentum. Over the years it has become a student-led platform for skill-building, networking and community initiatives.",
  our_vision: "Shaping Lives with Divine Guidance for Ultimate Success.",
  mission_intro: "Our mission is built on four commitments:",
  mission: [
    "Engage: Call students towards Islam, to acquire its knowledge and fulfil its practical demands.",
    "Enroll: Enroll students willing to work for establishing an Islamic way of life in society.",
    "Equip: Equip affiliates through extensive study of Islam and modern sciences, development of Islamic character, and stronger mental and physical capabilities.",
    "Establish: Strive to establish an Islamic welfare state in Pakistan, free from economic, social and political exploitation.",
  ],
  objectives_intro: "We pair character building with practical skills for today's world.",
  objectives: [
    "Knowledge: Give participants insight into modern business and technology to encourage innovation and entrepreneurship.",
    "Skills: Offer hands-on workshops in programming, design and entrepreneurship.",
    "Networking: Connect students with industry leaders and entrepreneurs for mentorship and collaboration.",
  ],
  why_join:
    "Deepen your Islamic knowledge, build strong character and develop leadership skills in a supportive community of students. You get structured learning, mentorship, spiritual growth activities and a path from Volunteer to Executive Member that balances spiritual development with modern skills.",
  how_organised:
    "The society works at city level: President, General Secretary, central departments, City Cabinet and Presidents' Council. It has chapters across cities, and each chapter sets its own hierarchy.",
};

export const seedChaptersCta: SiteContentMap["chapters_cta"] = {
  heading: "Start a new chapter",
  body: "No Youth Insight presence at your university? You can start a chapter. Contact the central leadership for guidance on the approval process.",
  contact_phone: "0321-9542650",
  contact_email: "info@youthinsightpk.org",
};

export const seedJoin: SiteContentMap["join"] = {
  intro: "Your path into Youth Insight",
  steps: [
    "Attend our public activities and study circles.",
    "Fill out the Volunteer Form and get involved.",
    "When ready, apply through the Associate Form.",
    "Make two connections, take the Associateship Oath and receive the Society President's approval.",
  ],
  who_can_join:
    "Any student enrolled at a university in Islamabad or Rawalpindi who agrees with our vision and mission, is willing to fulfil Islamic obligations and wants to work towards an Islamic welfare state.",
};

export const seedFaqIntro: SiteContentMap["faq_intro"] = {
  what_is:
    "A student organisation working to engage, enroll and equip students with Islamic knowledge and modern skills, to establish an Islamic way of life in society.",
  what_gain:
    "Islamic knowledge, character development, leadership training, practical skills, mentorship, a supportive community and opportunities for social impact.",
  who_how: "See the Join Us page.",
};

export const seedContact: SiteContentMap["contact"] = {
  phones: ["+92 336 1152950", "+92 317 6759269", "+92 321 9542650"],
  email: "info@youthinsightpk.org",
  instagram: "youthinsightpk",
  facebook: "youthinsightpk",
  linkedin: "youthinsightpk",
};

export const seedResourcesIntro: SiteContentMap["resources_intro"] = {
  intro:
    "Download our prospectus, brochures and forms, and explore our library and recommended reading.",
};

export const seedBackgrounds: SiteContentMap["backgrounds"] = {
  home_events: "/brand/photos/events-night.webp",
  home_cta: "/brand/photos/gear-up-to-lead.webp",
  about: "/brand/photos/orientation.webp",
  team: "/brand/photos/discussion.webp",
  events: "/brand/photos/seminar.webp",
  resources: "/brand/photos/book-fair.webp",
  join: "/brand/photos/expo-booth.webp",
  chapters: "/brand/photos/campus-festival.webp",
  contact: "/brand/photos/office.webp",
};

export const seedContent: SiteContentMap = {
  settings: seedSettings,
  home: seedHome,
  about: seedAbout,
  chapters_cta: seedChaptersCta,
  join: seedJoin,
  faq_intro: seedFaqIntro,
  contact: seedContact,
  resources_intro: seedResourcesIntro,
  backgrounds: seedBackgrounds,
};

// ---- Collections -----------------------------------------------------------

export const seedFigures: Figure[] = [
  { id: "fig-1", label: "Volunteers", value: "2500+", sort: 1 },
  { id: "fig-2", label: "Associates", value: "250+", sort: 2 },
  { id: "fig-3", label: "Provisional Members", value: "20", sort: 3 },
  { id: "fig-4", label: "Executive Members", value: "15", sort: 4 },
];

export const seedOfficeBearers: OfficeBearer[] = [
  { id: "ob-1", role: "President", name: "Asadullah Mughal", sort: 1 },
  { id: "ob-2", role: "General Secretary", name: "Saad Tariq", sort: 2 },
  { id: "ob-3", role: "West Wing", name: "Hamza Razi Affan", sort: 3 },
  { id: "ob-4", role: "East Wing", name: "Muhammad Zammad", sort: 4 },
];

export const seedDepartments: Department[] = [
  {
    id: "dep-1",
    name: "Media Department",
    head: "Ahmed Naeem",
    description:
      "The voice and visual identity of Youth Insight. The team handles social media, graphic design, photography, videography, event coverage, outreach and documentation.",
    sort: 1,
  },
  {
    id: "dep-2",
    name: "Research and Development Department",
    head: "Ahmed Raja",
    description:
      "Researches issues facing Muslim youth, develops programmes and curriculum, leads strategic planning and uses surveys and data to improve our work.",
    sort: 2,
  },
  {
    id: "dep-3",
    name: "Finance Department",
    head: "Ibraheem Amin",
    description:
      "Manages budgets, records, financial reports and fundraising, and makes sure funds are spent responsibly and transparently.",
    sort: 3,
  },
  {
    id: "dep-4",
    name: "Library Department",
    head: "Mudassar Anwar",
    description:
      "Curates Islamic and educational resources, manages physical and digital collections, recommends books for study circles and promotes a culture of reading.",
    sort: 4,
  },
];

export const seedAdvisors: Advisor[] = [
  { id: "adv-1", name: "Wahaj Siraj", designation: "CEO, Nayatel", sort: 1 },
  { id: "adv-2", name: "Yousuf Almas", designation: "CEO, Eduvision", sort: 2 },
  { id: "adv-3", name: "Khalid Rehman", designation: "Director, IPS", sort: 3 },
  { id: "adv-4", name: "Ahsan Javed", designation: "DO, Adam's ISB", sort: 4 },
];

export const seedChapters: Chapter[] = [
  { id: "ch-1", university: "NUST", president: "Rai Azmat Tariq", active: true, sort: 1 },
  { id: "ch-2", university: "NUML", president: "Ashiq ur Rehman", active: true, sort: 2 },
  { id: "ch-3", university: "FAST", president: "Shais Tariq", active: true, sort: 3 },
  { id: "ch-4", university: "IQRA H-9 Campus", president: "Saif Abbasi", active: true, sort: 4 },
  { id: "ch-5", university: "SZABIST", president: "Farukh Abbasi", active: true, sort: 5 },
  { id: "ch-6", university: "Bahria E-8 Campus", president: "Mamoon Ahmed", active: true, sort: 6 },
  { id: "ch-7", university: "AIR", president: "Bilal Fahad", active: true, sort: 7 },
  { id: "ch-8", university: "PIEAS", president: "Zuraiz Riyan", active: true, sort: 8 },
  { id: "ch-9", university: "IST", president: "Rabeet Hassan", active: true, sort: 9 },
  { id: "ch-10", university: "COMSATS", president: "Osiad ur Rehman", active: true, sort: 10 },
  { id: "ch-11", university: "HAMDARD", president: "Khuram Asghar", active: true, sort: 11 },
  { id: "ch-12", university: "KMU", president: "Arif Hussain", active: true, sort: 12 },
  { id: "ch-13", university: "CUST", president: "Sibghat Ullah", active: true, sort: 13 },
  { id: "ch-14", university: "SHIFA", president: "Abdullah", active: true, sort: 14 },
  { id: "ch-15", university: "IBADAT", president: "Abdullah", active: true, sort: 15 },
  { id: "ch-16", university: "NDU", president: "Basim Ahmed", active: true, sort: 16 },
  { id: "ch-17", university: "IQRA Chak Shehzad", president: "Daniyal", active: true, sort: 17 },
  { id: "ch-18", university: "Al Hamd Islamic University", president: "Abdullah", active: true, sort: 18 },
];

export const seedEvents: EventItem[] = [
  { id: "ev-1", title: "Fastabiqul Khairat (Ramadan Drive)", type: "upcoming", event_date: null, description: "Our flagship Ramadan good-deeds drive.", sort: 1 },
  { id: "ev-2", title: "Youthon", type: "upcoming", event_date: null, description: null, sort: 2 },
  { id: "ev-3", title: "YI-MUN", type: "upcoming", event_date: null, description: "Youth Insight Model United Nations.", sort: 3 },
  { id: "ev-4", title: "YRC (Youth Resurgence Camp)", type: "upcoming", event_date: null, description: null, sort: 4 },
  { id: "ev-5", title: "CYE-26'", type: "recent", event_date: null, description: "Our recent flagship event.", sort: 5 },
];

export const seedGallery: GalleryItem[] = [
  { id: "g-1", image_url: "", caption: "Moments from our camps", sort: 1 },
  { id: "g-2", image_url: "", caption: "Orientations", sort: 2 },
  { id: "g-3", image_url: "", caption: "Seminars", sort: 3 },
  { id: "g-4", image_url: "", caption: "Stalls", sort: 4 },
  { id: "g-5", image_url: "", caption: "Community visits", sort: 5 },
];

export const seedResources: ResourceItem[] = [
  { id: "res-1", title: "Youth Insight Prospectus", description: "An overview of who we are, our mission and programmes.", category: "Prospectus", url: "#", sort: 1 },
  { id: "res-2", title: "Volunteer Form", description: "Start your journey - sign up as a volunteer.", category: "Form", url: "/join", sort: 2 },
  { id: "res-3", title: "Associate Form", description: "Ready for the next step? Apply to become an Associate.", category: "Form", url: "/join", sort: 3 },
  { id: "res-4", title: "Recommended Reading", description: "Curated Islamic and educational reading from our Library Department.", category: "Reading", url: "#", sort: 4 },
];

export const seedFaqs: Faq[] = [
  {
    id: "faq-1",
    question: "What is Youth Insight?",
    answer:
      "A student organisation working to engage, enroll and equip students with Islamic knowledge and modern skills, to establish an Islamic way of life in society.",
    sort: 1,
  },
  {
    id: "faq-2",
    question: "What will I gain?",
    answer:
      "Islamic knowledge, character development, leadership training, practical skills, mentorship, a supportive community and opportunities for social impact.",
    sort: 2,
  },
  {
    id: "faq-3",
    question: "Who can join, and how?",
    answer:
      "Any student enrolled at a university in Islamabad or Rawalpindi who agrees with our vision and mission. See the Join Us page to begin as a volunteer.",
    sort: 3,
  },
];

export const seedArticles: Article[] = [
  {
    id: "art-1",
    title: "Why Modern Youth Need Islamic Knowledge More Than Ever",
    slug: "why-modern-youth-need-islamic-knowledge",
    author: "Hassan Raza",
    published_date: "2026-04-08",
    excerpt:
      "In an age of information overload and ideological confusion, Islamic knowledge isn't just valuable - it's essential.",
    cover_image: null,
    status: "published",
    sort: 1,
    body: `We live in an age of unprecedented access to information. A quick Google search can answer almost any question. YouTube tutorials can teach us anything from coding to cooking. Social media keeps us connected to millions of voices and perspectives.

Yet despite-or perhaps because of-this information overload, young Muslims today face a crisis of understanding when it comes to their faith.

## The Knowledge Gap

Most of us grew up with basic Islamic education: learning to read the Quran, memorizing some surahs, knowing the five pillars. But when we enter university and encounter complex questions about life, morality, purpose, and society, that foundation often feels insufficient.

Questions arise: How does Islam address modern economic systems? What's the Islamic perspective on gender equality? How do I reconcile scientific knowledge with religious faith? What does Islam say about mental health, social justice, or political participation?

Without proper Islamic knowledge, we're left vulnerable to two dangerous extremes:

- Blind Following: Accepting whatever we're told without understanding, leading to a faith that's fragile and easily shaken.
- Selective Rejection: Dismissing parts of Islam that seem "outdated" or "irrelevant" based on superficial understanding.

Both approaches leave us disconnected from the true wisdom and guidance that Islam offers.

## Beyond Google Searches

You can't build Islamic understanding from random YouTube videos and social media posts. Real knowledge requires:

- Systematic Study: Understanding how different aspects of Islam connect and support each other
- Authentic Sources: Learning from the Quran, Sunnah, and scholars who've spent years studying
- Critical Thinking: Engaging with ideas deeply rather than accepting or rejecting them superficially
- Practical Application: Knowing how to implement Islamic principles in contemporary life

This is what Youth Insight's study circles provide. We don't just discuss abstract theology-we tackle real issues that students face, using authentic Islamic knowledge as our foundation.

## The Transformation

When you truly understand Islam, something powerful happens:

Confidence: You're not defensive about your faith because you understand its wisdom.

Clarity: You have a framework for making decisions and navigating life's complexities.

Purpose: You see how your education, career, and daily choices fit into a larger mission.

Resilience: Your faith isn't based on emotions or culture, but on solid understanding.

I've seen it happen countless times in our study circles. Students who felt confused or disconnected from Islam discover its relevance and beauty. Those who practiced Islam out of habit or family obligation develop genuine conviction. Those who felt Islam was restrictive realize it's actually liberating.

## The Urgency

We're preparing for careers in medicine, engineering, business, law, and technology. We're going to be doctors, entrepreneurs, policymakers, and educators. We'll shape Pakistan's future in significant ways.

But what good is technical expertise without moral guidance? What's the point of professional success if we lose our Islamic identity in the process? How can we contribute to building an Islamic society if we don't understand what that even means?

This is why Youth Insight exists. We're not just another student society organizing events and competitions. We're building a generation of students who are:

- Deeply knowledgeable about Islam
- Highly skilled in modern sciences
- Strongly committed to Islamic values
- Actively working toward positive change

## Your Invitation

If you've ever felt like your Islamic knowledge isn't enough to answer the questions you face, you're not alone. If you've ever wanted to understand your faith at a deeper level, this is your opportunity.

Our study circles are open to all students. Come with your questions, your doubts, your curiosity. Come ready to think, discuss, and grow.

Because in an age of information overload and ideological confusion, Islamic knowledge isn't just valuable-it's essential.`,
  },
  {
    id: "art-2",
    title: "Finding Balance: Faith, Studies, and Campus Life",
    slug: "finding-balance-faith-studies-campus-life",
    author: "Ayesha Rahman",
    published_date: "2026-04-12",
    excerpt:
      "Balance doesn't mean giving equal time to everything. It means prioritising what matters and being fully present in whatever you're doing.",
    cover_image: null,
    status: "published",
    sort: 2,
    body: `University life can be overwhelming. Between lectures, assignments, exams, and social commitments, it's easy to feel there aren't enough hours in the day. Add to that the spiritual responsibilities we carry as Muslims, and many students find themselves struggling to maintain balance.

I joined Youth Insight during my second semester, and it completely changed how I approach this challenge. Here's what I've learned:

## 1. Structure Creates Freedom

Before joining, my days felt chaotic. I'd rush through prayers between classes, skip breakfast to finish assignments, and constantly feel guilty about not doing "enough" in any area of my life. Youth Insight's structured approach-monthly meetings, regular study circles, planned activities-taught me that structure doesn't restrict you; it liberates you.

When you know you have a study circle every Tuesday at 4 PM, you plan your week around it. When you commit to a team meetup on Friday, you organize your assignments accordingly. Structure creates accountability, and accountability creates consistency.

## 2. Community Makes Everything Easier

The most valuable thing I've gained from Youth Insight isn't just Islamic knowledge or leadership skills-it's the community. When you're surrounded by people who share your values and goals, maintaining your faith on campus becomes natural rather than difficult.

Need to pray Zuhr? Your Youth Insight friends are heading to the prayer room too. Struggling with an assignment? Someone in your chapter is taking the same course. Feeling spiritually low? Your study circle is there for support and encouragement.

## 3. Knowledge Brings Clarity

Our study circles don't just cover "Islamic topics"-they address real questions that students face. How do I maintain my character in a mixed environment? What's the Islamic perspective on modern career choices? How do I balance family expectations with personal goals?

Having clarity on these issues reduces the mental burden. You're not constantly questioning your choices or feeling conflicted about your identity. You know who you are, what you stand for, and where you're going.

## 4. Service Gives Purpose

When your university experience is just about grades and graduation, it feels hollow. But when you're part of something bigger-working toward establishing Islamic values in society, helping fellow students grow, organizing events that benefit the community-your daily struggles gain meaning.

That 8 AM class becomes bearable when you remember you're building knowledge to serve a greater purpose. That difficult project becomes manageable when you see it as developing skills you'll use to benefit the ummah.

## The Truth About Balance

Here's what I've realized: balance doesn't mean giving equal time to everything. It means prioritizing what matters and being fully present in whatever you're doing.

When I'm in class, I focus on learning. When I'm in a study circle, I engage deeply with the discussion. When I'm with family, I'm genuinely there. When I'm working on a Youth Insight project, I give it my best effort.

Youth Insight hasn't added to my stress-it's given me tools to manage it. The friends I've made, the knowledge I've gained, and the sense of purpose I've developed have made university life not just manageable, but meaningful.

If you're struggling to find balance, maybe what you need isn't less commitment-maybe you need the right kind of commitment. Come to one of our study circles. Attend a public event. Talk to current members. You might discover, like I did, that the missing piece wasn't time management-it was community, clarity, and purpose.`,
  },
  {
    id: "art-3",
    title: "Youth Insight Talent Expo 2024: Islamabad's Biggest Student Collaboration",
    slug: "youth-insight-talent-expo-2024",
    author: "Youth Insight Media",
    published_date: "2024-12-20",
    excerpt:
      "Over 1,500 students from private universities across the capital came together for an unforgettable three-day mega event.",
    cover_image: null,
    status: "published",
    sort: 3,
    body: `Youth Insight Islamabad made history with the spectacular Talent Expo 2024, bringing together over 1,500 students from private universities across the capital for an unforgettable three-day mega event. Held at the Pakistan Sports Complex from December 14-16, 2024, the expo showcased the extraordinary talent, creativity, and Islamic spirit of Islamabad's youth.

The event was a collaborative effort involving all Youth Insight chapters from FAST, COMSATS, Air University, SZABIST, IQRA University, PIEAS, Bahria University, Riphah International University, and Foundation University. Students from across these institutions worked together for months to create Islamabad's largest student-organized event.

## A Showcase of Excellence

The Talent Expo featured an incredible range of activities and competitions:

- Academic Excellence Zone: Science exhibitions, research presentations, and innovation displays from engineering, IT, and business students
- Creative Arts Arena: Calligraphy competitions, nasheeds, Islamic poetry, graphic design showcases, and photography exhibitions
- Sports Tournament: Inter-university cricket, football, badminton, and table tennis championships
- Public Speaking Competition: Debates and speeches on contemporary Islamic and social issues
- Tech Innovation Hub: Coding competitions, app development showcases, and AI/ML project demonstrations
- Career & Entrepreneurship Fair: Networking opportunities with industry professionals and startup founders
- Culinary Festival: Traditional food stalls representing Pakistan's diverse cuisine

## Spiritual & Educational Highlights

Beyond competitions and activities, the expo included powerful spiritual and educational sessions:

- Keynote speeches from renowned Islamic scholars on "Youth and the Future of Pakistan"
- Panel discussions on "Balancing Faith and Modern Education"
- Workshop on "Leadership in Islam: Principles and Practice"
- Quran recitation competition with participants from all universities
- Evening spiritual gatherings with collective dhikr and duas

## Breaking Records

The Talent Expo 2024 set new benchmarks for student events in Islamabad:

- 1,500+ participants from 9 private universities
- 50+ competitions and activities across three days
- 200+ volunteers working seamlessly across departments
- 25+ sponsors and partners supporting the event
- 5,000+ visitors including students, families, and community members

"This wasn't just an event-it was a movement," says Nafeel Javaid, Chief Coordinator and lead organizer. "We proved that when students from different universities unite under a common Islamic vision, incredible things happen. The collaboration, dedication, and spirit displayed by every chapter was truly inspiring."

## Unity in Diversity

One of the expo's most beautiful aspects was witnessing students from different universities, backgrounds, and disciplines coming together as one ummah. FAST students collaborated with COMSATS teams, SZABIST volunteers supported IQRA participants, and Air University members coordinated with PIEAS chapters-all working toward a shared goal.

"The bonds formed during this expo will last a lifetime," shares Abdullah, COMSATS Chapter President. "We weren't competing against each other; we were building something together. That's the true spirit of Youth Insight."

## Community Impact

The expo also had a significant community service component. A portion of the proceeds was donated to local orphanages and madrasahs, and the event included a charity drive that collected books, clothes, and educational materials for underprivileged students.

## Looking Ahead

Following the massive success of Talent Expo 2024, Youth Insight Islamabad has announced plans to make it an annual flagship event. Preparations for Talent Expo 2025 are already underway, with even more ambitious plans to expand participation and impact.

"This is just the beginning," declares Asadullah Mughal, Society President. "Youth Insight Islamabad has shown what dedicated, faith-driven students can achieve. Imagine what we'll accomplish in the years to come."`,
  },
  {
    id: "art-4",
    title: "Youth Insight Islamabad Launches Spring 2026 Volunteer Drive",
    slug: "spring-2026-volunteer-drive",
    author: "Youth Insight Media",
    published_date: "2026-04-15",
    excerpt:
      "A week-long campaign across all university chapters in the capital aims to engage new students and introduce them to our mission.",
    cover_image: null,
    status: "published",
    sort: 4,
    body: `Youth Insight Islamabad has officially kicked off its Spring 2026 Induction Drive across all university chapters in the capital. The week-long campaign aims to engage new students and introduce them to the organization's mission of shaping lives with divine guidance.

Chapter Presidents across NUST, COMSATS, FAST, AIR, and other institutions have organized interactive stalls, info sessions, and meet-and-greet events. "We've seen incredible enthusiasm from freshmen and senior students alike," says Asadullah Mughal, Society President. "This semester, we're focusing on creating meaningful connections and showing students how Youth Insight can transform their university experience."

The volunteer drive includes campus tours, introduction to study circles, sports activities, and one-on-one sessions with current members. Interested students can sign up as volunteers and begin their journey with Youth Insight.`,
  },
];
