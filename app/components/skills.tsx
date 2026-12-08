export function Skills() {
  const cards = [
    {
      title: "Frontend",
      icon: "web",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Backend",
      icon: "dns",
      items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs"],
    },
    {
      title: "Databases",
      icon: "database",
      items: ["PostgreSQL", "MongoDB", "Prisma ORM"],
    },
    {
      title: "Tools & Infrastructure",
      icon: "terminal",
      items: ["Git", "GitHub", "Docker", "Linux"],
    },
    {
      title: "Machine Learning",
      icon: "hub",
      items: ["Python", "NumPy", "Pandas", "Scikit-learn", "Machine Learning fundamentals"],
      span: true,
    },
  ];

  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-subtle dark:border-dark-outline-subtle"
    >
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-xl">
          <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
            Capabilities
          </span>
          <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
            Technologies I work with.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {cards.map((card) => (
            <article
              key={card.title}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className={`p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md ${card.span ? "md:col-span-2 lg:col-span-2" : ""}`}
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {card.title}
                </h3>
                <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                  {card.icon}
                </span>
              </header>
              <div className="flex flex-wrap gap-gutter-sm">
                {card.items.map((item) => (
                  <span
                    key={item}
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline font-mono text-mono-xs text-light-on-surface-subtle dark:text-dark-on-surface-subtle"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
