// PostToolUse: formaterar filerna som just ändrades med Prettier och kör sedan
// ESLint med samma config som `npm run lint` (eslint.config.mjs i roten).
// Lintfel skickas tillbaka till agenten (exit 2 + stderr) medan ändringen
// fortfarande är färsk.
//
// Används av två klienter:
// - Claude Code (Edit|Write): filen står i tool_input.file_path och repots rot
//   i CLAUDE_PROJECT_DIR.
// - Codex (apply_patch): patchen står i tool_input.command, med raderna
//   "*** Add File: …", "*** Update File: …" och "*** Move to: …". Roten tas
//   från git, utifrån `cwd` i indata.
//
// Prettier körs först så att ESLint ser den slutliga koden, men bara när repot
// har en Prettier-config. Utan den skulle hela filer skrivas om med
// standardinställningar vid första ändringen. Bara lintfel rapporteras, inte
// varningar.
// Fail-open: allt vi inte kan hantera säkert släpps igenom med exit 0.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0);
}

const cwd = String(input?.cwd ?? process.cwd());

/** Repots rot: CLAUDE_PROJECT_DIR i Claude Code, annars git från cwd. */
function hittaRepo() {
  if (process.env.CLAUDE_PROJECT_DIR) return process.env.CLAUDE_PROJECT_DIR;
  try {
    return execFileSync("git", ["rev-parse", "--show-toplevel"], {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

/** Filerna som ändrades, som absoluta sökvägar. */
function hittaFiler() {
  const filePath = input?.tool_input?.file_path;
  if (filePath) return [path.resolve(cwd, String(filePath))];

  const patch = String(input?.tool_input?.command ?? "");
  const filer = [];
  for (const rad of patch.split(/\r?\n/)) {
    const traff = rad.match(/^\*\*\* (?:Add File|Update File|Move to): (.+)$/);
    if (traff) filer.push(path.resolve(cwd, traff[1].trim()));
  }
  return filer;
}

const repo = hittaRepo();
if (!repo) process.exit(0);

/** Sökväg till ett pakets CLI, löst från en viss mapps package.json. */
function bin(fran, paket, ...delar) {
  try {
    const req = createRequire(path.join(fran, "package.json"));
    return path.join(
      path.dirname(req.resolve(`${paket}/package.json`)),
      ...delar,
    );
  } catch {
    return null;
  }
}

// --ignore-unknown: filtyper Prettier inte kan hoppas över.
const harPrettierConfig = [
  ".prettierrc",
  ".prettierrc.json",
  ".prettierrc.mjs",
  ".prettierrc.cjs",
  "prettier.config.mjs",
  "prettier.config.js",
].some((namn) => existsSync(path.join(repo, namn)));
const prettier = harPrettierConfig
  ? bin(repo, "prettier", "bin", "prettier.cjs")
  : null;

/** Formaterar och lintar en fil. Returnerar lintfelen som text, annars null. */
function kontrollera(abs) {
  if (!existsSync(abs)) return null;
  const rel = path.relative(repo, abs);
  if (rel.startsWith("..") || path.isAbsolute(rel)) return null;
  if (/(^|[\\/])(node_modules|\.next)[\\/]/.test(rel)) return null;

  // 1. Prettier – bara om det finns en config i roten (se ovan).
  if (prettier) {
    try {
      execFileSync(
        process.execPath,
        [prettier, "--write", "--ignore-unknown", "--log-level", "warn", rel],
        { cwd: repo, stdio: "ignore" },
      );
    } catch {
      // Syntaxfel o.d. – ESLint nedan (eller typkontrollen) säger mer.
    }
  }

  // 2. ESLint – bara för kod.
  if (!/\.(ts|tsx|mts|mjs)$/.test(abs)) return null;

  let dir = path.dirname(abs);
  while (!existsSync(path.join(dir, "eslint.config.mjs"))) {
    const upp = path.dirname(dir);
    if (upp === dir || path.relative(repo, upp).startsWith("..")) return null;
    dir = upp;
  }

  const eslint = bin(dir, "eslint", "bin", "eslint.js");
  if (!eslint) return null;

  try {
    execFileSync(
      process.execPath,
      [eslint, path.relative(dir, abs), "--quiet", "--no-warn-ignored"],
      { cwd: dir, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" },
    );
    return null;
  } catch (err) {
    // Exit 1 = lintfel. Annat (krasch, saknad config) släpps igenom.
    if (err?.status !== 1) return null;
    const ut = `${err.stdout ?? ""}${err.stderr ?? ""}`.trim();
    return ut ? `ESLint hittade fel i ${rel}:\n\n${ut}` : null;
  }
}

const fel = [...new Set(hittaFiler())].map(kontrollera).filter(Boolean);
if (fel.length > 0) {
  console.error(fel.join("\n\n"));
  process.exit(2);
}
process.exit(0);
