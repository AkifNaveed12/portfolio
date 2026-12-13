// Single source of truth for page copy. Facts come from knowledge_base.md; keep claims honest.

export const site = {
  name: "Muhammad Akif Naveed",
  short: "Akif Naveed",
  roles: ["AI Engineer", "Full-stack Developer", "Backend Engineer"],
  location: "Wah Cantt, Pakistan",
  email: "hello.akifnaveed@gmail.com",
  github: "https://github.com/AkifNaveed12",
  githubUser: "AkifNaveed12",
  linkedin: "https://www.linkedin.com/in/akif-naveed-malik30",
  whatsapp: "https://wa.me/923010040014",
  agency: "https://www.looponics.tech",
  // Bump ?v= whenever the PDF is replaced, so no cache serves the old resume.
  cv: "/cv/Muhammad_Akif_Naveed_CV.pdf?v=2026-12-13-2",
  url: "https://portfolio-muhammad-akif-naveed.vercel.app",
};

export type Lang = "Python" | "TypeScript" | "C++" | "Java" | "Dart";
export const langColor: Record<Lang, string> = {
  Python: "#1F6F46",
  TypeScript: "#B7791F",
  "C++": "#C2552D",
  Java: "#7A4B0B",
  Dart: "#2F7F6F",
};

export type Project = {
  name: string;
  category: string;
  badge?: string;
  summary: string;
  lang: Lang;
  stack: string;
  thumb?: string;
  /** Landing-page scroll clip for the flagship accordion. */
  video?: string;
  /** Flagships go in the accordion; the rest sit behind "View more". */
  flagship?: boolean;
  /** Cover for the tilted cards (falls back to thumb). */
  cover?: string;
  mono?: { text: string; bg: string };
  live?: string;
  repo?: string;
  /** Android download, shown as its own button. */
  apk?: string;
  demo?: { src: string; poster: string; loop: string };
};

