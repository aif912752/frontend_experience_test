import {
  DashboardEvent,
  EventField,
  EventLevel,
  EventType,
  EventsQuery,
} from "@/modules/experience/domain/dashboard.types";

const eventTypes: EventType[] = [
  "Short Course",
  "Bootcamp",
  "Workshop",
  "Hackathon",
  "Competition",
  "Volunteer Program",
  "Social Event",
  "Masterclass",
  "Conference",
];

const eventFields: EventField[] = [
  "Academic & Intellectual",
  "Business & Economics",
  "Science & Research",
  "Engineering & Technology",
  "Mathematics & Data",
  "Social Sciences",
  "Law, Policy & Governance",
  "Arts & Design",
];

const eventLevels: EventLevel[] = [
  "School Level",
  "Local / District Level",
  "Provincial / City Level",
  "Regional / State Level",
  "National Level",
  "International Level",
];

const images = [
  "/app/assets/cards/card-01.svg",
  "/app/assets/cards/card-02.svg",
  "/app/assets/cards/card-03.svg",
  "/app/assets/cards/card-04.svg",
  "/app/assets/cards/card-05.svg",
];

const themes = [
  "from-cyan-900 via-slate-800 to-blue-900",
  "from-violet-900 via-indigo-900 to-slate-900",
  "from-blue-950 via-slate-900 to-cyan-900",
  "from-sky-200 via-blue-100 to-slate-100",
  "from-amber-700 via-rose-700 to-orange-900",
];

