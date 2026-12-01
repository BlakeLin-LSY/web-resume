import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

// Decorative emojis (banned from UI cards, badges, SVG diagrams, and copy)
const DECORATIVE_EMOJI_REGEX = /[\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{26A0}\u{26D4}\u{26A1}\u{2705}\u{2728}\u{1F600}-\u{1F64F}]/u;

// Em dash character banned from bilingual and data text
const EM_DASH = "\u2014";

// Banned buzzwords, self-deprecating audit depositions, and drifted claims
const BANNED_PATTERNS = [
  "手術刀",
  "反脆弱",
  "宣稱無 AI 工具協助",
  "我診斷了什麼？",
  "Staff Reviewer",
  "次微秒硬體觸發同步",
  "次微秒硬體同步匯流排",
  // 2026-12-01 live review: internal framing that reads as unverified or AI-generated to recruiters
  "GATE PASSED",
  "閘門驗證通過",
  "Technical Moat",
  "護城河",
  "Strict Invariant",
  "嚴格不變量",
  "Epistemic Boundary",
  "認知邊界",
  "Zero-Data-Loss",
  "Tokens Leaked",
  "dogfood",
  "was not recorded",
  "沒有留下紀錄"
];

// Reader-facing copy smells (2026-12-02 cross-review). Checked against string values only,
// never keys or identifiers. Each rule names the fix so the failure message is the guidance.
const COPY_SMELLS = [
  [/\b(leverag\w*|utiliz\w*|seamless\w*|robust\w*|cutting-edge|state-of-the-art|empower\w*|synerg\w*|holistic|delv\w*|showcas\w*|pivotal|crucial|comprehensive|innovative|world-class|game-chang\w*|unlock\w*|paradigm|landscape|battle-tested|production-grade|elevat\w*|streamlin\w*|spearhead\w*|revolutioni\w*|transformative|mission-critical|best-in-class)\b/i, "AI vocabulary: use the plain word or the mechanism"],
  [/\b(ensur\w*|guarantee\w*|eliminat\w*|enforc\w*)\b/i, "absolute verb: say what the code does, not that it is guaranteed"],
  [/\bZero [A-Z]\w+/, "slogan absolute (\"Zero X\"): state the check that proves it, or cut it"],
  [/\b(serves as|stands as|boasts)\b/i, "fancy 'is': write 'is' or 'has'"],
  [/\bnot (just|only) [^.]{1,40}, but\b/i, "'not just X, but Y': state the point directly"],
  [/\bBlake (has|is|can|did|was|became|become|built|led)\b/, "third-person self-reference: write 'I' or 'you'"],
  [/(顯式|細粒度|賦能|護城河|抓手|閉環|底層邏輯|全方位|極致|無縫|一站式|打造|壁壘|攻堅|擊穿|降維|範式|確保|保證不)/, "zh AI 詞：改用白話或寫出機制"],
  [/(Technical Moat|Epistemic|Invariant Constraint|Strict Invariant|Critical Link|Value Delivery|Breakthrough)/, "internal framing: use the reader's words (Problem / Key link / Result)"]
];
// Exact quotations of recorded material (a user's request, a build transcript) keep their words.
const COPY_SMELL_ALLOW = ["to utilize in daily", "output guarantees met", "no rehearsal recorded"];

