import { projectBySlug, type ProjectSlug } from "../content/projects";
import {
  ArrowUp,
  ArrowUpRight,
  ArrowLeft,
  LayoutGrid,
  List,
  MapPin,
  NotebookPen,
} from "lucide-react";

const filters = ["All", "Web apps", "Mobile", "Websites"] as const;
type Entry = {
  name: string;
  year: string;
  kind: Exclude<(typeof filters)[number], "All">;
  summary: string;
  stack: string;
  href: string;
  action: string;
  image?: string;
  color: string;
};

function featured(slug: ProjectSlug) {
  const { name, year, image } = projectBySlug(slug)!;
  return {
    name,
    year,
    image,
    href: "/projects/" + slug,
    action: "Project notes",
  };
}

// Keep the historical work out of the homepage's selected projects and sitemap.
const entries: Entry[] = [
  {
    ...featured("dealify"),
    kind: "Web apps",
    color: "#e4ab80",
    summary:
      "A Shopify shopkeeper that negotiates with shoppers within the merchant’s pricing rules.",
    stack: "Shopify Liquid · React · TypeScript",
  },
  {
    ...featured("wealthsnaps"),
    kind: "Mobile",
    color: "#9bd0c0",
    summary:
      "A finance app in development that turns receipts and bank statements into a spending history.",
    stack: "React Native · Expo · Supabase",
  },
  {
    ...featured("studyflow"),
    kind: "Web apps",
    color: "#bba6ff",
    summary:
      "A study planner that pairs a Pomodoro timer with subject goals, a calendar and session charts.",
    stack: "React · TypeScript · Recharts",
  },
  {
    name: "Mail Automation Dashboard",
    year: "2026",
    kind: "Web apps",
    color: "#edcf87",
    summary:
      "An inbox that summarizes long threads, prioritizes tasks and drafts replies in your writing style.",
    stack: "React · TypeScript · Tailwind CSS",
    image: "/projects/mail.webp",
    href: "https://automations-dashboard-jyx8.vercel.app/",
    action: "Open app",
  },
  {
    name: "Synapse Investments",
    year: "2025",
    kind: "Web apps",
    color: "#7aa4ed",
    summary:
      "An early trading app that used machine learning to forecast stock prices.",
    stack: "Python · React · Supabase",
    image: "/project-archive/synapse.webp",
    href: "/project-archive/synapse.webp",
    action: "View screenshot",
  },
  {
    ...featured("panther"),
    kind: "Websites",
    color: "#b7cb85",
    summary:
      "Victoria Park’s student newspaper, with searchable stories, past issues and a publishing tool for editors.",
    stack: "Astro · MDX · Keystatic",
  },
  {
    name: "mapSTEM",
    year: "2025",
    kind: "Mobile",
    color: "#f9d686",
    summary:
      "A map for students to find nearby STEM events and explore opportunities beyond the classroom.",
    stack: "React Native · Google Maps · Firebase",
    href: "https://github.com/STEM-E-Youth-Career-Development-Program/map-app",
    action: "View source",
  },
  {
    name: "Note Sage App",
    year: "2025",
    kind: "Mobile",
    color: "#baa6ff",
    summary:
      "A study companion that takes notes and turns them into practice quizzes.",
    stack: "React Native · OpenAI API · MongoDB",
    href: "https://www.figma.com/proto/zRiY1AQkOvauA9fqb9nkSc/App7?node-id=3563-1507&p=f&t=zWa2wGtB0jjhq1UQ-0",
    action: "Figma prototype",
  },
  {
    name: "Scrapyard Toronto",
    year: "2025",
    kind: "Websites",
    color: "#95dbcf",
    summary:
      "The event site and registration hub for a Toronto hackathon with more than 100 participants.",
    stack: "Next.js · Leaflet · Airtable",
    image: "/project-archive/scrapyard.webp",
    href: "https://scrapyard.hackclub.com/toronto",
    action: "Visit site",
  },
  {
    name: "Hack Olympus",
    year: "2025",
    kind: "Websites",
    color: "#e9bc74",
    summary:
      "A Greek mythology–themed hackathon site with event details and a signup form for updates.",
    stack: "HTML · CSS · JavaScript · Firebase",
    image: "/project-archive/olympus.webp",
    href: "https://github.com/pmnlla/HackOlympus",
    action: "View source",
  },
  {
    name: "Build-A-Budget",
    year: "2024",
    kind: "Web apps",
    color: "#e3a389",
    summary:
      "A budgeting tool that charts income, expenses, debt and savings goals.",
    stack: "JavaScript · Chart.js · Bootstrap",
    image: "/project-archive/budget.webp",
    href: "https://sassy33893.github.io/Budgeting-Fun/pages/index.html",
    action: "Open app",
  },
  {
    name: "VPCI Robotics",
    year: "2023",
    kind: "Websites",
    color: "#ec96a4",
    summary:
      "A home for Victoria Park’s robotics team to introduce the Panthers and showcase their builds.",
    stack: "HTML · CSS · JavaScript · Bootstrap",
    image: "/project-archive/robotics.webp",
    href: "https://vicparkrobotics.ca/",
    action: "Visit site",
  },
  {
    name: "Child Trafficking Aid",
    year: "2023",
    kind: "Websites",
    color: "#99b7dc",
    summary:
      "My first hackathon project, built at AmberHacks, brings together support resources, statistics and survivor stories.",
    stack: "HTML · CSS · JavaScript · Bootstrap",
    image: "/project-archive/aid.webp",
    href: "https://ritvikgoyal1.github.io/Child-Trafficking-Aid/",
    action: "Visit site",
  },
  {
    name: "To-Do List",
    year: "2022",
    kind: "Web apps",
    color: "#b0e3ea",
    summary:
      "A simple task list that saves your to-dos in the browser so they’re still there when you come back.",
    stack: "JavaScript · CSS · Local storage",
    image: "/project-archive/todo.webp",
    href: "https://ritvikgoyal1.github.io/todolist/",
    action: "Open app",
  },
];

