# Web Resume Project Instructions & Canonical Invariants

> **專案環境**: 本 repo 根目錄(本檔位於 `.agents/`,以下連結皆為相對路徑)
> **專案定位**: Blake (Ssu-Yuan Lin) 資深 AI 與系統演算法工程師雙語網頁履歷與高可信作品集。  
> **層級關係**: 本檔依據全域指示 `RULE[user_global]` §8 設立，只記錄本 repo 特有之架構邊界、職涯事實錨點、去脂語調規範與驗證管線。

---

## 1. 架構與模組邊界 (Architecture & Modular Boundaries)

本系統以模組渲染器組成，順序由編排器決定：
- **區塊順序**：`scripts/layout/page-orchestrator.mjs` 的預設清單是唯一來源。原本的 `representation-manifest.json` 從未被讀取，已於 2026-12-02 刪除（owner 決定）。
- **版面編排調度器**: [`scripts/layout/page-orchestrator.mjs`](../scripts/layout/page-orchestrator.mjs)
  - 依預設清單的順序呼叫各模組。
- **獨立模組渲染器**: [`scripts/modules/`](../scripts/modules/)
  - `hero.mjs`（首屏：一句定位與三個讀者重點）
  - `invariants-anchor.mjs`（三條工作原則）
  - `flagship-proof.mjs`（旗艦職涯卡片：DynaSafe 與 MetGauge）
  - `agent-fieldwork.mjs`（與 AI agent 合作的三個教訓與 4–12 月月份列；`scripts/check-agent-fieldwork.mjs` 用 Playwright 檢查）
  - `system-projects.mjs`（系統作品卡片：Study Atlas 與 Transcribe-for-X）
  - `career-timeline.mjs`（歷史職涯時間線：UTECHZONE、LIPS 等）
  - `skills-about.mjs`（技術能力與學歷背景）
  - `contact-footer.mjs`（聯絡資訊與頁尾）
- **相容性 Facade**: [`scripts/lib/resume-markup.mjs`](../scripts/lib/resume-markup.mjs)
  - 僅保留對外匯出接口（`renderResume`, `escapeHtml` 等），對接 Next.js 與靜態生成腳本。

---

## 2. 職涯事實的來源與目前狀態

職涯事實的正典在 career-ops：[`modes/_profile.md`](../../../../career-ops-repo/modes/_profile.md) 與 `interview-prep/technical-story-library-2026-09-30/`。本檔只記狀態，不是事實來源；要新增或恢復數字，先改 career-ops 的 claim boundary，再改 `content/data/`。

| 項目 | 2026-12-02 狀態 |
|---|---|
| DynaSafe 訓練時間 | owner 2026-12-02 陳述：每個 epoch 從 3 小時降到 18–20 分鐘（約 9–10 倍）。公開頁寫絕對時間，不寫「10×」。career-ops 尚未同步。 |
| UTECHZONE −40%、LIPS 66% | 已移除，沒有 owner 提出的依據。不得恢復。UTECHZONE 是 PCB AOI，瑕疵類型包括金屬、顏色與孔洞（owner 2026-12-02）。 |
| MetGauge | owner 2026-12-02 陳述：除了電控與機構設計，視覺系統從頭到尾由他負責，包括相機、雷射與鏡頭配置、雙目相對位置與角度、標定、系統設計、規格實作、演算法與 PoC。辦公室無法重現場域，實地測試在客戶端進行；標定始終沒和客戶取得共識（原因是溝通與現場的物理限制）。 |
| windowphase | 依工作日規劃五小時 AI 使用視窗的 CLI。69.5% token 數字 owner 2026-12-02 不記得來源，也不是這個專案的重點：不得使用。 |
| Agent Ticket Kanban | 公開頁的指標用「148 條安全規則，關掉任何一條測試都會變紅」（atk-v2 CURRENT_STATE，2026-10-14 量測），不用測試數量。目前沒有公開連結。 |
| Study Atlas | 主軸是保留第一手內容、連回原始出處的導讀摘要（owner 2026-12-01／02）。6.0 → 4.6 是依字數估計的閱讀分鐘，owner 不認為它是好的指標，不放在標題或首屏。 |
| 姓名與職稱 | 網頁大字 Blake Lin（副標「林思遠 · Ssu-Yuan Lin」）；CV 與網頁 title 用 Ssu-Yuan (Blake) Lin。DynaSafe 職稱照 offer letter 寫「Senior Engineer」，工作內容是 AI（owner 2026-12-02）。 |
| 技能來源 | PyTorch：DynaSafe 的 PhysicsNeMo；OpenCV：AOI 與立體視覺；TensorFlow：AIA 人工智慧學校學程的專案（owner 2026-12-02）。 |
| Study Atlas 引證 | 大多數論點標明原論文出處與段落位置，不是直接連結（owner 2026-12-02）；狀態：可用，偶爾使用。 |
| 地點與到職 | 台灣、台灣國籍、錄取後兩週內可到職（owner 2026-12-02）。年資維持「3+ years」（owner 2026-12-02）。 |
| 2024-09 至 2025-12 | 職涯探索與嘗試；後段時間準備面試並修習線上課程（owner 2026-12-02）。 |

