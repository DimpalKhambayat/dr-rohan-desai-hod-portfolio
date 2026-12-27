export const ASSETS = {
  portrait: '/assets/aistudio/file_000000007fcc9211843b7673fe3d1d7e_cacef1fa.png',
  campusHall: '/src/assets/images/asterion_campus_hall_1798354831466.jpg',
  aiLab: '/src/assets/images/research_ai_lab_1798354831428.jpg',
  workshop: '/src/assets/images/department_workshop_seminar_1798354832274.jpg',
  showcase: '/src/assets/images/student_projects_showcase_1798354833121.jpg',
} as const;

export const PROFILE = {
  name: 'Dr. Rohan Desai',
  shortName: 'Dr. Desai',
  designation: 'Head of Department, Computer Engineering',
  institution: 'Asterion Institute of Technology',
  location: 'Pune Academic Corridor, Maharashtra (Illustrative)',
  experienceYears: '14+',
  specializations: [
    'Computer Engineering',
    'Artificial Intelligence',
    'Software Development',
    'Data Science',
    'Emerging Technologies',
  ],
  intro:
    'Dedicated academic leader and computer engineering scholar shaping rigorous curricula, applied AI research, and student-centered innovation at Asterion Institute of Technology.',
  office: 'Academic Block C, Room 304, Department of Computer Engineering',
  email: 'rohan.desai.hod@asterion-edu.example',
  phone: '+91 (020) 5550 0148 (Illustrative)',
  officeHours: 'Tuesday & Thursday, 14:30 – 16:30 IST (By appointment)',
};

export const HERO_STATS = [
  {
    value: '14+',
    label: 'Years Experience',
    detail: 'Teaching, academic administration & mentorship',
  },
  {
    value: '8+',
    label: 'Research Areas',
    detail: 'From applied AI to resilient cloud systems',
  },
  {
    value: '20+',
    label: 'Academic Initiatives',
    detail: 'Labs, faculty programs & industry partnerships',
  },
  {
    value: '1,200+',
    label: 'Engineers Mentored',
    detail: 'Illustrative alumni across software & research',
  },
];

export interface Qualification {
  degree: string;
  field: string;
  institution: string;
  year: string;
  note: string;
}

export const QUALIFICATIONS: Qualification[] = [
  {
    degree: 'Ph.D.',
    field: 'Computer Engineering',
    institution: 'Deccan Technical University (Illustrative)',
    year: '2016',
    note: 'Doctoral dissertation on explainable machine learning models for large-scale distributed telemetry.',
  },
  {
    degree: 'M.Tech.',
    field: 'Computer Science & Software Systems',
    institution: 'Western Institute of Engineering Studies (Illustrative)',
    year: '2011',
    note: 'Graduated with Academic Distinction; thesis focused on fault-tolerant cloud scheduling algorithms.',
  },
  {
    degree: 'B.E.',
    field: 'Computer Engineering',
    institution: 'Sahyadri College of Technology (Illustrative)',
    year: '2009',
    note: 'First Class with Distinction; department student coordinator for computing symposia.',
  },
];

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    period: '2021 – Present',
    role: 'Professor & Head of Department, Computer Engineering',
    organization: 'Asterion Institute of Technology (Fictional)',
    summary:
      'Overseeing academic strategy, accreditation readiness, faculty development, research laboratories, and industry-aligned curriculum updates for undergraduate and postgraduate cohorts.',
    highlights: [
      'Introduced project-based capstone tracks spanning AI, Cybersecurity, and Cloud Engineering.',
      'Established quarterly faculty peer-review colloquia and research seed mentorship circles.',
      'Strengthened structured alumni-student mentoring partnerships across regional engineering teams.',
    ],
  },
  {
    period: '2017 – 2021',
    role: 'Associate Professor & Postgraduate Research Coordinator',
    organization: 'Asterion Institute of Technology (Fictional)',
    summary:
      'Led departmental graduate seminar sequences, supervised applied computing dissertations, and coordinated inter-disciplinary data science electives.',
    highlights: [
      'Designed foundational undergraduate laboratories for Data Analytics and Secure Software Design.',
      'Guided 30+ postgraduate and senior undergraduate capstone teams toward publication-ready prototypes.',
    ],
  },
  {
    period: '2014 – 2017',
    role: 'Assistant Professor (Senior Grade)',
    organization: 'Narmada School of Computing (Illustrative)',
    summary:
      'Delivered core courses in Algorithms, Operating Systems, and Database Architecture while pursuing doctoral investigations in applied machine learning.',
    highlights: [
      'Coordinated annual inter-collegiate coding competitions and algorithm bootcamps.',
      'Adopted outcome-based rubrics improving practical lab engagement and peer debugging rigor.',
    ],
  },
  {
    period: '2011 – 2014',
    role: 'Lecturer & Software Lab Instructor',
    organization: 'Sahyadri College of Technology (Illustrative)',
    summary:
      'Commenced academic career supporting core computer engineering instruction, hands-on programming laboratories, and early student technical clubs.',
    highlights: [
      'Authored structured open-source lab manuals for Data Structures and Computer Networks.',
    ],
  },
];

