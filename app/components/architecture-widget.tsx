'use client';

import { useCallback, useState } from "react";

const NODE_META: Record<string, { text: string; protocol: string }> = {
  frontend: {
    text: "Frontend: Type-safe React & Next.js interface layer",
    protocol: "HTTPS / JSON",
  },
  backend: {
    text: "Backend: Node.js & FastAPI orchestration & REST services",
    protocol: "REST / RPC",
  },
  database: {
    text: "Database: PostgreSQL relational storage & indexed queries",
    protocol: "TCP / SQL",
  },
  ml: {
    text: "Machine Learning: Python & Scikit-learn inference pipelines",
    protocol: "FASTAPI / ML",
  },
};

const NODES = [
  {
    key: "frontend",
    x: 116,
    y: 14,
    w: 208,
    h: 60,
    label: "FRONTEND",
    sub: "React / Next.js",
    dotCx: 304,
    dotCy: 34,
    dotFill: "#22C55E",
    connCx: 220,
    connCy: 74,
    aria: "Frontend: React and Next.js",
    extra: null,
  },
  {
    key: "backend",
    x: 116,
    y: 120,
    w: 208,
    h: 64,
    label: "BACKEND",
    sub: "Node.js / FastAPI",
    dotCx: null,
    dotCy: null,
    dotFill: null,
    connCx: 220,
    connCy: 120,
    aria: "Backend: Node.js and FastAPI",
    extra: (
      <text
        x="276"
        y="142"
        fill="#3B82F6"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        fontWeight="500"
      >
        REST
      </text>
    ),
  },
  {
    key: "database",
    x: 16,
    y: 222,
    w: 184,
    h: 60,
    label: "DATABASE",
    sub: "PostgreSQL",
    dotCx: null,
    dotCy: null,
    dotFill: null,
    connCx: 108,
    connCy: 222,
    aria: "Database: PostgreSQL",
    extra: null,
  },
  {
    key: "ml",
    x: 240,
    y: 222,
    w: 184,
    h: 60,
    label: "MACHINE LEARNING",
    sub: "Python / Scikit-learn",
    dotCx: null,
    dotCy: null,
    dotFill: null,
    connCx: 332,
    connCy: 222,
    aria: "Machine Learning: Python and Scikit-learn",
    extra: null,
  },
];

const CONNECTION_POINTS = [
  { cx: 220, cy: 74 },
  { cx: 220, cy: 120 },
  { cx: 176, cy: 184 },
  { cx: 264, cy: 184 },
  { cx: 108, cy: 222 },
  { cx: 332, cy: 222 },
];

