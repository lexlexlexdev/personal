export const profile = {
  name: "Kim Alex",
  role: "Senior Frontend Developer",
  location: "South Korea · Hybrid / Remote",
  email: "lexlexlexdev@gmail.com",
  phone: "+82 10 5819 6236",
  linkedin: "https://linkedin.com/in/lexlexlex",
  summary: "Build. Optimize. Ship.",
};

export const metrics = [
  { value: "Builder", label: "From idea to release" },
  { value: "Optimizer", label: "Find the bottleneck" },
  { value: "Translator", label: "Design ↔ engineering" },
  { value: "Owner", label: "Care after deploy" },
];

export const skills = [
  { group: "Core", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  { group: "State / Data", items: ["Redux", "Zustand", "GraphQL", "REST APIs", "WebSocket"] },
  { group: "Testing", items: ["React Testing Library", "Playwright", "Jest", "Vitest", "Storybook"] },
  { group: "Delivery", items: ["Docker", "CI/CD", "GitHub Actions", "AWS", "Prometheus", "Grafana"] },
];

export const experience = [
  {
    company: "Schoice Habsida",
    role: "Senior Frontend Developer",
    period: "04.2024 — Present",
    startDate: "2024-04-01T00:00:00+09:00",
    endDate: null,
    mode: "South Korea",
    points: [
      "Led frontend architecture across 5 product domains: EdTech, food delivery, car export, CRM, and internal platforms.",
      "Scaled Korean Simple to ~10K monthly users, 500 RPS peak traffic, and 80 simultaneous live lessons.",
      "Reduced CI/CD build and local typecheck time from 70–80 seconds to under 20 seconds.",
      "Migrated video lessons from Janus to LiveKit, raising successful lesson rate from ~74% to 95–96%.",
      "Reduced server tier requirements by ~50% through WebSocket payload and synchronization optimization.",
      "Improved heavy Next.js catalog LCP from ~400 ms to 120–150 ms.",
    ],
  },
  {
    company: "PromptTown",
    role: "Senior Frontend Developer",
    period: "04.2023 — 03.2024",
    startDate: "2023-04-01T00:00:00+09:00",
    endDate: "2024-03-31T23:59:59+09:00",
    mode: "South Korea",
    points: [
      "Shipped customer-facing React, TypeScript, and Next.js features for a 50K+ MAU platform.",
      "Standardized loading, error, cache, and retry states across REST integrations.",
      "Reduced duplicate data fetching with cache-first retrieval patterns and reusable frontend abstractions.",
    ],
  },
  {
    company: "LevelKitchen",
    role: "Frontend Developer",
    period: "06.2021 — 03.2023",
    startDate: "2021-06-01T00:00:00+03:00",
    endDate: "2023-03-31T23:59:59+03:00",
    mode: "Russia",
    points: [
      "Built React monitoring dashboards for QA, delivery, and support teams across PostgreSQL and MongoDB data.",
      "Built Slack-based API error alerting, reducing incident detection time by ~25%.",
      "Delivered campaign, menu, FAQ, and customer content pages with React, Tailwind CSS, and JavaScript.",
    ],
  },
];
