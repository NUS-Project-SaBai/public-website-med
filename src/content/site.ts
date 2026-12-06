// Edit this file to update copy, links, statistics, and replaceable media.
// Source notes and unresolved items are recorded in docs/DESIGN.md.
export const site = {
  name: 'Project Sa’Bai',
  email: 'projectsabai@gmail.com',
  instagram: 'https://www.instagram.com/projectsabai/',
  facebook: 'https://www.facebook.com/projectsabai/',
  executiveSummary:
    'https://www.canva.com/design/DAHCPU8Xcs8/EvOqJcnocj3WaCVEohNiwg/edit',
  // Use an official public viewer URL here when one is supplied.
  executiveSummaryLabel: 'Open executive summary',
  // Add a current, approved QR image under public/images, its expiry date,
  // and the verified recipient. The site hides expired/incomplete QR codes.
  donation: { qrImage: '', expiresOn: '', recipient: '' },
  // Add a locally hosted MP4 path (e.g. /videos/sabai.mp4) and caption.
  video: { src: '', caption: 'A closer look at our work in Cambodia.' },
  photos: {
    community: {
      src: '/images/school-community.jpg',
      alt: 'A Project Sa’Bai volunteer with schoolchildren in Cambodia',
    },
    connection: {
      src: '/images/volunteer-and-child.jpg',
      alt: 'A smiling Project Sa’Bai volunteer and a child outside a school',
    },
    smiles: {
      src: '/images/our-story/a-few-smiles-with-love.png',
      alt: 'A few smiles with love',
    },
    connectionFirst: {
      src: '/images/our-story/connection-comes-first.jpg',
      alt: 'Connection comes first',
    },
  },
  supporters: '/images/supporters.png',
}

// Individual sponsor logos (cut from supporters.png) for the scrolling strip
// in the footer. Add, remove or reorder entries here.
export const sponsors = [
  { name: 'Pilot', logo: '/images/sponsors/pilot.png' },
  { name: 'Searle', logo: '/images/sponsors/searle.png' },
  { name: 'Guardian', logo: '/images/sponsors/guardian.png' },
  { name: 'LD', logo: '/images/sponsors/ld.png' },
  { name: 'Willkids International School', logo: '/images/sponsors/willkids.png' },
  { name: 'Nanyka Soksabbay Pharma (SCNC)', logo: '/images/sponsors/scnc.png' },
  { name: 'Getz Pharma', logo: '/images/sponsors/getz.png' },
  { name: 'Yarrow Medical', logo: '/images/sponsors/yarrow.png' },
  { name: 'U Care Pharmacy', logo: '/images/sponsors/ucare.png' },
  { name: 'Phillip Bank', logo: '/images/sponsors/phillipbank.png' },
  { name: 'Yeo’s', logo: '/images/sponsors/yeos.png' },
]

// Every photo slot on the home page uses this image until the owner picks
// approved Google Drive pictures. Replace per slot when real photos arrive.
export const placeholderPhoto = site.photos.community

// Hero background slides. Captions are clearly labelled placeholders.
export const heroSlides = [
  {
    photo: {
      src: '/images/hero/photoplaceholder-1.jpg',
      alt: 'A Project Sa’Bai volunteer with schoolchildren in Cambodia',
    },
    caption: 'A Project Sa’Bai volunteer with schoolchildren in Cambodia',
  },
  {
    photo: {
      src: '/images/hero/photoplaceholder-2.jpg',
      alt: 'Project Sa’Bai community outreach in Cambodia',
    },
    caption: 'Project Sa’Bai community outreach in Cambodia',
  },
  {
    photo: {
      src: '/images/hero/photoplaceholder-3.jpg',
      alt: 'Project Sa’Bai photo placeholder 3',
    },
    caption: 'Building brighter futures through community care',
  },
  {
    photo: {
      src: '/images/hero/photoplaceholder-4.jpg',
      alt: 'Project Sa’Bai volunteers working together in Cambodia',
    },
    caption: 'Working together for healthier communities in Cambodia',
  },
]