export const projects: Project[] = [
  {
    name: "Kairon",
    flagship: true,
    category: "Adaptive Study Planner · Android",
    summary:
      "Miss a study session, not your weekly goal. Kairon turns your timetable, routines and weekly goals into a schedule, and moves a missed session into free time later in the week without touching classes.",
    lang: "Dart",
    stack: "Flutter · FastAPI · Supabase",
    thumb: "/img/projects/kairon.webp",
    live: "https://getkairon.vercel.app/",
    repo: "https://github.com/AkifNaveed12/Kairon",
    apk: "https://github.com/AkifNaveed12/Kairon/releases",
    demo: {
      src: "/video/kairon-demo.mp4",
      poster: "/video/kairon-poster.jpg",
      loop: "/video/kairon-loop.mp4",
    },
  },
  {
    name: "AlgoVision",
    flagship: true,
    category: "AI-Powered Learning",
    badge: "Team lead",
    summary:
      "Step-by-step visualisers for 7 data structures, a Groq tutor that knows which step you're on, and a Monaco code arena that runs submissions against hidden tests.",
    lang: "TypeScript",
    stack: "React · FastAPI · Groq",
    thumb: "/img/projects/algovision.webp",
    live: "https://algo-vision-ai-powered-data-structu.vercel.app/",
    demo: {
      src: "/video/algovision-demo.mp4",
      poster: "/video/algovision-poster.jpg",
      loop: "/video/algovision-loop.mp4",
    },
    repo: "https://github.com/AkifNaveed12/AlgoVision--AI-Powered-Data-Structures-Learning-and-Analysis-System",
  },
  {
    name: "Face Recognition Attendance",
    flagship: true,
    category: "Rollcall · Face attendance for offices & schools",
    summary:
      "Walk up, blink, you're in. A shared kiosk takes attendance by face: a blink proves a live person (MediaPipe, in the browser), then the API matches the face with OpenCV YuNet + SFace. Multi-tenant Office and School workspaces with invite codes, a day register, department heatmaps and CSV reports. Faces are stored only as 128-number embeddings, never as photos.",
    lang: "Python",
    stack: "React · FastAPI · OpenCV · Postgres",
    thumb: "/img/projects/face-attendance.webp",
    live: "https://face-recognition-attendance-system-jet.vercel.app",
    video: "/video/face-attendance-loop.mp4",
    repo: "https://github.com/AkifNaveed12/face-recognition-attendance-system",
  },
  {
    name: "DataVault",
    flagship: true,
    category: "AI · Synthetic Data Platform",
    badge: "Runner-up · 2nd of 30",
    summary:
      "Turns an English or Urdu request into a privacy-safe synthetic dataset with intact relationships. CTGAN/TVAE with deterministic fallbacks, differential privacy, PII masking and TSTR evaluation. I owned the backend, AI pipeline and deployment.",
    lang: "Python",
    stack: "FastAPI · SDV · React",
    thumb: "/img/projects/datavault.webp",
    live: "https://datavaultplatform.vercel.app",
    repo: "https://github.com/AkifNaveed12/Schema-aware-synthetic-data-platform",
    demo: {
      src: "/video/datavault-demo.mp4",
      poster: "/video/datavault-poster.jpg",
      loop: "/video/datavault-loop.mp4",
    },
  },
  {
    name: "NOVA AI",
    cover: "/img/covers/nova.webp",
    category: "Voice · Vision · LLM",
    summary:
      "Wake-word desktop assistant with a dual-brain intent router that escalates to Llama 3 70B, MediaPipe hand-gesture control and a Flutter companion over WebSockets.",
    lang: "Python",
    stack: "OpenCV · MediaPipe",
    mono: { text: "NV", bg: "#1F6F46" },
    repo: "https://github.com/AkifNaveed12/NOVA-AI",
  },
  {
    name: "Waris Nama AI",
    category: "LegalTech · AI",
    badge: "4th · HackData V1",
    summary:
      "Inheritance calculator and legal assistant for Islamic succession law, with a form-based calculator and a natural-language chatbot.",
    lang: "Python",
    stack: "FastAPI · React · LLM",
    thumb: "/img/projects/warisnama.webp",
    live: "https://warisnama-ai-frontend.vercel.app/",
    video: "/video/warisnama-loop.mp4",
    repo: "https://github.com/Alyan-khattak/WarisNama_Ai",
  },
  {
    name: "Evidentia.pk",
    cover: "/img/covers/evidentia.webp",
    category: "AI · Evidence Tooling",
    summary:
      "72-hour solo build: hash-and-timestamp evidence sealing, Groq-vision scene analysis, automated FIR drafts and a RAG module, exported as PDF.",
    lang: "Python",
    stack: "Streamlit · Groq · RAG",
    mono: { text: "EV", bg: "#8A5A12" },
    repo: "https://github.com/AkifNaveed12/Evidentia.pk",
  },
  {
    name: "Financify",
    cover: "/img/covers/financify.webp",
    category: "Multi-tenant CRM",
    badge: "11th of 75 · NASCON",
    summary:
      "Isolated tenant workspaces with configurable pipelines and role-based access. My part: frontend, project documentation and the multi-agent build setup.",
    lang: "TypeScript",
    stack: "Next.js · GSAP",
    mono: { text: "FY", bg: "#1D1C1A" },
    repo: "https://github.com/Alyan-khattak/CRM---NasCon-Web-Dev",
  },
  {
    name: "Animated Keyboard",
    cover: "/img/covers/keyboard.webp",
    category: "Creative Frontend",
    summary:
      "Mechanical-keyboard product page with scroll choreography, RGB mode switching, switch-sound selection and an exploded 3D view.",
    lang: "TypeScript",
    stack: "GSAP · Three.js",
    mono: { text: "KB", bg: "#C2552D" },
    repo: "https://github.com/AkifNaveed12/animated-scrolling-effect-keyboard-website",
  },
  {
    name: "Data Structures Lab (CDSIAS)",
    cover: "/img/covers/cdsias.webp",
    category: "Systems · C++",
    summary:
      "Qt desktop app implementing every linear and non-linear structure from scratch, no STL, with performance analytics and SQLite reports.",
    lang: "C++",
    stack: "C++ · Qt · SQLite",
    mono: { text: "DS", bg: "#4B5A3A" },
    repo: "https://github.com/AkifNaveed12/complete-data-structures-implementation-analysis-system",
  },
  {
    name: "Tripify",
    category: "Web",
    summary: "Travel agency site with data-driven packages and eight reusable React components.",
    lang: "TypeScript",
    stack: "React · AOS",
    thumb: "/img/projects/tripify.webp",
    live: "https://tripifytours.vercel.app/",
    repo: "https://github.com/AkifNaveed12/Tripify",
  },
];