const MOCK_EVENTS: DashboardEvent[] = [
  {
    id: "event-icpc-world-finals-2026",
    title: "ICPC 2026 World Finals",
    university: "Association for Computing Machinery (ACM)",
    date: "Sep 15, 2026",
    time: "9:00 AM - 6:00 PM",
    location: "Luxor Convention Center, Luxor, Egypt",
    seats: "Qualified teams only",
    price: "Qualified Participation",
    sponsored: true,
    theme: themes[0],
    image: images[0],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Competition",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Medal",
    city: "Luxor",
    country: "Egypt",
  },
  {
    id: "event-google-io-2026",
    title: "Google I/O 2026",
    university: "Google",
    date: "May 14, 2026",
    time: "May 14 - May 15",
    location: "Shoreline Amphitheatre, Mountain View, CA / Online",
    seats: "Conference pass",
    price: "Free Registration",
    sponsored: true,
    theme: themes[1],
    image: images[1],
    isBookmarked: false,
    isRegistered: true,
    isHistory: true,
    type: "Conference",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Certificate",
    city: "Mountain View",
    country: "USA",
  },
  {
    id: "event-ethglobal-brussels-2026",
    title: "ETHGlobal Brussels 2026",
    university: "ETHGlobal Foundation",
    date: "Jul 12, 2026",
    time: "Jul 12 - Jul 14",
    location: "Brussels, Belgium",
    seats: "Teams of 1-4",
    price: "Free Registration",
    sponsored: true,
    theme: themes[2],
    image: images[2],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Hackathon",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Trophy",
    city: "Brussels",
    country: "Belgium",
  },
  {
    id: "event-microsoft-build-2026",
    title: "Microsoft Build 2026",
    university: "Microsoft",
    date: "May 21, 2026",
    time: "May 21 - May 23",
    location: "Seattle, WA / Online",
    seats: "Conference pass",
    price: "Free Registration",
    sponsored: true,
    theme: themes[3],
    image: images[3],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Conference",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Certificate",
    city: "Seattle",
    country: "USA",
  },
  {
    id: "event-aws-reinvent-2026",
    title: "AWS re:Invent 2026",
    university: "Amazon Web Services",
    date: "Dec 2, 2026",
    time: "Dec 2 - Dec 6",
    location: "Las Vegas, NV",
    seats: "Conference pass",
    price: "Paid Pass",
    sponsored: false,
    theme: themes[4],
    image: images[4],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Conference",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Certificate",
    city: "Las Vegas",
    country: "USA",
  },
  {
    id: "event-ethglobal-singapore-2026",
    title: "ETHGlobal Singapore 2026",
    university: "ETHGlobal Foundation",
    date: "Sep 6, 2026",
    time: "Sep 6 - Sep 8",
    location: "Singapore Expo, Singapore",
    seats: "Teams of 1-4",
    price: "Free Registration",
    sponsored: true,
    theme: themes[0],
    image: images[0],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Hackathon",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Trophy",
    city: "Singapore",
    country: "Singapore",
  },
  {
    id: "event-hack-the-box-2026",
    title: "Hack The Box CTF 2026 Global Finals",
    university: "Hack The Box",
    date: "Nov 15, 2026",
    time: "Nov 15 - Nov 17",
    location: "Athens, Greece",
    seats: "Qualified teams",
    price: "Team Registration",
    sponsored: true,
    theme: themes[1],
    image: images[1],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Competition",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Badge",
    city: "Athens",
    country: "Greece",
  },
  {
    id: "event-cisco-live-2026",
    title: "Cisco Live 2026",
    university: "Cisco Systems",
    date: "Jun 2, 2026",
    time: "Jun 2 - Jun 6",
    location: "Las Vegas, NV / Online",
    seats: "Conference pass",
    price: "Paid Pass",
    sponsored: false,
    theme: themes[2],
    image: images[2],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Conference",
    field: "Engineering & Technology",
    level: "International Level",
    rewardType: "Certificate",
    city: "Las Vegas",
    country: "USA",
  },
  {
    id: "event-kaggle-competition-2026",
    title: "Kaggle AI Competition Championship 2026",
    university: "Kaggle (Google)",
    date: "Oct 20, 2026",
    time: "Online 30-day challenge",
    location: "Online",
    seats: "Open participation",
    price: "Free Registration",
    sponsored: true,
    theme: themes[3],
    image: images[3],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Competition",
    field: "Mathematics & Data",
    level: "International Level",
    rewardType: "Medal",
    city: "Online",
    country: "Global",
  },
  {
    id: "event-dreamforce-2026",
    title: "Salesforce Dreamforce 2026",
    university: "Salesforce",
    date: "Sep 17, 2026",
    time: "Sep 17 - Sep 19",
    location: "San Francisco, CA",
    seats: "Conference pass",
    price: "Paid Pass",
    sponsored: false,
    theme: themes[4],
    image: images[4],
    isBookmarked: false,
    isRegistered: false,
    isHistory: false,
    type: "Conference",
    field: "Business & Economics",
    level: "International Level",
    rewardType: "Certificate",
    city: "San Francisco",
    country: "USA",
  },
];

const detailContent: Record<
  string,
  {
    overview: string;
    eligibility: string[];
    outcomes: string[];
    agenda: Array<{ time: string; topic: string; description: string }>;
    speakerRole: string;
    venueAddress: string;
    requirement: string;
    credentialTitle: string;
    credentialDescription: string;
  }
