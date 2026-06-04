"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
    }[] = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 170, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 170, ${0.04 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.7 }}
      />

      {/* Radial glow blob */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,170,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 text-xs font-mono text-accent border border-accent/20 bg-accent/5 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-4 animate-fade-up"
          style={{ animationDelay: "0.1s", animationFillMode: "both" }}
        >
          <span className="block text-text">Vishnu</span>
          <span className="block text-accent glow-text">Vardhanan J</span>
        </h1>

        {/* Role */}
        <div
          className="flex items-center justify-center gap-3 mb-6 animate-fade-up"
          style={{ animationDelay: "0.25s", animationFillMode: "both" }}
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent/50" />
          <p className="font-mono text-sm md:text-base text-accent/80 tracking-widest uppercase">
            MERN Stack Developer
          </p>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-accent/50" />
        </div>

        {/* Descriptor */}
        <p
          className="font-body text-dim text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-6 animate-fade-up"
          style={{ animationDelay: "0.4s", animationFillMode: "both" }}
        >
          Building scalable e-commerce platforms, real-time systems &amp;
          AI-integrated features with{" "}
          <span className="text-text">1.5 years of experience</span>.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up"
          style={{ animationDelay: "0.55s", animationFillMode: "both" }}
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-7 py-3 bg-accent text-bg font-display font-semibold text-sm rounded-sm hover:bg-accent/90 transition-all duration-200 overflow-hidden"
          >
            <span className="relative z-10">View Projects</span>
            <svg
              className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform"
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

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 border border-border text-dim font-display font-medium text-sm rounded-sm hover:border-accent hover:text-accent transition-all duration-200"
          >
            Get In Touch
          </a>
        </div>

        {/* Tech stack pills */}
        <div
          className="flex flex-wrap justify-center gap-2 mt-6 animate-fade-up"
          style={{ animationDelay: "0.7s", animationFillMode: "both" }}
        >
          {["React.js", "Node.js", "MongoDB", "TypeScript", "Socket.io", "OpenAI API"].map(
            (tech) => (
              <span key={tech} className="skill-tag">
                {tech}
              </span>
            )
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-xs font-mono text-muted">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent/40 to-transparent" />
      </div>
    </section>
  );
}
