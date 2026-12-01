import { escapeHtml } from "../generators/components/svg-pipeline.mjs";

export function renderHeroModule({ profile, copy, cvAction, localize, language }) {
  const e = escapeHtml;
  const isEn = language === "en";

  return `<section class="resume-hero" id="top">
    <div class="resume-hero-grid">
      <div class="resume-hero-left">
        <p class="resume-role">${e(profile.identity.role)}</p>
        <h1 class="resume-hero-title">${e(profile.identity.shortName)} <span class="resume-hero-cname">林思遠</span></h1>
        <p class="resume-lead">${e(copy[language].lead)}</p>
        <p class="resume-note">${e(copy[language].context)}</p>
        <div class="resume-actions">
          ${cvAction(language)}
          <a class="resume-button resume-button-secondary" href="#professional-proof">${isEn ? "Explore Work" : "查看工程實績"}</a>
        </div>
      </div>
      <div class="resume-hero-right resume-impact-rail" aria-label="${isEn ? "What I bring" : "我能帶來的"}">
        <div class="resume-rail-header">
          <span class="resume-rail-kicker">${isEn ? "WHAT I BRING" : "我能帶來的"}</span>
        </div>
        <div class="resume-rail-card">
          <span class="resume-rail-num">${isEn ? "3 h → 20 min" : "3 小時 → 20 分鐘"}</span>
          <span class="resume-rail-title">${isEn ? "I find the real bottleneck" : "找出真正的瓶頸"}</span>
          <p class="resume-rail-desc">${isEn ? "One PhysicsNeMo training epoch took 3 hours and looked like a GPU problem. The GPU was waiting on the data loader; I traced it there and directed the rewrite, and an epoch dropped to 18–20 minutes (DynaSafe)." : "PhysicsNeMo 訓練一個 epoch 要 3 小時，看似是 GPU 的問題；其實 GPU 在等資料載入器。我追到這一段並主導改寫，一個 epoch 降到 18–20 分鐘（DynaSafe）。"}</p>
        </div>
        <div class="resume-rail-card">
          <span class="resume-rail-num">${isEn ? "12 pairs" : "12 組"}</span>
          <span class="resume-rail-title">${isEn ? "Computer vision that reached the factory" : "走進工廠的電腦視覺"}</span>
          <p class="resume-rail-desc">${isEn ? "I owned the vision system of a 12-stereo-pair 3D measurement line, from optics and calibration to algorithms and the PoC; the team took it to factory testing (MetGauge)." : "我負責 12 組立體相機 3D 量測產線的視覺系統，從光學、標定到演算法與 PoC；團隊把它推進到工廠測試（MetGauge）。"}</p>
        </div>
        <div class="resume-rail-card">
          <span class="resume-rail-num">148 / 148</span>
          <span class="resume-rail-title">${isEn ? "I direct AI agents and own the result" : "我指揮 AI agent，結果由我把關"}</span>
          <p class="resume-rail-desc">${isEn ? "In my Agent Ticket Kanban, an agent's work is DONE only after an independent check and my approval; disabling any of its 148 safety rules turns a test red. At DynaSafe, a Claude agent wrote the loader change I directed." : "在我的 Agent Ticket Kanban 裡，agent 的工作必須通過獨立檢查並經我核准才算 DONE；148 條安全規則任何一條被關掉，測試都會變紅。在 DynaSafe，Claude agent 依我的方向改寫載入器。"}</p>
        </div>
      </div>
    </div>
  </section>`;
}
