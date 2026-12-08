import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-light-outline dark:border-dark-outline bg-light-background/85 dark:bg-dark-background/85 backdrop-blur-md transition-colors duration-theme-switch">
      <div className="max-w-6xl mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-lg">
        <Link href="#home" className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded">
          <span className="w-8 h-8 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-center font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface group-hover:border-electric-blue transition-colors duration-state-change">
            MG
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          <Link href="#home" className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change">
            Home
          </Link>
          <Link href="#about" className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
            About
          </Link>
          <Link href="#projects" className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
            Projects
          </Link>
          <Link href="#skills" className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
            Skills
          </Link>
          <Link href="#blog" className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
            Blog
          </Link>
          <Link href="#contact" className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
