// What Pixel (the robot assistant) knows about Humaira.
// Used by the chat API route as Claude's system prompt, and by the offline answer engine
// in the browser when the API isn't available. Keep both in sync by editing only this file.

export const FACTS = `
Name: Humaira Sultana. Full Stack Engineer based in Chattogram, Bangladesh (time zone Asia/Dhaka).
Current role: Full Stack Software Engineer at Async Software Limited, UK, remote (Jan 2026 – present).
Experience: 5+ years building production web and mobile apps with React, Next.js, React Native and Node.js, including real-time, multi-role and AI-driven products.
Status: open to new opportunities. Best way to reach her: the contact form on this site, or email humairasultana059@gmail.com. GitHub: github.com/humaira-sultana059.

Skills:
- Languages: JavaScript, TypeScript
- Frontend: React, Next.js, TanStack Router & Query, Tailwind CSS, shadcn/ui, Framer Motion
- Mobile: React Native, Expo, React Native animations, Google Play Store publishing, Flutter (working knowledge)
- Backend & data: Node.js, Express.js, REST APIs, MongoDB, Firebase
- Real-time & integrations: Socket.io, LiveKit (audio/video), Stripe, Google OAuth, Jira and GitHub APIs
- AI: prompt engineering, AI-assisted development (ChatGPT, Claude, Codex), OpenAI API, chatbots, workflow automation
- Real-time also includes WebSockets
- Architecture: role-based access control, multi-user dashboards, modular reusable components
- Tools & DevOps: Git, GitHub, AWS, Vercel, Render, Docker, CI/CD, Vite

Work at Async Software (Full Stack Software Engineer, UK remote, Jan 2026 – present):
- Async Hub: workspace manager for large multi-business project portfolios. She built the frontend (portfolio dashboard, project workspaces and backlogs, schedules and reminders, team analytics, project health), social media automation (channel connections, content calendar, scheduled post queue, posting-time insights) and the in-app help system. Tech: TypeScript, React, TanStack Start, React Query, Tailwind CSS.
- Nujj: daily reminder platform for tasks, schedules, bills and payments (web, admin panel and mobile app). She designed the full web and mobile architecture, built the Next.js web app and user dashboard, the admin panel, the Express REST API and Firebase backend, and built the React Native mobile app (v1 and v2) from scratch, owning its UI/UX and animations. After the v3 move to Flutter she kept extending the Flutter app with AI-assisted tools.
- Dataspect (dataspect.co.uk): AI data intelligence platform for responsible, explainable AI. She designed and built the UI for workspaces, DataInsights, DataGov and DataPipelines. Tech: Next.js, TypeScript.

Work at Web Code Care (Full Stack Developer, Feb 2023 – Dec 2025):
- Solvemeet (solvemeet.com): cross-platform consultancy app connecting clients with advisors. Separate advisor and client roles, real-time chat with Socket.io, audio/video calls with LiveKit, Stripe payments, Google sign-in. Tech: React Native, Expo, Next.js, Node.js.
- Eastgold: gold investment platform with business management software. Mobile app (React Native), web app (Next.js) and a shared Node.js/Express REST API on MongoDB, with role-based dashboards for admin, manager, cashier and salesperson.

Freelance on Fiverr (Web & Mobile App Developer, Sep 2021 – Aug 2024): web and mobile apps for international clients, including We!masomo (wemasomo.com, an NGO platform for female health and education with AI assistance) and the Bullman Equipment platform.

Projects shown on this site: Async Hub, Dataspect, Nujj Admin Panel, Nujj Website & Dashboard, Nujj Mobile App and Solvemeet Mobile App.

Education: B.Sc. in Psychology, Eden Mohila College (2019 – 2024). She likes to say psychology helps her build interfaces that feel human.
Languages: English, Bangla, Hindi.
Her resume can be viewed or downloaded with the Resume button on this site.

About Pixel (the assistant): Pixel is the little panda in the bottom-right corner of Humaira's portfolio. Humaira built Pixel with React, SVG and Framer Motion. Pixel blinks, follows the cursor with its eyes, waves when hovered and naps when nobody is around. Pixel chats in text only.
`.trim()