export const TEACHING_PHILOSOPHY = [
  {
    index: '01',
    title: 'Foundations Before Frameworks',
    description:
      'Tools evolve every few semesters, but algorithmic clarity, systems thinking, and principled problem decomposition remain durable across an engineer’s career.',
  },
  {
    index: '02',
    title: 'Inquiry Through Implementation',
    description:
      'Concepts become permanent when students build, benchmark, break, and document working software rather than memorizing abstract diagrams alone.',
  },
  {
    index: '03',
    title: 'Ethics & Accountability by Design',
    description:
      'Every computing module examines privacy, algorithmic fairness, security hygiene, and societal consequence alongside computational efficiency.',
  },
];

export const LEADERSHIP_PILLARS = [
  {
    index: '01',
    title: 'Transparent Academic Governance',
    description:
      'Clear learning outcomes, consultative faculty committees, and predictable semester review cycles ensure decisions remain fair, evidence-driven, and student-first.',
  },
  {
    index: '02',
    title: 'Collaborative Faculty Growth',
    description:
      'Sustained excellence in the classroom depends on investing in educators—supporting domain certifications, joint workshops, and manageable research load balancing.',
  },
  {
    index: '03',
    title: 'Purposeful Industry Dialogue',
    description:
      'Advisory reviews with practicing engineers inform elective updates and real-world project briefs without reducing university education to narrow job training.',
  },
];

export type ResearchCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Data Science'
  | 'Cybersecurity'
  | 'Software Engineering'
  | 'Cloud Computing';

export interface ResearchArea {
  id: string;
  title: Exclude<ResearchCategory, 'All'>;
  lead: string;
  focusTopics: string[];
  labContext: string;
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    lead: 'Interpretable machine learning, resource-efficient neural architectures, and human-in-the-loop decision support systems for institutional and civic settings.',
    focusTopics: [
      'Explainable Machine Learning',
      'Lightweight Edge Inference',
      'Natural Language Processing for Regional Texts',
      'Responsible AI Governance',
    ],
    labContext: 'Applied Intelligence & Vision Studio (Block C)',
  },
  {
    id: 'data-science',
    title: 'Data Science',
    lead: 'Statistical modeling, longitudinal time-series analytics, and reproducible data engineering pipelines built to transform messy institutional datasets into reliable insights.',
    focusTopics: [
      'Multivariate Time-Series Forecasting',
      'Privacy-Preserving Analytics',
      'Civic & Environmental Data Visualization',
      'Reproducible Experiment Workflows',
    ],
    labContext: 'Quantitative Analytics & Data Systems Lab',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    lead: 'Defensive architecture for campus networks, zero-trust software patterns, and automated vulnerability analysis suited to modern distributed applications.',
    focusTopics: [
      'Secure Software Development Lifecycle',
      'Anomaly Detection in Network Traffic',
      'Applied Cryptography for IoT Nodes',
      'Identity & Access Governance',
    ],
    labContext: 'Systems Assurance & Network Security Cell',
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    lead: 'Maintainability, architectural clarity, automated testing strategies, and empirical evaluation of collaborative software development practices.',
    focusTopics: [
      'Modular Web & API Architecture',
      'Automated Regression & Verification',
      'Technical Debt Estimation',
      'Accessibility-First Interface Engineering',
    ],
    labContext: 'Software Craft & Verification Lab',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    lead: 'Fault-tolerant distributed systems, energy-aware workload scheduling, and hybrid cloud-edge orchestration for academic and enterprise applications.',
    focusTopics: [
      'Container Orchestration & Scheduling',
      'Energy-Aware Resource Allocation',
      'Edge-Cloud Hybrid Computing',
      'Observability & Resilience Patterns',
    ],
    labContext: 'Distributed Systems & Cloud Sandbox',
  },
];

