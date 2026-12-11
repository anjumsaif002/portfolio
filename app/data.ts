/*
  ALL the text on the website lives in this one file.
  To update your portfolio (new job, new project, new skill),
  edit this file only — the design picks it up automatically.
*/

export const profile = {
  name: "Anjum Kalwar",
  role: "Software Engineer",
  roles: [
    "Java Backend Engineer",
    "Microservices Developer",
    "System Design Enthusiast",
    "AI & RAG Systems Builder",
  ],
  headline: "I design and build secure, scalable backend systems that businesses run on.",
  intro:
    "Software Engineer at ZEDTEX LLC (USA) and final-semester Computer Science student at Bahria University. I build REST APIs, microservices and data pipelines for enterprise SaaS platforms — with a focus on clean architecture, data integrity and security.",
  location: "Karachi, Pakistan · Remote (US Central Time)",
  availability: "Open to backend & architecture roles",
  email: "anjumkalwar.cs@gmail.com",
  // Opens a new Gmail message in the browser. A plain "mailto:" link does
  // nothing on computers without an email app set up (like yours).
  emailHref:
    "https://mail.google.com/mail/?view=cm&fs=1&to=anjumkalwar.cs@gmail.com&su=Hello%20Anjum",
  phone: "+92 326 3993500",
  phoneHref: "tel:+923263993500",
  whatsapp: "https://wa.me/923263993500",
  cv: "/Anjum-Kalwar-CV.pdf",
  photo: "/profile.webp",
  socials: {
    github: "https://github.com/anjumsaif002",
    linkedin: "https://www.linkedin.com/in/anjum-k-94933b2b8/",
  },
};

export const stats = [
  { value: 5, suffix: "", label: "Enterprise microservices" },
  { value: 4, suffix: "+", label: "End-to-end projects" },
  { value: 3, suffix: "", label: "Languages in my legal AI" },
  { value: 4, suffix: "", label: "Events organized & led" },
];

export const about = {
  bio: [
    "I'm a software engineer who thinks like an architect: before writing code, I think about how data flows, where a system can fail, how it scales and how it stays secure.",
    "Today I build backend services for an enterprise SaaS platform at ZEDTEX LLC (USA), while finishing my Computer Science degree. I enjoy the layer where business logic meets infrastructure — the part that decides whether a product is dependable.",
  ],
  quote: "Good systems are quiet. They simply keep working.",
  facts: [
    { label: "Current role", value: "Software Engineer, ZEDTEX LLC (USA)" },
    { label: "Education", value: "BS Computer Science, Bahria University" },
    { label: "Focus", value: "Backend, System Design, Security" },
    { label: "Based in", value: "Karachi · works in US Central Time" },
  ],
};

export const focusAreas = [
  {
    icon: "server",
    title: "Backend Engineering",
    text: "Java business logic and RESTful APIs, documented with Swagger/OpenAPI and tested with Postman.",
  },
  {
    icon: "layers",
    title: "System Design & Architecture",
    text: "Microservice-based SaaS platforms, service integration, cloud deployment and monitoring.",
  },
  {
    icon: "shield",
    title: "Security by Design",
    text: "Secure APIs and data flows, transactional safety, and work on a dedicated Security Service.",
  },
  {
    icon: "database",
    title: "Databases & Data",
    text: "MySQL/PostgreSQL schema design, automated extraction pipelines and vector databases for RAG.",
  },
];

export const experience = [
  {
    company: "ZEDTEX LLC",
    companyNote: "Enterprise Software & Data Solutions",
    role: "Software Engineer",
    period: "Jun 2026 — Present",
    current: true,
    // How the role grew: joined as an intern, now a Software Engineer
    certificate: "/certificates/zedtex-internship.jpg",
    // Live work I can show from ZEDTEX
    links: [
      {
        label: "Horizon",
        text: "Web app I'm building right now",
        href: "https://dev.zedtex.us/",
        cta: "Open live site",
      },
      {
        label: "Andromeda API",
        text: "REST API documented with Swagger",
        href: "https://lucidop-andromeda-api-dev-141049784790.us-central1.run.app/",
        cta: "Open Swagger docs",
      },
    ],
    growth: [
      { role: "Software Engineer Intern", note: "Completed the internship programme" },
      { role: "Software Engineer", note: "Current role" },
    ],
    location: "Houston, Texas, USA · Remote",
    summary:
      "I build and integrate backend microservices for an agile, enterprise SaaS platform — from API design to databases, deployment and monitoring.",
    points: [
      { title: "Backend APIs", text: "Design and maintain REST APIs and core business logic in Java." },
      { title: "Data pipelines", text: "Automated document extraction and record processing in Python." },
      { title: "API documentation", text: "Design, test and document endpoints with Swagger/OpenAPI and Postman." },
      { title: "Databases", text: "MySQL/PostgreSQL schemas built for transactional integrity." },
      { title: "Cloud & monitoring", text: "Cloud console, microservice deployments and infrastructure monitoring." },
      { title: "Agile delivery", text: "Responsive front-ends and daily US Central Time Agile workflows." },
    ],
    services: ["Pulser", "Altair", "Sales Service", "Horizon", "Security Service"],
    stack: ["Java", "Python", "REST", "Swagger", "PostgreSQL", "MySQL", "Cloud"],
  },
];

