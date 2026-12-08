export function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-subtle dark:border-dark-outline-subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
            About
          </span>
          <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
            A little about me.
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
              I&apos;m a software engineer focused on building reliable, maintainable web applications—from clean TypeScript interfaces to structured backend services and relational data models.
            </p>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              My background spans full-stack product engineering with a particular interest in backend architecture, API design, and system scalability. Alongside web engineering, I actively study Machine Learning fundamentals, data processing with Python, and practical ways to integrate intelligent models into everyday software.
            </p>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              I enjoy breaking down complex problems into clear, testable abstractions and learning through hands-on experimentation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
            <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                PRIMARY FOCUS
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Full-Stack &amp; Backend
              </span>
            </div>
            <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                EXPLORING
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                ML &amp; AI Systems
              </span>
            </div>
            <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                LOCATION
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                [City, Country]
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