export const research = {
  role: "Co-author · Research Assistant",
  dates: "Feb – Jun 2026",
  title: "A Multi-Class Brain Tumor Classification from MRI Scans Using Explainable Deep Learning Ensemble Framework and Grad-CAM Visualization",
  summary:
    "An explainable ensemble of CNN, ResNet50 and EfficientNet with attention (CBAM) and Grad-CAM heatmaps that show where the model looks. I ran the model experiments, performance analysis and optimisation testing.",
  link: "https://drive.google.com/file/d/137BihZ_cIoRqKGbXhLGXN6AWq8s9pTXT/view",
};

export type Cert = { name: string; href: string; verb: "Verify" | "View" };
export type JourneyItem = {
  when: string;
  mark: string;
  title: string;
  org: string;
  detail: string;
  chips?: string[];
  certs?: Cert[];
};

export const journey: JourneyItem[] = [
  {
    when: "Now",
    mark: "WE",
    title: "Freelance Developer",
    org: "WovenEarth · Nov 16, 2026 – Present",
    detail:
      "Working with an emerging Pakistani womenswear brand on its brand website, social pages and business development.",
    chips: ["Brand website", "Social", "Business development"],
  },
  {
    when: "Now",
    mark: "LP",
    title: "Founder & Full-Stack AI Engineer",
    org: "Looponics · looponics.tech",
    detail:
      "Running a small engineering agency that builds web and mobile apps, AI-powered SaaS, business automation and agentic AI workflows for clients, end to end.",
    chips: ["Web & mobile", "AI agents", "Automation"],
    certs: [{ name: "looponics.tech", href: "https://www.looponics.tech", verb: "View" }],
  },
  {
    when: "Now",
    mark: "DW",
    title: "AI Engineering Fellow",
    org: "Dev Weekends Fellowship",
    detail:
      "Selected for a structured AI engineering fellowship: DSA, software engineering fundamentals and applied AI development under technical mentorship.",
    chips: ["DSA", "Applied AI", "Mentorship"],
    certs: [{ name: "Fellowship certificate", href: "/certs/devweekends-fellowship.webp", verb: "View" }],
  },
  {
    when: "2026",
    mark: "LD",
    title: "Programming Intern",
    org: "Lain Dain, Lahore · Aug 2026",
    detail:
      "Contributed to the development of Lain Dain's software system: web development, REST API integration and AI-powered workflow automation.",
    chips: ["REST APIs", "Automation", "Web"],
    certs: [{ name: "Internship completion & recommendation letter", href: "https://drive.google.com/file/d/1Q7kI0DLN2fFpwPMKiJSLKRzGvAZh1sB-/view", verb: "View" }],
  },
  {
    when: "2025",
    mark: "GDG",
    title: "AI & Data Science Lead",
    org: "GDG on Campus, CUI Wah",
    detail:
      "Ran a 3-day Python-to-AI bootcamp for 50+ students, career and hackathon-approach sessions, and event management for Visio Spark 2025 across 20+ universities. Named the club's Best Student, Fall 2025.",
    chips: ["Teaching", "Community", "Events"],
    certs: [
      { name: "Best Student, GDG on Campus", href: "/certs/best-student-gdg.webp", verb: "View" },
      { name: "Visio Spark 2025", href: "/certs/visio-spark-2025.webp", verb: "View" },
    ],
  },
  {
    when: "2025",
    mark: "PNY",
    title: "AI Engineering Program · Gold Medal",
    org: "PNY Trainings · 6 months",
    detail:
      "Machine learning, deep learning, LLM apps, Streamlit and API integration, finished with the program's gold medal.",
    chips: ["ML", "Deep Learning", "LLMs"],
    certs: [
      { name: "AI Engineering Program, PNY", href: "https://drive.google.com/file/d/11wYSwUZeiaBlDVZdLsfhF6y-tFSBzj0C/view", verb: "View" },
      { name: "NCEAC–HEC GenAI Cohort 2", href: "https://quiz.ideagist.com/ideagist-certificate/?cert_hash=e78eec3d97783e26", verb: "Verify" },
      { name: "Version Control, Meta (Coursera)", href: "https://www.coursera.org/account/accomplishments/verify/11OBNFWWG39O", verb: "Verify" },
      { name: "Workflow Automation with n8n (Coursera)", href: "https://www.coursera.org/account/accomplishments/verify/LIEWD35NKSG6", verb: "Verify" },
    ],
  },
  {
    when: "2024",
    mark: "CUI",
    title: "BS Software Engineering · CGPA 3.70",
    org: "COMSATS University Islamabad, Wah · 2024 – 2028",
    detail:
      "Data structures, OOP, databases and networking, with projects built from scratch: a C++/Qt data-structures lab, CureOne healthcare system and a TCP command panel.",
    chips: ["C++", "Java", "Databases", "Networking"],
  },
];