待 owner 補的事實清單在 showcase 的 `records/2026-12-01-live-review-and-plan.md`。

---

## 3. 文案守則（每一條都來自 2026-12 的三方讀者審查）

能用規則抓的，已寫進 Gate 9 的 `COPY_SMELLS`（`scripts/invariants/check-unslop-and-tone-invariants.mjs`），違反時 build 會失敗，錯誤訊息本身就是修法。下面是 gate 抓不到、要靠人判斷的部分。

1. **每句回答一個讀者問題**：說不出它回答什麼，就刪。例：「Each example shows its own date.」已刪。
2. **標籤寫機制，不寫狀態**：「Loader Bottleneck Identified」→「The loader is the bottleneck / not the GPU or the model」。
3. **同一件事在一個 case 只講一次**：流程列負責重點；三格與收合層只放新資訊。小標不可重複主標題（「12 Stereo Pairs」小標配「12 Stereo Pairs」主標 → 改成「24 cameras」）。
4. **「我做的」那格以我為主詞**：「A reading-time gate blocks…」→「Built a gate that…」。團隊成果寫團隊。
5. **不灌水，也不寫審計筆錄**：範圍與限制寫一句就好（例：「Team project.」「calculated, not measured」）。不寫「紀錄未保存所以…」這類自我辯護，也不寫 guarantees、Zero X 這類絕對說法。
6. **不在介面上做假的驗證**：不放「GATE PASSED」、綠燈、讀者無法自己驗證的 hash 卡片。
7. **數字要能追到來源**；計算值要標明是計算值。
8. **句首大寫（sentence case）、不用 em dash**；中文用全形標點（例如「：」不寫成「: 」）。
9. **zh-TW 要重寫，不要逐字翻**：避免「顯式／細粒度／突破關鍵弱鏈」這類翻譯腔。
10. **不用第三人稱稱呼自己**：寫「你」或「我」，不寫「Blake 做過…」。
11. **首屏只放三個讀者重點**（找出真正瓶頸／走進工廠的電腦視覺／用 AI agent 但結果自己負責）。新增內容前，先確認它支撐其中哪一點。

---

## 4. SVG 向量圖表開發契約 (SVG Generator Contract)

所有向量圖表生成腳本（`svg-topology.mjs`, `svg-pipeline.mjs`, `svg-circuit-breaker.mjs` 等）必須遵循：
1. **簽名重載防禦 (Overload Handling)**:
   ```javascript
   export function renderTopologySvg(options = {}, language = 'en') {
     if (typeof options === 'string') {
       language = options;
       options = {};
     }
     // ...
   }
   ```
2. **100% 雙語文字對稱**:
   - 圖表內的所有節點標籤、階段描述與 Badge 必須透過雙語字典映射，繁體中文模式下嚴禁漏翻為英文。
