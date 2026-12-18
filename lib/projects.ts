export type Project = {
  name: string;
  slug: string;
  liveDemoUrl?: string;
  sourceUrl: string;
  imageSrc: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "Split Expenses",
    slug: "split-expenses",
    liveDemoUrl: "https://split-expenses-web.onrender.com",
    sourceUrl: "https://github.com/egrigolatto/SplitExpenses",
    imageSrc: "/images/split-expenses.png",
    tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker"],
  },
  {
    name: "AI Agent in Python",
    slug: "ai-agent-in-python",
    sourceUrl: "https://github.com/egrigolatto/AI-Agent-in-Python",
    imageSrc: "/images/ai-agent-in-python.png",
    tags: ["Python", "FastAPI", "Textual", "Ollama", "OpenRouter", "pytest"],
  },
  {
    name: "Activity Tracker",
    slug: "activity-tracker",
    liveDemoUrl: "https://activity-tracker-delta-sand.vercel.app",
    sourceUrl: "https://github.com/egrigolatto/Activity-Tracker",
    imageSrc: "/images/activity-tracker.png",
    tags: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Auth.js",
      "Tailwind CSS",
      "MCP",
    ],
  },
];
