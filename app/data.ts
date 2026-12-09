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
    "Software Developer at ZEDTEX LLC (USA) and final-semester Computer Science student at Bahria University. I build REST APIs, microservices and data pipelines for enterprise SaaS platforms — with a focus on clean architecture, data integrity and security.",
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
  { value: 2, suffix: "", label: "Tech events led" },
];

export const about = {
  bio: [
    "I'm a software engineer who thinks like an architect: before writing code, I think about how data flows, where a system can fail, how it scales and how it stays secure.",
    "Today I build backend services for an enterprise SaaS platform at ZEDTEX LLC (USA), while finishing my Computer Science degree. I enjoy the layer where business logic meets infrastructure — the part that decides whether a product is dependable.",
  ],
  quote: "Good systems are quiet. They simply keep working.",
  facts: [
    { label: "Current role", value: "Software Developer, ZEDTEX LLC (USA)" },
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
    role: "Software Developer",
    period: "Jul 2026 — Present",
    current: true,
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

export const projects = [
  {
    featured: true,
    title: "Barq-e-Insaf",
    subtitle: "Legal AI Chatbot & Lawyer Matching Platform",
    status: "Final Year Project · In active development",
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

export const certifications = [
  {
    title: "SuperComp ’26 — Project Exhibition",
    issuer: "BUCIS, Bahria University",
    year: "2026",
    link: "https://participant-supercomp.bucis.org/verify/SC26-4X33-45KF",
  },
  { title: "Introduction to Generative AI", issuer: "Google Cloud SkillUp · Simplilearn", year: "2026" },
  { title: "Professional Excellence Certificate in Data Science", issuer: "IBM", year: "2025" },
  { title: "WordPress 101", issuer: "Coursera", year: "2025" },
];

export const leadership = [
  {
    role: "Lead Organizer",
    event: "Designing Competition — Teknofest Pakistan Pre-Event",
    place: "Bahria University · 2025",
    text: "Led planning and execution: task allocation, scheduling and participant management.",
  },
  {
    role: "Design Lead",
    event: "SuperComp & Coder's Clash",
    place: "Bahria University · 2024",
    text: "Led the design team behind all event branding, digital posters, standees and visual collateral.",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#exhibition", label: "Exhibition" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