export function ArchitectureWidget() {
  const [selectedKey, setSelectedKey] = useState<string>("frontend");

  const meta = NODE_META[selectedKey];

  const handleSelect = useCallback((key: string) => {
    setSelectedKey(key);
  }, []);

  const isActive = (key: string) => selectedKey === key;
  const boxStroke = (key: string) => (isActive(key) ? "#3B82F6" : "#27272A");
  const labelFill = (key: string) => (isActive(key) ? "#3B82F6" : "#A1A1AA");

  return (
    <section
      id="architecture"
      className="max-w-6xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-subtle dark:border-dark-outline-subtle"
    >
      <div className="flex flex-col gap-gutter-sm max-w-xl">
        <span className="font-mono text-mono-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
          Architecture
        </span>
        <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
          System architecture.
        </h2>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
          Interactive overview of how the frontend, backend, database, and machine learning layers connect.
        </p>
      </div>

      <div className="w-full rounded-md bg-dark-background border border-dark-outline overflow-hidden">
        <div className="px-gutter-md py-gutter-sm border-b border-dark-outline bg-dark-surface flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2 h-2 rounded-full bg-electric-blue" aria-hidden="true"></span>
            <span className="font-mono text-mono-xs text-dark-on-surface tracking-wider uppercase">
              System Architecture
            </span>
          </div>
          <span className="font-mono text-mono-xs text-dark-on-surface-muted">
            Interactive · Select node
          </span>
        </div>

        <div className="relative p-gutter-md bg-dark-background">
          <svg
            viewBox="0 0 440 296"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Software architecture diagram connecting Frontend, Backend, Database, and Machine Learning"
          >
            <style>
              {`
                @keyframes archFlow {
                  from { stroke-dashoffset: 40; }
                  to { stroke-dashoffset: 0; }
                }
                .arch-flow {
                  animation: archFlow 2.2s linear infinite;
                }
                .arch-flow-delay {
                  animation-delay: -1.1s;
                }
                @media (prefers-reduced-motion: reduce) {
                  *, *::before, *::after {
                    transition-duration: 0.01ms !important;
                    animation-duration: 0.01ms !important;
                  }
                }
              `}
            </style>

            <defs>
              <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </radialGradient>
            </defs>

            <pattern id="arch-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill="#27272A" />
            </pattern>
            <rect width="440" height="296" fill="url(#arch-grid)" opacity="0.7" />

            {/* Connection Paths (Base) */}
            <path d="M 220 74 L 220 120" stroke="#27272A" strokeWidth="1.5" fill="none" />
            <path d="M 176 184 C 176 206, 108 198, 108 222" stroke="#27272A" strokeWidth="1.5" fill="none" />
            <path d="M 264 184 C 264 206, 332 198, 332 222" stroke="#27272A" strokeWidth="1.5" fill="none" />

            {/* Animated Electric Blue Flow Lines */}
            <path
              d="M 220 74 L 220 120"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="6 14"
              fill="none"
              className="arch-flow"
            />
            <path
              d="M 176 184 C 176 206, 108 198, 108 222"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="6 14"
              fill="none"
              className="arch-flow"
            />
            <path
              d="M 264 184 C 264 206, 332 198, 332 222"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="6 14"
              fill="none"
              className="arch-flow arch-flow-delay"
            />

            {/* Glowing Connection Points */}
            {CONNECTION_POINTS.map((point, i) => (
              <g key={`glow-${i}`}>
                <circle
                  cx={point.cx}
                  cy={point.cy}
                  r={i < 4 ? 7 : 6}
                  fill="url(#node-glow)"
                />
                <circle
                  cx={point.cx}
                  cy={point.cy}
                  r={i < 4 ? 3 : 2.5}
                  fill="#3B82F6"
                />
              </g>
            ))}

            {NODES.map((node) => (
              <g
                key={node.key}
                className="arch-node cursor-pointer"
                data-arch-node={node.key}
                tabIndex={0}
                role="button"
                aria-label={node.aria}
                onClick={() => handleSelect(node.key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(node.key);
                  }
                }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="8"
                  fill="#111318"
                  stroke={boxStroke(node.key)}
                  strokeWidth="1.25"
                  className="arch-node-box"
                />
                <text
                  x={node.x + 16}
                  y={node.y + 22}
                  fill={labelFill(node.key)}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fontWeight="500"
                  letterSpacing="0.6"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 16}
                  y={node.y + 42}
                  fill="#FAFAFA"
                  fontFamily="Inter, sans-serif"
                  fontSize="13"
                  fontWeight="600"
                >
                  {node.sub}
                </text>
                {node.dotCx !== null && (
                  <circle cx={node.dotCx} cy={node.dotCy} r="3" fill={node.dotFill} />
                )}
                {node.extra}
              </g>
            ))}
          </svg>
        </div>

        <div className="px-gutter-md py-gutter-sm border-t border-dark-outline bg-dark-surface flex items-center justify-between gap-gutter-sm">
          <span id="arch-inspector-text" className="font-mono text-mono-xs text-dark-on-surface-muted">
            {meta.text}
          </span>
          <span id="arch-protocol-tag" className="font-mono text-mono-xs text-electric-blue shrink-0">
            {meta.protocol}
          </span>
        </div>
      </div>
    </section>
  );
}