/* Earlier roles, shown as a small card under the main job */
export const previousRoles = [
  {
    role: "WordPress Developer Intern",
    company: "Secure Solutions",
    companyNote: "Skill Development Council Karachi",
    period: "Jun 2025 — Sep 2025",
    text: "Built and launched a client business website, Hawk International.",
    link: { label: "hawkinternational.net.pk", href: "https://hawkinternational.net.pk/" },
  },
];

export const projects = [
  {
    featured: true,
    title: "Barq-e-Insaf",
    subtitle: "Legal AI Chatbot & Lawyer Matching Platform",
    status: "Final Year Project · In active development",
    period: "Jan 2026 — Dec 2026",
    description:
      "An AI legal assistant that answers family and property law questions in English, Urdu and Sindhi, and connects citizens with lawyers — with dedicated dashboards for citizens, lawyers and admins.",
    highlights: [
      "RAG retrieval over legal texts using vector storage",
      "Generates legal documents from user input via backend APIs",
      "Multilingual: English, Urdu, Roman Urdu & Sindhi",
    ],
    tags: ["React Native", "Expo", "RAG", "ChromaDB", "LLM", "Vercel"],
    live: "https://barq-e-insaf-web.vercel.app/",
    github: "https://github.com/anjumsaif002/barq-e-insaf",
    image: "/barq-e-insaf.png",
  },
  {
    category: "Deep Learning · Audio",
    period: "Apr 2026 — Jun 2026",
    icon: "wave",
    title: "Respiratory Condition Detection",
    subtitle: "Deep learning on lung sounds",
    description:
      "A CNN classifier that identifies respiratory conditions from lung sound recordings, using audio preprocessing and acoustic feature extraction.",
    tags: ["Python", "CNN", "Audio Processing"],
    github: "https://github.com/anjumsaif002/respiratory-condition-detection",
  },
  {
    category: "Deep Learning · Imaging",
    period: "Apr 2026 — Jun 2026",
    icon: "scan",
    title: "Chest X-Ray Disease Classification",
    subtitle: "Medical imaging with CNNs",
    description:
      "A TensorFlow/Keras CNN that classifies pulmonary diseases from chest X-rays, improved with data augmentation and optimisation.",
    tags: ["Python", "TensorFlow", "Keras", "CNN"],
    github: "https://github.com/anjumsaif002/chest-xray-disease-classification",
  },
  {
    category: "Web App · Database",
    icon: "database",
    title: "Blood Bank Management System",
    subtitle: "Secure database-driven web app",
    description:
      "Re-engineered a welfare blood bank portal into a secure PHP/SQL app with inventory tracking, donor records and transaction security.",
    tags: ["PHP", "SQL", "Database Design"],
  },
];

export const exhibition = {
  event: "SuperComp ’26",
  tagline: "Hack · Build · Connect",
  title: "Showcasing Barq-e-Insaf at SuperComp ’26.",
  description:
    "We exhibited Barq-e-Insaf, our legal AI platform, at the SuperComp ’26 Project Exhibition. We demoed the mobile app and its Citizen, Lawyer, Media, NGO and Admin portals live to faculty, students and visitors.",
  date: "30 November 2026",
  place: "Bahria University, Karachi Campus",
  organizer: "BUCIS · Department of Computer Sciences",
  certificate: {
    title: "Certificate of Participation",
    subtitle: "SuperComp 2026 · Project Exhibition",
    id: "SC26-4X33-45KF",
    pdf: "/supercomp/SuperComp26-Certificate.pdf",
    verify: "https://participant-supercomp.bucis.org/verify/SC26-4X33-45KF",
  },
  photos: [
    {
      src: "/supercomp/exhibition-booth-cropped.jpg",
      alt: "Anjum presenting Barq-e-Insaf at the exhibition booth with the project board and laptops",
      caption: "Presenting Barq-e-Insaf at our exhibition booth.",
      width: 1446,
      height: 1086,
    },
    {
      src: "/supercomp/with-teammate.jpg",
      alt: "Anjum and teammate holding the Barq-e-Insaf project board at SuperComp ’26",
      caption: "With my teammate and our project board.",
      width: 960,
      height: 1280,
    },
    {
      src: "/supercomp/anjum-supercomp.jpg",
      alt: "Anjum at the SuperComp ’26 stage backdrop",
      caption: "At SuperComp ’26 — Hack · Build · Connect.",
      width: 960,
      height: 1280,
    },
  ],
};