export interface Publication {
  id: string;
  year: string;
  title: string;
  authors: string;
  venue: string;
  domain: Exclude<ResearchCategory, 'All'>;
  kind: 'Journal Article' | 'Conference Paper' | 'Book Chapter' | 'Technical Monograph';
  abstract: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    year: '2026',
    title: 'Interpretable Gradient Attribution Methods for Academic Early-Warning Models',
    authors: 'R. Desai, A. Kulkarni, S. Nair',
    venue: 'Journal of Applied Computing & Pedagogy (Illustrative), Vol. 18, No. 2',
    domain: 'Artificial Intelligence',
    kind: 'Journal Article',
    abstract:
      'Evaluates feature-attribution stability in tabular student-support models designed to keep faculty advisors firmly in the decision loop.',
  },
  {
    id: 'pub-2',
    year: '2025',
    title: 'Adaptive Thermal-Aware Task Placement in Hybrid Campus Cloud Clusters',
    authors: 'R. Desai, P. Deshmukh, V. Iyer',
    venue: 'International Symposium on Resilient Distributed Systems (Illustrative)',
    domain: 'Cloud Computing',
    kind: 'Conference Paper',
    abstract:
      'Proposes a lightweight scheduling heuristic reducing idle compute energy overhead during fluctuating academic lab workloads.',
  },
  {
    id: 'pub-3',
    year: '2025',
    title: 'Practical Threat-Modeling Checklists for Undergraduate Capstone Teams',
    authors: 'M. Joshi, R. Desai',
    venue: 'Handbook of Secure Engineering Education (Illustrative)',
    domain: 'Cybersecurity',
    kind: 'Book Chapter',
    abstract:
      'Documents a four-stage lightweight threat-review methodology enabling student software teams to surface authentication and input vulnerabilities early.',
  },
  {
    id: 'pub-4',
    year: '2024',
    title: 'Handling Missingness in Urban Air-Quality Sensor Networks: A Comparative Benchmark',
    authors: 'R. Desai, K. Patil, N. Menon',
    venue: 'Regional Conference on Data Science & Civic Systems (Illustrative)',
    domain: 'Data Science',
    kind: 'Conference Paper',
    abstract:
      'Benchmarks statistical imputation and lightweight recurrent models across 18 months of synthetic and sparse environmental telemetry.',
  },
  {
    id: 'pub-5',
    year: '2024',
    title: 'Measuring Architectural Drift in Iterative Multi-Semester Student Codebases',
    authors: 'R. Desai, T. Gokhale',
    venue: 'Advances in Empirical Software Engineering (Illustrative), Vol. 11, No. 4',
    domain: 'Software Engineering',
    kind: 'Journal Article',
    abstract:
      'Tracks dependency coupling and test coverage trajectories across 40 illustrative team repositories to inform structured code-review rubrics.',
  },
  {
    id: 'pub-6',
    year: '2023',
    title: 'Foundations of Reproducible Computing Labs: An Institutional Blueprint',
    authors: 'R. Desai',
    venue: 'Asterion Academic Press — Working Series (Illustrative)',
    domain: 'Software Engineering',
    kind: 'Technical Monograph',
    abstract:
      'Compiles container-based laboratory blueprints, peer assessment rubrics, and archival guidelines adopted across core computer engineering courses.',
  },
];

export const RESEARCH_INITIATIVES = [
  {
    code: 'RI-01',
    title: 'Explainable Diagnostics for Smart Infrastructure',
    period: '2024 – 2027',
    focus: 'Artificial Intelligence · Data Science',
    description:
      'Collaborative departmental study exploring transparent anomaly forecasting for campus electricity, HVAC, and water-distribution sensors.',
  },
  {
    code: 'RI-02',
    title: 'Secure-by-Default Undergraduate Engineering Track',
    period: '2023 – 2026',
    focus: 'Cybersecurity · Software Engineering',
    description:
      'Curriculum initiative embedding static analysis, dependency auditing, and responsible disclosure habits into third- and fourth-year lab courses.',
  },
  {
    code: 'RI-03',
    title: 'Green Compute & Edge Orchestration Sandbox',
    period: '2025 – 2028',
    focus: 'Cloud Computing · Artificial Intelligence',
    description:
      'Low-power rack and microcontroller testbed enabling students to benchmark quantized inference latency against wattage budgets.',
  },
];

