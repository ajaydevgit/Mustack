import {
  BookOpen,
  Braces,
  CalendarDays,
  CloudSun,
  Code2,
  Database,
  FileCheck2,
  Github,
  GraduationCap,
  Layers3,
  Megaphone,
  Rocket,
  Server,
  Sparkles,
  Users
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/week-1", label: "Week 1" },
  { href: "/week-2", label: "Week 2" },
  { href: "/week-3", label: "Week 3" },
  { href: "/week-4", label: "Week 4" },
  { href: "/rules", label: "Rules" },
  { href: "/announcements", label: "Announcements" }
];

export const bootcampTimeline = [
  { date: "June 5", label: "Kickoff", detail: "Orientation, setup, and web fundamentals." },
  { date: "June 7", label: "Week 1", detail: "HTML, CSS, JavaScript, and Week 1 project." },
  { date: "June 14", label: "Week 2", detail: "Project practice, APIs, and async JavaScript." },
  { date: "June 21", label: "Week 3", detail: "Backend foundations with Node.js and MongoDB." },
  { date: "June 28", label: "Finale", detail: "Team project submissions and showcase readiness." }
];

export const weeks = [
  {
    slug: "week-1",
    week: "Week 1",
    title: "HTML, CSS, JavaScript",
    subtitle: "Build strong frontend fundamentals and ship your first web project.",
    dates: "June 5 - June 11",
    icon: Code2,
    color: "from-[#2F85FE] to-sky-200",
    videos: [
      { title: "HTML, CSS Basics", url: "https://www.youtube.com/embed/G3e-cpL7ofc" },
      { title: "JavaScript Basics", url: "https://www.youtube.com/embed/PkZNo7MFNFg" },
      { title: "Alternative: HTML & CSS", url: "https://www.youtube.com/embed/dX8396ZmSPk" }
    ],
    project: "Web Fundamentals Project",
    projectOptions: ["Semantic HTML structure", "CSS styling & layout", "Basic JS interactivity", "Responsive design"],
    submission: "https://forms.gle/WFnw9AvHzqEyW8wS7",
    overview:
      "Week 1 focuses on the language of the web: semantic HTML, expressive CSS, and practical JavaScript. By the end, participants will publish a foundational web project that represents their learning journey.",
    objectives: [
      "Understand semantic HTML structure and accessibility basics.",
      "Create responsive layouts with modern CSS.",
      "Use JavaScript for interactions, DOM updates, and form behavior.",
      "Organize frontend code into readable files and reusable sections."
    ]
  },
  {
    slug: "week-2",
    week: "Week 2",
    title: "JavaScript Projects & APIs",
    subtitle: "Turn JavaScript skills into useful apps powered by public APIs.",
    dates: "June 12 - June 18",
    icon: CloudSun,
    color: "from-[#2F85FE] to-blue-200",
    videos: [
      { title: "JavaScript API Project", url: "https://www.youtube.com/embed/37vxWr0WgQk" },
      { title: "Week 2 Playlist", url: "https://www.youtube.com/embed/videoseries?list=PLWKjhJtqVAbljtmmeS0c-CEl2LdJwU7nA" },
      { title: "JavaScript Projects", url: "https://www.youtube.com/embed/OFpqvaJ3QYg" }
    ],
    project: "JavaScript Project",
    projectOptions: ["API search", "Loading states", "Error handling", "Clean result cards"],
    submission: "https://forms.gle/WFnw9AvHzqEyW8wS7",
    overview:
      "Week 2 is about building confidence through projects. Participants will practice fetch, promises, JSON, user input, and interface states while creating an API-based app.",
    objectives: [
      "Use fetch and async/await to work with external APIs.",
      "Design loading, empty, error, and success states.",
      "Render dynamic data with clean JavaScript patterns.",
      "Improve project UX through validation and helpful feedback."
    ]
  },
  {
    slug: "week-3",
    week: "Week 3",
    title: "Node.js, Express, MongoDB",
    subtitle: "Build backend routes, connect data, and understand full stack flow.",
    dates: "June 19 - June 25",
    icon: Server,
    color: "from-[#2F85FE] to-cyan-200",
    videos: [
      { title: "Backend Fundamentals", url: "https://www.youtube.com/embed/rOpEN1JDaD0" }
    ],
    project: "Backend Project",
    projectOptions: ["REST API", "MongoDB models", "CRUD actions", "API testing"],
    submission: "https://forms.gle/WFnw9AvHzqEyW8wS7",
    overview:
      "Week 3 connects frontend thinking to backend architecture. Participants will create server routes, model data, and build a simple app that can create, read, update, and delete records.",
    objectives: [
      "Understand Node.js runtime basics and project setup.",
      "Create Express routes and middleware.",
      "Connect a MongoDB database and define simple schemas.",
      "Build and test CRUD endpoints for app data."
    ]
  },
  {
    slug: "week-4",
    week: "Week 4",
    title: "Team Project Sprint",
    subtitle: "Collaborate, scope, build, and submit a complete full stack project.",
    dates: "June 26 - June 28",
    icon: Users,
    color: "from-[#2F85FE] to-indigo-200",
    videos: [
      { title: "Team Project Sprint", url: "https://www.youtube.com/embed/0IciwnJ6PJI" }
    ],
    project: "Team Project Submission",
    projectOptions: ["Team roles", "GitHub repo", "Working demo", "Final documentation"],
    submission: "https://forms.gle/WFnw9AvHzqEyW8wS7",
    overview:
      "The final week is a sprint. Teams define a practical product idea, divide responsibilities, build together, and submit a finished project with documentation and a demo link.",
    objectives: [
      "Plan project scope, features, and team responsibilities.",
      "Use GitHub collaboration practices for shared development.",
      "Combine frontend, backend, and database work into one product.",
      "Prepare a clear final submission with demo, repo, and notes."
    ]
  }
];

