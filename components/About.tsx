"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            01 / About
          </span>
          <span className="flex-1 h-px bg-border" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div className="reveal">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text mb-6 leading-tight">
              Crafting Digital{" "}
              <span className="text-accent">Experiences</span>
            </h2>
            <p className="text-dim leading-relaxed mb-5">
              I&apos;m a results-driven MERN Stack Developer passionate about
              building scalable, production-grade web applications. With hands-on
              experience across e-commerce platforms, real-time systems, and
              AI-integrated features — I bring both technical depth and
              product-thinking to every build.
            </p>
            <p className="text-dim leading-relaxed mb-8">
              I love clean code, performance optimization, and leveraging AI to
              deliver superior user experiences. Currently working at{" "}
              <span className="text-accent font-medium">GENIUS</span> as a
              Frontend Developer, building production-grade checkout systems used
              by real customers.
            </p>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Experience", value: "1.5 Years" },
                { label: "Location", value: "Coimbatore, TN" },
                { label: "Focus", value: "MERN Stack" },
                { label: "Education", value: "BSc CS" },
              ].map((f) => (
                <div
                  key={f.label}
                  className="bg-card border border-border rounded-sm p-4"
                >
                  <div className="text-xs font-mono text-muted mb-1">
                    {f.label}
                  </div>
                  <div className="text-sm font-display font-semibold text-text">
                    {f.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual card */}
          <div className="reveal">
            <div className="relative">
              {/* Terminal-style about card */}
              <div className="bg-card border border-border rounded-sm overflow-hidden glow-accent">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-3 text-xs font-mono text-muted">
                    vishnu.json
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 font-mono text-sm space-y-1">
                  <div className="text-dim">{"{"}</div>
                  <div className="pl-4">
                    <span className="text-accent2">&quot;name&quot;</span>
                    <span className="text-dim">: </span>
                    <span className="text-accent">
                      &quot;Vishnu Vardhanan J&quot;
                    </span>
                    <span className="text-dim">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-accent2">&quot;role&quot;</span>
                    <span className="text-dim">: </span>
                    <span className="text-accent">
                      &quot;MERN Stack Developer&quot;
                    </span>
                    <span className="text-dim">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-accent2">&quot;stack&quot;</span>
                    <span className="text-dim">: [</span>
                  </div>
                  {["React", "Node.js", "MongoDB", "Express"].map((s, i, arr) => (
                    <div key={s} className="pl-8">
                      <span className="text-text">&quot;{s}&quot;</span>
                      {i < arr.length - 1 && (
                        <span className="text-dim">,</span>
                      )}
                    </div>
                  ))}
                  <div className="pl-4">
                    <span className="text-dim">],</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-accent2">
                      &quot;specialties&quot;
                    </span>
                    <span className="text-dim">: [</span>
                  </div>
                  {[
                    "E-Commerce",
                    "Real-Time Apps",
                    "AI Integration",
                  ].map((s, i, arr) => (
                    <div key={s} className="pl-8">
                      <span className="text-text">&quot;{s}&quot;</span>
                      {i < arr.length - 1 && (
                        <span className="text-dim">,</span>
                      )}
                    </div>
                  ))}
                  <div className="pl-4">
                    <span className="text-dim">],</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-accent2">
                      &quot;available&quot;
                    </span>
                    <span className="text-dim">: </span>
                    <span className="text-green-400">true</span>
                  </div>
                  <div className="text-dim">
                    {"}"}{" "}
                    <span className="cursor-blink text-accent">█</span>
                  </div>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute -bottom-3 -right-3 w-24 h-24 border-r-2 border-b-2 border-accent/20 rounded-br-sm pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
