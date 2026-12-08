export function Blog() {
  const articles = [
    {
      cover: "https://lh3.googleusercontent.com/aida/ALJJyrB8SJ04xISgIgOrBovZSl19sFyddfxoniGGuppmlZvtl9ZQQTW7nhJdhRYPJKbsIlFQUu-R3Z_XnPZiZpwvKfy5KqROnfDG9Z6ReVGHdqRBVNDKpl_xOHbzR1l6v6ipfSOhmkFTyh3BAUSEMHzuGERr0mUMnYbwyUVkR_aAkfeivk90s9JvlyGdF9eDl0XeLCUj13pEv4rLIRtp5B2P1XlVAT1rt0QN0i1P9KgidkPr37gxneM-VwV4AInb",
      category: "BACKEND",
      read: "6 min read",
      title: "Structuring Predictable REST APIs with FastAPI &amp; PostgreSQL",
      desc: "Notes on request validation, connection pooling, and clean error contracts.",
      date: "[Publication Date]",
      hasCover: true,
    },
    {
      category: "MACHINE LEARNING",
      read: "8 min read",
      title: "From Notebooks to Production: Serving Scikit-learn Models",
      desc: "Lessons from wrapping trained pipelines in typed Python services and Docker containers.",
      date: "[Publication Date]",
      hasCover: false,
    },
    {
      category: "FRONTEND",
      read: "5 min read",
      title: "Type-Safe State &amp; Server Boundaries in Next.js",
      desc: "Keeping client bundles lean while sharing validation schemas across the stack.",
      date: "[Publication Date]",
      hasCover: false,
    },
  ];

  return (
    <section
      id="blog"
      className="max-w-6xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-subtle dark:border-dark-outline-subtle"
    >
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
            Writing
          </span>
          <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
            Thoughts, experiments &amp; learnings.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          {articles.map((article, i) => (
            <a
              key={i}
              href="#blog"
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className={`rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline ${article.hasCover ? "overflow-hidden flex flex-col" : "p-gutter-lg flex flex-col justify-between gap-gutter-md"} hover:border-electric-blue transition-colors duration-state-change`}
            >
              {article.hasCover && (
                <img
                  src={article.cover}
                  alt="Architectural cover for technical article"
                  className="w-full h-44 object-cover border-b border-light-outline dark:border-dark-outline"
                />
              )}
              {article.hasCover ? (
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-xs text-light-primary dark:text-dark-primary">
                      {article.category}
                    </span>
                    <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                      {article.read}
                    </span>
                  </header>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {article.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {article.desc}
                  </p>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted pt-gutter-xs tabular-nums">
                    {article.date}
                  </span>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-gutter-sm">
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-xs text-light-primary dark:text-dark-primary">
                        {article.category}
                      </span>
                      <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                        {article.read}
                      </span>
                    </header>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {article.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {article.desc}
                    </p>
                  </div>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                    {article.date}
                  </span>
                </>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