export type ActivityCategory =
  | 'All'
  | 'Mentoring & Guidance'
  | 'Workshops & Lectures'
  | 'Competitions & Industry'
  | 'Faculty Development';

export interface DepartmentActivity {
  id: string;
  category: Exclude<ActivityCategory, 'All'>;
  title: string;
  cadence: string;
  audience: string;
  summary: string;
  outcomes: string[];
}

export const DEPARTMENT_ACTIVITIES: DepartmentActivity[] = [
  {
    id: 'act-1',
    category: 'Mentoring & Guidance',
    title: 'Student Mentoring Circles',
    cadence: 'Bi-weekly · Full Academic Year',
    audience: 'Undergraduate Cohorts (Years 1–4)',
    summary:
      'Small faculty-led advisory cohorts pairing 18–20 students with dedicated mentors to track academic readiness, elective planning, research curiosity, and wellbeing.',
    outcomes: [
      'Individual semester goal sheets with mid-term check-ins.',
      'Dedicated transition guidance for first-year engineering entrants.',
      'Structured career and higher-education pathway conversations.',
    ],
  },
  {
    id: 'act-2',
    category: 'Workshops & Lectures',
    title: 'Technical Workshops & Hands-On Labs',
    cadence: 'Monthly · Saturdays',
    audience: 'Department Students & Open Electives',
    summary:
      'Intensive practical clinics moving beyond slide decks into live systems programming, version control hygiene, cloud deployments, and accessible web architecture.',
    outcomes: [
      'Recent topics: Applied Python for Data Pipelines, Secure REST APIs, Git Workflows.',
      'Every participant completes a reproducible lab notebook or repository.',
    ],
  },
  {
    id: 'act-3',
    category: 'Competitions & Industry',
    title: 'Coding Competitions & Hackathons',
    cadence: '2 Major Events / Year',
    audience: 'Inter-Collegiate Teams',
    summary:
      'Algorithmic problem-solving contests and 24-hour theme-based buildathons focused on civic utility, sustainable computing, and practical software craftsmanship.',
    outcomes: [
      'Blind peer-judging panels emphasizing code readability and accessibility.',
      'Dedicated beginner tracks encouraging first-time sophomore participation.',
    ],
  },
  {
    id: 'act-4',
    category: 'Workshops & Lectures',
    title: 'Distinguished Guest Lectures',
    cadence: '6–8 Sessions / Semester',
    audience: 'Students & Faculty',
    summary:
      'Visiting architects, researchers, and alumni share candid case studies on distributed reliability, applied ML ethics, systems debugging, and graduate research pathways.',
    outcomes: [
      'Extended open Q&A sessions connecting coursework to contemporary engineering practice.',
      'Recorded seminar summaries curated in the departmental reading archive.',
    ],
  },
  {
    id: 'act-5',
    category: 'Competitions & Industry',
    title: 'Industry Interaction & Advisory Dialogues',
    cadence: 'Quarterly Roundtables',
    audience: 'Senior Students, Faculty & Partners',
    summary:
      'Structured mock technical interviews, code-review clinics, architecture critiques, and curriculum feedback meetings conducted alongside practicing software engineers.',
    outcomes: [
      'Live problem briefs informing final-year capstone design specifications.',
      'Transparent feedback reports helping students strengthen communication skills.',
    ],
  },
  {
    id: 'act-6',
    category: 'Faculty Development',
    title: 'Faculty Development Programs (FDP)',
    cadence: 'Annual Summer & Winter Weeks',
    audience: 'Departmental & Regional Educators',
    summary:
      'Collaborative pedagogic retreats exploring outcome-based rubrics, interactive debugging instruction, emerging AI literacy, and reproducible laboratory design.',
    outcomes: [
      'Cross-departmental peer observation pairs fostering teaching innovation.',
      'Shared template library for fair, transparent project assessment criteria.',
    ],
  },
  {
    id: 'act-7',
    category: 'Mentoring & Guidance',
    title: 'Student Project Guidance & Capstone Reviews',
    cadence: 'Four Milestone Gates / Semester',
    audience: 'Third & Final Year Teams',
    summary:
      'Structured engineering supervision guiding teams from problem framing and literature review through architectural design, usability testing, and open demonstration.',
    outcomes: [
      'Emphasis on clear documentation, automated tests, and honest limitation reporting.',
      'Direct nomination of standout teams to the annual Innovation Showcase.',
    ],
  },
];

