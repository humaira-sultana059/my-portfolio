// Portfolio projects. Details come from the resume (Humaira_Sultana_Resume.pdf);
// screenshots are web-sized copies in /public/projects (originals in /public/portfolio images;
// the Solvemeet app screens came from the Downloads folder).
//
// kind: "web"    → card shows the first screenshot as-is
//       "mobile" → card shows the first three screens side by side as phones
//       "mockup" → image is already a device mockup on a transparent background
const shot = (name) => `/projects/${name}.webp`

export const projects = [
  {
    title: "Async Hub - Multi-Business Workspace Manager",
    category: "SaaS Web App · Frontend & Social Automation",
    kind: "web",
    description:
      "A workspace manager for large, multi-business project portfolios. I built frontend modules for the portfolio dashboard, project workspaces, backlogs and team analytics, plus a social media automation suite — working directly with the UK-based product owner to turn feedback into shipped features.",
    image: shot("async-hub-dashboard-home-page"),
    gallery: [
      shot("async-hub-dashboard-home-page"),
      shot("async-hub-command-page"),
      shot("async-hub-projects-connector-page"),
      shot("async-hub-social-automation-page"),
    ],
    technologies: ["TypeScript", "React", "TanStack Start", "React Query", "Tailwind CSS"],
    link: "",
    features: [
      "Portfolio dashboard across multiple businesses",
      "Project workspaces, backlogs and team analytics",
      "Social channel connections and content calendar",
      "Scheduled post queue with posting-time insights",
      "In-app help system for non-technical users",
      "Step-by-step delivery guide for complex workflows",
    ],
    role: "Full Stack Software Engineer · Async Software",
  },
  {
    title: "Dataspect - AI Data Intelligence Platform",
    category: "AI Web Platform · Frontend UI/UX",
    kind: "web",
    description:
      "A data intelligence platform for responsible, explainable AI. I designed and built the frontend for workspaces, DataInsights, DataGov and DataPipelines — presenting AI findings and compliance checks in clear interfaces, with every finding traced back to its source.",
    image: shot("dataspect-pipeline-2"),
    gallery: [
      shot("dataspect-pipeline-2"),
      shot("dataspect-data-builder"),
      shot("dataspect-smart-query"),
      shot("dataspect-data-pipeline-1"),
      shot("dataspect-help-guide-modal"),
    ],
    technologies: ["Next.js", "TypeScript"],
    link: "https://dataspect.co.uk",
    features: [
      "Workspaces for data projects",
      "DataInsights: clear views of AI findings",
      "DataGov: compliance checks",
      "DataPipelines: visual pipeline building",
      "Every finding traced to its source",
      "Built-in help guides",
    ],
    role: "Frontend Engineer · Async Software",
  },
  {
    title: "Nujj Admin Panel - Platform Control Center",
    category: "Admin Dashboard · Full Stack",
    kind: "web",
    description:
      "The admin side of Nujj, a daily reminder platform for tasks, schedules, bills and payments. I designed the full web and mobile architecture and built the Next.js web app, Express REST API and Firebase backend that the admin panel runs on.",
    image: shot("nujj-admin-overview"),
    gallery: [shot("nujj-admin-overview"), shot("nujj-admin-ai-monitor"), shot("nujj-admin-app-control")],
    technologies: ["Next.js", "Node.js", "Express.js", "Firebase"],
    link: "",
    features: [
      "Platform overview dashboard",
      "AI monitoring",
      "App control settings",
      "Express REST API and Firebase backend",
    ],
    role: "Full Stack Engineer · Async Software",
  },
  {
    title: "Nujj Website - Web App & User Dashboard",
    category: "Web App · Full Stack",
    kind: "web",
    description:
      "The Nujj website and user dashboard, where people create, track and complete reminders for tasks, schedules, bills and payments. I built the Next.js web app together with the Express REST API endpoints and Firebase backend behind it.",
    image: shot("nujj-dashboard-home"),
    gallery: [
      shot("nujj-dashboard-home"),
      shot("nujj-web-home"),
      shot("nujj-dashboard-routines"),
      shot("nujj-dashboard-calender"),
      shot("nujj-dashboard-family"),
      shot("nujj-dashboard-family-manage"),
      shot("nujj-dashboard-assistant"),
      shot("nujj-dashboard-settings"),
      shot("nujj-web-shop"),
    ],
    technologies: ["Next.js", "JavaScript", "Node.js", "Express.js", "Firebase"],
    link: "",
    features: [
      "Task, schedule, bill and payment reminders",
      "Daily routines and calendar views",
      "Family members and shared management",
      "In-app assistant",
      "Marketing website and shop",
      "REST API endpoints for every reminder type",
    ],
    role: "Full Stack Engineer · Async Software",
  },
  {
    title: "Nujj Mobile App - Daily Reminders on the Go",
    category: "Mobile App · React Native",
    kind: "mobile",
    description:
      "The Nujj mobile app for daily reminders. I built versions 1 and 2 from scratch in React Native, owning the UI/UX, animations and core functionality. After the v3 move to Flutter, I kept extending the Flutter app with AI-assisted development tools.",
    image: shot("nujj-mobile-app-home"),
    gallery: [
      shot("nujj-mobile-app-home"),
      shot("nujj-mobile-app-tasks"),
      shot("nujj-mobile-app-onboarding"),
      shot("nujj-mobile-app-login"),
      shot("nujj-mobile-app-register"),
    ],
    technologies: ["React Native", "JavaScript", "Firebase", "Node.js", "Flutter"],
    link: "",
    features: [
      "v1 and v2 built from scratch in React Native",
      "Own UI/UX and smooth animations",
      "Create, track and complete reminders",
      "Onboarding, sign-up and login flows",
      "Continued development on the Flutter v3 app",
    ],
    role: "Mobile & Full Stack Engineer · Async Software",
  },
  {
    title: "Solvemeet Mobile App - Consultancy Platform",
    category: "Mobile App · React Native",
    kind: "mockup", // showcase card: the device mockup; detail page: the latest app screens (gallery)
    description:
      "A cross-platform consultancy app connecting clients with advisors. Advisors and clients each get their own authentication flow, dashboard and profile, with real-time chat, in-app audio and video calls, Stripe payments for consultations and Google sign-in. Published on the Google Play Store.",
    image: "/portfolio/solvemeet.png",
    gallery: [
      shot("solvemeet-app-appointment"),
      shot("solvemeet-app-client-profile"),
      shot("solvemeet-app-wallet"),
      shot("solvemeet-app-feedback"),
      shot("solvemeet-login"),
    ],
    technologies: ["React Native", "Expo", "Socket.io", "LiveKit", "Stripe", "Google OAuth"],
    link: "https://www.solvemeet.com/",
    features: [
      "Separate advisor and client roles",
      "Real-time chat with Socket.io",
      "In-app audio and video calls with LiveKit",
      "Stripe payments for consultations",
      "Google sign-in with OAuth",
      "Published to the Google Play Store",
    ],
    role: "Full Stack Developer · Web Code Care",
  },
]