// "Get involved" cards. `href` is filled in by the component (email links).
export const waysToHelp = [
  {
    icon: 'gift',
    title: 'Give a gift',
    text: 'Monetary gifts fund transport, referrals and clinic supplies.',
    link: 'Donate',
    subject: 'Donating to Project Sa’Bai',
  },
  {
    icon: 'supplies',
    title: 'Send supplies',
    text: 'Medication, medical equipment and health education materials.',
    link: 'See what we need',
    subject: 'Donating supplies to Project Sa’Bai',
  },
  {
    icon: 'globe',
    title: 'Sponsor a trip',
    text: 'Back a recce or main trip as a community, impact or journey partner.',
    link: 'View sponsor tiers',
    subject: 'Sponsoring a Project Sa’Bai trip',
  },
  {
    icon: 'mail',
    title: 'Talk to us',
    text: 'Questions or partnership ideas? Our project directors reply personally.',
    link: 'Email the team',
    subject: 'Hello Project Sa’Bai',
  },
] as const

export const impact = [
  { value: '6', label: 'clinics held' },
  { value: '1,081', label: 'patients served' },
  { value: '728', label: 'students screened' },
  { value: '460', label: 'patients referred' },
]

export const vision = [
  {
    title: 'Improve',
    text: 'Health, knowledge, and living standards of underserved Cambodians.',
  },
  {
    title: 'Integrate',
    text: 'Reconnect Cambodians with their local healthcare system.',
  },
  {
    title: 'Inspire',
    text: 'Future Cambodian doctors and healthcare workers to give back to their communities.',
  },
]

export const programmes = [
  {
    title: 'Clinics',
    src: '/images/work/clinics.jpg',
    number: '01',
    short: 'Care that meets you where you are.',
    description:
      'Our village and school clinics bring together volunteer doctors and students from Singapore and Cambodia to provide accessible acute care and identify unmet health needs.',
    groups: [
      {
        title: 'Basic health screening',
        items: [
          'BMI and blood pressure',
          'Basic vision screening',
          'Doctor consultations and pharmacy',
          'Health education',
        ],
      },
      {
        title: 'Further care',
        items: [
          'Women’s clinics and advanced vision screening',
          'Referrals and further consultations',
          'Investigations including blood tests, X-rays, and ultrasound',
          'Dental screening, caries and sealant assessment, and scaling with University of Puthisastra students and professors',
        ],
      },
    ],
  },
  {
    title: 'Education',
    src: '/images/work/education.jpg',
    number: '02',
    short: 'Small lessons. Lifelong healthy habits.',
    description:
      'Health education gives communities the knowledge to care for themselves. We adapt our lessons for villagers, students, and parents.',
    groups: [
      {
        title: 'Learning together',
        items: [
          'Village education on prevention and management of acute and chronic illness',
          'Grade-specific school lessons on personal health and safety',
          'Parent presentations and personalised pamphlets on lifestyle and dietary habits',
        ],
      },
      {
        title: 'Beyond the classroom',
        items: [
          'Disease-specific education booths during clinics',
          'Health and hygiene materials that reinforce learning',
          'Working towards locally delivered lessons for lasting continuity',
        ],
      },
    ],
  },
  {
    title: 'Follow-ups',
    src: '/images/work/follow-ups.jpg',
    number: '03',
    short: 'Care continues after we leave.',
    description:
      'We connect patients to local providers and support long-term care, giving villagers the information and relationships to take ownership of their health.',
    groups: [
      {
        title: 'Continuity of care',
        items: [
          'Referrals and follow-ups for chronic conditions',
          'Personalised booklets explaining visit frequency, provider locations, and disease management',
          'Local partnerships for consultations, diagnostic tests, and specialist care',
        ],
      },
      {
        title: 'The Sa’Bai Card',
        items: [
          'Discounted services and priority queues with participating partners',
          'A partner directory and identifying window decals',
          '21 signed partner agreements in our 2026 project overview',
        ],
      },
    ],
  },
  {
    title: 'Ground chit-chats',
    src: '/images/work/ground-chit-chats.jpg',
    number: '04',
    short: 'Listen first. Build together.',
    description:
      'The best way to understand a community is to listen. Our Health Education committee learns directly from villagers, students, teachers, and principals.',
    groups: [
      {
        title: 'Conversations that matter',
        items: [
          'Door-to-door conversations about healthcare access, hygiene, and home remedies',
          'Student surveys on diet, exercise, sexual education, and health knowledge',
          'School meetings to shape relevant health education programmes',
        ],
      },
      {
        title: 'What we are learning',
        items: [
          'Frequent consumption of fried, processed, and sugary foods and drinks',
          'Gaps in first aid and wound care knowledge',
          'Opportunities to strengthen hygiene practices through tailored education',
        ],
      },
    ],
  },
]

