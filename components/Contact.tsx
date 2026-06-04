"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(0,212,170,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            05 / Contact
          </span>
          <span className="flex-1 h-px bg-border" />
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-text mb-5 reveal">
            Let&apos;s <span className="text-accent">Build</span> Together
          </h2>
          <p className="text-dim text-lg leading-relaxed mb-12 reveal">
            I&apos;m currently open to new opportunities — whether it&apos;s a
            full-time role, freelance project, or a cool idea. My inbox is
            always open.
          </p>

          {/* Contact cards */}
          <div className="grid sm:grid-cols-3 gap-4 mb-12 reveal">
            {[
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                label: "Email",
                value: "vishnujegadhesh2615@gmail.com",
                href: "mailto:vishnujegadhesh2615@gmail.com",
                short: "Gmail",
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                ),
                label: "Phone",
                value: "+91 9047085998",
                href: "tel:+919047085998",
                short: "Call Me",
              },
              {
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                label: "Location",
                value: "Coimbatore, Tamil Nadu",
                href: "#",
                short: "India",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group bg-card border border-border rounded-sm p-5 text-center hover:border-accent/30 transition-all duration-200 block"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-accent/10 text-accent mb-3 group-hover:bg-accent/20 transition-colors">
                  {item.icon}
                </div>
                <div className="text-xs font-mono text-muted mb-1">{item.label}</div>
                <div className="text-sm text-text font-medium truncate">{item.short}</div>
              </a>
            ))}
          </div>

          {/* CTA button */}
          <a
            href="mailto:vishnujegadhesh2615@gmail.com"
            className="reveal inline-flex items-center gap-3 px-8 py-4 bg-accent text-bg font-display font-bold text-base rounded-sm hover:bg-accent/90 transition-all duration-200 group"
          >
            Say Hello
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
