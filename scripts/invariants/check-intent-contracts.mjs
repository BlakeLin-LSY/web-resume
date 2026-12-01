import { readFile, readdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dataRoot = resolve(repoRoot, "content/data");
const readJson = async (p) => JSON.parse(await readFile(p, "utf8"));

export async function checkIntentContracts() {
  console.log("▶ [Invariant Gate 6] Checking Intent Contracts and Mirror Duels completeness...");
  let errors = [];

  const requiredFocalIds = [
    { dir: "career", id: "dynasafe" },
    { dir: "career", id: "metgauge" },
    { dir: "projects", id: "study-atlas" },
    { dir: "projects", id: "transcribe-for-x" }
  ];

  for (const { dir, id } of requiredFocalIds) {
    const filePath = resolve(dataRoot, dir, `${id}.json`);
    try {
      const data = await readJson(filePath);

      // 1. Check intentContract
      // intentContract is optional (owner 2026-12-02); when present each field needs both languages.
      if (data.intentContract) {
        const { strictInvariant, nonGoals, failureConditions } = data.intentContract;
        // Each field is optional (owner 2026-12-02: cut rows that only restate); a present field needs both languages.
        if (strictInvariant && (!strictInvariant.en || !strictInvariant["zh-TW"])) errors.push(`${dir}/${id}.json: intentContract.strictInvariant missing en or zh-TW`);
        if (nonGoals && (!Array.isArray(nonGoals.en) || !Array.isArray(nonGoals["zh-TW"]) || nonGoals.en.length !== nonGoals["zh-TW"].length)) errors.push(`${dir}/${id}.json: intentContract.nonGoals en and zh-TW must be parallel arrays`);
        if (failureConditions && (!failureConditions.en || !failureConditions["zh-TW"])) errors.push(`${dir}/${id}.json: intentContract.failureConditions missing en or zh-TW`);
        if (!strictInvariant && !(nonGoals && nonGoals.en.length) && !failureConditions) errors.push(`${dir}/${id}.json: intentContract is empty; remove it instead`);
      }

      // 2. Check mirrorDuel
      if (!Array.isArray(data.mirrorDuel) || data.mirrorDuel.length === 0) {
        errors.push(`${dir}/${id}.json: missing or empty mirrorDuel list`);
      } else {
        for (let i = 0; i < data.mirrorDuel.length; i++) {
          const item = data.mirrorDuel[i];
          if (!item.challenger || !item.challenger.en || !item.challenger["zh-TW"]) {
            errors.push(`${dir}/${id}.json: mirrorDuel[${i}].challenger missing en or zh-TW`);
          }
          if (!item.defense || !item.defense.en || !item.defense["zh-TW"]) {
            errors.push(`${dir}/${id}.json: mirrorDuel[${i}].defense missing en or zh-TW`);
          }
        }
      }

      console.log(`  ✓ Verified Focal Block "${id}": Invariant Contract and ${data.mirrorDuel?.length || 0} Duels.`);
    } catch (err) {
      errors.push(`Failed to read/validate ${dir}/${id}.json: ${err.message}`);
    }
  }

  if (errors.length > 0) {
    console.error("❌ Intent Contracts validation FAILED with errors:");
    errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }

  console.log("✓ All Intent Contracts and Mirror Duels PASSED (100% verified).\n");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  checkIntentContracts().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
