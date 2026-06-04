"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const skillGroups = [
  {
    category: "Frontend",
    icon: "◈",
    skills: [
      "React.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Next.js",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "React Hooks",
      "Context API",
      "Responsive UI",
    ],
  },
  {
    category: "Backend & DB",
    icon: "◉",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API Design",
      "JWT Auth",
      "Socket.io",
      "SQL",
      "CRUD APIs",
    ],
  },
  {
    category: "Tools & AI",
    icon: "◎",
    skills: [
      "Git & GitHub",
      "Postman",
      "OpenAI API",
      "AI/LLM Integration",
      "Prompt Engineering",
      "Web Performance",
      "VS Code",
    ],
  },
];

const coreStrengths = [
  { label: "Problem Solving", pct: 90 },
  { label: "API Integration", pct: 92 },
  { label: "Clean Code", pct: 88 },
  { label: "Team Collaboration", pct: 85 },
  { label: "UI Engineering", pct: 90 },
  { label: "Real-Time Systems", pct: 80 },
];

export default function Skills() {
  useScrollReveal();

  return (
    <section id="skills" className="py-28 bg-surface relative">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            04 / Skills
          </span>
          <span className="flex-1 h-px bg-border" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-text mb-14 reveal">
          Technical <span className="text-accent">Arsenal</span>
        </h2>

        {/* Skill groups */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className="reveal card-hover bg-card border border-border rounded-sm p-6"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-accent font-mono text-lg">{group.icon}</span>
                <h3 className="font-display font-semibold text-text">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Strengths */}
        <div className="reveal bg-card border border-border rounded-sm p-8">
          <h3 className="font-display text-xl font-bold text-text mb-8">
            Core Strengths
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {coreStrengths.map((s, i) => (
              <div key={s.label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-body text-dim">{s.label}</span>
                  <span className="text-xs font-mono text-accent">{s.pct}%</span>
                </div>
                <div className="h-1 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full reveal-bar"
                    style={{
                      width: `${s.pct}%`,
                      background: `linear-gradient(90deg, var(--accent), var(--accent2))`,
                      transitionDelay: `${i * 0.08}s`,
                      transition: "width 1s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
