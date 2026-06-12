// =====================================================================
// EDIT YOUR PERSONAL INFO HERE — everything on the site reads from this.
// Anything marked TODO is a placeholder you should replace.
// =====================================================================

export const profile = {
  name: "Luke",
  fullName: "Lee Cheng Yan",
  // Roles that cycle in the hero typing animation:
  roles: ["full-stack developer", "problem solver", "CS student", "builder"],
  tagline:
    "I build modern, useful web applications end to end — from clean UIs to the APIs behind them.",
  location: "Melbourne, Australia", // TODO: confirm
  email: "lukeinaround67@gmail.com",
  socials: {
    github: "https://github.com/chenggyann",
    linkedin: "https://www.linkedin.com/in/your-handle", // TODO: replace with your LinkedIn
  },
  // A short About paragraph. Make it yours.
  about:
    "I'm a Computer Science student and full-stack developer who enjoys turning ideas into polished, working products. I work primarily with TypeScript, React and Next.js, and I care about clean code, good UX, and shipping things that people actually use. I'm currently looking for opportunities to grow as a software engineer.",
};

export type Skill = { name: string; category: string };

export const skills: Skill[] = [
  // Languages
  { name: "TypeScript", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "HTML & CSS", category: "Languages" },
  { name: "SQL", category: "Languages" },
  // Frontend
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  // Backend & Data
  { name: "Node.js", category: "Backend & Data" },
  { name: "Firebase", category: "Backend & Data" },
  { name: "REST APIs", category: "Backend & Data" },
  // Tools
  { name: "Git & GitHub", category: "Tools" },
  { name: "Vercel", category: "Tools" },
  { name: "Figma", category: "Tools" },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  site?: string;
  comingSoon?: boolean;
};

export const projects: Project[] = [
  {
    title: "KanbanCrew",
    description:
      "A project-management tool for teams to collaborate and manage tasks following an Agile Scrum workflow — product and sprint backlogs, user stories, sprints, and burndown charts.",
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "Firebase", "Chart.js"],
    // TODO: confirm these point at YOUR repo / the canonical team repo and live site
    github: "https://github.com/SilverMarcs/KanbanCrew",
    site: "https://kanban-crew.vercel.app/",
  },
  {
    // Placeholder slot — replace once you build your first new project.
    title: "DCA Backtester",
    description:
      "A tool to backtest dollar-cost-averaging strategies on stocks and crypto, charting returns vs. lump-sum investing using historical price data.",
    tags: ["Next.js", "TypeScript", "Chart.js", "REST API"],
    comingSoon: true,
  },
  {
    title: "Project Three",
    description:
      "Your next build goes here. Replace this card with a real project — see the ideas list your assistant gave you.",
    tags: ["Coming soon"],
    comingSoon: true,
  },
];
