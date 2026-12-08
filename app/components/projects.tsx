'use client';

import { useState, useCallback } from "react";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "fullstack", label: "Full-Stack" },
  { value: "backend", label: "Backend" },
  { value: "ml", label: "Machine Learning" },
];

type ProjectCardProps = {
  category: string;
  children: React.ReactNode;
  className?: string;
};

function ProjectCard({ category, children, className }: ProjectCardProps) {
  return (
    <article
      data-category={category}
      data-component-id="card-action"
      data-component-type="card"
      data-component-variant="action"
      className={`rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden hover:border-electric-blue transition-colors duration-state-change ${className ?? ""}`}
    >
      {children}
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("all");

  const isActive = (value: string) => filter === value;

  const buttonClass = (value: string) => {
    const active = isActive(value);
    return `project-filter px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change ${active
      ? "bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-electric-blue"
      : "bg-light-surface dark:bg-dark-surface text-light-on-surface-muted dark:text-dark-on-surface-muted border border-light-outline dark:border-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface"
    }`;
  };

  const handleClick = useCallback((value: string) => {
    setFilter(value);
  }, []);

  const hidden = (category: string) => filter !== "all" && category !== filter;

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-subtle dark:border-dark-outline-subtle"
    >
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
              Engineering
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
              Selected work.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                data-filter={f.value}
                aria-pressed={isActive(f.value)}
                onClick={() => handleClick(f.value)}
                className={buttonClass(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          {/* Featured Project 1 (Full-stack) */}
          <ProjectCard category="fullstack" className={hidden("fullstack") ? "hidden" : "lg:col-span-2 grid grid-cols-1 lg:grid-cols-12"}>
            <div className="lg:col-span-6 bg-dark-surface border-b lg:border-b-0 lg:border-r border-light-outline dark:border-dark-outline">
              <img src="/images/featured-fullstack.png" alt="" />
            </div>
            <div className="lg:col-span-6 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-xs text-light-primary dark:text-dark-primary">
                    FULL-STACK ARCHITECTURE · PLACEHOLDER
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    [Featured Full-Stack Project Title]
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                  Replace with your flagship full-stack application: describe the problem, system architecture, database schema, and how the frontend and API communicate.
                </p>
                <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Next.js
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    TypeScript
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    PostgreSQL
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Prisma ORM
                  </span>
                </div>
              </div>
              <footer className="pt-gutter-md border-t border-light-outline-subtle dark:border-dark-outline-subtle flex items-center gap-gutter-lg">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  <span>GitHub Repository</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    north_east
                  </span>
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:opacity-80 transition-opacity duration-state-change"
                >
                  <span>Live Demo</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    north_east
                  </span>
                </a>
              </footer>
            </div>
          </ProjectCard>

          {/* Project 2 (Machine Learning) */}
          <ProjectCard category="ml" className={hidden("ml") ? "hidden" : ""}>
            <div>
              <div className="bg-dark-surface border-b border-light-outline dark:border-dark-outline">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrDB8ge6dP2lsnRnvRCouwyDFmVVoCu-mGWUJDSvxg17W7eVDBsws7pB5eEdDelC5L5bDbfVPcQA2MjRjBgqMPNNMX-JSKTuDUpIL2aBIk00NoBm_6jDoah9vWKdY1WiVHwk4PMmH2jwqMB-RGeegqazHw-RUuh9DJ-7ZAAavT3trYY5walIvgOP6RaSwypAD5oaiem2zuGSx43mE_alUNArNBIl-9-Hxbgfp98OQwli5i9v74ir9QIVxYjk_g"
                  alt="Data clustering visualization preview for Machine Learning Project Placeholder"
                  className="w-full h-52 object-cover"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-xs text-light-primary dark:text-dark-primary">
                    MACHINE LEARNING · PLACEHOLDER
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    [ML Model &amp; Data Pipeline Title]
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                  Describe your machine learning project: dataset preparation, feature engineering, model evaluation, and inference API integration.
                </p>
                <div className="flex flex-wrap gap-gutter-xs">
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Python
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Scikit-learn
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Pandas
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    FastAPI
                  </span>
                </div>
              </div>
            </div>
            <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-subtle dark:border-dark-outline-subtle flex items-center justify-between gap-gutter-md">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  north_east
                </span>
              </a>
              <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Demo optional
              </span>
            </footer>
          </ProjectCard>

          {/* Project 3 (Backend) */}
          <ProjectCard category="backend" className={hidden("backend") ? "hidden" : ""}>
            <div>
              <div className="bg-light-surface-subtle dark:bg-dark-surface-subtle border-b border-light-outline dark:border-dark-outline p-gutter-lg h-52 flex flex-col justify-center font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="text-light-primary dark:text-dark-primary">$ docker compose up -d</div>
                  <div>[+] Running 3/3</div>
                  <div> ✓ Container api-gateway    Started</div>
                  <div> ✓ Container postgres-db    Healthy</div>
                  <div> ✓ Container worker-queue   Started</div>
                </div>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-xs text-light-primary dark:text-dark-primary">
                    BACKEND &amp; INFRASTRUCTURE · PLACEHOLDER
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    [Scalable REST API &amp; Service Title]
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                  Describe your backend service: authentication, rate limiting, containerized deployment, and database indexing strategy.
                </p>
                <div className="flex flex-wrap gap-gutter-xs">
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Node.js
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Express.js
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    Docker
                  </span>
                  <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                    MongoDB
                  </span>
                </div>
              </div>
            </div>
            <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-subtle dark:border-dark-outline-subtle flex items-center justify-between gap-gutter-md">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  north_east
                </span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:opacity-80 transition-opacity duration-state-change"
              >
                <span>API Docs</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  north_east
                </span>
              </a>
            </footer>
          </ProjectCard>
        </div>
      </div>
    </section>
  );
}