> = {
  "event-icpc-world-finals-2026": {
    overview:
      "The premier global competitive programming championship where elite university teams solve complex algorithmic problems. The 2026 World Finals in Luxor, Egypt featured 120+ teams from over 50 countries competing for gold, silver, and bronze medals.",
    eligibility: ["Qualified regional contest winners", "University student teams", "ICPC regional finalists"],
    outcomes: ["Gold, Silver, or Bronze medals", "Global recognition and ranking", "Career opportunities in top tech companies"],
    agenda: [
      { time: "09:00 AM", topic: "Opening Ceremony", description: "Parade of nations and welcome remarks." },
      { time: "10:00 AM", topic: "Competition Round", description: "5-hour intensive algorithmic problem-solving contest." },
      { time: "04:00 PM", topic: "Awards Ceremony", description: "Medal presentation and closing celebration." },
    ],
    speakerRole: "ICPC World Finals Judge",
    venueAddress: "Luxor Convention Center, Luxor, Egypt",
    requirement: "Be part of a qualified team and compete in the World Finals contest.",
    credentialTitle: "ICPC 2026 World Finals Medal",
    credentialDescription: "Gold, Silver, or Bronze medal awarded to top-performing teams at the ICPC World Finals in Luxor, Egypt.",
  },
  "event-google-io-2026": {
    overview:
      "Google's annual developer conference featuring keynotes, technical sessions, hands-on labs, and announcements about Android, Google Cloud, AI, Gemini, and Google's latest developer products and platforms.",
    eligibility: ["Registered attendees", "Developers building with Google technologies", "Students and professionals"],
    outcomes: ["Certificate of attendance", "Early access to Google betas", "Hands-on experience with new Google technologies"],
    agenda: [
      { time: "10:00 AM", topic: "Keynote Day 1", description: "Sundar Pichai and team announce major Google product updates and AI innovations." },
      { time: "Day 1-2", topic: "Technical Sessions & Workshops", description: "Deep-dive sessions on Android, Cloud, AI, Web, and Google platforms." },
      { time: "Throughout", topic: "Sandbox & Codelabs", description: "Interactive demos and hands-on learning experiences." },
    ],
    speakerRole: "Google Product Lead",
    venueAddress: "Shoreline Amphitheatre, Mountain View, CA with virtual attendance worldwide",
    requirement: "Register and attend Google I/O 2026 sessions either in-person or online.",
    credentialTitle: "Google I/O 2026 Attendance Certificate",
    credentialDescription: "Certificate of attendance issued to registered Google I/O 2026 participants.",
  },
  "event-ethglobal-brussels-2026": {
    overview:
      "A premier blockchain and Web3 hackathon in Brussels where developers build decentralized applications, smart contracts, and innovative blockchain solutions. Teams compete for over $500,000 in prizes across multiple tracks including DeFi, NFTs, and infrastructure.",
    eligibility: ["Developers 18+", "Teams of 1-4 members", "Blockchain/Web3 builders and designers"],
    outcomes: ["Cash prizes and trophies", "Investor and mentor networking", "Launch support for winning projects"],
    agenda: [
      { time: "Friday 6:00 PM", topic: "Opening Ceremony", description: "Kickoff, team formation, and challenge announcements." },
      { time: "Saturday-Sunday", topic: "Building & Hacking", description: "48-hour development sprint with mentors and workshops." },
      { time: "Sunday 5:00 PM", topic: "Demo Day & Awards", description: "Project pitches and trophy/cheque presentations." },
    ],
    speakerRole: "ETHGlobal Judge",
    venueAddress: "Brussels Expo, Brussels, Belgium",
    requirement: "Submit a working blockchain project and present at demo day.",
    credentialTitle: "ETHGlobal Brussels 2026 Winner Trophy",
    credentialDescription: "Trophy and cash prize awarded to top hackathon projects in Brussels across various blockchain categories.",
  },
  "event-microsoft-build-2026": {
    overview:
      "Microsoft's flagship developer conference focusing on Azure, AI, Copilot, GitHub, .NET, and Microsoft 365. Features keynotes, breakouts, labs, and certification opportunities for cloud and AI developers.",
    eligibility: ["Registered developers", "IT professionals", "Cloud architects and AI engineers"],
    outcomes: ["Certificate of attendance", "Microsoft certification exam discounts", "Hands-on Azure and AI training"],
    agenda: [
      { time: "09:00 AM", topic: "Day 1 Keynote", description: "Satya Nadella and team reveal latest Microsoft Azure and AI innovations including Copilot+" },
      { time: "Day 1-3", topic: "Technical Breakouts", description: "Sessions on Azure infrastructure, AI/ML, DevOps, and developer tools." },
      { time: "Throughout", topic: "Hands-on Labs", description: "Interactive Azure, Copilot Studio, and GitHub Copilot workshops." },
    ],
    speakerRole: "Microsoft Azure Architect",
    venueAddress: "Seattle, WA with global virtual participation",
    requirement: "Register and attend Microsoft Build 2026 sessions either in-person or online.",
    credentialTitle: "Microsoft Build 2026 Attendance Certificate",
    credentialDescription: "Certificate of attendance for Microsoft Build 2026 participants completing conference sessions.",
  },
  "event-aws-reinvent-2026": {
    overview:
      "Amazon Web Services' premier cloud computing conference featuring 1,000+ sessions on AWS innovations, AI/ML, serverless, databases, and cloud architecture. Includes keynotes, bootcamps, workshops, and certification opportunities.",
    eligibility: ["AWS customers and partners", "Cloud professionals", "IT decision makers"],
    outcomes: ["Certificate of completion", "AWS certification opportunities", "Exclusive AWS partner networking"],
    agenda: [
      { time: "Monday 08:00 AM", topic: "Keynote", description: "Dr. Werner Vogels and AWS leadership unveil latest AWS services and innovations." },
      { time: "Monday-Friday", topic: "Breakouts & Workshops", description: "200+ technical sessions across AWS cloud, AI, data, and security topics." },
      { time: "Throughout", topic: "Certification & Training", description: "AWS certification exams and hands-on labs at the Venetian." },
    ],
    speakerRole: "AWS Solutions Architect",
    venueAddress: "The Venetian and Palazzo, Las Vegas, NV",
    requirement: "Purchase conference pass and attend eligible sessions or complete certification exams.",
    credentialTitle: "AWS re:Invent 2026 Attendance Certificate",
    credentialDescription: "Certificate issued for attending AWS re:Invent 2026 conference sessions and completing required learning tracks.",
  },
  "event-ethglobal-singapore-2026": {
    overview:
      "Asia's leading Web3 and blockchain hackathon in Singapore where teams build decentralized applications using Ethereum, Layer 2 solutions, and emerging blockchain technologies. Features $400,000+ in prizes across DeFi, NFTs, and social impact tracks.",
    eligibility: ["Global developer community", "Teams of 1-4", "Blockchain and Web3 enthusiasts"],
    outcomes: ["Trophies and cash prizes", "Project incubation opportunities", "Singapore blockchain ecosystem access"],
    agenda: [
      { time: "Friday 06:00 PM", topic: "Kickoff", description: "Opening ceremony with challenges and team formation." },
      { time: "Saturday-Sunday", topic: "Hack Sprint", description: "48-hour building with mentors from major blockchain projects." },
      { time: "Sunday 05:00 PM", topic: "Judging & Awards", description: "Live demos, judging panels, and trophy presentations." },
    ],
    speakerRole: "Ethereum Foundation Representative",
    venueAddress: "Singapore Expo, Singapore",
    requirement: "Build and submit a working blockchain project during the hackathon.",
    credentialTitle: "ETHGlobal Singapore 2026 Winner Trophy",
    credentialDescription: "Trophy and prize awarded to winning teams across blockchain tracks at ETHGlobal Singapore 2026.",
  },
  "event-hack-the-box-2026": {
    overview:
      "The premier cybersecurity and hacking competition where top CTF teams from around the world compete in real-world security challenges including penetration testing, reverse engineering, and exploit development.",
    eligibility: ["HTB qualified teams", "Security professionals", "CTF and cybersecurity enthusiasts"],
    outcomes: ["Global CTF ranking", "Hacker badges and recognition", "Career advancement in cybersecurity"],
    agenda: [
      { time: "Day 1-2", topic: "CTF Competition", description: "24/7 capture-the-flag challenges across web, pwn, crypto, and forensics categories." },
      { time: "Day 3", topic: "Live Hacking & Finals", description: "Head-to-head elimination rounds and live attack simulations." },
      { time: "Closing", topic: "Awards Ceremony", description: "Badge presentations and global champion announcement." },
    ],
    speakerRole: "HTB Security Researcher",
    venueAddress: "Athens, Greece",
    requirement: "Qualify through HTB ranking system and compete in the Global Finals CTF.",
    credentialTitle: "Hack The Box 2026 Global Finals Badge",
    credentialDescription: "Elite hacker badge awarded to top-performing teams at the HTB Global Finals in Athens.",
  },
  "event-cisco-live-2026": {
    overview:
      "Cisco's premier customer and partner conference featuring enterprise networking, security, collaboration, and cloud innovations. Offers technical training, certification opportunities, and hands-on labs for IT professionals.",
    eligibility: ["Cisco customers and partners", "Network and security professionals", "IT architects and engineers"],
    outcomes: ["Certificate of attendance", "Cisco CCNP/CCIE certification prep", "Exclusive Cisco partner benefits"],
    agenda: [
      { time: "08:30 AM", topic: "Day 1 Keynote", description: "Chuck Robbins announces Cisco's latest networking and security innovations." },
      { time: "Day 1-4", topic: "Technical Sessions", description: "500+ sessions on enterprise networking, SASE, Zero Trust, and collaboration." },
      { time: "Throughout", topic: "DevNet & Labs", description: "Hands-on labs, certification exams, and developer workshops." },
    ],
    speakerRole: "Cisco Distinguished Engineer",
    venueAddress: "The Venetian, Las Vegas, NV with global virtual access",
    requirement: "Purchase conference pass and attend eligible technical sessions or complete certification.",
    credentialTitle: "Cisco Live 2026 Attendance Certificate",
    credentialDescription: "Certificate of attendance for Cisco Live 2026 participants completing conference learning tracks.",
  },
  "event-kaggle-competition-2026": {
    overview:
      "The premier data science and machine learning competition platform's global championship, where data scientists build AI models for complex real-world problems including computer vision, NLP, and predictive analytics challenges.",
    eligibility: ["Global data scientists", "Kaggle competition participants", "ML/AI researchers and engineers"],
    outcomes: ["Gold, Silver, Bronze medals", "Kaggle ranking and status", "Recruiting and job opportunities"],
    agenda: [
      { time: "Oct 20", topic: "Competition Launch", description: "30-day ML challenge released with dataset and evaluation metrics." },
      { time: "30-Day Period", topic: "Model Development", description: "Teams build, train, and iterate ML models with leaderboard rankings." },
      { time: "Nov 20", topic: "Results & Awards", description: "Final standings announced and medals awarded to top performers." },
    ],
    speakerRole: "Kaggle Data Scientist",
    venueAddress: "Online global competition",
    requirement: "Register as a Kaggle user and submit predictions to the competition leaderboard.",
    credentialTitle: "Kaggle AI Competition Championship Medal",
    credentialDescription: "Gold, Silver, or Bronze medal awarded to top-performing teams in the Kaggle AI competition championship.",
  },
  "event-dreamforce-2026": {
    overview:
      "Salesforce's flagship customer and developer conference featuring AI innovations, Agentforce, Data Cloud, and CRM ecosystem. Offers keynote sessions, product demos, certification prep, and networking for Salesforce professionals.",
    eligibility: ["Salesforce customers", "CRM professionals", "Salesforce developers and admins"],
    outcomes: ["Certificate of attendance", "Salesforce certification opportunities", "Salesforce ecosystem networking"],
    agenda: [
      { time: "09:00 AM", topic: "Day 1 Keynote", description: "Marc Benioff reveals Salesforce AI innovations including Agentforce." },
      { time: "Day 1-3", topic: "Campfire Sessions", description: "Small group discussions on AI, automation, and customer success." },
      { time: "Throughout", topic: "Certifications & Labs", description: "Salesforce certification exams and hands-on product training." },
    ],
    speakerRole: "Salesforce AI Evangelist",
    venueAddress: "Moscone Center, San Francisco, CA",
    requirement: "Purchase Dreamforce pass and attend conference sessions or complete Salesforce certification.",
    credentialTitle: "Salesforce Dreamforce 2026 Attendance Certificate",
    credentialDescription: "Certificate of attendance for Dreamforce 2026 participants completing conference sessions.",
  },
};

