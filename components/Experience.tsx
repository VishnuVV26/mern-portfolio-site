"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const experiences = [
  {
    company: "GENIUS",
    role: "Frontend Developer",
    period: "Nov 2025 – Present",
    type: "Full-time",
    stack: ["React.js", "Node.js", "Tailwind CSS", "REST API"],
    highlights: [
      "Engineered coupon/discount logic with error handling, conditional UI rendering & dynamic total recalculation — reducing checkout drop-off.",
      "Built dynamic Order Summary page rendering live discounts, taxes, shipping charges & final payable amount from API data.",
      "Developed pixel-perfect Order Confirmation & Thank You page with dynamic values and personalized user details.",
      "Implemented Order Confirmation Email Template UI with structured layout and dynamic data mapping.",
      "Implemented Thank You / Order Confirmation page UI with dynamic order values and user details.",
      "Implemented discount and coupon apply logic including error handling, conditional UI rendering, and dynamic total calculation."
    ],
    color: "accent",
  },
  {
    company: "AMERICAN GOLF",
    role: "Frontend Developer",
    period: "Mar 2025 – Nov 2025",
    type: "Full-time",
    stack: ["React.js", "Tailwind CSS", "REST API"],
    highlights: [
      "Implemented a dynamic breadcrumb system to update navigation based on selected categories and product hierarchy.",
      "Integrated REST APIs for product listing, details, cart & checkout for seamless data-driven pages.",
      "Architected dynamic breadcrumb navigation auto-updating based on category and product hierarchy.",
      "Resolved critical PLP filter bugs and shipped production features in Agile sprints.",
"Fixed PLP (Product Listing Page) filter issues and improved filtering logic for better user experience and accuracy.",
"Fixed UI issues, improved layout consistency, and enhanced user experience."
    ],
    color: "accent2",
  },
  {
    company: "RAIN COMPUTING TECHNOLOGIES",
    role: "MERN Stack Developer",
    period: "Dec-2024 – March 2025",
    type: "Full-time",
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
    highlights: [
      "Architected full-stack real-time chat app with Socket.io for instant bidirectional communication.",
      "Implemented JWT-based auth, role-based access control & RESTful APIs for users & message history.",
      "Integrated OpenAI API for AI-powered smart reply suggestions, boosting user engagement.",
      "Built responsive one-on-one & group chat UI with real-time delivery, read receipts & online indicators.",
    ],
    color: "accent",
  },
];

export default function Experience() {
  useScrollReveal();

  return (
    <section id="experience" className="py-28 bg-surface relative">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            02 / Experience
          </span>
          <span className="flex-1 h-px bg-border" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-text mb-12 reveal">
          Where I&apos;ve <span className="text-accent">Worked</span>
        </h2>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className="reveal card-hover bg-card border border-border rounded-sm overflow-hidden gradient-border"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded border ${
                          exp.color === "accent"
                            ? "text-accent border-accent/30 bg-accent/5"
                            : "text-accent2 border-accent2/30 bg-accent2/5"
                        }`}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-text">
                      {exp.role}{" "}
                      <span
                        className={
                          exp.color === "accent" ? "text-accent" : "text-accent2"
                        }
                      >
                        @ {exp.company}
                      </span>
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-muted whitespace-nowrap">
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    {exp.period}
                  </div>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {exp.stack.map((s) => (
                    <span key={s} className="skill-tag">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-dim">
                      <span
                        className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${
                          exp.color === "accent" ? "bg-accent" : "bg-accent2"
                        }`}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
