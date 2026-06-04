export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-sm font-bold">
          <span className="text-accent">V</span>
          <span className="text-text">ishnu</span>
          <span className="text-dim font-mono text-xs ml-1">.dev</span>
        </div>

        <p className="text-xs font-mono text-muted text-center">
          Designed & built by{" "}
          <span className="text-accent">Vishnu Vardhanan J</span> · {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-4">
          <a
            href="mailto:vishnujegadhesh2615@gmail.com"
            className="text-muted hover:text-accent transition-colors"
            aria-label="Email"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
          <a
            href="tel:+919047085998"
            className="text-muted hover:text-accent transition-colors"
            aria-label="Phone"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