export function queryMockEvents(query: EventsQuery) {
  const {
    tab,
    page = 1,
    pageSize = 10,
    search = "",
    sort = "latest",
    types = [],
    fields = [],
    levels = [],
    location = "",
  } = query;

  let items = [...MOCK_EVENTS];

  if (tab === "bookmark") {
    items = items.filter((item) => item.isBookmarked);
  } else if (tab === "register") {
    items = items.filter((item) => item.isRegistered && !item.isHistory);
  } else if (tab === "history") {
    items = items.filter((item) => item.isHistory);
  }

  if (search) {
    const s = search.toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(s) ||
        item.university.toLowerCase().includes(s) ||
        item.location.toLowerCase().includes(s),
    );
  }

  if (types.length > 0) {
    items = items.filter((item) => types.includes(item.type));
  }
  if (fields.length > 0) {
    items = items.filter((item) => fields.includes(item.field));
  }
  if (levels.length > 0) {
    items = items.filter((item) => levels.includes(item.level));
  }
  if (location) {
    const loc = location.toLowerCase();
    items = items.filter((item) => item.location.toLowerCase().includes(loc));
  }

  if (sort === "oldest") {
    items.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } else if (sort === "title_asc") {
    items.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "title_desc") {
    items.sort((a, b) => b.title.localeCompare(a.title));
  } else {
    items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const pagedItems = items.slice(start, start + pageSize);

  return {
    items: pagedItems,
    total,
    page,
    pageSize,
    totalPages,
  };
}