export const announcements = [
  {
    title: "Bootcamp portal is live",
    date: "June 2",
    tag: "Update",
    description: "All weekly resources, project briefs, playlists, and the submission portal are available from this hub."
  },
  {
    title: "Kickoff begins on June 5",
    date: "June 5",
    tag: "Schedule",
    description: "Participants should complete setup checks and review Week 1 resources before starting the Week 1 project."
  },
  {
    title: "Submissions happen outside this site",
    date: "All weeks",
    tag: "Reminder",
    description: "Use the submission portal button on each week page. This website does not include login, registration, or admin features."
  }
];

export const faqs = [
  {
    question: "Is registration available on this website?",
    answer: "No. Registration is handled outside this website. μStack is only a learning resource hub for participants."
  },
  {
    question: "Do I need backend experience before Week 3?",
    answer: "No. The roadmap starts with frontend fundamentals, moves into JavaScript projects, and then introduces backend concepts."
  },
  {
    question: "Where are submissions collected?",
    answer: "Each weekly page includes a button linking to the single external submission portal."
  },
  {
    question: "Can teams use extra technologies in Week 4?",
    answer: "Yes, as long as the project demonstrates full stack understanding and includes clear documentation."
  }
];

export const homeHighlights = [
  { label: "4 weeks", value: "Full stack roadmap", icon: GraduationCap },
  { label: "June 5 - 28", value: "Focused bootcamp window", icon: CalendarDays },
  { label: "Projects", value: "Weekly build outcomes", icon: FileCheck2 },
  { label: "Updates", value: "Announcements in one place", icon: Megaphone }
];

export const rulesGuidelines = [
  {
    title: "Eligibility",
    items: [
      "Open to all students interested in learning full-stack web development.",
      "Participants of all skill levels are welcome."
    ]
  },
  {
    title: "Bootcamp Structure",
    items: [
      "Week 1 - HTML, CSS & JavaScript: Individual Project Submission.",
      "Week 2 - JavaScript Projects & APIs: Individual Project Submission.",
      "Week 3 - Node.js, Express & MongoDB: Individual Project Submission.",
      "Week 4 - Team Project Sprint: teams assigned by organizers, team size of 4 members subject to participant count, and Team Project Submission."
    ]
  },
  {
    title: "Project Submissions",
    items: [
      "Weeks 1, 2, and 3 must be completed and submitted individually.",
      "Each participant must submit their own work during the first three weeks.",
      "Team submissions are allowed only during Week 4.",
      "All submissions must be made before the announced deadline."
    ]
  },
  {
    title: "Original Work",
    items: [
      "Participants may use tutorials, documentation, and learning resources.",
      "Direct copying of projects from GitHub repositories or other participants is not permitted.",
      "Participants should understand the code they submit."
    ]
  },
  {
    title: "Use of AI Tools",
    items: [
      "AI tools such as ChatGPT, GitHub Copilot, Gemini, and similar assistants are allowed.",
      "Participants should be able to explain and modify any code included in their projects."
    ]
  },
  {
    title: "Team Project Week",
    items: [
      "Teams will be formed by the organizers.",
      "Every team member is expected to contribute to the project.",
      "Teams are encouraged to use GitHub for collaboration and version control."
    ]
  },
  {
    title: "Communication",
    items: [
      "Important updates, announcements, and resources will be shared through the official μStack channels.",
      "Participants are responsible for checking updates regularly."
    ]
  },
  {
    title: "Code of Conduct",
    items: [
      "Treat fellow participants, mentors, and organizers with respect.",
      "Harassment, discrimination, or disruptive behavior will not be tolerated."
    ]
  },
  {
    title: "Certificates",
    items: [
      "All participants who successfully complete the bootcamp requirements and submit the required projects will receive a Certificate of Participation.",
      "Team Project participants will also be eligible for completion certification."
    ]
  },
  {
    title: "Awards & Recognition",
    items: [
      "Special recognition will be given for Week 1 Champion, Week 2 Champion, Week 3 Champion, Best Team Project, Overall Bootcamp Champion, and Special Mentions if applicable.",
      "Award winners will receive certificates of achievement in addition to the participation certificate."
    ]
  },
  {
    title: "Organizer Rights",
    items: [
      "Organizers may modify schedules, deadlines, or project requirements when necessary.",
      "All organizer decisions regarding submissions, awards, and participation are final."
    ]
  }
];
