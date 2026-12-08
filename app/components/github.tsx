import { GithubHeatmap } from "./github-heatmap";

export function Github() {
  return (
    <section
      id="github"
      className="max-w-6xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-subtle dark:border-dark-outline-subtle"
    >
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
              Open Source &amp; Code
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
              GitHub activity.
            </h2>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:opacity-80 transition-opacity duration-state-change"
          >
            <span>github.com/[username]</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              north_east
            </span>
          </a>
        </div>

        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              CONTRIBUTION GRAPH · CONNECT GITHUB API FOR LIVE DATA
            </span>
            <div className="flex items-center gap-gutter-xs font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline"></span>
              <span className="w-2.5 h-2.5 rounded-sm bg-light-primary-container dark:bg-dark-primary-container"></span>
              <span className="w-2.5 h-2.5 rounded-sm bg-electric-blue/60"></span>
              <span className="w-2.5 h-2.5 rounded-sm bg-electric-blue"></span>
              <span>More</span>
            </div>
          </div>

          <GithubHeatmap />

          <div className="pt-gutter-sm border-t border-light-outline-subtle dark:border-dark-outline-subtle flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Primary languages: TypeScript, Python, SQL, Shell
            </span>
            <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              [--] contributions in the last year
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline hover:border-electric-blue transition-colors duration-state-change flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">[repo-name-one]</span>
                <span className="material-symbols-outlined text-[16px] text-light-on-surface-muted dark:text-dark-on-surface-muted" aria-hidden="true">
                  north_east
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Full-stack starter or production web service repository placeholder.
              </p>
            </div>
            <div className="flex items-center gap-gutter-md font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-electric-blue"></span>
                TypeScript
              </span>
            </div>
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline hover:border-electric-blue transition-colors duration-state-change flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">[ml-experiments]</span>
                <span className="material-symbols-outlined text-[16px] text-light-on-surface-muted dark:text-dark-on-surface-muted" aria-hidden="true">
                  north_east
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Notebooks and reproducible Scikit-learn pipelines repository placeholder.
              </p>
            </div>
            <div className="flex items-center gap-gutter-md font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-electric-blue"></span>
                Python
              </span>
            </div>
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline hover:border-electric-blue transition-colors duration-state-change flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">[fastapi-core]</span>
                <span className="material-symbols-outlined text-[16px] text-light-on-surface-muted dark:text-dark-on-surface-muted" aria-hidden="true">
                  north_east
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Containerized REST API template with PostgreSQL &amp; Docker placeholder.
              </p>
            </div>
            <div className="flex items-center gap-gutter-md font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-electric-blue"></span>
                Python
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