export const awards = [
  { place: "2nd / 30", event: "HackData V2 · Runner-up", project: "DataVault · schema-aware synthetic data", proof: "/certs/hackdatav2.webp" },
  { place: "Gold Medalist", event: "PNY AI Engineering Program", project: "Six-month AI engineering program", proof: "/certs/pny-gold-medal.webp" },
  { place: "11 / 75", event: "NASCON Web Dev Hackathon", project: "Financify · multi-tenant CRM" },
  { place: "4th", event: "HackData V1", project: "Waris Nama AI · inheritance law assistant", proof: "/certs/hackdata-v1-4th.webp" },
  { place: "4th", event: "MTM Hackathon", project: "Smart Doctor Connect AI", proof: "/certs/mtm-hackathon-4th.webp" },
  { place: "4th", event: "HITEC AI Project Competition", project: "AI Resume Analyzer", proof: "/certs/hitech-ai-competition.webp" },
];

export const stack: { label: string; items: string[] }[] = [
  { label: "I build with", items: ["Python", "TypeScript", "React", "Next.js", "FastAPI", "PostgreSQL", "Supabase"] },
  { label: "I train with", items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Hugging Face", "Groq"] },
  { label: "I ship on", items: ["Docker", "Vercel", "Render", "Railway", "Git", "GitHub"] },
  { label: "I automate with", items: ["n8n", "Zapier", "Make"] },
];

export type Session = {
  title: string;
  org: string;
  format: string;
  image: string;
  alt: string;
  accent: string;
  /** What I taught; `people` is the headcount for that part. */
  parts: { topic: string; detail: string; people: number }[];
};

export const sessions: Session[] = [
  {
    title: "Python to AI Kickoff",
    org: "GDG on Campus, CUI Wah",
    format: "Virtual · 3-day bootcamp",
    image: "/img/sessions/python-ai.webp",
    alt: "Slide from the Python to AI bootcamp comparing NumPy arrays and Pandas DataFrames",
    accent: "#1F6F46",
    parts: [
      {
        topic: "Python, NumPy and Pandas to practical data science",
        detail:
          "Python fundamentals, NumPy arrays and numerical computing, Pandas DataFrames for loading, cleaning and transforming data, exploratory data analysis, and real data-science applications on datasets like Titanic, ending with how data science, machine learning and AI connect.",
        people: 70,
      },
    ],
  },
  {
    title: "Hackathon prep series",
    org: "For student hackathon teams",
    format: "In person · 3 sessions",
    image: "/img/sessions/hackathons.webp",
    alt: "Akif pointing at a projected screen while teaching a hackathon session",
    accent: "#B7791F",
    parts: [
      { topic: "Hackathon kickoff", detail: "What a hackathon really asks for, planning fast under a deadline, and forming a balanced team.", people: 20 },
      {
        topic: "AI-assisted coding",
        detail: "Structuring a repo with .md context files, testing as you go, and agentic coding with skills and MCP servers.",
        people: 30,
      },
      { topic: "Secure backends & production UI", detail: "Building backends that hold up (auth, validation, secrets) and a production-grade UI inside hackathon time.", people: 50 },
    ],
  },
  {
    title: "Career awareness & beginner roadmap",
    org: "For junior students",
    format: "In person · guidance session",
    image: "/img/sessions/career.webp",
    alt: "Students in a lecture hall during the career awareness session",
    accent: "#C2552D",
    parts: [
      {
        topic: "Where to start in software and AI",
        detail: "The career paths open in software and AI, a step-by-step roadmap for beginners, and how to start building projects early instead of waiting.",
        people: 40,
      },
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  link?: { label: string; href: string };
};

// Sidra Usman and Lain Dain quotes are their own words; the others are drafts: get sign-off on the
// exact wording before publishing. The Lain Dain quote is verbatim from their letter.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with you on our website was a wonderful experience from start to finish. You understood our vision for WovenEarth and translated it into a site that truly reflects who we are. Your professionalism, clear communication, and attention to detail made the whole process seamless. We'd happily recommend you to anyone looking for a dedicated and talented web developer.",
    name: "Sidra Usman",
    role: "Founder, WovenEarth",
    initials: "SU",
  },
  {
    quote:
      "Akif assisted on our MRI brain-tumour classification research. He ran experiments carefully, kept clean records of every result, and asked the questions that moved the work forward. He is a dependable and curious research assistant.",
    name: "Hassan Butt",
    role: "Research Supervisor, COMSATS Wah & HITEC University",
    initials: "HB",
  },
  {
    quote:
      "As an AI Engineering Fellow, Akif is genuinely devoted to learning. He shows up prepared, works through the hard parts instead of around them, and turns feedback into better work by the next session.",
    name: "Talha",
    role: "Mentor, Happy Hash Clan · Dev Weekends",
    initials: "T",
  },
  {
    quote:
      "M. Akif Naveed contributed to the development of Lain Dain's software system, and consistently showed reliability, curiosity, and a genuine willingness to learn. We were glad to have him as part of the team.",
    name: "Minahal Fatima & Anber",
    role: "Co-founders, Lain Dain",
    initials: "LD",
    link: {
      label: "View recommendation letter",
      href: "https://drive.google.com/file/d/1Q7kI0DLN2fFpwPMKiJSLKRzGvAZh1sB-/view",
    },
  },
];

export const approach = [
  { title: "Requirements", text: "Talk to the people who will use it. Write the problem, the users and what done looks like before any code." },
  { title: "Research & design", text: "Study what exists, sketch flows and pick the simplest architecture that meets the requirements." },
  { title: "Data & models", text: "Shape the schema, collect or synthesise data, and choose models that fit the latency and cost budget." },
  { title: "Build", text: "Ship a thin end-to-end slice first: API, UI and model wired together, then widen it feature by feature." },
  { title: "Test & evaluate", text: "Unit and API tests for the code, held-out metrics for the models, and real users for the experience." },
  { title: "Deploy", text: "Containerise, deploy to Vercel or Render, and watch logs and errors on the live system." },
  { title: "Iterate", text: "Measure what people actually do, fix what hurts most, and document every decision for the next person." },
];
