import { escapeHtml } from "../generators/components/svg-pipeline.mjs";

// Facts: webresume-showcase/records/2026-12-02-side-projects-by-month.md and the sources it links.
const lessons = [
  {
    num: ["16 of 26", "26 個錯版過了 16 個"],
    title: ["A green check can be wrong", "綠燈也會亮錯"],
    text: [
      "Another AI agent gave my acceptance checks 26 deliberately broken versions, and 16 slipped through. One check counted the word \"outcome\" in a note as a finished result. I fixed the checks and retested; now I try a plausible wrong answer before trusting a check.",
      "另一個 AI 驗證者拿 26 個故意做錯的版本考我的驗收檢查，有 16 個沒被擋下。其中一項只因備註裡出現「outcome」這個字，就判定工作已有結果。我修正檢查並重測；現在會先拿一個看似合理的錯答案考檢查，再相信它。",
    ],
    demo: true,
  },
  {
    num: ["1 extra owner", "多出 1 位負責人"],
    title: ["Say who owns the decision", "說清楚誰負責"],
    text: [
      "Four coding tools turned the same request into a task brief. One quietly added a co-owner on its first try; the corrected run kept the original owner, and the acceptance case now checks who stays responsible.",
      "四種工具把同一個請求整理成任務單，其中一個第一次就擅自多加了一位負責人。修正後重跑才保留原本的分工；驗收案例現在會檢查誰仍然負責。",
    ],
  },
  {
    num: ["1 page", "1 頁交接"],
    title: ["Leave a page for whoever picks it up", "留一頁給下一個接手的人"],
    text: [
      "Before a session ends, the agent updates one status page, so the next session starts from it instead of rereading every log.",
      "每次收工前，agent 先更新一頁現況；下一場對話從這一頁開始，不必重翻所有紀錄。",
    ],
  },
];

const MONTH_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const months = [
  ["04", "Handoff", "交班", "Sessions began leaving one page of current work for the next one.", "收工時留一頁現況，下一場對話打開就能接手。"],
  ["05", "Connection", "接通", "A review found the bot had no code to receive Discord messages; adding it gave requests a way in.", "盤點時發現 bot 沒有接收 Discord 訊息的程式，補上後需求才有入口。"],
  ["06", "Routing", "點名", "Several bots answered the same message; group threads switched to @mentions.", "同一串裡幾個 bot 搶答，多人時改用 @ 點名。"],
  ["07", "First full run", "跑完一輪", "Ran my five-step method (clarify, plan, split, build, review) on itself for the first time and accepted its first conclusion.", "第一次用我的五步方法（問清楚、畫出做法、拆小、動手、回頭看）跑它自己，並驗收第一份結論。"],
  ["08", "Ownership", "保留分工", "Four tools drafted the same brief; one invented a co-owner until the corrected run.", "四種工具整理同一份需求，其中一個多加了負責人，修正後才保留原分工。"],
  ["09", "Delivery", "交付", "Study Atlas turned a Discord paper request into a reading guide that matched byte for byte.", "Study Atlas 把 Discord 上的論文請求交回閱讀材料，兩份檔案逐位元相同。"],
  ["10", "Online", "上線", "I paused the old agent system, kept its reusable tools and put this site online.", "暫停舊的 agent 系統、留下可沿用的工具，把這個網站上線。"],
  ["11", "Test the checker", "驗收也要測", "An AI reviewer showed 16 of 26 broken versions slipping through; I fixed the checks and retested.", "AI 驗證者發現 26 個錯版有 16 個沒被擋下；我修正檢查並重測。"],
  ["12", "Personal context", "個人偏好", "With my written preferences, two agents met 4 and 5 of 5 task criteria; without them, 0.", "讀過我寫下的偏好，兩個 agent 在五個任務中分別達標 4 個和 5 個；拿掉後都是 0 個。"],
];

function renderSamples(en) {
  const examples = [
    { event: "handoff", payload: { note: "outcome pending" } },
    { event: "outcome", payload: { result: "merged", evidence_ref: "commit abc" } },
  ];
  return examples.map((record, index) => {
    const json = JSON.stringify(record, null, 2);
    const verdict = found => found ? (en ? "Found" : "有結果") : (en ? "None" : "無結果");
    const label = index === 0 ? (en ? "Handoff note" : "交班備註") : (en ? "Recorded outcome" : "結果事件");
    return `<details class="field-sample"${index === 0 ? " open" : ""}>
      <summary>${label}</summary><pre>${escapeHtml(json)}</pre>
      <dl><div><dt>${en ? "Text search (the flawed check)" : "關鍵字搜尋（有漏洞的檢查）"}</dt><dd>${verdict(json.includes("outcome"))}</dd></div>
      <div><dt>${en ? "Event-type check (the fixed check)" : "讀取事件類型（修正後的檢查）"}</dt><dd>${verdict(record.event === "outcome")}</dd></div></dl>
    </details>`;
  }).join("");
}

export function renderAgentFieldworkModule({ language }) {
  const en = language === "en";
  const i = en ? 0 : 1;
  const tiles = lessons.map(lesson => `<div class="agent-lesson">
      <span class="agent-lesson-num">${escapeHtml(lesson.num[i])}</span>
      <h3 class="agent-lesson-title">${escapeHtml(lesson.title[i])}</h3>
      <p>${escapeHtml(lesson.text[i])}</p>
      ${lesson.demo ? `<details class="agent-try"><summary>${en ? "Try it: which record has a result?" : "試試看：哪一筆真的有結果？"}</summary><div class="field-samples">${renderSamples(en)}</div></details>` : ""}
    </div>`).join("");
  const strip = months.map(([month, titleEn, titleZh, textEn, textZh]) =>
    `<li><details><summary><time datetime="2026-${month}">${en ? MONTH_EN[Number(month) - 1] : `${Number(month)}月`}</time><span>${escapeHtml(en ? titleEn : titleZh)}</span></summary><p>${escapeHtml(en ? textEn : textZh)}</p></details></li>`
  ).join("");
  return `<section id="agent-fieldwork" class="resume-section agent-fieldwork">
    <div class="resume-section-header">
      <div class="resume-section-titles">
        <p class="resume-invariants-kicker">${en ? "Working with AI agents · April to December 2026" : "與 AI agent 合作 · 2026年4月至12月"}</p>
        <h2>${en ? "Three things I learned handing work to AI agents" : "把工作交給 AI agent 學到的三件事"}</h2>
        <p class="resume-section-intro">${en ? "Personal projects, built with coding agents. Each lesson came from something that went wrong." : "用 coding agent 做的個人專案。每一件都來自一次出錯。"}</p>
      </div>
    </div>
    <div class="agent-lessons">${tiles}</div>
    <p class="agent-months-lead">${en ? "What I worked on, month by month" : "每個月做了什麼"}</p>
    <ol class="agent-months" aria-label="${en ? "One turning point per month" : "每月一個轉折"}">${strip}</ol>
  </section>`;
}