function readerStrings(relPath, content) {
  if (relPath.endsWith(".json")) {
    const out = [];
    const walk = (value, key) => {
      if (typeof value === "string") { if (key !== "id" && !/^[A-Z0-9_-]+$/.test(value)) out.push(value); }
      else if (Array.isArray(value)) value.forEach(v => walk(v, key));
      else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, k);
    };
    walk(JSON.parse(content), "");
    return out;
  }
  const code = content.replace(/^\s*(\/\/|\*|\/\*).*$/gm, "").replace(/<!--[\s\S]*?-->/g, "");
  const literals = [...code.matchAll(/(?<!id:\s*|from\s*|import\s*)"((?:[^"\\\n]|\\.)*)"/g)].map(m => m[1]);
  const markup = [...code.matchAll(/>([^<>{}$`]{3,})</g)].map(m => m[1]);
  return [...literals, ...markup];
}

// Active SVG generator files that must guard language parameter overloading
const ACTIVE_SVG_GENERATORS = [
  "scripts/generators/components/svg-topology.mjs",
  "scripts/generators/components/svg-pipeline.mjs",
  "scripts/generators/components/svg-circuit-breaker.mjs"
];

const SCAN_DIRECTORIES = [
  "content/data",
  "scripts/modules",
  "scripts/layout"
];

const INDIVIDUAL_FILES = [
  "content/cv-candidate.json",
  "scripts/generators/components/architecture-duel.mjs",
  "scripts/generators/components/intent-contract.mjs",
  "scripts/generators/components/svg-circuit-breaker.mjs",
  "content/project-case-studies.json",
  "content/engineering-notes.json"
];

async function collectFiles(dir) {
  const fullDir = resolve(repoRoot, dir);
  const entries = await readdir(fullDir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(fullDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(join(dir, entry.name))));
    } else if (entry.isFile()) {
      files.push(join(dir, entry.name));
    }
  }
  return files;
}

export async function checkUnslopAndToneInvariants() {
  console.log("▶ [Invariant Gate 9] Checking Anti-Slop, Professional Tone, and SVG Contract Invariants...");
  const errors = [];

  const allFiles = [...INDIVIDUAL_FILES, ...ACTIVE_SVG_GENERATORS];
  for (const dir of SCAN_DIRECTORIES) {
    allFiles.push(...(await collectFiles(dir)));
  }

  for (const relPath of allFiles) {
    const fullPath = resolve(repoRoot, relPath);
    let content;
    try {
      content = await readFile(fullPath, "utf8");
    } catch (err) {
      errors.push(`${relPath}: cannot read file (${err.message})`);
      continue;
    }

    // 1. Check for decorative emojis
    const emojiMatch = content.match(DECORATIVE_EMOJI_REGEX);
    if (emojiMatch) {
      errors.push(`${relPath}: contains banned decorative emoji "${emojiMatch[0]}"`);
    }

    // 2. Check for em dashes in data and candidate files
    if ((relPath.startsWith("content/data") || relPath === "content/cv-candidate.json") && content.includes(EM_DASH)) {
      errors.push(`${relPath}: contains em dash (\\u2014); use hyphens or structural separators instead`);
    }

    // 3. Check for banned buzzwords and slop phrases
    for (const banned of BANNED_PATTERNS) {
      if (content.includes(banned)) {
        errors.push(`${relPath}: contains banned slop/audit phrase "${banned}"`);
      }
    }

    // 4. Reader-facing copy smells and em dashes inside rendered strings
    if (/\.(json|mjs)$/.test(relPath)) {
      for (const text of readerStrings(relPath, content)) {
        if (COPY_SMELL_ALLOW.some(allowed => text.includes(allowed))) continue;
        if (text.includes(EM_DASH)) errors.push(`${relPath}: em dash in reader text: "${text.slice(0, 80)}"`);
        for (const [pattern, fix] of COPY_SMELLS) {
          const hit = text.match(pattern);
          if (hit) errors.push(`${relPath}: "${hit[0]}" (${fix}) in "${text.slice(0, 80)}"`);
        }
      }
    }
  }

  // 4. Verify SVG generator signature overload protection
  for (const svgRelPath of ACTIVE_SVG_GENERATORS) {
    const fullPath = resolve(repoRoot, svgRelPath);
    const content = await readFile(fullPath, "utf8");
    if (!content.includes('typeof options === "string"') && !content.includes("typeof options === 'string'")) {
      errors.push(`${svgRelPath}: missing defensive overload check for language string argument`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Anti-Slop and Tone Invariants check failed:\n  - ${errors.join("\n  - ")}`);
  }

  console.log("  ✓ Zero decorative emojis verified across active components, SVG generators, and data.");
  console.log("  ✓ Zero em-dashes (\\u2014) verified across all content data files.");
  console.log("  ✓ Zero banned slop or self-deprecating phrases verified.");
  console.log("  ✓ SVG generator parameter overload defensive contracts verified.");
  console.log("✓ Anti-Slop, Professional Tone, and SVG Contract Invariants PASSED.");
}

if (process.argv[1] && process.argv[1].endsWith("check-unslop-and-tone-invariants.mjs")) {
  checkUnslopAndToneInvariants().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