function ProjectTile({ entry, index }: { entry: Entry; index: number }) {
  const { name, href, summary, year, kind, image, color, action, stack } =
    entry;
  const Icon = name === "mapSTEM" ? MapPin : NotebookPen;
  return (
    <li data-kind={kind}>
      <a href={href} aria-labelledby={`name-${index} action-${index}`}>
        <div
          className="art"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        >
          {image ? (
            <img alt="" src={image} loading={index < 3 ? "eager" : "lazy"} />
          ) : (
            <div className="mark">
              <Icon size={66} strokeWidth={1.6} />
              <strong>{name.replace(" App", "")}</strong>
            </div>
          )}
        </div>
        <div className="details">
          <div className="meta">
            {year} <span>/</span> {kind}
          </div>
          <h2 id={`name-${index}`}>{name}</h2>
          <p>{summary}</p>
          <small>{stack}</small>
        </div>
        <span className="action" id={`action-${index}`}>
          {action} <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </a>
    </li>
  );
}

type Manifest = Record<string, { file: string }>;
export default function Archive({
  manifest,
  signature,
}: {
  manifest: Manifest;
  signature: boolean;
}) {
  function font(name: string, weight: number) {
    const source = `node_modules/@fontsource/${name}/files/${name}-latin-${weight}-normal.woff2`;
    return "/" + (manifest[source]?.file ?? source);
  }
  const origin = signature
    ? "https://app.ritvikgoyal.com"
    : "https://ritvikgoyal.com";
  const manrope =
    "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2";
  const italic =
    "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2";
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Projects | Ritvik Goyal</title>
        <meta
          name="description"
          content="Ritvik Goyal’s software projects from 2022 to 2026, including apps, hackathon builds and community websites."
        />
        <meta name="robots" content="noindex, follow" />
        <meta name="theme-color" content={signature ? "#111310" : "#101115"} />
        <link rel="canonical" href={origin + "/projects"} />
        <link rel="icon" href="/favicon.svg" />
        <style>
          {signature
            ? `
        @font-face{font-family:Manrope;src:url(/${manifest[manrope]?.file ?? manrope});font-display:swap;font-weight:200 800}
        @font-face{font-family:Instrument Serif;src:url(/${manifest[italic]?.file ?? italic});font-display:swap;font-style:italic}
      `
            : `
        @font-face{font-family:Barlow;src:url(${font("barlow", 400)});font-display:swap}
        @font-face{font-family:Barlow;src:url(${font("barlow", 500)});font-display:swap;font-weight:500}
        @font-face{font-family:Condensed;src:url(${font("barlow-condensed", 700)});font-display:swap;font-weight:700}
      `}
        </style>
        <link rel="stylesheet" href="/project-archive/archive.css" />
        {signature && (
          <link rel="stylesheet" href="/project-archive/signature.css" />
        )}
        <script defer src="/project-archive/archive.js"></script>
      </head>
      <body id="top">
        {signature ? (
          <div className="masthead">
            <header>
              <a href="/" className="monogram" aria-label="Ritvik Goyal, home">
                r<span>g</span>
                <i />
              </a>
              <span className="byline">Software, with a human side</span>
              <a className="back" href="/">
                <ArrowLeft size={16} />
                Back home
              </a>
            </header>
          </div>
        ) : (
          <header>
            <a className="logo" href="/" aria-label="Ritvik Goyal, home">
              rg<span>.</span>
            </a>
            <span className="byline">
              Ritvik Goyal
              <br />
              Developer, Toronto
            </span>
            <a className="back" href="/">
              <ArrowLeft size={16} /> Back home
            </a>
          </header>
        )}
        <main>
          {signature ? (
            <div className="hero">
              <div className="eyebrow">
                <span>Ritvik Goyal</span>
                <span>2022 — 2026</span>
              </div>
              <h1>
                All <em>projects.</em>
              </h1>
            </div>
          ) : (
            <div className="hero">
              <div>
                <p className="eyebrow">2022 — 2026</p>
                <h1>
                  Projects<span>.</span>
                </h1>
              </div>
              <img src="/project-archive/orbit.svg" alt="" />
            </div>
          )}
          <div className="controls" hidden>
            <div
              className="filters"
              role="group"
              aria-label="Filter by project type"
            >
              {filters.map((kind) => (
                <button
                  key={kind}
                  data-filter={kind}
                  aria-pressed={kind === "All"}
                >
                  {kind}{" "}
                  <sup>
                    {
                      entries.filter((e) => kind === "All" || e.kind === kind)
                        .length
                    }
                  </sup>
                </button>
              ))}
            </div>
            <div className="views" role="group" aria-label="Layout">
              <button
                data-view="grid"
                aria-label="Grid view"
                aria-pressed="true"
              >
                <LayoutGrid size={19} />
              </button>
              <button
                data-view="list"
                aria-label="List view"
                aria-pressed="false"
              >
                <List size={21} />
              </button>
            </div>
            <span role="status" className="status"></span>
          </div>
          <ul aria-label="Projects">
            {entries.map((entry, index) => (
              <ProjectTile key={entry.name} entry={entry} index={index} />
            ))}
          </ul>
        </main>
        <footer>
          <a href="/">Ritvik Goyal</a>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </body>
    </html>
  );
}