export const communities = {
  villages: [
    'Tuek Thla',
    'Smaong, Takéo',
    'Baray Vihear',
    'Prey Sandek',
    'Brambei Mum',
  ],
  schools: [
    'Tuek Thla School',
    'Phum Chreh School',
    'Tuol Kouk School',
    'Smaong Primary & Secondary School',
    'Sok An Thnai BomBek High School',
  ],
}

export const phases = [
  {
    name: 'Pre-implementation',
    short: 'Understand',
    aim: 'Understand the community.',
    text: 'Build relationships with local stakeholders, identify healthcare needs through screenings, and listen through ground chit-chats.',
  },
  {
    name: 'Experimentation',
    short: 'Experiment',
    aim: 'Start small. Learn together.',
    text: 'Pilot screening, monitoring, and education initiatives with local partners. Gather feedback, refine the approach, and discuss health education in schools.',
  },
  {
    name: 'Scaling',
    short: 'Scale',
    aim: 'Grow what works.',
    text: 'Expand successful screening, monitoring, and education initiatives across the community, assess their effectiveness, and build NGO partnerships.',
  },
  {
    name: 'Monitoring',
    short: 'Monitor',
    aim: 'Keep learning and improving.',
    text: 'Review initiatives continuously and develop models that can be adapted to other villages.',
  },
  {
    name: 'Monitoring & handing over',
    short: 'Begin handover',
    aim: 'Put local leaders in the lead.',
    text: 'Equip Cambodian healthcare students and partners to independently plan and run initiatives.',
  },
  {
    name: 'Complete handover',
    short: 'Full handover',
    aim: 'A future led by the community.',
    text: 'Local partners run the initiatives independently. The Cambodian Wing supports occasional check-ins and monitors progress using key performance indicators.',
  },
]

export const initiatives = [
  {
    title: 'The Sa’Bai Card',
    tag: 'ACCESS TO CARE',
    text: 'Distributed to patients at our clinics, the card helps reconnect people with their local healthcare system through subsidies at partner organisations. A directory and window decals help patients find participating providers.',
  },
  {
    title: 'Referrals that bridge the gap',
    tag: 'CONTINUITY',
    text: 'In December 2024, 84 successful patient referrals connected patients to local services. Partnerships in Phnom Penh and Takéo supported discounted care, transport and initial consultation fees, chronic care follow-up, specialist referrals, and diagnostic testing.',
  },
  {
    title: 'BS2 education',
    tag: 'HEALTHCARE AFFORDABILITY',
    text: 'Our campaign introduces patients to the BS2 government-subsidised healthcare programme and encourages them to learn about enrolment. Future work will explore knowledge gaps and barriers through community discussions and targeted materials.',
  },
  {
    title: 'Ground chit-chats',
    tag: 'COMMUNITY VOICES',
    text: 'Findings from home visits, student surveys, and school meetings shape our lessons. Next steps include culturally sensitive women’s health and sexual education, and supporting local teachers and Cambodian volunteers to lead lessons.',
  },
  {
    title: 'Measuring impact, planning our exit',
    tag: 'LOCAL OWNERSHIP',
    text: 'Clinic exit interviews and KPI surveys help us evaluate our work. Our long-term goal is to transfer ownership to the Cambodian Wing and connect communities to reliable local hospitals, NGOs, and healthcare schemes.',
  },
]

export const futureInitiatives = [
  {
    title: 'Health education in schools',
    text: 'Train local teachers and Cambodian volunteers to teach myopia, dental health, and female hygiene, and work towards curriculum integration.',
  },
  {
    title: 'Everyday wellbeing',
    text: 'Continue distributing hygiene essentials and explore recycling solutions that reduce health hazards from burning waste.',
  },
  {
    title: 'Stronger local partnerships',
    text: 'Grow hospital, clinic, pharmacy, and NGO networks, improve procurement, and involve more Cambodian doctors and dentists.',
  },
  {
    title: 'Community libraries',
    text: 'Explore health and hygiene libraries at Smaong and SATBB, with children’s books in English, Chinese, and Khmer.',
  },
]

