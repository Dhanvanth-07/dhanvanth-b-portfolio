import type {
  EducationEntry,
  GitHubRepo,
  MilestoneOrCert,
  NccCampEntry,
  SkillItem,
} from "../types/portfolio";

export const DHANVANTH_PROFILE = {
  fullName: "Dhanvanth Balaji",
  monogram: "DB",
  headline: "First-Year ECE Student at KPRIET · NCC Cadet",
  animatedRoles: [
    "Electronics & Communication Engineering Student",
    "NCC Cadet · Firing Camp & Pre-IGC Selection Camp",
    "Exploring Circuits, Automation & Smart Systems",
    "Learning & Building in Public on GitHub",
  ],
  heroSummary:
    "First-year Electronics and Communication Engineering undergraduate at KPRIET and active National Cadet Corps (NCC) Cadet, combining engineering curiosity with camp-tested discipline.",
  aboutParagraphs: [
    "I am Dhanvanth Balaji, currently in my first year of Electronics and Communication Engineering (ECE) at KPR Institute of Engineering and Technology (KPRIET). I am building a strong foundation in electronic circuits, communication systems, and logical problem solving.",
    "Alongside academics, I serve as an NCC Cadet. Participating in a Firing Camp and a Pre-IGC Selection Camp taught me precision under pressure, team coordination, endurance, and accountability—habits I carry directly into engineering projects.",
    "I share my technical work on GitHub and am continuously expanding my skills across electronics, programming, and practical automation systems.",
  ],
  location: "KPR Institute of Engineering and Technology (KPRIET)",
  department: "Electronics and Communication Engineering",
  year: "First Year (B.E. ECE)",
  nccBadge: "NCC Cadet",
  githubUsername: "Dhanvanth-07",
  githubUrl: "https://github.com/Dhanvanth-07",
  linkedinUrl: "https://www.linkedin.com/in/dhanvanth-balaji-a6ab0b438/",
  personalEmail: "dhanvanthbalaji23@gmail.com",
  collegeEmail: "26ec053@kpriet.ac.in",
} as const;

export const EDUCATION_LIST: EducationEntry[] = [
  {
    id: "kpriet-ece",
    institution: "KPR Institute of Engineering and Technology (KPRIET)",
    degree: "B.E. Electronics and Communication Engineering",
    period: "First Year",
    status: "Currently Pursuing",
    summary:
      "First-year undergraduate engineering coursework focused on core electronics, circuit fundamentals, engineering mathematics, and structured programming.",
    highlights: [
      "Department of ECE",
      "First-Year Undergraduate",
      "Campus Email: 26ec053@kpriet.ac.in",
    ],
  },
  {
    id: "prior-academic-placeholder",
    institution: "Higher Secondary & Secondary Schooling",
    degree: "Academic History Slot (Placeholder)",
    period: "Upcoming Entry",
    status: "Placeholder",
    summary:
      "Reserved placeholder section for verified school names, board examination percentages, and academic honors once ready to publish.",
    highlights: ["Class 12 Placeholder", "Class 10 Placeholder", "Verified Records Only"],
    isPlaceholder: true,
  },
];

export const NCC_CAMPS: NccCampEntry[] = [
  {
    id: "firing-camp",
    title: "NCC Firing Camp",
    badge: "Verified Camp Experience",
    summary:
      "Trained and participated in an official NCC Firing Camp, practicing strict range safety protocols, steady posture, target concentration, and calm execution under supervision.",
    focusAreas: ["Range Safety Discipline", "Breath & Focus Control", "Precision Execution"],
  },
  {
    id: "pre-igc-camp",
    title: "Pre-IGC Selection Camp",
    badge: "Verified Selection Camp",
    summary:
      "Attended the Pre-IGC (Inter Group Competition) Selection Camp—pushing physical endurance, synchronized drill standards, team coordination, and competitive readiness.",
    focusAreas: ["Pre-IGC Conditioning", "Drill & Coordination", "Team Accountability"],
  },
  {
    id: "ncc-future-placeholder",
    title: "Upcoming Camps & Rank Progression",
    badge: "Placeholder Slot",
    summary:
      "Dedicated placeholder for future NCC camps (ATC, IGC, RDC tracks) and official NCC 'B' / 'C' Certificate milestones as training continues.",
    focusAreas: ["Future Camp Slot", "NCC B / C Cert Slot"],
    isPlaceholder: true,
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: "ece-fundamentals",
    name: "Electronics & Circuit Fundamentals",
    category: "technical",
    tag: "ECE Core",
    description:
      "First-year foundations in electronic components, circuit principles, and signal/communication concepts at KPRIET.",
  },
  {
    id: "smart-automation",
    name: "Smart & Automated Systems Concepts",
    category: "technical",
    tag: "System Design",
    description:
      "Exploring sensor-driven and interval-based automation workflows as documented in the Smart Lubrication System repository.",
  },
  {
    id: "programming-foundations",
    name: "Programming & Problem Solving",
    category: "technical",
    tag: "Foundations",
    description:
      "Building structured engineering logic and code comprehension alongside first-year technical coursework.",
  },
  {
    id: "git-github",
    name: "Git & GitHub Workflow",
    category: "technical",
    tag: "Collaboration",
    description:
      "Publishing repositories, technical documentation, and maintaining an open engineering profile on GitHub.",
  },
  {
    id: "tech-placeholder",
    name: "Upcoming Lab Tools & Embedded Stack",
    category: "technical",
    tag: "Placeholder",
    description:
      "Placeholder slot reserved for verified microcontroller platforms, simulation tools, and languages added in upcoming semesters.",
    isPlaceholder: true,
  },
  {
    id: "discipline-precision",
    name: "Discipline & Precision",
    category: "soft",
    tag: "NCC Firing Camp",
    description:
      "Developed through NCC firing range protocol, safety compliance, and controlled focus under instructions.",
  },
  {
    id: "team-leadership",
    name: "Teamwork & Coordination",
    category: "soft",
    tag: "Pre-IGC Camp",
    description:
      "Strengthened during Pre-IGC selection camp drills, group formations, and shared camp responsibilities.",
  },
  {
    id: "composure-pressure",
    name: "Composure Under Pressure",
    category: "soft",
    tag: "Cadet Mindset",
    description:
      "Ability to stay steady, observant, and decisive in competitive selection and demanding schedules.",
  },
  {
    id: "communication-adaptability",
    name: "Communication & Time Management",
    category: "soft",
    tag: "Academic & NCC",
    description:
      "Balancing first-year ECE engineering coursework with active NCC training commitments.",
  },
];

