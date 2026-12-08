'use client';

import { useState } from "react";

const kw = "text-light-primary dark:text-dark-primary";
const type = "text-light-on-surface dark:text-dark-on-surface";
const str = "text-light-on-surface dark:text-dark-on-surface";
const comment = "text-light-on-surface-muted dark:text-dark-on-surface-muted";
const mono = "font-mono text-mono-sm";

export function CodeTabs() {
  const [tab, setTab] = useState<"api" | "ml">("api");

  const tabClass = (active: boolean) =>
    active
      ? "px-gutter-sm py-gutter-xs rounded-sm font-mono text-mono-xs bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline"
      : "px-gutter-sm py-gutter-xs rounded-sm font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface";

  return (
    <div className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden">
      <div className="px-gutter-md py-gutter-sm border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-gutter-sm bg-light-surface-subtle dark:bg-dark-surface-subtle">
        <div className="flex items-center gap-gutter-xs" role="tablist" aria-label="Code samples">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "api"}
            data-code-tab="api"
            onClick={() => setTab("api")}
            className={`code-tab ${tabClass(tab === "api")}`}
          >
            service.ts
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "ml"}
            data-code-tab="ml"
            onClick={() => setTab("ml")}
            className={`code-tab ${tabClass(tab === "ml")}`}
          >
            pipeline.py
          </button>
        </div>
        <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
          UTF-8
        </span>
      </div>
      <div className="p-gutter-lg font-mono text-mono-sm leading-relaxed overflow-x-auto">
        <pre id="code-panel-api" className={`${tab === "api" ? "" : "hidden"} text-light-on-surface-subtle dark:text-dark-on-surface-subtle`}>
          <code>
            <span className={`${kw} ${mono}`}>export async function</span> createSession(
              <span className={`${mono} ${type}`}>userId</span>: <span className={`${mono} ${type}`}>string</span>
            ) {'{'}
              <span className={`${mono} ${comment}`}>&#47;&#47; Type-safe persistence via Prisma</span>
              <span className={`${kw} ${mono}`}>return await</span> db.session.create{'{'}
                data: {'{'}
                userId,
                status: <span className={`${mono} ${str}`}>&quot;active&quot;</span>,
                issuedAt: <span className={`${kw} ${mono}`}>new</span> Date(),
                {'}'}
              {'}'}
            {'}'}
          </code>
        </pre>
        <pre id="code-panel-ml" className={`${tab === "ml" ? "" : "hidden"} text-light-on-surface-subtle dark:text-dark-on-surface-subtle`}>
          <code>
            <span className={`${kw} ${mono}`}>from</span> sklearn.pipeline <span className={`${kw} ${mono}`}>import</span> Pipeline
            <span className={`${kw} ${mono}`}>from</span> sklearn.preprocessing <span className={`${kw} ${mono}`}>import</span> StandardScaler
            <span className={`${mono} ${comment}`}># Reproducible feature &amp; model pipeline</span>
            pipeline = Pipeline(
              (<span className={`${mono} ${str}`}>&quot;scale&quot;</span>, StandardScaler()),
              (<span className={`${mono} ${str}`}>&quot;model&quot;</span>, classifier),
            )
            pipeline.fit(X_train, y_train)
          </code>
        </pre>
      </div>
      <div className="px-gutter-lg py-gutter-sm border-t border-light-outline-subtle dark:border-dark-outline-subtle flex items-center justify-between">
        <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Full-Stack &amp; ML Systems
        </span>
        <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-xs text-light-primary dark:text-dark-primary">
          <span className="w-1.5 h-1.5 rounded-full bg-electric-blue" aria-hidden="true"></span>
          Ready
        </span>
      </div>
    </div>
  );
}