3. **響應式 ViewBox 與純向量容器**:
   - 必須宣告合適的 `viewBox`，外層容器透過 `.resume-svg-wrapper` 保障行動端水平滾動防溢出。
4. **文字必須放得進方框**：改任何標籤後，執行 `PLAYWRIGHT_MODULE=<path>/node_modules/playwright node scripts/check-rendered-svg.mjs`；改前版本有溢出時它會失敗。
5. **marker id 要帶語言後綴**：中英兩份版面共存，id 重複會讓 zh 圖表的箭頭消失。

---

## 5. 剛性驗證管線與建置流程 (The Invariant Pipeline)

在任何修改宣告完成或建置前，必須**依序通過三大驗證關卡**，缺一不可：

```bash
# 1. 物理單頁 A4 PDF 剛性約束驗證 (Page Count == 1, 所有關鍵事實無遺漏)
python3 scripts/validate-cv-candidates.py

# 2. CI 全套不變量防護閘門 (Gates 1~9 全數 PASSED)
node scripts/invariants/run-all-invariants.mjs

# 3. Next.js 完整型別檢查與生產環境靜態匯出
cd app && npm run build
```

改到文案或 SVG 時，另外執行 `scripts/check-rendered-svg.mjs`（需要瀏覽器，因此沒有放進 CI）。

---

## 6. 交叉審查流程

**何時跑（owner 2026-12-02 決定）**：平常每次改動只靠 build（Gate 9）、`check-rendered-svg.mjs` 與 `validate-cv-candidates.py`。push 前另外在 `app/` 跑一次 CI 的 `node ../scripts/invariants/test-data-loader-cli.mjs`：它會把 repo 複製到暫存目錄再跑全部 gate，所以 gate 新讀一個資料夾而 fixture 沒複製時，只有它會變紅（2026-12-02 deploy run 46784764612 就是這樣失敗的）。**每次 push 上線新版之前**，都要跑一次完整的 workflow：

```
Workflow({ name: "reader-cross-review", args: { url, builtHtml, rulesFile, checkCommands, knownIssues, cvPaths } })
```

腳本放在 trivial-ideas 的 `.agents/workflows/reader-cross-review/`。2026-12-02 的實測：17 個 agent、約 115 萬 subagent token、5.4 分鐘。workflow 不會自動修改檔案；確認的項目由主 session 修改，需要 owner 補的事實列成清單問 owner。

上線後驗證：依 commit 的 headSha 找對應的 deploy run（`gh run list --json databaseId,headSha`），不要用 `-L 1`，因為新 run 可能還沒出現，抓到的會是上一個已完成的 run（2026-12-02 發生過）。比對 live 檔案時用 `curl -o` 加查詢參數繞過 CDN 快取，再用 `cmp` 比對。

手動流程（workflow 無法使用時，步驟相同）：

目的是一次找齊問題，不要讓 owner 一輪一輪提醒同樣的修整。

1. **機械檢查**：build（含 Gate 9）、`check-rendered-svg.mjs`、中英導覽各點一次。
2. **三位獨立讀者**，各自一個 subagent，只讀不改：
   - 招募人員，掃讀 60–90 秒；
   - 工程 hiring manager，打開所有收合層；
   - 台灣招募主管，用 390 px 手機讀 zh-TW。
   每位都要逐區塊回報「5 秒內讀到的重點」「問題與嚴重度」「可直接替換的文字」「應保留的部分」，並列出實際看過的截圖路徑，沒有截圖的報告不採用。不得捏造事實，缺的事實標 `NEEDS OWNER FACT`。
3. **合併**：多位讀者都提到的先修；`NEEDS OWNER FACT` 整理成清單問 owner。
4. **把教訓變成檢查**：同類問題出現第二次，能用 regex 抓的加進 `COPY_SMELLS`（附一句修法），抓不到的加進本檔 §3（附改前→改後例子）。新增規則後，植入一個違規例子，確認 gate 會變紅。
5. **交付**：中英桌面與手機截圖都看過，再請 owner 確認。

- **不可自動提交 (Git Boundary)**: 任何 git commit 必須等待 Blake 當下的明確指令。
