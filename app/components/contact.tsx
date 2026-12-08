import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-gutter-lg py-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
              Contact
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Have an interesting idea? Let&apos;s build something.
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
            Open to software engineering roles, full-stack collaborations, and conversations about machine learning systems.
          </p>
          <div className="flex flex-col gap-gutter-sm">
            <a
              href="mailto:hello@mg-portfolio.dev"
              className="inline-flex items-center gap-gutter-sm font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                mail
              </span>
              <span>hello@[yourdomain].com</span>
            </a>
            <div className="flex items-center gap-gutter-lg pt-gutter-xs">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
