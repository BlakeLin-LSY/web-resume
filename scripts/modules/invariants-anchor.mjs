import { escapeHtml } from "../generators/components/svg-pipeline.mjs";

export function renderInvariantsAnchorModule({ language }) {
  const e = escapeHtml;
  const isEn = language === "en";

  const kicker = isEn ? "HOW I WORK" : "工作原則";
  const title = isEn ? "Three rules I keep across projects" : "跨專案堅持的三個原則";
  const desc = isEn
    ? "Each rule comes from a case below: 01 from Transcribe-for-X and Study Atlas, 02 from DynaSafe, 03 from MetGauge."
    : "每一條都來自下方的案例：01 來自 Transcribe-for-X 與 Study Atlas，02 來自 DynaSafe，03 來自 MetGauge。";

  const invariants = [
    {
      id: "immutability",
      num: "01",
      name: isEn ? "Never overwrite the raw data" : "不覆寫原始資料",
      rule: isEn
        ? "Keep recordings and citations exactly as captured. Put anything inferred in a separate layer that someone can review."
        : "錄音與引用出處保持原樣；推論出的內容放在另一層，讓人可以檢查。"
    },
    {
      id: "streamline-first",
      num: "02",
      name: isEn ? "Find the limiting stage before adding compute" : "先找出限速環節，再加算力",
      rule: isEn
        ? "Find the stage that limits the result before adding hardware. If the GPU is waiting for data, more GPUs only wait too."
        : "加硬體之前，先找出限制結果的那一段。GPU 在等資料時，加 GPU 只會一起等。"
    },
    {
      id: "geometric-calibration",
      num: "03",
      name: isEn ? "Calibrate before trusting stitched results" : "先標定，再相信拼接結果",
      rule: isEn
        ? "Check each camera's intrinsic and extrinsic calibration against a physical target before trusting a stitched measurement."
        : "先用實體標定靶檢查每台相機的內外參數，再相信拼接後的量測。"
    }
  ];

  const cards = invariants.map(inv => `
    <div class="resume-invariant-card" data-invariant="${e(inv.id)}">
      <div class="resume-invariant-top">
        <span class="resume-invariant-num">${e(inv.num)}</span>
        <h4 class="resume-invariant-name">${e(inv.name)}</h4>
      </div>
      <p class="resume-invariant-rule">${e(inv.rule)}</p>
    </div>
  `).join("");

  return `<section class="resume-invariants-section" id="invariants">
    <div class="resume-invariants-header">
      <span class="resume-invariants-kicker">${e(kicker)}</span>
      <h3 class="resume-invariants-title">${e(title)}</h3>
      <p class="resume-invariants-intro">${e(desc)}</p>
    </div>
    <div class="resume-invariants-grid">
      ${cards}
    </div>
  </section>`;
}
