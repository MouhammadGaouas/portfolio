'use client';

import { useEffect, useState } from "react";
import { GithubHeatmap } from "./github-heatmap";

type GitHubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: Record<string, unknown>;
  actor: { login: string };
};

const GITHUB_USERNAME = "MouhammadGaouas";
const GITHUB_EVENT_LIMIT = 12;

function shortRepo(fullName: string) {
  return fullName.split("/").slice(1).join("/") || fullName;
}

function eventLabel(event: GitHubEvent) {
  const repo = shortRepo(event.repo.name);
  const { type, payload } = event;

  switch (type) {
    case "PushEvent": {
      const size = (payload.size as number) ?? 0;
      const commitWord = size === 1 ? "commit" : "commits";
      return `pushed ${size} ${commitWord} to ${repo}`;
    }
    case "CreateEvent": {
      const refType = (payload.ref_type as string) ?? "item";
      const ref = (payload.ref as string) ?? "";
      return `created ${refType}${ref ? " " + ref : ""} in ${repo}`;
    }
    case "IssuesEvent": {
      const action = (payload.action as string) ?? "";
      const number = (payload.number as number) ?? "";
      return `${action} issue #${number} in ${repo}`;
    }
    case "PullRequestEvent": {
      const action = (payload.action as string) ?? "";
      const number = (payload.number as number) ?? "";
      return `${action} pull request #${number} in ${repo}`;
    }
    case "ReleaseEvent": {
      const tag = (payload.tag_name as string) ?? "";
      return `released ${tag} in ${repo}`;
    }
    case "WatchEvent":
      return `starred ${repo}`;
    case "ForkEvent":
      return `forked ${repo}`;
    case "DeleteEvent":
      return `deleted ${(payload.ref_type as string) ?? "item"} in ${repo}`;
    default:
      return `${type.replace(/([A-Z])/g, " $1").toLowerCase()} in ${repo}`;
  }
}

function relativeTime(iso: string) {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months === 1 ? "" : "s"} ago`;
}

export function Github() {
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/github", { cache: "no-store" });
        if (!res.ok) throw new Error("failed");
        const json = await res.json();
        if (!cancelled) setEvents((json.events ?? []).slice(0, GITHUB_EVENT_LIMIT));
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const contributions: Record<string, number> = {};
  events.forEach((event) => {
    const date = event.created_at.slice(0, 10);
    contributions[date] = (contributions[date] ?? 0) + 1;
  });

  const totalContributions = Object.values(contributions).reduce(
    (sum, count) => sum + count,
    0,
  );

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
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:opacity-80 transition-opacity duration-state-change"
          >
            <span>github.com/MouhammadGaouas</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              north_east
            </span>
          </a>
        </div>

        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              CONTRIBUTION GRAPH · LIVE DATA FROM GITHUB API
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

          {loading ? (
            <div className="h-32 flex items-center justify-center font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Loading GitHub activity…
            </div>
          ) : error ? (
            <div className="h-32 flex items-center justify-center font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Unable to load GitHub activity.
            </div>
          ) : (
            <>
              <GithubHeatmap contributions={contributions} />

              <div className="pt-gutter-sm border-t border-light-outline-subtle dark:border-dark-outline-subtle flex flex-wrap items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Primary languages: TypeScript, Python, SQL, Shell
                </span>
                <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {totalContributions} contributions in the last year
                </span>
              </div>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {events.length > 0 ? (
            events.map((event) => (
              <article
                key={event.id}
                className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                      {shortRepo(event.repo.name)}
                    </span>
                    <span className="font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {relativeTime(event.created_at)}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
                    {eventLabel(event)}
                  </p>
                </div>
                <div className="flex items-center gap-gutter-md font-mono text-mono-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-electric-blue"></span>
                    {event.type}
                  </span>
                </div>
              </article>
            ))
          ) : (
            <article className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  No recent public activity to display.
                </p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
