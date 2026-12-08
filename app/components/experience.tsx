export function Experience() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-subtle dark:border-dark-outline-subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
              Background
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
              Experience &amp; Education.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-lg border-l border-light-outline dark:border-dark-outline pl-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs text-light-primary dark:text-dark-primary tabular-nums">
                [Start Date — Present] · EXPERIENCE
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                [Software Engineer / Full-Stack Developer — Company Placeholder]
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                Placeholder for professional experience: summarize core engineering responsibilities, architecture contributions, and systems shipped.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                [Year — Year] · EDUCATION
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                [B.S. in Software Engineering / Computer Science — University Placeholder]
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                Coursework in Data Structures, Algorithms, Database Systems, Operating Systems, and Machine Learning Fundamentals.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                [Year] · ACADEMIC PROJECT
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                [Capstone / Research Project Placeholder]
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                Placeholder for a notable academic systems or machine learning project completed during your degree.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
              Credentials
            </span>
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Certifications.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <a
              href="#experience"
              className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline hover:border-electric-blue transition-colors duration-state-change flex items-start justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  [Certification Title Placeholder]
                </h3>
                <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  [Issuing Organization] · <span className="tabular-nums">[Issue Date]</span>
                </span>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0" aria-hidden="true">
                north_east
              </span>
            </a>

            <a
              href="#experience"
              className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline hover:border-electric-blue transition-colors duration-state-change flex items-start justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  [Machine Learning Specialization Placeholder]
                </h3>
                <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  [Issuing Organization] · <span className="tabular-nums">[Issue Date]</span>
                </span>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0" aria-hidden="true">
                north_east
              </span>
            </a>

            <a
              href="#experience"
              className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline hover:border-electric-blue transition-colors duration-state-change flex items-start justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  [Cloud / Backend Certification Placeholder]
                </h3>
                <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  [Issuing Organization] · <span className="tabular-nums">[Issue Date]</span>
                </span>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0" aria-hidden="true">
                north_east
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
