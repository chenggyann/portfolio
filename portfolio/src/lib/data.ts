export const profile = {
  name: "Luke Lee",
  fullName: "Cheng Yan Lee",
  email: "chengyan911@gmail.com",
  github: "https://github.com/chenggyann",
  linkedin: "https://www.linkedin.com/in/leechengyan/",
};

type StudySection = { heading: string; text: string };
type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  contribution: string;
  stack: string[];
  visual: "charging" | "mosaic" | "dca" | "kanban";
  sections: StudySection[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "ev-charging-testbed",
    title: "EV Charging Testbed",
    context: "Industry capstone · Monash University",
    summary: "A Raspberry Pi testbed for simulating EV charging and collecting reproducible evidence about cryptography.",
    contribution: "OCPP simulation, fleet automation and evidence validation",
    stack: ["Python", "Ansible", "OCPP 2.0.1", "CycloneDX"],
    visual: "charging",
    sections: [
      { heading: "The problem", text: "Our six-person team needed a repeatable way to run a charging scenario and collect comparable evidence across a small fleet of Raspberry Pis." },
      { heading: "What I built", text: "I implemented a Python OCPP 2.0.1 central system and charge-point clients, with configuration-driven roles and orchestration over SSH. I wrote Ansible playbooks to configure the fleet and collect discovery output." },
      { heading: "How I checked it", text: "I added Python tests for configuration and charger behaviour, alongside source revision checks, SHA-256 evidence manifests and CycloneDX validation to make captured results easier to trace." },
      { heading: "Engineering decision", text: "We distributed OS discovery across the seven-Pi fleet and ran the source-code scanner on a designated node against the shared source revision. This kept the scanning scope explicit and made it easier to compare repeat runs." },
    ],
  },
  {
    slug: "mosaic",
    title: "MOSAIC",
    context: "Student team · Tech Lead & Developer",
    summary: "Mobile and web experiences that help people explore how online misinformation spreads.",
    contribution: "Flutter and Next.js features, privacy improvements and tests",
    stack: ["Flutter", "Firebase", "Next.js", "Jest"],
    visual: "mosaic",
    sections: [
      { heading: "The products", text: "Disinformer is a Flutter and Firebase game. CTRL + ALT + PREBUNK is a separate web experience built with React, Next.js and TypeScript. I contributed to both as part of the Monash student team." },
      { heading: "What I built", text: "On Disinformer I worked on Firestore-backed society selection, data migration and timer fixes. I removed unnecessary email collection from registration and updated related interfaces and tests." },
      { heading: "Web and release work", text: "On PREBUNK I contributed chat navigation, answer sharing and results features, with tests in Jest and React Testing Library. As a student-team Tech Lead I also reviewed code, helped allocate tasks and coordinated release decisions." },
    ],
  },
  {
    slug: "dca-backtester",
    title: "DCA Backtester",
    context: "Personal project · Data visualisation",
    summary: "A crypto backtester comparing regular contributions with a lump sum on the same historical price series.",
    contribution: "Simulation logic, price API integration and interactive charts",
    stack: ["Next.js", "TypeScript", "CoinGecko API"],
    visual: "dca",
    sections: [
      { heading: "The question", text: "How would the same total contribution have behaved when invested weekly or monthly versus all at once? The app plots both strategies side by side and shows how much was invested over time." },
      { heading: "How it works", text: "A Next.js route handler fetches historical prices from CoinGecko. The calculation is separate from the API and UI. It schedules buys and uses the first available observation on or after each scheduled date." },
      { heading: "What the comparison assumes", text: "The lump-sum baseline uses the same total as the recurring contributions and buys at the first observed price. The model excludes fees and slippage. Results are for exploring historical scenarios." },
    ],
  },
  {
    slug: "kanbancrew",
    title: "KanbanCrew",
    context: "University team project · Software QA",
    summary: "A Scrum collaboration tool that connects product backlogs, sprint planning and progress tracking.",
    contribution: "Test planning, defect reporting and fix verification",
    stack: ["Next.js", "Firebase", "TypeScript"],
    visual: "kanban",
    sections: [
      { heading: "The product", text: "KanbanCrew is a shared workspace for organising user stories, maintaining a product backlog and tracking sprint progress. I worked in a six-person Scrum team." },
      { heading: "My QA contribution", text: "I prepared test plans around user workflows, documented reproducible defects and checked fixes. I also took part in Scrum activities and release preparation." },
      { heading: "What I learned", text: "A useful defect report makes it easy for someone else to reproduce the issue, understand its impact and verify the fix. Keeping that feedback loop short helped testing fit into sprint work." },
    ],
    links: [{ label: "Team repository", href: "https://github.com/SilverMarcs/KanbanCrew" }],
  },
];

export const capabilities = [
  { title: "Application development", tools: "TypeScript, React, Next.js, Flutter and Firebase" },
  { title: "Automation and integration", tools: "Python, Ansible, REST APIs, Docker and Kubernetes coursework" },
  { title: "Software quality", tools: "Test planning, Jest, React Testing Library and fix verification" },
];
