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
          <span class="resume-rail-num">${isEn ? "GPU waiting on data" : "GPU 閒置"}</span>
          <span class="resume-rail-title">${isEn ? "I find the real bottleneck" : "找出真正的瓶頸"}</span>
          <p class="resume-rail-desc">${isEn ? "A slow PhysicsNeMo training run looked like a GPU problem. The GPU was waiting on the data loader; I traced it there, set the direction for the rewrite and checked the result (DynaSafe)." : "PhysicsNeMo 訓練慢，看似是 GPU 的問題；其實 GPU 在等資料載入器。我追到這一段，決定改寫方向並驗收結果（DynaSafe）。"}</p>
        </div>
        <div class="resume-rail-card">
          <span class="resume-rail-num">${isEn ? "12 pairs" : "12 組"}</span>
          <span class="resume-rail-title">${isEn ? "Computer vision that reached the factory" : "走進工廠的電腦視覺"}</span>
          <p class="resume-rail-desc">${isEn ? "I contributed C++/Python 3D measurement to a team that took a 12-stereo-pair line from MVP to factory-ready testing (MetGauge)." : "我參與 C++/Python 3D 量測，團隊把 12 組立體相機產線從 MVP 推進到工廠測試（MetGauge）。"}</p>
        </div>
        <div class="resume-rail-card">
          <span class="resume-rail-num">69.5%</span>
          <span class="resume-rail-title">${isEn ? "I direct AI agents and accept their output" : "我指揮 AI agent，並驗收產出"}</span>
          <p class="resume-rail-desc">${isEn ? "At DynaSafe a Claude agent rewrote the loader; I set the scope and direction and checked the result. Side project: my CLI windowphase cut input tokens by 69.5% in a 28-run trial." : "在 DynaSafe，Claude agent 改寫載入器，範圍、方向與驗收由我負責。個人專案：我的 CLI 工具 windowphase 在 28 次實測中減少 69.5% 輸入 token。"}</p>
        </div>
      </div>
    </div>
  </section>`;
}
