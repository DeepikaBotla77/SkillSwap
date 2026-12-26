import {
  Code2,
  Figma,
  Mic,
  Palette,
  Film,
  Terminal,
  TrendingUp,
  Camera,
  Search,
  Share2,
  Handshake,
} from 'lucide-react';

export const SKILL_CATEGORIES = [
  'All',
  'Technology',
  'Design',
  'Communication',
  'Creative',
  'Business',
];

export const SKILLS = [
  {
    id: 'web-development',
    name: 'Web Development',
    description:
      'Learn HTML, CSS, JavaScript, React, and build modern websites.',
    category: 'Technology',
    icon: Code2,
    iconBg: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
    accentBar: 'from-[#6C4CEB] to-blue-500',
    learners: '142',
    duration: '4–6 weeks',
    level: 'Beginner to Advanced',
    topics: [
      'Semantic HTML5 & responsive CSS Grid/Flexbox',
      'Modern JavaScript (ES6+), DOM & async APIs',
      'Component-driven UI development with React',
      'Deploying fast static sites & portfolios',
    ],
    exchangeTip: 'Pairs well with UI/UX Design, Copywriting, or Digital Marketing.',
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    description:
      'Learn user interface design, wireframing, prototyping, and Figma.',
    category: 'Design',
    icon: Figma,
    iconBg: 'bg-purple-50 text-[#6C4CEB] ring-purple-100',
    badgeClass: 'bg-purple-50 text-[#5a38d9] border-purple-200/70',
    accentBar: 'from-purple-500 to-pink-500',
    learners: '118',
    duration: '3–5 weeks',
    level: 'Beginner to Intermediate',
    topics: [
      'User research, personas & information architecture',
      'Low- and high-fidelity wireframing in Figma',
      'Design systems, typography & accessible contrast',
      'Interactive prototypes & usability feedback loops',
    ],
    exchangeTip: 'Many students trade Figma skills for frontend React coding help.',
  },
  {
    id: 'public-speaking',
    name: 'Public Speaking',
    description:
      'Improve communication, presentation, and confidence.',
    category: 'Communication',
    icon: Mic,
    iconBg: 'bg-sky-50 text-sky-600 ring-sky-100',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/70',
    accentBar: 'from-sky-500 to-indigo-500',
    learners: '96',
    duration: '2–4 weeks',
    level: 'All Levels',
    topics: [
      'Structuring persuasive talks and pitch decks',
      'Vocal pacing, body language & stage presence',
      'Handling Q&A sessions and live nerves calmly',
      'Mock presentations with constructive peer critique',
    ],
    exchangeTip: 'Ideal to trade alongside hackathon demos, editing, or coding.',
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    description:
      'Learn creative designs, branding, posters, and visual content.',
    category: 'Design',
    icon: Palette,
    iconBg: 'bg-fuchsia-50 text-fuchsia-600 ring-fuchsia-100',
    badgeClass: 'bg-purple-50 text-[#5a38d9] border-purple-200/70',
    accentBar: 'from-fuchsia-500 to-[#6C4CEB]',
    learners: '104',
    duration: '3–4 weeks',
    level: 'Beginner to Intermediate',
    topics: [
      'Color theory, visual hierarchy & grid layouts',
      'Logo design, typography pairing & brand kits',
      'Event posters, social carousels & print prep',
      'Practical workflows in Illustrator, Canva & Photoshop',
    ],
    exchangeTip: 'Popular trade for students needing club logos or portfolio sites.',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    description:
      'Learn video editing, transitions, storytelling, and content creation.',
    category: 'Creative',
    icon: Film,
    iconBg: 'bg-rose-50 text-rose-600 ring-rose-100',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/70',
    accentBar: 'from-rose-500 to-orange-400',
    learners: '89',
    duration: '3–5 weeks',
    level: 'Beginner to Intermediate',
    topics: [
      'Timeline editing, pacing & narrative storytelling',
      'Clean transitions, keyframing & motion graphics',
      'Audio cleanup, sound design & captioning',
      'Export settings for YouTube, Reels & shorts',
    ],
    exchangeTip: 'Creators often swap video skills for SEO or photography coaching.',
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    description:
      'Learn Python fundamentals, automation, and programming concepts.',
    category: 'Technology',
    icon: Terminal,
    iconBg: 'bg-blue-50 text-blue-600 ring-blue-100',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
    accentBar: 'from-blue-500 to-cyan-500',
    learners: '164',
    duration: '4–6 weeks',
    level: 'Beginner to Intermediate',
    topics: [
      'Core syntax, data structures & clean functions',
      'Problem solving, debugging & OOP fundamentals',
      'Automating everyday file & spreadsheet tasks',
      'Introductory scripting with APIs and data libraries',
    ],
    exchangeTip: 'Great exchange for Graphic Design, Public Speaking, or Photography.',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    description:
      'Explore SEO, social media marketing, and online branding.',
    category: 'Business',
    icon: TrendingUp,
    iconBg: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    accentBar: 'from-emerald-500 to-teal-500',
    learners: '77',
    duration: '3–4 weeks',
    level: 'Beginner Friendly',
    topics: [
      'On-page SEO, keyword intent & search visibility',
      'Content calendars & social media growth loops',
      'Personal branding for portfolios and campus clubs',
      'Reading engagement metrics & iterating campaigns',
    ],
    exchangeTip: 'Pairs naturally with Web Development and Graphic Design.',
  },
  {
    id: 'photography',
    name: 'Photography',
    description:
      'Learn camera basics, composition, lighting, and editing.',
    category: 'Creative',
    icon: Camera,
    iconBg: 'bg-amber-50 text-amber-600 ring-amber-100',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/70',
    accentBar: 'from-amber-500 to-rose-500',
    learners: '82',
    duration: '2–4 weeks',
    level: 'All Levels',
    topics: [
      'Exposure triangle: aperture, shutter speed & ISO',
      'Rule of thirds, leading lines & framing portraits',
      'Natural and low-light shooting techniques',
      'Color grading and retouching in Lightroom',
    ],
    exchangeTip: 'Exchange campus shoots for web portfolios or presentation prep.',
  },
];

