import { escapeHtml } from "./svg-pipeline.mjs";

/**
 * Universal Architecture Trade-offs & Review Generator
 * Renders professional technical review exchanges between design challenge and architecture decision.
 */
export function renderArchitectureDuel(duelList, language, copy) {
  if (!Array.isArray(duelList) || duelList.length === 0) return "";
  const e = escapeHtml;
  const isEn = language === "en";

  const toggleLabel = copy?.duelHeading || (isEn ? "Design trade-offs" : "設計取捨");
  const countLabel = isEn ? `${duelList.length} ${duelList.length === 1 ? "question" : "questions"}` : `${duelList.length} 個問題`;
  const challengerRole = copy?.duelChallenger || (isEn ? "Question" : "問題");
  const defenseRole = copy?.duelDefense || (isEn ? "Answer" : "回答");

  const exchanges = duelList.map(item => {
    const q = item.challenger[language] || item.challenger.en;
    const a = item.defense[language] || item.defense.en;
    return `<div class="resume-duel-exchange">
      <div class="resume-duel-bubble resume-duel-challenger">
        <div class="resume-duel-role">
          <span class="resume-duel-name">${e(challengerRole)}</span>
        </div>
        <p class="resume-duel-text">${e(q)}</p>
      </div>
      <div class="resume-duel-bubble resume-duel-defense">
        <div class="resume-duel-role">
          <span class="resume-duel-name">${e(defenseRole)}</span>
        </div>
        <p class="resume-duel-text">${e(a)}</p>
      </div>
    </div>`;
  }).join("");

  return `<details class="resume-duel-drawer resume-human-view" data-architecture-duel>
  <summary class="resume-duel-summary">
    <span class="resume-duel-summary-content">
      <span class="resume-duel-label">${e(toggleLabel)}</span>
      <span class="resume-duel-pill">${e(countLabel)}</span>
    </span>
  </summary>
  <div class="resume-duel-arena">
    ${exchanges}
  </div>
</details>`;
}