export type AchievementCategory =
  | 'All'
  | 'Student Projects'
  | 'Department Achievements'
  | 'Awards'
  | 'Events & Innovation';

export interface ProjectItem {
  id: string;
  category: Exclude<AchievementCategory, 'All'>;
  year: string;
  title: string;
  subtitle: string;
  team: string;
  summary: string;
  details: string;
  highlights: string[];
  domain: string;
  image?: string;
}

export const ACHIEVEMENTS_AND_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    category: 'Student Projects',
    year: '2026',
    title: 'CivicPulse — Accessible Transit Route Advisor',
    subtitle: 'Illustrative Final-Year Capstone Project',
    team: 'Cohort Team 07 · Guided by Dr. Rohan Desai',
    domain: 'Data Science & Accessibility',
    summary:
      'Web platform combining open transit schedules with step-free accessibility tagging to help commuters plan predictable routes with minimal screen clutter.',
    details:
      'Developed over two semesters as an illustrative civic-computing prototype, CivicPulse integrates schedule ingestion, offline caching, and high-contrast WCAG-compliant routing cues evaluated through informal student usability walkthroughs.',
    highlights: [
      'Best Social-Impact Prototype at the Asterion Annual Project Showcase (Illustrative).',
      'Built with modular TypeScript services and comprehensive route-validation unit tests.',
      'Open documentation prepared for regional student developer handoff.',
    ],
    image: ASSETS.showcase,
  },
  {
    id: 'proj-2',
    category: 'Student Projects',
    year: '2025',
    title: 'GridLite — Campus Energy Telemetry Monitor',
    subtitle: 'Illustrative Embedded & Cloud Capstone',
    team: 'Cohort Team 12 · Systems Track',
    domain: 'Cloud Computing & IoT',
    summary:
      'Low-cost sensor dashboard visualizing simulated classroom lighting and HVAC demand patterns to assist facilities teams in spotting peak inefficiencies.',
    details:
      'Students designed a lightweight ingestion API paired with compressed time-series summaries, prioritizing resilient handling of intermittent Wi-Fi connections and clear anomaly explanations for non-technical staff.',
    highlights: [
      'Shortlisted among top 5 regional undergraduate systems demos (Illustrative).',
      'Demonstrated graceful offline buffering across simulated network drops.',
      'Includes reproducible Docker setup for teaching distributed monitoring labs.',
    ],
    image: ASSETS.aiLab,
  },
  {
    id: 'proj-3',
    category: 'Student Projects',
    year: '2025',
    title: 'SecureLint — Educational API Security Auditor',
    subtitle: 'Illustrative Software Assurance Tool',
    team: 'Cohort Team 04 · Cybersecurity Track',
    domain: 'Cybersecurity & Software Engineering',
    summary:
      'Lightweight command-line reviewer flagging common web API misconfigurations—such as missing rate checks and weak headers—with plain-language fix guides.',
    details:
      'Created specifically for sophomore and junior software laboratories, SecureLint translates static-analysis findings into concise educational feedback rather than cryptic rule codes, encouraging secure habits early.',
    highlights: [
      'Adopted as an illustrative optional checklist in the Web Engineering Lab.',
      'Covers 14 foundational OWASP-aligned verification patterns.',
      'Zero external data transmission; runs entirely on local student machines.',
    ],
  },
  {
    id: 'ach-1',
    category: 'Department Achievements',
    year: '2025',
    title: 'Exemplary Outcome-Based Curriculum Framework',
    subtitle: 'Illustrative Institutional Recognition',
    team: 'Department of Computer Engineering',
    domain: 'Academic Governance',
    summary:
      'Recognized internally by the Academic Quality Council for modernizing lab rubrics, elective flexibility, and capstone documentation standards across all four years.',
    details:
      'Following a two-year consultative review involving faculty, alumni, and student representatives, the department standardized modular assessment criteria and expanded hands-on project studio hours.',
    highlights: [
      'Balanced core computing theory with applied systems engineering tracks.',
      'Introduced accessible peer-review templates across senior project courses.',
    ],
  },
  {
    id: 'ach-2',
    category: 'Department Achievements',
    year: '2024',
    title: 'Expansion of Applied Computing & Research Studios',
    subtitle: 'Illustrative Infrastructure Initiative',
    team: 'Asterion Institute Academic Leadership',
    domain: 'Research Infrastructure',
    summary:
      'Commissioned redesigned collaborative workstations dedicated to data analytics, systems assurance, and undergraduate capstone prototyping.',
    details:
      'Designed around modular study bays and natural lighting, the renovated Block C floor encourages interdisciplinary teamwork between computer engineering undergraduates and faculty researchers.',
    highlights: [
      'Dedicated shared workspace for 12 parallel capstone project teams.',
      'Quiet seminar alcove hosting weekly paper-reading circles.',
    ],
    image: ASSETS.campusHall,
  },
  {
    id: 'awd-1',
    category: 'Awards',
    year: '2025',
    title: 'Distinguished Academic Leadership Citation',
    subtitle: 'Illustrative Regional Engineering Forum',
    team: 'Dr. Rohan Desai',
    domain: 'Academic Leadership',
    summary:
      'Honored for sustained contributions to curriculum modernization, student mentoring culture, and transparent departmental governance (illustrative fictional award).',
    details:
      'Awarded during the annual Deans & Heads Academic Colloquium for fostering collaborative faculty development and inclusive undergraduate research participation.',
    highlights: [
      'Illustrative award representing excellence in university department leadership.',
      'Recognized collaborative mentorship initiatives across multi-year cohorts.',
    ],
  },
  {
    id: 'awd-2',
    category: 'Awards',
    year: '2023',
    title: 'Excellence in Engineering Pedagogy Award',
    subtitle: 'Illustrative Institutional Teaching Honor',
    team: 'Dr. Rohan Desai',
    domain: 'Teaching & Mentorship',
    summary:
      'Selected for designing studio-style Algorithms and Software Engineering courses emphasizing clarity, debugging fluency, and student confidence.',
    details:
      'Cited peer observations and longitudinal student feedback highlighting structured visual explanations, responsive office hours, and fair mastery-oriented assessment design.',
    highlights: [
      'Illustrative distinction celebrating classroom teaching quality.',
      'Open lab handbooks subsequently shared across sibling departments.',
    ],
  },
  {
    id: 'evt-1',
    category: 'Events & Innovation',
    year: '2026',
    title: 'Asterion Computing Colloquium & Project Expo',
    subtitle: 'Annual Flagship Technical Event (Illustrative)',
    team: 'Department Student Association & Faculty',
    domain: 'Innovation & Community',
    summary:
      'Full-day showcase uniting student prototype demonstrations, keynote reflections on responsible AI, and constructive review panels with visiting alumni engineers.',
    details:
      'Over 60 student teams exhibited working software, hardware, and data-analysis artifacts in an open-floor gallery format designed to spark thoughtful technical dialogue across year levels.',
    highlights: [
      'Structured feedback sheets focused on architecture, usability, and clarity.',
      'Dedicated freshman poster walk encouraging early project curiosity.',
    ],
    image: ASSETS.workshop,
  },
  {
    id: 'evt-2',
    category: 'Events & Innovation',
    year: '2024',
    title: 'Open Systems & Responsible Tech Workshop Series',
    subtitle: 'Multi-Week Student Innovation Sprint (Illustrative)',
    team: 'Computer Engineering Innovation Cell',
    domain: 'Workshops & Ethics',
    summary:
      'Hands-on initiative guiding interdisciplinary teams to build accessible open-source utilities addressing everyday campus information and scheduling challenges.',
    details:
      'Participants moved through weekly milestones—problem interviews, low-fidelity wireframes, accessible implementation, and candid usability retrospectives—supervised by departmental faculty.',
    highlights: [
      'Prioritized practical utility, readable code, and inclusive UI standards.',
      'Documented open project retrospectives published in the department archive.',
    ],
  },
];

export const FOOTER_LINKS = {
  developerName: 'Dimpal Khambayat',
  developerPortfolio: 'https://dimpalkhambayat.github.io/dimpal-portfolio-website/',
  incubationName: 'DYPCOEI Incubation Centre',
  incubationUrl: 'https://dypcoeiincubationcentre.com/',
};