export const VERIFIED_FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1497304435,
    name: "smart-lubrication-system",
    full_name: "Dhanvanth-07/smart-lubrication-system",
    description:
      "Automatic lubrication systems supply the required amount of oil or grease to machine components at regular intervals. They reduce friction, wear and tear, and manual maintenance, while improving machine efficiency, reliability, equipment life, and overall productivity.",
    html_url: "https://github.com/Dhanvanth-07/smart-lubrication-system",
    homepage: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    topics: ["automation", "engineering", "maintenance"],
    updated_at: "2026-12-15T05:23:25Z",
    pushed_at: "2026-12-15T05:35:33Z",
    fork: false,
  },
];

export const PROJECT_PLACEHOLDERS = [
  {
    id: "upcoming-project-1",
    slotLabel: "Placeholder Slot 01",
    title: "Upcoming ECE & Electronics Build",
    description:
      "Reserved for Dhanvanth Balaji's next hardware, circuit, or embedded prototype. Any new public repository pushed to github.com/Dhanvanth-07 will sync here automatically.",
    tags: ["Hardware Slot", "Auto-Synced via GitHub"],
  },
  {
    id: "upcoming-project-2",
    slotLabel: "Placeholder Slot 02",
    title: "Upcoming Software / Automation Repo",
    description:
      "Reserved for future coding, simulation, or engineering lab repositories published under github.com/Dhanvanth-07.",
    tags: ["Code Slot", "Ready for Release"],
  },
];

export const ACHIEVEMENTS_AND_CERTS: MilestoneOrCert[] = [
  {
    id: "ach-firing-camp",
    title: "NCC Firing Camp Participation",
    kind: "achievement",
    issuerOrContext: "National Cadet Corps (NCC)",
    badge: "Verified Milestone",
    description:
      "Successfully participated in an NCC Firing Camp, demonstrating range discipline, safety awareness, and composed target focus.",
  },
  {
    id: "ach-pre-igc",
    title: "Pre-IGC Selection Camp Participation",
    kind: "achievement",
    issuerOrContext: "National Cadet Corps (NCC)",
    badge: "Verified Milestone",
    description:
      "Participated in the Pre-IGC (Inter Group Competition) Selection Camp, showcasing cadet endurance, drill standards, and team commitment.",
  },
  {
    id: "cert-placeholder-ece",
    title: "ECE & Technical Coursework Certificates",
    kind: "certification",
    issuerOrContext: "Placeholder Slot · Pending Upload",
    badge: "Placeholder",
    description:
      "Reserved for verified technical courses, electronics workshops, and programming credentials as completed.",
    isPlaceholder: true,
  },
  {
    id: "cert-placeholder-ncc",
    title: "NCC Camp & Certificate Credentials",
    kind: "certification",
    issuerOrContext: "Placeholder Slot · Pending Upload",
    badge: "Placeholder",
    description:
      "Reserved for official NCC camp participation certificates and future NCC 'B' / 'C' Certificate records.",
    isPlaceholder: true,
  },
  {
    id: "cert-placeholder-events",
    title: "Hackathons, Symposia & Competitions",
    kind: "certification",
    issuerOrContext: "Placeholder Slot · Pending Upload",
    badge: "Placeholder",
    description:
      "Reserved for KPRIET technical events, ideathons, or inter-collegiate merit certificates.",
    isPlaceholder: true,
  },
];