export const skills = [
  {
    group: "Languages",
    icon: "code",
    items: ["Java", "Python", "SQL", "C++", "PHP", "JavaScript (ES6)", "HTML/CSS"],
  },
  {
    group: "Databases & Frameworks",
    icon: "database",
    items: ["MySQL", "PostgreSQL", "ChromaDB (Vector DB)", "Flask", "Expo", "WordPress"],
  },
  {
    group: "APIs & Architecture",
    icon: "layers",
    items: ["REST APIs", "Microservices", "Swagger / OpenAPI", "RAG Architecture", "Cloud Console"],
  },
  {
    group: "Developer Tools",
    icon: "wrench",
    items: ["Git", "IntelliJ IDEA", "DataGrip", "DBeaver", "Postman", "VS Code", "PyCharm", "Jupyter"],
  },
];

export const education = {
  school: "Bahria University, Karachi Campus",
  degree: "BS Computer Science",
  period: "Jan 2023 — Dec 2026",
  note: "Final semester",
};

/* Scanned certificate pictures (shown in the gallery and the photo viewer) */
const landscape = { width: 1750, height: 1132 };
const wide = { width: 2352, height: 1750 };
export const certificateImages = [
  { src: "/certificates/zedtex-internship.jpg", caption: "Software Engineer Intern — ZEDTEX LLC", width: 1760, height: 1360 },
  { src: "/certificates/coders-clash-design-lead.jpg", caption: "Design Lead — Coder’s Clash 2025", ...landscape },
  { src: "/certificates/maths-in-nature-organizer.jpg", caption: "Organizer — Mathematics in Nature Poster Competition", ...wide },
  { src: "/certificates/supercomp24-co-lead.jpg", caption: "Co-Lead, Designing — SuperComp ’24", ...landscape },
  { src: "/certificates/supercomp24-member.jpg", caption: "Designing Team Member — SuperComp ’24", ...landscape },
  { src: "/certificates/wordpress-internship.jpg", caption: "Internship — WordPress Developer", ...landscape },
  { src: "/certificates/latex-workshop.jpg", caption: "Mathematical Writing with LaTeX — Workshop", ...wide },
  { src: "/certificates/supercomp24-query-quest.jpg", caption: "Query Quest — SuperComp ’24", ...wide },
  { src: "/certificates/coders-clash-participation.jpg", caption: "Coder’s Clash — Speed Programming", ...landscape },
].map((c) => ({ ...c, alt: `Certificate: ${c.caption}` }));

/* Certificates, grouped. "note" = one short line about each.
   "image" = which picture above belongs to it (opens in the viewer). */