export const HERO_STATS = [
  { value: 500, suffix: '+', label: 'Students' },
  { value: 100, suffix: '+', label: 'Skills' },
  { value: 1000, suffix: '+', label: 'Skill Exchanges' },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Discover Skills',
    description: 'Explore skills you are interested in learning.',
    detail:
      'Browse categories from coding to creative media and pick the exact topic you want to pick up next.',
    icon: Search,
    accent: 'from-[#6C4CEB] to-indigo-500',
    softBg: 'bg-purple-50 text-[#6C4CEB]',
  },
  {
    step: '02',
    title: 'Share Your Knowledge',
    description: 'Tell the community what you can teach.',
    detail:
      'Submit a quick exchange profile listing your strengths, your level, and what you hope to learn in return.',
    icon: Share2,
    accent: 'from-blue-500 to-sky-500',
    softBg: 'bg-blue-50 text-blue-600',
  },
  {
    step: '03',
    title: 'Connect and Exchange',
    description: 'Connect with students and exchange knowledge.',
    detail:
      'Schedule peer sessions, work on real mini-projects together, and level up without spending a rupee.',
    icon: Handshake,
    accent: 'from-violet-500 to-fuchsia-500',
    softBg: 'bg-violet-50 text-violet-600',
  },
];

// Clearly marked as sample student testimonials in the UI.
export const SAMPLE_TESTIMONIALS = [
  {
    id: 't1',
    name: 'Ananya Sharma',
    role: 'B.Tech CS, 3rd Year',
    initials: 'AS',
    avatarGradient: 'from-[#6C4CEB] to-blue-500',
    swapSummary: 'Taught React → Learned UI/UX Design',
    quote:
      'I traded four weekend React mentoring sessions for Figma wireframing lessons. My hackathon prototype went from clunky to genuinely clean.',
  },
  {
    id: 't2',
    name: 'Rohan Mehta',
    role: 'Mass Communication, 2nd Year',
    initials: 'RM',
    avatarGradient: 'from-sky-500 to-indigo-500',
    swapSummary: 'Taught Public Speaking → Learned Python',
    quote:
      'Helping a peer prep for her tech conference talk while she walked me through Python automation made learning feel effortless and social.',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    role: 'Visual Arts, Final Year',
    initials: 'PN',
    avatarGradient: 'from-fuchsia-500 to-[#6C4CEB]',
    swapSummary: 'Taught Photography → Learned Digital Marketing',
    quote:
      'I finally understand SEO and content planning for my portfolio site—all by exchanging campus portrait shoots with a marketing student.',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'Is SkillSwap completely free for students?',
    answer:
      'Yes. SkillSwap is built around peer-to-peer knowledge exchange rather than paid tutoring. You share something you know in return for learning a skill you want to build.',
  },
  {
    id: 'faq-2',
    question: 'Do I need to be an expert to teach a skill?',
    answer:
      'Not at all! Even intermediate or confident beginners make great peer mentors. You can choose Beginner, Intermediate, or Advanced on the submission form so you get matched at the right pace.',
  },
  {
    id: 'faq-3',
    question: 'Where are my submitted exchange requests saved?',
    answer:
      'In this frontend demo build, every validated request is stored directly in your browser using LocalStorage so it persists across page refreshes with no external server required. You can view or remove your saved requests right below the form.',
  },
  {
    id: 'faq-4',
    question: 'Can I exchange skills that are not listed in the cards?',
    answer:
      'Absolutely. The Explore Skills grid highlights eight popular categories, but the exchange form accepts any skill you can teach and any skill you want to learn—from music production to data analysis.',
  },
  {
    id: 'faq-5',
    question: 'How do students typically structure a skill swap?',
    answer:
      'Most pairs start with a short 30-minute intro chat to align on goals, then alternate 1-hour hands-on sessions each week—spending the first session on one skill and the next on the other.',
  },
];
