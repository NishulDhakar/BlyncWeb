import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import HtmlGameFrame from "./HtmlGameFrame";
import GameShell from "./GameShell";

/**
 * Server-side loader for the self-contained HTML assessments.
 *
 * Each assessment ships as `index.html` plus a sibling script. Both are read
 * at request time, the script is inlined (the folder is not served statically,
 * so a relative <script src> would 404), a dark-theme bridge is injected, and
 * the result goes into a sandboxed iframe via srcDoc.
 *
 * Reads are memoised per request with React `cache`, and the files live under
 * src/ so they are never exposed as public URLs.
 */

const ASSESSMENT_ROOT = "src/games/html-assessments";

// The native arena and first-party frames read the same palette definitions.
const ARENA_THEME = readFileSync(join(process.cwd(), "src/games/shell/game-theme.css"), "utf8");
const FRAME_STYLE = `<style>${ARENA_THEME}
@font-face { font-family: Parkinsans; src: url('/fonts/Parkinsans-VariableFont_wght.ttf') format('truetype'); font-display: swap; }
.game-environment, .game-environment.dark, .dark .game-environment {
  --bg-page: var(--background); --bg-card: var(--card); --bg-subtle: var(--game-panel);
  --border-light: var(--border); --text-primary: var(--foreground);
  --text-secondary: var(--muted-foreground); --text-muted: var(--muted-foreground);
  --primary-fg: var(--primary-foreground); --timer-bg: var(--game-panel);
  --timer-border: var(--border); --timer-text: var(--foreground);
  --dot-bg: var(--game-panel); --dot-active: var(--primary);
  --muted: var(--muted-foreground);
  --bg: var(--background); --ink: var(--foreground); --line: var(--border);
  --brand: var(--primary); --brand2: var(--primary); --brand-ink: var(--primary-foreground);
  --soft: var(--accent); --good: var(--success); --bad: var(--danger);
  --goodbg: color-mix(in srgb, var(--success) 10%, var(--card));
  --badbg: color-mix(in srgb, var(--danger) 10%, var(--card));
  --topbg: var(--card); --topbg2: var(--game-panel); --topink: var(--foreground);
  --topsub: var(--muted-foreground); --statsbg: var(--card); --statsline: var(--border); --track: var(--game-panel);
}
body.game-environment { font-family: Parkinsans, system-ui, sans-serif; background: var(--background); color: var(--foreground); }
.game-environment :where(.btn, .opt, .sectionbtn) { min-height: 44px; border-radius: 12px; }
</style>`;

/** Prevents an inlined script from terminating its own <script> block. */
function escapeInlineScript(script: string): string {
  return script.replaceAll("</script", "<\\/script");
}

/**
 * Bridges parent theme (dark / light) to the sandboxed iframe so it renders
 * matching colors on initial paint and on theme toggles.
 */
const THEME_BRIDGE = `
<script>
  (function () {
    function getParentTheme() {
      try {
        if (window.parent && window.parent.document && window.parent.document.documentElement) {
          return window.parent.document.documentElement.classList.contains("dark") ? "dark" : "light";
        }
      } catch (e) {}
      try {
        var stored = localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") return stored;
      } catch (e) {}
      return (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    }

    function apply(theme) {
      var t = theme === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = t;
      document.documentElement.classList.add("game-environment");
      document.documentElement.style.colorScheme = t;
      document.documentElement.classList.toggle("dark", t === "dark");
      if (document.body) {
        document.body.classList.add("game-environment");
        document.body.classList.toggle("dark", t === "dark");
        document.body.style.colorScheme = t;
      }
    }

    // Apply immediately to head/document before first paint
    var initialTheme = getParentTheme();
    apply(initialTheme);

    document.addEventListener("DOMContentLoaded", function () {
      apply(getParentTheme());
    });

    window.addEventListener("message", function (event) {
      if (event.data && event.data.type === "blync-theme") {
        apply(event.data.theme);
      }
    });
  })();
</script>
`;

/**
 * The assessments each hardcode a localStorage key. They now share one origin
 * (see the sandbox note in HtmlGameFrame), so the keys are rewritten per folder
 * to stop two assessments overwriting each other's saved progress.
 */
const STORAGE_KEYS = ["cm_debug_state_native", "cm_acc_theme"];

function namespaceStorageKeys(script: string, folder: string): string {
  return STORAGE_KEYS.reduce(
    (acc, key) => acc.replaceAll(key, `blync_${folder.replace(/[^a-z0-9]+/gi, "_")}_${key}`),
    script
  );
}

const readAssessment = cache((folder: string, scriptFile: string) => {
  const base = join(process.cwd(), ASSESSMENT_ROOT, folder);
  const html = readFileSync(join(base, "index.html"), "utf8");
  const script = namespaceStorageKeys(readFileSync(join(base, scriptFile), "utf8"), folder);

  return html
    .replace(
      new RegExp(`<script\\s+src=["']${scriptFile}["']\\s*(?:defer\\s*)?></script>`),
      `<script>${escapeInlineScript(script)}</script>`
    )
    .replace("</head>", `${FRAME_STYLE}${THEME_BRIDGE}</head>`);
});

/** Single-file assessments (no sibling script to inline). */
const readSingleFile = cache((relativePath: string) => {
  const html = readFileSync(join(process.cwd(), ASSESSMENT_ROOT, relativePath), "utf8");
  return html.replace("</head>", `${FRAME_STYLE}${THEME_BRIDGE}</head>`);
});

export interface HtmlGameProps {
  slug: string;
  /** Folder under src/games/html-assessments, or a path for single-file rounds. */
  folder: string;
  /** Sibling script to inline. Omit for single-file assessments. */
  scriptFile?: string;
  title: string;
  allow?: string;
}

export default function HtmlGame({ slug, folder, scriptFile, title, allow }: HtmlGameProps) {
  const srcDoc = scriptFile ? readAssessment(folder, scriptFile) : readSingleFile(folder);

  return (
    <GameShell slug={slug} title={title} wide>
      <HtmlGameFrame srcDoc={srcDoc} title={title} allow={allow} />
    </GameShell>
  );
}
