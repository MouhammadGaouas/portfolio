export function Footer() {
  return (
    <footer className="border-t border-light-outline dark:border-dark-outline">
      <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <span className="w-8 h-8 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-center font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
            MG
          </span>
          <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Software Engineer · Full-Stack &amp; Machine Learning
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          <a href="#about" className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface">
            About
          </a>
          <a href="#projects" className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface">
            Projects
          </a>
          <a href="#skills" className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface">
            Skills
          </a>
          <a href="#blog" className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface">
            Blog
          </a>
          <a href="#contact" className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface">
            Contact
          </a>
        </div>

        <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
          © 2026 MG. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