export const certifications: {
  group: string;
  items: { title: string; issuer: string; year?: string; note: string; link?: string; image?: string }[];
}[] = [
  {
    group: "Leadership & recognition",
    items: [
      {
        title: "Design Lead — Coder’s Clash 2025",
        issuer: "Dept. of Computer Science, Bahria University",
        year: "2025",
        note: "Certificate of Recognition for visionary leadership in organizing the event.",
        image: "/certificates/coders-clash-design-lead.jpg",
      },
      {
        title: "Organizer — Mathematics in Nature Poster Competition",
        issuer: "Dept. of Humanities & Social Sciences, Bahria University",
        year: "2024",
        note: "Appreciation for organizing the 1st poster competition.",
        image: "/certificates/maths-in-nature-organizer.jpg",
      },
      {
        title: "Co-Lead, Designing — SuperComp ’24",
        issuer: "BUCIS, Bahria University",
        year: "2024",
        note: "Appreciation for leadership of the designing team.",
        image: "/certificates/supercomp24-co-lead.jpg",
      },
      {
        title: "Designing Team Member — SuperComp ’24",
        issuer: "BUCIS, Bahria University",
        year: "2024",
        note: "Appreciation for work on the event’s designs.",
        image: "/certificates/supercomp24-member.jpg",
      },
    ],
  },
  {
    group: "Internship & courses",
    items: [
      {
        title: "Software Engineer Intern — ZEDTEX LLC",
        issuer: "ZEDTEX LLC (USA)",
        year: "2026",
        note: "Completed the internship, then joined as a Software Engineer.",
        image: "/certificates/zedtex-internship.jpg",
      },
      {
        title: "Internship — WordPress Developer",
        issuer: "Secure Solutions · Skill Development Council Karachi",
        year: "2025",
        note: "Completed a 3-month internship, Jun – Sep 2025.",
        image: "/certificates/wordpress-internship.jpg",
      },
      {
        title: "Introduction to Generative AI",
        issuer: "Google Cloud SkillUp · Simplilearn",
        year: "2026",
        note: "Foundations of generative AI and LLMs.",
      },
      {
        title: "Professional Excellence Certificate in Data Science",
        issuer: "IBM",
        year: "2025",
        note: "Data analysis and machine-learning fundamentals.",
      },
      { title: "WordPress 101", issuer: "Coursera", year: "2025", note: "Building and managing WordPress sites." },
    ],
  },
  {
    group: "Competitions & workshops",
    items: [
      {
        title: "SuperComp ’26 — Project Exhibition",
        issuer: "BUCIS, Bahria University",
        year: "2026",
        note: "Exhibited Barq-e-Insaf, our final-year project.",
        link: "https://participant-supercomp.bucis.org/verify/SC26-4X33-45KF",
      },
      {
        title: "Mathematical Writing with LaTeX",
        issuer: "Dept. of Humanities & Social Sciences, Bahria University",
        year: "2025",
        note: "Workshop on writing scientific equations in LaTeX.",
        image: "/certificates/latex-workshop.jpg",
      },
      {
        title: "Query Quest — SuperComp ’24",
        issuer: "BUCIS, Bahria University",
        year: "2024",
        note: "Participated in the SQL query competition.",
        image: "/certificates/supercomp24-query-quest.jpg",
      },
      {
        title: "Coder’s Clash — Speed Programming",
        issuer: "BUCIS, Bahria University",
        note: "Participated in the speed programming competition.",
        image: "/certificates/coders-clash-participation.jpg",
      },
    ],
  },
];

/* My designing journey at BUCIS, oldest first */
export const designJourney = [
  {
    year: "2024",
    role: "Member",
    event: "Designing Team · SuperComp ’24",
    text: "Started by designing posters and visuals for the event.",
  },
  {
    year: "2024",
    role: "Co-Lead",
    event: "Designing Team · SuperComp ’24",
    text: "Co-led the designing team for BUCIS’s flagship tech event.",
  },
  {
    year: "Dec 2024",
    role: "Organizer",
    event: "“Mathematics in Nature” Poster Competition",
    text: "Organized the 1st poster competition — Discovering Patterns Around Us.",
  },
  {
    year: "2025",
    role: "Design Lead",
    event: "Coder’s Clash 2025",
    text: "Led all event branding, posters and standees. Recognized for leadership.",
  },
  {
    year: "2025",
    role: "Lead Organizer",
    event: "Designing Competition · Teknofest Pakistan Pre-Event",
    text: "Planned and ran the competition, from registrations to judging.",
  },
  {
    year: "2026",
    role: "Mentor",
    event: "Designing · BUCIS",
    text: "Now mentoring the next designing team.",
    current: true,
  },
];

export const teknofest = {
  kicker: "Teknofest Pakistan · Pre-Event",
  title: "Designing Competition",
  role: "Lead Organizer",
  place: "Bahria University, Karachi Campus",
  description:
    "I organized and led the designing competition: planning, task allocation, scheduling, registrations and judging.",
  points: ["Planning & scheduling", "Registrations & participants", "Judging the entries"],
  photos: [
    {
      src: "/teknofest/registration-desk.jpg",
      alt: "Anjum checking participant registrations at the competition desk",
      caption: "Managing registrations at the desk.",
      width: 960,
      height: 1280,
    },
    {
      src: "/teknofest/guiding-participants.jpg",
      alt: "Anjum guiding participants in the computer lab",
      caption: "Guiding participants during the competition.",
      width: 960,
      height: 1280,
    },
    {
      src: "/teknofest/reviewing-submissions.jpg",
      alt: "Anjum reviewing competition papers in the lab",
      caption: "Reviewing submissions in the lab.",
      width: 1000,
      height: 1332,
    },
    {
      src: "/teknofest/judging-podium.jpg",
      alt: "Anjum noting scores at the judging podium",
      caption: "Recording scores at the judging podium.",
      width: 1000,
      height: 1332,
    },
    {
      src: "/teknofest/evaluating-entries.jpg",
      alt: "Anjum evaluating competition entries",
      caption: "Evaluating the entries.",
      width: 960,
      height: 1280,
    },
  ],
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#exhibition", label: "Exhibition" },
  { href: "#design", label: "Design" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
