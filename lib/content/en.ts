import type { Content } from "./index";

export const en: Content = {
  meta: {
    title: "Emanuel Grigolatto | Full Stack Developer",
    description:
      "Personal portfolio of Emanuel Grigolatto — Full Stack Developer.",
  },
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    skip: "Skip to content",
    menuLabel: "Main navigation",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    languageLabel: "Language",
  },
  hero: {
    role: "Web Developer | Backend & Full Stack",
    intro:
      "I build web applications and digital solutions for professionals and businesses.",
    tags: ["Web development", "Backend", "Digital solutions"],
    cta: "Get in touch",
    cv: "CV",
  },
  about: {
    label: "About",
    statement:
      "Application Design and Development Technician with a backend focus, dedicated to designing and building applications and digital solutions that solve real problems.",
    body: [
      "I am especially interested in systems development, data management, API design, and building maintainable and scalable solutions.",
      "I seek to understand each project's needs, analyze alternatives, and turn ideas into practical solutions, supporting the process from planning through implementation.",
    ],
    linkedin: "Connect with me",
  },
  projects: {
    label: "Projects",
    live: "Live demo",
    source: "Source",
    items: {
      "split-expenses": {
        description:
          "Split shared expenses among a group with automatic balance calculation, minimizing the number of transfers needed to settle up.",
        alt: "Split Expenses summary for the “Viaje a la costa” meeting: per-participant balances and the minimum set of transfers that settle the group.",
      },
      "ai-agent-in-python": {
        description:
          "AI agent that works on real files: reads, writes, and runs Python inside a sandbox, with human confirmation for every destructive action and multi-provider support (OpenRouter, local Ollama, and any OpenAI-compatible API). Four interfaces —CLI, REPL, TUI, and Web.",
        alt: "The agent's web interface showing a human-in-the-loop confirmation card for the write_file tool, with live tool activity and token usage.",
      },
      "activity-tracker": {
        description:
          "Web app to track personal activities: surfaces what has gone untouched the longest, keeps context from each session, and measures real focus time with Pomodoro and custom timers that survive browser interruptions. Includes Google sign-in, history, remote MCP access with personal tokens, and Vercel/PostgreSQL deployment.",
        alt: "Activity Tracker dashboard in dark mode with activity cards sorted by inactivity, risk indicators, and total time invested.",
      },
    },
  },
  toolkit: {
    label: "Technical Toolkit",
  },
  contact: {
    label: "Contact",
    invitation: "Interested in working together? Drop a message.",
    name: "Name",
    email: "Email",
    message: "Message",
    submit: "Submit",
    sending: "Sending…",
    sent: "Thanks for reaching out! I'll reply by email shortly.",
    errors: {
      name: "Please enter a name between 2 and 80 characters.",
      email: "Please enter a valid email address.",
      message: "Your message must be between 10 and 4000 characters.",
      form: "Something went wrong while sending. Please try again in a few minutes.",
    },
    github: "GitHub",
    cv: "My CV",
  },
  footer: {
    rights: "All rights reserved.",
    github: "GitHub",
  },
};