export const wings = [
  {
    title: 'Singapore Wing',
    eyebrow: 'MANY SKILLS, ONE PURPOSE',
    description:
      'Medical students from the NUS Yong Loo Lin School of Medicine work alongside NUS Computing students. Four medical student committees bring different strengths to a shared purpose.',
    detail:
      'Together, we plan clinics, build partnerships, develop education, and create the digital tools that support our work.',
  },
  {
    title: 'Cambodian Wing',
    eyebrow: 'LOCAL KNOWLEDGE, LASTING CHANGE',
    description:
      'Established in 2017, the Sa’Bai Cambodian Wing brings together Medicine, Dentistry, and Pharmacy students from the University of Puthisastra and the University of Health Sciences.',
    detail:
      'Our Cambodian volunteers shape culturally relevant care and are central to the transition towards locally led healthcare.',
  },
  {
    title: 'Volunteer doctors',
    eyebrow: 'EXPERIENCE WITH HEART',
    description:
      'Our volunteer doctors include NUS Medicine graduates, Project Sa’Bai alumni, emergency physicians, ophthalmologists, paediatricians, and other specialists.',
    detail:
      'Their expertise guides our clinical practice, project vision, and approach to care, while mentoring the next generation of healthcare workers.',
  },
]

export const committees = [
  {
    name: 'Pioneering',
    src: '/images/team/pioneering.jpg',
    text: 'Designs and pilots new initiatives, strengthens continuity of care, and builds partnerships for local ownership.',
  },
  {
    name: 'Public Relations',
    src: '/images/team/public-relations.jpg',
    text: 'Shares our story through media and outreach, engages the public, and manages sponsorships for clinics and welfare initiatives.',
  },
  {
    name: 'Pharmacy & Logistics',
    src: '/images/team/pharmacy-logistics.jpg',
    text: 'Organises medication, medical supplies, and clinic workflows, and coordinates the logistics that keep care moving.',
  },
  {
    name: 'Health Education',
    src: '/images/team/health-education.jpg',
    text: 'Delivers lessons and disease-specific education, and distributes materials that help students and villagers put learning into practice.',
  },
  {
    name: 'NUS Computing',
    src: '/images/team/nus-computing.jpg',
    text: 'Builds the digital interface behind our paperless clinics, supporting efficient healthcare delivery through interdisciplinary collaboration.',
  },
]

export const sponsorshipTiers = [
  {
    name: 'Community supporter',
    monetary: 'Below $1,000',
    inKind: 'Below $1,200',
    benefits: ['Social media mentions and write-ups on Instagram and Facebook'],
  },
  {
    name: 'Impact partner',
    monetary: '$1,000–$1,500',
    inKind: '$1,200–$1,500',
    benefits: [
      'Social media mentions and write-ups',
      'Annual executive summary feature',
      'Product placement in a publicity video',
    ],
  },
  {
    name: 'Journey partner',
    monetary: 'Above $1,500',
    inKind: 'Above $1,500',
    benefits: [
      'All Impact partner benefits',
      'Logo on the Project Sa’Bai banner',
      'Logo on volunteer and doctor shirts',
    ],
  },
]

export const budget = [
  { label: 'Volunteer support & transport', recce: 3072, main: 5760 },
  { label: 'Medical supplies', recce: 0, main: 3840 },
  { label: 'Referrals', recce: 0, main: 715 },
  { label: 'Health education printing', recce: 80, main: 770 },
]

export const contacts = [
  {
    name: 'Ethan Chong Gin Leen',
    role: 'Project Director',
    phone: '+65 8823 2239',
    email: 'ethanchongggg@gmail.com',
  },
  {
    name: 'Jowenlie Winardy',
    role: 'Project Director',
    phone: '+65 8625 5201',
    email: 'jowenliew@gmail.com',
  },
  {
    name: 'Ng Shu Zheng',
    role: 'Secretary-Treasurer',
    phone: '+65 8303 1238',
    email: 'muzhenggg2006@gmail.com',
  },
]
