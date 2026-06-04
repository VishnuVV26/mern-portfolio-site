"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    title: "Real-Time AI Chat Application",
    year: "2025",
    description:
      "Full-stack messaging platform with AI-powered smart reply suggestions, group chat, JWT auth & live presence indicators. Built with Socket.io for instant bidirectional communication.",
    stack: ["MERN", "Socket.io", "OpenAI API", "JWT"],
    highlights: [
      "AI smart reply suggestions via OpenAI API",
      "Real-time delivery & read receipts",
      "Role-based access control",
      "Group & one-on-one chat UI",
    ],
    accent: "#00d4aa",
    icon: "💬",
    featured: true,
  },
  {
    title: "Golf E-Commerce Platform",
    year: "2025",
    description:
      "Responsive storefront for American Golf with dynamic breadcrumbs, advanced PLP filtering & full cart/checkout API integration. Pixel-perfect across all devices.",
    stack: ["React.js", "Tailwind CSS", "REST API", "Dynamic Routing"],
    highlights: [
      "4+ responsive UI pages",
      "Dynamic breadcrumb navigation",
      "Advanced PLP filter system",
      "Full cart & checkout flow",
    ],
    accent: "#0ea5e9",
    icon: "⛳",
    featured: true,
  },
  {
    title: "GENIUS E-Commerce Checkout System",
    year: "2025",
    description:
      "End-to-end checkout system with coupon engine, dynamic order summary, confirmation flow & branded email template. Optimized to reduce cart drop-off.",
    stack: ["React.js", "Node.js", "Tailwind CSS", "REST API"],
    highlights: [
      "Coupon/discount engine",
      "Live price recalculation",
      "Confirmation email template",
      "Reduced checkout drop-off",
    ],
    accent: "#00d4aa",
    icon: "🛒",
    featured: false,
  },
];

export default function Projects() {
  useScrollReveal();

  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            03 / Projects
          </span>
          <span className="flex-1 h-px bg-border" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-text mb-12 reveal">
          Things I&apos;ve <span className="text-accent">Built</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`reveal card-hover bg-card border border-border rounded-sm overflow-hidden relative group ${
                project.featured ? "" : ""
              }`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Top accent line */}
              <div
                className="h-0.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${project.accent}, transparent)`,
                }}
              />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{project.icon}</div>
                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded"
                        style={{
                          color: project.accent,
                          background: `${project.accent}12`,
                          border: `1px solid ${project.accent}30`,
                        }}
                      >
                        Featured
                      </span>
                    )}
                    <span className="text-xs font-mono text-muted">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="font-display text-lg font-bold mb-3 transition-colors"
                  style={{ color: "var(--text)" }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-dim text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs text-dim"
                    >
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: project.accent }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs font-mono px-2 py-0.5 rounded"
                      style={{
                        color: `${project.accent}cc`,
                        background: `${project.accent}08`,
                        border: `1px solid ${project.accent}20`,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
