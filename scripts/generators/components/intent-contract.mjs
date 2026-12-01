import { escapeHtml } from "./svg-pipeline.mjs";

/**
 * Scope-and-limits card generator
 * Renders strict invariants, explicit non-goals, and boundary failure modes.
 */
export function renderIntentContract(contract, language, copy) {
  if (!contract) return "";
  const e = escapeHtml;
  const isEn = language === "en";

  const heading = isEn ? "Acceptance and known limits" : "驗收標準與已知限制";
  const invariantTag = isEn ? "ACCEPTANCE" : "驗收標準";
  const nonGoalsTag = isEn ? "OUT OF SCOPE" : "不在範圍內";
  const failureTag = isEn ? "KNOWN LIMIT" : "已知限制";

  const invariantText = contract.strictInvariant ? contract.strictInvariant[language] : "";
  const nonGoals = (contract.nonGoals && contract.nonGoals[language]) || [];
  const failureText = contract.failureConditions ? contract.failureConditions[language] : "";

  return `<details class="resume-intent-contract-card resume-human-view" data-intent-contract>
  <summary class="resume-contract-toggle">
    <span class="resume-contract-title">${e(heading)}</span>
  </summary>
  <div class="resume-contract-body">
${invariantText ? `<div class="resume-contract-row resume-contract-invariant">
      <span class="resume-contract-tag">${e(invariantTag)}</span>
      <p class="resume-contract-desc">${e(invariantText)}</p>
    </div>` : ""}
    ${nonGoals.length > 0 ? `<div class="resume-contract-row resume-contract-nongoals">
      <span class="resume-contract-tag">${e(nonGoalsTag)}</span>
      <ul class="resume-contract-list">
        ${nonGoals.map(item => `<li>${e(item)}</li>`).join("")}
      </ul>
    </div>` : ""}
    ${failureText ? `<div class="resume-contract-row resume-contract-failure">
      <span class="resume-contract-tag">${e(failureTag)}</span>
      <p class="resume-contract-desc">${e(failureText)}</p>
    </div>` : ""}
  </div>
</details>`;
}