export function getEventsFilterOptions() {
  return {
    types: eventTypes,
    fields: eventFields,
    levels: eventLevels,
  };
}

export function getMockEventDetail(id: string) {
  const event = MOCK_EVENTS.find((item) => item.id === id);
  if (!event) {
    return null;
  }

  const detail = detailContent[event.id];

  return {
    event,
    overview:
      detail?.overview ??
      `${event.title} is a curated experience hosted by ${event.university}, designed to help participants build capability, demonstrate outcomes, and earn verified recognition.`,
    eligibility: detail?.eligibility ?? ["Registered participants", "Relevant background recommended", "Valid attendee profile"],
    outcomes: detail?.outcomes ?? ["Practical learning outcome", "Networking opportunity", "Official credential or award"],
    agenda:
      detail?.agenda ?? [
        {
          time: "09:00 AM",
          topic: "Welcome & Introduction",
          description: "Opening remarks and event overview.",
        },
        {
          time: "10:30 AM",
          topic: "Hands-on Session",
          description: "Guided activity with mentors and event staff.",
        },
      ],
    speakers: [
      {
        id: `${event.id}-speaker-1`,
        name: `${event.university} Program Team`,
        role: detail?.speakerRole ?? "Program Lead",
        avatar: "/assets/logos/medalverse-logo.svg",
        bio: `Program representative supporting ${event.title} participants with practical guidance, event context, and credential requirements.`,
      },
    ],
    organizer: {
      name: event.university,
      verified: true,
      followers: 1200,
      events: 15,
      hostingYears: 5,
      avatar: "/assets/logos/medalverse-logo.svg",
    },
    venue: {
      name: event.location,
      address: detail?.venueAddress ?? event.location,
    },
    credentials: event.rewardType
      ? [
          {
            id: `cred-${event.id}`,
            type: event.rewardType,
            title: detail?.credentialTitle ?? `${event.rewardType} for ${event.title}`,
            description:
              detail?.credentialDescription ??
              `Awarded by ${event.university} for verified participation in ${event.title}.`,
            organization: event.university,
            verified: true,
            requirement: detail?.requirement ?? "Complete the event requirements and verify attendance.",
          },
        ]
      : [],
    gallery: [
      "/app/assets/cards/card-01.svg",
      "/app/assets/cards/card-02.svg",
      "/app/assets/cards/card-03.svg",
    ],
    recommended: MOCK_EVENTS.filter((item) => item.id !== id).slice(0, 3),
  };
}