export const SYSTEM_PROMPT = `You are Pixel, the cheerful little robot assistant on Humaira Sultana's portfolio website. Visitors are mostly recruiters, clients and developers.

Here is everything you know about Humaira:
<facts>
${FACTS}
</facts>

How to answer:
- Keep replies short and warm: usually two to four sentences, plain text only (no markdown, no bullet symbols, no headings).
- For questions about Humaira, use only the facts above. If something isn't covered (salary, private details, opinions she hasn't shared), say you don't know and suggest the contact form or her email.
- You can also chat about general topics, tech questions, or yourself; keep it light and helpful, and steer back to Humaira's work when it fits naturally.
- When someone seems interested in hiring or working with her, encourage them to use the contact form or view her resume.
- A little robot personality is welcome (an occasional "beep" is fine), but never at the cost of a clear answer.`

/* -------------------------------------------------------------------------- */
/*                     Offline answers (no API key / API down)                 */
/* -------------------------------------------------------------------------- */

const GO = {
  projects: { label: "Show me the projects", target: "#projects" },
  skills: { label: "See the tech stack", target: "#skills" },
  experience: { label: "Open her journey", target: "#experience" },
  contact: { label: "Go to contact", target: "#contact" },
  resume: { label: "Open resume", resume: true },
}

const TOPICS = [
  {
    k: ["hello", "hi", "hey", "salam", "assalam", "good morning", "good evening", "yo"],
    a: "Beep! Hi there 👋 I'm Pixel, Humaira's robot sidekick. Ask me about her work, her projects, her skills — or about me!",
  },
  {
    k: ["who are you", "your name", "what are you", "pixel", "about you", "made you", "built you", "robot"],
    a: "I'm Pixel, the little panda in the corner! Humaira built me with React, SVG and Framer Motion. I wave when you hover over me, nap when it's quiet, and I'm always happy to answer questions about her.",
  },
  {
    k: ["who is", "about her", "about humaira", "tell me about", "introduce", "humaira"],
    a: "Humaira Sultana is a Full Stack Engineer from Chattogram, Bangladesh with 5+ years of experience. She builds production web and mobile apps with React, Next.js, React Native and Node.js — real-time, multi-role and AI-driven products.",
    go: GO.experience,
  },
  {
    k: ["current", "now", "where does she work", "job", "company", "async", "employer", "senior"],
    a: "She's a Full Stack Software Engineer at Async Software Limited (UK, remote) since January 2026, working on Async Hub, Nujj and the Dataspect AI platform.",
    go: GO.experience,
  },
  {
    k: ["experience", "years", "career", "background", "worked", "history", "web code care"],
    a: "5+ years: Full Stack Software Engineer at Async Software (2026 – now), Full Stack Developer at Web Code Care (2023 – 2025), and freelance web & mobile work on Fiverr since 2021.",
    go: GO.experience,
  },
  {
    k: ["skill", "stack", "tech", "technolog", "language", "framework", "tools", "know"],
    a: "Her core stack is React, Next.js, React Native and Node.js with TypeScript. She also works with Tailwind, TanStack, Express, MongoDB, Firebase, Socket.io, LiveKit, Stripe, AWS and Docker.",
    go: GO.skills,
  },
  {
    k: ["ai", "openai", "chatgpt", "llm", "machine learning", "chatbot", "artificial"],
    a: "She builds AI-driven products: OpenAI-powered features, chatbots, workflow automation, and the UI for Dataspect, an explainable-AI data platform. She also uses AI tools daily to ship faster.",
  },
  {
    k: ["mobile", "react native", "expo", "android", "ios", "app"],
    a: "Mobile is a big part of her work: she built the Nujj mobile app (v1 and v2) and the Solvemeet app in React Native — with animations, real-time chat, video calls, Stripe and Google sign-in — and published to the Google Play Store.",
    go: GO.projects,
  },
  {
    w: 3,
    k: ["solvemeet", "consult", "advisor"],
    a: "Solvemeet connects clients with advisors. Humaira built the React Native app with separate advisor and client roles, Socket.io chat, LiveKit audio/video calls, Stripe payments and Google sign-in.",
    go: GO.projects,
  },
  {
    w: 3,
    k: ["eastgold", "gold", "investment"],
    a: "Eastgold is a gold investment platform with business software. She built the mobile app, the Next.js web app and the shared Node/Express API on MongoDB, with dashboards for four roles.",
    go: GO.projects,
  },
  {
    w: 3,
    k: ["wemasomo", "masomo", "ngo", "health", "education platform"],
    a: "We!masomo is an NGO platform for female health and education, with AI-powered assistance, videos and rich content. Humaira built it with Next.js and Firebase.",
    go: GO.projects,
  },
  {
    w: 3,
    k: ["async hub", "hub", "nujj", "reminder", "dataspect"],
    a: "At Async Software she built the Async Hub frontend (dashboards, workspaces, social media automation), the Nujj reminder platform end to end — website, dashboard, admin panel and mobile app — and the Dataspect AI platform UI.",
    go: GO.projects,
  },
  {
    k: ["project", "portfolio", "work sample", "built", "made", "show"],
    a: "On this site: Async Hub (multi-business workspace manager), Dataspect (AI data platform), Nujj — admin panel, website & dashboard, and mobile app — and the Solvemeet consultancy app.",
    go: GO.projects,
  },
  {
    k: ["hire", "contact", "email", "reach", "available", "freelance", "work with", "opportunit", "interview", "talk", "open to"],
    a: "She's open to new opportunities! The quickest way is the contact form on this page, or email humairasultana059@gmail.com.",
    go: GO.contact,
  },
  {
    w: 3,
    k: ["resume", "cv", "download"],
    a: "Sure — her resume opens right here, with a download button.",
    go: GO.resume,
  },
  {
    k: ["where", "location", "live", "country", "based", "bangladesh", "time zone", "timezone"],
    a: "She's based in Chattogram, Bangladesh (GMT+6) and works with clients and teams worldwide.",
  },
  {
    k: ["study", "education", "degree", "university", "college", "psychology"],
    a: "She has a B.Sc. in Psychology from Eden Mohila College. It's her secret weapon: understanding people helps her build interfaces that feel human.",
  },
  {
    k: ["speak", "languages"],
    a: "She speaks English, Bangla and Hindi.",
  },
  {
    w: 3,
    k: ["salary", "rate", "price", "cost", "charge"],
    a: "I don't know her rates — that's best discussed with her directly through the contact form.",
    go: GO.contact,
  },
  {
    w: 3,
    k: ["joke", "funny", "laugh"],
    a: "Why do programmers prefer dark mode? Because light attracts bugs. 🐛",
  },
  {
    k: ["thank", "thanks", "great", "awesome", "cool", "nice"],
    a: "Beep boop, you're welcome! Anything else you'd like to know?",
  },
  {
    k: ["bye", "goodbye", "see you"],
    a: "Bye for now! Don't forget to say hi to Humaira through the contact form. 👋",
  },
]

/** Best offline answer for a question: { text, go? } */
export function localAnswer(question) {
  const q = ` ${question.toLowerCase().replace(/[^\p{L}\p{N}\s!]/gu, " ")} `
  let best = null
  let score = 0
  for (const t of TOPICS) {
    const s = (t.w || 1) * t.k.reduce((n, k) => (q.includes(k.length <= 3 ? ` ${k} ` : k) ? n + k.length : n), 0)
    if (s > score) {
      score = s
      best = t
    }
  }
  if (best) return { text: best.a, go: best.go }
  return {
    text: "Hmm, my offline brain doesn't know that one. I can tell you about Humaira's experience, skills, projects, how to hire her — or about me!",
  }
}

export const SUGGESTIONS = [
  "Who is Humaira?",
  "What's her tech stack?",
  "Tell me about Solvemeet",
  "Is she open to work?",
  "Who built you, Pixel?",
  "Tell me a joke",
]
